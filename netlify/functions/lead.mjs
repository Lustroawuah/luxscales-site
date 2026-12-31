// Netlify Function: receives website form submissions, validates them
// server-side, then forwards each lead to every configured destination:
//
//   MAKE_WEBHOOK_URL     Make.com webhook (secret)          — optional
//   RESEND_API_KEY       Resend API key for email alerts     — optional
//   LEAD_NOTIFY_EMAIL    where email alerts are sent         — optional
//   LEAD_FROM_EMAIL      sender shown on email alerts        — optional
//   TELEGRAM_BOT_TOKEN   Telegram bot token                  — optional
//   TELEGRAM_CHAT_ID     Telegram chat to notify             — optional
//   SHEET_WEBHOOK_URL    Google Sheet bridge (Apps Script)   — optional
//   SHEET_SECRET         shared secret for the Sheet bridge  — optional
//
// At least one destination must be configured or submissions return 500.
// This site stores no lead data itself: the function is stateless and logs
// no personal information. Leads live only in the destinations above.

const MAX = {
  name: 120,
  email: 254,
  phone: 40,
  agency: 120,
  city: 120,
  budget: 60,
  message: 2000,
  generic: 300,
};
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const ALLOWED_HOSTS = ["luxscalesmarketing.com", "www.luxscalesmarketing.com"];
const hits = new Map();

const RESEND_URL = process.env.RESEND_API_URL || "https://api.resend.com/emails";
const TELEGRAM_BASE = process.env.TELEGRAM_API_BASE || "https://api.telegram.org";

function json(statusCode, obj) {
  return {
    statusCode,
    headers: { "Content-Type": "application/json", "Cache-Control": "no-store" },
    body: JSON.stringify(obj),
  };
}

function clean(v, max) {
  if (typeof v !== "string") return "";
  // Strip control characters (keep tab/newline for the message field), trim, cap length.
  return v.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "").trim().slice(0, max);
}

// Sheets treats values starting with =, +, -, or @ as formulas (e.g. "+1 ..."
// phone numbers become #ERROR!). Prefix those with an apostrophe (Sheets'
// text marker) so every cell is stored as plain text.
function cleanLine(v, max) {
  return clean(v, max).replace(/[\r\n]+/g, " ").trim();
}

function sheetSafe(v) {
  return typeof v === "string" && /^[=+\-@]/.test(v) ? "'" + v : v;
}

function esc(s) {
  return String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

function rateLimited(ip) {
  const now = Date.now();
  const windowMs = 60_000;
  const max = 10;
  const arr = (hits.get(ip) || []).filter((t) => now - t < windowMs);
  arr.push(now);
  hits.set(ip, arr);
  return arr.length > max;
}

function originAllowed(headers) {
  const origin = headers.origin || headers.Origin;
  if (!origin) return true; // non-browser callers have no Origin; validation still applies
  try {
    const host = new URL(origin).hostname;
    return ALLOWED_HOSTS.includes(host) || host === "localhost" || host.endsWith(".e2b.app");
  } catch {
    return false;
  }
}

async function postJson(url, body, extraHeaders = {}) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 8000);
  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json", ...extraHeaders },
      body: JSON.stringify(body),
      signal: ctrl.signal,
    });
    return res.ok;
  } catch {
    return false;
  } finally {
    clearTimeout(timer);
  }
}

async function postWithRetry(url, body, extraHeaders) {
  if (await postJson(url, body, extraHeaders)) return true;
  return postJson(url, body, extraHeaders);
}

function leadLines(lead) {
  const lines = [
    `Name: ${lead.name}`,
    `Email: ${lead.email}`,
    `Phone: ${lead.phone || "-"}`,
    `Agency: ${lead.agency}`,
    `City: ${lead.city}`,
    `Budget: ${lead.budget || "-"}`,
    `Message: ${lead.message || "-"}`,
    `Source: ${lead.source}`,
    `Page: ${lead.page || "-"}`,
    `Submitted: ${lead.submittedAt}`,
  ];
  const utm = [lead.utm_source, lead.utm_medium, lead.utm_campaign].filter(Boolean).join(" / ");
  if (utm) lines.push(`Campaign: ${utm}`);
  return lines;
}

