import { ROUTES } from "../config/hospital";
import type { BilingualText } from "./i18n";

/**
 * Page-specific content for /treatments/laser-proctology.
 *
 * Wording is deliberately conservative: it describes common proctology practice
 * and the general role of laser energy, but never promises an outcome, a
 * complication rate or that a specific technique is offered for every patient.
 * Suitability is always decided after clinical assessment.
 */

const t = (en: string, kn: string): BilingualText => ({ en, kn });

export const LP_IMAGES = {
  /** laser-hero: surgeon using a laser handpiece beside an endoscopic monitor. */
  hero: "/assets/optimized/laser-proctology/laser-hero-1672w.webp",
  piles:
    "/assets/optimized/illustrations/hh-005-piles-haemorrhoids-illustration-264w.jpg",
  fissure:
    "/assets/optimized/illustrations/hh-006-anal-fissure-illustration-294w.jpg",
  fistula:
    "/assets/optimized/illustrations/hh-007-anal-fistula-illustration-290w.jpg",
  pilonidal:
    "/assets/optimized/illustrations/hh-008-pilonidal-sinus-illustration-267w.jpg",
} as const;

export interface LaserCondition {
  id: string;
  name: BilingualText;
  summary: BilingualText;
  /** Options that may be discussed after assessment. */
  options: BilingualText[];
  image: string;
  width: number;
  height: number;
  imageAlt: BilingualText;
}

export const LP_CONDITIONS: LaserCondition[] = [
  {
    id: "piles",
    name: t("Piles (Haemorrhoids)", "ಮೂಲವ್ಯಾಧಿ (ಪೈಲ್ಸ್)"),
    summary: t(
      "Swollen veins in the lower rectum or around the anus that can cause bleeding, itching, discomfort or a lump that comes out during bowel movements.",
      "ಮಲವಿಸರ್ಜನೆಯ ಸಮಯದಲ್ಲಿ ರಕ್ತಸ್ರಾವ, ತುರಿಕೆ, ಅಸ್ವಸ್ಥತೆ ಅಥವಾ ಹೊರಬರುವ ಗಂಟಿನಂತಹ ಲಕ್ಷಣಗಳನ್ನು ಉಂಟುಮಾಡಬಹುದಾದ, ಗುದದ ಕೆಳಭಾಗದ ಊದಿದ ರಕ್ತನಾಳಗಳು.",
    ),
    options: [
      t("Dietary fibre, fluids and stool softeners", "ನಾರಿನ ಆಹಾರ, ದ್ರವ ಮತ್ತು ಮಲಮೃದುಕಾರಕಗಳು"),
      t("Office-based procedures such as banding", "ಬ್ಯಾಂಡಿಂಗ್‌ನಂತಹ ಹೊರರೋಗಿ ವಿಧಾನಗಳು"),
      t("Laser-assisted or conventional surgery", "ಲೇಸರ್ ಸಹಾಯದ ಅಥವಾ ಸಾಂಪ್ರದಾಯಿಕ ಶಸ್ತ್ರಚಿಕಿತ್ಸೆ"),
    ],
    image: LP_IMAGES.piles,
    width: 264,
    height: 185,
    imageAlt: t(
      "Illustration of internal and external piles",
      "ಒಳಗಿನ ಮತ್ತು ಹೊರಗಿನ ಮೂಲವ್ಯಾಧಿಯ ಚಿತ್ರಣ",
    ),
  },
  {
    id: "anal-fissure",
    name: t("Anal Fissure", "ಏನಲ್ ಫಿಶರ್"),
    summary: t(
      "A small tear in the lining of the anal canal, usually noticed as sharp pain during and after passing stool, sometimes with a little bright red bleeding.",
      "ಗುದನಾಳದ ಒಳಪದರದಲ್ಲಿ ಉಂಟಾಗುವ ಸಣ್ಣ ಸೀಳು. ಸಾಮಾನ್ಯವಾಗಿ ಮಲವಿಸರ್ಜನೆಯ ಸಮಯ ಮತ್ತು ನಂತರ ಚುಚ್ಚುವ ನೋವು, ಕೆಲವೊಮ್ಮೆ ಸ್ವಲ್ಪ ರಕ್ತಸ್ರಾವ ಕಾಣಿಸುತ್ತದೆ.",
    ),
    options: [
      t("Fibre, fluids and stool softeners", "ನಾರಿನ ಆಹಾರ, ದ್ರವ ಮತ್ತು ಮಲಮೃದುಕಾರಕಗಳು"),
      t("Medicated creams and ointments", "ಔಷಧೀಯ ಕ್ರೀಮ್ ಮತ್ತು ಲೇಪನಗಳು"),
      t("Procedures for a chronic fissure", "ದೀರ್ಘಕಾಲದ ಫಿಶರ್‌ಗೆ ಶಸ್ತ್ರಚಿಕಿತ್ಸಾ ವಿಧಾನಗಳು"),
    ],
    image: LP_IMAGES.fissure,
    width: 294,
    height: 158,
    imageAlt: t(
      "Illustration of an anal fissure at the anal canal",
      "ಗುದನಾಳದಲ್ಲಿ ಏನಲ್ ಫಿಶರ್‌ನ ಚಿತ್ರಣ",
    ),
  },
  {
    id: "anal-fistula",
    name: t("Anal Fistula", "ಏನಲ್ ಫಿಸ್ಟುಲಾ (ಭಗಂದರ)"),
    summary: t(
      "An abnormal tract between the anal canal and the skin near the anus, which may keep discharging or cause repeated swelling and pain.",
      "ಗುದನಾಳ ಮತ್ತು ಗುದದ ಸುತ್ತಲಿನ ಚರ್ಮದ ನಡುವೆ ಉಂಟಾಗುವ ಅಸಹಜ ಮಾರ್ಗ. ಇದರಿಂದ ಸ್ರಾವ ಮುಂದುವರಿಯಬಹುದು ಅಥವಾ ಪದೇ ಪದೇ ಊತ ಮತ್ತು ನೋವು ಉಂಟಾಗಬಹುದು.",
    ),
    options: [
      t("Assessment of the tract, sometimes with imaging", "ಕೆಲವೊಮ್ಮೆ ಇಮೇಜಿಂಗ್ ಸಹಿತ ಮಾರ್ಗದ ಮೌಲ್ಯಮಾಪನ"),
      t("Sphincter-preserving surgical techniques", "ಸ್ಫಿಂಕ್ಟರ್ ಸಂರಕ್ಷಿಸುವ ಶಸ್ತ್ರಚಿಕಿತ್ಸಾ ವಿಧಾನಗಳು"),
      t("Laser-assisted closure in selected tracts", "ಆಯ್ದ ಮಾರ್ಗಗಳಲ್ಲಿ ಲೇಸರ್ ಸಹಾಯದ ಮುಚ್ಚುವಿಕೆ"),
    ],
    image: LP_IMAGES.fistula,
    width: 290,
    height: 158,
    imageAlt: t(
      "Illustration of an anal fistula tract",
      "ಏನಲ್ ಫಿಸ್ಟುಲಾ ಮಾರ್ಗದ ಚಿತ್ರಣ",
    ),
  },
  {
    id: "pilonidal-sinus",
    name: t("Pilonidal Sinus", "ಪೈಲೋನಿಡಲ್ ಸೈನಸ್"),
    summary: t(
      "A small cavity or tunnel near the top of the buttock cleft that can become infected, causing swelling, discharge or pain when sitting.",
      "ಬೆನ್ನುಮೂಳೆಯ ಕೆಳಭಾಗ ಮತ್ತು ಗುದದ ನಡುವಿನ ಸೀಳಿನ ಬಳಿ ಉಂಟಾಗುವ ಸಣ್ಣ ಕುಹರ ಅಥವಾ ಮಾರ್ಗ. ಸೋಂಕು ತಗುಲಿದಾಗ ಊತ, ಸ್ರಾವ ಅಥವಾ ಕುಳಿತುಕೊಳ್ಳುವಾಗ ನೋವು ಉಂಟಾಗಬಹುದು.",
    ),
    options: [
      t("Drainage if an abscess has formed", "ಕೀವು ಸಂಗ್ರಹವಾಗಿದ್ದರೆ ತೆರವು ಮಾಡುವಿಕೆ"),
      t("Laser ablation of the sinus tract", "ಸೈನಸ್ ಮಾರ್ಗದ ಲೇಸರ್ ನಾಶ"),
      t("Excision with wound care planning", "ಗಾಯದ ಆರೈಕೆಯ ಯೋಜನೆಯೊಂದಿಗೆ ಶಸ್ತ್ರಚಿಕಿತ್ಸಾ ತೆಗೆಯುವಿಕೆ"),
    ],
    image: LP_IMAGES.pilonidal,
    width: 267,
    height: 158,
    imageAlt: t(
      "Illustration of a pilonidal sinus near the tailbone",
      "ಬೆನ್ನುಮೂಳೆಯ ಕೆಳಭಾಗದ ಬಳಿ ಪೈಲೋನಿಡಲ್ ಸೈನಸ್‌ನ ಚಿತ್ರಣ",
    ),
  },
];

