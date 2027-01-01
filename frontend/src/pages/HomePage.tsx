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
  type LucideIcon,
} from "lucide-react";
import { Link } from "react-router-dom";
import { AppointmentEnquiryForm } from "../components/forms/AppointmentEnquiryForm";
import { AccordionGroup } from "../components/ui/Accordion";
import { DoctorPortraitPlaceholder } from "../components/ui/DoctorPortraitPlaceholder";
import { ImageWithFallback } from "../components/ui/ImageWithFallback";
import { SnapCarousel } from "../components/ui/SnapCarousel";
import { ConsentMap } from "../components/ui/ConsentMap";
import { SeoHead } from "../components/ui/SeoHead";
import { SpecialistNotice } from "../components/ui/SpecialistNotice";
import { SpecialityIcon } from "../components/ui/SpecialityIcon";
import { isSpecialityPageEnabled } from "../config/features";
import {
  HOSPITAL_CONFIG,
  ROUTES,
  STITCH_IMAGES,
  buildWhatsAppUrl,
} from "../config/hospital";
import { ROUTE_SEO } from "../config/seo";
import { useLanguage } from "../context/useLanguage";
import { FACILITIES } from "../data/facilities";
import { HOME_FAQS, WHY_CHOOSE_ITEMS } from "../data/faqs";
import {
  GOOGLE_REVIEWS,
  HAS_GOOGLE_REVIEWS,
  SHOW_GOOGLE_REVIEWS,
  type GoogleReview,
} from "../data/googleReviews";
import { SHARED_COPY, pickText, type BilingualText } from "../data/i18n";
import { SPECIALITY_DIRECTORY } from "../data/specialities";
import { SURGICAL_CATEGORIES } from "../data/treatments";

const WHY_ICONS = [
  ShieldCheck,
  Hospital,
  Microscope,
  Users,
  Heart,
  CalendarCheck,
];

interface TrustCardItem {
  id: string;
  Icon: LucideIcon;
  tone: "primary" | "secondary";
  title: BilingualText;
  description: BilingualText;
}

const TRUST_CARDS: TrustCardItem[] = [
  {
    id: "surgeon",
    Icon: UserCheck,
    tone: "primary",
    title: {
      en: "Led by Dr. Mohammed Saquib Patel",
      kn: "ಡಾ. ಮೊಹಮ್ಮದ್ ಸಾಕಿಬ್ ಪಟೇಲ್ ನೇತೃತ್ವ",
    },
    description: {
      en: HOSPITAL_CONFIG.leadSurgeon.credentials,
      kn: HOSPITAL_CONFIG.leadSurgeon.credentials,
    },
  },
  {
    id: "surgical-expertise",
    Icon: Activity,
    tone: "secondary",
    title: {
      en: "Advanced Surgical Expertise",
      kn: "ಸುಧಾರಿತ ಶಸ್ತ್ರಚಿಕಿತ್ಸಾ ಪರಿಣತಿ",
    },
    description: {
      en: "Laparoscopic & laser procedures",
      kn: "ಲ್ಯಾಪರೊಸ್ಕೋಪಿಕ್ ಮತ್ತು ಲೇಸರ್ ಚಿಕಿತ್ಸೆಗಳು",
    },
  },
  {
    id: "consultations",
    Icon: Stethoscope,
    tone: "primary",
    title: {
      en: "Multispeciality Consultations",
      kn: "ಮಲ್ಟಿಸ್ಪೆಷಾಲಿಟಿ ಸಮಾಲೋಚನೆಗಳು",
    },
    description: {
      en: "Coordinated visiting specialists",
      kn: "ಭೇಟಿ ನೀಡುವ ತಜ್ಞ ವೈದ್ಯರ ಸೇವೆ",
    },
  },
  {
    id: "patient-care",
    Icon: HeartHandshake,
    tone: "secondary",
    title: {
      en: "Patient-Centred Care",
      kn: "ರೋಗಿ-ಕೇಂದ್ರಿತ ಆರೈಕೆ",
    },
    description: {
      en: "Compassionate & clear guidance",
      kn: "ಸಹಾನುಭೂತಿ ಮತ್ತು ಸ್ಪಷ್ಟ ಮಾರ್ಗದರ್ಶನ",
    },
  },
];

