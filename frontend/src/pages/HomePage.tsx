import {
  Activity,
  ArrowRight,
  BadgeCheck,
  Calendar,
  CalendarCheck,
  Clock,
  Heart,
  HeartHandshake,
  Hospital,
  Map as MapIcon,
  MapPin,
  MessageCircle,
  Microscope,
  Navigation,
  Phone,
  ShieldCheck,
  Star,
  Stethoscope,
  UserCheck,
  Users,
} from "lucide-react";
import { Link } from "react-router-dom";
import { AppointmentEnquiryForm } from "../components/forms/AppointmentEnquiryForm";
import { AccordionGroup } from "../components/ui/Accordion";
import { DoctorPortraitPlaceholder } from "../components/ui/DoctorPortraitPlaceholder";
import { ImageWithFallback } from "../components/ui/ImageWithFallback";
import { SeoHead } from "../components/ui/SeoHead";
import { SpecialistNotice } from "../components/ui/SpecialistNotice";
import { SpecialityIcon } from "../components/ui/SpecialityIcon";
import {
  HOSPITAL_CONFIG,
  ROUTES,
  STITCH_IMAGES,
  buildWhatsAppUrl,
} from "../config/hospital";
import { useLanguage } from "../context/useLanguage";
import { FACILITIES } from "../data/facilities";
import {
  HOME_FAQS,
  TESTIMONIAL_PLACEHOLDERS,
  WHY_CHOOSE_ITEMS,
} from "../data/faqs";
import { SHARED_COPY, pickText } from "../data/i18n";
import { SPECIALITIES } from "../data/specialities";
import { SURGICAL_CATEGORIES } from "../data/treatments";

const WHY_ICONS = [
  ShieldCheck,
  Hospital,
  Microscope,
  Users,
  Heart,
  CalendarCheck,
];

