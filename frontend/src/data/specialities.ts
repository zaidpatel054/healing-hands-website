import { isSpecialityPageEnabled } from "../config/features";
import { STITCH_IMAGES } from "../config/hospital";
import type { BilingualText } from "./i18n";

export type SpecialityIconName =
  | "surgical"
  | "gynaecology"
  | "orthopaedics"
  | "medicine"
  | "paediatrics"
  | "oncosurgery";

export interface SpecialityItem {
  slug: string;
  route: string;
  title: BilingualText;
  badge: BilingualText;
  isCore: boolean;
  eyebrow: BilingualText;
  shortDesc: BilingualText;
  mobileHomeDesc: BilingualText;
  detailDesc: BilingualText;
  conditionsHeading: BilingualText;
  conditions: BilingualText[];
  image: string;
  imageAlt: BilingualText;
  whatsappText: string;
  icon: SpecialityIconName;
}

export const SPECIALITIES: SpecialityItem[] = [
  {
    slug: "general-surgery",
    route: "/specialities/general-surgery",
    title: {
      en: "General Surgery",
      kn: "ಸಾಮಾನ್ಯ ಶಸ್ತ್ರಚಿಕಿತ್ಸೆ",
    },
    badge: {
      en: "Core Department",
      kn: "ಪ್ರಮುಖ ವಿಭಾಗ",
    },
    isCore: true,
    eyebrow: {
      en: "CORE SURGICAL DEPARTMENT",
      kn: "ಪ್ರಮುಖ ಶಸ್ತ್ರಚಿಕಿತ್ಸಾ ವಿಭಾಗ",
    },
    shortDesc: {
      en: "Comprehensive surgical evaluation, laparoscopic procedures, and laser proctology led by Dr. Mohammed Saquib Patel.",
      kn: "ಡಾ. ಮೊಹಮ್ಮದ್ ಸಾಕಿಬ್ ಪಟೇಲ್ ಅವರ ನೇತೃತ್ವದಲ್ಲಿ ಸಮಗ್ರ ಶಸ್ತ್ರಚಿಕಿತ್ಸಾ ಮೌಲ್ಯಮಾಪನ, ಲ್ಯಾಪರೊಸ್ಕೋಪಿಕ್ ಮತ್ತು ಲೇಸರ್ ಪ್ರಾಕ್ಟಾಲಜಿ ಚಿಕಿತ್ಸೆಗಳು.",
    },
    mobileHomeDesc: {
      en: "Core surgical & laparoscopic care",
      kn: "ಪ್ರಮುಖ ಶಸ್ತ್ರಚಿಕಿತ್ಸೆ ಮತ್ತು ಲ್ಯಾಪರೊಸ್ಕೋಪಿಕ್ ಆರೈಕೆ",
    },
    detailDesc: {
      en: "Surgical evaluation, laparoscopic procedures, and laser proctology care led by Dr. Mohammed Saquib Patel.",
      kn: "ಡಾ. ಮೊಹಮ್ಮದ್ ಸಾಕಿಬ್ ಪಟೇಲ್ ಅವರ ನೇತೃತ್ವದಲ್ಲಿ ಲ್ಯಾಪರೊಸ್ಕೋಪಿಕ್ ಮತ್ತು ಲೇಸರ್ ಚಿಕಿತ್ಸೆಗಳು.",
    },
    conditionsHeading: {
      en: "Conditions Addressed",
      kn: "ಚಿಕಿತ್ಸೆ ನೀಡುವ ಸಮಸ್ಯೆಗಳು",
    },
    conditions: [
      {
        en: "Gallbladder stones & appendicitis",
        kn: "ಪಿತ್ತಕೋಶದ ಕಲ್ಲುಗಳು ಮತ್ತು ಅಪೆಂಡಿಸೈಟಿಸ್",
      },
      {
        en: "Inguinal, umbilical & incisional hernias",
        kn: "ತೊಡೆಸಂದು, ಹೊಕ್ಕುಳ ಮತ್ತು ಶಸ್ತ್ರಚಿಕಿತ್ಸಾ ನಂತರದ ಹರ್ನಿಯಾ",
      },
      {
        en: "Piles, anal fissure, fistula & pilonidal sinus",
        kn: "ಮೂಲವ್ಯಾಧಿ, ಫಿಶರ್, ಫಿಸ್ಟುಲಾ ಮತ್ತು ಪೈಲೋನಿಡಲ್ ಸೈನಸ್",
      },
    ],
    image: STITCH_IMAGES.surgicalConsultation,
    imageAlt: {
      en: "AI-generated concept image of a general surgery consultation",
      kn: "ಸಾಮಾನ್ಯ ಶಸ್ತ್ರಚಿಕಿತ್ಸಾ ಸಮಾಲೋಚನೆಯ AI-ರಚಿತ ಕಲ್ಪನಾ ಚಿತ್ರ",
    },
    whatsappText:
      "Hello Healing Hands Hospital, I would like to enquire about General Surgery.",
    icon: "surgical",
  },
  {
    slug: "gynaecology",
    route: "/specialities/gynaecology",
    title: {
      en: "Gynaecology",
      kn: "ಸ್ತ್ರೀರೋಗ ವಿಭಾಗ",
    },
    badge: {
      en: "By Appointment",
      kn: "ಅಪಾಯಿಂಟ್‌ಮೆಂಟ್ ಮೂಲಕ",
    },
    isCore: false,
    eyebrow: {
      en: "VISITING SPECIALIST DEPARTMENT",
      kn: "ಭೇಟಿ ನೀಡುವ ತಜ್ಞರ ವಿಭಾಗ",
    },
    shortDesc: {
      en: "Women's health consultations, antenatal guidance, and gynaecological care coordinated with visiting specialists.",
      kn: "ಭೇಟಿ ನೀಡುವ ತಜ್ಞರೊಂದಿಗೆ ಸಂಯೋಜಿಸಲಾದ ಮಹಿಳೆಯರ ಆರೋಗ್ಯ ಸಮಾಲೋಚನೆ, ಪ್ರಸವಪೂರ್ವ ಮಾರ್ಗದರ್ಶನ ಮತ್ತು ಸ್ತ್ರೀರೋಗ ಆರೈಕೆ.",
    },
    mobileHomeDesc: {
      en: "Visiting specialist by appointment",
      kn: "ಅಪಾಯಿಂಟ್‌ಮೆಂಟ್ ಮೂಲಕ ತಜ್ಞರ ಭೇಟಿ",
    },
    detailDesc: {
      en: "Women's health evaluations, antenatal care, and minimally invasive gynaecological procedures coordinated by appointment.",
      kn: "ಮಹಿಳೆಯರ ಆರೋಗ್ಯ ತಪಾಸಣೆ, ಪ್ರಸವಪೂರ್ವ ಆರೈಕೆ ಮತ್ತು ಸ್ತ್ರೀರೋಗ ಶಸ್ತ್ರಚಿಕಿತ್ಸೆಗಳು.",
    },
    conditionsHeading: {
      en: "Conditions & Procedures",
      kn: "ಸಮಸ್ಯೆಗಳು ಮತ್ತು ಚಿಕಿತ್ಸೆಗಳು",
    },
    conditions: [
      {
        en: "Antenatal care & maternity support",
        kn: "ಪ್ರಸವಪೂರ್ವ ಆರೈಕೆ ಮತ್ತು ಹೆರಿಗೆ ಬೆಂಬಲ",
      },
      {
        en: "Menstrual, PCOS & pelvic health evaluations",
        kn: "ಋತುಚಕ್ರ, ಪಿಸಿಒಎಸ್ ಮತ್ತು ಶ್ರೋಣಿಯ ಆರೋಗ್ಯ ತಪಾಸಣೆ",
      },
      {
        en: "Laparoscopic hysterectomy & tubectomy",
        kn: "ಲ್ಯಾಪರೊಸ್ಕೋಪಿಕ್ ಹಿಸ್ಟರೆಕ್ಟಮಿ ಮತ್ತು ಟ್ಯೂಬೆಕ್ಟಮಿ",
      },
    ],
    image: "/assets/optimized/hospital/hh-010-gynaecology-consultation-319w.webp",
    imageAlt: {
      en: "AI-generated concept image of a gynaecology consultation",
      kn: "ಸ್ತ್ರೀರೋಗ ಸಮಾಲೋಚನೆಯ AI-ರಚಿತ ಕಲ್ಪನಾ ಚಿತ್ರ",
    },
    whatsappText:
      "Hello Healing Hands Hospital, I would like to enquire about Gynaecology.",
    icon: "gynaecology",
  },
  {
    slug: "orthopaedics",
    route: "/specialities/orthopaedics",
    title: {
      en: "Orthopaedics",
      kn: "ಮೂಳೆ ಮತ್ತು ಕೀಲು ವಿಭಾಗ",
    },
    badge: {
      en: "By Appointment",
      kn: "ಅಪಾಯಿಂಟ್‌ಮೆಂಟ್ ಮೂಲಕ",
    },
    isCore: false,
    eyebrow: {
      en: "VISITING SPECIALIST DEPARTMENT",
      kn: "ಭೇಟಿ ನೀಡುವ ತಜ್ಞರ ವಿಭಾಗ",
    },
    shortDesc: {
      en: "Bone, joint, fracture, and musculoskeletal consultations arranged through our visiting orthopaedic specialists.",
      kn: "ನಮ್ಮ ಭೇಟಿ ನೀಡುವ ಮೂಳೆ ತಜ್ಞರ ಮೂಲಕ ಮೂಳೆ, ಕೀಲು, ಮುರಿತ ಮತ್ತು ಸ್ನಾಯು ಸಮಾಲೋಚನೆಗಳು.",
    },
    mobileHomeDesc: {
      en: "Visiting specialist by appointment",
      kn: "ಅಪಾಯಿಂಟ್‌ಮೆಂಟ್ ಮೂಲಕ ತಜ್ಞರ ಭೇಟಿ",
    },
    detailDesc: {
      en: "Bone, joint, fracture fixation, and musculoskeletal care arranged with visiting orthopaedic specialists.",
      kn: "ಮೂಳೆ ಮುರಿತ, ಕೀಲು ನೋವು ಮತ್ತು ಆಘಾತ ಆರೈಕೆ ಸಮಾಲೋಚನೆ.",
    },
    conditionsHeading: {
      en: "Conditions & Procedures",
      kn: "ಸಮಸ್ಯೆಗಳು ಮತ್ತು ಚಿಕಿತ್ಸೆಗಳು",
    },
    conditions: [
      {
        en: "Fracture fixation & orthopaedic trauma",
        kn: "ಮೂಳೆ ಮುರಿತ ಜೋಡಣೆ ಮತ್ತು ಆಘಾತ ಆರೈಕೆ",
      },
      {
        en: "Joint pain, arthritis & mobility evaluation",
        kn: "ಕೀಲು ನೋವು, ಸಂಧಿವಾತ ಮತ್ತು ಚಲನಶೀಲತೆ ತಪಾಸಣೆ",
      },
      {
        en: "Back, neck & sports injury management",
        kn: "ಬೆನ್ನು, ಕುತ್ತಿಗೆ ಮತ್ತು ಕ್ರೀಡಾ ಗಾಯಗಳ ನಿರ್ವಹಣೆ",
      },
    ],
    image: "/assets/optimized/hospital/hh-012-orthopaedics-joint-care-291w.webp",
    imageAlt: {
      en: "AI-generated concept image of orthopaedics and joint care",
      kn: "ಮೂಳೆ ಮತ್ತು ಕೀಲು ಆರೈಕೆಯ AI-ರಚಿತ ಕಲ್ಪನಾ ಚಿತ್ರ",
    },
    whatsappText:
      "Hello Healing Hands Hospital, I would like to enquire about Orthopaedics.",
    icon: "orthopaedics",
  },
  {
    slug: "general-medicine",
    route: "/specialities/general-medicine",
    title: {
      en: "General Medicine",
      kn: "ಸಾಮಾನ್ಯ ವೈದ್ಯಕೀಯ ವಿಭಾಗ",
    },
    badge: {
      en: "By Appointment",
      kn: "ಅಪಾಯಿಂಟ್‌ಮೆಂಟ್ ಮೂಲಕ",
    },
    isCore: false,
    eyebrow: {
      en: "VISITING SPECIALIST DEPARTMENT",
      kn: "ಭೇಟಿ ನೀಡುವ ತಜ್ಞರ ವಿಭಾಗ",
    },
    shortDesc: {
      en: "Adult medical consultations for acute fevers, chronic conditions, and pre-operative physician evaluations.",
      kn: "ತೀವ್ರ ಜ್ವರ, ದೀರ್ಘಕಾಲದ ಕಾಯಿಲೆಗಳು ಮತ್ತು ಶಸ್ತ್ರಚಿಕಿತ್ಸಾ ಪೂರ್ವ ವೈದ್ಯಕೀಯ ತಪಾಸಣೆಗಳಿಗಾಗಿ ಸಮಾಲೋಚನೆ.",
    },
    mobileHomeDesc: {
      en: "Visiting specialist by appointment",
      kn: "ಅಪಾಯಿಂಟ್‌ಮೆಂಟ್ ಮೂಲಕ ತಜ್ಞರ ಭೇಟಿ",
    },
    detailDesc: {
      en: "Adult physician consultations for acute illnesses, chronic medical conditions, and pre-operative fitness evaluations.",
      kn: "ಜ್ವರ, ಮಧುಮೇಹ, ರಕ್ತದೊತ್ತಡ ಮತ್ತು ಶಸ್ತ್ರಚಿಕಿತ್ಸಾ ಪೂರ್ವ ವೈದ್ಯಕೀಯ ತಪಾಸಣೆಗಳು.",
    },
    conditionsHeading: {
      en: "Conditions & Services",
      kn: "ಸಮಸ್ಯೆಗಳು ಮತ್ತು ಸೇವೆಗಳು",
    },
    conditions: [
      {
        en: "Fever, infections & acute respiratory care",
        kn: "ಜ್ವರ, ಸೋಂಕುಗಳು ಮತ್ತು ಶ್ವಾಸಕೋಶದ ಆರೈಕೆ",
      },
      {
        en: "Diabetes, hypertension & thyroid management",
        kn: "ಮಧುಮೇಹ, ಅಧಿಕ ರಕ್ತದೊತ್ತಡ ಮತ್ತು ಥೈರಾಯ್ಡ್ ನಿರ್ವಹಣೆ",
      },
      {
        en: "Pre-operative medical clearance",
        kn: "ಶಸ್ತ್ರಚಿಕಿತ್ಸಾ ಪೂರ್ವ ವೈದ್ಯಕೀಯ ತಪಾಸಣೆ",
      },
    ],
    image: "/assets/optimized/hospital/hh-014-general-medicine-consultation-327w.webp",
    imageAlt: {
      en: "AI-generated concept image of a general medicine consultation",
      kn: "ಸಾಮಾನ್ಯ ವೈದ್ಯಕೀಯ ಸಮಾಲೋಚನೆಯ AI-ರಚಿತ ಕಲ್ಪನಾ ಚಿತ್ರ",
    },
    whatsappText:
      "Hello Healing Hands Hospital, I would like to enquire about General Medicine.",
    icon: "medicine",
  },
  {
    slug: "paediatrics",
    route: "/specialities/paediatrics",
    title: {
      en: "Paediatrics",
      kn: "ಮಕ್ಕಳ ವಿಭಾಗ",
    },
    badge: {
      en: "By Appointment",
      kn: "ಅಪಾಯಿಂಟ್‌ಮೆಂಟ್ ಮೂಲಕ",
    },
    isCore: false,
    eyebrow: {
      en: "VISITING SPECIALIST DEPARTMENT",
      kn: "ಭೇಟಿ ನೀಡುವ ತಜ್ಞರ ವಿಭಾಗ",
    },
    shortDesc: {
      en: "Child health check-ups, developmental guidance, and paediatric care coordinated with visiting specialists.",
      kn: "ಭೇಟಿ ನೀಡುವ ತಜ್ಞರೊಂದಿಗೆ ಸಂಯೋಜಿಸಲಾದ ಮಕ್ಕಳ ಆರೋಗ್ಯ ತಪಾಸಣೆ ಮತ್ತು ಬೆಳವಣಿಗೆಯ ಮಾರ್ಗದರ್ಶನ.",
    },
    mobileHomeDesc: {
      en: "Visiting specialist by appointment",
      kn: "ಅಪಾಯಿಂಟ್‌ಮೆಂಟ್ ಮೂಲಕ ತಜ್ಞರ ಭೇಟಿ",
    },
    detailDesc: {
      en: "Infant and child health consultations, developmental guidance, and paediatric care coordinated with visiting specialists.",
      kn: "ಶಿಶು ಮತ್ತು ಮಕ್ಕಳ ಆರೋಗ್ಯ ತಪಾಸಣೆ ಮತ್ತು ಬೆಳವಣಿಗೆಯ ಮಾರ್ಗದರ್ಶನ.",
    },
    conditionsHeading: {
      en: "Conditions & Services",
      kn: "ಸಮಸ್ಯೆಗಳು ಮತ್ತು ಸೇವೆಗಳು",
    },
    conditions: [
      {
        en: "Childhood fevers, cough & common infections",
        kn: "ಮಕ್ಕಳ ಜ್ವರ, ಕೆಮ್ಮು ಮತ್ತು ಸಾಮಾನ್ಯ ಸೋಂಕುಗಳು",
      },
      {
        en: "Growth, nutrition & developmental monitoring",
        kn: "ಬೆಳವಣಿಗೆ, ಪೋಷಣೆ ಮತ್ತು ವಿಕಾಸದ ಮೇಲ್ವಿಚಾರಣೆ",
      },
      {
        en: "Paediatric consultations by scheduled appointment",
        kn: "ನಿಗದಿತ ಅಪಾಯಿಂಟ್‌ಮೆಂಟ್ ಮೂಲಕ ಮಕ್ಕಳ ತಜ್ಞರ ಸಮಾಲೋಚನೆ",
      },
    ],
    image: "/assets/optimized/hospital/hh-015-paediatrics-child-care-320w.webp",
    imageAlt: {
      en: "AI-generated concept image of paediatric care",
      kn: "ಮಕ್ಕಳ ಆರೈಕೆಯ AI-ರಚಿತ ಕಲ್ಪನಾ ಚಿತ್ರ",
    },
    whatsappText:
      "Hello Healing Hands Hospital, I would like to enquire about Paediatrics.",
    icon: "paediatrics",
  },
  {
    slug: "oncosurgery",
    route: "/specialities/oncosurgery",
    title: {
      en: "Oncosurgery",
      kn: "ಆಂಕೊಸರ್ಜರಿ ವಿಭಾಗ",
    },
    badge: {
      en: "By Appointment",
      kn: "ಅಪಾಯಿಂಟ್‌ಮೆಂಟ್ ಮೂಲಕ",
    },
    isCore: false,
    eyebrow: {
      en: "VISITING SPECIALIST DEPARTMENT",
      kn: "ಭೇಟಿ ನೀಡುವ ತಜ್ಞರ ವಿಭಾಗ",
    },
    shortDesc: {
      en: "Specialist surgical oncology consultations and treatment planning arranged on scheduled visit days.",
      kn: "ನಿಗದಿತ ಭೇಟಿ ದಿನಗಳಲ್ಲಿ ತಜ್ಞ ಶಸ್ತ್ರಚಿಕಿತ್ಸಾ ಆಂಕೊಲಾಜಿ ಸಮಾಲೋಚನೆ ಮತ್ತು ಚಿಕಿತ್ಸಾ ಯೋಜನೆ.",
    },
    mobileHomeDesc: {
      en: "Visiting specialist by appointment",
      kn: "ಅಪಾಯಿಂಟ್‌ಮೆಂಟ್ ಮೂಲಕ ತಜ್ಞರ ಭೇಟಿ",
    },
    detailDesc: {
      en: "Surgical oncology evaluations and treatment planning coordinated with visiting specialists on scheduled days.",
      kn: "ಶಸ್ತ್ರಚಿಕಿತ್ಸಾ ಆಂಕೊಲಾಜಿ ಮೌಲ್ಯಮಾಪನ ಮತ್ತು ಚಿಕಿತ್ಸಾ ಯೋಜನೆ.",
    },
    conditionsHeading: {
      en: "Conditions & Services",
      kn: "ಸಮಸ್ಯೆಗಳು ಮತ್ತು ಸೇವೆಗಳು",
    },
    conditions: [
      {
        en: "Surgical oncology evaluation & biopsy review",
        kn: "ಶಸ್ತ್ರಚಿಕಿತ್ಸಾ ಆಂಕೊಲಾಜಿ ಮೌಲ್ಯಮಾಪನ ಮತ್ತು ಬಯಾಪ್ಸಿ ಪರಿಶೀಲನೆ",
      },
      {
        en: "Tumour surgery planning & post-operative care",
        kn: "ಗಡ್ಡೆ ಶಸ್ತ್ರಚಿಕಿತ್ಸೆ ಯೋಜನೆ ಮತ್ತು ಶಸ್ತ್ರಚಿಕಿತ್ಸಾ ನಂತರದ ಆರೈಕೆ",
      },
      {
        en: "Multidisciplinary coordination by appointment",
        kn: "ಅಪಾಯಿಂಟ್‌ಮೆಂಟ್ ಮೂಲಕ ಬಹು-ವಿಭಾಗೀಯ ಸಂಯೋಜನೆ",
      },
    ],
    image: "/assets/optimized/hospital/hh-016-oncosurgery-consultation-294w.webp",
    imageAlt: {
      en: "AI-generated concept image of an oncosurgery consultation",
      kn: "ಆಂಕೊಸರ್ಜರಿ ಸಮಾಲೋಚನೆಯ AI-ರಚಿತ ಕಲ್ಪನಾ ಚಿತ್ರ",
    },
    whatsappText:
      "Hello Healing Hands Hospital, I would like to enquire about Oncosurgery.",
    icon: "oncosurgery",
  },
];