function TrustCard({ item, lang }: { item: TrustCardItem; lang: "en" | "kn" }) {
  const { Icon } = item;
  return (
    <article className="flex h-full flex-row items-center gap-gutter-md rounded-lg border border-outline-variant bg-surface p-gutter-md shadow-sm md:flex-col md:items-start md:gap-gutter-sm md:p-gutter-lg">
      <div
        className={`flex h-10 w-10 md:h-11 md:w-11 shrink-0 items-center justify-center rounded-md ${
          item.tone === "primary"
            ? "bg-primary-container text-primary"
            : "bg-secondary-container text-secondary"
        }`}
      >
        <Icon size={22} aria-hidden="true" />
      </div>
      <div>
        <p className="font-headline text-title-md text-on-surface text-balance">
          {pickText(item.title, lang)}
        </p>
        <p className="font-body text-body-sm text-on-surface-variant md:mt-1">
          {pickText(item.description, lang)}
        </p>
      </div>
    </article>
  );
}

function ReviewStars({ rating, lang }: { rating: number; lang: "en" | "kn" }) {
  const filled = Math.max(0, Math.min(5, Math.round(rating)));
  return (
    <span
      role="img"
      aria-label={
        lang === "kn" ? `5 ರಲ್ಲಿ ${rating} ರೇಟಿಂಗ್` : `Rated ${rating} out of 5`
      }
      className="inline-flex shrink-0 items-center gap-0.5"
    >
      {[0, 1, 2, 3, 4].map((index) => (
        <Star
          key={index}
          size={14}
          aria-hidden="true"
          className={index < filled ? "text-brand-green" : "text-outline-variant"}
          fill={index < filled ? "currentColor" : "none"}
        />
      ))}
    </span>
  );
}

/**
 * Copies of the review list inside the marquee track.
 *
 * The track is two identical halves so translating it by -50% loops without a
 * seam, and one half has to stay at least as wide as the window it scrolls
 * through. Five cards plus gaps do that at every width, because the desktop card
 * is at least 21vw wide: a half is therefore 1.05x the viewport, or 1920px with
 * the 23rem floor, which covers everything below 1752px. The same rule keeps the
 * loop point off screen, so the same review is never visible twice at once.
 * The second half is inert and hidden from assistive technology: a screen
 * reader hears five reviews.
 */
const REVIEW_COPIES = [0, 1] as const;

/**
 * A single Google review, rendered verbatim. Text is visually clamped so the
 * cards stay even, but the full review always remains in the DOM and is never
 * edited: Google's display terms forbid altering review content.
 */
