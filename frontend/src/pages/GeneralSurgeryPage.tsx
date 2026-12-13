import {
  Activity,
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  ClipboardCheck,
  ClipboardList,
  Footprints,
  HeartPulse,
  Hospital,
  MessageCircle,
  Microscope,
  Phone,
  Pill,
  Scissors,
  Search,
  Stethoscope,
  Utensils,
  CalendarCheck,
} from "lucide-react";
import { useMemo } from "react";
import { Link } from "react-router-dom";
import { AccordionGroup } from "../components/ui/Accordion";
import { DoctorPortraitPlaceholder } from "../components/ui/DoctorPortraitPlaceholder";
import { ImageWithFallback } from "../components/ui/ImageWithFallback";
import { SeoHead } from "../components/ui/SeoHead";
import {
  HOSPITAL_CONFIG,
  ROUTES,
  buildWhatsAppUrl,
} from "../config/hospital";
import { useLanguage } from "../context/useLanguage";
import {
  GS_CONDITIONS,
  GS_CONSULTATION_STEPS,
  GS_CONSULT_REASONS,
  GS_FAQS,
  GS_IMAGES,
  GS_PREPARATION_ITEMS,
  GS_RECOVERY_ITEMS,
  GS_SCOPE_AREAS,
  GS_SURGEON_STAT,
  GS_TRUST_ITEMS,
} from "../data/generalSurgery";
import { SHARED_COPY, pickText } from "../data/i18n";

const CONSULTATION_ICONS = [Stethoscope, Search, Microscope, ClipboardList];
const RECOVERY_ICONS = [
  HeartPulse,
  Pill,
  Footprints,
  Utensils,
  Activity,
  CalendarCheck,
];
const TRUST_ICONS = [
  Stethoscope,
  Scissors,
  Activity,
  Hospital,
  HeartPulse,
  ClipboardCheck,
];

const SURGEON_QUALIFICATIONS = [
  "MBBS",
  "MS General Surgery",
  "Diploma in Laparoscopic & MIS",
  "Clinical Diploma in Laser Proctology",
];

