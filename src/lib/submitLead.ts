/**
 * Sends a lead to the secure serverless endpoint (/.netlify/functions/lead),
 * which validates server-side and forwards to the configured destinations
 * (Google Sheet, email, Telegram, Make) using secret env vars.
 *
 * No webhook URLs or secrets ship in the browser bundle. If the endpoint is
 * unavailable or rejects the submission, we return false so the form can
 * show an error instead of silently losing the lead.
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
    console.warn(`[submitLead] lead endpoint rejected submission (status ${res.status})`);
    return false;
  } catch {
    console.warn("[submitLead] lead endpoint unreachable");
    return false;
  }
}