export const LP_PROCEDURE_STEPS: { number: string; title: BilingualText; text: BilingualText }[] = [
  {
    number: "01",
    title: t("Assessment and planning", "ಮೌಲ್ಯಮಾಪನ ಮತ್ತು ಯೋಜನೆ"),
    text: t(
      "The surgeon examines the area, reviews your symptoms and medical history, and may ask for blood tests or imaging. The treatment options, including non-surgical ones, are discussed before anything is planned.",
      "ವೈದ್ಯರು ಪರೀಕ್ಷಿಸಿ, ನಿಮ್ಮ ಲಕ್ಷಣಗಳು ಮತ್ತು ವೈದ್ಯಕೀಯ ಇತಿಹಾಸವನ್ನು ಪರಿಶೀಲಿಸುತ್ತಾರೆ; ಅಗತ್ಯವಿದ್ದಲ್ಲಿ ರಕ್ತ ಪರೀಕ್ಷೆ ಅಥವಾ ಇಮೇಜಿಂಗ್ ಸೂಚಿಸಬಹುದು. ಯಾವುದೇ ನಿರ್ಧಾರಕ್ಕೂ ಮೊದಲು ಚಿಕಿತ್ಸಾ ಆಯ್ಕೆಗಳನ್ನು, ಶಸ್ತ್ರಚಿಕಿತ್ಸೆ ಅಲ್ಲದ ಆಯ್ಕೆಗಳ ಒಳಗೊಂಡು, ಚರ್ಚಿಸಲಾಗುತ್ತದೆ.",
    ),
  },
  {
    number: "02",
    title: t("Anaesthesia and preparation", "ಅರಿವಳಿಕೆ ಮತ್ತು ಸಿದ್ಧತೆ"),
    text: t(
      "The anaesthesia plan depends on the procedure and your health. Some proctology procedures are done under general anaesthesia, others with spinal or local anaesthesia. Fasting and medication instructions are given in advance.",
      "ಅರಿವಳಿಕೆಯ ಯೋಜನೆ ಕ್ರಿಯೆ ಮತ್ತು ನಿಮ್ಮ ಆರೋಗ್ಯವನ್ನು ಅವಲಂಬಿಸಿರುತ್ತದೆ. ಕೆಲವು ಪ್ರಾಕ್ಟಾಲಜಿ ಕ್ರಿಯೆಗಳು ಸಾಮಾನ್ಯ ಅರಿವಳಿಕೆಯಲ್ಲಿ, ಇನ್ನು ಕೆಲವು ಸ್ಪೈನಲ್ ಅಥವಾ ಸ್ಥಳೀಯ ಅರಿವಳಿಕೆಯಲ್ಲಿ ನಡೆಯುತ್ತವೆ. ಉಪವಾಸ ಮತ್ತು ಔಷಧಿ ಸೂಚನೆಗಳನ್ನು ಮೊದಲೇ ನೀಡಲಾಗುತ್ತದೆ.",
    ),
  },
  {
    number: "03",
    title: t("The laser-assisted step", "ಲೇಸರ್ ಸಹಾಯದ ಹಂತ"),
    text: t(
      "Where a laser is suitable, focused light energy is used to cut or seal tissue. Because the energy also helps to coagulate small blood vessels, there may be less bleeding during the procedure. The exact technique depends on the condition and its anatomy.",
      "ಲೇಸರ್ ಸೂಕ್ತವಾದ ಸಂದರ್ಭದಲ್ಲಿ, ಕೇಂದ್ರೀಕೃತ ಬೆಳಕಿನ ಶಕ್ತಿಯನ್ನು ಅಂಗಾಂಶವನ್ನು ಕತ್ತರಿಸಲು ಅಥವಾ ಮುಚ್ಚಲು ಬಳಸಲಾಗುತ್ತದೆ. ಈ ಶಕ್ತಿಯು ಸಣ್ಣ ರಕ್ತನಾಳಗಳನ್ನು ಹೆಪ್ಪುಗಟ್ಟಿಸಲು ಸಹಾಯ ಮಾಡುವುದರಿಂದ ಕ್ರಿಯೆಯ ಸಮಯದಲ್ಲಿ ರಕ್ತಸ್ರಾವ ಕಡಿಮೆಯಾಗಬಹುದು. ನಿಖರ ವಿಧಾನವು ಸಮಸ್ಯೆ ಮತ್ತು ಅದರ ರಚನೆಯನ್ನು ಅವಲಂಬಿಸಿರುತ್ತದೆ.",
    ),
  },
  {
    number: "04",
    title: t("Completion and discharge planning", "ಪೂರ್ಣಗೊಳಿಸುವಿಕೆ ಮತ್ತು ಡಿಸ್ಚಾರ್ಜ್ ಯೋಜನೆ"),
    text: t(
      "After the procedure the team checks how you have recovered from anaesthesia, explains wound care and pain relief, and plans your follow-up. Whether you go home the same day or stay overnight depends on the procedure and your recovery.",
      "ಕ್ರಿಯೆಯ ನಂತರ ಅರಿವಳಿಕೆಯಿಂದ ನೀವು ಚೇತರಿಸಿಕೊಂಡಿರುವುದನ್ನು ತಂಡ ಪರಿಶೀಲಿಸಿ, ಗಾಯದ ಆರೈಕೆ ಮತ್ತು ನೋವಿನ ನಿವಾರಣೆಯನ್ನು ವಿವರಿಸಿ, ಮುಂದಿನ ಭೇಟಿಯನ್ನು ಯೋಜಿಸುತ್ತದೆ. ಅದೇ ದಿನ ಮನೆಗೆ ಹೋಗುವುದು ಅಥವಾ ರಾತ್ರಿ ಉಳಿಯುವುದು ಕ್ರಿಯೆ ಮತ್ತು ನಿಮ್ಮ ಚೇತರಿಕೆಯನ್ನು ಅವಲಂಬಿಸಿರುತ್ತದೆ.",
    ),
  },
];

