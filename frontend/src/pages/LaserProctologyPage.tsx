import { MessageCircle } from "lucide-react";
import { Link } from "react-router-dom";
import { ImageWithFallback } from "../components/ui/ImageWithFallback";
import { SeoHead } from "../components/ui/SeoHead";
import {
  HOSPITAL_CONFIG,
  ROUTES,
  STITCH_IMAGES,
  buildWhatsAppUrl,
} from "../config/hospital";
import { useLanguage } from "../context/useLanguage";
import { SHARED_COPY, pickText } from "../data/i18n";
import { PROCTOLOGY_CONDITIONS } from "../data/treatments";

export function LaserProctologyPage() {
  const { lang } = useLanguage();

  return (
    <>
      <SeoHead
        title="Laser Surgery & Proctology — Healing Hands Multispeciality Hospital"
        description="Structured anorectal care for piles (haemorrhoids), anal fissure, anal fistula, and pilonidal sinus with laser or conventional surgery in Vijayapura."
      />

      <section className="bg-surface-container-low px-gutter-md py-gutter-xl md:px-0 md:py-section-sm border-b border-outline-variant">
        <div className="mx-auto max-w-4xl md:px-gutter-xl flex flex-col gap-gutter-md">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-1.5 font-label text-label-sm text-on-surface-variant"
          >
            <Link to={ROUTES.home} className="hover:text-primary">
              {pickText(SHARED_COPY.navHome, lang)}
            </Link>
            <span aria-hidden="true">&gt;</span>
            <Link to={ROUTES.treatments} className="hover:text-primary">
              {lang === "kn" ? "ಶಸ್ತ್ರಚಿಕಿತ್ಸೆ" : "Surgeries"}
            </Link>
            <span aria-hidden="true">&gt;</span>
            <span className="text-on-surface">
              {lang === "kn" ? "ಲೇಸರ್ ಮತ್ತು ಪ್ರಾಕ್ಟಾಲಜಿ" : "Laser & Proctology"}
            </span>
          </nav>

          <span className="font-label text-label-sm uppercase tracking-wider text-secondary">
            {lang === "kn"
              ? "ವಿಭಾಗ 2 • ಲೇಸರ್ ಮತ್ತು ಪ್ರಾಕ್ಟಾಲಜಿ"
              : "CATEGORY 2 • FLAGSHIP PROCTOLOGY"}
          </span>
          <h1 className="font-headline text-display-lg-mobile md:text-headline-lg text-brand-navy text-balance">
            {lang === "kn"
              ? "ಲೇಸರ್ ಶಸ್ತ್ರಚಿಕಿತ್ಸೆ ಮತ್ತು ಪ್ರಾಕ್ಟಾಲಜಿ"
              : "Laser Surgery & Proctology"}
          </h1>
          <p className="font-body text-body-md md:text-body-lg text-on-surface-variant text-pretty">
            {lang === "kn"
              ? "ಮೂಲವ್ಯಾಧಿ, ಫಿಶರ್, ಫಿಸ್ಟುಲಾ ಮತ್ತು ಪೈಲೋನಿಡಲ್ ಸೈನಸ್‌ಗೆ ವೈದ್ಯಕೀಯ ಮೌಲ್ಯಮಾಪನದ ಆಧಾರದ ಮೇಲೆ ಲೇಸರ್ ಮತ್ತು ಸಾಂಪ್ರದಾಯಿಕ ಚಿಕಿತ್ಸೆಗಳು."
              : "Dedicated evaluation and treatment for piles, anal fissure, anal fistula, and pilonidal sinus—with laser or conventional surgery chosen based on clinical suitability."}
          </p>

          <ImageWithFallback
            src={STITCH_IMAGES.laserSuite}
            alt="Laser Surgery and Proctology"
            priority
            className="aspect-[16/9] w-full rounded-lg border border-outline-variant object-cover"
          />

          <div className="grid grid-cols-2 md:flex md:flex-wrap gap-gutter-sm md:gap-gutter-md">
            <Link
              to={ROUTES.contact}
              className="inline-flex items-center justify-center rounded bg-primary py-3 md:px-gutter-lg font-label text-label-md md:text-label-lg text-on-primary hover:bg-on-primary-container transition-colors duration-state-change"
            >
              {pickText(SHARED_COPY.ctaBookShort, lang)}
            </Link>
            <a
              href={buildWhatsAppUrl(
                "Hello Healing Hands Hospital, I would like to enquire about Laser Surgery and Proctology."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 rounded bg-secondary py-3 md:px-gutter-lg font-label text-label-md md:text-label-lg text-on-secondary hover:bg-on-secondary-container transition-colors duration-state-change"
            >
              <MessageCircle size={17} aria-hidden="true" />
              <span>{pickText(SHARED_COPY.ctaWhatsApp, lang)}</span>
            </a>
          </div>
        </div>
      </section>

      <section className="bg-surface px-gutter-md py-gutter-xl md:px-0 md:py-section-lg">
        <div className="mx-auto max-w-4xl md:px-gutter-xl flex flex-col gap-gutter-md">
          <h2 className="font-headline text-title-lg md:text-headline-sm text-brand-navy">
            {lang === "kn"
              ? "ಪ್ರಾಕ್ಟಾಲಜಿ ಅಡಿಯಲ್ಲಿ ಚಿಕಿತ್ಸೆ ನೀಡುವ ಸಮಸ್ಯೆಗಳು"
              : "Conditions Consolidated Under Proctology"}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
            {PROCTOLOGY_CONDITIONS.map((cond) => (
              <article
                key={cond.id}
                id={cond.id}
                className="rounded-lg border border-outline-variant bg-surface p-gutter-md md:p-gutter-lg flex flex-col gap-2"
              >
                <h3 className="font-headline text-title-md text-brand-navy">
                  {cond.number}. {pickText(cond.title, lang)}
                </h3>
                <p className="font-body text-body-sm md:text-body-md text-on-surface-variant">
                  {pickText(cond.description, lang)}
                </p>
              </article>
            ))}
          </div>

          <div className="rounded-lg border border-outline-variant bg-surface-container-low p-gutter-md md:p-gutter-lg flex flex-col gap-1.5">
            <span className="font-label text-label-sm uppercase tracking-wider text-secondary">
              {lang === "kn"
                ? "ಪ್ರಮುಖ ಪ್ರಾಕ್ಟಾಲಜಿ ಶಸ್ತ್ರಚಿಕಿತ್ಸಕರು"
                : "LEAD PROCTOLOGY SURGEON"}
            </span>
            <p className="font-headline text-title-md text-brand-navy">
              {HOSPITAL_CONFIG.leadSurgeon.name}
            </p>
            <p className="font-body text-body-sm text-on-surface-variant">
              {HOSPITAL_CONFIG.leadSurgeon.credentials} • Laser Proctology Specialist
            </p>
          </div>

          <div className="rounded-xl bg-primary p-gutter-lg text-on-primary flex flex-col md:flex-row md:items-center md:justify-between gap-gutter-md">
            <div className="flex flex-col gap-1">
              <h2 className="font-headline text-title-lg text-on-primary">
                {lang === "kn"
                  ? "ಶಸ್ತ್ರಚಿಕಿತ್ಸಾ ಸಮಾಲೋಚನೆ ಬೇಕೇ?"
                  : "Need a Surgical Consultation?"}
              </h2>
              <p className="font-body text-body-sm md:text-body-md text-primary-container">
                {lang === "kn"
                  ? "ಸಮಾಲೋಚನೆ ಲಭ್ಯತೆ ಮತ್ತು ಸೂಕ್ತ ಚಿಕಿತ್ಸಾ ಆಯ್ಕೆಗಳ ಕುರಿತು ವಿಚಾರಿಸಲು ಹೀಲಿಂಗ್ ಹ್ಯಾಂಡ್ಸ್ ಅನ್ನು ಸಂಪರ್ಕಿಸಿ."
                  : "Contact Healing Hands to enquire about consultation availability and appropriate treatment options."}
              </p>
            </div>
            <Link
              to={ROUTES.contact}
              className="hidden md:inline-flex shrink-0 items-center justify-center rounded bg-secondary px-gutter-lg py-3 font-label text-label-lg text-on-secondary hover:bg-on-secondary-container transition-colors duration-state-change"
            >
              {pickText(SHARED_COPY.ctaBookConsultation, lang)}
            </Link>
          </div>

          <div className="rounded-lg border border-outline-variant bg-surface p-gutter-md md:p-gutter-lg flex flex-col gap-2">
            <h3 className="font-headline text-title-md text-brand-navy">
              {lang === "kn"
                ? "ಸಂಬಂಧಿತ ಶಸ್ತ್ರಚಿಕಿತ್ಸಾ ವಿಭಾಗಗಳು"
                : "Related Surgical Categories"}
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <Link
                to="/specialities/general-surgery"
                className="font-body text-body-sm md:text-body-md text-primary hover:underline"
              >
                {lang === "kn"
                  ? "ಸಾಮಾನ್ಯ ಮತ್ತು ಲ್ಯಾಪರೊಸ್ಕೋಪಿಕ್ ಶಸ್ತ್ರಚಿಕಿತ್ಸೆ →"
                  : "General & Laparoscopic Surgery →"}
              </Link>
              <Link
                to="/specialities/gynaecology"
                className="font-body text-body-sm md:text-body-md text-primary hover:underline"
              >
                {lang === "kn"
                  ? "ಸ್ತ್ರೀರೋಗ ಶಸ್ತ್ರಚಿಕಿತ್ಸೆ →"
                  : "Gynaecological Surgery →"}
              </Link>
              <Link
                to="/specialities/orthopaedics"
                className="font-body text-body-sm md:text-body-md text-primary hover:underline"
              >
                {lang === "kn"
                  ? "ಮೂಳೆ ಶಸ್ತ್ರಚಿಕಿತ್ಸೆ →"
                  : "Orthopaedic Surgery →"}
              </Link>
              <Link
                to="/specialities/oncosurgery"
                className="font-body text-body-sm md:text-body-md text-primary hover:underline"
              >
                {lang === "kn" ? "ಆಂಕೊಸರ್ಜರಿ →" : "Oncosurgery →"}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
