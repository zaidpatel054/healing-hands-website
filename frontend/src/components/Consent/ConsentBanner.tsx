import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { Cookie } from "lucide-react";
import { ROUTES } from "../../config/hospital";
import { useConsent } from "../../context/useConsent";
import { useLanguage } from "../../context/useLanguage";

const COPY = {
  title: { en: "Your privacy choices", kn: "ನಿಮ್ಮ ಗೌಪ್ಯತೆ ಆಯ್ಕೆಗಳು" },
  body: {
    en: "We use Google Analytics cookies to understand how this website is used. They load only if you allow them. Declining keeps every part of the site working.",
    kn: "ಈ ವೆಬ್‌ಸೈಟ್ ಹೇಗೆ ಬಳಸಲಾಗುತ್ತಿದೆ ಎಂಬುದನ್ನು ತಿಳಿಯಲು ನಾವು ಗೂಗಲ್ ಅನಾಲಿಟಿಕ್ಸ್ ಕುಕಿಗಳನ್ನು ಬಳಸುತ್ತೇವೆ. ನೀವು ಅನುಮತಿ ನೀಡಿದರೆ ಮಾತ್ರ ಅವು ಲೋಡ್ ಆಗುತ್ತವೆ. ನಿರಾಕರಿಸಿದರೂ ವೆಬ್‌ಸೈಟ್‌ನ ಎಲ್ಲಾ ಭಾಗಗಳು ಕಾರ್ಯನಿರ್ವಹಿಸುತ್ತವೆ.",
  },
  policyLink: { en: "Read our Privacy Policy", kn: "ನಮ್ಮ ಗೌಪ್ಯತಾ ನೀತಿ ಓದಿ" },
  accept: { en: "Accept analytics", kn: "ಅನಾಲಿಟಿಕ್ಸ್ ಒಪ್ಪಿಕೊಳ್ಳಿ" },
  decline: { en: "Decline", kn: "ನಿರಾಕರಿಸಿ" },
  changeLater: {
    en: "You can change this any time from “Cookie preferences” in the footer.",
    kn: "ಕೆಳಭಾಗದಲ್ಲಿರುವ “ಕುಕಿ ಆದ್ಯತೆಗಳು” ಮೂಲಕ ಯಾವಾಗ ಬೇಕಾದರೂ ಇದನ್ನು ಬದಲಿಸಬಹುದು.",
  },
};

export function ConsentBanner() {
  const { lang } = useLanguage();
  const { bannerOpen, acceptAnalytics, declineAnalytics } = useConsent();
  const panelRef = useRef<HTMLElement | null>(null);

  // Move focus to the region every time it opens so screen-reader and keyboard
  // users are told about the choice without being trapped in a modal, then send
  // focus back to whatever opened it when the choice is made.
  useEffect(() => {
    if (!bannerOpen) return;
    const trigger = document.activeElement as HTMLElement | null;
    panelRef.current?.focus({ preventScroll: true });
    return () => {
      if (trigger && document.contains(trigger)) {
        trigger.focus({ preventScroll: true });
      }
    };
  }, [bannerOpen]);

  if (!bannerOpen) return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-[60] px-gutter-sm pb-[calc(5.5rem_+_env(safe-area-inset-bottom,0px))] md:inset-x-auto md:bottom-gutter-md md:right-gutter-md md:px-0 md:pb-0">
      <section
        ref={panelRef}
        tabIndex={-1}
        role="dialog"
        aria-modal="false"
        aria-labelledby="hh-consent-title"
        aria-describedby="hh-consent-body"
        className="mx-auto w-full max-w-md rounded-xl border border-outline-variant bg-surface p-gutter-md shadow-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-primary md:mx-0"
      >
        <div className="flex items-start gap-gutter-sm">
          <Cookie
            className="mt-0.5 shrink-0 text-brand-green"
            size={22}
            aria-hidden="true"
          />
          <div className="flex flex-col gap-gutter-xs">
            <h2
              id="hh-consent-title"
              className="font-headline text-title-md text-brand-navy"
            >
              {COPY.title[lang]}
            </h2>
            <p
              id="hh-consent-body"
              className="font-body text-body-sm text-on-surface-variant"
            >
              {COPY.body[lang]}
            </p>
          </div>
        </div>

        <Link
          to={ROUTES.privacy}
          className="mt-gutter-sm inline-block font-label text-label-md text-primary underline underline-offset-2"
        >
          {COPY.policyLink[lang]}
        </Link>

        <div className="mt-gutter-md grid grid-cols-1 gap-gutter-sm sm:grid-cols-2">
          <button
            type="button"
            onClick={acceptAnalytics}
            className="inline-flex min-h-11 items-center justify-center rounded bg-primary px-gutter-md py-2.5 font-label text-label-lg text-on-primary transition-colors duration-state-change hover:bg-on-primary-container"
          >
            {COPY.accept[lang]}
          </button>
          <button
            type="button"
            onClick={declineAnalytics}
            className="inline-flex min-h-11 items-center justify-center rounded border border-primary bg-surface px-gutter-md py-2.5 font-label text-label-lg text-primary transition-colors duration-state-change hover:bg-surface-container-low"
          >
            {COPY.decline[lang]}
          </button>
        </div>

        <p className="mt-gutter-sm font-body text-body-sm text-on-surface-variant">
          {COPY.changeLater[lang]}
        </p>
      </section>
    </div>
  );
}
