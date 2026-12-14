import { createContext } from "react";
import type { AnalyticsConsent } from "../lib/analytics";

export interface ConsentContextValue {
  /** Stored analytics decision, or null when the visitor has not chosen yet. */
  analytics: AnalyticsConsent | null;
  /** True while the privacy choices banner is open. */
  bannerOpen: boolean;
  /** True only in a production build on a public host. */
  analyticsAvailable: boolean;
  acceptAnalytics: () => void;
  declineAnalytics: () => void;
  /** Reopens the banner so a previous choice can be changed. */
  openPreferences: () => void;
}

export const ConsentContext = createContext<ConsentContextValue | undefined>(
  undefined
);
