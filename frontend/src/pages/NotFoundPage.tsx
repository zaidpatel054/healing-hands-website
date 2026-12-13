import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import { SeoHead } from "../components/ui/SeoHead";
import { ROUTES } from "../config/hospital";
import { useLanguage } from "../context/useLanguage";

export function NotFoundPage() {
  const { lang } = useLanguage();

  return (
    <>
      <SeoHead
        title="Page Not Found — Healing Hands Multispeciality Hospital"
        description="The requested page could not be found on Healing Hands Multispeciality Hospital website."
        noindex
      />
      <section className="bg-surface px-gutter-md py-section-lg">
        <div className="mx-auto max-w-2xl text-center flex flex-col items-center gap-gutter-md">
          <span className="inline-flex items-center rounded-full bg-primary-container px-3 py-1 font-label text-label-sm text-on-primary-container">
            404
          </span>
          <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-brand-navy">
            {lang === "kn" ? "ಪುಟ ಕಂಡುಬಂದಿಲ್ಲ" : "Page Not Found"}
          </h1>
          <p className="font-body text-body-md text-on-surface-variant">
            {lang === "kn"
              ? "ನೀವು ಹುಡುಕುತ್ತಿರುವ ಪುಟ ಲಭ್ಯವಿಲ್ಲ. ದಯವಿಟ್ಟು ಮುಖಪುಟಕ್ಕೆ ಹಿಂತಿರುಗಿ ಅಥವಾ ನಮ್ಮ ವಿಭಾಗಗಳನ್ನು ನೋಡಿ."
              : "The page you are looking for is unavailable. Please return to the homepage or explore our specialities."}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-gutter-md pt-gutter-sm">
            <Link
              to={ROUTES.home}
              className="inline-flex items-center gap-gutter-xs rounded bg-primary px-gutter-lg py-3 font-label text-label-lg text-on-primary hover:bg-on-primary-container transition-colors duration-state-change"
            >
              <ArrowLeft size={18} aria-hidden="true" />
              <span>{lang === "kn" ? "ಮುಖಪುಟಕ್ಕೆ ಹಿಂತಿರುಗಿ" : "Back to Homepage"}</span>
            </Link>
            <Link
              to={ROUTES.specialities}
              className="inline-flex items-center rounded border border-primary bg-surface px-gutter-lg py-3 font-label text-label-lg text-primary hover:bg-surface-container-low transition-colors duration-state-change"
            >
              {lang === "kn" ? "ವಿಭಾಗಗಳನ್ನು ನೋಡಿ" : "Explore Our Specialities"}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