export const handler = async (event) => {
  if (event.httpMethod !== "POST") return json(405, { ok: false, error: "Method not allowed" });

  const headers = event.headers || {};
  if (!originAllowed(headers)) return json(403, { ok: false, error: "Forbidden" });

  const ip =
    (headers["x-forwarded-for"] || "").split(",")[0].trim() ||
    event.requestContext?.identity?.sourceIp ||
    "unknown";
  if (rateLimited(ip)) return json(429, { ok: false, error: "Too many requests" });

  // Reject oversized payloads and non-JSON bodies before parsing.
  // Legitimate submissions are a few KB; field caps below keep the rest small.
  if ((event.body || "").length > 32768) return json(413, { ok: false, error: "Payload too large" });
  const contentType = (headers["content-type"] || headers["Content-Type"] || "").toLowerCase();
  if (contentType && !contentType.includes("application/json")) {
    return json(415, { ok: false, error: "Unsupported media type" });
  }

  let data;
  try {
    data = JSON.parse(event.body || "{}");
  } catch {
    return json(400, { ok: false, error: "Invalid request" });
  }

  // Honeypot: bots fill the hidden field; humans never see it. Pretend success, forward nothing.
  if (clean(data.company_website, 200)) return json(200, { ok: true });

  const lead = {
    name: cleanLine(data.name, MAX.name),
    email: cleanLine(data.email, MAX.email).toLowerCase(),
    phone: clean(data.phone, MAX.phone),
    agency: cleanLine(data.agency, MAX.agency),
    city: cleanLine(data.city, MAX.city),
    budget: cleanLine(data.budget, MAX.budget),
    message: clean(data.message, MAX.message),
    source: clean(data.source, 80) || "LuxScales Website",
    submittedAt: clean(data.submittedAt, 40) || new Date().toISOString(),
    timezone: clean(data.timezone, 60),
    page: clean(data.page, 200),
    referrer: clean(data.referrer, MAX.generic),
    utm_source: clean(data.utm_source, MAX.generic),
    utm_medium: clean(data.utm_medium, MAX.generic),
    utm_campaign: clean(data.utm_campaign, MAX.generic),
    utm_term: clean(data.utm_term, MAX.generic),
    utm_content: clean(data.utm_content, MAX.generic),
  };

  if (!lead.name || !lead.email || !lead.agency || !lead.city) {
    return json(400, { ok: false, error: "Missing required fields" });
  }
  if (!EMAIL_RE.test(lead.email)) {
    return json(400, { ok: false, error: "Invalid email address" });
  }

  const jobs = [];

  if (process.env.MAKE_WEBHOOK_URL) {
    jobs.push(postWithRetry(process.env.MAKE_WEBHOOK_URL, lead));
  }

  if (process.env.RESEND_API_KEY && process.env.LEAD_NOTIFY_EMAIL) {
    const text = leadLines(lead).join("\n");
    const rows = leadLines(lead)
      .map((l) => {
        const i = l.indexOf(": ");
        return `<tr><td style="padding:4px 12px 4px 0;color:#64748b">${esc(l.slice(0, i))}</td><td style="padding:4px 0;color:#0f172a">${esc(l.slice(i + 2))}</td></tr>`;
      })
      .join("");
    jobs.push(
      postWithRetry(
        RESEND_URL,
        {
          from: process.env.LEAD_FROM_EMAIL || "LuxScales Leads <onboarding@resend.dev>",
          to: [process.env.LEAD_NOTIFY_EMAIL],
          subject: `New lead: ${lead.name} — ${lead.city}`,
          text,
          html: `<div style="font-family:Inter,Arial,sans-serif"><h2 style="color:#172554">New LuxScales lead</h2><table style="border-collapse:collapse;font-size:14px">${rows}</table></div>`,
        },
        { Authorization: `Bearer ${process.env.RESEND_API_KEY}` },
      ),
    );
  }

  if (process.env.TELEGRAM_BOT_TOKEN && process.env.TELEGRAM_CHAT_ID) {
    jobs.push(
      postWithRetry(`${TELEGRAM_BASE}/bot${process.env.TELEGRAM_BOT_TOKEN}/sendMessage`, {
        chat_id: process.env.TELEGRAM_CHAT_ID,
        text: `New LuxScales lead\n\n${leadLines(lead).join("\n")}`,
      }),
    );
  }

  if (process.env.SHEET_WEBHOOK_URL) {
    const sheetLead = Object.fromEntries(Object.entries(lead).map(([k, v]) => [k, sheetSafe(v)]));
    jobs.push(
      postWithRetry(process.env.SHEET_WEBHOOK_URL, {
        ...sheetLead,
        secret: process.env.SHEET_SECRET || "",
      }),
    );
  }

  if (!jobs.length) {
    console.error("No lead destinations configured (set MAKE_WEBHOOK_URL, RESEND_API_KEY+LEAD_NOTIFY_EMAIL, TELEGRAM_*, or SHEET_WEBHOOK_URL)");
    return json(500, { ok: false, error: "Server not configured" });
  }

  const results = await Promise.all(jobs);
  if (results.some(Boolean)) return json(200, { ok: true });

  console.error("All lead destinations failed");
  return json(502, { ok: false, error: "Upstream unavailable" });
};
