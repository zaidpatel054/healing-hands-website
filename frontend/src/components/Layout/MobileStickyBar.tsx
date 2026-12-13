import { MessageCircle, Phone } from "lucide-react";
import { useLocation } from "react-router-dom";
import { HOSPITAL_CONFIG, buildWhatsAppUrl } from "../../config/hospital";
import { useLanguage } from "../../context/useLanguage";
import { SHARED_COPY, pickText } from "../../data/i18n";

export function MobileStickyBar() {
  const { lang } = useLanguage();
  const { pathname } = useLocation();

  const contextMessage = (() => {
    if (pathname.includes("laser-proctology")) {
      return "Hello Healing Hands Hospital, I would like to enquire about Laser Surgery and Proctology.";
    }
    if (pathname.includes("gynaecology")) {
      return "Hello Healing Hands Hospital, I would like to enquire about Gynaecology.";
    }
    if (pathname.includes("orthopaedics")) {
      return "Hello Healing Hands Hospital, I would like to enquire about Orthopaedics.";
    }
    if (pathname.includes("general-medicine")) {
      return "Hello Healing Hands Hospital, I would like to enquire about General Medicine.";
    }
    if (pathname.includes("paediatrics")) {
      return "Hello Healing Hands Hospital, I would like to enquire about Paediatrics.";
    }
    if (pathname.includes("oncosurgery")) {
      return "Hello Healing Hands Hospital, I would like to enquire about Oncosurgery.";
    }
    if (pathname.includes("patient-information")) {
      return "Hello Healing Hands Hospital, I am travelling to Vijayapura and would like to coordinate a consultation.";
    }
    if (pathname.includes("facilities")) {
      return "Hello Healing Hands Hospital, I would like to enquire about hospital facilities.";
    }
    return "Hello Healing Hands Hospital, I would like to enquire about a consultation.";
  })();

  return (
    <nav
      aria-label={pickText(SHARED_COPY.a11yQuickContact, lang)}
      className="fixed bottom-0 inset-x-0 z-50 md:hidden border-t border-outline-variant bg-surface px-gutter-sm pt-gutter-sm pb-[calc(0.5rem_+_env(safe-area-inset-bottom,0px))] grid grid-cols-2 gap-gutter-sm shadow-lg"
    >
      <a
        href={HOSPITAL_CONFIG.landlineTelHref}
        className="inline-flex items-center justify-center gap-gutter-xs rounded bg-primary py-3 font-label text-label-lg text-on-primary"
      >
        <Phone size={17} aria-hidden="true" />
        <span>{pickText(SHARED_COPY.ctaCallNow, lang)}</span>
      </a>
      <a
        href={buildWhatsAppUrl(contextMessage)}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center justify-center gap-gutter-xs rounded bg-secondary py-3 font-label text-label-lg text-on-secondary"
      >
        <MessageCircle size={17} aria-hidden="true" />
        <span>{pickText(SHARED_COPY.ctaWhatsApp, lang)}</span>
      </a>
    </nav>
  );
}
