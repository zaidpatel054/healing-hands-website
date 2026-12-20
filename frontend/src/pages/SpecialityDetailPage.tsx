import { CheckCircle2, MessageCircle, Phone } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { ImageWithFallback } from "../components/ui/ImageWithFallback";
import { SeoHead } from "../components/ui/SeoHead";
import { SpecialistNotice } from "../components/ui/SpecialistNotice";
import {
  HOSPITAL_CONFIG,
  ROUTES,
  buildWhatsAppUrl,
} from "../config/hospital";
import { ROUTE_SEO } from "../config/seo";
import { useLanguage } from "../context/useLanguage";
import { SHARED_COPY, pickText } from "../data/i18n";
import { getPublishedSpecialityBySlug } from "../data/specialities";
import { NotFoundPage } from "./NotFoundPage";

export function SpecialityDetailPage() {
  const { slug = "" } = useParams();
  const { lang } = useLanguage();
  const speciality = getPublishedSpecialityBySlug(slug);

  if (!speciality) {
    return <NotFoundPage />;
  }

  const seo = ROUTE_SEO[speciality.route] ?? {
    title: `${speciality.title.en} — Healing Hands Multispeciality Hospital`,
    description: speciality.detailDesc.en,
  };

  return (
    <>
      <SeoHead title={seo.title} description={seo.description} />

      <section className="bg-surface-container-low px-gutter-md py-gutter-xl md:px-0 md:py-section-sm border-b border-outline-variant">
        <div className="mx-auto max-w-4xl md:px-gutter-xl flex flex-col gap-gutter-md">
          <nav
            aria-label={pickText(SHARED_COPY.a11yBreadcrumb, lang)}
            className="hidden md:flex flex-wrap items-center gap-1.5 font-label text-label-sm text-on-surface-variant"
          >
            <Link to={ROUTES.home} className="hover:text-primary">
              {pickText(SHARED_COPY.navHome, lang)}
            </Link>
            <span aria-hidden="true">&gt;</span>
            <Link to={ROUTES.specialities} className="hover:text-primary">
              {pickText(SHARED_COPY.navSpecialities, lang)}
            </Link>
            <span aria-hidden="true">&gt;</span>
            <span className="text-on-surface">
              {pickText(speciality.title, lang)}
            </span>
          </nav>

          <span className="font-label text-label-sm uppercase tracking-wider text-secondary">
            {pickText(speciality.eyebrow, lang)}
          </span>
          <h1 className="font-headline text-display-lg-mobile md:text-headline-lg text-brand-navy">
            {pickText(speciality.title, lang)}
          </h1>
          <p className="font-body text-body-md md:text-body-lg text-on-surface-variant">
            {pickText(speciality.detailDesc, lang)}
          </p>
          <ImageWithFallback
            src={speciality.image}
            alt={pickText(speciality.imageAlt, lang)}
            priority
            className="aspect-[16/9] w-full rounded-lg border border-outline-variant object-cover"
          />
        </div>
      </section>

      <section className="bg-surface px-gutter-md py-gutter-xl md:px-0 md:py-section-lg">
        <div className="mx-auto max-w-4xl md:px-gutter-xl flex flex-col gap-gutter-md md:gap-gutter-lg">
          <SpecialistNotice variant="low" compact />

          <div className="rounded-lg border border-outline-variant bg-surface p-gutter-md md:p-gutter-lg">
            <h2 className="font-headline text-title-lg text-brand-navy mb-2 md:mb-3">
              {pickText(speciality.conditionsHeading, lang)}
            </h2>
            <ul className="flex flex-col gap-2 font-body text-body-sm md:text-body-md text-on-surface-variant">
              {speciality.conditions.map((cond) => (
                <li key={cond.en} className="flex items-start gap-2">
                  <CheckCircle2
                    size={18}
                    className="text-secondary shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>{pickText(cond, lang)}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-wrap items-center gap-gutter-md">
            <Link
              to={ROUTES.contact}
              data-component-id="button-primary"
              data-component-type="button"
              data-component-variant="primary"
              className="inline-flex w-full md:w-auto items-center justify-center rounded bg-primary px-gutter-lg py-3 font-label text-label-lg text-on-primary shadow-sm hover:bg-on-primary-container transition-colors duration-state-change"
            >
              {pickText(SHARED_COPY.ctaBookConsultation, lang)}
            </Link>

            <a
              href={buildWhatsAppUrl(speciality.whatsappText)}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:inline-flex items-center justify-center gap-gutter-sm rounded bg-secondary px-gutter-lg py-3 font-label text-label-lg text-on-secondary shadow-sm hover:bg-on-secondary-container transition-colors duration-state-change"
            >
              <MessageCircle size={18} aria-hidden="true" />
              <span>{pickText(SHARED_COPY.ctaWhatsAppEnquiry, lang)}</span>
            </a>

            <a
              href={HOSPITAL_CONFIG.landlineTelHref}
              className="hidden md:inline-flex items-center justify-center gap-gutter-sm rounded border border-primary bg-surface px-gutter-lg py-3 font-label text-label-lg text-primary hover:bg-surface-container-low transition-colors duration-state-change"
            >
              <Phone size={18} aria-hidden="true" />
              <span>{HOSPITAL_CONFIG.landlineDisplay}</span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
