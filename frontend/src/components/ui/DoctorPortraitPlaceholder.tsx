import { useLanguage } from "../../context/useLanguage";
import { ImageWithFallback } from "./ImageWithFallback";

interface DoctorPortraitPlaceholderProps {
  variant?: "desktop" | "compact";
  className?: string;
  priority?: boolean;
}

export function DoctorPortraitPlaceholder({
  variant = "desktop",
  className = "",
  priority = false,
}: DoctorPortraitPlaceholderProps) {
  const { lang } = useLanguage();

  return (
    <figure className={`w-full flex-col items-center ${className}`}>
      <ImageWithFallback
        src="/assets/optimized/doctors/doctor-portrait-concept-1024w.webp"
        alt={
          lang === "kn"
            ? "ದೃಢೀಕರಿಸದ AI ವೈದ್ಯರ ಭಾವಚಿತ್ರದ ಪರಿಕಲ್ಪನೆ"
            : "Unverified AI-generated doctor portrait concept, not an official photograph"
        }
        className={`w-full rounded-lg border border-outline-variant object-cover object-top ${
          variant === "desktop" ? "aspect-[3/4]" : "aspect-[4/3]"
        }`}
        priority={priority}
      />
    </figure>
  );
}
