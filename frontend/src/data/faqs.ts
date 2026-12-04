import type { BilingualText } from "./i18n";

export interface FaqItem {
  id: string;
  question: BilingualText;
  answer: BilingualText;
  showOnMobileHome?: boolean;
}

export const HOME_FAQS: FaqItem[] = [
  {
    id: "book-appointment",
    showOnMobileHome: true,
    question: {
      en: "How to book an appointment?",
      kn: "ಅಪಾಯಿಂಟ್‌ಮೆಂಟ್ ಬುಕ್ ಮಾಡುವುದು ಹೇಗೆ?",
    },
    answer: {
      en: "You can request an appointment by calling our reception desk, messaging us on WhatsApp, or submitting the enquiry form below. Our team will confirm the available slot.",
      kn: "ನಮ್ಮ ರಿಸೆಪ್ಷನ್ ಡೆಸ್ಕ್‌ಗೆ ಕರೆ ಮಾಡುವ ಮೂಲಕ, ವಾಟ್ಸಾಪ್‌ನಲ್ಲಿ ಸಂದೇಶ ಕಳುಹಿಸುವ ಮೂಲಕ ಅಥವಾ ಕೆಳಗಿನ ವಿಚಾರಣೆ ಫಾರ್ಮ್ ಸಲ್ಲಿಸುವ ಮೂಲಕ ಅಪಾಯಿಂಟ್‌ಮೆಂಟ್ ಕೋರಬಹುದು.",
    },
  },
  {
    id: "consult-dr-patel",
    question: {
      en: "How to consult Dr. Mohammed Saquib Patel?",
      kn: "ಡಾ. ಮೊಹಮ್ಮದ್ ಸಾಕಿಬ್ ಪಟೇಲ್ ಅವರನ್ನು ಹೇಗೆ ಸಂಪರ್ಕಿಸಬಹುದು?",
    },
    answer: {
      en: "Select General Surgery, Laparoscopic Surgery, or Laser Proctology when calling or messaging on WhatsApp, and our desk will schedule your consultation with Dr. Mohammed Saquib Patel.",
      kn: "ಕರೆ ಅಥವಾ ವಾಟ್ಸಾಪ್ ಮಾಡುವಾಗ ಸಾಮಾನ್ಯ ಶಸ್ತ್ರಚಿಕಿತ್ಸೆ, ಲ್ಯಾಪರೊಸ್ಕೋಪಿಕ್ ಶಸ್ತ್ರಚಿಕಿತ್ಸೆ ಅಥವಾ ಲೇಸರ್ ಪ್ರಾಕ್ಟಾಲಜಿ ಆಯ್ಕೆಮಾಡಿ; ನಮ್ಮ ತಂಡವು ನಿಮ್ಮ ಸಮಾಲೋಚನೆಯನ್ನು ನಿಗದಿಪಡಿಸುತ್ತದೆ.",
    },
  },
  {
    id: "which-specialities",
    question: {
      en: "Which specialities are available?",
      kn: "ಯಾವ ವೈದ್ಯಕೀಯ ವಿಭಾಗಗಳು ಲಭ್ಯವಿವೆ?",
    },
    answer: {
      en: "Healing Hands provides General Surgery, Laparoscopic Surgery, and Laser Proctology, along with visiting specialist consultations in Gynaecology, Orthopaedics, General Medicine, Paediatrics, and Oncosurgery.",
      kn: "ಹೀಲಿಂಗ್ ಹ್ಯಾಂಡ್ಸ್ ಸಾಮಾನ್ಯ ಶಸ್ತ್ರಚಿಕಿತ್ಸೆ, ಲ್ಯಾಪರೊಸ್ಕೋಪಿಕ್ ಶಸ್ತ್ರಚಿಕಿತ್ಸೆ ಮತ್ತು ಲೇಸರ್ ಪ್ರಾಕ್ಟಾಲಜಿ ಜೊತೆಗೆ ಸ್ತ್ರೀರೋಗ, ಮೂಳೆ ಮತ್ತು ಕೀಲು, ಸಾಮಾನ್ಯ ವೈದ್ಯಕೀಯ, ಮಕ್ಕಳ ವಿಭಾಗ ಮತ್ತು ಆಂಕೊಸರ್ಜರಿ ಸಮಾಲೋಚನೆಗಳನ್ನು ಒದಗಿಸುತ್ತದೆ.",
    },
  },
  {
    id: "specialist-availability",
    showOnMobileHome: true,
    question: {
      en: "Are specialist doctors available every day?",
      kn: "ತಜ್ಞ ವೈದ್ಯರು ಪ್ರತಿದಿನ ಲಭ್ಯವಿರುತ್ತಾರೆಯೇ?",
    },
    answer: {
      en: "Specialist consultations across visiting disciplines are coordinated based on appointment schedules and doctor availability. Please contact our team to confirm timings before visiting.",
      kn: "ಭೇಟಿ ನೀಡುವ ತಜ್ಞ ವೈದ್ಯರ ಸಮಾಲೋಚನೆಗಳನ್ನು ಅಪಾಯಿಂಟ್‌ಮೆಂಟ್ ವೇಳಾಪಟ್ಟಿ ಮತ್ತು ವೈದ್ಯರ ಲಭ್ಯತೆಯ ಆಧಾರದ ಮೇಲೆ ಸಂಯೋಜಿಸಲಾಗುತ್ತದೆ. ಭೇಟಿ ನೀಡುವ ಮೊದಲು ದಯವಿಟ್ಟು ಸಮಯವನ್ನು ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಿ.",
    },
  },
  {
    id: "outstation-patients",
    showOnMobileHome: true,
    question: {
      en: "How can patients from other districts arrange consultations?",
      kn: "ಇತರ ಜಿಲ್ಲೆಗಳ ರೋಗಿಗಳು ಸಮಾಲೋಚನೆಯನ್ನು ಹೇಗೆ ಯೋಜಿಸಬಹುದು?",
    },
    answer: {
      en: "Patients travelling from surrounding districts can reach out on WhatsApp or phone prior to travel so we can coordinate consultation timings and advise on carrying prior medical reports.",
      kn: "ಸುತ್ತಮುತ್ತಲಿನ ಜಿಲ್ಲೆಗಳಿಂದ ಬರುವ ರೋಗಿಗಳು ಪ್ರಯಾಣಿಸುವ ಮೊದಲು ವಾಟ್ಸಾಪ್ ಅಥವಾ ಫೋನ್ ಮೂಲಕ ಸಂಪರ್ಕಿಸಿದರೆ ಸಮಯ ನಿಗದಿ ಮತ್ತು ಅಗತ್ಯ ವರದಿಗಳ ಕುರಿತು ಮಾರ್ಗದರ್ಶನ ನೀಡಲಾಗುತ್ತದೆ.",
    },
  },
  {
    id: "location",
    question: {
      en: "Where is Healing Hands located?",
      kn: "ಹೀಲಿಂಗ್ ಹ್ಯಾಂಡ್ಸ್ ಆಸ್ಪತ್ರೆ ಎಲ್ಲಿದೆ?",
    },
    answer: {
      en: "Healing Hands Multispeciality Hospital is located in Vijayapura, Karnataka. See the Location & Contact section below for directions.",
      kn: "ಹೀಲಿಂಗ್ ಹ್ಯಾಂಡ್ಸ್ ಮಲ್ಟಿಸ್ಪೆಷಾಲಿಟಿ ಆಸ್ಪತ್ರೆಯು ಕರ್ನಾಟಕದ ವಿಜಯಪುರದಲ್ಲಿದೆ. ವಿಳಾಸ ಮತ್ತು ಮಾರ್ಗಸೂಚಿಗಾಗಿ ಕೆಳಗಿನ ಸಂಪರ್ಕ ವಿಭಾಗವನ್ನು ನೋಡಿ.",
    },
  },
  {
    id: "how-to-contact",
    question: {
      en: "How can patients contact the hospital?",
      kn: "ರೋಗಿಗಳು ಆಸ್ಪತ್ರೆಯನ್ನು ಹೇಗೆ ಸಂಪರ್ಕಿಸಬಹುದು?",
    },
    answer: {
      en: "You can call our reception phone line, send a WhatsApp enquiry, or use the appointment enquiry form on this page.",
      kn: "ನೀವು ನಮ್ಮ ರಿಸೆಪ್ಷನ್ ಫೋನ್ ಸಂಖ್ಯೆಗೆ ಕರೆ ಮಾಡಬಹುದು, ವಾಟ್ಸಾಪ್ ವಿಚಾರಣೆ ಕಳುಹಿಸಬಹುದು ಅಥವಾ ಈ ಪುಟದಲ್ಲಿರುವ ಅಪಾಯಿಂಟ್‌ಮೆಂಟ್ ಫಾರ್ಮ್ ಬಳಸಬಹುದು.",
    },
  },
];

