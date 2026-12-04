import { MessageCircle } from "lucide-react";
import { buildWhatsAppUrl } from "../../config/hospital";
import { useLanguage } from "../../context/useLanguage";
import { SHARED_COPY, pickText } from "../../data/i18n";

export function FloatingWhatsApp() {
  const { lang } = useLanguage();

  return (
    <a
      href={buildWhatsAppUrl(
        "Hello Healing Hands Hospital, I would like to enquire about a consultation."
      )}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-6 right-6 z-50 hidden md:inline-flex items-center gap-gutter-sm rounded-full bg-secondary px-5 py-3.5 font-label text-label-lg text-on-secondary shadow-lg hover:bg-on-secondary-container transition-colors duration-state-change"
    >
      <MessageCircle size={20} aria-hidden="true" />
      <span>{pickText(SHARED_COPY.ctaWhatsApp, lang)}</span>
    </a>
  );
}
