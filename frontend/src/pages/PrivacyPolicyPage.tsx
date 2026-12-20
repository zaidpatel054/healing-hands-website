import { ShieldCheck } from "lucide-react";
import { Link } from "react-router-dom";
import { CookiePreferencesButton } from "../components/Consent/CookiePreferencesButton";
import { SeoHead } from "../components/ui/SeoHead";
import { ROUTES } from "../config/hospital";
import { ROUTE_SEO } from "../config/seo";
import { useLanguage } from "../context/useLanguage";
import { pickText } from "../data/i18n";
import { PRIVACY_PAGE, PRIVACY_SECTIONS } from "../data/privacyPolicy";

export function PrivacyPolicyPage() {
  const { lang } = useLanguage();

  return (
    <>
      <SeoHead
        title={ROUTE_SEO[ROUTES.privacy].title}
        description={ROUTE_SEO[ROUTES.privacy].description}
      />

      <section className="bg-surface-container-low border-b border-outline-variant px-gutter-md py-section-sm md:px-0 md:py-section-lg">
        <div className="mx-auto max-w-4xl md:px-gutter-xl">
          <div className="flex flex-col gap-gutter-sm">
            <span className="inline-flex items-center gap-gutter-sm font-label text-label-sm uppercase tracking-wider text-secondary">
              <ShieldCheck size={16} aria-hidden="true" />
              {lang === "kn" ? "ಕಾನೂನು" : "Legal"}
            </span>
            <h1 className="font-headline text-headline-lg-mobile md:text-display-lg text-brand-navy">
              {pickText(PRIVACY_PAGE.title, lang)}
            </h1>
            <p className="font-body text-body-sm text-on-surface-variant">
              {pickText(PRIVACY_PAGE.updated, lang)}
            </p>
            <p className="mt-gutter-sm max-w-3xl font-body text-body-md text-on-surface-variant">
              {pickText(PRIVACY_PAGE.intro, lang)}
            </p>
          </div>
        </div>
      </section>

      <section className="bg-surface px-gutter-md py-section-md md:px-0 md:py-section-lg">
        <div className="mx-auto max-w-4xl md:px-gutter-xl flex flex-col gap-gutter-xl">
          {PRIVACY_SECTIONS.map((section) => (
            <article key={section.id} id={section.id} className="flex flex-col gap-gutter-sm">
              <h2 className="font-headline text-headline-sm text-brand-navy">
                {pickText(section.heading, lang)}
              </h2>
              {section.paragraphs.map((paragraph) => (
                <p
                  key={paragraph.en}
                  className="font-body text-body-md text-on-surface-variant"
                >
                  {pickText(paragraph, lang)}
                </p>
              ))}
              {section.list && (
                <ul className="mt-gutter-xs flex flex-col gap-gutter-sm">
                  {section.list.map((item) => (
                    <li
                      key={item.term.en}
                      className="rounded-lg border border-outline-variant bg-surface-container-low p-gutter-md"
                    >
                      <h3 className="font-title text-title-md text-brand-navy">
                        {pickText(item.term, lang)}
                      </h3>
                      <p className="mt-1 font-body text-body-sm text-on-surface-variant">
                        {pickText(item.description, lang)}
                      </p>
                    </li>
                  ))}
                </ul>
              )}
            </article>
          ))}

          <div className="rounded-xl border border-outline-variant bg-surface-container-low p-gutter-md md:p-gutter-lg flex flex-col gap-gutter-sm">
            <h2 className="font-headline text-title-lg text-brand-navy">
              {lang === "kn" ? "ನಿಮ್ಮ ಆಯ್ಕೆ ಬದಲಾಯಿಸಿ" : "Change your choice"}
            </h2>
            <p className="font-body text-body-sm text-on-surface-variant">
              {lang === "kn"
                ? "ಅನಾಲಿಟಿಕ್ಸ್ ಒಪ್ಪಿಗೆಯನ್ನು ಯಾವಾಗ ಬೇಕಾದರೂ ನೀಡಬಹುದು ಅಥವಾ ಹಿಂಪಡೆಯಬಹುದು."
                : "You can give or withdraw analytics consent at any time."}
            </p>
            <CookiePreferencesButton className="inline-flex min-h-11 w-fit items-center justify-center rounded border border-primary bg-surface px-gutter-md py-2.5 font-label text-label-lg text-primary transition-colors duration-state-change hover:bg-surface-container-high cursor-pointer" />
          </div>

          <div className="flex flex-wrap items-center gap-x-gutter-md gap-y-gutter-sm border-t border-outline-variant pt-gutter-md">
            <Link
              to={ROUTES.contact}
              className="font-label text-label-md text-primary underline underline-offset-2"
            >
              {lang === "kn" ? "ನಮ್ಮನ್ನು ಸಂಪರ್ಕಿಸಿ" : "Contact us"}
            </Link>
            <Link
              to={ROUTES.home}
              className="font-label text-label-md text-primary underline underline-offset-2"
            >
              {lang === "kn" ? "ಮುಖಪುಟಕ್ಕೆ ಹಿಂತಿರುಗಿ" : "Back to home"}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