export const WHY_CHOOSE_ITEMS: {
  id: string;
  title: BilingualText;
  description: BilingualText;
}[] = [
  {
    id: "surgical-leadership",
    title: {
      en: "Experienced surgical leadership",
      kn: "ಅನುಭವಿ ಶಸ್ತ್ರಚಿಕಿತ್ಸಾ ನಾಯಕತ್ವ",
    },
    description: {
      en: "Direct surgical oversight by Dr. Mohammed Saquib Patel (MBBS, MS General Surgery).",
      kn: "ಡಾ. ಮೊಹಮ್ಮದ್ ಸಾಕಿಬ್ ಪಟೇಲ್ (MBBS, MS ಜನರಲ್ ಸರ್ಜರಿ) ಅವರ ನೇರ ಶಸ್ತ್ರಚಿಕಿತ್ಸಾ ಮೇಲ್ವಿಚಾರಣೆ.",
    },
  },
  {
    id: "surgical-infrastructure",
    title: {
      en: "Advanced surgical infrastructure",
      kn: "ಸುಧಾರಿತ ಶಸ್ತ್ರಚಿಕಿತ್ಸಾ ಮೂಲಸೌಕರ್ಯ",
    },
    description: {
      en: "Modular Operation Theatre, ICU, and diagnostic support under one roof.",
      kn: "ಒಂದೇ ಸೂರಿನಡಿ ಮಾಡ್ಯುಲರ್ ಒಟಿ, ಐಸಿಯು ಮತ್ತು ರೋಗನಿರ್ಣಯ ಬೆಂಬಲ.",
    },
  },
  {
    id: "minimally-invasive",
    title: {
      en: "Minimally invasive treatment options",
      kn: "ಕನಿಷ್ಠ ಆಕ್ರಮಣಕಾರಿ ಚಿಕಿತ್ಸಾ ಆಯ್ಕೆಗಳು",
    },
    description: {
      en: "Laparoscopic and laser proctology approaches focused on patient comfort.",
      kn: "ರೋಗಿಗಳ ಸೌಕರ್ಯಕ್ಕೆ ಒತ್ತು ನೀಡುವ ಲ್ಯಾಪರೊಸ್ಕೋಪಿಕ್ ಮತ್ತು ಲೇಸರ್ ಪ್ರಾಕ್ಟಾಲಜಿ ವಿಧಾನಗಳು.",
    },
  },
  {
    id: "multiple-specialities",
    title: {
      en: "Access to multiple specialities",
      kn: "ಬಹು ವೈದ್ಯಕೀಯ ವಿಭಾಗಗಳ ಸೇವೆ",
    },
    description: {
      en: "Scheduled consultations across Gynaecology, Orthopaedics, Medicine, Paediatrics, and Oncosurgery.",
      kn: "ಸ್ತ್ರೀರೋಗ, ಮೂಳೆ ಮತ್ತು ಕೀಲು, ಸಾಮಾನ್ಯ ವೈದ್ಯಕೀಯ, ಮಕ್ಕಳ ವಿಭಾಗ ಮತ್ತು ಆಂಕೊಸರ್ಜರಿಯಲ್ಲಿ ನಿಗದಿತ ಸಮಾಲೋಚನೆಗಳು.",
    },
  },
  {
    id: "personalised-attention",
    title: {
      en: "Personalised patient attention",
      kn: "ವೈಯಕ್ತಿಕ ರೋಗಿಗಳ ಆರೈಕೆ",
    },
    description: {
      en: "Clear explanations of diagnosis, procedure options, and recovery expectations.",
      kn: "ರೋಗನಿರ್ಣಯ, ಚಿಕಿತ್ಸಾ ಆಯ್ಕೆಗಳು ಮತ್ತು ಚೇತರಿಕೆಯ ಕುರಿತು ಸ್ಪಷ್ಟ ವಿವರಣೆ.",
    },
  },
  {
    id: "appointment-coordination",
    title: {
      en: "Convenient appointment coordination",
      kn: "ಸುಲಭ ಅಪಾಯಿಂಟ್‌ಮೆಂಟ್ ಸಮನ್ವಯ",
    },
    description: {
      en: "Quick scheduling via WhatsApp and phone for both local and outstation patients.",
      kn: "ಸ್ಥಳೀಯ ಮತ್ತು ಹೊರಗಿನ ರೋಗಿಗಳಿಗಾಗಿ ವಾಟ್ಸಾಪ್ ಮತ್ತು ಫೋನ್ ಮೂಲಕ ತ್ವರಿತ ಸಮಯ ನಿಗದಿ.",
    },
  },
];

