import { CheckCircle2 } from "lucide-react";
import { Link } from "react-router-dom";
import { ImageWithFallback } from "../components/ui/ImageWithFallback";
import { SeoHead } from "../components/ui/SeoHead";
import { HOSPITAL_CONFIG, ROUTES, STITCH_IMAGES } from "../config/hospital";
import { useLanguage } from "../context/useLanguage";
import { SHARED_COPY, pickText } from "../data/i18n";

export function LaparoscopicSurgeryPage() {
  const { lang } = useLanguage();

  return (
    <>
      <SeoHead
        title="Laparoscopic Surgery — Healing Hands Multispeciality Hospital"
        description="Minimally invasive keyhole laparoscopic surgery across General Surgery and Gynaecology led by Dr. Mohammed Saquib Patel in Vijayapura."
      />

      <section className="bg-surface-container-low px-gutter-md py-gutter-xl md:px-0 md:py-section-sm border-b border-outline-variant">
        <div className="mx-auto max-w-4xl md:px-gutter-xl flex flex-col gap-gutter-md">
          <nav
            aria-label="Breadcrumb"
            className="hidden md:flex flex-wrap items-center gap-1.5 font-label text-label-sm text-on-surface-variant"
          >
            <Link to={ROUTES.home} className="hover:text-primary">
              {pickText(SHARED_COPY.navHome, lang)}
            </Link>
            <span aria-hidden="true">&gt;</span>
            <Link to={ROUTES.treatments} className="hover:text-primary">
              {pickText(SHARED_COPY.navTreatments, lang)}
            </Link>
            <span aria-hidden="true">&gt;</span>
            <span className="text-on-surface">
              {lang === "kn"
                ? "ಲ್ಯಾಪರೊಸ್ಕೋಪಿಕ್ ಶಸ್ತ್ರಚಿಕಿತ್ಸೆ"
                : "Laparoscopic Surgery"}
            </span>
          </nav>

          <span className="font-label text-label-sm uppercase tracking-wider text-secondary">
            {lang === "kn" ? "ಸುಧಾರಿತ ಶಸ್ತ್ರಚಿಕಿತ್ಸೆ" : "ADVANCED SURGICAL CARE"}
          </span>
          <h1 className="font-headline text-display-lg-mobile md:text-headline-lg text-brand-navy">
            {lang === "kn"
              ? "ಲ್ಯಾಪರೊಸ್ಕೋಪಿಕ್ ಶಸ್ತ್ರಚಿಕಿತ್ಸೆ"
              : "Laparoscopic Surgery"}
          </h1>
          <p className="font-body text-body-md md:text-body-lg text-on-surface-variant">
            {lang === "kn"
              ? "ಸಾಮಾನ್ಯ ಶಸ್ತ್ರಚಿಕಿತ್ಸೆ ಮತ್ತು ಸ್ತ್ರೀರೋಗ ವಿಭಾಗಗಳಲ್ಲಿ ಸಣ್ಣ ಕೀಹೋಲ್ ಛೇದನಗಳ ಮೂಲಕ ಮಾಡಲಾಗುವ ಕನಿಷ್ಠ ಆಕ್ರಮಣಕಾರಿ ಶಸ್ತ್ರಚಿಕಿತ್ಸೆ."
              : "Minimally invasive keyhole surgery across General Surgery and Gynaecology, tailored to each patient's clinical evaluation."}
          </p>
          <ImageWithFallback
            src={STITCH_IMAGES.laparoscopic}
            alt="Laparoscopic Surgery"
            priority
            className="aspect-[16/9] w-full rounded-lg border border-outline-variant object-cover"
          />
        </div>
      </section>

      <section className="bg-surface px-gutter-md py-gutter-xl md:px-0 md:py-section-lg">
        <div className="mx-auto max-w-4xl md:px-gutter-xl flex flex-col gap-gutter-md md:gap-gutter-lg">
          <div className="rounded-lg border border-outline-variant bg-surface-container-low p-gutter-md md:p-gutter-lg">
            <h2 className="font-headline text-title-lg text-brand-navy mb-2 md:mb-3">
              {lang === "kn"
                ? "ಸಾಮಾನ್ಯ ಶಸ್ತ್ರಚಿಕಿತ್ಸೆ ಮತ್ತು ಸ್ತ್ರೀರೋಗ ವಿಭಾಗ"
                : "General Surgery & Gynaecology"}
            </h2>
            <ul className="flex flex-col gap-2 font-body text-body-sm md:text-body-md text-on-surface-variant">
              <li className="flex items-start gap-2">
                <CheckCircle2
                  size={18}
                  className="text-secondary shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span>
                  {lang === "kn"
                    ? "ಲ್ಯಾಪರೊಸ್ಕೋಪಿಕ್ ಪಿತ್ತಕೋಶ, ಹರ್ನಿಯಾ ಮತ್ತು ಅಪೆಂಡಿಕ್ಸ್ ಶಸ್ತ್ರಚಿಕಿತ್ಸೆ"
                    : "Laparoscopic cholecystectomy, hernia & appendicectomy"}
                </span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2
                  size={18}
                  className="text-secondary shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span>
                  {lang === "kn"
                    ? "ಲ್ಯಾಪರೊಸ್ಕೋಪಿಕ್ ಹಿಸ್ಟರೆಕ್ಟಮಿ ಮತ್ತು ರೋಗನಿರ್ಣಯ ಲ್ಯಾಪರೊಸ್ಕೋಪಿ"
                    : "Laparoscopic hysterectomy & diagnostic laparoscopy"}
                </span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2
                  size={18}
                  className="text-secondary shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span>
                  {lang === "kn" ? "ಸಂಬಂಧಿತ: " : "Related: "}
                  <Link
                    to={ROUTES.laserProctology}
                    className="text-primary underline"
                  >
                    {lang === "kn"
                      ? "ಲೇಸರ್ ಶಸ್ತ್ರಚಿಕಿತ್ಸೆ ಮತ್ತು ಪ್ರಾಕ್ಟಾಲಜಿ"
                      : "Laser Surgery & Proctology"}
                  </Link>
                </span>
              </li>
            </ul>
          </div>

          <div className="rounded-lg border border-outline-variant bg-surface p-gutter-md md:p-gutter-lg flex flex-col gap-1.5">
            <span className="font-label text-label-sm uppercase tracking-wider text-secondary">
              {lang === "kn" ? "ಪ್ರಮುಖ ಶಸ್ತ್ರಚಿಕಿತ್ಸಕರು" : "LEAD SURGEON"}
            </span>
            <p className="font-headline text-title-md text-brand-navy">
              {HOSPITAL_CONFIG.leadSurgeon.name}
            </p>
            <p className="font-body text-body-sm text-on-surface-variant">
              {HOSPITAL_CONFIG.leadSurgeon.credentials}
            </p>
          </div>

          <Link
            to={ROUTES.contact}
            data-component-id="button-primary"
            data-component-type="button"
            data-component-variant="primary"
            className="inline-flex w-full md:w-fit items-center justify-center rounded bg-primary px-gutter-lg py-3 font-label text-label-lg text-on-primary shadow-sm hover:bg-on-primary-container transition-colors duration-state-change"
          >
            {pickText(SHARED_COPY.ctaBookConsultation, lang)}
          </Link>
        </div>
      </section>
    </>
  );
}
