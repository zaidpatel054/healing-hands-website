import { useCallback, useEffect, useState, type ReactNode } from "react";
import {
  isAnalyticsAvailable,
  isGoogleTagManagerLoaded,
  loadGoogleTagManager,
  readConsent,
  revokeAnalytics,
  writeConsent,
  type ConsentRecord,
} from "../lib/analytics";
import { ConsentContext } from "./consentContextDef";

export function ConsentProvider({ children }: { children: ReactNode }) {
  const [analyticsAvailable] = useState(isAnalyticsAvailable);
  const [record, setRecord] = useState<ConsentRecord | null>(() =>
    analyticsAvailable ? readConsent() : null
  );
  // First-time visitors are asked before anything loads; returning visitors who
  // already chose are not asked again.
  const [bannerOpen, setBannerOpen] = useState<boolean>(
    () => analyticsAvailable && readConsent() === null
  );

  useEffect(() => {
    if (record?.analytics === "granted") {
      loadGoogleTagManager();
    }
  }, [record]);

  const acceptAnalytics = useCallback(() => {
    setRecord(writeConsent("granted"));
    setBannerOpen(false);
  }, []);

  const declineAnalytics = useCallback(() => {
    const wasGranted =
      record?.analytics === "granted" || isGoogleTagManagerLoaded();
    setRecord(writeConsent("denied"));
    setBannerOpen(false);

    if (wasGranted) {
      // Unloading a running container reliably needs a fresh document.
      revokeAnalytics();
      window.location.reload();
    }
  }, [record]);

  const openPreferences = useCallback(() => {
    if (!analyticsAvailable) return;
    setBannerOpen(true);
  }, [analyticsAvailable]);

  return (
    <ConsentContext.Provider
      value={{
        analytics: record?.analytics ?? null,
        bannerOpen,
        analyticsAvailable,
        acceptAnalytics,
        declineAnalytics,
        openPreferences,
      }}
    >
      {children}
    </ConsentContext.Provider>
  );
}
