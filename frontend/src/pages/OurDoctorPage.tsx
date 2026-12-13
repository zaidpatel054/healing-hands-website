import { CheckCircle2 } from "lucide-react";
import { Link } from "react-router-dom";
import { DoctorPortraitPlaceholder } from "../components/ui/DoctorPortraitPlaceholder";
import { SeoHead } from "../components/ui/SeoHead";
import { SpecialistNotice } from "../components/ui/SpecialistNotice";
import { HOSPITAL_CONFIG, ROUTES } from "../config/hospital";
import { useLanguage } from "../context/useLanguage";
import { SHARED_COPY, pickText } from "../data/i18n";
import { PUBLISHED_SPECIALITIES } from "../data/specialities";

const EXPERTISE_ITEMS = [
  {
    en: "General & Laparoscopic Surgery",
    kn: "ಸಾಮಾನ್ಯ ಮತ್ತು ಲ್ಯಾಪರೊಸ್ಕೋಪಿಕ್ ಶಸ್ತ್ರಚಿಕಿತ್ಸೆ",
  },
  {
    en: "Laser Treatment for Piles",
    kn: "ಮೂಲವ್ಯಾಧಿಗೆ ಲೇಸರ್ ಚಿಕಿತ್ಸೆ",
  },
  {
    en: "Anal Fissure, Fistula & Pilonidal Sinus",
    kn: "ಏನಲ್ ಫಿಶರ್, ಫಿಸ್ಟುಲಾ ಮತ್ತು ಪೈಲೋನಿಡಲ್ ಸೈನಸ್",
  },
];

const VISITING_CARD_SUBTITLES: Record<string, { en: string; kn: string }> = {
  gynaecology: {
    en: "Women's health & maternity",
    kn: "ಮಹಿಳೆಯರ ಆರೋಗ್ಯ ಮತ್ತು ಹೆರಿಗೆ ಆರೈಕೆ",
  },
  orthopaedics: {
    en: "Bone, joint & fracture care",
    kn: "ಮೂಳೆ, ಕೀಲು ಮತ್ತು ಮುರಿತ ಆರೈಕೆ",
  },
  "general-medicine": {
    en: "Adult physician care",
    kn: "ವಯಸ್ಕರ ವೈದ್ಯಕೀಯ ಸಮಾಲೋಚನೆ",
  },
  paediatrics: {
    en: "Infant & child health",
    kn: "ಶಿಶು ಮತ್ತು ಮಕ್ಕಳ ಆರೋಗ್ಯ",
  },
  oncosurgery: {
    en: "Surgical oncology consultations",
    kn: "ಶಸ್ತ್ರಚಿಕಿತ್ಸಾ ಆಂಕೊಲಾಜಿ ಸಮಾಲೋಚನೆಗಳು",
  },
};

