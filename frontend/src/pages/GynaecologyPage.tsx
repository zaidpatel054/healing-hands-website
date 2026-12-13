import {
  AlertTriangle,
  ArrowRight,
  CalendarCheck,
  CheckCircle2,
  ChevronRight,
  ClipboardCheck,
  ClipboardList,
  Footprints,
  HeartPulse,
  Hospital,
  Lock,
  MessageCircle,
  Microscope,
  Phone,
  Pill,
  Search,
  ShieldCheck,
  Stethoscope,
} from "lucide-react";
import { useMemo } from "react";
import { Link } from "react-router-dom";
import { AccordionGroup } from "../components/ui/Accordion";
import { ImageWithFallback } from "../components/ui/ImageWithFallback";
import { SeoHead } from "../components/ui/SeoHead";
import {
  HOSPITAL_CONFIG,
  ROUTES,
  buildWhatsAppUrl,
} from "../config/hospital";
import { useLanguage } from "../context/useLanguage";
import {
  GYN_APPOINTMENT_STEPS,
  GYN_CONDITIONS,
  GYN_CONSULTATION_STEPS,
  GYN_CONSULT_REASONS,
  GYN_FAQS,
  GYN_IMAGES,
  GYN_PREPARATION_ITEMS,
  GYN_RECOVERY_ITEMS,
  GYN_SCOPE_AREAS,
  GYN_TRUST_ITEMS,
} from "../data/gynaecology";
import { SHARED_COPY, pickText } from "../data/i18n";

const CONSULTATION_ICONS = [Stethoscope, Search, ClipboardList, CalendarCheck];
const RECOVERY_ICONS = [
  ClipboardCheck,
  Pill,
  HeartPulse,
  Footprints,
  ShieldCheck,
  CalendarCheck,
];
const TRUST_ICONS = [
  CalendarCheck,
  Microscope,
  Hospital,
  MessageCircle,
  Lock,
  HeartPulse,
];
const APPOINTMENT_ICONS = [Phone, MessageCircle, CalendarCheck];