export const LP_COMPARISON_ROWS: { label: BilingualText; laser: BilingualText; conventional: BilingualText }[] = [
  {
    label: t("How the tissue is divided", "ಅಂಗಾಂಶವನ್ನು ವಿಭಜಿಸುವ ವಿಧಾನ"),
    laser: t("Focused light energy seals as it divides", "ಕೇಂದ್ರೀಕೃತ ಬೆಳಕಿನ ಶಕ್ತಿ ವಿಭಜಿಸುವಾಗ ಮುಚ್ಚುತ್ತದೆ"),
    conventional: t("Scalpel or electrosurgical excision", "ಸ್ಕಾಲ್ಪೆಲ್ ಅಥವಾ ಎಲೆಕ್ಟ್ರೋಸರ್ಜಿಕಲ್ ಕತ್ತರಿಸುವಿಕೆ"),
  },
  {
    label: t("Bleeding during the procedure", "ಕ್ರಿಯೆಯ ಸಮಯದ ರಕ್ತಸ್ರಾವ"),
    laser: t("May be less, as small vessels are sealed", "ಸಣ್ಣ ರಕ್ತನಾಳಗಳು ಮುಚ್ಚುವುದರಿಂದ ಕಡಿಮೆಯಾಗಬಹುದು"),
    conventional: t("Bleeding is managed as it occurs", "ಉಂಟಾದಂತೆ ರಕ್ತಸ್ರಾವವನ್ನು ನಿಯಂತ್ರಿಸಲಾಗುತ್ತದೆ"),
  },
  {
    label: t("Wound size", "ಗಾಯದ ಗಾತ್ರ"),
    laser: t("Small entry points for selected techniques", "ಆಯ್ದ ವಿಧಾನಗಳಿಗೆ ಸಣ್ಣ ಪ್ರವೇಶ ಬಿಂದುಗಳು"),
    conventional: t("Depends on how much tissue is removed", "ಎಷ್ಟು ಅಂಗಾಂಶ ತೆಗೆಯಲಾಗುತ್ತದೆ ಎಂಬುದನ್ನು ಅವಲಂಬಿಸಿದೆ"),
  },
  {
    label: t("Pain after the procedure", "ಕ್ರಿಯೆಯ ನಂತರದ ನೋವು"),
    laser: t("Varies; some patients report less discomfort", "ಬದಲಾಗುತ್ತದೆ; ಕೆಲವರಿಗೆ ಕಡಿಮೆ ಅಸ್ವಸ್ಥತೆ"),
    conventional: t("Varies with the procedure and the wound", "ಕ್ರಿಯೆ ಮತ್ತು ಗಾಯವನ್ನು ಅವಲಂಬಿಸಿ ಬದಲಾಗುತ್ತದೆ"),
  },
  {
    label: t("Hospital stay", "ಆಸ್ಪತ್ರೆ ವಾಸ"),
    laser: t("May be shorter for some procedures", "ಕೆಲವು ಕ್ರಿಯೆಗಳಿಗೆ ಕಡಿಮೆಯಾಗಬಹುದು"),
    conventional: t("Depends on the procedure and recovery", "ಕ್ರಿಯೆ ಮತ್ತು ಚೇತರಿಕೆಯನ್ನು ಅವಲಂಬಿಸಿದೆ"),
  },
  {
    label: t("Suitability", "ಸೂಕ್ತತೆ"),
    laser: t("Selected cases only, decided after assessment", "ಮೌಲ್ಯಮಾಪನದ ನಂತರ ನಿರ್ಧರಿಸುವ ಆಯ್ದ ಪ್ರಕರಣಗಳಿಗೆ ಮಾತ್ರ"),
    conventional: t("Remains necessary for many cases", "ಅನೇಕ ಪ್ರಕರಣಗಳಿಗೆ ಇನ್ನೂ ಅಗತ್ಯ"),
  },
];