export function OurDoctorPage() {
  const { lang } = useLanguage();
  // Only pages that are published appear here; unpublished templates stay off.
  const visitingSpecialities = PUBLISHED_SPECIALITIES.filter((s) => !s.isCore);

  return (
    <>
      <SeoHead
        title="Our Doctor & Medical Team — Healing Hands Multispeciality Hospital"
        description="Meet Dr. Mohammed Saquib Patel (MBBS, MS General Surgery) and our coordinated visiting specialist network at Healing Hands Multispeciality Hospital, Vijayapura."
      />

      <section className="bg-surface-container-low px-gutter-md py-gutter-xl md:px-0 md:py-section-sm border-b border-outline-variant">
        <div className="mx-auto max-w-5xl md:px-gutter-xl flex flex-col gap-gutter-sm">
          <span className="font-label text-label-sm uppercase tracking-wider text-secondary">
            {lang === "kn"
              ? "ಪ್ರಮುಖ ವೈದ್ಯಕೀಯ ನಾಯಕತ್ವ"
              : "CORE MEDICAL LEADERSHIP"}
          </span>
          <h1 className="font-headline text-display-lg-mobile md:text-headline-lg text-brand-navy">
            {lang === "kn"
              ? "ನಮ್ಮ ವೈದ್ಯರು ಮತ್ತು ತಜ್ಞರ ಜಾಲ"
              : "Our Doctor & Specialist Network"}
          </h1>
          <p className="font-body text-body-md md:text-body-lg text-on-surface-variant max-w-2xl">
            {lang === "kn"
              ? "ಡಾ. ಮೊಹಮ್ಮದ್ ಸಾಕಿಬ್ ಪಟೇಲ್ ಅವರ ಶಸ್ತ್ರಚಿಕಿತ್ಸಾ ನಾಯಕತ್ವ ಮತ್ತು ಭೇಟಿ ನೀಡುವ ತಜ್ಞ ವೈದ್ಯರ ಸೇವೆ."
              : "Surgical leadership by Dr. Mohammed Saquib Patel, supported by a coordinated visiting specialist network."}
          </p>
        </div>
      </section>

      {/* DOCTOR CARD */}
      <section className="bg-surface px-gutter-md py-gutter-xl md:px-0 md:py-section-lg border-b border-outline-variant">
        <div className="mx-auto max-w-5xl md:px-gutter-xl">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-md md:gap-gutter-xl rounded-xl border border-outline-variant bg-surface p-gutter-md md:p-gutter-xl shadow-sm items-start">
            <div className="md:col-span-5">
              <DoctorPortraitPlaceholder variant="compact" priority />
            </div>

            <div className="md:col-span-7 flex flex-col gap-gutter-md">
              <div className="flex flex-wrap gap-1.5">
                {[
                  { en: "General Surgeon", kn: "ಜನರಲ್ ಸರ್ಜನ್" },
                  { en: "Laparoscopic Specialist", kn: "ಲ್ಯಾಪರೊಸ್ಕೋಪಿಕ್ ತಜ್ಞರು" },
                  { en: "Laser Proctology", kn: "ಲೇಸರ್ ಪ್ರಾಕ್ಟಾಲಜಿ" },
                ].map((badge) => (
                  <span
                    key={badge.en}
                    data-component-id="badge-status"
                    data-component-type="badge"
                    data-component-variant="status"
                    role="status"
                    className="inline-flex items-center rounded-full bg-secondary-container px-3 py-1 font-label text-label-sm text-on-secondary-container"
                  >
                    {lang === "kn" ? badge.kn : badge.en}
                  </span>
                ))}
              </div>

              <div>
                <h2 className="font-headline text-headline-lg-mobile md:text-headline-md text-brand-navy">
                  {lang === "kn"
                    ? "ಡಾ. ಮೊಹಮ್ಮದ್ ಸಾಕಿಬ್ ಪಟೇಲ್"
                    : HOSPITAL_CONFIG.leadSurgeon.name}
                </h2>
                <p className="font-title text-title-md text-on-surface mt-0.5">
                  {HOSPITAL_CONFIG.leadSurgeon.credentials}
                </p>
              </div>

              <p className="font-body text-body-md text-on-surface-variant">
                {lang === "kn"
                  ? "ವಿಜಯಪುರದ ಹೀಲಿಂಗ್ ಹ್ಯಾಂಡ್ಸ್ ಆಸ್ಪತ್ರೆಯ ಪ್ರಮುಖ ಶಸ್ತ್ರಚಿಕಿತ್ಸಕರು. ಸಾಮಾನ್ಯ ಶಸ್ತ್ರಚಿಕಿತ್ಸೆ, ಲ್ಯಾಪರೊಸ್ಕೋಪಿಕ್ ಶಸ್ತ್ರಚಿಕಿತ್ಸೆ ಮತ್ತು ಲೇಸರ್ ಪ್ರಾಕ್ಟಾಲಜಿಯಲ್ಲಿ ಪರಿಣತರು."
                  : "Primary surgical leader at Healing Hands Multispeciality Hospital in Vijayapura, specialising in General Surgery, Laparoscopic Surgery, and Laser Proctology for piles, anal fissure, fistula, and pilonidal sinus."}
              </p>

              <div className="rounded-lg border border-outline-variant bg-surface-container-low p-gutter-md">
                <h3 className="font-headline text-title-md text-brand-navy mb-2">
                  {lang === "kn"
                    ? "ಪ್ರಮುಖ ಪರಿಣತಿ ಕ್ಷೇತ್ರಗಳು"
                    : "Core Areas of Expertise"}
                </h3>
                <ul className="flex flex-col gap-1.5 font-body text-body-sm md:text-body-md text-on-surface-variant">
                  {EXPERTISE_ITEMS.map((item) => (
                    <li key={item.en} className="flex items-center gap-2">
                      <CheckCircle2
                        size={18}
                        className="text-secondary shrink-0"
                        aria-hidden="true"
                      />
                      <span>{lang === "kn" ? item.kn : item.en}</span>
                    </li>
                  ))}
                </ul>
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
          </div>
        </div>
      </section>

      {/* VISITING SPECIALISTS */}
      <section className="bg-surface-container-low px-gutter-md py-gutter-xl md:px-0 md:py-section-lg">
        <div className="mx-auto max-w-5xl md:px-gutter-xl">
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-md text-brand-navy mb-2">
            {lang === "kn"
              ? "ಭೇಟಿ ನೀಡುವ ತಜ್ಞ ವೈದ್ಯರ ಜಾಲ"
              : "Visiting Specialist Network"}
          </h2>

          <SpecialistNotice variant="white" compact className="mb-gutter-md" />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-sm md:gap-gutter-md">
            {visitingSpecialities.map((spec) => {
              const sub = VISITING_CARD_SUBTITLES[spec.slug];
              return (
                <div
                  key={spec.slug}
                  className="rounded-lg border border-outline-variant bg-surface p-gutter-md flex items-center justify-between gap-gutter-md"
                >
                  <div>
                    <Link
                      to={spec.route}
                      className="font-headline text-title-md text-brand-navy hover:underline"
                    >
                      {pickText(spec.title, lang)}
                    </Link>
                    <p className="font-body text-body-sm text-on-surface-variant">
                      {sub ? pickText(sub, lang) : pickText(spec.badge, lang)}
                    </p>
                  </div>
                  <Link
                    to={ROUTES.contact}
                    className="font-label text-label-md text-primary hover:underline shrink-0"
                  >
                    {lang === "kn" ? "ವಿಚಾರಿಸಿ" : "Enquire"}
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
