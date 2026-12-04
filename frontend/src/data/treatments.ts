import { ROUTES, STITCH_IMAGES } from "../config/hospital";
import type { BilingualText } from "./i18n";

export interface SurgicalCategory {
  id: string;
  route: string;
  badge: BilingualText;
  hubBadge: BilingualText;
  title: BilingualText;
  homeDesc: BilingualText;
  mobileHomeDesc: BilingualText;
  hubDesc: BilingualText;
  image: string;
  imageAlt: string;
  accentBorderClass: string;
  badgeClass: string;
}

export const SURGICAL_CATEGORIES: SurgicalCategory[] = [
  {
    id: "laparoscopic",
    route: ROUTES.laparoscopic,
    badge: {
      en: "Minimally Invasive Technique",
      kn: "ಕನಿಷ್ಠ ಆಕ್ರಮಣಕಾರಿ ತಂತ್ರಜ್ಞಾನ",
    },
    hubBadge: {
      en: "Category A • Minimally Invasive",
      kn: "ವಿಭಾಗ A • ಕನಿಷ್ಠ ಆಕ್ರಮಣಕಾರಿ",
    },
    title: {
      en: "Laparoscopic Surgery",
      kn: "ಲ್ಯಾಪರೊಸ್ಕೋಪಿಕ್ ಶಸ್ತ್ರಚಿಕಿತ್ಸೆ",
    },
    homeDesc: {
      en: "Keyhole surgical approach using small incisions for abdominal and pelvic operations across General Surgery and Gynaecology, tailored to clinical evaluation.",
      kn: "ಸಾಮಾನ್ಯ ಶಸ್ತ್ರಚಿಕಿತ್ಸೆ ಮತ್ತು ಸ್ತ್ರೀರೋಗ ವಿಭಾಗಗಳಲ್ಲಿ ಸಣ್ಣ ಛೇದನಗಳ ಮೂಲಕ ನಡೆಸಲಾಗುವ ಕೀಹೋಲ್ ಶಸ್ತ್ರಚಿಕಿತ್ಸಾ ವಿಧಾನ.",
    },
    mobileHomeDesc: {
      en: "Keyhole surgery across General Surgery and Gynaecology tailored to clinical evaluation.",
      kn: "ವೈದ್ಯಕೀಯ ಮೌಲ್ಯಮಾಪನಕ್ಕೆ ಅನುಗುಣವಾಗಿ ಸಾಮಾನ್ಯ ಮತ್ತು ಸ್ತ್ರೀರೋಗ ಕೀಹೋಲ್ ಶಸ್ತ್ರಚಿಕಿತ್ಸೆ.",
    },
    hubDesc: {
      en: "Keyhole surgical techniques across General Surgery and Gynaecology tailored to clinical evaluation.",
      kn: "ಸಾಮಾನ್ಯ ಶಸ್ತ್ರಚಿಕಿತ್ಸೆ ಮತ್ತು ಸ್ತ್ರೀರೋಗ ವಿಭಾಗಗಳಲ್ಲಿ ಕೀಹೋಲ್ ಶಸ್ತ್ರಚಿಕಿತ್ಸಾ ತಂತ್ರಜ್ಞಾನಗಳು.",
    },
    image: STITCH_IMAGES.laparoscopic,
    imageAlt: "AI-generated concept image of laparoscopic surgery",
    accentBorderClass: "border-primary/20",
    badgeClass: "bg-primary-container text-on-primary-container",
  },
  {
    id: "laser-proctology",
    route: ROUTES.laserProctology,
    badge: {
      en: "Flagship Proctology",
      kn: "ಪ್ರಮುಖ ಪ್ರಾಕ್ಟಾಲಜಿ ವಿಭಾಗ",
    },
    hubBadge: {
      en: "Category B • Flagship",
      kn: "ವಿಭಾಗ B • ಪ್ರಮುಖ",
    },
    title: {
      en: "Laser Surgery & Proctology",
      kn: "ಲೇಸರ್ ಶಸ್ತ್ರಚಿಕಿತ್ಸೆ ಮತ್ತು ಪ್ರಾಕ್ಟಾಲಜಿ",
    },
    homeDesc: {
      en: "Structured anorectal care for piles (haemorrhoids), anal fissure, anal fistula, and pilonidal sinus—offering laser-assisted or conventional surgery where clinically appropriate.",
      kn: "ಮೂಲವ್ಯಾಧಿ, ಫಿಶರ್, ಫಿಸ್ಟುಲಾ ಮತ್ತು ಪೈಲೋನಿಡಲ್ ಸೈನಸ್‌ಗೆ ವೈದ್ಯಕೀಯ ಸೂಕ್ತತೆಯ ಆಧಾರದ ಮೇಲೆ ಲೇಸರ್ ಅಥವಾ ಸಾಂಪ್ರದಾಯಿಕ ಶಸ್ತ್ರಚಿಕಿತ್ಸೆ.",
    },
    mobileHomeDesc: {
      en: "Piles (haemorrhoids), anal fissure, anal fistula, and pilonidal sinus care where clinically appropriate.",
      kn: "ಮೂಲವ್ಯಾಧಿ, ಫಿಶರ್, ಫಿಸ್ಟುಲಾ ಮತ್ತು ಪೈಲೋನಿಡಲ್ ಸೈನಸ್‌ಗೆ ಸೂಕ್ತ ಲೇಸರ್ ಮತ್ತು ಶಸ್ತ್ರಚಿಕಿತ್ಸಾ ಆರೈಕೆ.",
    },
    hubDesc: {
      en: "Piles (Haemorrhoids), Anal Fissure, Anal Fistula, and Pilonidal Sinus care where clinically appropriate.",
      kn: "ಮೂಲವ್ಯಾಧಿ, ಫಿಶರ್, ಫಿಸ್ಟುಲಾ ಮತ್ತು ಪೈಲೋನಿಡಲ್ ಸೈನಸ್‌ಗೆ ಲೇಸರ್ ಮತ್ತು ಸಾಂಪ್ರದಾಯಿಕ ಚಿಕಿತ್ಸೆಗಳು.",
    },
    image: STITCH_IMAGES.laserSuite,
    imageAlt: "AI-generated concept image of minimally invasive surgery",
    accentBorderClass: "border-secondary/25",
    badgeClass: "bg-secondary-container text-on-secondary-container",
  },
];