export function GynaecologyPage() {
  const { lang } = useLanguage();

  const appointmentUrl = buildWhatsAppUrl(
    "Hello Healing Hands Hospital, I would like to book a Gynaecology appointment."
  );
  const questionUrl = buildWhatsAppUrl(
    "Hello Healing Hands Hospital, I have a question about a gynaecology concern."
  );

  const faqs = useMemo(
    () =>
      GYN_FAQS.map((faq) => ({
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
    const pageUrl = `${origin}/specialities/gynaecology`;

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
            name: "Gynaecology",
            item: pageUrl,
          },
        ],
      },
      {
        "@context": "https://schema.org",
        "@type": "MedicalWebPage",
        name: "Gynaecology in Vijayapura",
        description:
          "Gynaecology and maternity care in Vijayapura, including assessment of menstrual problems, PCOS, fibroids, ovarian cysts, endometriosis, antenatal care, normal delivery and caesarean section (LSCS).",
        url: pageUrl,
        about: {
          "@type": "MedicalSpecialty",
          name: "Gynecologic",
        },
        isPartOf: {
          "@type": "WebSite",
          name: HOSPITAL_CONFIG.name,
          url: origin,
        },
      },
    ];
  }, []);

  const sectionLabel = "font-label text-label-sm uppercase tracking-wider text-secondary";

  return (
    <>
      <SeoHead
        title="Gynaecology & Maternity Care in Vijayapura | Healing Hands"
        description="Gynaecology and maternity care at Healing Hands Multispeciality Hospital, Vijayapura — menstrual problems, PCOS, fibroids, ovarian cysts, endometriosis, antenatal care, normal delivery and caesarean section (LSCS)."
        image={GYN_IMAGES.hero}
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
                {lang === "kn" ? "ಸ್ತ್ರೀರೋಗ ವಿಭಾಗ" : "Gynaecology"}
              </span>
            </nav>

            <span className={sectionLabel}>
              {lang === "kn"
                ? "ಸ್ತ್ರೀರೋಗ ವಿಭಾಗ • ವಿಜಯಪುರ"
                : "GYNAECOLOGY DEPARTMENT • VIJAYAPURA"}
            </span>

            <h1 className="font-headline text-display-lg-mobile md:text-display-lg text-brand-navy text-balance">
              {lang === "kn"
                ? "ವಿಜಯಪುರದಲ್ಲಿ ಸ್ತ್ರೀರೋಗ ಆರೈಕೆ"
                : "Gynaecology in Vijayapura"}
            </h1>

            <p className="max-w-2xl font-title text-title-lg md:text-headline-sm text-on-surface text-pretty">
              {lang === "kn"
                ? "ಮಹಿಳೆಯರ ಆರೋಗ್ಯ ಸಮಾಲೋಚನೆ, ಗರ್ಭಧಾರಣೆ ಮತ್ತು ಹೆರಿಗೆ ಆರೈಕೆ, ಹಾಗೂ ಸ್ತ್ರೀರೋಗ ತಪಾಸಣೆ."
                : "Women's health consultations, pregnancy and delivery care, and gynaecological assessment."}
            </p>

            <p className="max-w-2xl font-body text-body-md md:text-body-lg text-on-surface-variant text-pretty">
              {lang === "kn"
                ? "ಋತುಚಕ್ರದ ಸಮಸ್ಯೆಗಳಿಂದ ಹಿಡಿದು ಪಿಸಿಒಎಸ್, ಫೈಬ್ರಾಯಿಡ್, ಅಂಡಾಶಯದ ಸಿಸ್ಟ್ ಮತ್ತು ಎಂಡೊಮೆಟ್ರಿಯೋಸಿಸ್‌ವರೆಗೆ, ನಿಮ್ಮ ಸಮಸ್ಯೆಗಳನ್ನು ಗೋಪ್ಯವಾಗಿ ಕೇಳಿ, ಸ್ಪಷ್ಟ ಮಾಹಿತಿ ಮತ್ತು ಸೂಕ್ತ ಮುಂದಿನ ಹೆಜ್ಜೆಗಳನ್ನು ಪಡೆಯಿರಿ."
                : "From menstrual concerns to PCOS, fibroids, ovarian cysts and endometriosis, your concerns are discussed in confidence, with clear information and appropriate next steps."}
            </p>

            <div className="flex flex-col gap-gutter-sm pt-gutter-xs sm:flex-row">
              <Link
                to={ROUTES.contact}
                data-component-id="button-primary"
                data-component-type="button"
                data-component-variant="primary"
                className="inline-flex items-center justify-center gap-2 rounded bg-primary px-gutter-lg py-3 font-label text-label-lg text-on-primary shadow-sm transition-colors duration-state-change hover:bg-on-primary-container"
              >
                {lang === "kn" ? "ಅಪಾಯಿಂಟ್‌ಮೆಂಟ್ ಕೇಳಿ" : "Request an Appointment"}
                <ArrowRight size={18} aria-hidden="true" />
              </Link>
              <a
                href={questionUrl}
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
                  ? "ಅಪಾಯಿಂಟ್‌ಮೆಂಟ್ ಮೂಲಕ ಸಮಾಲೋಚನೆ"
                  : "Consultations by appointment",
                lang === "kn"
                  ? "ಲ್ಯಾಪರೊಸ್ಕೋಪಿಕ್ ಸ್ತ್ರೀರೋಗ ಆಯ್ಕೆಗಳು"
                  : "Laparoscopic gynaecological options",
                lang === "kn"
                  ? "ತಪಾಸಣೆ, ಪ್ರಸವಪೂರ್ವ ಮತ್ತು ತುರ್ತು ಆರೈಕೆ"
                  : "Diagnostics, antenatal & emergency support",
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
              src={GYN_IMAGES.hero}
              alt={
                lang === "kn"
                  ? "ವೈದ್ಯರು ಮಹಿಳಾ ರೋಗಿಯೊಂದಿಗೆ ಸಮಾಲೋಚನೆ ನಡೆಸುತ್ತಿರುವ ಪ್ರಾತಿನಿಧಿಕ ಚಿತ್ರ"
                  : "Representative image of a clinician consulting a female patient"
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

      {/* SECTION 2 — WHAT IS GYNAECOLOGY */}
      <section className="bg-surface px-gutter-md py-section-md md:px-0 md:py-section-lg">
        <div className="mx-auto grid max-w-7xl gap-gutter-xl md:px-gutter-xl lg:grid-cols-[1.15fr_0.85fr] lg:items-start">
          <div className="flex flex-col gap-gutter-md">
            <span className={sectionLabel}>
              {lang === "kn" ? "01 | ಮೂಲಭೂತ ಮಾಹಿತಿ" : "01 | THE BASICS"}
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-brand-navy">
              {lang === "kn" ? "ಸ್ತ್ರೀರೋಗ ಆರೈಕೆ ಎಂದರೇನು?" : "What is Gynaecology?"}
            </h2>
            <p className="font-body text-body-md md:text-body-lg text-on-surface-variant">
              {lang === "kn"
                ? "ಸ್ತ್ರೀರೋಗ ವಿಭಾಗವು ಮಹಿಳೆಯರ ಸಂತಾನೋತ್ಪತ್ತಿ ಮತ್ತು ಹಾರ್ಮೋನ್ ಆರೋಗ್ಯಕ್ಕೆ ಸಂಬಂಧಿಸಿದ ಸಮಸ್ಯೆಗಳ ತಪಾಸಣೆ ಮತ್ತು ಚಿಕಿತ್ಸೆಯನ್ನು ನೋಡಿಕೊಳ್ಳುತ್ತದೆ — ಋತುಚಕ್ರದ ಬದಲಾವಣೆಗಳಿಂದ ಹಿಡಿದು ಗರ್ಭಧಾರಣೆಯ ಆರೈಕೆಯವರೆಗೆ."
                : "Gynaecology concerns women's reproductive and hormonal health, from changes in the menstrual cycle through to pregnancy care and conditions affecting the uterus and ovaries."}
            </p>
            <p className="font-body text-body-md text-on-surface-variant">
              {lang === "kn"
                ? "ಈ ಪುಟದಲ್ಲಿರುವ ಮಾಹಿತಿಯು ಸಾಮಾನ್ಯ ಮಾರ್ಗದರ್ಶನ. ಪ್ರತಿಯೊಬ್ಬ ಮಹಿಳೆಯ ಲಕ್ಷಣಗಳು ಮತ್ತು ಅಗತ್ಯಗಳು ವಿಭಿನ್ನ; ಸರಿಯಾದ ರೋಗನಿರ್ಣಯಕ್ಕೆ ವೈದ್ಯಕೀಯ ತಪಾಸಣೆ ಅಗತ್ಯ."
                : "The information on this page is a general guide. Symptoms and needs vary from woman to woman, and a clinical assessment is needed to reach the right diagnosis."}
            </p>
            <p className="font-body text-body-md text-on-surface-variant">
              {lang === "kn"
                ? "ಹೀಲಿಂಗ್ ಹ್ಯಾಂಡ್ಸ್‌ನಲ್ಲಿ ಸ್ತ್ರೀರೋಗ ಸೇವೆಯನ್ನು ಭೇಟಿ ನೀಡುವ ತಜ್ಞರು ಅಪಾಯಿಂಟ್‌ಮೆಂಟ್ ಮೂಲಕ ಒದಗಿಸುತ್ತಾರೆ; ಅಗತ್ಯವಿದ್ದಾಗ ಇಮೇಜಿಂಗ್, ಪ್ರಯೋಗಾಲಯ ಮತ್ತು ಶಸ್ತ್ರಚಿಕಿತ್ಸಾ ಸೌಲಭ್ಯಗಳೊಂದಿಗೆ ಸಂಯೋಜಿಸಲಾಗುತ್ತದೆ."
                : "At Healing Hands, gynaecology is provided by a visiting specialist by appointment, coordinated with imaging, laboratory and surgical facilities when they are needed."}
            </p>
          </div>

          <div className="rounded-xl border border-outline-variant bg-gradient-to-br from-surface-container-low via-surface to-secondary-container/40 p-gutter-md shadow-sm md:p-gutter-lg">
            <h3 className="font-headline text-title-lg text-brand-navy">
              {lang === "kn"
                ? "ಸ್ತ್ರೀರೋಗ ತಜ್ಞರು ಪರೀಕ್ಷಿಸುವ ಕ್ಷೇತ್ರಗಳು"
                : "Areas a gynaecologist may assess"}
            </h3>
            <ul className="mt-gutter-md flex flex-col gap-gutter-sm">
              {GYN_SCOPE_AREAS.map((area, index) => (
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
            {GYN_CONDITIONS.map((condition) => (
              <article
                key={condition.id}
                id={condition.id}
                className="flex h-full flex-col overflow-hidden rounded-xl border border-outline-variant bg-surface shadow-sm transition-shadow duration-surface-enter hover:shadow-md"
              >
                <div className="bg-surface p-2 md:p-3">
                  <ImageWithFallback
                    src={condition.image}
                    alt={pickText(condition.imageAlt, lang)}
                    className="aspect-[16/9] w-full rounded-lg object-cover"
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
                    ? "ಸಮಾಲೋಚನೆಯಿಂದ ಪರಿಸ್ಥಿತಿಯನ್ನು ಅರ್ಥಮಾಡಿಕೊಳ್ಳಿ ಮತ್ತು ಸೂಕ್ತ ಮುಂದಿನ ಹೆಜ್ಜೆಯನ್ನು ತಿಳಿಯಿರಿ."
                    : "A consultation helps you understand the situation and the appropriate next step."}
                </p>
              </div>
            </div>
            <Link
              to={ROUTES.contact}
              className="inline-flex shrink-0 items-center justify-center gap-1 rounded bg-secondary px-gutter-md py-2.5 font-label text-label-md text-on-secondary transition-colors duration-state-change hover:bg-on-secondary-container"
            >
              {lang === "kn" ? "ಅಪಾಯಿಂಟ್‌ಮೆಂಟ್ ಕೇಳಿ" : "Request an Appointment"}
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
                ? "ಯಾವಾಗ ಸ್ತ್ರೀರೋಗ ತಜ್ಞರನ್ನು ಸಂಪರ್ಕಿಸಬೇಕು?"
                : "When Should You Consult a Gynaecologist?"}
            </h2>
            <p className="mt-3 font-body text-body-md text-on-surface-variant">
              {lang === "kn"
                ? "ಕೆಳಗಿನ ಲಕ್ಷಣಗಳಲ್ಲಿ ಒಂದು ಅಥವಾ ಹೆಚ್ಚು ಇದ್ದರೆ ಸಮಾಲೋಚನೆ ಪಡೆಯುವುದು ಸೂಕ್ತ. ಈ ಪಟ್ಟಿ ರೋಗನಿರ್ಣಯವಲ್ಲ."
                : "Consider a consultation if you notice one or more of the following. This list is a guide, not a diagnosis."}
            </p>
          </div>

          <ul className="mt-gutter-lg grid gap-gutter-sm sm:grid-cols-2 lg:grid-cols-3">
            {GYN_CONSULT_REASONS.map((reason) => (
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
                {lang === "kn"
                  ? "ತುರ್ತು ವೈದ್ಯಕೀಯ ಸಹಾಯ ಪಡೆಯಿರಿ"
                  : "Seek urgent medical evaluation"}
              </h3>
              <p className="mt-1 font-body text-body-sm md:text-body-md text-on-surface">
                {lang === "kn"
                  ? "ತೀವ್ರ ರಕ್ತಸ್ರಾವ, ಮೂರ್ಛೆ ಅಥವಾ ತೀವ್ರ ಬಳಲಿಕೆ, ಹಠಾತ್ ತೀವ್ರ ಶ್ರೋಣಿ ನೋವು, ಜ್ವರದೊಂದಿಗೆ ಶ್ರೋಣಿ ನೋವು, ಅಥವಾ ಗರ್ಭಧಾರಣೆಯಲ್ಲಿ ರಕ್ತಸ್ರಾವ ಅಥವಾ ನೋವು ಕಂಡುಬಂದರೆ ತಕ್ಷಣ ವೈದ್ಯಕೀಯ ಮೌಲ್ಯಮಾಪನ ಅಗತ್ಯ. ಕಾಯಬೇಡಿ."
                  : "Very heavy bleeding, fainting or severe weakness, sudden severe pelvic pain, pelvic pain with fever, or bleeding or pain during pregnancy need urgent medical evaluation. Do not delay care."}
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
                ? "ಸ್ತ್ರೀರೋಗ ಸಮಾಲೋಚನೆಯಲ್ಲಿ ಏನನ್ನು ನಿರೀಕ್ಷಿಸಬಹುದು?"
                : "What to Expect During a Gynaecology Consultation"}
            </h2>
            <p className="mt-3 font-body text-body-md text-on-surface-variant">
              {lang === "kn"
                ? "ಸಮಾಲೋಚನೆಯು ಸಾಮಾನ್ಯವಾಗಿ ಈ ಹಂತಗಳನ್ನು ಒಳಗೊಂಡಿರುತ್ತದೆ. ಪ್ರತಿ ಮಹಿಳೆಯ ಪರಿಸ್ಥಿತಿಗೆ ಅನುಗುಣವಾಗಿ ಕ್ರಮ ಬದಲಾಗಬಹುದು."
                : "A consultation generally follows these stages. The exact steps may vary with your symptoms and clinical findings."}
            </p>
          </div>

          <ol className="grid gap-gutter-md md:grid-cols-2 lg:grid-cols-4">
            {GYN_CONSULTATION_STEPS.map((step, index) => {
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
                  {index < GYN_CONSULTATION_STEPS.length - 1 && (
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

      {/* SECTION 6 — PREPARING FOR YOUR VISIT */}
      <section className="bg-surface px-gutter-md py-section-md md:px-0 md:py-section-lg">
        <div className="mx-auto grid max-w-7xl gap-gutter-xl md:px-gutter-xl lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
          <div className="flex flex-col gap-gutter-md">
            <span className={sectionLabel}>
              {lang === "kn" ? "05 | ಸಿದ್ಧತೆ" : "05 | PREPARING FOR YOUR VISIT"}
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-brand-navy">
              {lang === "kn" ? "ಭೇಟಿಗೆ ಸಿದ್ಧರಾಗುವುದು" : "Preparing for Your Visit"}
            </h2>
            <p className="font-body text-body-md text-on-surface-variant">
              {lang === "kn"
                ? "ಸ್ವಲ್ಪ ಸಿದ್ಧತೆ ಸಮಾಲೋಚನೆಯನ್ನು ಹೆಚ್ಚು ಉಪಯುಕ್ತವಾಗಿಸುತ್ತದೆ. ನಿಮ್ಮ ಪ್ರಶ್ನೆಗಳನ್ನು ಬರೆದುಕೊಂಡು ಬನ್ನಿ."
                : "A little preparation helps you get more from the consultation. Write your questions down beforehand."}
            </p>
            <div className="rounded-lg border border-secondary/30 bg-secondary-container p-gutter-md">
              <p className="font-body text-body-sm text-on-secondary-container">
                {lang === "kn"
                  ? "ಈ ಮಾಹಿತಿಯು ಸಾಮಾನ್ಯ ಮಾರ್ಗದರ್ಶನ ಮಾತ್ರ. ಉಪವಾಸ ಅಥವಾ ಔಷಧಿ ನಿಲ್ಲಿಸುವ ಬಗ್ಗೆ ನಿಮ್ಮ ವೈದ್ಯಕೀಯ ತಂಡ ನೀಡುವ ಸೂಚನೆಗಳೇ ಅಂತಿಮ."
                  : "This is general guidance only. Instructions from your care team about fasting or stopping medication always take priority."}
              </p>
            </div>
          </div>

          <ul className="grid gap-gutter-sm sm:grid-cols-2">
            {GYN_PREPARATION_ITEMS.map((item) => (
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
                ? "ಚಿಕಿತ್ಸೆಯ ನಂತರದ ಆರೈಕೆ"
                : "Recovery and Aftercare"}
            </h2>
            <p className="mt-3 font-body text-body-md text-on-surface-variant">
              {lang === "kn"
                ? "ಚೇತರಿಕೆಯು ಚಿಕಿತ್ಸೆಯ ಪ್ರಕಾರ, ವಿಧಾನ, ನಿಮ್ಮ ಆರೋಗ್ಯ ಮತ್ತು ದೇಹದ ಗುಣಮುಖದ ವೇಗವನ್ನು ಅವಲಂಬಿಸಿರುತ್ತದೆ. ಎಲ್ಲರಿಗೂ ಅನ್ವಯಿಸುವ ಒಂದೇ ಕಾಲಾವಧಿ ಇಲ್ಲ."
                : "Recovery varies with the treatment, the technique used, your overall health and how your body heals. There is no single timeline that applies to everyone."}
            </p>
          </div>

          <div className="grid gap-gutter-md sm:grid-cols-2 lg:grid-cols-3">
            {GYN_RECOVERY_ITEMS.map((item, index) => {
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
              ? "ಜ್ವರ, ಹೆಚ್ಚುತ್ತಿರುವ ನೋವು, ಹೆಚ್ಚು ರಕ್ತಸ್ರಾವ, ದುರ್ವಾಸನೆ ಸ್ರಾವ ಅಥವಾ ಉಸಿರಾಟದ ತೊಂದರೆ ಕಂಡುಬಂದರೆ ತಕ್ಷಣ ಆಸ್ಪತ್ರೆಯನ್ನು ಸಂಪರ್ಕಿಸಿ."
              : "Contact the hospital promptly if you develop fever, increasing pain, heavy bleeding, foul-smelling discharge or breathing difficulty."}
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
                ? "ಸ್ತ್ರೀರೋಗ ಆರೈಕೆಗೆ ಹೀಲಿಂಗ್ ಹ್ಯಾಂಡ್ಸ್ ಅನ್ನು ಏಕೆ ಆಯ್ಕೆ ಮಾಡಬೇಕು?"
                : "Why Choose Healing Hands for Gynaecology?"}
            </h2>
            <p className="mt-3 font-body text-body-md text-on-surface-variant">
              {lang === "kn"
                ? "ನಮ್ಮ ಗಮನವು ಗೋಪ್ಯ ಸಮಾಲೋಚನೆ, ಸ್ಪಷ್ಟ ವಿವರಣೆ ಮತ್ತು ನಿಮ್ಮ ಅಗತ್ಯಗಳಿಗೆ ಅನುಗುಣವಾದ ಮುಂದಿನ ಹೆಜ್ಜೆಯ ಮೇಲಿದೆ."
                : "Our focus is confidential consultation, clear explanation and a next step that fits your needs."}
            </p>
          </div>

          <div className="grid gap-gutter-md sm:grid-cols-2 lg:grid-cols-3">
            {GYN_TRUST_ITEMS.map((item, index) => {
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

      {/* SECTION 9 — YOUR APPOINTMENT */}
      <section className="border-y border-outline-variant bg-surface-container-low px-gutter-md py-section-md md:px-0 md:py-section-lg">
        <div className="mx-auto max-w-5xl md:px-gutter-xl">
          <div className="rounded-xl border border-outline-variant bg-surface p-gutter-md shadow-sm md:p-gutter-xl">
            <div className="flex flex-col gap-2">
              <span className={sectionLabel}>
                {lang === "kn" ? "ನಿಮ್ಮ ಅಪಾಯಿಂಟ್‌ಮೆಂಟ್" : "YOUR APPOINTMENT"}
              </span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-md text-brand-navy">
                {lang === "kn"
                  ? "ಭೇಟಿ ನೀಡುವ ತಜ್ಞರೊಂದಿಗೆ ಅಪಾಯಿಂಟ್‌ಮೆಂಟ್"
                  : "Consultations with a Visiting Specialist"}
              </h2>
              <p className="font-body text-body-md text-on-surface-variant">
                {lang === "kn"
                  ? "ಸ್ತ್ರೀರೋಗ ಸೇವೆಯನ್ನು ಭೇಟಿ ನೀಡುವ ತಜ್ಞರು ಅಪಾಯಿಂಟ್‌ಮೆಂಟ್ ಮೂಲಕ ಒದಗಿಸುತ್ತಾರೆ. ಲಭ್ಯವಿರುವ ದಿನ ಮತ್ತು ಸಮಯವನ್ನು ಆಸ್ಪತ್ರೆ ತಂಡ ಖಚಿತಪಡಿಸುತ್ತದೆ."
                  : "Gynaecology is provided by a visiting specialist by appointment. The hospital team confirms the available day and time when you call or message."}
              </p>
            </div>

            <ol className="mt-gutter-lg grid gap-gutter-md md:grid-cols-3">
              {GYN_APPOINTMENT_STEPS.map((step, index) => {
                const Icon = APPOINTMENT_ICONS[index];
                return (
                  <li
                    key={step.title.en}
                    className="flex h-full flex-col rounded-lg border border-outline-variant bg-surface-container-low p-gutter-md"
                  >
                    <div className="mb-3 flex items-center gap-2">
                      <span className="flex h-10 w-10 items-center justify-center rounded-full bg-secondary-container text-on-secondary-container">
                        <Icon size={20} strokeWidth={1.8} aria-hidden="true" />
                      </span>
                      <span className="font-label text-label-sm uppercase tracking-wider text-secondary">
                        {lang === "kn" ? `ಹಂತ ${index + 1}` : `Step 0${index + 1}`}
                      </span>
                    </div>
                    <h3 className="font-headline text-title-md text-brand-navy">
                      {pickText(step.title, lang)}
                    </h3>
                    <p className="mt-1 font-body text-body-sm text-on-surface-variant">
                      {pickText(step.text, lang)}
                    </p>
                  </li>
                );
              })}
            </ol>

            <div className="mt-gutter-lg flex flex-col gap-gutter-sm sm:flex-row">
              <a
                href={HOSPITAL_CONFIG.landlineTelHref}
                className="inline-flex items-center justify-center gap-2 rounded bg-primary px-gutter-lg py-3 font-label text-label-lg text-on-primary shadow-sm transition-colors duration-state-change hover:bg-on-primary-container"
              >
                <Phone size={18} aria-hidden="true" />
                {lang === "kn"
                  ? `ಆಸ್ಪತ್ರೆಗೆ ಕರೆ ಮಾಡಿ: ${HOSPITAL_CONFIG.landlineDisplay}`
                  : `Call the Hospital: ${HOSPITAL_CONFIG.landlineDisplay}`}
              </a>
              <a
                href={appointmentUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded border border-primary bg-surface px-gutter-lg py-3 font-label text-label-lg text-primary transition-colors duration-state-change hover:bg-surface-container-low"
              >
                <MessageCircle size={18} aria-hidden="true" />
                {lang === "kn" ? "ವಾಟ್ಸಾಪ್ ಅಪಾಯಿಂಟ್‌ಮೆಂಟ್" : "WhatsApp Appointment"}
              </a>
            </div>

            <p className="mt-gutter-md font-body text-body-sm text-on-surface-variant">
              {lang === "kn"
                ? "ಸ್ತ್ರೀರೋಗ ತಜ್ಞರ ಹೆಸರು, ಅರ್ಹತೆ ಮತ್ತು ಲಭ್ಯತೆಯ ವಿವರಗಳನ್ನು ಆಸ್ಪತ್ರೆ ತಂಡ ದೃಢೀಕರಿಸಿದ ನಂತರ ಮಾತ್ರ ಪ್ರಕಟಿಸಲಾಗುತ್ತದೆ."
                : "The specialist's name, qualifications and availability are published only once confirmed by the hospital team."}
            </p>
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

          <AccordionGroup items={faqs} defaultOpenId="gyn-appointment" />

          <p className="mt-gutter-md font-body text-body-sm text-on-surface-variant">
            {pickText(SHARED_COPY.footerDisclaimer, lang)}
          </p>
        </div>
      </section>

      {/* SECTION 11 — FINAL CTA */}
      <section className="bg-primary px-gutter-md py-section-lg md:px-0 md:py-section-xl">
        <div className="mx-auto max-w-5xl text-center md:px-gutter-xl">
          <HeartPulse
            className="mx-auto text-secondary-container"
            size={38}
            aria-hidden="true"
          />
          <h2 className="mt-gutter-md font-headline text-headline-lg-mobile md:text-headline-lg text-on-primary">
            {lang === "kn"
              ? "ಸ್ತ್ರೀರೋಗ ಸಮಾಲೋಚನೆ ಬೇಕೇ?"
              : "Looking for a Gynaecology Consultation?"}
          </h2>
          <p className="mx-auto mt-gutter-md max-w-2xl font-body text-body-md text-primary-container">
            {lang === "kn"
              ? "ಪ್ರತಿ ಮಹಿಳೆಯ ಪರಿಸ್ಥಿತಿಯೂ ವಿಭಿನ್ನ. ಗೋಪ್ಯವಾದ ಮೌಲ್ಯಮಾಪನ ಮತ್ತು ನಿಮ್ಮ ಅಗತ್ಯಗಳಿಗೆ ಅನುಗುಣವಾದ ಚಿಕಿತ್ಸಾ ಯೋಜನೆಗಾಗಿ ನಮ್ಮ ತಂಡವನ್ನು ಸಂಪರ್ಕಿಸಿ. ಹೀಲಿಂಗ್ ಹ್ಯಾಂಡ್ಸ್ ವಿಜಯಪುರ (ಬಿಜಾಪುರ) ಮತ್ತು ಸುತ್ತಮುತ್ತಲಿನ ಜಿಲ್ಲೆಗಳ ಮಹಿಳೆಯರಿಗೆ ಸೇವೆ ನೀಡುತ್ತದೆ."
              : "Every woman's situation is different. Contact our team for a confidential assessment and a plan based on your individual needs. Healing Hands serves women in Vijayapura (Bijapur) and surrounding districts."}
          </p>

          <div className="mt-gutter-lg flex flex-col justify-center gap-gutter-sm sm:flex-row">
            <Link
              to={ROUTES.contact}
              className="inline-flex items-center justify-center gap-2 rounded bg-secondary px-gutter-lg py-3 font-label text-label-lg text-on-secondary transition-colors duration-state-change hover:bg-on-secondary-container"
            >
              {lang === "kn" ? "ಅಪಾಯಿಂಟ್‌ಮೆಂಟ್ ಕೇಳಿ" : "Request an Appointment"}
            </Link>
            <a
              href={appointmentUrl}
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
