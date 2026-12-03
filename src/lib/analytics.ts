import { SITE } from "./site";
import type { Role } from "./earlyAccess";

/** Browser storage key holding the visitor's cookie choice ("all" or "essential"). */
export const CONSENT_KEY = "an-cookie-consent";

const LIVE_HOSTS = ["artistnow.in", "www.artistnow.in"];

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

/** Loads Google Analytics once. Call only after the visitor has accepted analytics cookies. */
export function loadAnalytics() {
  // Skip local and preview copies so testing does not show up in the reports.
  if (window.gtag || !LIVE_HOSTS.includes(window.location.hostname)) return;

  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    // Google's tag expects the arguments object itself, not an array.
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer!.push(arguments);
  };
  window.gtag("js", new Date());
  window.gtag("config", SITE.gaId, {
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
  });

  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${SITE.gaId}`;
  document.head.appendChild(script);
}

/** Records a saved signup. Does nothing without consent, and never includes the email address. */
export function trackSignup(role: Role) {
  window.gtag?.("event", "generate_lead", { signup_role: role });
}