export const LP_BENEFITS: { title: BilingualText; text: BilingualText }[] = [
  {
    title: t("Sealing of small vessels", "ಸಣ್ಣ ರಕ್ತನಾಳಗಳ ಮುಚ್ಚುವಿಕೆ"),
    text: t(
      "Laser energy can coagulate small blood vessels as it works, which may reduce bleeding during selected procedures.",
      "ಲೇಸರ್ ಶಕ್ತಿಯು ಸಣ್ಣ ರಕ್ತನಾಳಗಳನ್ನು ಹೆಪ್ಪುಗಟ್ಟಿಸಬಹುದು; ಇದರಿಂದ ಆಯ್ದ ಕ್ರಿಯೆಗಳಲ್ಲಿ ರಕ್ತಸ್ರಾವ ಕಡಿಮೆಯಾಗಬಹುದು.",
    ),
  },
  {
    title: t("Smaller entry points", "ಸಣ್ಣ ಪ್ರವೇಶ ಬಿಂದುಗಳು"),
    text: t(
      "Some laser techniques work through small openings rather than a larger excision, depending on the condition.",
      "ಕೆಲವು ಲೇಸರ್ ವಿಧಾನಗಳು ದೊಡ್ಡ ಕತ್ತರಿಸುವಿಕೆಗೆ ಬದಲಾಗಿ ಸಣ್ಣ ರಂಧ್ರಗಳ ಮೂಲಕ ಕೆಲಸ ಮಾಡುತ್ತವೆ; ಇದು ಸಮಸ್ಯೆಯನ್ನು ಅವಲಂಬಿಸಿದೆ.",
    ),
  },
  {
    title: t("Precision", "ನಿಖರತೆ"),
    text: t(
      "The energy can be directed at a small area, which helps the surgeon work precisely around delicate structures.",
      "ಶಕ್ತಿಯನ್ನು ಸಣ್ಣ ಭಾಗಕ್ಕೆ ಕೇಂದ್ರೀಕರಿಸಬಹುದು; ಇದು ಸೂಕ್ಷ್ಮ ರಚನೆಗಳ ಸುತ್ತ ನಿಖರವಾಗಿ ಕೆಲಸ ಮಾಡಲು ಸಹಾಯ ಮಾಡುತ್ತದೆ.",
    ),
  },
  {
    title: t("May support earlier discharge", "ಬೇಗ ಡಿಸ್ಚಾರ್ಜ್‌ಗೆ ಸಹಾಯ"),
    text: t(
      "For some suitable procedures, a shorter hospital stay may be possible. This is decided by your team, not guaranteed.",
      "ಕೆಲವು ಸೂಕ್ತ ಕ್ರಿಯೆಗಳಿಗೆ ಕಡಿಮೆ ಆಸ್ಪತ್ರೆ ವಾಸ ಸಾಧ್ಯವಾಗಬಹುದು. ಇದನ್ನು ನಿಮ್ಮ ತಂಡ ನಿರ್ಧರಿಸುತ್ತದೆ; ಖಾತರಿಯಿಲ್ಲ.",
    ),
  },
  {
    title: t("Recovery varies by person", "ಚೇತರಿಕೆ ವ್ಯಕ್ತಿಗನುಗುಣ"),
    text: t(
      "Return to work and normal activity depends on the procedure, your job and how you heal. Your surgeon will advise what is realistic for you.",
      "ಕೆಲಸ ಮತ್ತು ಸಾಮಾನ್ಯ ಚಟುವಟಿಕೆಗೆ ಮರಳುವುದು ಕ್ರಿಯೆ, ನಿಮ್ಮ ಕೆಲಸ ಮತ್ತು ಗುಣವಾಗುವಿಕೆಯನ್ನು ಅವಲಂಬಿಸಿದೆ. ನಿಮಗೆ ಸಾಧ್ಯವಾದುದನ್ನು ವೈದ್ಯರು ಸೂಚಿಸುತ್ತಾರೆ.",
    ),
  },
];

export const LP_RISKS: BilingualText[] = [
  t("Bleeding after the procedure", "ಕ್ರಿಯೆಯ ನಂತರ ರಕ್ತಸ್ರಾವ"),
  t("Wound or tract infection", "ಗಾಯ ಅಥವಾ ಮಾರ್ಗದ ಸೋಂಕು"),
  t("Slow healing of the wound", "ಗಾಯ ನಿಧಾನವಾಗಿ ಗುಣವಾಗುವುದು"),
  t("Recurrence of the condition", "ಸಮಸ್ಯೆ ಪುನಃ ಕಾಣಿಸಿಕೊಳ್ಳುವುದು"),
  t("Narrowing at the treated area", "ಚಿಕಿತ್ಸೆ ಪಡೆದ ಭಾಗದಲ್ಲಿ ಸಂಕುಚನ"),
  t("Changes in bowel control, rare and discussed before fistula surgery", "ಮಲ ನಿಯಂತ್ರಣದಲ್ಲಿ ಬದಲಾವಣೆ; ಅಪರೂಪ, ಫಿಸ್ಟುಲಾ ಶಸ್ತ್ರಚಿಕಿತ್ಸೆಗೆ ಮೊದಲು ಚರ್ಚಿಸಲಾಗುತ್ತದೆ"),
  t("Anaesthesia-related risks", "ಅರಿವಳಿಕೆಗೆ ಸಂಬಂಧಿಸಿದ ಅಪಾಯಗಳು"),
  t("A change to conventional surgery if it is safer", "ಸುರಕ್ಷಿತವಾದಲ್ಲಿ ಸಾಂಪ್ರದಾಯಿಕ ಶಸ್ತ್ರಚಿಕಿತ್ಸೆಗೆ ಬದಲಾವಣೆ"),
];

