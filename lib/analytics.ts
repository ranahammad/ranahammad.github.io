/**
 * Private, cookie-free visit and event counts with GoatCounter.
 * The dashboard (ranahammad.goatcounter.com) is private: nothing is shown on the site.
 * The script skips localhost, so local builds and previews are not counted.
 */
export const goatcounterEndpoint = "https://ranahammad.goatcounter.com/count";

type GoatCounter = { count?: (vars: { path: string; title?: string; event?: boolean }) => void };

declare global {
  interface Window {
    goatcounter?: GoatCounter;
  }
}

/** Count a page view. */
export function trackPageview(path: string) {
  window.goatcounter?.count?.({ path });
}

/** Count an event, such as a share or a download. Does nothing if the script is blocked. */
export function trackEvent(name: string, title?: string) {
  window.goatcounter?.count?.({ path: name, title: title ?? document.title, event: true });
}

export const downloadEvent = (d: { label: string; format: string }) =>
  `download-${d.label}-${d.format}`.toLowerCase();
