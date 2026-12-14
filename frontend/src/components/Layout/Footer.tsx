import { Link } from "react-router-dom";
import { HOSPITAL_CONFIG, ROUTES } from "../../config/hospital";
import {
  OPTIMIZED_LOGO,
  OPTIMIZED_LOGO_SRCSET,
} from "../../config/optimizedImages";
import { useConsent } from "../../context/useConsent";
import { useLanguage } from "../../context/useLanguage";
import { SHARED_COPY, pickText } from "../../data/i18n";
import { FOOTER_SURGICAL_LINKS, MOBILE_DRAWER_ITEMS } from "../../data/navigation";
import { CookiePreferencesButton } from "../Consent/CookiePreferencesButton";

export function Footer() {
  const { lang, setLanguage } = useLanguage();
  const { analyticsAvailable } = useConsent();

  return (
    <footer className="bg-on-primary-container text-on-primary py-gutter-xl md:py-section-lg border-t border-outline-variant">
      <div className="mx-auto max-w-7xl px-gutter-md md:px-gutter-xl grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter-xl">
        {/* Brand Intro */}
        <div className="flex flex-col gap-gutter-md">
          <div className="flex items-center gap-3">
            <div className="rounded bg-surface p-1.5 shrink-0">
              <img
                src={OPTIMIZED_LOGO}
                srcSet={OPTIMIZED_LOGO_SRCSET}
                sizes="120px"
                width={400}
                height={362}
                alt={pickText(SHARED_COPY.hospitalLogoShortAlt, lang)}
                loading="lazy"
                decoding="async"
                className="h-9 w-auto object-contain"
              />
            </div>
            <div>
              <p className="font-headline text-title-md text-on-primary">
                {pickText(SHARED_COPY.brandName, lang)}
              </p>
              <p className="font-label text-label-sm text-primary-container">
                {pickText(SHARED_COPY.brandSub, lang)}
              </p>
            </div>
          </div>
          <p className="font-body text-body-sm text-primary-container">
            {pickText(SHARED_COPY.footerTagline, lang)}
          </p>
        </div>

        {/* Navigation */}
        <div className="hidden md:flex flex-col gap-gutter-sm">
          <h3 className="font-headline text-title-md text-on-primary mb-1">
            {lang === "kn" ? "ನ್ಯಾವಿಗೇಷನ್" : "Navigation"}
          </h3>
          {MOBILE_DRAWER_ITEMS.filter((i) => i.to !== ROUTES.doctor).map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="font-body text-body-sm text-primary-container hover:text-on-primary transition-colors duration-state-change"
            >
              {pickText(item.label, lang)}
            </Link>
          ))}
        </div>

        {/* Surgical Care */}
        <div className="hidden md:flex flex-col gap-gutter-sm">
          <h3 className="font-headline text-title-md text-on-primary mb-1">
            {lang === "kn" ? "ಶಸ್ತ್ರಚಿಕಿತ್ಸಾ ಆರೈಕೆ" : "Surgical Care"}
          </h3>
          {FOOTER_SURGICAL_LINKS.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="font-body text-body-sm text-primary-container hover:text-on-primary transition-colors duration-state-change"
            >
              {pickText(item.label, lang)}
            </Link>
          ))}
        </div>

        {/* Location & Language */}
        <div className="flex flex-col gap-gutter-sm">
          <h3 className="font-headline text-title-md text-on-primary mb-1">
            {lang === "kn" ? "ಆಸ್ಪತ್ರೆಯ ವಿಳಾಸ" : "Hospital Location"}
          </h3>
          <p className="font-body text-body-sm text-primary-container">
            {HOSPITAL_CONFIG.addressLine1}, {HOSPITAL_CONFIG.addressLine2},{" "}
            {HOSPITAL_CONFIG.city}, {HOSPITAL_CONFIG.state} (
            {HOSPITAL_CONFIG.postalCode})
          </p>
          <a
            href={HOSPITAL_CONFIG.landlineTelHref}
            className="font-body text-body-sm text-primary-container hover:text-on-primary tabular-nums"
          >
            {HOSPITAL_CONFIG.landlineDisplay}
          </a>
          <a
            href={`mailto:${HOSPITAL_CONFIG.email}`}
            className="font-body text-body-sm text-primary-container hover:text-on-primary break-all"
          >
            {HOSPITAL_CONFIG.email}
          </a>
          <div className="pt-gutter-sm flex items-center gap-gutter-sm">
            <span className="font-label text-label-sm text-primary-container">
              {lang === "kn" ? "ಭಾಷೆ:" : "Language:"}
            </span>
            <button
              type="button"
              onClick={() => setLanguage("en")}
              className={`font-label text-label-sm cursor-pointer ${
                lang === "en"
                  ? "text-on-primary underline"
                  : "text-primary-container hover:text-on-primary"
              }`}
            >
              EN
            </button>
            <span className="text-primary-container">|</span>
            <button
              type="button"
              onClick={() => setLanguage("kn")}
              className={`font-label text-label-sm cursor-pointer ${
                lang === "kn"
                  ? "text-on-primary underline"
                  : "text-primary-container hover:text-on-primary"
              }`}
            >
              ಕನ್ನಡ
            </button>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-gutter-md md:px-gutter-xl mt-gutter-xl pt-gutter-lg border-t border-primary-container/20 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-gutter-md">
        <div className="flex flex-col gap-1">
          <p className="font-body text-body-sm text-primary-container">
            {lang === "kn" ? (
              <>
                © {new Date().getFullYear()} {HOSPITAL_CONFIG.name}, ವಿಜಯಪುರ.
                ಎಲ್ಲಾ ಹಕ್ಕುಗಳು ಕಾಯ್ದಿರಿಸಲಾಗಿದೆ.
              </>
            ) : (
              <>
                © {new Date().getFullYear()} {HOSPITAL_CONFIG.name},{" "}
                {HOSPITAL_CONFIG.city}. All rights reserved.
              </>
            )}
          </p>
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 font-label text-label-sm">
            <Link
              to={ROUTES.privacy}
              className="text-primary-container underline underline-offset-2 hover:text-on-primary transition-colors duration-state-change"
            >
              {lang === "kn" ? "ಗೌಪ್ಯತಾ ನೀತಿ" : "Privacy Policy"}
            </Link>
            {analyticsAvailable && (
              <>
                <span aria-hidden="true" className="text-primary-container/60">
                  ·
                </span>
                <CookiePreferencesButton className="text-left text-primary-container underline underline-offset-2 hover:text-on-primary transition-colors duration-state-change cursor-pointer" />
              </>
            )}
          </div>
        </div>
        <p className="font-body text-body-sm text-primary-container">
          {pickText(SHARED_COPY.footerDisclaimer, lang)}
        </p>
      </div>
    </footer>
  );
}