export interface ProctologyCondition {
  id: string;
  number: string;
  title: BilingualText;
  description: BilingualText;
}

export const PROCTOLOGY_CONDITIONS: ProctologyCondition[] = [
  {
    id: "piles",
    number: "1",
    title: {
      en: "Piles (Haemorrhoids)",
      kn: "ಮೂಲವ್ಯಾಧಿ (ಪೈಲ್ಸ್)",
    },
    description: {
      en: "Painless bleeding or prolapse evaluated clinically. Laser haemorrhoidoplasty, banding, or conventional excision offered where appropriate.",
      kn: "ರಕ್ತಸ್ರಾವ ಅಥವಾ ಊತಕ್ಕೆ ವೈದ್ಯಕೀಯ ಮೌಲ್ಯಮಾಪನ. ಸೂಕ್ತವಾದಲ್ಲಿ ಲೇಸರ್ ಹೀಮರಾಯ್ಡೋಪ್ಲಾಸ್ಟಿ, ಬ್ಯಾಂಡಿಂಗ್ ಅಥವಾ ಸಾಂಪ್ರದಾಯಿಕ ಶಸ್ತ್ರಚಿಕಿತ್ಸೆ ನೀಡಲಾಗುತ್ತದೆ.",
    },
  },
  {
    id: "anal-fissure",
    number: "2",
    title: {
      en: "Anal Fissure",
      kn: "ಏನಲ್ ಫಿಶರ್",
    },
    description: {
      en: "Sharp pain during bowel movements. Acute cases managed medically; chronic cases offered sphincterotomy or laser-assisted release.",
      kn: "ಮಲವಿಸರ್ಜನೆಯ ಸಮಯದಲ್ಲಿ ತೀವ್ರ ನೋವು. ಆರಂಭಿಕ ಹಂತಕ್ಕೆ ಔಷಧೀಯ ಚಿಕಿತ್ಸೆ ಹಾಗೂ ದೀರ್ಘಕಾಲದ ಸಮಸ್ಯೆಗೆ ಸ್ಫಿಂಕ್ಟೆರೋಟಮಿ ಅಥವಾ ಲೇಸರ್ ಚಿಕಿತ್ಸೆ.",
    },
  },
  {
    id: "anal-fistula",
    number: "3",
    title: {
      en: "Anal Fistula",
      kn: "ಏನಲ್ ಫಿಸ್ಟುಲಾ (ಭಗಂದರ)",
    },
    description: {
      en: "Recurrent perianal discharge evaluated carefully. Laser fistula closure (FiLaC) or sphincter-preserving surgery selected by tract anatomy.",
      kn: "ಪದೇ ಪದೇ ಸ್ರಾವವಾಗುವ ಸಮಸ್ಯೆಗೆ ಎಚ್ಚರಿಕೆಯ ಮೌಲ್ಯಮಾಪನ. ಟ್ರ್ಯಾಕ್ಟ್ ರಚನೆಯ ಆಧಾರದ ಮೇಲೆ ಲೇಸರ್ ಫಿಸ್ಟುಲಾ (FiLaC) ಅಥವಾ ಸ್ಫಿಂಕ್ಟರ್-ಸಂರಕ್ಷಕ ಶಸ್ತ್ರಚಿಕಿತ್ಸೆ.",
    },
  },
  {
    id: "pilonidal-sinus",
    number: "4",
    title: {
      en: "Pilonidal Sinus",
      kn: "ಪೈಲೋನಿಡಲ್ ಸೈನಸ್",
    },
    description: {
      en: "Tailbone sinus swelling or drainage treated with abscess drainage, laser sinus ablation, or surgical excision.",
      kn: "ಬೆನ್ನುಮೂಳೆಯ ಕೆಳಭಾಗದಲ್ಲಿ ಊತ ಅಥವಾ ಸ್ರಾವಕ್ಕೆ ಕೀವು ತೆಗೆಯುವಿಕೆ, ಲೇಸರ್ ಸೈನಸ್ ಅಬ್ಲೇಶನ್ ಅಥವಾ ಶಸ್ತ್ರಚಿಕಿತ್ಸಾ ವಿಧಾನಗಳು.",
    },
  },
];