export const LP_MYTHS: { myth: BilingualText; fact: BilingualText }[] = [
  {
    myth: t("Laser treatment is painless.", "ಲೇಸರ್ ಚಿಕಿತ್ಸೆಯಲ್ಲಿ ನೋವಿಲ್ಲ."),
    fact: t(
      "Anaesthesia is used during the procedure, and some discomfort, swelling or soreness afterwards is common. Pain relief is planned with you.",
      "ಕ್ರಿಯೆಯ ಸಮಯದಲ್ಲಿ ಅರಿವಳಿಕೆ ಬಳಸಲಾಗುತ್ತದೆ; ನಂತರ ಸ್ವಲ್ಪ ಅಸ್ವಸ್ಥತೆ, ಊತ ಅಥವಾ ನೋವು ಸಾಮಾನ್ಯ. ನೋವಿನ ನಿವಾರಣೆಯನ್ನು ನಿಮ್ಮೊಂದಿಗೆ ಯೋಜಿಸಲಾಗುತ್ತದೆ.",
    ),
  },
  {
    myth: t("Laser means the problem cannot come back.", "ಲೇಸರ್ ಚಿಕಿತ್ಸೆಯ ನಂತರ ಸಮಸ್ಯೆ ಮತ್ತೆ ಬರುವುದಿಲ್ಲ."),
    fact: t(
      "Recurrence is possible after any treatment for piles, fissure, fistula or pilonidal sinus. Bowel habits, healing and the original condition all play a part.",
      "ಮೂಲವ್ಯಾಧಿ, ಫಿಶರ್, ಫಿಸ್ಟುಲಾ ಅಥವಾ ಪೈಲೋನಿಡಲ್ ಸೈನಸ್‌ಗೆ ಯಾವುದೇ ಚಿಕಿತ್ಸೆಯ ನಂತರವೂ ಸಮಸ್ಯೆ ಪುನಃ ಬರಬಹುದು. ಮಲದ ಅಭ್ಯಾಸ, ಗುಣವಾಗುವಿಕೆ ಮತ್ತು ಮೂಲ ಸಮಸ್ಯೆ ಇದರಲ್ಲಿ ಪಾತ್ರ ವಹಿಸುತ್ತವೆ.",
    ),
  },
  {
    myth: t("Laser is always better than conventional surgery.", "ಲೇಸರ್ ಯಾವಾಗಲೂ ಸಾಂಪ್ರದಾಯಿಕ ಶಸ್ತ್ರಚಿಕಿತ್ಸೆಗಿಂತ ಉತ್ತಮ."),
    fact: t(
      "The right technique depends on the condition, its size and position, previous surgery and the tissue involved. Conventional surgery remains the safer choice in some cases.",
      "ಸರಿಯಾದ ವಿಧಾನವು ಸಮಸ್ಯೆ, ಅದರ ಗಾತ್ರ ಮತ್ತು ಸ್ಥಾನ, ಹಿಂದಿನ ಶಸ್ತ್ರಚಿಕಿತ್ಸೆ ಮತ್ತು ಸಂಬಂಧಿತ ಅಂಗಾಂಶವನ್ನು ಅವಲಂಬಿಸಿದೆ. ಕೆಲವು ಸಂದರ್ಭಗಳಲ್ಲಿ ಸಾಂಪ್ರದಾಯಿಕ ಶಸ್ತ್ರಚಿಕಿತ್ಸೆಯೇ ಸುರಕ್ಷಿತ ಆಯ್ಕೆಯಾಗಿರುತ್ತದೆ.",
    ),
  },
  {
    myth: t("Every case of piles needs surgery.", "ಪ್ರತಿ ಮೂಲವ್ಯಾಧಿಗೂ ಶಸ್ತ್ರಚಿಕಿತ್ಸೆ ಬೇಕು."),
    fact: t(
      "Many people improve with fibre, fluids, stool softeners and treating constipation. Procedures are considered when symptoms persist or are troublesome.",
      "ಅನೇಕರಿಗೆ ನಾರಿನ ಆಹಾರ, ದ್ರವ, ಮಲಮೃದುಕಾರಕಗಳು ಮತ್ತು ಮಲಬದ್ಧತೆಯ ಚಿಕಿತ್ಸೆಯಿಂದ ಉಪಶಮನ ಸಿಗುತ್ತದೆ. ಲಕ್ಷಣಗಳು ಮುಂದುವರಿದರೆ ಅಥವಾ ತೊಂದರೆಯಾದರೆ ಮಾತ್ರ ವಿಧಾನಗಳನ್ನು ಪರಿಗಣಿಸಲಾಗುತ್ತದೆ.",
    ),
  },
  {
    myth: t("This is a cosmetic procedure.", "ಇದು ಸೌಂದರ್ಯಕ್ಕೆ ಸಂಬಂಧಿಸಿದ ಚಿಕಿತ್ಸೆ."),
    fact: t(
      "Proctology treatment is medical. It is offered for symptoms such as bleeding, pain, discharge or prolapse, not for appearance.",
      "ಪ್ರಾಕ್ಟಾಲಜಿ ಚಿಕಿತ್ಸೆ ವೈದ್ಯಕೀಯವಾದದ್ದು. ರಕ್ತಸ್ರಾವ, ನೋವು, ಸ್ರಾವ ಅಥವಾ ಹೊರಬರುವಿಕೆಯಂತಹ ಲಕ್ಷಣಗಳಿಗೆ ಇದನ್ನು ನೀಡಲಾಗುತ್ತದೆ, ನೋಟಕ್ಕಲ್ಲ.",
    ),
  },
  {
    myth: t("You can return to work the next day.", "ಮರುದಿನವೇ ಕೆಲಸಕ್ಕೆ ಹೋಗಬಹುದು."),
    fact: t(
      "Return to work depends on the procedure, your job and your healing. Your surgeon will give you an individual timeline.",
      "ಕೆಲಸಕ್ಕೆ ಮರಳುವುದು ಕ್ರಿಯೆ, ನಿಮ್ಮ ಉದ್ಯೋಗ ಮತ್ತು ಗುಣವಾಗುವಿಕೆಯನ್ನು ಅವಲಂಬಿಸಿದೆ. ನಿಮ್ಮ ವೈದ್ಯರು ವೈಯಕ್ತಿಕ ಸಮಯಾವಧಿಯನ್ನು ನೀಡುತ್ತಾರೆ.",
    ),
  },
];

