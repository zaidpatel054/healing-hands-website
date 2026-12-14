import { useConsent } from "../../context/useConsent";
import { useLanguage } from "../../context/useLanguage";

interface CookiePreferencesButtonProps {
  className?: string;
}

/**
 * Reopens the privacy choices banner so consent can be withdrawn as easily as
 * it was given. Renders nothing when analytics is unavailable (for example on
 * a local development host).
 */
export function CookiePreferencesButton({
  className = "",
}: CookiePreferencesButtonProps) {
  const { lang } = useLanguage();
  const { analyticsAvailable, openPreferences } = useConsent();

  if (!analyticsAvailable) return null;

  return (
    <button type="button" onClick={openPreferences} className={className}>
      {lang === "kn" ? "ಕುಕಿ ಆದ್ಯತೆಗಳು" : "Cookie preferences"}
    </button>
  );
}