export function HomePage() {
  const { lang } = useLanguage();

  const desktopFaqs = HOME_FAQS.map((f) => ({
    id: f.id,
    question: pickText(f.question, lang),
    answer: pickText(f.answer, lang),
  }));

  const mobileFaqs = HOME_FAQS.filter((f) => f.showOnMobileHome).map((f) => ({
    id: `m-${f.id}`,
    question: pickText(f.question, lang),
    answer: pickText(f.answer, lang),
  }));

  return (
    <>
      <SeoHead
        title="Healing Hands Multispeciality Hospital — Advanced Surgical Care | Vijayapura"
        description="Healing Hands Multispeciality Hospital in Vijayapura, Karnataka. Advanced laparoscopic surgery and laser proctology led by Dr. Mohammed Saquib Patel, with multispeciality consultations."
      />

      {/* SECTION A: HERO */}
      <section className="bg-surface px-gutter-md py-gutter-xl md:px-0 md:py-section-lg border-b border-outline-variant">
        <div className="mx-auto grid max-w-7xl grid-cols-1 lg:grid-cols-12 items-center gap-gutter-md lg:gap-gutter-xl md:px-gutter-xl">
          <div className="lg:col-span-6 flex flex-col items-start gap-gutter-md lg:gap-gutter-lg">
            <span className="font-label text-label-sm uppercase tracking-wider text-secondary">
              {lang === "kn"
                ? "ಹೀಲಿಂಗ್ ಹ್ಯಾಂಡ್ಸ್ ಮಲ್ಟಿಸ್ಪೆಷಾಲಿಟಿ ಆಸ್ಪತ್ರೆ"
                : "HEALING HANDS MULTISPECIALITY HOSPITAL"}
            </span>
            <h1 className="font-headline text-display-lg-mobile md:text-display-lg text-brand-navy text-balance">
              {lang === "kn"
                ? "ಸುಧಾರಿತ ಶಸ್ತ್ರಚಿಕಿತ್ಸಾ ಆರೈಕೆ. ಸಮಗ್ರ ಆರೋಗ್ಯ ಸೇವೆ."
                : "Advanced Surgical Care. Comprehensive Healthcare."}
            </h1>
            <p className="font-body text-body-md md:text-body-lg text-on-surface-variant max-w-prose text-pretty">
              {lang === "kn"
                ? "ಸುಧಾರಿತ ಲ್ಯಾಪರೊಸ್ಕೋಪಿಕ್ ಮತ್ತು ಲೇಸರ್ ಚಿಕಿತ್ಸೆಗಳಿಂದ ಹಿಡಿದು ಸಮಗ್ರ ಮಲ್ಟಿಸ್ಪೆಷಾಲಿಟಿ ಸಮಾಲೋಚನೆಗಳವರೆಗೆ, ರೋಗಿ-ಕೇಂದ್ರಿತ ಆರೋಗ್ಯ ಸೇವೆಯನ್ನು ನೀಡಲು ನಾವು ಬದ್ಧರಾಗಿದ್ದೇವೆ."
                : "From advanced laparoscopic and laser procedures to comprehensive multispeciality consultations, we are committed to delivering accessible, patient-focused healthcare."}
            </p>

            <div className="flex w-full md:w-auto flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-gutter-sm md:gap-gutter-md pt-gutter-xs">
              <a
                href="#contact"
                data-component-id="button-primary"
                data-component-type="button"
                data-component-variant="primary"
                className="inline-flex items-center justify-center gap-gutter-sm rounded bg-primary px-gutter-lg py-3 font-label text-label-lg text-on-primary shadow-sm transition-colors duration-state-change ease-state-change hover:bg-on-primary-container"
              >
                <span>{pickText(SHARED_COPY.ctaBook, lang)}</span>
              </a>
              <a
                href={buildWhatsAppUrl(
                  "Hello Healing Hands Hospital, I would like to enquire about a surgical consultation."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden sm:inline-flex items-center justify-center gap-gutter-sm rounded bg-secondary px-gutter-lg py-3 font-label text-label-lg text-on-secondary shadow-sm transition-colors duration-state-change ease-state-change hover:bg-on-secondary-container"
              >
                <MessageCircle size={18} aria-hidden="true" />
                <span>{pickText(SHARED_COPY.ctaWhatsAppEnquiry, lang)}</span>
              </a>
              <a
                href="#specialities"
                data-component-id="button-tertiary"
                data-component-type="button"
                data-component-variant="tertiary"
                className="inline-flex items-center justify-center gap-gutter-sm rounded border border-primary bg-surface px-gutter-lg py-3 font-label text-label-lg text-primary transition-colors duration-state-change ease-state-change hover:bg-surface-container-low"
              >
                <span>{pickText(SHARED_COPY.ctaExploreSpec, lang)}</span>
              </a>
            </div>

            {/* Desktop trust strip */}
            <div className="hidden md:flex flex-wrap items-center gap-x-gutter-lg gap-y-gutter-xs pt-gutter-xs border-t border-outline-variant w-full">
              <div className="flex items-center gap-1.5 text-on-surface-variant">
                <BadgeCheck size={16} className="text-secondary" aria-hidden="true" />
                <span className="font-label text-label-md">
                  {lang === "kn"
                    ? "ಲ್ಯಾಪರೊಸ್ಕೋಪಿಕ್ ಮತ್ತು ಲೇಸರ್ ಪರಿಣತಿ"
                    : "Laparoscopic & Laser Focus"}
                </span>
              </div>
              <div className="flex items-center gap-1.5 text-on-surface-variant">
                <Hospital size={16} className="text-secondary" aria-hidden="true" />
                <span className="font-label text-label-md">
                  {lang === "kn" ? "ಮಾಡ್ಯುಲರ್ ಒಟಿ ಮತ್ತು ಐಸಿಯು" : "Modular OT & ICU"}
                </span>
              </div>
              <div className="flex items-center gap-1.5 text-on-surface-variant">
                <MapPin size={16} className="text-secondary" aria-hidden="true" />
                <span className="font-label text-label-md">
                  {lang === "kn"
                    ? "ವಿಜಯಪುರ, ಕರ್ನಾಟಕ"
                    : "Vijayapura, Karnataka"}
                </span>
              </div>
            </div>

            {/* Mobile location line */}
            <div className="flex md:hidden items-start gap-gutter-xs text-on-surface-variant">
              <MapPin
                size={16}
                className="text-secondary shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <span className="font-body text-body-sm">
                {lang === "kn"
                  ? "ವಿಜಯಪುರ, ಕರ್ನಾಟಕ | ಉತ್ತರ ಕರ್ನಾಟಕ ಮತ್ತು ಹೊರಗಿನ ರೋಗಿಗಳಿಗೆ ಸೇವೆ"
                  : "Vijayapura, Karnataka | Serving Patients Across North Karnataka and Beyond"}
              </span>
            </div>
          </div>

          <div className="lg:col-span-6 w-full mt-gutter-xs lg:mt-0">
            <div className="overflow-hidden rounded-lg md:rounded-xl border border-outline-variant bg-surface-container-low md:shadow-md">
              <ImageWithFallback
                src={STITCH_IMAGES.heroCare}
                alt="AI-generated concept image of the Healing Hands hospital exterior"
                priority
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* SECTION B: TRUST AND EXPERTISE */}
      <section className="bg-surface-container-low px-gutter-md py-gutter-xl md:px-0 md:py-section-sm border-b border-outline-variant">
        <div className="mx-auto max-w-7xl md:px-gutter-xl">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md lg:gap-gutter-lg items-stretch">
            <article className="flex h-full flex-row md:flex-col items-center md:items-start gap-gutter-md md:gap-gutter-sm rounded-lg border border-outline-variant bg-surface p-gutter-md md:p-gutter-lg shadow-sm">
              <div className="flex h-10 w-10 md:h-11 md:w-11 shrink-0 items-center justify-center rounded-md bg-primary-container text-primary">
                <UserCheck size={22} aria-hidden="true" />
              </div>
              <div>
                <p className="font-headline text-title-md md:text-label-lg text-on-surface text-balance">
                  {lang === "kn"
                    ? "ಡಾ. ಮೊಹಮ್ಮದ್ ಸಾಕಿಬ್ ಪಟೇಲ್ ನೇತೃತ್ವ"
                    : "Led by Dr. Mohammed Saquib Patel"}
                </p>
                <p className="font-body text-body-sm text-on-surface-variant md:mt-1">
                  {HOSPITAL_CONFIG.leadSurgeon.credentials}
                </p>
              </div>
            </article>

            <article className="flex h-full flex-row md:flex-col items-center md:items-start gap-gutter-md md:gap-gutter-sm rounded-lg border border-outline-variant bg-surface p-gutter-md md:p-gutter-lg shadow-sm">
              <div className="flex h-10 w-10 md:h-11 md:w-11 shrink-0 items-center justify-center rounded-md bg-secondary-container text-secondary">
                <Activity size={22} aria-hidden="true" />
              </div>
              <div>
                <p className="font-headline text-title-md text-on-surface">
                  {lang === "kn"
                    ? "ಸುಧಾರಿತ ಶಸ್ತ್ರಚಿಕಿತ್ಸಾ ಪರಿಣತಿ"
                    : "Advanced Surgical Expertise"}
                </p>
                <p className="font-body text-body-sm text-on-surface-variant md:mt-1">
                  {lang === "kn"
                    ? "ಲ್ಯಾಪರೊಸ್ಕೋಪಿಕ್ ಮತ್ತು ಲೇಸರ್ ಚಿಕಿತ್ಸೆಗಳು"
                    : "Laparoscopic & laser procedures"}
                </p>
              </div>
            </article>

            <article className="flex h-full flex-row md:flex-col items-center md:items-start gap-gutter-md md:gap-gutter-sm rounded-lg border border-outline-variant bg-surface p-gutter-md md:p-gutter-lg shadow-sm">
              <div className="flex h-10 w-10 md:h-11 md:w-11 shrink-0 items-center justify-center rounded-md bg-primary-container text-primary">
                <Stethoscope size={22} aria-hidden="true" />
              </div>
              <div>
                <p className="font-headline text-title-md text-on-surface">
                  {lang === "kn"
                    ? "ಮಲ್ಟಿಸ್ಪೆಷಾಲಿಟಿ ಸಮಾಲೋಚನೆಗಳು"
                    : "Multispeciality Consultations"}
                </p>
                <p className="font-body text-body-sm text-on-surface-variant md:mt-1">
                  {lang === "kn"
                    ? "ಭೇಟಿ ನೀಡುವ ತಜ್ಞ ವೈದ್ಯರ ಸೇವೆ"
                    : "Coordinated visiting specialists"}
                </p>
              </div>
            </article>

            <article className="flex h-full flex-row md:flex-col items-center md:items-start gap-gutter-md md:gap-gutter-sm rounded-lg border border-outline-variant bg-surface p-gutter-md md:p-gutter-lg shadow-sm">
              <div className="flex h-10 w-10 md:h-11 md:w-11 shrink-0 items-center justify-center rounded-md bg-secondary-container text-secondary">
                <HeartHandshake size={22} aria-hidden="true" />
              </div>
              <div>
                <p className="font-headline text-title-md text-on-surface">
                  {lang === "kn"
                    ? "ರೋಗಿ-ಕೇಂದ್ರಿತ ಆರೈಕೆ"
                    : "Patient-Centred Care"}
                </p>
                <p className="font-body text-body-sm text-on-surface-variant md:mt-1">
                  {lang === "kn"
                    ? "ಸಹಾನುಭೂತಿ ಮತ್ತು ಸ್ಪಷ್ಟ ಮಾರ್ಗದರ್ಶನ"
                    : "Compassionate & clear guidance"}
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* SECTION C: FEATURED SURGICAL EXPERTISE */}
      <section
        id="treatments"
        className="bg-surface px-gutter-md py-gutter-xl md:px-0 md:py-section-lg border-b border-outline-variant"
      >
        <div className="mx-auto max-w-7xl md:px-gutter-xl">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-lg mb-gutter-lg md:mb-gutter-xl">
            <div className="max-w-2xl">
              <span className="font-label text-label-sm uppercase tracking-wider text-secondary">
                {lang === "kn"
                  ? "ಸುಧಾರಿತ ಶಸ್ತ್ರಚಿಕಿತ್ಸಾ ಆರೈಕೆ"
                  : "ADVANCED SURGICAL CARE"}
              </span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-brand-navy mt-1 md:mt-gutter-xs text-balance">
                {lang === "kn"
                  ? "ಪ್ರಮುಖ ಶಸ್ತ್ರಚಿಕಿತ್ಸಾ ಪರಿಣತಿ"
                  : "Featured Surgical Expertise"}
              </h2>
              <p className="font-body text-body-md md:text-body-lg text-on-surface-variant mt-2 md:mt-gutter-sm text-pretty">
                {lang === "kn"
                  ? "ಡಾ. ಮೊಹಮ್ಮದ್ ಸಾಕಿಬ್ ಪಟೇಲ್ ಅವರ ನೇತೃತ್ವದಲ್ಲಿ ಕನಿಷ್ಠ ಆಕ್ರಮಣಕಾರಿ ಲ್ಯಾಪರೊಸ್ಕೋಪಿಕ್ ಮತ್ತು ಲೇಸರ್ ಪ್ರೊಕ್ಟಾಲಜಿ ಶಸ್ತ್ರಚಿಕಿತ್ಸೆ."
                  : "Minimally invasive laparoscopic techniques and dedicated laser proctology procedures led by Dr. Mohammed Saquib Patel."}
              </p>
            </div>
            <Link
              to={ROUTES.treatments}
              className="hidden md:inline-flex items-center gap-gutter-xs font-label text-label-lg text-primary hover:underline shrink-0"
            >
              <span>
                {lang === "kn"
                  ? "ಸುಧಾರಿತ ಶಸ್ತ್ರಚಿಕಿತ್ಸೆ ನೋಡಿ"
                  : "Explore Advanced Surgical Care"}
              </span>
              <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-gutter-md lg:gap-gutter-xl items-stretch">
            {SURGICAL_CATEGORIES.map((cat) => (
              <article
                key={cat.id}
                data-component-id="card-action"
                data-component-type="card"
                data-component-variant="action"
                className={`flex h-full flex-col justify-between overflow-hidden rounded-lg border ${cat.accentBorderClass} bg-surface shadow-md`}
              >
                <div>
                  <ImageWithFallback
                    src={cat.image}
                    alt={cat.imageAlt}
                    className="aspect-[16/9] w-full object-cover"
                  />
                  <div className="p-gutter-md md:p-gutter-xl flex flex-col gap-2 md:gap-gutter-sm">
                    <span
                      className={`inline-flex w-fit items-center rounded-full px-2.5 py-0.5 md:px-3 md:py-1 font-label text-label-sm ${cat.badgeClass}`}
                    >
                      {pickText(cat.badge, lang)}
                    </span>
                    <h3 className="font-headline text-title-lg md:text-headline-sm text-brand-navy md:mt-1">
                      {pickText(cat.title, lang)}
                    </h3>
                    <p className="font-body text-body-md text-on-surface-variant text-pretty">
                      {pickText(cat.homeDesc, lang)}
                    </p>
                  </div>
                </div>
                <footer className="px-gutter-md pb-gutter-md md:px-gutter-xl md:pb-gutter-xl pt-1 md:pt-gutter-xs flex items-center justify-between gap-gutter-md md:border-t md:border-outline-variant md:mt-gutter-sm">
                  <Link
                    to={cat.route}
                    className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-primary hover:text-on-primary-container md:pt-gutter-sm"
                  >
                    <span>{pickText(SHARED_COPY.ctaLearnMore, lang)}</span>
                    <ArrowRight size={17} aria-hidden="true" />
                  </Link>
                  <Link
                    to={ROUTES.contact}
                    className="hidden md:inline-block font-label text-label-md text-secondary hover:underline pt-gutter-sm"
                  >
                    {pickText(SHARED_COPY.ctaBookConsultation, lang)}
                  </Link>
                </footer>
              </article>
            ))}
          </div>

          <div className="mt-gutter-md md:hidden">
            <Link
              to={ROUTES.treatments}
              className="inline-flex items-center gap-1 font-label text-label-lg text-primary"
            >
              <span>
                {lang === "kn"
                  ? "ಸುಧಾರಿತ ಶಸ್ತ್ರಚಿಕಿತ್ಸೆ ನೋಡಿ"
                  : "Explore Advanced Surgical Care"}
              </span>
              <ArrowRight size={17} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* SECTION D: MEET OUR SURGEON */}
      <section
        id="our-doctor"
        className="bg-surface-container-low px-gutter-md py-gutter-xl md:px-0 md:py-section-lg border-b border-outline-variant"
      >
        <div className="mx-auto max-w-7xl md:px-gutter-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-gutter-md lg:gap-gutter-xl rounded-xl border border-outline-variant bg-surface p-gutter-lg md:p-gutter-xl shadow-sm">
            <div className="lg:col-span-4">
              <DoctorPortraitPlaceholder
                variant="desktop"
                className="hidden md:flex"
              />
              <DoctorPortraitPlaceholder
                variant="compact"
                className="flex md:hidden"
              />
            </div>

            <div className="lg:col-span-8 flex flex-col items-start gap-gutter-md">
              <span className="font-label text-label-sm uppercase tracking-wider text-secondary">
                {lang === "kn"
                  ? "ಪ್ರಮುಖ ವೈದ್ಯಕೀಯ ನಾಯಕತ್ವ"
                  : "PRIMARY MEDICAL LEADERSHIP"}
              </span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-brand-navy">
                {lang === "kn"
                  ? "ಡಾ. ಮೊಹಮ್ಮದ್ ಸಾಕಿಬ್ ಪಟೇಲ್"
                  : HOSPITAL_CONFIG.leadSurgeon.name}
              </h2>
              <p className="font-title text-title-md text-on-surface">
                {HOSPITAL_CONFIG.leadSurgeon.credentials}
              </p>

              <div className="flex flex-wrap items-center gap-2 md:gap-gutter-sm">
                {[
                  { en: "General Surgeon", kn: "ಜನರಲ್ ಸರ್ಜನ್" },
                  { en: "Laparoscopic Surgery", kn: "ಲ್ಯಾಪರೊಸ್ಕೋಪಿಕ್ ಶಸ್ತ್ರಚಿಕಿತ್ಸೆ" },
                  { en: "Laser Proctology", kn: "ಲೇಸರ್ ಪ್ರಾಕ್ಟಾಲಜಿ" },
                ].map((role) => (
                  <span
                    key={role.en}
                    data-component-id="badge-status"
                    data-component-type="badge"
                    data-component-variant="status"
                    role="status"
                    className="inline-flex items-center rounded-full bg-secondary-container px-3 py-1 font-label text-label-sm text-on-secondary-container"
                  >
                    {lang === "kn" ? role.kn : role.en}
                  </span>
                ))}
              </div>

              <p className="font-body text-body-md md:text-body-lg text-on-surface-variant max-w-prose text-pretty">
                {lang === "kn"
                  ? "ಡಾ. ಮೊಹಮ್ಮದ್ ಸಾಕಿಬ್ ಪಟೇಲ್ ಅವರು ಹೀಲಿಂಗ್ ಹ್ಯಾಂಡ್ಸ್ ಮಲ್ಟಿಸ್ಪೆಷಾಲಿಟಿ ಆಸ್ಪತ್ರೆಯಲ್ಲಿ ಸಾಮಾನ್ಯ ಶಸ್ತ್ರಚಿಕಿತ್ಸೆ, ಕನಿಷ್ಠ ಆಕ್ರಮಣಕಾರಿ ಲ್ಯಾಪರೊಸ್ಕೋಪಿಕ್ ಶಸ್ತ್ರಚಿಕಿತ್ಸೆ ಮತ್ತು ಲೇಸರ್ ಪ್ರಾಕ್ಟಾಲಜಿ (ಮೂಲವ್ಯಾಧಿ, ಫಿಶರ್, ಫಿಸ್ಟುಲಾ ಮತ್ತು ಪೈಲೋನಿಡಲ್ ಸೈನಸ್) ಚಿಕಿತ್ಸೆಗಳ ನೇತೃತ್ವ ವಹಿಸಿದ್ದಾರೆ."
                  : "Dr. Mohammed Saquib Patel leads surgical care at Healing Hands Multispeciality Hospital, focusing on General Surgery, minimally invasive Laparoscopic Surgery, and Laser Proctology—including laser treatment for piles, anal fissure, fistula, and pilonidal sinus."}
              </p>

              <div className="flex w-full md:w-auto flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-gutter-sm md:gap-gutter-md pt-1 md:pt-gutter-sm">
                <Link
                  to={ROUTES.doctor}
                  data-component-id="button-primary"
                  data-component-type="button"
                  data-component-variant="primary"
                  className="inline-flex items-center justify-center rounded bg-primary px-gutter-lg py-3 font-label text-label-lg text-on-primary shadow-sm hover:bg-on-primary-container transition-colors duration-state-change"
                >
                  {lang === "kn"
                    ? "ವೈದ್ಯರ ವಿವರ ನೋಡಿ"
                    : "View Doctor Profile"}
                </Link>
                <Link
                  to={ROUTES.contact}
                  data-component-id="button-tertiary"
                  data-component-type="button"
                  data-component-variant="tertiary"
                  className="inline-flex items-center justify-center rounded border border-primary bg-surface px-gutter-lg py-3 font-label text-label-lg text-primary hover:bg-surface-container-low transition-colors duration-state-change"
                >
                  {lang === "kn"
                    ? "ಸಮಾಲೋಚನೆ ಬುಕ್ ಮಾಡಿ"
                    : "Book a Consultation"}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION E: MULTISPECIALITY HEALTHCARE */}
      <section
        id="specialities"
        className="bg-surface px-gutter-md py-gutter-xl md:px-0 md:py-section-lg border-b border-outline-variant"
      >
        <div className="mx-auto max-w-7xl md:px-gutter-xl">
          <div className="max-w-2xl mb-gutter-md md:mb-gutter-lg">
            <span className="font-label text-label-sm uppercase tracking-wider text-secondary">
              {lang === "kn"
                ? "ಭೇಟಿ ನೀಡುವ ತಜ್ಞರ ಜಾಲ"
                : "VISITING & ON-CALL SPECIALIST NETWORK"}
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-brand-navy mt-1 md:mt-gutter-xs">
              {lang === "kn"
                ? "ಒಂದೇ ಸೂರಿನಡಿ ಸಮಗ್ರ ಆರೋಗ್ಯ ಸೇವೆ"
                : "Comprehensive Healthcare Under One Roof"}
            </h2>
          </div>

          <SpecialistNotice
            variant="low"
            className="mb-gutter-lg md:mb-gutter-xl"
          />

          {/* Desktop 3-column grid */}
          <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch">
            {SPECIALITIES.map((spec) => (
              <Link
                key={spec.slug}
                to={spec.route}
                data-component-id="card-interactive"
                data-component-type="card"
                data-component-variant="interactive"
                className="group flex h-full flex-col justify-between gap-gutter-md rounded-lg border border-outline-variant bg-surface p-gutter-lg transition-colors duration-state-change hover:border-primary hover:bg-surface-container-low"
              >
                <div className="flex flex-col gap-gutter-sm">
                  <div className="flex items-center justify-between">
                    <div
                      className={`flex h-10 w-10 items-center justify-center rounded-md ${
                        spec.isCore
                          ? "bg-primary-container text-primary"
                          : "bg-secondary-container text-secondary"
                      }`}
                    >
                      <SpecialityIcon name={spec.icon} size={20} />
                    </div>
                    <span
                      className={`font-label text-label-sm ${
                        spec.isCore ? "text-secondary" : "text-on-surface-variant"
                      }`}
                    >
                      {pickText(spec.badge, lang)}
                    </span>
                  </div>
                  <h3 className="font-headline text-title-lg text-on-surface group-hover:text-primary mt-1">
                    {pickText(spec.title, lang)}
                  </h3>
                  <p className="font-body text-body-md text-on-surface-variant text-pretty">
                    {pickText(spec.shortDesc, lang)}
                  </p>
                </div>
                <span className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-primary">
                  {pickText(SHARED_COPY.ctaExploreSpeciality, lang)}
                  <ArrowRight
                    size={16}
                    className="transition-transform duration-state-change group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </span>
              </Link>
            ))}
          </div>

          {/* Mobile compact list matching Stitch HomeMobile */}
          <div className="grid md:hidden grid-cols-1 gap-gutter-md">
            {SPECIALITIES.map((spec) => (
              <Link
                key={spec.slug}
                to={spec.route}
                className="flex items-center justify-between rounded-lg border border-outline-variant bg-surface p-gutter-md hover:border-primary transition-colors duration-state-change"
              >
                <div>
                  <h3 className="font-headline text-title-md text-on-surface">
                    {pickText(spec.title, lang)}
                  </h3>
                  <p className="font-body text-body-sm text-on-surface-variant">
                    {pickText(spec.mobileHomeDesc, lang)}
                  </p>
                </div>
                <ArrowRight size={18} className="text-primary shrink-0" aria-hidden="true" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION F: HOSPITAL INFRASTRUCTURE */}
      <section
        id="facilities"
        className="bg-surface-container-low px-gutter-md py-gutter-xl md:px-0 md:py-section-lg border-b border-outline-variant"
      >
        <div className="mx-auto max-w-7xl md:px-gutter-xl">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md mb-gutter-lg md:mb-gutter-xl">
            <div className="max-w-2xl">
              <span className="hidden md:block font-label text-label-sm uppercase tracking-wider text-secondary">
                {lang === "kn" ? "ಆಸ್ಪತ್ರೆ ಮೂಲಸೌಕರ್ಯ" : "INFRASTRUCTURE"}
              </span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-brand-navy md:mt-gutter-xs">
                {lang === "kn"
                  ? "ಆಧುನಿಕ ಸೌಲಭ್ಯಗಳು. ರೋಗಿ-ಕೇಂದ್ರಿತ ಆರೈಕೆ."
                  : "Modern Facilities. Patient-Focused Care."}
              </h2>
            </div>
            <Link
              to={ROUTES.facilities}
              className="hidden md:inline-flex items-center gap-gutter-xs font-label text-label-lg text-primary hover:underline shrink-0"
            >
              <span>
                {lang === "kn" ? "ಎಲ್ಲಾ ಸೌಲಭ್ಯಗಳನ್ನು ನೋಡಿ" : "Explore All Facilities"}
              </span>
              <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </div>

          {/* Desktop 3-column facility photo grid */}
          <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch">
            {FACILITIES.map((fac) => (
              <article
                key={fac.id}
                className="overflow-hidden rounded-lg border border-outline-variant bg-surface shadow-sm flex flex-col"
              >
                <ImageWithFallback
                  src={fac.image}
                  alt={fac.imageAlt}
                  className="aspect-[4/3] w-full object-cover"
                />
                <div className="p-gutter-lg">
                  <h3 className="font-headline text-title-lg text-brand-navy">
                    {pickText(fac.title, lang)}
                  </h3>
                  <p className="font-body text-body-sm text-on-surface-variant mt-1">
                    {pickText(fac.homeDesc, lang)}
                  </p>
                </div>
              </article>
            ))}
          </div>

          {/* Mobile 2 featured + 2x2 grid matching Stitch HomeMobile */}
          <div className="grid md:hidden grid-cols-1 gap-gutter-md">
            {FACILITIES.slice(0, 2).map((fac) => (
              <article
                key={fac.id}
                className="overflow-hidden rounded-lg border border-outline-variant bg-surface shadow-sm"
              >
                <ImageWithFallback
                  src={fac.image}
                  alt={fac.imageAlt}
                  className="aspect-[16/9] w-full object-cover"
                />
                <div className="p-gutter-md">
                  <h3 className="font-headline text-title-md text-brand-navy">
                    {pickText(fac.title, lang)}
                  </h3>
                </div>
              </article>
            ))}

            <div className="grid grid-cols-2 gap-gutter-sm">
              {FACILITIES.slice(2).map((fac) => (
                <Link
                  key={fac.id}
                  to={ROUTES.facilities}
                  className="rounded-lg border border-outline-variant bg-surface p-gutter-md hover:border-primary transition-colors duration-state-change"
                >
                  <h3 className="font-headline text-title-md text-brand-navy">
                    {pickText(fac.shortMobileLabel, lang)}
                  </h3>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION G: WHY CHOOSE HEALING HANDS (Desktop reference) */}
      <section
        id="why-choose"
        className="hidden md:block bg-surface py-section-lg border-b border-outline-variant"
      >
        <div className="mx-auto max-w-7xl px-gutter-xl">
          <div className="max-w-2xl mb-gutter-xl">
            <span className="font-label text-label-sm uppercase tracking-wider text-secondary">
              {lang === "kn" ? "ನಮ್ಮ ಬದ್ಧತೆ" : "OUR COMMITMENT"}
            </span>
            <h2 className="font-headline text-headline-lg text-brand-navy mt-gutter-xs">
              {lang === "kn"
                ? "ರೋಗಿಗಳು ಹೀಲಿಂಗ್ ಹ್ಯಾಂಡ್ಸ್ ಅನ್ನು ಏಕೆ ಆಯ್ಕೆ ಮಾಡುತ್ತಾರೆ"
                : "Why Patients Choose Healing Hands"}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch">
            {WHY_CHOOSE_ITEMS.map((item, idx) => {
              const IconComp = WHY_ICONS[idx % WHY_ICONS.length];
              return (
                <div
                  key={item.id}
                  className="rounded-lg border border-outline-variant bg-surface-container-low p-gutter-lg flex flex-col gap-gutter-sm"
                >
                  <IconComp size={24} className="text-primary" aria-hidden="true" />
                  <h3 className="font-headline text-title-md text-on-surface">
                    {pickText(item.title, lang)}
                  </h3>
                  <p className="font-body text-body-md text-on-surface-variant">
                    {pickText(item.description, lang)}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION H: REGIONAL PATIENT ACCESSIBILITY */}
      <section className="bg-primary text-on-primary px-gutter-md py-gutter-xl md:px-0 md:py-section-lg">
        <div className="mx-auto max-w-7xl md:px-gutter-xl grid grid-cols-1 lg:grid-cols-12 items-center gap-gutter-xl">
          <div className="lg:col-span-7 flex flex-col gap-gutter-md">
            <span className="font-label text-label-sm uppercase tracking-wider text-primary-container">
              {lang === "kn"
                ? "ಪ್ರಾದೇಶಿಕ ರೋಗಿಗಳ ಬೆಂಬಲ"
                : "REGIONAL PATIENT SUPPORT"}
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-primary">
              {lang === "kn"
                ? "ನಗರದ ಗಡಿ ಮೀರಿ ತಲುಪುವ ಆರೋಗ್ಯ ಸೇವೆ"
                : "Healthcare That Reaches Beyond City Limits"}
            </h2>
            <p className="font-body text-body-md md:text-body-lg text-primary-container max-w-prose">
              {lang === "kn"
                ? "ವಿಜಯಪುರ ಮತ್ತು ಸುತ್ತಮುತ್ತಲಿನ ಜಿಲ್ಲೆಗಳ ರೋಗಿಗಳು ಶಸ್ತ್ರಚಿಕಿತ್ಸಾ ಸಮಾಲೋಚನೆ ಮತ್ತು ಮಲ್ಟಿಸ್ಪೆಷಾಲಿಟಿ ಆರೋಗ್ಯ ಸೇವೆಗಳಿಗಾಗಿ ಹೀಲಿಂಗ್ ಹ್ಯಾಂಡ್ಸ್ ಅನ್ನು ಸಂಪರ್ಕಿಸಬಹುದು."
                : "Patients from Vijayapura and surrounding districts can connect with Healing Hands for surgical consultations and multispeciality healthcare services."}
            </p>
            <div className="pt-gutter-sm">
              <Link
                to={ROUTES.patientInfo}
                className="inline-flex w-full md:w-auto items-center justify-center gap-gutter-sm rounded bg-secondary px-gutter-lg py-3 font-label text-label-lg text-on-secondary shadow-sm hover:bg-on-secondary-container transition-colors duration-state-change"
              >
                <span>
                  {lang === "kn"
                    ? "ಪ್ರಯಾಣ ಮತ್ತು ಭೇಟಿ ಮಾಹಿತಿ ನೋಡಿ"
                    : "View Travel & Visit Information"}
                </span>
                <ArrowRight size={18} aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="hidden lg:flex lg:col-span-5 flex-col gap-gutter-md">
            <div className="rounded-lg bg-on-primary-container p-gutter-lg border border-primary-container/20">
              <div className="flex items-center gap-gutter-sm mb-1">
                <Calendar
                  size={20}
                  className="text-primary-container"
                  aria-hidden="true"
                />
                <p className="font-headline text-title-md text-on-primary">
                  {lang === "kn"
                    ? "ಅಪಾಯಿಂಟ್‌ಮೆಂಟ್ ಸಮನ್ವಯ"
                    : "Appointment Coordination"}
                </p>
              </div>
              <p className="font-body text-body-sm text-primary-container">
                {lang === "kn"
                  ? "ವಿಜಯಪುರಕ್ಕೆ ಪ್ರಯಾಣಿಸುವ ಮೊದಲು ಸಮಾಲೋಚನೆಯ ಸಮಯವನ್ನು ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಿ."
                  : "Confirm consultation slots before travelling to Vijayapura."}
              </p>
            </div>
            <div className="rounded-lg bg-on-primary-container p-gutter-lg border border-primary-container/20">
              <div className="flex items-center gap-gutter-sm mb-1">
                <Clock
                  size={20}
                  className="text-primary-container"
                  aria-hidden="true"
                />
                <p className="font-headline text-title-md text-on-primary">
                  {lang === "kn"
                    ? "ತಜ್ಞ ವೈದ್ಯರ ಲಭ್ಯತೆ"
                    : "Specialist Availability"}
                </p>
              </div>
              <p className="font-body text-body-sm text-primary-container">
                {lang === "kn"
                  ? "ನಿಮ್ಮ ಭೇಟಿಗೆ ಮುಂಚಿತವಾಗಿ ವಾಟ್ಸಾಪ್‌ನಲ್ಲಿ ಭೇಟಿ ನೀಡುವ ವೈದ್ಯರ ವೇಳಾಪಟ್ಟಿಯನ್ನು ಪರಿಶೀಲಿಸಿ."
                  : "Check visiting doctor schedules on WhatsApp ahead of your visit."}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION I: PATIENT TESTIMONIALS (PLACEHOLDER, Desktop reference) */}
      <section className="hidden md:block bg-surface-container-low py-section-lg border-b border-outline-variant">
        <div className="mx-auto max-w-7xl px-gutter-xl">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md mb-gutter-xl">
            <div>
              <span className="font-label text-label-sm uppercase tracking-wider text-secondary">
                {lang === "kn" ? "ರೋಗಿಗಳ ಪ್ರತಿಕ್ರಿಯೆ" : "PATIENT FEEDBACK"}
              </span>
              <h2 className="font-headline text-headline-lg text-brand-navy mt-gutter-xs">
                {lang === "kn"
                  ? "ರೋಗಿಗಳ ಅನುಭವಗಳು ಮತ್ತು ವಿಮರ್ಶೆಗಳು"
                  : "Patient Experiences & Reviews"}
              </h2>
            </div>
            <span className="font-body text-body-sm text-on-surface-variant">
              {lang === "kn"
                ? "ರೋಗಿಗಳ ಅನುಮತಿಯೊಂದಿಗೆ ಪರಿಶೀಲಿಸಿದ ಗೂಗಲ್ ವಿಮರ್ಶೆಗಳನ್ನು ಇಲ್ಲಿ ಪ್ರಕಟಿಸಲಾಗುತ್ತದೆ."
                : "Verified Google Reviews will be published here with patient consent."}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg">
            {TESTIMONIAL_PLACEHOLDERS.map((review) => (
              <article
                key={review.id}
                className="rounded-lg border border-outline-variant bg-surface p-gutter-lg flex flex-col justify-between gap-gutter-md"
              >
                <div className="flex items-center gap-1 text-brand-green">
                  {[0, 1, 2, 3, 4].map((starIdx) => (
                    <Star
                      key={starIdx}
                      size={16}
                      fill="currentColor"
                      aria-hidden="true"
                    />
                  ))}
                </div>
                <p className="font-body text-body-md text-on-surface-variant italic">
                  {pickText(review.quote, lang)}
                </p>
                <span className="font-label text-label-md text-on-surface">
                  {pickText(review.label, lang)}
                </span>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION J: FAQS */}
      <section className="bg-surface px-gutter-md py-gutter-xl md:px-0 md:py-section-lg border-b border-outline-variant">
        <div className="mx-auto max-w-4xl md:px-gutter-xl">
          <div className="md:text-center mb-gutter-lg md:mb-gutter-xl">
            <span className="hidden md:block font-label text-label-sm uppercase tracking-wider text-secondary">
              {lang === "kn" ? "ರೋಗಿಗಳ ಮಾರ್ಗದರ್ಶನ" : "PATIENT GUIDANCE"}
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-brand-navy md:mt-gutter-xs">
              {lang === "kn"
                ? "ಪದೇ ಪದೇ ಕೇಳಲಾಗುವ ಪ್ರಶ್ನೆಗಳು"
                : "Frequently Asked Questions"}
            </h2>
          </div>

          <div className="hidden md:block">
            <AccordionGroup
              items={desktopFaqs}
              defaultOpenId="book-appointment"
            />
          </div>
          <div className="md:hidden">
            <AccordionGroup
              items={mobileFaqs}
              defaultOpenId="m-book-appointment"
              compact
            />
          </div>
        </div>
      </section>

      {/* SECTION K: LOCATION AND CONTACT + APPOINTMENT ENQUIRY FORM */}
      <section
        id="contact"
        className="bg-surface-container-low px-gutter-md py-gutter-xl md:px-0 md:py-section-lg"
      >
        <div className="mx-auto max-w-7xl md:px-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl">
          {/* Desktop Left Column: Location & Direct Channels */}
          <div className="hidden md:flex lg:col-span-5 flex-col gap-gutter-lg">
            <div>
              <span className="font-label text-label-sm uppercase tracking-wider text-secondary">
                {lang === "kn" ? "ಸಂಪರ್ಕ ಮತ್ತು ವಿಳಾಸ" : "CONTACT & LOCATION"}
              </span>
              <h2 className="font-headline text-headline-lg text-brand-navy mt-gutter-xs">
                {lang === "kn"
                  ? "ನಮ್ಮನ್ನು ಭೇಟಿ ಮಾಡಿ ಅಥವಾ ಸಂಪರ್ಕಿಸಿ"
                  : "Visit or Connect With Us"}
              </h2>
            </div>

            <div className="rounded-lg border border-outline-variant bg-surface p-gutter-lg flex flex-col gap-gutter-md shadow-sm">
              <div className="flex items-start gap-gutter-md">
                <MapPin
                  size={20}
                  className="text-primary shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div>
                  <h3 className="font-headline text-title-md text-on-surface">
                    {lang === "kn" ? "ಆಸ್ಪತ್ರೆಯ ವಿಳಾಸ" : "Hospital Address"}
                  </h3>
                  <p className="font-body text-body-md text-on-surface-variant text-pretty">
                    {HOSPITAL_CONFIG.name}, {HOSPITAL_CONFIG.fullAddress}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-gutter-md">
                <Phone
                  size={20}
                  className="text-primary shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div>
                  <h3 className="font-headline text-title-md text-on-surface">
                    {lang === "kn" ? "ಫೋನ್" : "Phone"}
                  </h3>
                  <p className="font-body text-body-md text-on-surface-variant tabular-nums">
                    <a
                      href={HOSPITAL_CONFIG.landlineTelHref}
                      className="hover:text-primary hover:underline"
                    >
                      {HOSPITAL_CONFIG.landlineDisplay}
                    </a>{" "}
                    <span className="text-body-sm">
                      ({HOSPITAL_CONFIG.whatsappDisplay})
                    </span>
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-gutter-md">
                <Clock
                  size={20}
                  className="text-primary shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div>
                  <h3 className="font-headline text-title-md text-on-surface">
                    {lang === "kn"
                      ? "ಒಪಿಡಿ ಮತ್ತು ಸಮಾಲೋಚನೆ ಸಮಯ"
                      : "OPD & Consultation Hours"}
                  </h3>
                  <p className="font-body text-body-md text-on-surface-variant">
                    {HOSPITAL_CONFIG.opdHoursDisplay}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-gutter-sm pt-gutter-xs">
                <a
                  href={buildWhatsAppUrl(
                    "Hello Healing Hands Hospital, I would like to enquire about a consultation. Please share the available appointment timings."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-gutter-sm rounded bg-secondary px-gutter-md py-2.5 font-label text-label-lg text-on-secondary hover:bg-on-secondary-container transition-colors duration-state-change"
                >
                  <MessageCircle size={18} aria-hidden="true" />
                  <span>{pickText(SHARED_COPY.ctaWhatsAppEnquiry, lang)}</span>
                </a>
                <a
                  href={HOSPITAL_CONFIG.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-gutter-sm rounded border border-primary bg-surface px-gutter-md py-2.5 font-label text-label-lg text-primary hover:bg-surface-container-low transition-colors duration-state-change"
                >
                  <Navigation size={18} aria-hidden="true" />
                  <span>{lang === "kn" ? "ಮಾರ್ಗಸೂಚಿ" : "Get Directions"}</span>
                </a>
              </div>
            </div>

            {/* Google Maps Integration Placeholder */}
            <a
              id="map"
              href={HOSPITAL_CONFIG.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-48 items-center justify-center rounded-lg border border-outline-variant bg-surface p-gutter-lg text-center hover:border-primary transition-colors duration-state-change"
            >
              <div className="flex flex-col items-center gap-1">
                <MapIcon size={28} className="text-primary" aria-hidden="true" />
                <span className="font-label text-label-md text-on-surface">
                  Google Maps Integration Placeholder
                </span>
                <span className="font-body text-body-sm text-on-surface-variant">
                  {HOSPITAL_CONFIG.addressLine1}, {HOSPITAL_CONFIG.city},{" "}
                  {HOSPITAL_CONFIG.state}
                </span>
              </div>
            </a>
          </div>

          {/* Right Column: Appointment Enquiry Form */}
          <div className="lg:col-span-7">
            <h2 className="md:hidden font-headline text-headline-lg-mobile text-brand-navy mb-gutter-md">
              {lang === "kn" ? "ಅಪಾಯಿಂಟ್‌ಮೆಂಟ್ ವಿಚಾರಣೆ" : "Appointment Enquiry"}
            </h2>
            <div className="hidden md:block">
              <AppointmentEnquiryForm variant="desktop" />
            </div>
            <div className="md:hidden">
              <AppointmentEnquiryForm variant="compact" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
