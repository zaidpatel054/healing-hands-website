/**
 * Google Tag Manager loader with prior opt-in consent.
 *
 * No analytics host is contacted until the visitor makes an explicit choice:
 * the container script is injected at runtime, only in a production build on a
 * public host, and only while the stored decision is "granted".
 *
 * The container ID is a public identifier, not a secret.
 */

export const GTM_ID = "GTM-W5HRDMX8";
export const CONSENT_STORAGE_KEY = "hh_consent";
export const CONSENT_VERSION = 1;

export type AnalyticsConsent = "granted" | "denied";

export interface ConsentRecord {
  version: number;
  analytics: AnalyticsConsent;
  decidedAt: string;
}

declare global {
  interface Window {
    dataLayer?: unknown[];
  }
}

const LOCAL_HOSTNAMES = new Set([
  "localhost",
  "127.0.0.1",
  "0.0.0.0",
  "::1",
  "[::1]",
]);

/**
 * Analytics is only available in a production build served from a public host,
 * so local development and previews do not send data to the live property.
 */
export function isAnalyticsAvailable(): boolean {
  if (!import.meta.env.PROD || typeof window === "undefined") return false;
  const hostname = window.location.hostname;
  if (!hostname) return false;
  return !LOCAL_HOSTNAMES.has(hostname) && !hostname.endsWith(".local");
}

export function readConsent(): ConsentRecord | null {
  try {
    const raw = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<ConsentRecord>;
    if (parsed.version !== CONSENT_VERSION) return null;
    if (parsed.analytics !== "granted" && parsed.analytics !== "denied") {
      return null;
    }
    return {
      version: CONSENT_VERSION,
      analytics: parsed.analytics,
      decidedAt: typeof parsed.decidedAt === "string" ? parsed.decidedAt : "",
    };
  } catch {
    // Storage can be unavailable or contain malformed data; treat as no choice.
    return null;
  }
}

export function writeConsent(analytics: AnalyticsConsent): ConsentRecord {
  const record: ConsentRecord = {
    version: CONSENT_VERSION,
    analytics,
    decidedAt: new Date().toISOString(),
  };
  try {
    window.localStorage.setItem(CONSENT_STORAGE_KEY, JSON.stringify(record));
  } catch {
    // Ignore storage failures in restricted contexts.
  }
  return record;
}

export function clearConsent(): void {
  try {
    window.localStorage.removeItem(CONSENT_STORAGE_KEY);
  } catch {
    // Ignore storage failures in restricted contexts.
  }
}

export function isGoogleTagManagerLoaded(): boolean {
  return Boolean(document.querySelector("script[data-hh-gtm]"));
}

let gtmRequested = false;

/**
 * Loads the GTM container. Safe to call repeatedly; the script is injected
 * once per page load. Does nothing without analytics availability.
 */
export function loadGoogleTagManager(): void {
  if (gtmRequested || isGoogleTagManagerLoaded() || !isAnalyticsAvailable()) {
    return;
  }
  gtmRequested = true;

  const dataLayer = (window.dataLayer = window.dataLayer || []);

  // Consent Mode v2 signals. Advertising stays denied; analytics is granted by
  // the explicit choice that triggered this load.
  const gtag = (...args: unknown[]) => {
    dataLayer.push(args);
  };
  gtag("consent", "default", {
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
    analytics_storage: "denied",
  });
  gtag("consent", "update", { analytics_storage: "granted" });
  gtag("js", new Date());

  dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" });

  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(GTM_ID)}`;
  script.dataset.hhGtm = "true";
  document.head.appendChild(script);
}

function deleteAnalyticsCookies(): void {
  const hostname = window.location.hostname;
  const domains = new Set<string>([hostname, `.${hostname}`]);
  const labels = hostname.split(".");
  if (labels.length > 2) {
    domains.add(`.${labels.slice(-2).join(".")}`);
  }

  const cookieNames = document.cookie
    .split(";")
    .map((entry) => entry.split("=")[0]?.trim())
    .filter((name): name is string => Boolean(name) && /^_(ga|gid|gat|gcl)/.test(name));

  for (const name of cookieNames) {
    for (const domain of domains) {
      document.cookie = `${name}=; Max-Age=0; path=/; domain=${domain}`;
    }
    document.cookie = `${name}=; Max-Age=0; path=/`;
  }

  try {
    window.localStorage.removeItem("_gcl_ls");
  } catch {
    // Ignore storage failures in restricted contexts.
  }
}

/**
 * Withdraws analytics consent in the current session. The caller is expected to
 * reload the page so the container is not loaded again.
 */
export function revokeAnalytics(): void {
  gtmRequested = false;
  if (window.dataLayer) {
    window.dataLayer.push([
      "consent",
      "update",
      {
        ad_storage: "denied",
        ad_user_data: "denied",
        ad_personalization: "denied",
        analytics_storage: "denied",
      },
    ]);
  }
  deleteAnalyticsCookies();
  document.querySelector("script[data-hh-gtm]")?.remove();
}
