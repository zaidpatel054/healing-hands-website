import type { Language } from "../context/languageContextDef";

export interface BilingualText {
  en: string;
  kn: string;
}

export function pickText(text: BilingualText, lang: Language): string {
  return text[lang] || text.en;
}

export const SHARED_COPY = {
  brandName: {
    en: "Healing Hands",
    kn: "ಹೀಲಿಂಗ್ ಹ್ಯಾಂಡ್ಸ್",
  },
  brandSub: {
    en: "Multispeciality Hospital",
    kn: "ಮಲ್ಟಿಸ್ಪೆಷಾಲಿಟಿ ಆಸ್ಪತ್ರೆ",
  },
  navHome: { en: "Home", kn: "ಮುಖಪುಟ" },
  navAbout: { en: "About Us", kn: "ನಮ್ಮ ಬಗ್ಗೆ" },
  navDoctor: { en: "Our Doctor", kn: "ನಮ್ಮ ವೈದ್ಯರು" },
  navSpecialities: { en: "Our Specialities", kn: "ವಿಭಾಗಗಳು" },
  navTreatments: { en: "Advanced Surgical Care", kn: "ಸುಧಾರಿತ ಶಸ್ತ್ರಚಿಕಿತ್ಸೆ" },
  navFacilities: { en: "Facilities", kn: "ಸೌಲಭ್ಯಗಳು" },
  navPatientInfo: { en: "Patient Information", kn: "ರೋಗಿಗಳ ಮಾಹಿತಿ" },
  navContact: { en: "Contact Us", kn: "ಸಂಪರ್ಕಿಸಿ" },
  ctaBookShort: { en: "Book Appointment", kn: "ಅಪಾಯಿಂಟ್‌ಮೆಂಟ್" },
  ctaBook: { en: "Book an Appointment", kn: "ಅಪಾಯಿಂಟ್‌ಮೆಂಟ್ ಬುಕ್ ಮಾಡಿ" },
  ctaBookConsultation: { en: "Book Consultation", kn: "ಸಮಾಲೋಚನೆ ಬುಕ್ ಮಾಡಿ" },
  ctaWhatsApp: { en: "WhatsApp", kn: "ವಾಟ್ಸಾಪ್" },
  ctaWhatsAppEnquiry: { en: "WhatsApp Enquiry", kn: "ವಾಟ್ಸಾಪ್ ವಿಚಾರಣೆ" },
  ctaCallNow: { en: "Call Now", kn: "ಕರೆ ಮಾಡಿ" },
  ctaExploreSpec: { en: "Explore Our Specialities", kn: "ನಮ್ಮ ವಿಭಾಗಗಳನ್ನು ನೋಡಿ" },
  ctaExploreSpeciality: { en: "Explore Speciality", kn: "ವಿಭಾಗವನ್ನು ನೋಡಿ" },
  ctaLearnMore: { en: "Learn More", kn: "ಹೆಚ್ಚು ತಿಳಿಯಿರಿ" },
  ctaViewDetails: { en: "View Details", kn: "ವಿವರಗಳನ್ನು ನೋಡಿ" },
  specNotice: {
    en: "Specialist consultations are coordinated based on appointment schedules and doctor availability. Contact our team to confirm availability.",
    kn: "ತಜ್ಞ ವೈದ್ಯರ ಸಮಾಲೋಚನೆಗಳನ್ನು ಅಪಾಯಿಂಟ್‌ಮೆಂಟ್ ವೇಳಾಪಟ್ಟಿ ಮತ್ತು ವೈದ್ಯರ ಲಭ್ಯತೆಯ ಆಧಾರದ ಮೇಲೆ ಸಂಯೋಜಿಸಲಾಗುತ್ತದೆ. ದಯವಿಟ್ಟು ಮುಂಚಿತವಾಗಿ ಸಂಪರ್ಕಿಸಿ.",
  },
  footerTagline: {
    en: "Expert-led surgical care and access to multiple medical specialities in Vijayapura, serving patients across North Karnataka.",
    kn: "ವಿಜಯಪುರದಲ್ಲಿ ತಜ್ಞರ ನೇತೃತ್ವದ ಶಸ್ತ್ರಚಿಕಿತ್ಸಾ ಆರೈಕೆ ಮತ್ತು ವಿವಿಧ ವೈದ್ಯಕೀಯ ವಿಭಾಗಗಳ ಸೇವೆ, ಉತ್ತರ ಕರ್ನಾಟಕದಾದ್ಯಂತ ರೋಗಿಗಳಿಗೆ ಲಭ್ಯ.",
  },
  footerDisclaimer: {
    en: "Medical information is for patient education and does not replace clinical consultation.",
    kn: "ವೈದ್ಯಕೀಯ ಮಾಹಿತಿಯು ರೋಗಿಗಳ ಶಿಕ್ಷಣಕ್ಕಾಗಿ ಮಾತ್ರವಾಗಿದ್ದು, ವೈದ್ಯರ ನೇರ ಸಮಾಲೋಚನೆಗೆ ಪರ್ಯಾಯವಲ್ಲ.",
  },
  a11yPrimaryNav: { en: "Primary Navigation", kn: "ಮುಖ್ಯ ನ್ಯಾವಿಗೇಷನ್" },
  a11yLanguageSwitcher: { en: "Language Switcher", kn: "ಭಾಷೆ ಬದಲಾವಣೆ" },
  a11yOpenMenu: { en: "Open navigation menu", kn: "ನ್ಯಾವಿಗೇಷನ್ ಮೆನು ತೆರೆಯಿರಿ" },
  a11yCloseMenu: { en: "Close navigation menu", kn: "ನ್ಯಾವಿಗೇಷನ್ ಮೆನು ಮುಚ್ಚಿ" },
  a11yChatWhatsApp: { en: "Chat on WhatsApp", kn: "ವಾಟ್ಸಾಪ್‌ನಲ್ಲಿ ಚಾಟ್ ಮಾಡಿ" },
  a11yBreadcrumb: { en: "Breadcrumb", kn: "ಬ್ರೆಡ್‌ಕ್ರಂಬ್" },
  a11yQuickContact: {
    en: "Quick Contact Actions",
    kn: "ತ್ವರಿತ ಸಂಪರ್ಕ ಕ್ರಿಯೆಗಳು",
  },
  hospitalLogoAlt: {
    en: "Healing Hands Multispeciality Hospital Logo",
    kn: "ಹೀಲಿಂಗ್ ಹ್ಯಾಂಡ್ಸ್ ಮಲ್ಟಿಸ್ಪೆಷಾಲಿಟಿ ಆಸ್ಪತ್ರೆಯ ಲೋಗೋ",
  },
  hospitalLogoShortAlt: {
    en: "Healing Hands Logo",
    kn: "ಹೀಲಿಂಗ್ ಹ್ಯಾಂಡ್ಸ್ ಲೋಗೋ",
  },
  hospitalExteriorAlt: {
    en: "AI-generated concept image of the Healing Hands hospital exterior",
    kn: "ಹೀಲಿಂಗ್ ಹ್ಯಾಂಡ್ಸ್ ಆಸ್ಪತ್ರೆಯ ಹೊರನೋಟದ AI-ರಚಿತ ಕಲ್ಪನಾ ಚಿತ್ರ",
  },
  locationMapTitle: {
    en: "Healing Hands Multispeciality Hospital location",
    kn: "ಹೀಲಿಂಗ್ ಹ್ಯಾಂಡ್ಸ್ ಮಲ್ಟಿಸ್ಪೆಷಾಲಿಟಿ ಆಸ್ಪತ್ರೆಯ ಸ್ಥಳ",
  },
} as const;