function ReviewCard({ review, lang }: { review: GoogleReview; lang: "en" | "kn" }) {
  const initial = review.author.trim().charAt(0).toUpperCase() || "G";

  return (
    <article className="flex h-full flex-col gap-gutter-sm rounded-lg border border-outline-variant bg-surface p-gutter-lg shadow-sm">
      <div className="flex items-start justify-between gap-gutter-sm">
        <div className="flex min-w-0 items-center gap-gutter-sm">
          <span
            aria-hidden="true"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary-container font-label text-label-lg text-primary"
          >
            {initial}
          </span>
          <span className="min-w-0">
            <span className="block truncate font-label text-label-md text-on-surface">
              {review.author}
            </span>
            <span className="block font-body text-body-sm text-on-surface-variant">
              {review.relativeTime}
            </span>
          </span>
        </div>
        <ReviewStars rating={review.rating} lang={lang} />
      </div>

      <p className="line-clamp-6 whitespace-pre-line font-body text-body-md text-on-surface-variant">
        {review.text}
      </p>

      {review.translated && (
        <span className="font-label text-label-sm text-on-surface-variant">
          {lang === "kn" ? "ಗೂಗಲ್‌ನಿಂದ ಅನುವಾದಿಸಲಾಗಿದೆ" : "Translated by Google"}
        </span>
      )}

      <a
        href={HOSPITAL_CONFIG.googleReviewsUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-auto inline-flex items-center gap-gutter-xs font-label text-label-lg text-primary hover:underline"
      >
        {lang === "kn" ? "ಗೂಗಲ್‌ನಲ್ಲಿ ಓದಿ" : "Read on Google"}
        <ArrowRight size={14} aria-hidden="true" />
      </a>
    </article>
  );
}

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
        title={ROUTE_SEO[ROUTES.home].title}
        description={ROUTE_SEO[ROUTES.home].description}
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
                alt={pickText(SHARED_COPY.hospitalExteriorAlt, lang)}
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
          {/* Tablet and desktop keep the existing grid */}
          <div className="hidden sm:grid sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md lg:gap-gutter-lg items-stretch">
            {TRUST_CARDS.map((item) => (
              <TrustCard key={item.id} item={item} lang={lang} />
            ))}
          </div>

          {/* Mobile: continuously scrolling commitment cards (pauses on hover) */}
          <div
            role="region"
            aria-label={
              lang === "kn" ? "ನಮ್ಮ ಬದ್ಧತೆ" : "Our commitment"
            }
            className="sm:hidden"
          >
            <div className="-mx-gutter-md snap-x snap-mandatory overflow-x-auto overscroll-x-contain scroll-px-gutter-md px-gutter-md py-1 no-scrollbar motion-safe:overflow-hidden">
              <div className="flex w-max motion-safe:animate-marquee hover:[animation-play-state:paused]">
                <ul className="flex items-stretch">
                  {TRUST_CARDS.map((item) => (
                    <li
                      key={item.id}
                      className="mr-gutter-md w-[82vw] max-w-[20rem] shrink-0 snap-start"
                    >
                      <TrustCard item={item} lang={lang} />
                    </li>
                  ))}
                </ul>
                <ul aria-hidden="true" className="flex items-stretch motion-reduce:hidden">
                  {TRUST_CARDS.map((item) => (
                    <li
                      key={`clone-${item.id}`}
                      className="mr-gutter-md w-[82vw] max-w-[20rem] shrink-0"
                    >
                      <TrustCard item={item} lang={lang} />
                    </li>
                  ))}
                </ul>
              </div>
            </div>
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
                    alt={pickText(cat.imageAlt, lang)}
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
                    <span className="sr-only">
                      {lang === "kn"
                        ? ` — ${pickText(cat.title, lang)}`
                        : ` about ${pickText(cat.title, lang)}`}
                    </span>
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
                ? "ಪ್ರಮುಖ ಶಸ್ತ್ರಚಿಕಿತ್ಸೆ ಮತ್ತು ಭೇಟಿ ತಜ್ಞರ ಆರೈಕೆ"
                : "CORE SURGICAL & VISITING SPECIALIST CARE"}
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
            {SPECIALITY_DIRECTORY.map((spec) => {
              const detailRoute =
                spec.route && isSpecialityPageEnabled(spec.slug)
                  ? spec.route
                  : null;
              const targetRoute = detailRoute ?? ROUTES.contact;

              return (
                <Link
                  key={spec.slug}
                  to={targetRoute}
                  data-component-id="card-interactive"
                  data-component-type="card"
                  data-component-variant="interactive"
                  className="group flex h-full flex-col justify-between gap-gutter-md rounded-lg border border-outline-variant bg-surface p-gutter-lg transition-colors duration-state-change hover:border-primary hover:bg-surface-container-low"
                >
                  <div className="flex flex-col gap-gutter-sm">
                    <div className="flex items-center justify-between gap-2">
                      <div
                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-md ${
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
                        {spec.isCore
                          ? pickText(spec.badge, lang)
                          : lang === "kn"
                            ? "ಭೇಟಿ ನೀಡುವ ತಜ್ಞರು"
                            : "Visiting Specialist"}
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
                    {detailRoute
                      ? pickText(SHARED_COPY.ctaExploreSpeciality, lang)
                      : pickText(SHARED_COPY.ctaBookConsultation, lang)}
                    <ArrowRight
                      size={16}
                      className="transition-transform duration-state-change group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </span>
                </Link>
              );
            })}
          </div>

          {/* Mobile: swipeable department cards */}
          <SnapCarousel
            label={lang === "kn" ? "ಆಸ್ಪತ್ರೆ ವಿಭಾಗಗಳು" : "Hospital departments"}
          >
            {SPECIALITY_DIRECTORY.map((spec) => {
              const detailRoute =
                spec.route && isSpecialityPageEnabled(spec.slug)
                  ? spec.route
                  : null;
              const targetRoute = detailRoute ?? ROUTES.contact;

              return (
                <li
                  key={spec.slug}
                  className="w-[82vw] max-w-[20rem] shrink-0 snap-start"
                >
                  <Link
                    to={targetRoute}
                    className="flex h-full flex-col overflow-hidden rounded-lg border border-outline-variant bg-surface shadow-sm transition-colors duration-state-change hover:border-primary hover:bg-surface-container-low"
                  >
                    <ImageWithFallback
                      src={spec.image}
                      alt={pickText(spec.imageAlt, lang)}
                      className="aspect-[16/9] w-full object-cover"
                    />
                    <div className="flex flex-col gap-1 p-gutter-md">
                      <h3 className="font-headline text-title-md text-on-surface">
                        {pickText(spec.title, lang)}
                      </h3>
                      <p className="line-clamp-2 font-body text-body-sm text-on-surface-variant">
                        {pickText(spec.mobileHomeDesc, lang)}
                      </p>
                    </div>
                  </Link>
                </li>
              );
            })}
          </SnapCarousel>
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
                  alt={pickText(fac.imageAlt, lang)}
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

          {/* Mobile: swipeable facility cards */}
          <SnapCarousel
            label={lang === "kn" ? "ಆಸ್ಪತ್ರೆ ಸೌಲಭ್ಯಗಳು" : "Hospital facilities"}
          >
            {FACILITIES.map((fac) => (
              <li
                key={fac.id}
                className="w-[82vw] max-w-[20rem] shrink-0 snap-start"
              >
                <Link
                  to={ROUTES.facilities}
                  className="flex h-full flex-col overflow-hidden rounded-lg border border-outline-variant bg-surface shadow-sm transition-colors duration-state-change hover:border-primary hover:bg-surface-container-low"
                >
                  <ImageWithFallback
                    src={fac.image}
                    alt={pickText(fac.imageAlt, lang)}
                    className="aspect-[16/9] w-full object-cover"
                  />
                  <div className="p-gutter-md">
                    <h3 className="font-headline text-title-md text-brand-navy">
                      {pickText(fac.title, lang)}
                    </h3>
                  </div>
                </Link>
              </li>
            ))}
          </SnapCarousel>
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

      {/* SECTION I: PATIENT REVIEWS FROM GOOGLE */}
      {SHOW_GOOGLE_REVIEWS && (
        <section className="bg-surface-container-low border-b border-outline-variant py-gutter-xl md:py-section-lg">
          <div className="mx-auto max-w-7xl px-gutter-md md:px-gutter-xl">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md">
              <div className="max-w-2xl">
                <span className="font-label text-label-sm uppercase tracking-wider text-secondary">
                  {lang === "kn" ? "ರೋಗಿಗಳ ಪ್ರತಿಕ್ರಿಯೆ" : "PATIENT FEEDBACK"}
                </span>
                <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-brand-navy mt-1 md:mt-gutter-xs">
                  {lang === "kn"
                    ? "ರೋಗಿಗಳ ಅನುಭವಗಳು ಮತ್ತು ವಿಮರ್ಶೆಗಳು"
                    : "Patient Experiences & Reviews"}
                </h2>
              </div>

              <div className="flex shrink-0 flex-col items-start gap-gutter-sm md:items-end">
                {GOOGLE_REVIEWS.rating !== null && (
                  <span className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-on-surface">
                    <Star
                      size={16}
                      className="text-brand-green"
                      fill="currentColor"
                      aria-hidden="true"
                    />
                    {GOOGLE_REVIEWS.rating.toFixed(1)}
                    {GOOGLE_REVIEWS.userRatingCount !== null && (
                      <span className="font-body text-body-sm text-on-surface-variant">
                        ·{" "}
                        {lang === "kn"
                          ? `${GOOGLE_REVIEWS.userRatingCount} ಗೂಗಲ್ ವಿಮರ್ಶೆಗಳು`
                          : `${GOOGLE_REVIEWS.userRatingCount} Google reviews`}
                      </span>
                    )}
                  </span>
                )}

                <a
                  href={HOSPITAL_CONFIG.googleReviewsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center justify-center gap-gutter-xs rounded border border-primary bg-surface px-gutter-sm py-2 font-label text-label-lg text-primary transition-colors duration-state-change hover:bg-surface-container-high"
                >
                  {lang === "kn"
                    ? "ಗೂಗಲ್‌ನಲ್ಲಿ ಎಲ್ಲಾ ವಿಮರ್ಶೆಗಳನ್ನು ಓದಿ"
                    : "Read all reviews on Google"}
                  <ArrowRight size={16} aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          {HAS_GOOGLE_REVIEWS && (
            /*
             * One auto-scrolling row at every width, edge to edge.
             *
             * The left inset matches the content column above (max-w-7xl plus
             * its gutter), while the right edge clips at the viewport, so the
             * row reads as continuing rather than stopping short on wide
             * screens. The scroller has no right padding for that reason.
             */
            <div
              role="region"
              aria-label={
                lang === "kn" ? "ರೋಗಿಗಳ ವಿಮರ್ಶೆಗಳು" : "Patient reviews"
              }
              className="mt-gutter-lg md:mt-gutter-xl"
            >
              <div className="reviews-marquee snap-x snap-mandatory overflow-x-auto overscroll-x-contain py-1 no-scrollbar motion-safe:overflow-x-clip">
                <div className="flex w-max motion-safe:animate-marquee-slow hover:[animation-play-state:paused]">
                  {REVIEW_COPIES.map((copy) => (
                    <ul
                      key={copy}
                      aria-hidden={copy > 0 ? true : undefined}
                      inert={copy > 0 ? true : undefined}
                      className={
                        copy > 0
                          ? "flex items-stretch motion-reduce:hidden"
                          : "flex items-stretch"
                      }
                    >
                      {GOOGLE_REVIEWS.reviews.map((review) => (
                        <li
                          key={`${copy}-${review.author}-${
                            review.publishTime ?? review.relativeTime
                          }`}
                          className="mr-gutter-md w-[82vw] max-w-[20rem] shrink-0 snap-start md:w-[max(23rem,21vw)] md:max-w-none"
                        >
                          <ReviewCard review={review} lang={lang} />
                        </li>
                      ))}
                    </ul>
                  ))}
                </div>
              </div>
            </div>
          )}

          <div className="mx-auto max-w-7xl px-gutter-md md:px-gutter-xl">
            <p className="mt-gutter-md font-body text-body-sm text-on-surface-variant">
              {lang === "kn"
                ? "ಗೂಗಲ್‌ನಿಂದ ವಿಮರ್ಶೆಗಳು. ಪ್ರತಿಯೊಬ್ಬರ ಅನುಭವ ಬೇರೆಯಾಗಿರುತ್ತದೆ; ವಿಮರ್ಶೆಗಳನ್ನು ಗೂಗಲ್ ಬಳಕೆದಾರರು ಬರೆದಿದ್ದಾರೆ, ಅವು ವೈದ್ಯಕೀಯ ಸಲಹೆಯಲ್ಲ ಮತ್ತು ಚಿಕಿತ್ಸೆಯ ಫಲಿತಾಂಶದ ಖಾತರಿ ಇಲ್ಲ."
                : "Reviews from Google. Individual experiences vary; reviews are written by Google users, are not medical advice, and no treatment outcome is guaranteed."}
            </p>
          </div>
        </section>
      )}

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
            <AccordionGroup items={desktopFaqs} />
          </div>
          <div className="md:hidden">
            <AccordionGroup items={mobileFaqs} compact />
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
                    {lang === "kn"
                      ? "[ಓಪಿಡಿ ಸಮಯದ ಮಾಹಿತಿ ಇಲ್ಲಿ ಸೇರಿಸಿ — ತುರ್ತು ಆರೈಕೆ ಲಭ್ಯವಿದೆ]"
                      : HOSPITAL_CONFIG.opdHoursDisplay}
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

            <ConsentMap
              id="map"
              title={pickText(SHARED_COPY.locationMapTitle, lang)}
              className="h-48 w-full rounded-lg border border-outline-variant"
            />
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
