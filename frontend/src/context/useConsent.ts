import { useContext } from "react";
import { ConsentContext, type ConsentContextValue } from "./consentContextDef";

export function useConsent(): ConsentContextValue {
  const ctx = useContext(ConsentContext);
  if (!ctx) {
    throw new Error("useConsent must be used within a ConsentProvider");
  }
  return ctx;
}
