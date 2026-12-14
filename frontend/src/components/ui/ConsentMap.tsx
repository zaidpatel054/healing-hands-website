import { useState } from "react";
import { MapPin } from "lucide-react";
import { HOSPITAL_CONFIG } from "../../config/hospital";
import { useLanguage } from "../../context/useLanguage";

interface ConsentMapProps {
  /** Classes applied to the map box, matching the previous iframe styling. */
  className?: string;
  /** Accessible name for the iframe. */
  title: string;
  id?: string;
}

/**
 * Google Maps is a third-party embed. It is only requested after the visitor
 * chooses to load it, so no Google Maps request is made while browsing.
 */
export function ConsentMap({ className = "", title, id }: ConsentMapProps) {
  const { lang } = useLanguage();
  const [loaded, setLoaded] = useState(false);

  if (loaded) {
    return (
      <iframe
        id={id}
        title={title}
        src={HOSPITAL_CONFIG.googleMapsEmbedUrl}
        className={className}
        style={{ border: 0 }}
        allowFullScreen
        loading="lazy"
        referrerPolicy="strict-origin-when-cross-origin"
      />
    );
  }

  return (
    <div id={id} className={className}>
      <div className="flex h-full w-full flex-col items-center justify-center gap-2 rounded-lg bg-surface-container-low p-4 text-center">
        <MapPin className="text-secondary" size={20} aria-hidden="true" />
        <p className="max-w-sm font-body text-body-sm text-on-surface-variant">
          {lang === "kn"
            ? "ನಕ್ಷೆಯನ್ನು ಗೂಗಲ್‌ನಿಂದ ಲೋಡ್ ಮಾಡಲಾಗುತ್ತದೆ. ಅನುಮತಿಸಲು “ನಕ್ಷೆ ಲೋಡ್ ಮಾಡಿ” ಆಯ್ಕೆಮಾಡಿ."
            : "The map is loaded from Google. Choose “Load map” to allow it."}
        </p>
        <div className="flex flex-wrap items-center justify-center gap-2">
          <button
            type="button"
            onClick={() => setLoaded(true)}
            className="inline-flex min-h-11 items-center justify-center rounded bg-primary px-gutter-sm py-2 font-label text-label-md text-on-primary transition-colors duration-state-change hover:bg-on-primary-container"
          >
            {lang === "kn" ? "ನಕ್ಷೆ ಲೋಡ್ ಮಾಡಿ" : "Load map"}
          </button>
          <a
            href={HOSPITAL_CONFIG.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center justify-center rounded border border-primary bg-surface px-gutter-sm py-2 font-label text-label-md text-primary transition-colors duration-state-change hover:bg-surface-container-high"
          >
            {lang === "kn" ? "ಗೂಗಲ್ ಮ್ಯಾಪ್ಸ್‌ನಲ್ಲಿ ತೆರೆಯಿರಿ" : "Open in Google Maps"}
          </a>
        </div>
      </div>
    </div>
  );
}
