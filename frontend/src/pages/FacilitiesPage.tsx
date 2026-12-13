import { ImageWithFallback } from "../components/ui/ImageWithFallback";
import { SeoHead } from "../components/ui/SeoHead";
import { useLanguage } from "../context/useLanguage";
import { FACILITIES } from "../data/facilities";
import { pickText } from "../data/i18n";

export function FacilitiesPage() {
  const { lang } = useLanguage();

  // Stitch Facilities screen puts Modular OT first, ICU second, Emergency Ward third, Labour Ward fourth
  const orderedIds = [
    "modular-ot",
    "icu",
    "emergency-ward",
    "labour-ward",
    "special-rooms",
    "diagnostics",
  ];
  const orderedFacilities = orderedIds
    .map((id) => FACILITIES.find((f) => f.id === id))
    .filter((f): f is NonNullable<typeof f> => Boolean(f));

  return (
    <>
      <SeoHead
        title="Hospital Facilities — Healing Hands Multispeciality Hospital"
        description="Modular Operation Theatre, Intensive Care Unit, Emergency Ward, Labour Ward, Special Rooms, and Diagnostic Services at Healing Hands Hospital, Vijayapura."
      />

      <section className="bg-surface-container-low px-gutter-md py-gutter-xl md:px-0 md:py-section-sm border-b border-outline-variant">
        <div className="mx-auto max-w-6xl md:px-gutter-xl flex flex-col gap-gutter-sm">
          <span className="font-label text-label-sm uppercase tracking-wider text-secondary">
            {lang === "kn" ? "ಆಸ್ಪತ್ರೆ ಮೂಲಸೌಕರ್ಯ" : "HOSPITAL INFRASTRUCTURE"}
          </span>
          <h1 className="font-headline text-display-lg-mobile md:text-headline-lg text-brand-navy">
            {lang === "kn" ? "ಆಸ್ಪತ್ರೆ ಸೌಲಭ್ಯಗಳು" : "Facilities"}
          </h1>
          <p className="font-body text-body-md md:text-body-lg text-on-surface-variant max-w-3xl">
            {lang === "kn"
              ? "ವಿಜಯಪುರದಲ್ಲಿ ಸುರಕ್ಷಿತ ಆರೈಕೆಗಾಗಿ ಶಸ್ತ್ರಚಿಕಿತ್ಸಾ ಕೊಠಡಿಗಳು, ಐಸಿಯು, ರೋಗನಿರ್ಣಯ ಮತ್ತು ವಾರ್ಡ್‌ಗಳು."
              : "ICU, Modular Operation Theatre, Labour Ward, Emergency Ward, Special Rooms, and Diagnostic Services in Vijayapura."}
          </p>
        </div>
      </section>

      <section className="bg-surface px-gutter-md py-gutter-xl md:px-0 md:py-section-lg">
        <div className="mx-auto max-w-6xl md:px-gutter-xl grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-md md:gap-gutter-lg">
          {orderedFacilities.map((fac) => (
            <article
              key={fac.id}
              className="rounded-lg border border-outline-variant bg-surface overflow-hidden shadow-sm flex flex-col"
            >
              <ImageWithFallback
                src={fac.image}
                alt={pickText(fac.imageAlt, lang)}
                className="aspect-[16/9] w-full object-cover"
              />
              <div className="p-gutter-md md:p-gutter-lg">
                <h2 className="font-headline text-title-lg text-brand-navy">
                  {fac.id === "icu" && lang === "en"
                    ? "ICU"
                    : pickText(fac.title, lang)}
                </h2>
                <p className="font-body text-body-sm md:text-body-md text-on-surface-variant mt-1">
                  {pickText(fac.pageDesc, lang)}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
