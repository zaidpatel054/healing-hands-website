import { ArrowRight, MessageCircle } from "lucide-react";
import { Link } from "react-router-dom";
import { SeoHead } from "../components/ui/SeoHead";
import { SpecialistNotice } from "../components/ui/SpecialistNotice";
import { ROUTES, buildWhatsAppUrl } from "../config/hospital";
import { isSpecialityPageEnabled } from "../config/features";
import { ROUTE_SEO } from "../config/seo";
import { useLanguage } from "../context/useLanguage";
import { SHARED_COPY, pickText } from "../data/i18n";
import { SPECIALITY_DIRECTORY } from "../data/specialities";

export function SpecialitiesPage() {
  const { lang } = useLanguage();

  return (
    <>
      <SeoHead
        title={ROUTE_SEO[ROUTES.specialities].title}
        description={ROUTE_SEO[ROUTES.specialities].description}
      />

      <section className="bg-surface-container-low px-gutter-md py-gutter-xl md:px-0 md:py-section-sm border-b border-outline-variant">
        <div className="mx-auto max-w-6xl md:px-gutter-xl flex flex-col gap-gutter-sm">
          <span className="font-label text-label-sm uppercase tracking-wider text-secondary">
            {lang === "kn"
              ? "ಮಲ್ಟಿಸ್ಪೆಷಾಲಿಟಿ ವಿಭಾಗಗಳು"
              : "MULTISPECIALITY DIRECTORY"}
          </span>
          <h1 className="font-headline text-display-lg-mobile md:text-headline-lg text-brand-navy">
            {lang === "kn"
              ? "ವೈದ್ಯಕೀಯ ಮತ್ತು ಶಸ್ತ್ರಚಿಕಿತ್ಸಾ ವಿಭಾಗಗಳು"
              : "Medical & Surgical Specialities"}
          </h1>
          <p className="font-body text-body-md md:text-body-lg text-on-surface-variant max-w-3xl">
            {lang === "kn"
              ? "ಡಾ. ಮೊಹಮ್ಮದ್ ಸಾಕಿಬ್ ಪಟೇಲ್ ಅವರ ಶಸ್ತ್ರಚಿಕಿತ್ಸಾ ಆರೈಕೆ ಮತ್ತು ಭೇಟಿ ನೀಡುವ ತಜ್ಞ ವೈದ್ಯರ ಸಮಾಲೋಚನೆ."
              : "Core surgical care led by Dr. Mohammed Saquib Patel, alongside visiting specialist consultations by appointment."}
          </p>
        </div>
      </section>

      <section className="bg-surface px-gutter-md py-gutter-xl md:px-0 md:py-section-lg">
        <div className="mx-auto max-w-6xl md:px-gutter-xl">
          <SpecialistNotice variant="low" compact className="mb-gutter-md md:mb-gutter-xl" />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-md md:gap-gutter-lg">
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
                  className={`group rounded-lg border ${
                    spec.isCore ? "border-primary/30" : "border-outline-variant"
                  } bg-surface p-gutter-md md:p-gutter-lg shadow-sm flex flex-col justify-between gap-2 md:gap-gutter-md hover:border-primary hover:bg-surface-container-low transition-colors duration-state-change`}
                >
                  <div className="flex flex-col gap-2">
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <span className="font-headline text-title-lg text-brand-navy group-hover:text-primary min-w-0">
                        {pickText(spec.title, lang)}
                      </span>
                      <span
                        className={`font-label text-label-sm shrink-0 ${
                          spec.isCore
                            ? "text-secondary"
                            : "text-on-surface-variant"
                        }`}
                      >
                        {spec.isCore
                          ? pickText(spec.badge, lang)
                          : lang === "kn"
                            ? "ಭೇಟಿ ನೀಡುವ ತಜ್ಞರು"
                            : "Visiting Specialist"}
                      </span>
                    </div>
                    <p className="font-body text-body-sm md:text-body-md text-on-surface-variant">
                      {pickText(spec.shortDesc, lang)}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1 font-label text-label-md text-primary">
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

          <div className="mt-gutter-lg md:mt-gutter-xl rounded-lg border border-outline-variant bg-surface-container-low p-gutter-md md:p-gutter-lg flex flex-col md:flex-row md:items-center md:justify-between gap-gutter-md">
            <div>
              <h2 className="font-headline text-title-lg text-brand-navy">
                {lang === "kn"
                  ? "ಅಪಾಯಿಂಟ್‌ಮೆಂಟ್ ಬಗ್ಗೆ ವಿಚಾರಿಸಿ"
                  : "Need help choosing a speciality?"}
              </h2>
              <p className="font-body text-body-sm md:text-body-md text-on-surface-variant mt-1">
                {lang === "kn"
                  ? "ತಜ್ಞರ ಲಭ್ಯತೆಯನ್ನು ದೃಢೀಕರಿಸಲು ಮತ್ತು ಅಪಾಯಿಂಟ್‌ಮೆಂಟ್ ನಿಗದಿಪಡಿಸಲು ನಮ್ಮ ತಂಡವನ್ನು ಸಂಪರ್ಕಿಸಿ."
                  : "Contact our team to confirm specialist availability and schedule an appointment."}
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-gutter-sm md:gap-gutter-md shrink-0">
              <Link
                to={ROUTES.contact}
                data-component-id="button-primary"
                data-component-type="button"
                data-component-variant="primary"
                className="inline-flex items-center justify-center rounded bg-primary px-gutter-lg py-3 font-label text-label-lg text-on-primary shadow-sm hover:bg-on-primary-container transition-colors duration-state-change"
              >
                {pickText(SHARED_COPY.ctaBookConsultation, lang)}
              </Link>
              <a
                href={buildWhatsAppUrl(
                  "Hello Healing Hands Hospital, I would like to enquire about an appointment."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-gutter-sm rounded bg-secondary px-gutter-lg py-3 font-label text-label-lg text-on-secondary shadow-sm hover:bg-on-secondary-container transition-colors duration-state-change"
              >
                <MessageCircle size={18} aria-hidden="true" />
                <span>{pickText(SHARED_COPY.ctaWhatsAppEnquiry, lang)}</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
