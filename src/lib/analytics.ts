// Client-side GA4 tracking helper (Section 19).
// STRICT RULE: Never attach personal information (email, name, phone, free text) to any event.

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

export function trackEvent(
  eventName:
    | "generate_lead"
    | "click_call"
    | "click_email"
    | "view_product_category"
    | "select_product"
    | "request_catalogue"
    | "form_error",
  params: Record<string, string | undefined>
): void {
  if (typeof window === "undefined" || typeof window.gtag !== "function") return;
  const cleanParams: Record<string, string> = {};
  for (const [k, v] of Object.entries(params)) {
    if (v) cleanParams[k] = v;
  }
  window.gtag("event", eventName, cleanParams);
}
