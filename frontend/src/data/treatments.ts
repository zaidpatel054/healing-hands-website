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
  imageAlt: BilingualText;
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
    imageAlt: {
      en: "AI-generated concept image of laparoscopic surgery",
      kn: "ಲ್ಯಾಪರೊಸ್ಕೋಪಿಕ್ ಶಸ್ತ್ರಚಿಕಿತ್ಸೆಯ AI-ರಚಿತ ಕಲ್ಪನಾ ಚಿತ್ರ",
    },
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
    image: STITCH_IMAGES.laserHero,
    imageAlt: {
      en: "AI-generated concept image of a surgeon performing laser surgery with a laser handpiece and endoscopic monitor",
      kn: "ಲೇಸರ್ ಹ್ಯಾಂಡ್‌ಪೀಸ್ ಮತ್ತು ಎಂಡೋಸ್ಕೋಪಿಕ್ ಮಾನಿಟರ್ ಬಳಸಿ ಲೇಸರ್ ಶಸ್ತ್ರಚಿಕಿತ್ಸೆ ನಡೆಸುತ್ತಿರುವ ವೈದ್ಯರ AI-ರಚಿತ ಕಲ್ಪನಾ ಚಿತ್ರ",
    },
    accentBorderClass: "border-secondary/25",
    badgeClass: "bg-secondary-container text-on-secondary-container",
  },
];