export function GeneralSurgeryPage() {
  const { lang } = useLanguage();

  const whatsappUrl = buildWhatsAppUrl(
    "Hello Healing Hands Hospital, I would like to book a General Surgery consultation."
  );
  const teamWhatsappUrl = buildWhatsAppUrl(
    "Hello Healing Hands Hospital, I would like to speak to your team about a general surgical concern."
  );

  const faqs = useMemo(
    () =>
      GS_FAQS.map((faq) => ({
        id: faq.id,
        question: pickText(faq.question, lang),
        answer: pickText(faq.answer, lang),
        links: faq.links?.map((link) => ({
          label: pickText(link.label, lang),
          to: link.to,
        })),
      })),
    [lang]
  );

  const structuredData = useMemo(() => {
    const origin = typeof window === "undefined" ? "" : window.location.origin;
    const pageUrl = `${origin}/specialities/general-surgery`;

    return [
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${origin}/` },
          {
            "@type": "ListItem",
            position: 2,
            name: "Our Specialities",
            item: `${origin}/specialities`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: "General Surgery",
            item: pageUrl,
          },
        ],
      },
      {
        "@context": "https://schema.org",
        "@type": "MedicalWebPage",
        name: "General Surgery in Vijayapura",
        description:
          "General surgical consultation and treatment information for patients in Vijayapura, including gallstones, hernia, appendicitis, cysts and anorectal conditions.",
        url: pageUrl,
        about: {
          "@type": "MedicalSpecialty",
          name: "General Surgery",
        },
        isPartOf: {
          "@type": "WebSite",
          name: HOSPITAL_CONFIG.name,
          url: origin,
        },
      },
      {
        "@context": "https://schema.org",
        "@type": "Physician",
        name: HOSPITAL_CONFIG.leadSurgeon.name,
        medicalSpecialty: "Surgical",
        worksFor: {
          "@type": "Hospital",
          name: HOSPITAL_CONFIG.name,
          address: {
            "@type": "PostalAddress",
            addressLocality: HOSPITAL_CONFIG.city,
            addressRegion: HOSPITAL_CONFIG.state,
            addressCountry: "IN",
          },
        },
        hasCredential: SURGEON_QUALIFICATIONS.map((qualification) => ({
          "@type": "EducationalOccupationalCredential",
          credentialCategory: "degree",
          name: qualification,
        })),
      },
    ];
  }, []);

  const sectionLabel = "font-label text-label-sm uppercase tracking-wider text-secondary";

  return (
    <>
      <SeoHead
        title="General Surgery in Vijayapura | Healing Hands Multispeciality Hospital"
        description="Explore general surgical consultation and treatment options at Healing Hands Multispeciality Hospital, Vijayapura. Learn about gallstones, hernia, appendicitis and more."
        image={GS_IMAGES.hero}
        structuredData={structuredData}
      />

      {/* SECTION 1 — HERO */}
      <section className="relative overflow-hidden border-b border-outline-variant bg-surface-container-low px-gutter-md py-gutter-xl md:px-0 md:py-section-lg">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-primary-container/60 blur-2xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-32 -left-20 h-72 w-72 rounded-full bg-secondary-container/70 blur-2xl"
        />

        <div className="relative mx-auto grid max-w-7xl items-center gap-gutter-xl lg:grid-cols-12 md:px-gutter-xl">
          <div className="flex flex-col gap-gutter-md lg:col-span-6">
            <nav
              aria-label={pickText(SHARED_COPY.a11yBreadcrumb, lang)}
              className="hidden md:flex flex-wrap items-center gap-1.5 font-label text-label-sm text-on-surface-variant"
            >
              <Link to={ROUTES.home} className="hover:text-primary">
                {pickText(SHARED_COPY.navHome, lang)}
              </Link>
              <ChevronRight size={14} aria-hidden="true" />
              <Link to={ROUTES.specialities} className="hover:text-primary">
                {pickText(SHARED_COPY.navSpecialities, lang)}
              </Link>
              <ChevronRight size={14} aria-hidden="true" />
              <span className="text-on-surface">
                {lang === "kn" ? "ಸಾಮಾನ್ಯ ಶಸ್ತ್ರಚಿಕಿತ್ಸೆ" : "General Surgery"}
              </span>
            </nav>

            <span className={sectionLabel}>
              {lang === "kn"
                ? "ಪ್ರಮುಖ ಶಸ್ತ್ರಚಿಕಿತ್ಸಾ ವಿಭಾಗ • ವಿಜಯಪುರ"
                : "CORE SURGICAL DEPARTMENT • VIJAYAPURA"}
            </span>

            <h1 className="font-headline text-display-lg-mobile md:text-display-lg text-brand-navy text-balance">
              {lang === "kn"
                ? "ವಿಜಯಪುರದಲ್ಲಿ ಸಾಮಾನ್ಯ ಶಸ್ತ್ರಚಿಕಿತ್ಸೆ"
                : "General Surgery in Vijayapura"}
            </h1>

            <p className="max-w-2xl font-title text-title-lg md:text-headline-sm text-on-surface text-pretty">
              {lang === "kn"
                ? "ವ್ಯಾಪಕ ಶ್ರೇಣಿಯ ಸಾಮಾನ್ಯ ಶಸ್ತ್ರಚಿಕಿತ್ಸಾ ಸಮಸ್ಯೆಗಳಿಗೆ ತಜ್ಞರ ಮೌಲ್ಯಮಾಪನ ಮತ್ತು ಚಿಕಿತ್ಸೆ."
                : "Expert surgical evaluation and treatment for a wide range of general surgical conditions."}
            </p>

            <p className="max-w-2xl font-body text-body-md md:text-body-lg text-on-surface-variant text-pretty">
              {lang === "kn"
                ? "ಸಾಮಾನ್ಯ ಹೊಟ್ಟೆ ಸಮಸ್ಯೆಗಳಿಂದ ಸುಧಾರಿತ ಶಸ್ತ್ರಚಿಕಿತ್ಸಾ ವಿಧಾನಗಳವರೆಗೆ, ನಮ್ಮ ತಂಡ ಪ್ರತಿ ರೋಗಿಯ ಅಗತ್ಯಗಳ ಆಧಾರದ ಮೇಲೆ ವೈಯಕ್ತಿಕ ಮೌಲ್ಯಮಾಪನ ಮತ್ತು ಚಿಕಿತ್ಸಾ ಯೋಜನೆಯನ್ನು ಒದಗಿಸುತ್ತದೆ."
                : "From common abdominal conditions to advanced surgical procedures, our team provides personalised assessment and treatment planning based on each patient's needs."}
            </p>

            <div className="flex flex-col gap-gutter-sm pt-gutter-xs sm:flex-row">
              <Link
                to={ROUTES.contact}
                data-component-id="button-primary"
                data-component-type="button"
                data-component-variant="primary"
                className="inline-flex items-center justify-center gap-2 rounded bg-primary px-gutter-lg py-3 font-label text-label-lg text-on-primary shadow-sm transition-colors duration-state-change hover:bg-on-primary-container"
              >
                {lang === "kn" ? "ಸಮಾಲೋಚನೆ ಬುಕ್ ಮಾಡಿ" : "Book a Consultation"}
                <ArrowRight size={18} aria-hidden="true" />
              </Link>
              <a
                href={teamWhatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded border border-primary bg-surface px-gutter-lg py-3 font-label text-label-lg text-primary transition-colors duration-state-change hover:bg-surface-container-low"
              >
                <MessageCircle size={18} aria-hidden="true" />
                {lang === "kn" ? "ನಮ್ಮ ತಂಡದೊಂದಿಗೆ ಮಾತನಾಡಿ" : "Talk to Our Team"}
              </a>
            </div>

            <ul className="flex flex-col gap-2 border-t border-outline-variant pt-gutter-md sm:flex-row sm:flex-wrap sm:gap-x-gutter-lg">
              {[
                lang === "kn"
                  ? "ಸಮಗ್ರ ಶಸ್ತ್ರಚಿಕಿತ್ಸಾ ಸಮಾಲೋಚನೆ"
                  : "Comprehensive surgical consultation",
                lang === "kn"
                  ? "ಲ್ಯಾಪರೊಸ್ಕೋಪಿಕ್ ಮತ್ತು ಲೇಸರ್ ಆಯ್ಕೆಗಳು"
                  : "Laparoscopic & laser-based options",
                lang === "kn"
                  ? "ಮಾಡ್ಯುಲರ್ ಒಟಿ, ಐಸಿಯು ಮತ್ತು ತುರ್ತು ಆರೈಕೆ"
                  : "Modular OT, ICU & emergency support",
              ].map((highlight) => (
                <li
                  key={highlight}
                  className="flex items-center gap-1.5 font-label text-label-md text-on-surface-variant"
                >
                  <CheckCircle2
                    size={16}
                    className="shrink-0 text-secondary"
                    aria-hidden="true"
                  />
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-6">
            <ImageWithFallback
              src={GS_IMAGES.hero}
              alt={
                lang === "kn"
                  ? "ಶಸ್ತ್ರಚಿಕಿತ್ಸಾ ತಂಡ ಆಪರೇಷನ್ ಥಿಯೇಟರ್‌ನಲ್ಲಿ ಸಾಮಾನ್ಯ ಶಸ್ತ್ರಚಿಕಿತ್ಸೆ ನಡೆಸುತ್ತಿರುವುದು"
                  : "Surgical team performing a general surgical procedure in an operating theatre"
              }
              priority
              className="aspect-[16/9] w-full rounded-xl border border-outline-variant object-cover shadow-md"
            />
            <p className="mt-2 text-right font-body text-body-sm text-on-surface-variant">
              {lang === "kn" ? "ಪ್ರಾತಿನಿಧಿಕ ಚಿತ್ರ" : "Representative image"}
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 2 — WHAT IS GENERAL SURGERY */}
      <section className="bg-surface px-gutter-md py-section-md md:px-0 md:py-section-lg">
        <div className="mx-auto grid max-w-7xl gap-gutter-xl md:px-gutter-xl lg:grid-cols-[1.15fr_0.85fr] lg:items-start">
          <div className="flex flex-col gap-gutter-md">
            <span className={sectionLabel}>
              {lang === "kn" ? "01 | ಮೂಲಭೂತ ಮಾಹಿತಿ" : "01 | THE BASICS"}
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-brand-navy">
              {lang === "kn" ? "ಸಾಮಾನ್ಯ ಶಸ್ತ್ರಚಿಕಿತ್ಸೆ ಎಂದರೇನು?" : "What is General Surgery?"}
            </h2>
            <p className="font-body text-body-md md:text-body-lg text-on-surface-variant">
              {lang === "kn"
                ? "ಸಾಮಾನ್ಯ ಶಸ್ತ್ರಚಿಕಿತ್ಸೆ ಎಂದರೆ ದೇಹದ ವಿವಿಧ ಭಾಗಗಳಲ್ಲಿ, ವಿಶೇಷವಾಗಿ ಹೊಟ್ಟೆ ಮತ್ತು ಅದಕ್ಕೆ ಸಂಬಂಧಿಸಿದ ಅಂಗಗಳಲ್ಲಿ ಕಾಣಿಸಿಕೊಳ್ಳುವ ಸಮಸ್ಯೆಗಳ ರೋಗನಿರ್ಣಯ ಮತ್ತು ಚಿಕಿತ್ಸೆಗೆ ಸಂಬಂಧಿಸಿದ ಶಸ್ತ್ರಚಿಕಿತ್ಸಾ ವಿಭಾಗ."
                : "General Surgery is a surgical speciality concerned with diagnosing and treating conditions affecting different parts of the body, particularly the abdomen and associated organs."}
            </p>
            <p className="font-body text-body-md text-on-surface-variant">
              {lang === "kn"
                ? "ಸಾಮಾನ್ಯ ಶಸ್ತ್ರಚಿಕಿತ್ಸಕರು ಪಿತ್ತಕೋಶ, ಅಪೆಂಡಿಕ್ಸ್, ಹರ್ನಿಯಾ, ಜೀರ್ಣಾಂಗ ವ್ಯವಸ್ಥೆ, ಗುದ ಮತ್ತು ಗುದನಾಳದ ಭಾಗ ಹಾಗೂ ಆಯ್ದ ಸಿಸ್ಟ್ ಮತ್ತು ಮೃದು ಅಂಗಾಂಶ ಸಮಸ್ಯೆಗಳನ್ನು ಮೌಲ್ಯಮಾಪನ ಮಾಡಿ ನಿರ್ವಹಿಸಬಹುದು."
                : "General surgeons may evaluate and manage conditions involving the gallbladder, appendix, hernias, the gastrointestinal tract, the anorectal region, and selected cysts and soft-tissue conditions."}
            </p>
            <p className="font-body text-body-md text-on-surface-variant">
              {lang === "kn"
                ? "ಎಲ್ಲಾ ಸಮಸ್ಯೆಗಳಿಗೂ ಶಸ್ತ್ರಚಿಕಿತ್ಸೆ ಅಗತ್ಯವಿಲ್ಲ. ವೈದ್ಯಕೀಯ ತಪಾಸಣೆಯ ನಂತರ ವೀಕ್ಷಣೆ, ಔಷಧಿ, ಜೀವನಶೈಲಿ ಬದಲಾವಣೆ ಅಥವಾ ಶಸ್ತ್ರಚಿಕಿತ್ಸೆಯನ್ನು ಪರಿಗಣಿಸಬಹುದು. ಅಗತ್ಯವಿದ್ದಲ್ಲಿ ಇತರ ವಿಭಾಗಗಳ ತಜ್ಞರ ಸಹಕಾರವನ್ನೂ ಪಡೆಯಲಾಗುತ್ತದೆ."
                : "Not every condition requires an operation. Assessment may lead to observation, medication, lifestyle guidance or surgery. Where needed, input from other specialities is coordinated as part of your care."}
            </p>
          </div>

          <div className="rounded-xl border border-outline-variant bg-gradient-to-br from-surface-container-low via-surface to-secondary-container/40 p-gutter-md shadow-sm md:p-gutter-lg">
            <h3 className="font-headline text-title-lg text-brand-navy">
              {lang === "kn"
                ? "ಸಾಮಾನ್ಯ ಶಸ್ತ್ರಚಿಕಿತ್ಸಕರು ಪರೀಕ್ಷಿಸುವ ಕ್ಷೇತ್ರಗಳು"
                : "Areas a general surgeon may assess"}
            </h3>
            <ul className="mt-gutter-md flex flex-col gap-gutter-sm">
              {GS_SCOPE_AREAS.map((area, index) => (
                <li
                  key={area.label.en}
                  className="flex items-start gap-gutter-sm rounded-lg border border-outline-variant bg-surface/90 p-gutter-sm"
                >
                  <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary font-label text-label-sm text-on-primary">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <p className="font-title text-title-md text-brand-navy">
                      {pickText(area.label, lang)}
                    </p>
                    <p className="font-body text-body-sm text-on-surface-variant">
                      {pickText(area.text, lang)}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* SECTION 3 — CONDITIONS WE TREAT */}
      <section
        id="conditions"
        className="border-y border-outline-variant bg-surface-container-low px-gutter-md py-section-md md:px-0 md:py-section-lg"
      >
        <div className="mx-auto max-w-7xl md:px-gutter-xl">
          <div className="mb-gutter-xl max-w-3xl">
            <span className={sectionLabel}>
              {lang === "kn" ? "02 | ಸಮಸ್ಯೆಗಳು ಮತ್ತು ಚಿಕಿತ್ಸೆ" : "02 | CONDITIONS & TREATMENT"}
            </span>
            <h2 className="mt-2 font-headline text-headline-lg-mobile md:text-headline-lg text-brand-navy">
              {lang === "kn" ? "ನಾವು ಪರೀಕ್ಷಿಸುವ ಸಮಸ್ಯೆಗಳು" : "Conditions We Treat"}
            </h2>
            <p className="mt-3 font-body text-body-md text-on-surface-variant">
              {lang === "kn"
                ? "ಪ್ರತಿ ಸಮಸ್ಯೆಯ ವಿವರಣೆ, ಸಂಪರ್ಕಿಸಬೇಕಾದ ಕಾರಣಗಳು ಮತ್ತು ಸಾಮಾನ್ಯವಾಗಿ ಅನುಸರಿಸುವ ಚಿಕಿತ್ಸಾ ವಿಧಾನ ಇಲ್ಲಿ ನೀಡಲಾಗಿದೆ. ನಿಮ್ಮ ಸ್ಥಿತಿಗೆ ಸೂಕ್ತ ಚಿಕಿತ್ಸೆ ಯಾವುದು ಎಂಬುದನ್ನು ವೈದ್ಯಕೀಯ ತಪಾಸಣೆಯ ನಂತರ ಮಾತ್ರ ನಿರ್ಧರಿಸಬಹುದು."
                : "Each card explains the condition, the reasons people seek help, and how it is commonly managed. The right treatment for your situation can only be decided after a clinical assessment."}
            </p>
          </div>

          <div className="grid gap-gutter-md md:grid-cols-2 xl:gap-gutter-lg">
            {GS_CONDITIONS.map((condition) => (
              <article
                key={condition.id}
                id={condition.id}
                className="flex h-full flex-col overflow-hidden rounded-xl border border-outline-variant bg-surface shadow-sm transition-shadow duration-surface-enter hover:shadow-md"
              >
                <div className="bg-surface p-2 md:p-3">
                  <ImageWithFallback
                    src={condition.image}
                    alt={pickText(condition.imageAlt, lang)}
                    className="aspect-[16/9] w-full rounded-lg object-contain"
                  />
                </div>

                <div className="flex flex-1 flex-col gap-3 p-gutter-md md:p-gutter-lg">
                  <h3 className="font-headline text-title-lg md:text-headline-sm text-brand-navy">
                    {pickText(condition.name, lang)}
                  </h3>
                  <p className="font-body text-body-sm md:text-body-md text-on-surface-variant">
                    {pickText(condition.description, lang)}
                  </p>

                  <div>
                    <p className="font-label text-label-sm uppercase tracking-wider text-secondary">
                      {lang === "kn"
                        ? "ಸಾಮಾನ್ಯ ಕಾರಣಗಳು / ಲಕ್ಷಣಗಳು"
                        : "COMMON REASONS TO CONSULT"}
                    </p>
                    <ul className="mt-2 flex flex-col gap-1.5">
                      {condition.symptoms.map((symptom) => (
                        <li
                          key={symptom.en}
                          className="flex items-start gap-2 font-body text-body-sm text-on-surface-variant"
                        >
                          <CheckCircle2
                            size={16}
                            className="mt-0.5 shrink-0 text-secondary"
                            aria-hidden="true"
                          />
                          <span>{pickText(symptom, lang)}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-lg border border-outline-variant bg-surface-container-low p-3">
                    <p className="font-label text-label-sm uppercase tracking-wider text-secondary">
                      {lang === "kn"
                        ? "ಚಿಕಿತ್ಸೆ ಹೇಗಿರಬಹುದು"
                        : "HOW IT MAY BE TREATED"}
                    </p>
                    <p className="mt-1 font-body text-body-sm text-on-surface">
                      {pickText(condition.treatment, lang)}
                    </p>
                  </div>

                  {condition.learnMore && (
                    <Link
                      to={condition.learnMore.to}
                      className="mt-auto inline-flex w-fit items-center gap-1 pt-1 font-label text-label-md text-primary hover:underline"
                    >
                      {pickText(condition.learnMore.label, lang)}
                      <ArrowRight size={16} aria-hidden="true" />
                    </Link>
                  )}
                </div>
              </article>
            ))}
          </div>

          <div className="mt-gutter-lg flex flex-col gap-gutter-md rounded-xl border border-primary/20 bg-primary p-gutter-md text-on-primary md:flex-row md:items-center md:justify-between md:p-gutter-lg">
            <div className="flex items-start gap-gutter-sm">
              <Stethoscope
                className="mt-0.5 shrink-0 text-secondary-container"
                size={28}
                aria-hidden="true"
              />
              <div>
                <h3 className="font-headline text-title-lg text-on-primary">
                  {lang === "kn"
                    ? "ಯಾವ ಚಿಕಿತ್ಸೆ ಬೇಕು ಎಂದು ಖಚಿತವಿಲ್ಲವೇ?"
                    : "Not sure which treatment you need?"}
                </h3>
                <p className="mt-1 max-w-2xl font-body text-body-sm text-primary-container">
                  {lang === "kn"
                    ? "ಸಮಾಲೋಚನೆಯಿಂದ ರೋಗನಿರ್ಣಯ ಖಚಿತಪಡಿಸಿ, ಶಸ್ತ್ರಚಿಕಿತ್ಸೆ ಅಗತ್ಯವೇ ಎಂಬುದನ್ನು ತಿಳಿಯಬಹುದು."
                    : "A consultation helps confirm the diagnosis and whether a procedure is appropriate for you."}
                </p>
              </div>
            </div>
            <Link
              to={ROUTES.contact}
              className="inline-flex shrink-0 items-center justify-center gap-1 rounded bg-secondary px-gutter-md py-2.5 font-label text-label-md text-on-secondary transition-colors duration-state-change hover:bg-on-secondary-container"
            >
              {lang === "kn" ? "ಸಮಾಲೋಚನೆ ಬುಕ್ ಮಾಡಿ" : "Book a Consultation"}
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>

          <p className="mt-gutter-md font-body text-body-sm text-on-surface-variant">
            {lang === "kn"
              ? "ಇಲ್ಲಿ ಪಟ್ಟಿ ಮಾಡಿರುವ ಎಲ್ಲಾ ಸಮಸ್ಯೆಗಳಿಗೂ ಶಸ್ತ್ರಚಿಕಿತ್ಸೆ ಅಗತ್ಯವಿಲ್ಲ, ಮತ್ತು ಪ್ರತಿಯೊಂದು ಪ್ರಕ್ರಿಯೆಯೂ ಪ್ರತಿಯೊಬ್ಬ ರೋಗಿಗೆ ಸೂಕ್ತ ಅಥವಾ ಲಭ್ಯ ಎಂಬ ಭರವಸೆಯಲ್ಲ. ತಪಾಸಣೆಯಿಂದ ರೋಗನಿರ್ಣಯ ಮತ್ತು ಸೂಕ್ತ ಚಿಕಿತ್ಸೆಯನ್ನು ಖಚಿತಪಡಿಸಿ; ಚಿಕಿತ್ಸೆಯು ಔಷಧಿ, ವೀಕ್ಷಣೆ ಅಥವಾ ಶಸ್ತ್ರಚಿಕಿತ್ಸೆಯಾಗಿರಬಹುದು."
              : "Not every condition listed here requires surgery, and no procedure is appropriate or available for every patient. Assessment helps confirm the diagnosis and the appropriate treatment, which may include medication, observation or a procedure."}
          </p>
        </div>
      </section>

      {/* SECTION 4 — WHEN TO CONSULT */}
      <section className="bg-surface px-gutter-md py-section-md md:px-0 md:py-section-lg">
        <div className="mx-auto max-w-7xl md:px-gutter-xl">
          <div className="max-w-3xl">
            <span className={sectionLabel}>
              {lang === "kn" ? "03 | ಯಾವಾಗ ಸಂಪರ್ಕಿಸಬೇಕು" : "03 | WHEN TO SEEK HELP"}
            </span>
            <h2 className="mt-2 font-headline text-headline-lg-mobile md:text-headline-lg text-brand-navy">
              {lang === "kn"
                ? "ಯಾವಾಗ ಜನರಲ್ ಸರ್ಜನ್ ಅನ್ನು ಸಂಪರ್ಕಿಸಬೇಕು?"
                : "When Should You Consult a General Surgeon?"}
            </h2>
            <p className="mt-3 font-body text-body-md text-on-surface-variant">
              {lang === "kn"
                ? "ಕೆಳಗಿನ ಲಕ್ಷಣಗಳಲ್ಲಿ ಒಂದು ಅಥವಾ ಹೆಚ್ಚು ಇದ್ದರೆ ಶಸ್ತ್ರಚಿಕಿತ್ಸಾ ಸಮಾಲೋಚನೆ ಪಡೆಯುವುದು ಸೂಕ್ತ. ಈ ಪಟ್ಟಿ ರೋಗನಿರ್ಣಯವಲ್ಲ."
                : "Consider a surgical consultation if you notice one or more of the following. This list is a guide, not a diagnosis."}
            </p>
          </div>

          <ul className="mt-gutter-lg grid gap-gutter-sm sm:grid-cols-2 lg:grid-cols-3">
            {GS_CONSULT_REASONS.map((reason) => (
              <li
                key={reason.en}
                className="flex items-start gap-2 rounded-lg border border-outline-variant bg-surface-container-low p-gutter-md font-body text-body-sm md:text-body-md text-on-surface-variant"
              >
                <CheckCircle2
                  size={18}
                  className="mt-0.5 shrink-0 text-secondary"
                  aria-hidden="true"
                />
                <span>{pickText(reason, lang)}</span>
              </li>
            ))}
          </ul>

          <div className="mt-gutter-lg flex items-start gap-gutter-sm rounded-xl border border-error/30 bg-error/5 p-gutter-md md:p-gutter-lg">
            <AlertTriangle
              className="mt-0.5 shrink-0 text-error"
              size={24}
              aria-hidden="true"
            />
            <div>
              <h3 className="font-headline text-title-md text-error">
                {lang === "kn" ? "ತುರ್ತು ವೈದ್ಯಕೀಯ ಸಹಾಯ ಪಡೆಯಿರಿ" : "Seek urgent medical evaluation"}
              </h3>
              <p className="mt-1 font-body text-body-sm md:text-body-md text-on-surface">
                {lang === "kn"
                  ? "ತೀವ್ರ ಅಥವಾ ಹಠಾತ್ ಹೊಟ್ಟೆ ನೋವು, ನಿರಂತರ ವಾಂತಿ, ಮೂರ್ಛೆ, ಹೆಚ್ಚಿನ ರಕ್ತಸ್ರಾವ ಅಥವಾ ವೇಗವಾಗಿ ಹದಗೆಡುತ್ತಿರುವ ಲಕ್ಷಣಗಳಿಗೆ ತಕ್ಷಣ ವೈದ್ಯಕೀಯ ಮೌಲ್ಯಮಾಪನ ಅಗತ್ಯ. ಕಾಯಬೇಡಿ."
                  : "Severe or sudden abdominal pain, persistent vomiting, fainting, heavy bleeding or rapidly worsening symptoms require urgent medical evaluation. Do not delay care."}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5 — CONSULTATION PROCESS */}
      <section className="border-y border-outline-variant bg-surface-container-low px-gutter-md py-section-md md:px-0 md:py-section-lg">
        <div className="mx-auto max-w-7xl md:px-gutter-xl">
          <div className="mb-gutter-xl max-w-3xl">
            <span className={sectionLabel}>
              {lang === "kn" ? "04 | ಸಮಾಲೋಚನಾ ಪ್ರಕ್ರಿಯೆ" : "04 | THE CONSULTATION"}
            </span>
            <h2 className="mt-2 font-headline text-headline-lg-mobile md:text-headline-lg text-brand-navy">
              {lang === "kn"
                ? "ಶಸ್ತ್ರಚಿಕಿತ್ಸಾ ಸಮಾಲೋಚನೆಯಲ್ಲಿ ಏನನ್ನು ನಿರೀಕ್ಷಿಸಬಹುದು?"
                : "What to Expect During a Surgical Consultation"}
            </h2>
            <p className="mt-3 font-body text-body-md text-on-surface-variant">
              {lang === "kn"
                ? "ಸಮಾಲೋಚನೆಯು ಸಾಮಾನ್ಯವಾಗಿ ಈ ಹಂತಗಳನ್ನು ಒಳಗೊಂಡಿರುತ್ತದೆ. ಪ್ರತಿ ರೋಗಿಯ ಪರಿಸ್ಥಿತಿಗೆ ಅನುಗುಣವಾಗಿ ಕ್ರಮ ಬದಲಾಗಬಹುದು."
                : "A consultation generally follows these stages. The exact steps may vary with your condition and clinical findings."}
            </p>
          </div>

          <ol className="grid gap-gutter-md md:grid-cols-2 lg:grid-cols-4">
            {GS_CONSULTATION_STEPS.map((step, index) => {
              const Icon = CONSULTATION_ICONS[index];
              return (
                <li
                  key={step.title.en}
                  className="relative flex h-full flex-col rounded-xl border border-outline-variant bg-surface p-gutter-md shadow-sm md:p-gutter-lg"
                >
                  <div className="mb-gutter-md flex items-center gap-3">
                    <span className="flex h-11 w-11 items-center justify-center rounded-full bg-primary text-on-primary">
                      <Icon size={22} strokeWidth={1.8} aria-hidden="true" />
                    </span>
                    <span className="font-label text-label-sm uppercase tracking-wider text-secondary">
                      {lang === "kn" ? `ಹಂತ ${index + 1}` : `Step 0${index + 1}`}
                    </span>
                  </div>
                  <h3 className="font-headline text-title-md text-brand-navy">
                    {pickText(step.title, lang)}
                  </h3>
                  <p className="mt-2 font-body text-body-sm text-on-surface-variant">
                    {pickText(step.text, lang)}
                  </p>
                  {index < GS_CONSULTATION_STEPS.length - 1 && (
                    <ChevronRight
                      className="absolute -right-4 top-1/2 z-10 hidden text-secondary lg:block"
                      size={24}
                      aria-hidden="true"
                    />
                  )}
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      {/* SECTION 6 — PREPARING FOR SURGERY */}
      <section className="bg-surface px-gutter-md py-section-md md:px-0 md:py-section-lg">
        <div className="mx-auto grid max-w-7xl gap-gutter-xl md:px-gutter-xl lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
          <div className="flex flex-col gap-gutter-md">
            <span className={sectionLabel}>
              {lang === "kn" ? "05 | ಸಿದ್ಧತೆ" : "05 | PREPARING FOR SURGERY"}
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-brand-navy">
              {lang === "kn" ? "ಶಸ್ತ್ರಚಿಕಿತ್ಸೆಗೆ ಸಿದ್ಧರಾಗುವುದು" : "Preparing for Surgery"}
            </h2>
            <p className="font-body text-body-md text-on-surface-variant">
              {lang === "kn"
                ? "ಶಸ್ತ್ರಚಿಕಿತ್ಸೆಯ ಮೊದಲು ಸೂಕ್ತ ಸಿದ್ಧತೆ ಸುಗಮ ಚೇತರಿಕೆಗೆ ಸಹಾಯ ಮಾಡುತ್ತದೆ. ನಿಮ್ಮ ಶಸ್ತ್ರಚಿಕಿತ್ಸಾ ಮತ್ತು ಅರಿವಳಿಕೆ ತಂಡಗಳು ನೀಡುವ ನಿರ್ದಿಷ್ಟ ಸೂಚನೆಗಳನ್ನು ಮಾತ್ರ ಪಾಲಿಸಿ."
                : "Good preparation supports a smoother experience. Follow the specific instructions provided by your surgical and anaesthesia teams."}
            </p>
            <div className="rounded-lg border border-secondary/30 bg-secondary-container p-gutter-md">
              <p className="font-body text-body-sm text-on-secondary-container">
                {lang === "kn"
                  ? "ಇಲ್ಲಿನ ಮಾಹಿತಿಯು ಸಾಮಾನ್ಯ ಮಾರ್ಗದರ್ಶನ ಮಾತ್ರ. ಸಾರ್ವತ್ರಿಕ ಉಪವಾಸ ಅವಧಿಗಳನ್ನು ಅಥವಾ ಔಷಧಿ ನಿಲ್ಲಿಸುವ ನಿಯಮಗಳನ್ನು ಅನುಸರಿಸಬೇಡಿ; ನಿಮ್ಮ ತಂಡ ನೀಡಿದ ಸೂಚನೆಗಳೇ ಅಂತಿಮ."
                  : "The information here is general guidance only. Do not follow universal fasting times or medicine-stopping rules from other sources; your care team's instructions take priority."}
              </p>
            </div>
          </div>

          <ul className="grid gap-gutter-sm sm:grid-cols-2">
            {GS_PREPARATION_ITEMS.map((item) => (
              <li
                key={item.en}
                className="flex items-start gap-2 rounded-lg border border-outline-variant bg-surface-container-low p-gutter-md"
              >
                <CheckCircle2
                  size={18}
                  className="mt-0.5 shrink-0 text-secondary"
                  aria-hidden="true"
                />
                <span className="font-body text-body-sm md:text-body-md text-on-surface-variant">
                  {pickText(item, lang)}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* SECTION 7 — RECOVERY */}
      <section className="border-y border-outline-variant bg-surface-container-low px-gutter-md py-section-md md:px-0 md:py-section-lg">
        <div className="mx-auto max-w-7xl md:px-gutter-xl">
          <div className="mb-gutter-xl max-w-3xl">
            <span className={sectionLabel}>
              {lang === "kn" ? "06 | ಚೇತರಿಕೆ" : "06 | RECOVERY"}
            </span>
            <h2 className="mt-2 font-headline text-headline-lg-mobile md:text-headline-lg text-brand-navy">
              {lang === "kn"
                ? "ಚೇತರಿಕೆ ಮತ್ತು ಶಸ್ತ್ರಚಿಕಿತ್ಸಾ ನಂತರದ ಆರೈಕೆ"
                : "Recovery and Postoperative Care"}
            </h2>
            <p className="mt-3 font-body text-body-md text-on-surface-variant">
              {lang === "kn"
                ? "ಚೇತರಿಕೆ ಶಸ್ತ್ರಚಿಕಿತ್ಸೆಯ ಪ್ರಕಾರ, ವಿಧಾನ, ನಿಮ್ಮ ಆರೋಗ್ಯ ಮತ್ತು ವೈಯಕ್ತಿಕ ಗುಣಮುಖದ ವೇಗವನ್ನು ಅವಲಂಬಿಸಿರುತ್ತದೆ. ಯಾರಿಗೂ ಅನ್ವಯಿಸುವ ಒಂದೇ ಕಾಲಾವಧಿ ಇಲ್ಲ."
                : "Recovery varies with the type of surgery, the technique used, your overall health and how your body heals. There is no single timeline that applies to everyone."}
            </p>
          </div>

          <div className="grid gap-gutter-md sm:grid-cols-2 lg:grid-cols-3">
            {GS_RECOVERY_ITEMS.map((item, index) => {
              const Icon = RECOVERY_ICONS[index];
              return (
                <article
                  key={item.title.en}
                  className="rounded-xl border border-outline-variant bg-surface p-gutter-md md:p-gutter-lg"
                >
                  <Icon
                    className="text-secondary"
                    size={26}
                    strokeWidth={1.8}
                    aria-hidden="true"
                  />
                  <h3 className="mt-gutter-md font-headline text-title-md text-brand-navy">
                    {pickText(item.title, lang)}
                  </h3>
                  <p className="mt-2 font-body text-body-sm text-on-surface-variant">
                    {pickText(item.text, lang)}
                  </p>
                </article>
              );
            })}
          </div>

          <p className="mt-gutter-lg font-body text-body-sm text-on-surface-variant">
            {lang === "kn"
              ? "ಜ್ವರ, ಹೆಚ್ಚುತ್ತಿರುವ ನೋವು, ಗಾಯದಿಂದ ಸ್ರಾವ ಅಥವಾ ಉಸಿರಾಟದ ತೊಂದರೆ ಕಂಡುಬಂದರೆ ತಕ್ಷಣ ಆಸ್ಪತ್ರೆಯನ್ನು ಸಂಪರ್ಕಿಸಿ."
              : "Contact the hospital promptly if you develop fever, increasing pain, wound discharge or breathing difficulty after surgery."}
          </p>
        </div>
      </section>

      {/* SECTION 8 — WHY CHOOSE HEALING HANDS */}
      <section className="bg-surface px-gutter-md py-section-md md:px-0 md:py-section-lg">
        <div className="mx-auto max-w-7xl md:px-gutter-xl">
          <div className="mb-gutter-xl max-w-3xl">
            <span className={sectionLabel}>
              {lang === "kn" ? "07 | ನಮ್ಮ ಬದ್ಧತೆ" : "07 | OUR COMMITMENT"}
            </span>
            <h2 className="mt-2 font-headline text-headline-lg-mobile md:text-headline-lg text-brand-navy">
              {lang === "kn"
                ? "ಸಾಮಾನ್ಯ ಶಸ್ತ್ರಚಿಕಿತ್ಸೆಗೆ ಹೀಲಿಂಗ್ ಹ್ಯಾಂಡ್ಸ್ ಅನ್ನು ಏಕೆ ಆಯ್ಕೆ ಮಾಡಬೇಕು?"
                : "Why Choose Healing Hands for General Surgery?"}
            </h2>
            <p className="mt-3 font-body text-body-md text-on-surface-variant">
              {lang === "kn"
                ? "ನಮ್ಮ ಗಮನವು ಸ್ಪಷ್ಟ ಸಮಾಲೋಚನೆ, ವೈಯಕ್ತಿಕ ಚಿಕಿತ್ಸಾ ಯೋಜನೆ ಮತ್ತು ಶಸ್ತ್ರಚಿಕಿತ್ಸೆಯ ಮೊದಲು ಹಾಗೂ ನಂತರದ ಮಾರ್ಗದರ್ಶನದ ಮೇಲಿದೆ."
                : "Our focus is clear consultation, individual treatment planning, and practical guidance before and after surgery."}
            </p>
          </div>

          <div className="grid gap-gutter-md sm:grid-cols-2 lg:grid-cols-3">
            {GS_TRUST_ITEMS.map((item, index) => {
              const Icon = TRUST_ICONS[index];
              return (
                <article
                  key={item.title.en}
                  className="flex h-full flex-col gap-2 rounded-xl border border-outline-variant bg-surface-container-low p-gutter-md md:p-gutter-lg"
                >
                  <Icon
                    className="text-primary"
                    size={26}
                    strokeWidth={1.8}
                    aria-hidden="true"
                  />
                  <h3 className="mt-1 font-headline text-title-md text-brand-navy">
                    {pickText(item.title, lang)}
                  </h3>
                  <p className="font-body text-body-sm text-on-surface-variant">
                    {pickText(item.text, lang)}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 9 — MEET THE SURGEON */}
      <section className="border-y border-outline-variant bg-surface-container-low px-gutter-md py-section-md md:px-0 md:py-section-lg">
        <div className="mx-auto max-w-5xl md:px-gutter-xl">
          <div className="grid items-start gap-gutter-md rounded-xl border border-outline-variant bg-surface p-gutter-md shadow-sm md:grid-cols-12 md:gap-gutter-xl md:p-gutter-xl">
            <div className="md:col-span-5">
              <DoctorPortraitPlaceholder variant="compact" />
              <p className="mt-2 text-center font-body text-body-sm text-on-surface-variant">
                {lang === "kn"
                  ? "ಪ್ರಾತಿನಿಧಿಕ ಭಾವಚಿತ್ರ — ಅಧಿಕೃತ ಫೋಟೋ ಬಾಕಿ ಇದೆ."
                  : "Representative portrait — official photograph pending."}
              </p>
            </div>

            <div className="flex flex-col gap-gutter-md md:col-span-7">
              <span className={sectionLabel}>
                {lang === "kn" ? "ನಿಮ್ಮ ಶಸ್ತ್ರಚಿಕಿತ್ಸಕರು" : "YOUR SURGEON"}
              </span>
              <div>
                <h2 className="font-headline text-headline-lg-mobile md:text-headline-md text-brand-navy">
                  {lang === "kn"
                    ? "ಡಾ. ಮೊಹಮ್ಮದ್ ಸಾಕಿಬ್ ಪಟೇಲ್"
                    : HOSPITAL_CONFIG.leadSurgeon.name}
                </h2>
                <p className="mt-1 font-title text-title-md text-on-surface">
                  {lang === "kn"
                    ? "ಜನರಲ್ ಸರ್ಜನ್ • ಲ್ಯಾಪರೊಸ್ಕೋಪಿಕ್ ಮತ್ತು ಲೇಸರ್ ಪ್ರಾಕ್ಟಾಲಜಿ"
                    : "General Surgeon • Laparoscopic & Laser Proctology"}
                </p>
              </div>

              <ul className="grid gap-2 sm:grid-cols-2">
                {SURGEON_QUALIFICATIONS.map((qualification) => (
                  <li
                    key={qualification}
                    className="flex items-start gap-2 font-body text-body-sm text-on-surface-variant"
                  >
                    <CheckCircle2
                      size={16}
                      className="mt-0.5 shrink-0 text-secondary"
                      aria-hidden="true"
                    />
                    <span>{qualification}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap items-center gap-x-gutter-lg gap-y-1 rounded-lg border border-secondary/25 bg-secondary-container px-gutter-md py-gutter-sm">
                <p className="font-headline text-headline-md text-brand-navy">
                  {GS_SURGEON_STAT.value}
                </p>
                <div>
                  <p className="font-label text-label-md text-on-secondary-container">
                    {pickText(GS_SURGEON_STAT.label, lang)}
                  </p>
                  <p className="font-body text-body-sm text-on-secondary-container">
                    {pickText(GS_SURGEON_STAT.note, lang)}
                  </p>
                </div>
              </div>

              <p className="font-body text-body-md text-on-surface-variant">
                {lang === "kn"
                  ? "ಡಾ. ಮೊಹಮ್ಮದ್ ಸಾಕಿಬ್ ಪಟೇಲ್ ಹೀಲಿಂಗ್ ಹ್ಯಾಂಡ್ಸ್ ಮಲ್ಟಿಸ್ಪೆಷಾಲಿಟಿ ಆಸ್ಪತ್ರೆಯ ಪ್ರಮುಖ ಜನರಲ್ ಸರ್ಜನ್. ಸಾಮಾನ್ಯ ಶಸ್ತ್ರಚಿಕಿತ್ಸೆ, ಲ್ಯಾಪರೊಸ್ಕೋಪಿಕ್ ಶಸ್ತ್ರಚಿಕಿತ್ಸೆ ಮತ್ತು ಲೇಸರ್ ಪ್ರಾಕ್ಟಾಲಜಿಯಲ್ಲಿ ತರಬೇತಿ ಹೊಂದಿದ್ದು, ಪ್ರತಿ ರೋಗಿಯ ವೈದ್ಯಕೀಯ ಫಲಿತಾಂಶಗಳ ಆಧಾರದ ಮೇಲೆ ಚಿಕಿತ್ಸಾ ಆಯ್ಕೆಗಳನ್ನು ವಿವರಿಸುತ್ತಾರೆ."
                  : "Dr. Mohammed Saquib Patel is the lead general surgeon at Healing Hands Multispeciality Hospital, with training in general surgery, laparoscopic and minimally invasive surgery, and laser proctology. He evaluates general surgical conditions and discusses treatment options based on each patient's clinical findings."}
              </p>

              <div className="flex flex-col gap-gutter-sm pt-1 sm:flex-row">
                <Link
                  to={ROUTES.contact}
                  data-component-id="button-primary"
                  data-component-type="button"
                  data-component-variant="primary"
                  className="inline-flex items-center justify-center rounded bg-primary px-gutter-lg py-3 font-label text-label-lg text-on-primary shadow-sm transition-colors duration-state-change hover:bg-on-primary-container"
                >
                  {lang === "kn" ? "ಸಮಾಲೋಚನೆ ಬುಕ್ ಮಾಡಿ" : "Book a Consultation"}
                </Link>
                <Link
                  to={ROUTES.doctor}
                  className="inline-flex items-center justify-center gap-1 rounded border border-primary bg-surface px-gutter-lg py-3 font-label text-label-lg text-primary transition-colors duration-state-change hover:bg-surface-container-low"
                >
                  {lang === "kn" ? "ವೈದ್ಯರ ಪ್ರೊಫೈಲ್" : "View Doctor Profile"}
                  <ArrowRight size={16} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 10 — FAQ */}
      <section className="bg-surface px-gutter-md py-section-md md:px-0 md:py-section-lg">
        <div className="mx-auto max-w-4xl md:px-gutter-xl">
          <div className="mb-gutter-lg">
            <span className={sectionLabel}>
              {lang === "kn" ? "08 | ರೋಗಿಗಳ ಪ್ರಶ್ನೆಗಳು" : "08 | PATIENT QUESTIONS"}
            </span>
            <h2 className="mt-2 font-headline text-headline-lg-mobile md:text-headline-lg text-brand-navy">
              {lang === "kn" ? "ಪದೇ ಪದೇ ಕೇಳುವ ಪ್ರಶ್ನೆಗಳು" : "Frequently Asked Questions"}
            </h2>
          </div>

          <AccordionGroup items={faqs} defaultOpenId="gs-conditions" />

          <p className="mt-gutter-md font-body text-body-sm text-on-surface-variant">
            {pickText(SHARED_COPY.footerDisclaimer, lang)}
          </p>
        </div>
      </section>

      {/* SECTION 11 — FINAL CTA */}
      <section className="bg-primary px-gutter-md py-section-lg md:px-0 md:py-section-xl">
        <div className="mx-auto max-w-5xl text-center md:px-gutter-xl">
          <Stethoscope
            className="mx-auto text-secondary-container"
            size={38}
            aria-hidden="true"
          />
          <h2 className="mt-gutter-md font-headline text-headline-lg-mobile md:text-headline-lg text-on-primary">
            {lang === "kn"
              ? "ವಿಜಯಪುರದಲ್ಲಿ ಸಾಮಾನ್ಯ ಶಸ್ತ್ರಚಿಕಿತ್ಸಾ ಸಮಾಲೋಚನೆ ಬೇಕೇ?"
              : "Looking for General Surgical Consultation in Vijayapura?"}
          </h2>
          <p className="mx-auto mt-gutter-md max-w-2xl font-body text-body-md text-primary-container">
            {lang === "kn"
              ? "ಪ್ರತಿ ಸಮಸ್ಯೆಯೂ ವಿಭಿನ್ನ. ನಿಮ್ಮ ವೈಯಕ್ತಿಕ ಅಗತ್ಯಗಳ ಆಧಾರದ ಮೇಲೆ ಮೌಲ್ಯಮಾಪನ ಮತ್ತು ಚಿಕಿತ್ಸಾ ಯೋಜನೆಗಾಗಿ ನಮ್ಮ ಶಸ್ತ್ರಚಿಕಿತ್ಸಾ ತಂಡವನ್ನು ಸಂಪರ್ಕಿಸಿ. ಹೀಲಿಂಗ್ ಹ್ಯಾಂಡ್ಸ್ ವಿಜಯಪುರ (ಬಿಜಾಪುರ) ಮತ್ತು ಸುತ್ತಮುತ್ತಲಿನ ಜಿಲ್ಲೆಗಳ ರೋಗಿಗಳಿಗೆ ಸೇವೆ ನೀಡುತ್ತದೆ."
              : "Every condition is different. Consult our surgical team for an assessment and a treatment plan based on your individual needs. Healing Hands serves patients in Vijayapura (Bijapur) and surrounding districts."}
          </p>

          <div className="mt-gutter-lg flex flex-col justify-center gap-gutter-sm sm:flex-row">
            <Link
              to={ROUTES.contact}
              className="inline-flex items-center justify-center gap-2 rounded bg-secondary px-gutter-lg py-3 font-label text-label-lg text-on-secondary transition-colors duration-state-change hover:bg-on-secondary-container"
            >
              {lang === "kn" ? "ಸಮಾಲೋಚನೆ ಬುಕ್ ಮಾಡಿ" : "Book a Consultation"}
            </Link>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded border border-secondary-container/60 px-gutter-lg py-3 font-label text-label-lg text-on-primary transition-colors duration-state-change hover:bg-on-primary-container"
            >
              <MessageCircle size={18} aria-hidden="true" />
              {lang === "kn" ? "ವಾಟ್ಸಾಪ್ ಅಪಾಯಿಂಟ್‌ಮೆಂಟ್" : "WhatsApp Appointment"}
            </a>
            <a
              href={HOSPITAL_CONFIG.landlineTelHref}
              className="inline-flex items-center justify-center gap-2 rounded border border-primary-container px-gutter-lg py-3 font-label text-label-lg text-on-primary transition-colors duration-state-change hover:bg-on-primary-container"
            >
              <Phone size={18} aria-hidden="true" />
              {lang === "kn"
                ? `ಆಸ್ಪತ್ರೆಗೆ ಕರೆ ಮಾಡಿ: ${HOSPITAL_CONFIG.landlineDisplay}`
                : `Call the Hospital: ${HOSPITAL_CONFIG.landlineDisplay}`}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