export const LP_PREPARATION: BilingualText[] = [
  t(
    "Tell the team about every medicine you take, especially blood thinners, diabetes medicines and any supplements.",
    "ನೀವು ತೆಗೆದುಕೊಳ್ಳುವ ಎಲ್ಲಾ ಔಷಧಿಗಳ ಬಗ್ಗೆ, ವಿಶೇಷವಾಗಿ ರಕ್ತ ತೆಳುಗೊಳಿಸುವ ಔಷಧಿ, ಮಧುಮೇಹ ಔಷಧಿ ಮತ್ತು ಯಾವುದೇ ಪೂರಕಗಳ ಬಗ್ಗೆ ತಂಡಕ್ಕೆ ತಿಳಿಸಿ.",
  ),
  t(
    "Follow the fasting instructions given before anaesthesia exactly.",
    "ಅರಿವಳಿಕೆಗೆ ಮೊದಲು ನೀಡಿದ ಉಪವಾಸ ಸೂಚನೆಗಳನ್ನು ನಿಖರವಾಗಿ ಪಾಲಿಸಿ.",
  ),
  t(
    "Arrange for someone to accompany you home, as you may feel drowsy after anaesthesia.",
    "ಅರಿವಳಿಕೆಯ ನಂತರ ಮೈಗಳ್ಳತೆ ಅನಿಸಬಹುದು; ಹಾಗಾಗಿ ಮನೆಗೆ ಕರೆದುಕೊಂಡು ಹೋಗಲು ಒಬ್ಬರನ್ನು ಏರ್ಪಡಿಸಿ.",
  ),
  t(
    "Bring previous prescriptions, reports and any imaging you already have.",
    "ಹಿಂದಿನ ಪ್ರಿಸ್ಕ್ರಿಪ್ಷನ್, ವರದಿಗಳು ಮತ್ತು ಇರುವ ಇಮೇಜಿಂಗ್ ವರದಿಗಳನ್ನು ತನ್ನಿ.",
  ),
  t(
    "Ask about bowel preparation or a shave if the team has advised one.",
    "ತಂಡ ಸೂಚಿಸಿದ್ದರೆ ಕರುಳಿನ ಸಿದ್ಧತೆ ಅಥವಾ ಕ್ಷೌರದ ಬಗ್ಗೆ ಕೇಳಿ.",
  ),
];

export const LP_RECOVERY: { title: BilingualText; text: BilingualText }[] = [
  {
    title: t("Medicines and stool softeners", "ಔಷಧಿ ಮತ್ತು ಮಲಮೃದುಕಾರಕ"),
    text: t(
      "Take prescribed medicines as directed. Stool softeners are often advised so that passing stool is comfortable.",
      "ಸೂಚಿಸಿದ ಔಷಧಿಗಳನ್ನು ನಿರ್ದೇಶಿಸಿದಂತೆ ತೆಗೆದುಕೊಳ್ಳಿ. ಮಲವಿಸರ್ಜನೆ ಆರಾಮದಾಯಕವಾಗಲು ಮಲಮೃದುಕಾರಕಗಳನ್ನು ಸಾಮಾನ್ಯವಾಗಿ ಸೂಚಿಸಲಾಗುತ್ತದೆ.",
    ),
  },
  {
    title: t("Keep the area clean and dry", "ಭಾಗವನ್ನು ಶುಚಿಯಾಗಿ ಮತ್ತು ಒಣಗಿಸಿ ಇರಿಸಿ"),
    text: t(
      "Follow the hygiene and dressing instructions given to you. Report increasing redness, swelling or discharge.",
      "ನೀಡಿದ ಸ್ವಚ್ಛತೆ ಮತ್ತು ಗಾಯದ ಆರೈಕೆ ಸೂಚನೆಗಳನ್ನು ಪಾಲಿಸಿ. ಕೆಂಪು, ಊತ ಅಥವಾ ಸ್ರಾವ ಹೆಚ್ಚಾದರೆ ತಿಳಿಸಿ.",
    ),
  },
  {
    title: t("Avoid straining", "ಒತ್ತಡ ಹಾಕುವುದನ್ನು ತಪ್ಪಿಸಿ"),
    text: t(
      "Fibre and fluids help prevent constipation. Avoid heavy lifting and prolonged straining until your surgeon allows it.",
      "ನಾರಿನ ಆಹಾರ ಮತ್ತು ದ್ರವಗಳು ಮಲಬದ್ಧತೆಯನ್ನು ತಡೆಯಲು ಸಹಾಯ ಮಾಡುತ್ತವೆ. ವೈದ್ಯರು ಅನುಮತಿ ನೀಡುವವರೆಗೆ ಭಾರ ಎತ್ತುವುದು ಮತ್ತು ಹೆಚ್ಚು ಒತ್ತಡ ಹಾಕುವುದನ್ನು ತಪ್ಪಿಸಿ.",
    ),
  },
  {
    title: t("Watch for warning signs", "ಎಚ್ಚರಿಕೆಯ ಲಕ್ಷಣಗಳನ್ನು ಗಮನಿಸಿ"),
    text: t(
      "Seek medical advice for heavy bleeding, fever, severe pain, inability to pass urine or stool, or foul-smelling discharge.",
      "ಹೆಚ್ಚು ರಕ್ತಸ್ರಾವ, ಜ್ವರ, ತೀವ್ರ ನೋವು, ಮೂತ್ರ ಅಥವಾ ಮಲ ವಿಸರ್ಜಿಸಲು ಸಾಧ್ಯವಾಗದಿರುವುದು, ಅಥವಾ ದುರ್ವಾಸನೆಯ ಸ್ರಾವ ಕಂಡುಬಂದರೆ ವೈದ್ಯಕೀಯ ಸಲಹೆ ಪಡೆಯಿರಿ.",
    ),
  },
  {
    title: t("Follow-up appointment", "ಮುಂದಿನ ಭೇಟಿ"),
    text: t(
      "Attend follow-up so the team can check healing. Bring any questions about diet, work or activity with you.",
      "ಗುಣವಾಗುವಿಕೆಯನ್ನು ಪರಿಶೀಲಿಸಲು ತಂಡಕ್ಕೆ ಅವಕಾಶ ನೀಡಲು ಮುಂದಿನ ಭೇಟಿಗೆ ಬನ್ನಿ. ಆಹಾರ, ಕೆಲಸ ಅಥವಾ ಚಟುವಟಿಕೆ ಬಗ್ಗೆ ನಿಮ್ಮ ಪ್ರಶ್ನೆಗಳನ್ನು ತನ್ನಿ.",
    ),
  },
];

