import { submitToWebhook } from "./webhook";

/**
 * Sends a lead to the secure serverless endpoint (/.netlify/functions/lead),
 * which validates server-side and forwards to Make.com using a secret env var.
 *
 * Fallback: if the host has no such function (local preview/demo) or it is
 * misconfigured (500), we fall back to posting directly to the Make webhook
 * so leads are never silently lost. On the real Netlify deployment the
 * function path is used and the webhook URL is never shipped to browsers —
 * remove the fallback (submitToWebhook) once MAKE_WEBHOOK_URL is set in
 * Netlify and the old public webhook URL has been rotated in Make.
 */
export async function submitLead(lead: Record<string, string>): Promise<boolean> {
  const params = new URLSearchParams(window.location.search);
  const utm: Record<string, string> = {};
  ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content"].forEach((key) => {
    const value = params.get(key);
    if (value) utm[key] = value.slice(0, 300);
  });

  const payload: Record<string, string> = {
    ...lead,
    submittedAt: new Date().toISOString(),
    timezone: Intl.DateTimeFormat().resolvedOptions().timeZone || "Unknown",
    page: window.location.pathname,
    referrer: document.referrer || "",
    ...utm,
  };

  try {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 10_000);
    const res = await fetch("/.netlify/functions/lead", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      signal: ctrl.signal,
    });
    clearTimeout(timer);
    const contentType = res.headers.get("content-type") || "";
    if (res.ok && contentType.includes("application/json")) return true;
    // Validation / abuse rejections: do not retry around them.
    if (res.status === 400 || res.status === 403 || res.status === 429) return false;
    // 404 (no functions on this host), 500 (env not set), 502, or non-JSON
    // (SPA fallback HTML in preview): fall back so the lead still lands.
    console.warn(`[submitLead] function unavailable (status ${res.status}), using direct fallback`);
    return submitToWebhook(payload);
  } catch {
    return submitToWebhook(payload);
  }
}
