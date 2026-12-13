import { STITCH_IMAGES } from "../config/hospital";
import type { BilingualText } from "./i18n";

export interface FacilityItem {
  id: string;
  title: BilingualText;
  shortMobileLabel: BilingualText;
  homeDesc: BilingualText;
  pageDesc: BilingualText;
  image: string;
  imageAlt: BilingualText;
}

export const FACILITIES: FacilityItem[] = [
  {
    id: "icu",
    title: {
      en: "Intensive Care Unit",
      kn: "ತೀವ್ರ ನಿಗಾ ಘಟಕ (ICU)",
    },
    shortMobileLabel: {
      en: "Intensive Care Unit",
      kn: "ಐಸಿಯು",
    },
    homeDesc: {
      en: "Continuous monitoring and post-operative critical care support.",
      kn: "ನಿರಂತರ ನಿಗಾ ಮತ್ತು ಶಸ್ತ್ರಚಿಕಿತ್ಸಾ ನಂತರದ ತೀವ್ರ ಆರೈಕೆ ಬೆಂಬಲ.",
    },
    pageDesc: {
      en: "Continuous monitoring and trained nursing care for post-operative and acute recovery.",
      kn: "ಶಸ್ತ್ರಚಿಕಿತ್ಸಾ ನಂತರದ ಮತ್ತು ತುರ್ತು ಚೇತರಿಕೆಗಾಗಿ ನಿರಂತರ ನಿಗಾ ಮತ್ತು ತರಬೇತಿ ಪಡೆದ ಶುಶ್ರೂಷಾ ಆರೈಕೆ.",
    },
    image: STITCH_IMAGES.facilityIcu,
    imageAlt: {
      en: "AI-generated concept image of an intensive care unit",
      kn: "ತೀವ್ರ ನಿಗಾ ಘಟಕದ AI-ರಚಿತ ಕಲ್ಪನಾ ಚಿತ್ರ",
    },
  },
  {
    id: "modular-ot",
    title: {
      en: "Modular Operation Theatre",
      kn: "ಮಾಡ್ಯುಲರ್ ಆಪರೇಷನ್ ಥಿಯೇಟರ್",
    },
    shortMobileLabel: {
      en: "Modular Operation Theatre",
      kn: "ಮಾಡ್ಯುಲರ್ ಒಟಿ",
    },
    homeDesc: {
      en: "Equipped for laparoscopic, laser, and general surgical procedures.",
      kn: "ಲ್ಯಾಪರೊಸ್ಕೋಪಿಕ್, ಲೇಸರ್ ಮತ್ತು ಸಾಮಾನ್ಯ ಶಸ್ತ್ರಚಿಕಿತ್ಸೆಗಳಿಗೆ ಸುಸಜ್ಜಿತ.",
    },
    pageDesc: {
      en: "Sterile surgical environment equipped with modern anaesthesia and monitoring systems.",
      kn: "ಆಧುನಿಕ ಅರಿವಳಿಕೆ ಮತ್ತು ನಿಗಾ ವ್ಯವಸ್ಥೆಗಳನ್ನು ಹೊಂದಿರುವ ಶುದ್ಧ ಶಸ್ತ್ರಚಿಕಿತ್ಸಾ ಪರಿಸರ.",
    },
    image: STITCH_IMAGES.facilityModularOt,
    imageAlt: {
      en: "AI-generated concept image of a modular operation theatre",
      kn: "ಮಾಡ್ಯುಲರ್ ಆಪರೇಷನ್ ಥಿಯೇಟರ್‌ನ AI-ರಚಿತ ಕಲ್ಪನಾ ಚಿತ್ರ",
    },
  },
  {
    id: "labour-ward",
    title: {
      en: "Labour Ward",
      kn: "ಪ್ರಸೂತಿ ವಾರ್ಡ್",
    },
    shortMobileLabel: {
      en: "Labour Ward",
      kn: "ಪ್ರಸೂತಿ ವಾರ್ಡ್",
    },
    homeDesc: {
      en: "Dedicated maternity and delivery care environment.",
      kn: "ಪ್ರತ್ಯೇಕ ಹೆರಿಗೆ ಮತ್ತು ಮಾತೃ ಆರೈಕೆ ಪರಿಸರ.",
    },
    pageDesc: {
      en: "Clean, private maternity care space for labour and delivery support.",
      kn: "ಹೆರಿಗೆ ಮತ್ತು ಪ್ರಸೂತಿ ಬೆಂಬಲಕ್ಕಾಗಿ ಸ್ವಚ್ಛ, ಖಾಸಗಿ ಮಾತೃ ಆರೈಕೆ ಘಟಕ.",
    },
    image: STITCH_IMAGES.facilityLabourWard,
    imageAlt: {
      en: "AI-generated concept image of a labour ward",
      kn: "ಹೆರಿಗೆ ವಾರ್ಡ್‌ನ AI-ರಚಿತ ಕಲ್ಪನಾ ಚಿತ್ರ",
    },
  },
  {
    id: "emergency-ward",
    title: {
      en: "Emergency Ward",
      kn: "ತುರ್ತು ಚಿಕಿತ್ಸಾ ವಾರ್ಡ್",
    },
    shortMobileLabel: {
      en: "Emergency Ward",
      kn: "ತುರ್ತು ವಾರ್ಡ್",
    },
    homeDesc: {
      en: "Prompt clinical triage and stabilisation for urgent needs.",
      kn: "ತುರ್ತು ಅಗತ್ಯಗಳಿಗಾಗಿ ತ್ವರಿತ ವೈದ್ಯಕೀಯ ಮೌಲ್ಯಮಾಪನ ಮತ್ತು ಸ್ಥಿರೀಕರಣ.",
    },
    pageDesc: {
      en: "Structured triage, acute stabilisation, and urgent inpatient assessment.",
      kn: "ವ್ಯವಸ್ಥಿತ ಟ್ರಯೇಜ್, ತೀವ್ರ ಸ್ಥಿರೀಕರಣ ಮತ್ತು ತುರ್ತು ಒಳರೋಗಿ ತಪಾಸಣೆ.",
    },
    image: STITCH_IMAGES.facilityEmergencyWard,
    imageAlt: {
      en: "AI-generated concept image of emergency care",
      kn: "ತುರ್ತು ಆರೈಕೆಯ AI-ರಚಿತ ಕಲ್ಪನಾ ಚಿತ್ರ",
    },
  },
  {
    id: "special-rooms",
    title: {
      en: "Special Rooms",
      kn: "ವಿಶೇಷ ಕೊಠಡಿಗಳು",
    },
    shortMobileLabel: {
      en: "Special Rooms",
      kn: "ವಿಶೇಷ ಕೊಠಡಿಗಳು",
    },
    homeDesc: {
      en: "Clean, quiet private rooms for comfortable inpatient recovery.",
      kn: "ಆರಾಮದಾಯಕ ಒಳರೋಗಿ ಚೇತರಿಕೆಗಾಗಿ ಸ್ವಚ್ಛ, ಶಾಂತ ಖಾಸಗಿ ಕೊಠಡಿಗಳು.",
    },
    pageDesc: {
      en: "Well-ventilated private rooms designed for calm post-surgical rest.",
      kn: "ಶಸ್ತ್ರಚಿಕಿತ್ಸಾ ನಂತರದ ಶಾಂತ ವಿಶ್ರಾಂತಿಗಾಗಿ ಗಾಳಿ-ಬೆಳಕುಳ್ಳ ಖಾಸಗಿ ಕೊಠಡಿಗಳು.",
    },
    image: STITCH_IMAGES.facilitySpecialRoom,
    imageAlt: {
      en: "AI-generated concept image of an inpatient patient room",
      kn: "ಒಳರೋಗಿ ಕೊಠಡಿಯ AI-ರಚಿತ ಕಲ್ಪನಾ ಚಿತ್ರ",
    },
  },
  {
    id: "diagnostics",
    title: {
      en: "Diagnostic Services",
      kn: "ರೋಗನಿರ್ಣಯ ಸೇವೆಗಳು",
    },
    shortMobileLabel: {
      en: "Diagnostics",
      kn: "ರೋಗನಿರ್ಣಯ",
    },
    homeDesc: {
      en: "Essential clinical investigations to support timely diagnosis.",
      kn: "ಸಕಾಲಿಕ ರೋಗನಿರ್ಣಯವನ್ನು ಬೆಂಬಲಿಸಲು ಅಗತ್ಯ ವೈದ್ಯಕೀಯ ಪರೀಕ್ಷೆಗಳು.",
    },
    pageDesc: {
      en: "In-house laboratory investigations and diagnostic testing under one roof.",
      kn: "ಒಂದೇ ಸೂರಿನಡಿ ಪ್ರಯೋಗಾಲಯ ಪರೀಕ್ಷೆಗಳು ಮತ್ತು ರೋಗನಿರ್ಣಯ ಸೌಲಭ್ಯಗಳು.",
    },
    image: STITCH_IMAGES.facilityDiagnostics,
    imageAlt: {
      en: "AI-generated concept image of laboratory diagnostics",
      kn: "ಪ್ರಯೋಗಾಲಯ ತಪಾಸಣೆಯ AI-ರಚಿತ ಕಲ್ಪನಾ ಚಿತ್ರ",
    },
  },
];
