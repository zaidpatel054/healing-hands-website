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
    gtag?: (...args: unknown[]) => void;
  }
}

/**
 * Queues a gtag command using the same Arguments-shaped entry as the
 * standard gtag.js snippet so GTM / Google tag processes it correctly.
 */
function sendGtag(...args: unknown[]): void {
  if (typeof window === "undefined") return;
  window.dataLayer = window.dataLayer || [];
  if (!window.gtag) {
    window.gtag = function gtag() {
      window.dataLayer!.push(arguments);
    };
  }
  window.gtag(...args);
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
  sendGtag("consent", "default", {
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
    analytics_storage: "denied",
  });
  sendGtag("consent", "update", { analytics_storage: "granted" });
  sendGtag("js", new Date());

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

export type ContactClickKind = "call" | "whatsapp";

const CONTACT_CLICK_LABELS: Record<ContactClickKind, string> = {
  call: "website_call",
  whatsapp: "website_whatsapp",
};

/**
 * Records a phone or WhatsApp CTA click. Events are only sent after analytics
 * consent is granted and the GTM container is loaded.
 */
export function trackContactClick(kind: ContactClickKind): void {
  if (
    !isAnalyticsAvailable() ||
    readConsent()?.analytics !== "granted" ||
    !isGoogleTagManagerLoaded()
  ) {
    return;
  }

  sendGtag("event", "phone_click", {
    event_category: "engagement",
    event_label: CONTACT_CLICK_LABELS[kind],
  });
}

let contactClickTrackingStarted = false;

function contactClickKindForTarget(target: EventTarget | null): ContactClickKind | null {
  if (!(target instanceof Element)) return null;
  const link = target.closest<HTMLAnchorElement>(
    'a[href^="tel:"], a[href*="wa.me"], a[href*="api.whatsapp.com"], a[href*="web.whatsapp.com"]'
  );
  if (!link) return null;
  const href = link.getAttribute("href") ?? "";
  if (/^tel:/i.test(href)) return "call";
  if (/wa\.me|api\.whatsapp\.com|web\.whatsapp\.com/i.test(href)) return "whatsapp";
  return null;
}

/**
 * Delegated listener for every `tel:` and WhatsApp link rendered by the app.
 * Safe to call once at startup; duplicate initialization is ignored.
 */
export function initContactClickTracking(): void {
  if (contactClickTrackingStarted || typeof document === "undefined") return;
  contactClickTrackingStarted = true;
  document.addEventListener("click", (event) => {
    const kind = contactClickKindForTarget(event.target);
    if (kind) trackContactClick(kind);
  });
}

/**
 * Withdraws analytics consent in the current session. The caller is expected to
 * reload the page so the container is not loaded again.
 */
export function revokeAnalytics(): void {
  gtmRequested = false;
  if (window.dataLayer) {
    sendGtag("consent", "update", {
      ad_storage: "denied",
      ad_user_data: "denied",
      ad_personalization: "denied",
      analytics_storage: "denied",
    });
  }
  deleteAnalyticsCookies();
  document.querySelector("script[data-hh-gtm]")?.remove();
}
