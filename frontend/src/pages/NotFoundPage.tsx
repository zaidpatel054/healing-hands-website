import { ArrowRight, House, Phone, Stethoscope } from "lucide-react";
import { Link } from "react-router-dom";
import { SeoHead } from "../components/ui/SeoHead";
import { HOSPITAL_CONFIG, ROUTES } from "../config/hospital";
import { useLanguage } from "../context/useLanguage";
import { pickText } from "../data/i18n";

const NOT_FOUND_COPY = {
  eyebrow: { en: "404", kn: "404" },
  title: { en: "Page not found", kn: "ಪುಟ ಕಂಡುಬಂದಿಲ್ಲ" },
  intro: {
    en: "The page you are looking for may have moved, or the address may be incorrect. Use the links below to continue to the hospital website.",
    kn: "ನೀವು ಹುಡುಕುತ್ತಿರುವ ಪುಟವು ಸ್ಥಳಾಂತರಗೊಂಡಿರಬಹುದು ಅಥವಾ ವಿಳಾಸ ತಪ್ಪಾಗಿರಬಹುದು. ಆಸ್ಪತ್ರೆಯ ವೆಬ್‌ಸೈಟ್‌ನಲ್ಲಿ ಮುಂದುವರಿಯಲು ಕೆಳಗಿನ ಕೊಂಡಿಗಳನ್ನು ಬಳಸಿ.",
  },
  home: { en: "Go to home page", kn: "ಮುಖಪುಟಕ್ಕೆ ಹೋಗಿ" },
  specialities: { en: "Explore our specialities", kn: "ನಮ್ಮ ವಿಭಾಗಗಳನ್ನು ನೋಡಿ" },
  helpTitle: { en: "Need help finding something?", kn: "ಏನನ್ನಾದರೂ ಹುಡುಕಲು ಸಹಾಯ ಬೇಕೇ?" },
  helpBody: {
    en: "Call our team or send an enquiry and we will point you to the right information.",
    kn: "ನಮ್ಮ ತಂಡಕ್ಕೆ ಕರೆ ಮಾಡಿ ಅಥವಾ ವಿಚಾರಣೆ ಕಳುಹಿಸಿ; ಸರಿಯಾದ ಮಾಹಿತಿಗೆ ನಾವು ನಿಮ್ಮನ್ನು ಮಾರ್ಗದರ್ಶನ ಮಾಡುತ್ತೇವೆ.",
  },
  contact: { en: "Contact the hospital", kn: "ಆಸ್ಪತ್ರೆಯನ್ನು ಸಂಪರ್ಕಿಸಿ" },
} as const;

export function NotFoundPage() {
  const { lang } = useLanguage();

  return (
    <>
      <SeoHead
        title="Page not found — Healing Hands Multispeciality Hospital"
        description="The requested page could not be found on the Healing Hands Multispeciality Hospital website."
        noindex
      />

      <section className="bg-surface-container-low border-b border-outline-variant px-gutter-md py-section-md md:px-0 md:py-section-lg">
        <div className="mx-auto flex max-w-3xl flex-col items-center gap-gutter-sm text-center md:px-gutter-xl">
          <span className="inline-flex items-center gap-gutter-sm rounded-full bg-secondary-container px-3 py-1 font-label text-label-sm uppercase tracking-wider text-on-secondary-container">
            {pickText(NOT_FOUND_COPY.eyebrow, lang)}
          </span>
          <h1 className="font-headline text-headline-lg-mobile text-brand-navy md:text-headline-lg">
            {pickText(NOT_FOUND_COPY.title, lang)}
          </h1>
          <p className="max-w-2xl font-body text-body-md text-on-surface-variant text-pretty md:text-body-lg">
            {pickText(NOT_FOUND_COPY.intro, lang)}
          </p>
        </div>
      </section>

      <section className="bg-surface px-gutter-md py-section-md md:px-0 md:py-section-lg">
        <div className="mx-auto flex max-w-3xl flex-col gap-gutter-md md:px-gutter-xl">
          <div className="grid gap-gutter-sm sm:grid-cols-2">
            <Link
              to={ROUTES.home}
              data-component-id="button-primary"
              data-component-type="button"
              data-component-variant="primary"
              className="inline-flex min-h-11 items-center justify-center gap-gutter-xs rounded-lg bg-primary px-gutter-md py-3 font-label text-label-lg text-on-primary transition-colors duration-state-change hover:bg-primary-container hover:text-on-primary-container"
            >
              <House size={18} aria-hidden="true" />
              {pickText(NOT_FOUND_COPY.home, lang)}
              <ArrowRight size={17} aria-hidden="true" />
            </Link>
            <Link
              to={ROUTES.specialities}
              data-component-id="button-secondary"
              data-component-type="button"
              data-component-variant="secondary"
              className="inline-flex min-h-11 items-center justify-center gap-gutter-xs rounded-lg border border-primary bg-surface px-gutter-md py-3 font-label text-label-lg text-primary transition-colors duration-state-change hover:bg-surface-container-low"
            >
              <Stethoscope size={18} aria-hidden="true" />
              {pickText(NOT_FOUND_COPY.specialities, lang)}
            </Link>
          </div>

          <div className="rounded-xl border border-outline-variant bg-surface-container-low p-gutter-md md:p-gutter-lg">
            <h2 className="font-headline text-title-lg text-brand-navy">
              {pickText(NOT_FOUND_COPY.helpTitle, lang)}
            </h2>
            <p className="mt-1 font-body text-body-sm text-on-surface-variant">
              {pickText(NOT_FOUND_COPY.helpBody, lang)}
            </p>
            <div className="mt-gutter-sm flex flex-wrap items-center gap-x-gutter-md gap-y-gutter-sm">
              <a
                href={HOSPITAL_CONFIG.landlineTelHref}
                className="inline-flex min-h-11 items-center gap-gutter-xs font-label text-label-md text-primary underline underline-offset-2"
              >
                <Phone size={16} aria-hidden="true" />
                {HOSPITAL_CONFIG.landlineDisplay}
              </a>
              <Link
                to={ROUTES.contact}
                className="inline-flex min-h-11 items-center gap-gutter-xs font-label text-label-md text-primary underline underline-offset-2"
              >
                {pickText(NOT_FOUND_COPY.contact, lang)}
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
