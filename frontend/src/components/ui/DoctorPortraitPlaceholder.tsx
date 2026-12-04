import { useLanguage } from "../../context/useLanguage";

interface DoctorPortraitPlaceholderProps {
  variant?: "desktop" | "compact";
  className?: string;
}

export function DoctorPortraitPlaceholder({
  variant = "desktop",
  className = "",
}: DoctorPortraitPlaceholderProps) {
  const { lang } = useLanguage();

  return (
    <figure className={`w-full flex-col items-center ${className}`}>
      <img
        src="/assets/healing-hands/doctor-portrait-concept.png"
        alt={
          lang === "kn"
            ? "ದೃಢೀಕರಿಸದ AI ವೈದ್ಯರ ಭಾವಚಿತ್ರದ ಪರಿಕಲ್ಪನೆ"
            : "Unverified AI-generated doctor portrait concept, not an official photograph"
        }
        className={`w-full rounded-lg border border-outline-variant object-cover object-top ${
          variant === "desktop" ? "aspect-[3/4]" : "aspect-[4/3]"
        }`}
      />
    </figure>
  );
}
