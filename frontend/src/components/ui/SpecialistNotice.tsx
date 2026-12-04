import { Info } from "lucide-react";
import { useLanguage } from "../../context/useLanguage";
import { SHARED_COPY, pickText } from "../../data/i18n";

interface SpecialistNoticeProps {
  variant?: "low" | "white";
  compact?: boolean;
  className?: string;
}

export function SpecialistNotice({
  variant = "low",
  compact = false,
  className = "",
}: SpecialistNoticeProps) {
  const { lang } = useLanguage();
  const bgClass = variant === "white" ? "bg-surface" : "bg-surface-container-low";
  const paddingClass = compact ? "p-gutter-md gap-2.5" : "p-gutter-lg gap-gutter-md";
  const textClass = compact ? "text-body-sm" : "text-body-md";

  return (
    <div
      className={`flex items-start rounded-lg border border-outline-variant ${bgClass} ${paddingClass} ${className}`}
    >
      <Info
        className="text-primary shrink-0 mt-0.5"
        size={compact ? 20 : 24}
        aria-hidden="true"
      />
      <p className={`font-body ${textClass} text-on-surface`}>
        {pickText(SHARED_COPY.specNotice, lang)}
      </p>
    </div>
  );
}