export type SpecialityDirectoryItem = Pick<
  SpecialityItem,
  | "slug"
  | "title"
  | "badge"
  | "isCore"
  | "shortDesc"
  | "mobileHomeDesc"
  | "image"
  | "imageAlt"
  | "icon"
> & {
  /** Present only for specialities with an existing published detail page. */
  route?: string;
};

/**
 * Specialities approved for the public directory that do not have a
 * speciality detail page yet. Their cards direct patients to Contact for
 * appointment enquiries.
 */
const DIRECTORY_ONLY_SPECIALITIES: SpecialityDirectoryItem[] = [
  {
    slug: "laparoscopic-surgery",
    title: {
      en: "Laparoscopic Surgery",
      kn: "ಲ್ಯಾಪರೊಸ್ಕೋಪಿಕ್ ಶಸ್ತ್ರಚಿಕಿತ್ಸೆ",
    },
    badge: {
      en: "Core Department",
      kn: "ಪ್ರಮುಖ ವಿಭಾಗ",
    },
    isCore: true,
    shortDesc: {
      en: "Minimally invasive laparoscopic surgical care led by Dr. Mohammed Saquib Patel.",
      kn: "ಡಾ. ಮೊಹಮ್ಮದ್ ಸಾಕಿಬ್ ಪಟೇಲ್ ಅವರ ನೇತೃತ್ವದಲ್ಲಿ ಕನಿಷ್ಠ ಛೇದನದ ಲ್ಯಾಪರೊಸ್ಕೋಪಿಕ್ ಶಸ್ತ್ರಚಿಕಿತ್ಸಾ ಆರೈಕೆ.",
    },
    mobileHomeDesc: {
      en: "Core laparoscopic surgical care",
      kn: "ಪ್ರಮುಖ ಲ್ಯಾಪರೊಸ್ಕೋಪಿಕ್ ಶಸ್ತ್ರಚಿಕಿತ್ಸಾ ಆರೈಕೆ",
    },
    image: STITCH_IMAGES.laparoscopic,
    imageAlt: {
      en: "AI-generated concept image of laparoscopic surgery",
      kn: "ಲ್ಯಾಪರೊಸ್ಕೋಪಿಕ್ ಶಸ್ತ್ರಚಿಕಿತ್ಸೆಯ AI-ರಚಿತ ಕಲ್ಪನಾ ಚಿತ್ರ",
    },
    icon: "surgical",
  },
  {
    slug: "laser-proctology",
    title: {
      en: "Laser Proctology (Piles, Fissure and Fistula)",
      kn: "ಲೇಸರ್ ಪ್ರಾಕ್ಟಾಲಜಿ (ಮೂಲವ್ಯಾಧಿ, ಫಿಶರ್ ಮತ್ತು ಫಿಸ್ಟುಲಾ)",
    },
    badge: {
      en: "Core Department",
      kn: "ಪ್ರಮುಖ ವಿಭಾಗ",
    },
    isCore: true,
    shortDesc: {
      en: "Care for piles, fissure and fistula, including laser-assisted options based on clinical assessment, led by Dr. Mohammed Saquib Patel.",
      kn: "ಮೂಲವ್ಯಾಧಿ, ಫಿಶರ್ ಮತ್ತು ಫಿಸ್ಟುಲಾ ಆರೈಕೆ; ವೈದ್ಯಕೀಯ ಮೌಲ್ಯಮಾಪನದ ಆಧಾರದ ಮೇಲೆ ಲೇಸರ್ ನೆರವಿನ ಚಿಕಿತ್ಸಾ ಆಯ್ಕೆಗಳು, ಡಾ. ಮೊಹಮ್ಮದ್ ಸಾಕಿಬ್ ಪಟೇಲ್ ಅವರ ನೇತೃತ್ವದಲ್ಲಿ.",
    },
    mobileHomeDesc: {
      en: "Core laser proctology care",
      kn: "ಪ್ರಮುಖ ಲೇಸರ್ ಪ್ರಾಕ್ಟಾಲಜಿ ಆರೈಕೆ",
    },
    image: STITCH_IMAGES.laserHero,
    imageAlt: {
      en: "AI-generated concept image of a surgeon performing laser surgery with a laser handpiece and endoscopic monitor",
      kn: "ಲೇಸರ್ ಹ್ಯಾಂಡ್‌ಪೀಸ್ ಮತ್ತು ಎಂಡೋಸ್ಕೋಪಿಕ್ ಮಾನಿಟರ್ ಬಳಸಿ ಲೇಸರ್ ಶಸ್ತ್ರಚಿಕಿತ್ಸೆ ನಡೆಸುತ್ತಿರುವ ವೈದ್ಯರ AI-ರಚಿತ ಕಲ್ಪನಾ ಚಿತ್ರ",
    },
    icon: "surgical",
  },
  {
    slug: "urology",
    title: {
      en: "Urology",
      kn: "ಮೂತ್ರಶಾಸ್ತ್ರ ವಿಭಾಗ",
    },
    badge: {
      en: "By Appointment",
      kn: "ಅಪಾಯಿಂಟ್‌ಮೆಂಟ್ ಮೂಲಕ",
    },
    isCore: false,
    shortDesc: {
      en: "Urinary tract and urology consultations arranged with visiting specialists by appointment.",
      kn: "ಭೇಟಿ ನೀಡುವ ತಜ್ಞರೊಂದಿಗೆ ಅಪಾಯಿಂಟ್‌ಮೆಂಟ್ ಮೂಲಕ ಮೂತ್ರಾಂಗ ಮತ್ತು ಯುರಾಲಜಿ ಸಮಾಲೋಚನೆ.",
    },
    mobileHomeDesc: {
      en: "Visiting specialist by appointment",
      kn: "ಅಪಾಯಿಂಟ್‌ಮೆಂಟ್ ಮೂಲಕ ತಜ್ಞರ ಭೇಟಿ",
    },
    image: STITCH_IMAGES.heroCare,
    imageAlt: {
      en: "AI-generated concept image of the Healing Hands hospital exterior",
      kn: "ಹೀಲಿಂಗ್ ಹ್ಯಾಂಡ್ಸ್ ಆಸ್ಪತ್ರೆಯ ಹೊರನೋಟದ AI-ರಚಿತ ಕಲ್ಪನಾ ಚಿತ್ರ",
    },
    icon: "surgical",
  },
  {
    slug: "oral-and-maxillofacial-surgery",
    title: {
      en: "Oral and Maxillofacial Surgery",
      kn: "ಓರಲ್ ಮತ್ತು ಮ್ಯಾಕ್ಸಿಲ್ಲೋಫೇಶಿಯಲ್ ಶಸ್ತ್ರಚಿಕಿತ್ಸೆ",
    },
    badge: {
      en: "By Appointment",
      kn: "ಅಪಾಯಿಂಟ್‌ಮೆಂಟ್ ಮೂಲಕ",
    },
    isCore: false,
    shortDesc: {
      en: "Consultations for mouth, face and jaw concerns arranged with visiting oral and maxillofacial specialists by appointment.",
      kn: "ಬಾಯಿ, ಮುಖ ಮತ್ತು ದವಡೆ ಸಮಸ್ಯೆಗಳಿಗಾಗಿ ಭೇಟಿ ನೀಡುವ ಓರಲ್ ಮತ್ತು ಮ್ಯಾಕ್ಸಿಲ್ಲೋಫೇಶಿಯಲ್ ತಜ್ಞರ ಸಮಾಲೋಚನೆ, ಅಪಾಯಿಂಟ್‌ಮೆಂಟ್ ಮೂಲಕ.",
    },
    mobileHomeDesc: {
      en: "Visiting specialist by appointment",
      kn: "ಅಪಾಯಿಂಟ್‌ಮೆಂಟ್ ಮೂಲಕ ತಜ್ಞರ ಭೇಟಿ",
    },
    image: STITCH_IMAGES.heroCare,
    imageAlt: {
      en: "AI-generated concept image of the Healing Hands hospital exterior",
      kn: "ಹೀಲಿಂಗ್ ಹ್ಯಾಂಡ್ಸ್ ಆಸ್ಪತ್ರೆಯ ಹೊರನೋಟದ AI-ರಚಿತ ಕಲ್ಪನಾ ಚಿತ್ರ",
    },
    icon: "surgical",
  },
  {
    slug: "plastic-surgery",
    title: {
      en: "Plastic Surgery",
      kn: "ಪ್ಲಾಸ್ಟಿಕ್ ಶಸ್ತ್ರಚಿಕಿತ್ಸೆ",
    },
    badge: {
      en: "By Appointment",
      kn: "ಅಪಾಯಿಂಟ್‌ಮೆಂಟ್ ಮೂಲಕ",
    },
    isCore: false,
    shortDesc: {
      en: "Plastic surgery consultations arranged with visiting specialists by appointment.",
      kn: "ಭೇಟಿ ನೀಡುವ ತಜ್ಞರೊಂದಿಗೆ ಅಪಾಯಿಂಟ್‌ಮೆಂಟ್ ಮೂಲಕ ಪ್ಲಾಸ್ಟಿಕ್ ಶಸ್ತ್ರಚಿಕಿತ್ಸಾ ಸಮಾಲೋಚನೆ.",
    },
    mobileHomeDesc: {
      en: "Visiting specialist by appointment",
      kn: "ಅಪಾಯಿಂಟ್‌ಮೆಂಟ್ ಮೂಲಕ ತಜ್ಞರ ಭೇಟಿ",
    },
    image: STITCH_IMAGES.heroCare,
    imageAlt: {
      en: "AI-generated concept image of the Healing Hands hospital exterior",
      kn: "ಹೀಲಿಂಗ್ ಹ್ಯಾಂಡ್ಸ್ ಆಸ್ಪತ್ರೆಯ ಹೊರನೋಟದ AI-ರಚಿತ ಕಲ್ಪನಾ ಚಿತ್ರ",
    },
    icon: "surgical",
  },
];

