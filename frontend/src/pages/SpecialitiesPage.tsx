import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { SeoHead } from "../components/ui/SeoHead";
import { SpecialistNotice } from "../components/ui/SpecialistNotice";
import { useLanguage } from "../context/useLanguage";
import { SHARED_COPY, pickText } from "../data/i18n";
import { PUBLISHED_SPECIALITIES } from "../data/specialities";

export function SpecialitiesPage() {
  const { lang } = useLanguage();
  const publishedTitles = PUBLISHED_SPECIALITIES.map((spec) => spec.title.en);
  const publishedTitleList =
    publishedTitles.length > 1
      ? `${publishedTitles.slice(0, -1).join(", ")} and ${publishedTitles[publishedTitles.length - 1]}`
      : (publishedTitles[0] ?? "our specialities");

  return (
    <>
      <SeoHead
        title="Our Specialities — Healing Hands Multispeciality Hospital"
        description={`Surgical and visiting consultant care at Healing Hands Multispeciality Hospital, Vijayapura: ${publishedTitleList}.`}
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
            {PUBLISHED_SPECIALITIES.map((spec) => (
              <Link
                key={spec.slug}
                to={spec.route}
                className={`group rounded-lg border ${
                  spec.isCore ? "border-primary/30" : "border-outline-variant"
                } bg-surface p-gutter-md md:p-gutter-lg shadow-sm flex flex-col justify-between gap-2 md:gap-gutter-md hover:border-primary hover:bg-surface-container-low transition-colors duration-state-change`}
              >
                <div className="flex flex-col gap-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-headline text-title-lg text-brand-navy group-hover:text-primary">
                      {pickText(spec.title, lang)}
                    </span>
                    <span
                      className={`font-label text-label-sm ${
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
        </div>
      </section>
    </>
  );
}
