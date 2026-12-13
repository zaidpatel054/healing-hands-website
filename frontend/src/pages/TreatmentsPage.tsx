import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { ImageWithFallback } from "../components/ui/ImageWithFallback";
import { SeoHead } from "../components/ui/SeoHead";
import { useLanguage } from "../context/useLanguage";
import { SHARED_COPY, pickText } from "../data/i18n";
import { SURGICAL_CATEGORIES } from "../data/treatments";

export function TreatmentsPage() {
  const { lang } = useLanguage();

  return (
    <>
      <SeoHead
        title="Advanced Surgical Care — Healing Hands Multispeciality Hospital"
        description="Minimally invasive laparoscopic surgery and laser proctology led by Dr. Mohammed Saquib Patel at Healing Hands Multispeciality Hospital, Vijayapura."
      />

      <section className="bg-surface-container-low px-gutter-md py-gutter-xl md:px-0 md:py-section-sm border-b border-outline-variant">
        <div className="mx-auto max-w-6xl md:px-gutter-xl flex flex-col gap-gutter-sm">
          <span className="font-label text-label-sm uppercase tracking-wider text-secondary">
            {lang === "kn" ? "ಶಸ್ತ್ರಚಿಕಿತ್ಸಾ ಪರಿಣತಿ" : "SURGICAL TECHNIQUES"}
          </span>
          <h1 className="font-headline text-display-lg-mobile md:text-headline-lg text-brand-navy">
            {lang === "kn"
              ? "ಸುಧಾರಿತ ಶಸ್ತ್ರಚಿಕಿತ್ಸಾ ಆರೈಕೆ"
              : "Advanced Surgical Care"}
          </h1>
          <p className="font-body text-body-md md:text-body-lg text-on-surface-variant max-w-3xl">
            {lang === "kn"
              ? "ಡಾ. ಮೊಹಮ್ಮದ್ ಸಾಕಿಬ್ ಪಟೇಲ್ ಅವರ ನೇತೃತ್ವದಲ್ಲಿ ಲ್ಯಾಪರೊಸ್ಕೋಪಿಕ್ ಮತ್ತು ಲೇಸರ್ ಚಿಕಿತ್ಸೆಗಳು."
              : "Minimally invasive laparoscopic surgery and laser proctology led by Dr. Mohammed Saquib Patel."}
          </p>
        </div>
      </section>

      <section className="bg-surface px-gutter-md py-gutter-xl md:px-0 md:py-section-lg">
        <div className="mx-auto max-w-6xl md:px-gutter-xl grid grid-cols-1 lg:grid-cols-2 gap-gutter-md lg:gap-gutter-xl">
          {SURGICAL_CATEGORIES.map((cat) => (
            <article
              key={cat.id}
              data-component-id="card-action"
              data-component-type="card"
              data-component-variant="action"
              className={`overflow-hidden rounded-lg border ${cat.accentBorderClass} bg-surface shadow-md flex flex-col justify-between`}
            >
              <div>
                <ImageWithFallback
                  src={cat.image}
                  alt={pickText(cat.imageAlt, lang)}
                  priority
                  className="aspect-[16/9] w-full object-cover"
                />
                <div className="p-gutter-md md:p-gutter-lg flex flex-col gap-2">
                  <span
                    data-component-id="badge-status"
                    data-component-type="badge"
                    data-component-variant="status"
                    role="status"
                    className="w-fit rounded-full bg-secondary-container px-2.5 py-0.5 font-label text-label-sm text-on-secondary-container"
                  >
                    {pickText(cat.hubBadge, lang)}
                  </span>
                  <h2 className="font-headline text-title-lg md:text-headline-sm text-brand-navy">
                    {pickText(cat.title, lang)}
                  </h2>
                  <p className="font-body text-body-sm md:text-body-md text-on-surface-variant">
                    {pickText(cat.hubDesc, lang)}
                  </p>
                </div>
              </div>
              <div className="px-gutter-md pb-gutter-md md:px-gutter-lg md:pb-gutter-lg">
                <Link
                  to={cat.route}
                  className="inline-flex items-center gap-1 font-label text-label-md text-primary hover:underline mt-1"
                >
                  <span>{pickText(SHARED_COPY.ctaViewDetails, lang)}</span>
                  <ArrowRight size={16} aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