const SPECIALITY_DIRECTORY_SLUGS = [
  "general-surgery",
  "laparoscopic-surgery",
  "laser-proctology",
  "gynaecology",
  "orthopaedics",
  "paediatrics",
  "general-medicine",
  "urology",
  "oral-and-maxillofacial-surgery",
  "plastic-surgery",
] as const;

/**
 * The approved public directory of hospital specialities, in display order.
 * Existing entries reuse the bilingual copy from `SPECIALITIES`; entries
 * without a published detail page come from `DIRECTORY_ONLY_SPECIALITIES`.
 */
export const SPECIALITY_DIRECTORY: SpecialityDirectoryItem[] =
  SPECIALITY_DIRECTORY_SLUGS.map((slug) => {
    const existing = SPECIALITIES.find((item) => item.slug === slug);
    if (existing) {
      return {
        slug: existing.slug,
        route: existing.route,
        title: existing.title,
        badge: existing.badge,
        isCore: existing.isCore,
        shortDesc: existing.shortDesc,
        mobileHomeDesc: existing.mobileHomeDesc,
        image: existing.image,
        imageAlt: existing.imageAlt,
        icon: existing.icon,
      };
    }

    const directoryOnly = DIRECTORY_ONLY_SPECIALITIES.find(
      (item) => item.slug === slug
    );
    if (!directoryOnly) {
      throw new Error(`Missing speciality directory entry for "${slug}"`);
    }
    return directoryOnly;
  });

export function getSpecialityBySlug(slug: string): SpecialityItem | undefined {
  return SPECIALITIES.find((item) => item.slug === slug);
}

/**
 * Specialities whose detail pages are published. Everything that lists
 * specialities (navigation, footer, directory, home and doctor pages) should
 * use this instead of `SPECIALITIES` so unpublished templates never leak.
 */
export const PUBLISHED_SPECIALITIES: SpecialityItem[] = SPECIALITIES.filter(
  (item) => isSpecialityPageEnabled(item.slug)
);

export function getPublishedSpecialityBySlug(
  slug: string
): SpecialityItem | undefined {
  const item = getSpecialityBySlug(slug);
  return item && isSpecialityPageEnabled(item.slug) ? item : undefined;
}