export const TESTIMONIAL_PLACEHOLDERS: {
  id: string;
  quote: BilingualText;
  label: BilingualText;
}[] = [
  {
    id: "review-1",
    quote: {
      en: "\"Verified patient review placeholder — surgical consultation and care experience.\"",
      kn: "\"ದೃಢೀಕೃತ ರೋಗಿಯ ವಿಮರ್ಶೆ ಸ್ಥಳ — ಶಸ್ತ್ರಚಿಕಿತ್ಸಾ ಸಮಾಲೋಚನೆ ಮತ್ತು ಆರೈಕೆ ಅನುಭವ.\"",
    },
    label: {
      en: "Patient Review Placeholder",
      kn: "ರೋಗಿಯ ವಿಮರ್ಶೆ ಸ್ಥಳ",
    },
  },
  {
    id: "review-2",
    quote: {
      en: "\"Verified patient review placeholder — laparoscopic procedure and nursing support.\"",
      kn: "\"ದೃಢೀಕೃತ ರೋಗಿಯ ವಿಮರ್ಶೆ ಸ್ಥಳ — ಲ್ಯಾಪರೊಸ್ಕೋಪಿಕ್ ಚಿಕಿತ್ಸೆ ಮತ್ತು ಶುಶ್ರೂಷಾ ಬೆಂಬಲ.\"",
    },
    label: {
      en: "Patient Review Placeholder",
      kn: "ರೋಗಿಯ ವಿಮರ್ಶೆ ಸ್ಥಳ",
    },
  },
  {
    id: "review-3",
    quote: {
      en: "\"Verified patient review placeholder — outstation appointment coordination.\"",
      kn: "\"ದೃಢೀಕೃತ ರೋಗಿಯ ವಿಮರ್ಶೆ ಸ್ಥಳ — ಹೊರಗಿನ ರೋಗಿಗಳ ಅಪಾಯಿಂಟ್‌ಮೆಂಟ್ ಸಮನ್ವಯ.\"",
    },
    label: {
      en: "Patient Review Placeholder",
      kn: "ರೋಗಿಯ ವಿಮರ್ಶೆ ಸ್ಥಳ",
    },
  },
];