export const LP_FAQS: { id: string; question: BilingualText; answer: BilingualText }[] = [
  {
    id: "lp-safe",
    question: t(
      "Is laser treatment safe for piles and fissures?",
      "ಮೂಲವ್ಯಾಧಿ ಮತ್ತು ಫಿಶರ್‌ಗೆ ಲೇಸರ್ ಚಿಕಿತ್ಸೆ ಸುರಕ್ಷಿತವೇ?",
    ),
    answer: t(
      "Laser techniques are used in selected proctology procedures, and every procedure has risks. Your surgeon will assess the condition, explain the expected benefits and risks, and discuss whether a laser approach or conventional surgery is more appropriate for you.",
      "ಆಯ್ದ ಪ್ರಾಕ್ಟಾಲಜಿ ಕ್ರಿಯೆಗಳಲ್ಲಿ ಲೇಸರ್ ತಂತ್ರಗಳನ್ನು ಬಳಸಲಾಗುತ್ತದೆ; ಪ್ರತಿ ಕ್ರಿಯೆಗೂ ಅಪಾಯಗಳಿರುತ್ತವೆ. ನಿಮ್ಮ ವೈದ್ಯರು ಸ್ಥಿತಿಯನ್ನು ಪರೀಕ್ಷಿಸಿ, ನಿರೀಕ್ಷಿತ ಪ್ರಯೋಜನಗಳು ಮತ್ತು ಅಪಾಯಗಳನ್ನು ವಿವರಿಸಿ, ಲೇಸರ್ ವಿಧಾನ ಅಥವಾ ಸಾಂಪ್ರದಾಯಿಕ ಶಸ್ತ್ರಚಿಕಿತ್ಸೆ ನಿಮಗೆ ಹೆಚ್ಚು ಸೂಕ್ತವೇ ಎಂದು ಚರ್ಚಿಸುತ್ತಾರೆ.",
    ),
  },
  {
    id: "lp-pain",
    question: t(
      "Will the procedure be painful?",
      "ಕ್ರಿಯೆಯಲ್ಲಿ ನೋವು ಆಗುತ್ತದೆಯೇ?",
    ),
    answer: t(
      "The procedure itself is carried out under anaesthesia, so you should not feel pain during it. Afterwards, some soreness, swelling or discomfort is common and is managed with prescribed pain relief and stool softeners.",
      "ಕ್ರಿಯೆಯನ್ನು ಅರಿವಳಿಕೆಯಲ್ಲಿ ನಡೆಸಲಾಗುತ್ತದೆ, ಆದ್ದರಿಂದ ಕ್ರಿಯೆಯ ಸಮಯದಲ್ಲಿ ನೋವು ಅನಿಸಬಾರದು. ನಂತರ ಸ್ವಲ್ಪ ನೋವು, ಊತ ಅಥವಾ ಅಸ್ವಸ್ಥತೆ ಸಾಮಾನ್ಯ; ಇದನ್ನು ಸೂಚಿಸಿದ ನೋವಿನಿವಾರಕ ಮತ್ತು ಮಲ ಮೃದುಗೊಳಿಸುವ ಔಷಧಿಗಳಿಂದ ನಿರ್ವಹಿಸಲಾಗುತ್ತದೆ.",
    ),
  },
  {
    id: "lp-duration",
    question: t(
      "How long does the procedure take, and will I stay overnight?",
      "ಕ್ರಿಯೆಗೆ ಎಷ್ಟು ಸಮಯ ತೆಗೆದುಕೊಳ್ಳುತ್ತದೆ, ರಾತ್ರಿ ಉಳಿಯಬೇಕೇ?",
    ),
    answer: t(
      "Duration varies with the condition and technique. Some procedures are day-care, while others may need an overnight stay. Your surgeon will tell you what to expect for your specific procedure.",
      "ಅವಧಿ ಸ್ಥಿತಿ ಮತ್ತು ತಂತ್ರವನ್ನು ಅವಲಂಬಿಸಿ ಬದಲಾಗುತ್ತದೆ. ಕೆಲವು ಕ್ರಿಯೆಗಳು ದಿನದ ಆರೈಕೆಯಲ್ಲಿ ಮುಗಿಯುತ್ತವೆ, ಇನ್ನು ಕೆಲವಕ್ಕೆ ರಾತ್ರಿ ಉಳಿಯುವಿಕೆ ಅಗತ್ಯವಾಗಬಹುದು. ನಿಮ್ಮ ನಿರ್ದಿಷ್ಟ ಕ್ರಿಯೆಗೆ ಏನನ್ನು ನಿರೀಕ್ಷಿಸಬೇಕು ಎಂದು ನಿಮ್ಮ ವೈದ್ಯರು ತಿಳಿಸುತ್ತಾರೆ.",
    ),
  },
  {
    id: "lp-recurrence",
    question: t(
      "Can the problem come back after laser treatment?",
      "ಲೇಸರ್ ಚಿಕಿತ್ಸೆಯ ನಂತರ ಸಮಸ್ಯೆ ಮತ್ತೆ ಬರಬಹುದೇ?",
    ),
    answer: t(
      "Yes, recurrence is possible with any treatment for piles, fissure, fistula or pilonidal sinus. Constipation, straining, healing and the original condition all influence the risk, which is why follow-up and bowel habits matter.",
      "ಹೌದು, ಮೂಲವ್ಯಾಧಿ, ಫಿಶರ್, ಫಿಸ್ಟುಲಾ ಅಥವಾ ಪೈಲೋನಿಡಲ್ ಸೈನಸ್‌ಗೆ ಯಾವುದೇ ಚಿಕಿತ್ಸೆಯ ನಂತರ ಮರುಕಳಿಸುವ ಸಾಧ್ಯತೆ ಇರುತ್ತದೆ. ಮಲಬದ್ಧತೆ, ಒತ್ತಡ, ಗುಣವಾಗುವಿಕೆ ಮತ್ತು ಮೂಲ ಸ್ಥಿತಿ — ಇವೆಲ್ಲ ಅಪಾಯದ ಮೇಲೆ ಪರಿಣಾಮ ಬೀರುತ್ತವೆ; ಆದ್ದರಿಂದ ಮುಂದಿನ ಭೇಟಿ ಮತ್ತು ಮಲ ವಿಸರ್ಜನೆಯ ಅಭ್ಯಾಸಗಳು ಮುಖ್ಯ.",
    ),
  },
  {
    id: "lp-suitability",
    question: t(
      "Can every case be treated with a laser?",
      "ಎಲ್ಲಾ ಪ್ರಕರಣಗಳನ್ನೂ ಲೇಸರ್‌ನಿಂದ ಚಿಕಿತ್ಸಿಸಬಹುದೇ?",
    ),
    answer: t(
      "No. Suitability depends on the diagnosis, the size and position of the problem, previous surgery and the surrounding tissue. Conventional surgery remains the safer option in some situations.",
      "ಇಲ್ಲ. ಸೂಕ್ತತೆಯು ರೋಗನಿರ್ಣಯ, ಸಮಸ್ಯೆಯ ಗಾತ್ರ ಮತ್ತು ಸ್ಥಾನ, ಹಿಂದಿನ ಶಸ್ತ್ರಚಿಕಿತ್ಸೆ ಮತ್ತು ಸುತ್ತಮುತ್ತಲಿನ ಅಂಗಾಂಶವನ್ನು ಅವಲಂಬಿಸಿರುತ್ತದೆ. ಕೆಲವು ಸಂದರ್ಭಗಳಲ್ಲಿ ಸಾಂಪ್ರದಾಯಿಕ ಶಸ್ತ್ರಚಿಕಿತ್ಸೆಯೇ ಸುರಕ್ಷಿತ ಆಯ್ಕೆಯಾಗಿರುತ್ತದೆ.",
    ),
  },
  {
    id: "lp-difference",
    question: t(
      "What is the difference between laser and conventional surgery?",
      "ಲೇಸರ್ ಮತ್ತು ಸಾಂಪ್ರದಾಯಿಕ ಶಸ್ತ್ರಚಿಕಿತ್ಸೆಯ ನಡುವಿನ ವ್ಯತ್ಯಾಸವೇನು?",
    ),
    answer: t(
      "Laser techniques use focused light energy to divide or seal tissue, which may reduce bleeding during selected procedures. Conventional surgery uses excision with a scalpel or electrosurgical instruments. The better choice depends on your assessment.",
      "ಲೇಸರ್ ತಂತ್ರಗಳು ಕೇಂದ್ರೀಕೃತ ಬೆಳಕಿನ ಶಕ್ತಿಯನ್ನು ಬಳಸಿ ಅಂಗಾಂಶವನ್ನು ಕತ್ತರಿಸುತ್ತವೆ ಅಥವಾ ಮುಚ್ಚುತ್ತವೆ; ಆಯ್ದ ಕ್ರಿಯೆಗಳಲ್ಲಿ ಇದು ರಕ್ತಸ್ರಾವವನ್ನು ಕಡಿಮೆ ಮಾಡಬಹುದು. ಸಾಂಪ್ರದಾಯಿಕ ಶಸ್ತ್ರಚಿಕಿತ್ಸೆಯಲ್ಲಿ ಸ್ಕಾಲ್ಪೆಲ್ ಅಥವಾ ವಿದ್ಯುತ್ ಶಸ್ತ್ರಚಿಕಿತ್ಸಾ ಉಪಕರಣಗಳಿಂದ ಅಂಗಾಂಶ ತೆಗೆಯಲಾಗುತ್ತದೆ. ಉತ್ತಮ ಆಯ್ಕೆ ನಿಮ್ಮ ಮೌಲ್ಯಮಾಪನವನ್ನು ಅವಲಂಬಿಸಿರುತ್ತದೆ.",
    ),
  },
  {
    id: "lp-work",
    question: t(
      "How soon can I return to work?",
      "ನಾನು ಎಷ್ಟು ಬೇಗ ಕೆಲಸಕ್ಕೆ ಮರಳಬಹುದು?",
    ),
    answer: t(
      "It depends on the procedure, your occupation and how you heal. Desk work may be possible sooner than heavy manual work. Your surgeon will advise a timeline based on your recovery.",
      "ಇದು ಕ್ರಿಯೆ, ನಿಮ್ಮ ಉದ್ಯೋಗ ಮತ್ತು ಗುಣವಾಗುವಿಕೆಯನ್ನು ಅವಲಂಬಿಸಿರುತ್ತದೆ. ಕಚೇರಿ ಕೆಲಸಕ್ಕೆ ಭಾರೀ ದೈಹಿಕ ಕೆಲಸಕ್ಕಿಂತ ಬೇಗ ಮರಳಬಹುದು. ನಿಮ್ಮ ಚೇತರಿಕೆಯ ಆಧಾರದ ಮೇಲೆ ವೈದ್ಯರು ಸಮಯಾವಧಿಯನ್ನು ಸೂಚಿಸುತ್ತಾರೆ.",
    ),
  },
  {
    id: "lp-bleeding",
    question: t(
      "When should I see a doctor about bleeding or pain?",
      "ರಕ್ತಸ್ರಾವ ಅಥವಾ ನೋವಿನ ಬಗ್ಗೆ ಯಾವಾಗ ವೈದ್ಯರನ್ನು ಕಾಣಬೇಕು?",
    ),
    answer: t(
      "Do not ignore bleeding, a lump that comes out during bowel movements, persistent pain, discharge or a change in bowel habit. Arrange a consultation so the cause can be examined and discussed properly.",
      "ರಕ್ತಸ್ರಾವ, ಮಲ ವಿಸರ್ಜನೆಯ ಸಮಯದಲ್ಲಿ ಹೊರಬರುವ ಗಂಟು, ನಿರಂತರ ನೋವು, ಸ್ರಾವ ಅಥವಾ ಮಲ ವಿಸರ್ಜನೆಯ ಅಭ್ಯಾಸದಲ್ಲಿ ಬದಲಾವಣೆಯನ್ನು ನಿರ್ಲಕ್ಷಿಸಬೇಡಿ. ಕಾರಣವನ್ನು ಪರೀಕ್ಷಿಸಿ ಸರಿಯಾಗಿ ಚರ್ಚಿಸಲು ಸಮಾಲೋಚನೆ ಏರ್ಪಡಿಸಿ.",
    ),
  },
];

/** Cross-links shown at the end of the page. */
export const LP_RELATED_LINKS: { to: string; label: BilingualText }[] = [
  {
    to: ROUTES.generalSurgery,
    label: t("General Surgery", "ಸಾಮಾನ್ಯ ಶಸ್ತ್ರಚಿಕಿತ್ಸೆ"),
  },
  {
    to: ROUTES.laparoscopic,
    label: t("Laparoscopic Surgery", "ಲ್ಯಾಪರೊಸ್ಕೋಪಿಕ್ ಶಸ್ತ್ರಚಿಕಿತ್ಸೆ"),
  },
  {
    to: ROUTES.gynaecology,
    label: t("Gynaecology", "ಸ್ತ್ರೀರೋಗ"),
  },
  {
    to: ROUTES.treatments,
    label: t("All Surgical Techniques", "ಎಲ್ಲಾ ಶಸ್ತ್ರಚಿಕಿತ್ಸಾ ವಿಧಾನಗಳು"),
  },
];
