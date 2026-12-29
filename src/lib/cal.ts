/**
 * Cal.com booking settings. The embed script itself is in index.html.
 * To use a different event, change CAL_LINK. CAL_NAMESPACE must match the name used in index.html.
 */
const CAL_LINK = "lustro/30min";
const CAL_NAMESPACE = "30min";
export const CAL_URL = `https://cal.com/${CAL_LINK}`;

const CAL_CONFIG = { layout: "month_view", useSlotsViewOnSmallScreen: "true" };

type CalApi = (action: string, options: Record<string, unknown>) => void;

declare global {
  interface Window {
    Cal?: { ns?: Record<string, CalApi> };
  }
}

/** Shows the calendar inside `element`, with any details we already have filled in. */
export function showInlineCalendar(element: HTMLElement, details: Record<string, string>) {
  window.Cal?.ns?.[CAL_NAMESPACE]?.("inline", {
    elementOrSelector: element,
    calLink: CAL_LINK,
    config: { ...CAL_CONFIG, ...details },
  });
}
