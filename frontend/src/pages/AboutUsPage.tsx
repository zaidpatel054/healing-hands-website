import { Link } from "react-router-dom";
import { ImageWithFallback } from "../components/ui/ImageWithFallback";
import { SeoHead } from "../components/ui/SeoHead";
import { HOSPITAL_CONFIG, ROUTES, STITCH_IMAGES } from "../config/hospital";
import { useLanguage } from "../context/useLanguage";
import { SHARED_COPY, pickText } from "../data/i18n";

export function AboutUsPage() {
  const { lang } = useLanguage();

  return (
    <>
      <SeoHead
        title="About Us — Healing Hands Multispeciality Hospital | Vijayapura"
        description="Learn about Healing Hands Multispeciality Hospital in Vijayapura, led by Dr. Mohammed Saquib Patel with coordinated visiting specialists across North Karnataka."
      />

      <section className="bg-surface-container-low px-gutter-md py-gutter-xl md:px-0 md:py-section-sm border-b border-outline-variant">
        <div className="mx-auto max-w-4xl md:px-gutter-xl flex flex-col gap-gutter-sm">
          <span className="font-label text-label-sm uppercase tracking-wider text-secondary">
            {lang === "kn" ? "ಹೀಲಿಂಗ್ ಹ್ಯಾಂಡ್ಸ್ ಬಗ್ಗೆ" : "ABOUT HEALING HANDS"}
          </span>
          <h1 className="font-headline text-display-lg-mobile md:text-headline-lg text-brand-navy text-balance">
            {lang === "kn"
              ? "ಬಲವಾದ ಶಸ್ತ್ರಚಿಕಿತ್ಸಾ ಗುರುತು. ವಿಶಾಲ ಬಹುತಜ್ಞ ಸೇವೆ."
              : "Strong Surgical Identity. Broad Multispeciality Access."}
          </h1>
          <p className="font-body text-body-md md:text-body-lg text-on-surface-variant">
            {lang === "kn"
              ? "ವಿಜಯಪುರದಲ್ಲಿರುವ ಆಸ್ಪತ್ರೆ, ಉತ್ತರ ಕರ್ನಾಟಕ ಮತ್ತು ಹೊರಗಿನ ರೋಗಿಗಳಿಗೆ ಸೇವೆ ಸಲ್ಲಿಸುತ್ತಿದೆ."
              : "Located in Vijayapura, serving patients across surrounding districts, North Karnataka, and beyond."}
          </p>
        </div>
      </section>

      <section className="bg-surface px-gutter-md py-gutter-xl md:px-0 md:py-section-lg">
        <div className="mx-auto max-w-4xl md:px-gutter-xl flex flex-col gap-gutter-md md:gap-gutter-lg">
          <ImageWithFallback
            src={STITCH_IMAGES.heroCare}
            alt={pickText(SHARED_COPY.hospitalExteriorAlt, lang)}
            priority
            className="aspect-[4/3] md:aspect-[16/9] w-full rounded-lg border border-outline-variant object-cover"
          />

          <h2 className="font-headline text-headline-lg-mobile md:text-headline-md text-brand-navy">
            {lang === "kn"
              ? "ಸುಧಾರಿತ ಶಸ್ತ್ರಚಿಕಿತ್ಸಾ ಆರೈಕೆ. ಸಮಗ್ರ ಆರೋಗ್ಯ ಸೇವೆ."
              : "Advanced Surgical Care. Comprehensive Healthcare."}
          </h2>

          <p className="font-body text-body-md md:text-body-lg text-on-surface-variant text-pretty">
            {lang === "kn"
              ? "ಡಾ. ಮೊಹಮ್ಮದ್ ಸಾಕಿಬ್ ಪಟೇಲ್ ಅವರ ಲ್ಯಾಪರೊಸ್ಕೋಪಿಕ್ ಮತ್ತು ಲೇಸರ್ ಚಿಕಿತ್ಸೆಗಳೊಂದಿಗೆ ಭೇಟಿ ನೀಡುವ ತಜ್ಞ ವೈದ್ಯರ ಸೇವೆ ಲಭ್ಯವಿದೆ."
              : "Healing Hands combines minimally invasive laparoscopic surgery and laser proctology led by Dr. Mohammed Saquib Patel with coordinated visiting specialists across Gynaecology, Orthopaedics, General Medicine, Paediatrics, and Oncosurgery."}
          </p>

          <div className="rounded-lg border border-outline-variant bg-surface-container-low p-gutter-md md:p-gutter-lg flex flex-col gap-2">
            <span
              data-component-id="badge-status"
              data-component-type="badge"
              data-component-variant="status"
              role="status"
              className="w-fit rounded-full bg-secondary-container px-3 py-1 font-label text-label-sm text-on-secondary-container"
            >
              {lang === "kn"
                ? "ಪ್ರಮುಖ ಶಸ್ತ್ರಚಿಕಿತ್ಸಾ ನಾಯಕತ್ವ"
                : "Primary Surgical Leadership"}
            </span>
            <p className="font-headline text-title-md md:text-title-lg text-brand-navy">
              {HOSPITAL_CONFIG.leadSurgeon.name}
            </p>
            <p className="font-body text-body-sm md:text-body-md text-on-surface-variant">
              {HOSPITAL_CONFIG.leadSurgeon.credentials}
            </p>
            <Link
              to={ROUTES.doctor}
              className="font-label text-label-md text-primary hover:underline mt-1 w-fit"
            >
              {lang === "kn" ? "ವೈದ್ಯರ ವಿವರ ನೋಡಿ →" : "View Doctor Profile →"}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
