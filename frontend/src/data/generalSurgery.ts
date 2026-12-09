import { ROUTES } from "../config/hospital";
import type { BilingualText } from "./i18n";

/**
 * Page-specific content for /specialities/general-surgery.
 * Medical statements are deliberately conservative and describe general
 * surgical practice; they are not a substitute for clinical assessment.
 */

const t = (en: string, kn: string): BilingualText => ({ en, kn });

export const GS_IMAGES = {
  hero: "/assets/optimized/general-surgery/hh-gs-hero-1672w.webp",
  gallbladder:
    "/assets/optimized/general-surgery/hh-gs-gallbladder-stone-1672w.webp",
  hernia: "/assets/optimized/general-surgery/hh-gs-hernia-1672w.webp",
  appendix: "/assets/optimized/general-surgery/hh-gs-appendix-1672w.webp",
  cyst: "/assets/optimized/general-surgery/hh-gs-cyst-1672w.webp",
  // Reused from the existing Laser Surgery & Proctology asset set.
  piles:
    "/assets/optimized/illustrations/hh-005-piles-haemorrhoids-illustration-264w.jpg",
  fissure:
    "/assets/optimized/illustrations/hh-006-anal-fissure-illustration-294w.jpg",
  fistula:
    "/assets/optimized/illustrations/hh-007-anal-fistula-illustration-290w.jpg",
  pilonidal:
    "/assets/optimized/illustrations/hh-008-pilonidal-sinus-illustration-267w.jpg",
} as const;

/**
 * Hospital-supplied career figure for Dr. Mohammed Saquib Patel.
 * Confirm against the surgeon's operative records before publication and keep
 * the wording factual — no comparisons, success rates or outcome claims.
 */
export const GS_SURGEON_STAT = {
  value: "1,200+",
  label: t("Surgeries performed", "ನಡೆಸಿದ ಶಸ್ತ್ರಚಿಕಿತ್ಸೆಗಳು"),
  note: t("Across his surgical career", "ಅವರ ಶಸ್ತ್ರಚಿಕಿತ್ಸಾ ವೃತ್ತಿಜೀವನದಲ್ಲಿ"),
} as const;

export interface GeneralSurgeryCondition {
  id: string;
  name: BilingualText;
  description: BilingualText;
  /** How the condition is commonly managed, in plain language. */
  treatment: BilingualText;
  symptoms: BilingualText[];
  image: string;
  imageAlt: BilingualText;
  learnMore?: { label: BilingualText; to: string };
}

export const GS_CONDITIONS: GeneralSurgeryCondition[] = [
  {
    id: "gallbladder-stones",
    name: t("Gallbladder Stones", "ಪಿತ್ತಕೋಶದ ಕಲ್ಲುಗಳು"),
    description: t(
      "Gallstones are hardened deposits that form in the gallbladder, a small organ beneath the liver that stores bile. Some people have stones without symptoms, while others develop pain or inflammation.",
      "ಪಿತ್ತಕೋಶದ ಕಲ್ಲುಗಳು ಯಕೃತ್ತಿನ ಕೆಳಗಿರುವ ಪಿತ್ತಕೋಶದಲ್ಲಿ ರೂಪುಗೊಳ್ಳುವ ಗಟ್ಟಿಯಾದ ಶೇಖರಣೆಗಳು. ಕೆಲವರಿಗೆ ಯಾವುದೇ ಲಕ್ಷಣಗಳಿರುವುದಿಲ್ಲ; ಇನ್ನು ಕೆಲವರಿಗೆ ನೋವು ಅಥವಾ ಉರಿಯೂತ ಕಾಣಿಸಿಕೊಳ್ಳಬಹುದು.",
    ),
    symptoms: [
      t(
        "Upper abdominal pain, often after meals",
        "ಮುಖ್ಯವಾಗಿ ಊಟದ ನಂತರ ಹೊಟ್ಟೆಯ ಮೇಲ್ಭಾಗದಲ್ಲಿ ನೋವು",
      ),
      t(
        "Nausea or vomiting, especially after fatty food",
        "ವಿಶೇಷವಾಗಿ ಕೊಬ್ಬಿನ ಆಹಾರದ ನಂತರ ವಾಕರಿಕೆ ಅಥವಾ ವಾಂತಿ",
      ),
      t(
        "Pain that may spread to the back or right shoulder",
        "ಬೆನ್ನು ಅಥವಾ ಬಲ ಭುಜದ ಕಡೆಗೆ ಹರಡಬಹುದಾದ ನೋವು",
      ),
    ],
    treatment: t(
      "Symptomatic stones are commonly treated with laparoscopic cholecystectomy (gallbladder removal). Stones that cause no symptoms may not need surgery.",
      "ಲಕ್ಷಣಗಳನ್ನು ಉಂಟುಮಾಡುವ ಕಲ್ಲುಗಳಿಗೆ ಸಾಮಾನ್ಯವಾಗಿ ಲ್ಯಾಪರೊಸ್ಕೋಪಿಕ್ ಕೋಲಿಸಿಸ್ಟೆಕ್ಟಮಿ (ಪಿತ್ತಕೋಶ ತೆಗೆಯುವಿಕೆ) ಚಿಕಿತ್ಸೆ. ಯಾವುದೇ ಲಕ್ಷಣಗಳಿಲ್ಲದ ಕಲ್ಲುಗಳಿಗೆ ಶಸ್ತ್ರಚಿಕಿತ್ಸೆ ಅಗತ್ಯವಿಲ್ಲದಿರಬಹುದು.",
    ),
    image: GS_IMAGES.gallbladder,
    imageAlt: t(
      "Medical illustration of gallstones inside the gallbladder",
      "ಪಿತ್ತಕೋಶದೊಳಗಿನ ಪಿತ್ತಕಲ್ಲುಗಳ ವೈದ್ಯಕೀಯ ಚಿತ್ರಣ",
    ),
    learnMore: {
      label: t(
        "Learn about laparoscopic gallbladder removal",
        "ಲ್ಯಾಪರೊಸ್ಕೋಪಿಕ್ ಪಿತ್ತಕೋಶ ತೆಗೆಯುವಿಕೆ ಬಗ್ಗೆ ತಿಳಿಯಿರಿ",
      ),
      to: ROUTES.laparoscopic,
    },
  },
  {
    id: "hernia",
    name: t("Hernia", "ಹರ್ನಿಯಾ"),
    description: t(
      "A hernia occurs when tissue, such as part of the bowel, pushes through a weak area in the muscle wall of the abdomen or groin. It often appears as a bulge.",
      "ಹೊಟ್ಟೆ ಅಥವಾ ತೊಡೆಸಂದಿನ ಸ್ನಾಯು ಪದರದ ದುರ್ಬಲ ಭಾಗದಿಂದ ಅಂಗಾಂಶ, ಉದಾಹರಣೆಗೆ ಕರುಳಿನ ಭಾಗ, ಹೊರಚಾಚಿದಾಗ ಹರ್ನಿಯಾ ಉಂಟಾಗುತ್ತದೆ. ಇದು ಸಾಮಾನ್ಯವಾಗಿ ಊತದಂತೆ ಕಾಣಿಸುತ್ತದೆ.",
    ),
    symptoms: [
      t(
        "A bulge in the abdomen or groin",
        "ಹೊಟ್ಟೆ ಅಥವಾ ತೊಡೆಸಂದಿನಲ್ಲಿ ಊತ",
      ),
      t(
        "Discomfort with lifting, coughing or standing for long",
        "ಭಾರ ಎತ್ತುವಾಗ, ಕೆಮ್ಮುವಾಗ ಅಥವಾ ದೀರ್ಘಕಾಲ ನಿಂತಾಗ ಅಸಹನೆ",
      ),
      t(
        "Pain, heaviness or a dragging sensation",
        "ನೋವು, ಭಾರವಾದ ಅನುಭವ ಅಥವಾ ಎಳೆಯುವ ಸಂವೇದನೆ",
      ),
    ],
    treatment: t(
      "Repair may be advised when a hernia causes symptoms or risks complications. Open or laparoscopic repair is chosen after assessment.",
      "ಹರ್ನಿಯಾ ಲಕ್ಷಣಗಳನ್ನು ಉಂಟುಮಾಡಿದಾಗ ಅಥವಾ ತೊಂದರೆಗಳ ಅಪಾಯವಿದ್ದಾಗ ದುರಸ್ತಿ ಶಿಫಾರಸು ಮಾಡಬಹುದು. ತಪಾಸಣೆಯ ನಂತರ ತೆರೆದ ಅಥವಾ ಲ್ಯಾಪರೊಸ್ಕೋಪಿಕ್ ದುರಸ್ತಿ ಆಯ್ಕೆಮಾಡಲಾಗುತ್ತದೆ.",
    ),
    image: GS_IMAGES.hernia,
    imageAlt: t(
      "Medical illustration of a hernia in the abdominal wall",
      "ಹೊಟ್ಟೆಯ ಸ್ನಾಯು ಪದರದಲ್ಲಿ ಹರ್ನಿಯಾದ ವೈದ್ಯಕೀಯ ಚಿತ್ರಣ",
    ),
    learnMore: {
      label: t(
        "Learn about laparoscopic hernia repair",
        "ಲ್ಯಾಪರೊಸ್ಕೋಪಿಕ್ ಹರ್ನಿಯಾ ದುರಸ್ತಿ ಬಗ್ಗೆ ತಿಳಿಯಿರಿ",
      ),
      to: ROUTES.laparoscopic,
    },
  },
  {
    id: "appendicitis",
    name: t("Appendicitis", "ಅಪೆಂಡಿಸೈಟಿಸ್"),
    description: t(
      "Appendicitis is inflammation of the appendix, a small pouch attached to the large intestine. It requires prompt medical assessment because it can become an emergency.",
      "ಅಪೆಂಡಿಸೈಟಿಸ್ ಎಂದರೆ ದೊಡ್ಡ ಕರುಳಿಗೆ ಜೋಡಣೆಯಾಗಿರುವ ಸಣ್ಣ ಅಪೆಂಡಿಕ್ಸ್‌ನ ಉರಿಯೂತ. ಇದು ತುರ್ತು ಸ್ಥಿತಿಯಾಗಬಹುದಾದ್ದರಿಂದ ತಕ್ಷಣ ವೈದ್ಯಕೀಯ ತಪಾಸಣೆ ಅಗತ್ಯ.",
    ),
    symptoms: [
      t(
        "Pain that often begins near the navel and moves to the lower right abdomen",
        "ಸಾಮಾನ್ಯವಾಗಿ ಹೊಕ್ಕುಳಿನ ಬಳಿ ಆರಂಭವಾಗಿ ಬಲ ಕೆಳಹೊಟ್ಟೆಗೆ ಸರಿಯುವ ನೋವು",
      ),
      t(
        "Nausea, vomiting or loss of appetite",
        "ವಾಕರಿಕೆ, ವಾಂತಿ ಅಥವಾ ಹಸಿವಿನ ಕೊರತೆ",
      ),
      t(
        "Fever or worsening abdominal tenderness",
        "ಜ್ವರ ಅಥವಾ ಹೆಚ್ಚಾಗುವ ಹೊಟ್ಟೆಯ ಸ್ಪರ್ಶ ಸಂವೇದನೆ",
      ),
    ],
    treatment: t(
      "Confirmed appendicitis is usually treated with appendectomy. The surgical approach depends on the clinical findings.",
      "ದೃಢಪಟ್ಟ ಅಪೆಂಡಿಸೈಟಿಸ್‌ಗೆ ಸಾಮಾನ್ಯವಾಗಿ ಅಪೆಂಡೆಕ್ಟಮಿ ಚಿಕಿತ್ಸೆ. ಶಸ್ತ್ರಚಿಕಿತ್ಸಾ ವಿಧಾನವು ವೈದ್ಯಕೀಯ ತಪಾಸಣೆಯ ಫಲಿತಾಂಶಗಳನ್ನು ಅವಲಂಬಿಸಿರುತ್ತದೆ.",
    ),
    image: GS_IMAGES.appendix,
    imageAlt: t(
      "Medical illustration of the appendix at the junction of the large intestine",
      "ದೊಡ್ಡ ಕರುಳಿನ ಜೋಡಣೆಯಲ್ಲಿ ಅಪೆಂಡಿಕ್ಸ್‌ನ ವೈದ್ಯಕೀಯ ಚಿತ್ರಣ",
    ),
    learnMore: {
      label: t(
        "Learn about laparoscopic appendectomy",
        "ಲ್ಯಾಪರೊಸ್ಕೋಪಿಕ್ ಅಪೆಂಡೆಕ್ಟಮಿ ಬಗ್ಗೆ ತಿಳಿಯಿರಿ",
      ),
      to: ROUTES.laparoscopic,
    },
  },
  {
    id: "cysts",
    name: t("Skin & Soft-Tissue Cysts", "ಚರ್ಮ ಮತ್ತು ಮೃದು ಅಂಗಾಂಶದ ಸಿಸ್ಟ್‌ಗಳು"),
    description: t(
      "A cyst is a fluid- or material-filled sac that can form under the skin or within soft tissue. The illustration shows a superficial soft-tissue cyst on the shoulder. Many are harmless, but a new, painful or changing lump should be assessed.",
      "ಸಿಸ್ಟ್ ಎಂದರೆ ಚರ್ಮದ ಕೆಳಗೆ ಅಥವಾ ಮೃದು ಅಂಗಾಂಶದಲ್ಲಿ ರೂಪುಗೊಳ್ಳಬಹುದಾದ ದ್ರವ ಅಥವಾ ವಸ್ತುವಿನಿಂದ ತುಂಬಿದ ಚೀಲ. ಚಿತ್ರದಲ್ಲಿ ಭುಜದ ಮೇಲ್ಮೈ ಮೃದು ಅಂಗಾಂಶದ ಸಿಸ್ಟ್ ತೋರಿಸಲಾಗಿದೆ. ಬಹುತೇಕ ಸಿಸ್ಟ್‌ಗಳು ಹಾನಿಕಾರಕವಲ್ಲ, ಆದರೆ ಹೊಸದಾಗಿ ಕಾಣಿಸಿಕೊಂಡ, ನೋವಿರುವ ಅಥವಾ ಬದಲಾಗುತ್ತಿರುವ ಗಡ್ಡೆಯನ್ನು ಪರೀಕ್ಷಿಸಬೇಕು.",
    ),
    symptoms: [
      t("A noticeable lump under the skin", "ಚರ್ಮದ ಕೆಳಗೆ ಗಮನಿಸಬಹುದಾದ ಗಡ್ಡೆ"),
      t("Mild tenderness or discomfort", "ಸ್ವಲ್ಪ ಸ್ಪರ್ಶ ಸಂವೇದನೆ ಅಥವಾ ಅಸಹನೆ"),
      t(
        "Redness, discharge or rapid growth if inflamed",
        "ಉರಿಯೂತವಾದರೆ ಕೆಂಪು ಬಣ್ಣ, ಸ್ರಾವ ಅಥವಾ ಬೇಗನೆ ಬೆಳವಣಿಗೆ",
      ),
    ],
    treatment: t(
      "Selected cysts may be removed when they are symptomatic, inflamed or increasing in size. Not every cyst requires surgery.",
      "ಲಕ್ಷಣಗಳಿರುವ, ಉರಿಯೂತವಿರುವ ಅಥವಾ ಗಾತ್ರ ಹೆಚ್ಚುತ್ತಿರುವ ಆಯ್ದ ಸಿಸ್ಟ್‌ಗಳನ್ನು ತೆಗೆಯಬಹುದು. ಎಲ್ಲಾ ಸಿಸ್ಟ್‌ಗಳಿಗೂ ಶಸ್ತ್ರಚಿಕಿತ್ಸೆ ಅಗತ್ಯವಿಲ್ಲ.",
    ),
    image: GS_IMAGES.cyst,
    imageAlt: t(
      "Medical illustration of a superficial soft-tissue cyst beneath the skin",
      "ಚರ್ಮದ ಕೆಳಗಿನ ಮೇಲ್ಮೈ ಮೃದು ಅಂಗಾಂಶ ಸಿಸ್ಟ್‌ನ ವೈದ್ಯಕೀಯ ಚಿತ್ರಣ",
    ),
  },
  {
    id: "piles",
    name: t("Piles (Haemorrhoids)", "ಮೂಲವ್ಯಾಧಿ (ಪೈಲ್ಸ್)"),
    description: t(
      "Piles are swollen veins in the anal canal. They may cause bleeding or discomfort, particularly during bowel movements, and are assessed according to their severity.",
      "ಮೂಲವ್ಯಾಧಿ ಎಂದರೆ ಗುದನಾಳದಲ್ಲಿ ಊದಿಕೊಂಡ ರಕ್ತನಾಳಗಳು. ಮಲವಿಸರ್ಜನೆಯ ಸಮಯದಲ್ಲಿ ರಕ್ತಸ್ರಾವ ಅಥವಾ ಅಸಹನೆ ಉಂಟಾಗಬಹುದು. ತೀವ್ರತೆಯ ಆಧಾರದ ಮೇಲೆ ಚಿಕಿತ್ಸೆ ನಿರ್ಧರಿಸಲಾಗುತ್ತದೆ.",
    ),
    symptoms: [
      t("Bleeding during bowel movements", "ಮಲವಿಸರ್ಜನೆಯ ಸಮಯದಲ್ಲಿ ರಕ್ತಸ್ರಾವ"),
      t(
        "Itching, irritation or a feeling of fullness",
        "ತುರಿಕೆ, ಕಿರಿಕಿರಿ ಅಥವಾ ತುಂಬಿದ ಅನುಭವ",
      ),
      t(
        "Discomfort or a lump that may protrude",
        "ಅಸಹನೆ ಅಥವಾ ಹೊರಬರಬಹುದಾದ ಗಡ್ಡೆ",
      ),
    ],
    treatment: t(
      "Treatment ranges from lifestyle and medical measures to clinic-based or surgical procedures, chosen according to severity.",
      "ಚಿಕಿತ್ಸೆಯು ಜೀವನಶೈಲಿ ಮತ್ತು ಔಷಧಿ ಕ್ರಮಗಳಿಂದ ಹಿಡಿದು ಕ್ಲಿನಿಕ್ ಆಧಾರಿತ ಅಥವಾ ಶಸ್ತ್ರಚಿಕಿತ್ಸಾ ಪ್ರಕ್ರಿಯೆಗಳವರೆಗೆ ಇರುತ್ತದೆ; ತೀವ್ರತೆಯ ಆಧಾರದ ಮೇಲೆ ಆಯ್ಕೆಮಾಡಲಾಗುತ್ತದೆ.",
    ),
    image: GS_IMAGES.piles,
    imageAlt: t(
      "Medical illustration of piles (haemorrhoids) in the anal canal",
      "ಗುದನಾಳದಲ್ಲಿ ಮೂಲವ್ಯಾಧಿಯ ವೈದ್ಯಕೀಯ ಚಿತ್ರಣ",
    ),
    learnMore: {
      label: t(
        "Explore laser piles treatment",
        "ಮೂಲವ್ಯಾಧಿಯ ಲೇಸರ್ ಚಿಕಿತ್ಸೆ ಬಗ್ಗೆ ತಿಳಿಯಿರಿ",
      ),
      to: `${ROUTES.laserProctology}#piles`,
    },
  },
  {
    id: "anal-fissure",
    name: t("Anal Fissure", "ಗುದದ ಒಡಕು (ಏನಲ್ ಫಿಶರ್)"),
    description: t(
      "An anal fissure is a small tear in the lining of the anal canal, often after passing hard stool. Many fissures settle with medical treatment, while persistent ones need assessment.",
      "ಗುದದ ಒಡಕು ಎಂದರೆ ಗುದನಾಳದ ಒಳಪದರದಲ್ಲಿ ಉಂಟಾಗುವ ಸಣ್ಣ ಸೀಳು, ಸಾಮಾನ್ಯವಾಗಿ ಗಟ್ಟಿ ಮಲ ವಿಸರ್ಜಿಸಿದ ನಂತರ. ಅನೇಕ ಒಡಕುಗಳು ಔಷಧೀಯ ಚಿಕಿತ್ಸೆಯಿಂದ ಗುಣಮುಖವಾಗುತ್ತವೆ; ದೀರ್ಘಕಾಲ ಉಳಿಯುವವುಗಳಿಗೆ ತಪಾಸಣೆ ಅಗತ್ಯ.",
    ),
    symptoms: [
      t(
        "Sharp pain during or after bowel movements",
        "ಮಲವಿಸರ್ಜನೆಯ ಸಮಯ ಅಥವಾ ನಂತರ ತೀಕ್ಷ್ಣ ನೋವು",
      ),
      t(
        "Small amounts of bright red bleeding",
        "ಸ್ವಲ್ಪ ಪ್ರಮಾಣದ ಕೆಂಪು ರಕ್ತಸ್ರಾವ",
      ),
      t("A burning or tearing sensation", "ಉರಿ ಅಥವಾ ಸೀಳುವ ಸಂವೇದನೆ"),
    ],
    treatment: t(
      "Many fissures settle with medical treatment. Persistent or recurrent fissures need a proctology assessment.",
      "ಬಹುತೇಕ ಒಡಕುಗಳು ಔಷಧಿ ಚಿಕಿತ್ಸೆಯಿಂದ ಗುಣಮುಖವಾಗುತ್ತವೆ. ನಿರಂತರ ಅಥವಾ ಪುನರಾವರ್ತಿತ ಒಡಕುಗಳಿಗೆ ಪ್ರಾಕ್ಟಾಲಜಿ ತಪಾಸಣೆ ಅಗತ್ಯ.",
    ),
    image: GS_IMAGES.fissure,
    imageAlt: t(
      "Medical illustration of an anal fissure",
      "ಗುದದ ಒಡಕಿನ ವೈದ್ಯಕೀಯ ಚಿತ್ರಣ",
    ),
    learnMore: {
      label: t(
        "Explore laser fissure treatment",
        "ಒಡಕಿನ ಲೇಸರ್ ಚಿಕಿತ್ಸೆ ಬಗ್ಗೆ ತಿಳಿಯಿರಿ",
      ),
      to: `${ROUTES.laserProctology}#anal-fissure`,
    },
  },
  {
    id: "anal-fistula",
    name: t("Anal Fistula", "ಗುದದ ಫಿಸ್ಟುಲಾ (ಭಗಂದರ)"),
    description: t(
      "An anal fistula is an abnormal tract between the anal canal and the skin near the anus, usually after an infection or abscess. Treatment depends on the anatomy and complexity of the tract.",
      "ಗುದದ ಫಿಸ್ಟುಲಾ ಎಂದರೆ ಗುದನಾಳ ಮತ್ತು ಗುದದ ಸುತ್ತಲಿನ ಚರ್ಮದ ನಡುವೆ ಉಂಟಾಗುವ ಅಸಹಜ ಮಾರ್ಗ, ಸಾಮಾನ್ಯವಾಗಿ ಸೋಂಕು ಅಥವಾ ಕೀವುಗಟ್ಟುವಿಕೆಯ ನಂತರ. ಚಿಕಿತ್ಸೆ ಮಾರ್ಗದ ರಚನೆ ಮತ್ತು ಸಂಕೀರ್ಣತೆಯನ್ನು ಅವಲಂಬಿಸಿರುತ್ತದೆ.",
    ),
    symptoms: [
      t("Recurrent discharge near the anus", "ಗುದದ ಬಳಿ ಪದೇ ಪದೇ ಸ್ರಾವ"),
      t(
        "Pain or swelling around the anal area",
        "ಗುದದ ಸುತ್ತ ನೋವು ಅಥವಾ ಊತ",
      ),
      t(
        "Irritation or staining of underwear",
        "ಕಿರಿಕಿರಿ ಅಥವಾ ಒಳ ಉಡುಪಿನಲ್ಲಿ ಕಲೆ",
      ),
    ],
    treatment: t(
      "Fistulas generally need surgical treatment. The approach depends on the tract and the assessment findings.",
      "ಫಿಸ್ಟುಲಾಗಳಿಗೆ ಸಾಮಾನ್ಯವಾಗಿ ಶಸ್ತ್ರಚಿಕಿತ್ಸೆ ಅಗತ್ಯ. ವಿಧಾನವು ನಾಳದ ಸ್ಥಿತಿ ಮತ್ತು ತಪಾಸಣೆಯ ಫಲಿತಾಂಶಗಳನ್ನು ಅವಲಂಬಿಸಿರುತ್ತದೆ.",
    ),
    image: GS_IMAGES.fistula,
    imageAlt: t(
      "Medical illustration of an anal fistula tract",
      "ಗುದದ ಫಿಸ್ಟುಲಾ ಮಾರ್ಗದ ವೈದ್ಯಕೀಯ ಚಿತ್ರಣ",
    ),
    learnMore: {
      label: t(
        "Explore laser fistula treatment",
        "ಫಿಸ್ಟುಲಾದ ಲೇಸರ್ ಚಿಕಿತ್ಸೆ ಬಗ್ಗೆ ತಿಳಿಯಿರಿ",
      ),
      to: `${ROUTES.laserProctology}#anal-fistula`,
    },
  },
  {
    id: "pilonidal-sinus",
    name: t("Pilonidal Sinus", "ಪೈಲೋನಿಡಲ್ ಸೈನಸ್"),
    description: t(
      "A pilonidal sinus is a small tract or cavity that can form in the skin near the tailbone, sometimes containing hair. It may become infected or discharge, and assessment helps decide suitable treatment.",
      "ಪೈಲೋನಿಡಲ್ ಸೈನಸ್ ಎಂದರೆ ಬೆನ್ನುಮೂಳೆಯ ಕೆಳತುದಿಯ ಬಳಿಯ ಚರ್ಮದಲ್ಲಿ ಉಂಟಾಗಬಹುದಾದ ಸಣ್ಣ ಮಾರ್ಗ ಅಥವಾ ಕುಳಿ, ಕೆಲವೊಮ್ಮೆ ಕೂದಲನ್ನು ಹೊಂದಿರುತ್ತದೆ. ಇದು ಸೋಂಕಿಗೆ ಒಳಗಾಗಬಹುದು ಅಥವಾ ಸ್ರಾವವಾಗಬಹುದು; ಸೂಕ್ತ ಚಿಕಿತ್ಸೆ ನಿರ್ಧರಿಸಲು ತಪಾಸಣೆ ಸಹಾಯಕ.",
    ),
    symptoms: [
      t(
        "Swelling or pain near the tailbone",
        "ಬೆನ್ನುಮೂಳೆಯ ಕೆಳತುದಿಯ ಬಳಿ ಊತ ಅಥವಾ ನೋವು",
      ),
      t(
        "Discharge or bleeding from the area",
        "ಆ ಭಾಗದಿಂದ ಸ್ರಾವ ಅಥವಾ ರಕ್ತಸ್ರಾವ",
      ),
      t("Discomfort when sitting", "ಕುಳಿತುಕೊಳ್ಳುವಾಗ ಅಸಹನೆ"),
    ],
    treatment: t(
      "Treatment depends on whether the sinus is infected. Options range from drainage to surgical excision.",
      "ಸೈನಸ್‌ಗೆ ಸೋಂಕು ಇದೆಯೇ ಎಂಬುದರ ಆಧಾರದ ಮೇಲೆ ಚಿಕಿತ್ಸೆ. ಸ್ರಾವ ತೆಗೆಯುವಿಕೆಯಿಂದ ಹಿಡಿದು ಶಸ್ತ್ರಚಿಕಿತ್ಸಾ ತೆಗೆಯುವಿಕೆಯವರೆಗೆ ಆಯ್ಕೆಗಳಿವೆ.",
    ),
    image: GS_IMAGES.pilonidal,
    imageAlt: t(
      "Medical illustration of a pilonidal sinus near the tailbone",
      "ಬೆನ್ನುಮೂಳೆಯ ಕೆಳತುದಿಯ ಬಳಿ ಪೈಲೋನಿಡಲ್ ಸೈನಸ್‌ನ ವೈದ್ಯಕೀಯ ಚಿತ್ರಣ",
    ),
    learnMore: {
      label: t(
        "Explore pilonidal sinus care",
        "ಪೈಲೋನಿಡಲ್ ಸೈನಸ್ ಆರೈಕೆ ಬಗ್ಗೆ ತಿಳಿಯಿರಿ",
      ),
      to: `${ROUTES.laserProctology}#pilonidal-sinus`,
    },
  },
];

export const GS_SCOPE_AREAS: { label: BilingualText; text: BilingualText }[] = [
  {
    label: t("Gallbladder & biliary tract", "ಪಿತ್ತಕೋಶ ಮತ್ತು ಪಿತ್ತನಾಳಗಳು"),
    text: t(
      "Gallstones, inflammation and selected biliary conditions.",
      "ಪಿತ್ತಕಲ್ಲುಗಳು, ಉರಿಯೂತ ಮತ್ತು ಆಯ್ದ ಪಿತ್ತನಾಳ ಸಮಸ್ಯೆಗಳು.",
    ),
  },
  {
    label: t("Appendix", "ಅಪೆಂಡಿಕ್ಸ್"),
    text: t(
      "Assessment of suspected appendicitis and related pain.",
      "ಅಪೆಂಡಿಸೈಟಿಸ್ ಶಂಕೆ ಮತ್ತು ಸಂಬಂಧಿತ ನೋವಿನ ತಪಾಸಣೆ.",
    ),
  },
  {
    label: t("Abdominal wall & hernia", "ಹೊಟ್ಟೆಯ ಪದರ ಮತ್ತು ಹರ್ನಿಯಾ"),
    text: t(
      "Groin, umbilical and incisional hernias.",
      "ತೊಡೆಸಂದು, ಹೊಕ್ಕುಳ ಮತ್ತು ಶಸ್ತ್ರಚಿಕಿತ್ಸಾ ನಂತರದ ಹರ್ನಿಯಾ.",
    ),
  },
  {
    label: t("Gastrointestinal tract", "ಜೀರ್ಣಾಂಗ ವ್ಯವಸ್ಥೆ"),
    text: t(
      "Selected abdominal and intestinal surgical problems.",
      "ಆಯ್ದ ಹೊಟ್ಟೆ ಮತ್ತು ಕರುಳಿನ ಶಸ್ತ್ರಚಿಕಿತ್ಸಾ ಸಮಸ್ಯೆಗಳು.",
    ),
  },
  {
    label: t("Anorectal region", "ಗುದ ಮತ್ತು ಗುದನಾಳದ ಭಾಗ"),
    text: t(
      "Piles, fissure, fistula and pilonidal sinus.",
      "ಮೂಲವ್ಯಾಧಿ, ಒಡಕು, ಫಿಸ್ಟುಲಾ ಮತ್ತು ಪೈಲೋನಿಡಲ್ ಸೈನಸ್.",
    ),
  },
  {
    label: t("Cysts & soft-tissue lumps", "ಸಿಸ್ಟ್ ಮತ್ತು ಮೃದು ಅಂಗಾಂಶದ ಗಡ್ಡೆಗಳು"),
    text: t(
      "Assessment of selected superficial lumps.",
      "ಆಯ್ದ ಮೇಲ್ಮೈ ಗಡ್ಡೆಗಳ ತಪಾಸಣೆ.",
    ),
  },
];

export const GS_CONSULT_REASONS: BilingualText[] = [
  t(
    "Persistent or recurrent abdominal pain",
    "ನಿರಂತರ ಅಥವಾ ಪದೇ ಪದೇ ಬರುವ ಹೊಟ್ಟೆ ನೋವು",
  ),
  t(
    "Pain or swelling in the groin or abdomen",
    "ತೊಡೆಸಂದು ಅಥವಾ ಹೊಟ್ಟೆಯಲ್ಲಿ ನೋವು ಅಥವಾ ಊತ",
  ),
  t(
    "A new or enlarging abdominal lump",
    "ಹೊಸದಾಗಿ ಕಾಣಿಸಿಕೊಂಡ ಅಥವಾ ದೊಡ್ಡದಾಗುತ್ತಿರುವ ಹೊಟ್ಟೆಯ ಗಡ್ಡೆ",
  ),
  t(
    "Recurrent symptoms related to gallstones",
    "ಪಿತ್ತಕಲ್ಲುಗಳಿಗೆ ಸಂಬಂಧಿಸಿದ ಪದೇ ಪದೇ ಬರುವ ಲಕ್ಷಣಗಳು",
  ),
  t("Persistent rectal bleeding", "ನಿರಂತರ ಗುದದ ರಕ್ತಸ್ರಾವ"),
  t(
    "Pain or discharge near the anal region",
    "ಗುದದ ಭಾಗದಲ್ಲಿ ನೋವು ಅಥವಾ ಸ್ರಾವ",
  ),
  t(
    "Symptoms that may suggest appendicitis",
    "ಅಪೆಂಡಿಸೈಟಿಸ್ ಸೂಚಿಸಬಹುದಾದ ಲಕ್ಷಣಗಳು",
  ),
];

export const GS_CONSULTATION_STEPS: {
  title: BilingualText;
  text: BilingualText;
}[] = [
  {
    title: t("Understanding Your Symptoms", "ನಿಮ್ಮ ಲಕ್ಷಣಗಳನ್ನು ಅರ್ಥಮಾಡಿಕೊಳ್ಳುವುದು"),
    text: t(
      "The surgeon discusses your symptoms, how long they have been present, your medical history and any concerns you want to address.",
      "ಶಸ್ತ್ರಚಿಕಿತ್ಸಕರು ನಿಮ್ಮ ಲಕ್ಷಣಗಳು, ಅವು ಎಷ್ಟು ಕಾಲದಿಂದ ಇವೆ, ನಿಮ್ಮ ವೈದ್ಯಕೀಯ ಇತಿಹಾಸ ಮತ್ತು ನಿಮ್ಮ ಆತಂಕಗಳ ಬಗ್ಗೆ ಚರ್ಚಿಸುತ್ತಾರೆ.",
    ),
  },
  {
    title: t("Clinical Examination", "ವೈದ್ಯಕೀಯ ಪರೀಕ್ಷೆ"),
    text: t(
      "An appropriate physical examination is performed depending on the presenting condition and your comfort.",
      "ನಿಮ್ಮ ಸಮಸ್ಯೆ ಮತ್ತು ಸೌಕರ್ಯಕ್ಕೆ ಅನುಗುಣವಾಗಿ ಸೂಕ್ತವಾದ ದೈಹಿಕ ಪರೀಕ್ಷೆ ನಡೆಸಲಾಗುತ್ತದೆ.",
    ),
  },
  {
    title: t("Investigations", "ತಪಾಸಣೆಗಳು"),
    text: t(
      "Blood tests, ultrasound, imaging or other investigations may be recommended when clinically necessary to confirm the diagnosis.",
      "ರೋಗನಿರ್ಣಯ ಖಚಿತಪಡಿಸಲು ವೈದ್ಯಕೀಯವಾಗಿ ಅಗತ್ಯವಿದ್ದಾಗ ರಕ್ತ ಪರೀಕ್ಷೆ, ಅಲ್ಟ್ರಾಸೌಂಡ್, ಇಮೇಜಿಂಗ್ ಅಥವಾ ಇತರ ತಪಾಸಣೆಗಳನ್ನು ಶಿಫಾರಸು ಮಾಡಬಹುದು.",
    ),
  },
  {
    title: t("Personalised Treatment Plan", "ವೈಯಕ್ತಿಕ ಚಿಕಿತ್ಸಾ ಯೋಜನೆ"),
    text: t(
      "The surgeon explains suitable treatment options, potential benefits, risks and alternatives so you can make an informed decision.",
      "ಸೂಕ್ತ ಚಿಕಿತ್ಸಾ ಆಯ್ಕೆಗಳು, ಸಂಭಾವ್ಯ ಪ್ರಯೋಜನಗಳು, ಅಪಾಯಗಳು ಮತ್ತು ಪರ್ಯಾಯಗಳನ್ನು ಶಸ್ತ್ರಚಿಕಿತ್ಸಕರು ವಿವರಿಸುತ್ತಾರೆ, ಇದರಿಂದ ನೀವು ಮಾಹಿತಿಯುಕ್ತ ನಿರ್ಧಾರ ತೆಗೆದುಕೊಳ್ಳಬಹುದು.",
    ),
  },
];

export const GS_PREPARATION_ITEMS: BilingualText[] = [
  t("Preoperative assessment", "ಶಸ್ತ್ರಚಿಕಿತ್ಸಾ ಪೂರ್ವ ಮೌಲ್ಯಮಾಪನ"),
  t(
    "Review of medical history and current medicines",
    "ವೈದ್ಯಕೀಯ ಇತಿಹಾಸ ಮತ್ತು ಪ್ರಸ್ತುತ ಔಷಧಿಗಳ ಪರಿಶೀಲನೆ",
  ),
  t(
    "Investigations advised by your surgeon",
    "ನಿಮ್ಮ ಶಸ್ತ್ರಚಿಕಿತ್ಸಕರು ಸೂಚಿಸಿದ ತಪಾಸಣೆಗಳು",
  ),
  t(
    "Fasting instructions where required",
    "ಅಗತ್ಯವಿದ್ದಲ್ಲಿ ಉಪವಾಸದ ಸೂಚನೆಗಳು",
  ),
  t(
    "Anaesthesia assessment when applicable",
    "ಅಗತ್ಯವಿದ್ದಲ್ಲಿ ಅರಿವಳಿಕೆ ತಜ್ಞರ ಮೌಲ್ಯಮಾಪನ",
  ),
  t(
    "Arranging support at home after discharge",
    "ಡಿಸ್ಚಾರ್ಜ್ ನಂತರ ಮನೆಯಲ್ಲಿ ಸಹಾಯದ ವ್ಯವಸ್ಥೆ",
  ),
];

export const GS_RECOVERY_ITEMS: { title: BilingualText; text: BilingualText }[] = [
  {
    title: t("Wound care", "ಗಾಯದ ಆರೈಕೆ"),
    text: t(
      "Keep the surgical area clean and follow the wound-care instructions provided by your team.",
      "ಶಸ್ತ್ರಚಿಕಿತ್ಸಾ ಭಾಗವನ್ನು ಸ್ವಚ್ಛವಾಗಿಡಿ ಮತ್ತು ನಿಮ್ಮ ತಂಡ ನೀಡಿದ ಗಾಯದ ಆರೈಕೆ ಸೂಚನೆಗಳನ್ನು ಪಾಲಿಸಿ.",
    ),
  },
  {
    title: t("Medication", "ಔಷಧಿ"),
    text: t(
      "Take medicines exactly as prescribed, including pain relief and any preventive medication.",
      "ನೋವು ನಿವಾರಕ ಮತ್ತು ತಡೆಗಟ್ಟುವ ಔಷಧಗಳನ್ನು ಒಳಗೊಂಡಂತೆ ಔಷಧಿಗಳನ್ನು ಸೂಚಿಸಿದಂತೆ ತೆಗೆದುಕೊಳ್ಳಿ.",
    ),
  },
  {
    title: t("Gradual mobilisation", "ಕ್ರಮೇಣ ಚಲನೆ"),
    text: t(
      "Move and walk as advised. Early gentle movement can support recovery, but avoid strain.",
      "ಸೂಚಿಸಿದಂತೆ ಚಲಿಸಿ ಮತ್ತು ನಡೆಯಿರಿ. ಮೆದುವಾದ ಚಲನೆ ಚೇತರಿಕೆಗೆ ಸಹಾಯಕ, ಆದರೆ ಒತ್ತಡವನ್ನು ತಪ್ಪಿಸಿ.",
    ),
  },
  {
    title: t("Diet", "ಆಹಾರ"),
    text: t(
      "Follow the dietary guidance given for your procedure and drink enough fluids.",
      "ನಿಮ್ಮ ಶಸ್ತ್ರಚಿಕಿತ್ಸೆಗೆ ನೀಡಿದ ಆಹಾರ ಮಾರ್ಗದರ್ಶನವನ್ನು ಪಾಲಿಸಿ ಮತ್ತು ಸಾಕಷ್ಟು ದ್ರವ ಸೇವಿಸಿ.",
    ),
  },
  {
    title: t("Activity restrictions", "ಚಟುವಟಿಕೆಗಳ ಮೇಲಿನ ನಿರ್ಬಂಧ"),
    text: t(
      "Avoid heavy lifting and strenuous activity until your surgeon clears you.",
      "ನಿಮ್ಮ ಶಸ್ತ್ರಚಿಕಿತ್ಸಕರು ಅನುಮತಿ ನೀಡುವವರೆಗೆ ಭಾರ ಎತ್ತುವುದು ಮತ್ತು ಕಠಿಣ ಚಟುವಟಿಕೆಗಳನ್ನು ತಪ್ಪಿಸಿ.",
    ),
  },
  {
    title: t("Follow-up appointments", "ಅನುಸರಣಾ ಭೇಟಿಗಳು"),
    text: t(
      "Attend reviews as scheduled and report fever, increasing pain, bleeding or wound concerns promptly.",
      "ನಿಗದಿತ ಪರಿಶೀಲನೆಗಳಿಗೆ ಬನ್ನಿ ಮತ್ತು ಜ್ವರ, ಹೆಚ್ಚುತ್ತಿರುವ ನೋವು, ರಕ್ತಸ್ರಾವ ಅಥವಾ ಗಾಯದ ಸಮಸ್ಯೆಗಳನ್ನು ತಕ್ಷಣ ತಿಳಿಸಿ.",
    ),
  },
];

export const GS_TRUST_ITEMS: { title: BilingualText; text: BilingualText }[] = [
  {
    title: t("Surgical consultation", "ಶಸ್ತ್ರಚಿಕಿತ್ಸಾ ಸಮಾಲೋಚನೆ"),
    text: t(
      "Assessment of your symptoms and a treatment plan based on your clinical findings.",
      "ನಿಮ್ಮ ಲಕ್ಷಣಗಳ ತಪಾಸಣೆ ಮತ್ತು ವೈದ್ಯಕೀಯ ಫಲಿತಾಂಶಗಳ ಆಧಾರದ ಮೇಲೆ ಚಿಕಿತ್ಸಾ ಯೋಜನೆ.",
    ),
  },
  {
    title: t("General surgery expertise", "ಸಾಮಾನ್ಯ ಶಸ್ತ್ರಚಿಕಿತ್ಸಾ ಪರಿಣತಿ"),
    text: t(
      "Surgical care led by a qualified general surgeon with laparoscopic and laser proctology training.",
      "ಲ್ಯಾಪರೊಸ್ಕೋಪಿಕ್ ಮತ್ತು ಲೇಸರ್ ಪ್ರಾಕ್ಟಾಲಜಿ ತರಬೇತಿ ಹೊಂದಿರುವ ಅರ್ಹ ಜನರಲ್ ಸರ್ಜನ್ ನೇತೃತ್ವದ ಶಸ್ತ್ರಚಿಕಿತ್ಸಾ ಆರೈಕೆ.",
    ),
  },
  {
    title: t("Laparoscopic options", "ಲ್ಯಾಪರೊಸ್ಕೋಪಿಕ್ ಆಯ್ಕೆಗಳು"),
    text: t(
      "Minimally invasive approaches for selected operations, where clinically appropriate.",
      "ವೈದ್ಯಕೀಯವಾಗಿ ಸೂಕ್ತವಾದ ಆಯ್ದ ಶಸ್ತ್ರಚಿಕಿತ್ಸೆಗಳಿಗೆ ಕನಿಷ್ಠ ಆಕ್ರಮಣಕಾರಿ ವಿಧಾನಗಳು.",
    ),
  },
  {
    title: t("Modular operation theatre", "ಮಾಡ್ಯುಲರ್ ಆಪರೇಷನ್ ಥಿಯೇಟರ್"),
    text: t(
      "A modular operation theatre is listed among the hospital's facilities.",
      "ಆಸ್ಪತ್ರೆಯ ಸೌಲಭ್ಯಗಳ ಪಟ್ಟಿಯಲ್ಲಿ ಮಾಡ್ಯುಲರ್ ಆಪರೇಷನ್ ಥಿಯೇಟರ್ ಸೇರಿದೆ.",
    ),
  },
  {
    title: t("ICU and emergency support", "ಐಸಿಯು ಮತ್ತು ತುರ್ತು ಆರೈಕೆ"),
    text: t(
      "Intensive care and emergency care facilities support surgical patients when needed.",
      "ಅಗತ್ಯವಿದ್ದಾಗ ಶಸ್ತ್ರಚಿಕಿತ್ಸಾ ರೋಗಿಗಳಿಗೆ ಐಸಿಯು ಮತ್ತು ತುರ್ತು ಆರೈಕೆ ಸೌಲಭ್ಯಗಳ ಬೆಂಬಲ.",
    ),
  },
  {
    title: t("Before and after guidance", "ಮೊದಲು ಮತ್ತು ನಂತರದ ಮಾರ್ಗದರ್ಶನ"),
    text: t(
      "Preoperative preparation and postoperative care instructions explained clearly.",
      "ಶಸ್ತ್ರಚಿಕಿತ್ಸಾ ಪೂರ್ವ ಸಿದ್ಧತೆ ಮತ್ತು ನಂತರದ ಆರೈಕೆ ಸೂಚನೆಗಳ ಸ್ಪಷ್ಟ ವಿವರಣೆ.",
    ),
  },
];

export const GS_FAQS: {
  id: string;
  question: BilingualText;
  answer: BilingualText;
  links?: { label: BilingualText; to: string }[];
}[] = [
  {
    id: "gs-conditions",
    question: t(
      "What conditions does a general surgeon treat?",
      "ಜನರಲ್ ಸರ್ಜನ್ ಯಾವ ಸಮಸ್ಯೆಗಳಿಗೆ ಚಿಕಿತ್ಸೆ ನೀಡುತ್ತಾರೆ?",
    ),
    answer: t(
      "General surgeons assess conditions such as gallstones, appendicitis, hernias, selected gastrointestinal problems, anorectal conditions, and certain cysts or soft-tissue lumps. The right treatment is decided after clinical assessment.",
      "ಜನರಲ್ ಸರ್ಜನ್‌ಗಳು ಪಿತ್ತಕಲ್ಲುಗಳು, ಅಪೆಂಡಿಸೈಟಿಸ್, ಹರ್ನಿಯಾ, ಆಯ್ದ ಜೀರ್ಣಾಂಗ ಸಮಸ್ಯೆಗಳು, ಗುದ ಮತ್ತು ಗುದನಾಳದ ಸಮಸ್ಯೆಗಳು ಹಾಗೂ ಕೆಲವು ಸಿಸ್ಟ್ ಅಥವಾ ಮೃದು ಅಂಗಾಂಶದ ಗಡ್ಡೆಗಳನ್ನು ಪರೀಕ್ಷಿಸುತ್ತಾರೆ. ವೈದ್ಯಕೀಯ ತಪಾಸಣೆಯ ನಂತರ ಸೂಕ್ತ ಚಿಕಿತ್ಸೆ ನಿರ್ಧರಿಸಲಾಗುತ್ತದೆ.",
    ),
  },
  {
    id: "gs-when",
    question: t(
      "When should I consult a general surgeon?",
      "ನಾನು ಯಾವಾಗ ಜನರಲ್ ಸರ್ಜನ್ ಅನ್ನು ಸಂಪರ್ಕಿಸಬೇಕು?",
    ),
    answer: t(
      "Consider a consultation for persistent abdominal pain, a new or enlarging lump, groin swelling, recurring gallstone symptoms, persistent rectal bleeding, or pain and discharge near the anus. Sudden severe pain, persistent vomiting, fainting or heavy bleeding needs urgent medical attention.",
      "ನಿರಂತರ ಹೊಟ್ಟೆ ನೋವು, ಹೊಸದಾಗಿ ಕಾಣಿಸಿಕೊಂಡ ಅಥವಾ ದೊಡ್ಡದಾಗುತ್ತಿರುವ ಗಡ್ಡೆ, ತೊಡೆಸಂದಿನ ಊತ, ಪದೇ ಪದೇ ಪಿತ್ತಕಲ್ಲಿನ ಲಕ್ಷಣಗಳು, ನಿರಂತರ ಗುದದ ರಕ್ತಸ್ರಾವ ಅಥವಾ ಗುದದ ಬಳಿ ನೋವು ಮತ್ತು ಸ್ರಾವ ಇದ್ದರೆ ಸಮಾಲೋಚನೆ ಪಡೆಯಿರಿ. ಹಠಾತ್ ತೀವ್ರ ನೋವು, ನಿರಂತರ ವಾಂತಿ, ಮೂರ್ಛೆ ಅಥವಾ ಹೆಚ್ಚಿನ ರಕ್ತಸ್ರಾವಕ್ಕೆ ತಕ್ಷಣ ವೈದ್ಯಕೀಯ ಸಹಾಯ ಅಗತ್ಯ.",
    ),
  },
  {
    id: "gs-gallstones",
    question: t(
      "Do all gallbladder stones require surgery?",
      "ಎಲ್ಲಾ ಪಿತ್ತಕೋಶದ ಕಲ್ಲುಗಳಿಗೂ ಶಸ್ತ್ರಚಿಕಿತ್ಸೆ ಅಗತ್ಯವೇ?",
    ),
    answer: t(
      "No. Stones that cause no symptoms may not need immediate surgery. Recurrent pain, inflammation or complications usually call for assessment, and selected symptomatic patients may be advised gallbladder removal. The decision is individual.",
      "ಇಲ್ಲ. ಯಾವುದೇ ಲಕ್ಷಣಗಳನ್ನು ಉಂಟುಮಾಡದ ಕಲ್ಲುಗಳಿಗೆ ತಕ್ಷಣ ಶಸ್ತ್ರಚಿಕಿತ್ಸೆ ಅಗತ್ಯವಿಲ್ಲದಿರಬಹುದು. ಪದೇ ಪದೇ ನೋವು, ಉರಿಯೂತ ಅಥವಾ ತೊಂದರೆಗಳಿದ್ದರೆ ತಪಾಸಣೆ ಅಗತ್ಯ; ಆಯ್ದ ಲಕ್ಷಣಗಳಿರುವ ರೋಗಿಗಳಿಗೆ ಪಿತ್ತಕೋಶ ತೆಗೆಯುವಿಕೆಯನ್ನು ಸೂಚಿಸಬಹುದು. ನಿರ್ಧಾರ ವೈಯಕ್ತಿಕವಾಗಿರುತ್ತದೆ.",
    ),
    links: [
      {
        label: t("Laparoscopic surgery guide", "ಲ್ಯಾಪರೊಸ್ಕೋಪಿಕ್ ಶಸ್ತ್ರಚಿಕಿತ್ಸೆ ಮಾರ್ಗದರ್ಶಿ"),
        to: ROUTES.laparoscopic,
      },
    ],
  },
  {
    id: "gs-hernia",
    question: t(
      "What are the treatment options for hernia?",
      "ಹರ್ನಿಯಾದ ಚಿಕಿತ್ಸಾ ಆಯ್ಕೆಗಳೇನು?",
    ),
    answer: t(
      "Treatment depends on the hernia type, size, symptoms and your overall health. Some hernias may be monitored, while others are repaired with open or laparoscopic surgery. A hernia that becomes very painful, hard or cannot be pushed back needs urgent review.",
      "ಚಿಕಿತ್ಸೆ ಹರ್ನಿಯಾ ಪ್ರಕಾರ, ಗಾತ್ರ, ಲಕ್ಷಣಗಳು ಮತ್ತು ನಿಮ್ಮ ಆರೋಗ್ಯವನ್ನು ಅವಲಂಬಿಸಿರುತ್ತದೆ. ಕೆಲವು ಹರ್ನಿಯಾಗಳನ್ನು ಗಮನಿಸುತ್ತಿರಬಹುದು; ಇನ್ನು ಕೆಲವನ್ನು ತೆರೆದ ಅಥವಾ ಲ್ಯಾಪರೊಸ್ಕೋಪಿಕ್ ಶಸ್ತ್ರಚಿಕಿತ್ಸೆಯಿಂದ ದುರಸ್ತಿ ಮಾಡಲಾಗುತ್ತದೆ. ತೀವ್ರ ನೋವು, ಗಟ್ಟಿಯಾಗುವುದು ಅಥವಾ ಒಳಕ್ಕೆ ತಳ್ಳಲಾಗದಿದ್ದರೆ ತಕ್ಷಣ ಪರೀಕ್ಷೆ ಅಗತ್ಯ.",
    ),
  },
  {
    id: "gs-appendicitis",
    question: t(
      "Is appendicitis always treated with surgery?",
      "ಅಪೆಂಡಿಸೈಟಿಸ್‌ಗೆ ಯಾವಾಗಲೂ ಶಸ್ತ್ರಚಿಕಿತ್ಸೆ ಮಾಡಲಾಗುತ್ತದೆಯೇ?",
    ),
    answer: t(
      "Appendectomy is the usual treatment when appendicitis is confirmed. Management can vary with the clinical findings, so suspected appendicitis should be assessed promptly rather than treated at home.",
      "ಅಪೆಂಡಿಸೈಟಿಸ್ ದೃಢಪಟ್ಟಾಗ ಸಾಮಾನ್ಯವಾಗಿ ಅಪೆಂಡೆಕ್ಟಮಿ ಮಾಡಲಾಗುತ್ತದೆ. ವೈದ್ಯಕೀಯ ಫಲಿತಾಂಶಗಳ ಆಧಾರದ ಮೇಲೆ ಚಿಕಿತ್ಸೆ ಬದಲಾಗಬಹುದು; ಆದ್ದರಿಂದ ಅಪೆಂಡಿಸೈಟಿಸ್ ಶಂಕೆಯನ್ನು ಮನೆಯಲ್ಲಿ ನಿರ್ಲಕ್ಷಿಸದೆ ತಕ್ಷಣ ತಪಾಸಣೆ ಮಾಡಿಸಿ.",
    ),
  },
  {
    id: "gs-open-vs-laparoscopic",
    question: t(
      "What is the difference between open and laparoscopic surgery?",
      "ತೆರೆದ ಮತ್ತು ಲ್ಯಾಪರೊಸ್ಕೋಪಿಕ್ ಶಸ್ತ್ರಚಿಕಿತ್ಸೆಯ ನಡುವಿನ ವ್ಯತ್ಯಾಸವೇನು?",
    ),
    answer: t(
      "Open surgery uses a single larger incision. Laparoscopic surgery uses small incisions, a camera and specialised instruments. Either approach may be appropriate depending on the operation, your medical history and the surgeon's assessment.",
      "ತೆರೆದ ಶಸ್ತ್ರಚಿಕಿತ್ಸೆಯಲ್ಲಿ ಒಂದು ದೊಡ್ಡ ಛೇದನ ಬಳಸಲಾಗುತ್ತದೆ. ಲ್ಯಾಪರೊಸ್ಕೋಪಿಕ್ ಶಸ್ತ್ರಚಿಕಿತ್ಸೆಯಲ್ಲಿ ಸಣ್ಣ ಛೇದನಗಳು, ಕ್ಯಾಮೆರಾ ಮತ್ತು ವಿಶೇಷ ಉಪಕರಣಗಳನ್ನು ಬಳಸಲಾಗುತ್ತದೆ. ಶಸ್ತ್ರಚಿಕಿತ್ಸೆ, ನಿಮ್ಮ ವೈದ್ಯಕೀಯ ಇತಿಹಾಸ ಮತ್ತು ಶಸ್ತ್ರಚಿಕಿತ್ಸಕರ ತಪಾಸಣೆಯ ಆಧಾರದ ಮೇಲೆ ಯಾವುದೇ ವಿಧಾನ ಸೂಕ್ತವಾಗಬಹುದು.",
    ),
    links: [
      {
        label: t("Compare approaches in detail", "ವಿಧಾನಗಳನ್ನು ವಿವರವಾಗಿ ಹೋಲಿಸಿ"),
        to: ROUTES.laparoscopic,
      },
    ],
  },
  {
    id: "gs-laser",
    question: t(
      "Can piles and fistula be treated with laser?",
      "ಮೂಲವ್ಯಾಧಿ ಮತ್ತು ಫಿಸ್ಟುಲಾವನ್ನು ಲೇಸರ್‌ನಿಂದ ಚಿಕಿತ್ಸೆ ಮಾಡಬಹುದೇ?",
    ),
    answer: t(
      "Laser-assisted treatment is one option for selected cases of piles and fistula. Suitability depends on the condition, its severity and the proctology assessment. Not every patient is treated with laser, and conventional surgery remains appropriate in some cases.",
      "ಆಯ್ದ ಮೂಲವ್ಯಾಧಿ ಮತ್ತು ಫಿಸ್ಟುಲಾ ಪ್ರಕರಣಗಳಿಗೆ ಲೇಸರ್ ಸಹಾಯಕ ಚಿಕಿತ್ಸೆ ಒಂದು ಆಯ್ಕೆ. ಸೂಕ್ತತೆ ಸಮಸ್ಯೆ, ಅದರ ತೀವ್ರತೆ ಮತ್ತು ಪ್ರಾಕ್ಟಾಲಜಿ ತಪಾಸಣೆಯನ್ನು ಅವಲಂಬಿಸಿರುತ್ತದೆ. ಎಲ್ಲಾ ರೋಗಿಗಳಿಗೂ ಲೇಸರ್ ಚಿಕಿತ್ಸೆ ನೀಡಲಾಗುವುದಿಲ್ಲ; ಕೆಲವು ಸಂದರ್ಭಗಳಲ್ಲಿ ಸಾಂಪ್ರದಾಯಿಕ ಶಸ್ತ್ರಚಿಕಿತ್ಸೆ ಸೂಕ್ತವಾಗಿರುತ್ತದೆ.",
    ),
    links: [
      {
        label: t("Laser surgery & proctology guide", "ಲೇಸರ್ ಶಸ್ತ್ರಚಿಕಿತ್ಸೆ ಮತ್ತು ಪ್ರಾಕ್ಟಾಲಜಿ ಮಾರ್ಗದರ್ಶಿ"),
        to: ROUTES.laserProctology,
      },
    ],
  },
  {
    id: "gs-preparation",
    question: t(
      "How do I prepare for surgery?",
      "ಶಸ್ತ್ರಚಿಕಿತ್ಸೆಗೆ ನಾನು ಹೇಗೆ ಸಿದ್ಧರಾಗಬೇಕು?",
    ),
    answer: t(
      "Your surgical team will explain preoperative tests, medicine review, fasting instructions and anaesthesia assessment. Follow the specific instructions given to you and do not stop or change any medicine on your own.",
      "ನಿಮ್ಮ ಶಸ್ತ್ರಚಿಕಿತ್ಸಾ ತಂಡವು ಪೂರ್ವ ತಪಾಸಣೆಗಳು, ಔಷಧಿ ಪರಿಶೀಲನೆ, ಉಪವಾಸ ಸೂಚನೆಗಳು ಮತ್ತು ಅರಿವಳಿಕೆ ಮೌಲ್ಯಮಾಪನದ ಬಗ್ಗೆ ವಿವರಿಸುತ್ತದೆ. ನಿಮಗೆ ನೀಡಿದ ನಿರ್ದಿಷ್ಟ ಸೂಚನೆಗಳನ್ನು ಪಾಲಿಸಿ; ಯಾವುದೇ ಔಷಧಿಯನ್ನು ಸ್ವಂತ ನಿರ್ಧಾರದಿಂದ ನಿಲ್ಲಿಸಬೇಡಿ ಅಥವಾ ಬದಲಿಸಬೇಡಿ.",
    ),
  },
  {
    id: "gs-recovery",
    question: t(
      "How long does recovery take after general surgery?",
      "ಸಾಮಾನ್ಯ ಶಸ್ತ್ರಚಿಕಿತ್ಸೆಯ ನಂತರ ಚೇತರಿಕೆಗೆ ಎಷ್ಟು ಸಮಯ ತೆಗೆದುಕೊಳ್ಳುತ್ತದೆ?",
    ),
    answer: t(
      "Recovery varies with the operation, the technique used, your overall health and how your body heals. Your surgeon will advise on activity, wound care, diet and follow-up based on your procedure.",
      "ಚೇತರಿಕೆ ಶಸ್ತ್ರಚಿಕಿತ್ಸೆ, ಬಳಸಿದ ವಿಧಾನ, ನಿಮ್ಮ ಆರೋಗ್ಯ ಮತ್ತು ದೇಹದ ಗುಣಮುಖದ ವೇಗವನ್ನು ಅವಲಂಬಿಸಿರುತ್ತದೆ. ನಿಮ್ಮ ಶಸ್ತ್ರಚಿಕಿತ್ಸಕರು ಚಟುವಟಿಕೆ, ಗಾಯದ ಆರೈಕೆ, ಆಹಾರ ಮತ್ತು ಅನುಸರಣಾ ಭೇಟಿಗಳ ಬಗ್ಗೆ ಸೂಚನೆ ನೀಡುತ್ತಾರೆ.",
    ),
  },
  {
    id: "gs-book",
    question: t(
      "How can I book a consultation at Healing Hands Hospital?",
      "ಹೀಲಿಂಗ್ ಹ್ಯಾಂಡ್ಸ್ ಆಸ್ಪತ್ರೆಯಲ್ಲಿ ಸಮಾಲೋಚನೆ ಹೇಗೆ ಕಾಯ್ದಿರಿಸಬಹುದು?",
    ),
    answer: t(
      "You can call the hospital reception, send a WhatsApp message, or use the appointment enquiry on the contact page. Our team will confirm the available consultation slot.",
      "ಆಸ್ಪತ್ರೆಯ ಸ್ವಾಗತ ಕೇಂದ್ರಕ್ಕೆ ಕರೆ ಮಾಡಿ, ವಾಟ್ಸಾಪ್ ಸಂದೇಶ ಕಳುಹಿಸಿ ಅಥವಾ ಸಂಪರ್ಕ ಪುಟದಲ್ಲಿನ ಅಪಾಯಿಂಟ್‌ಮೆಂಟ್ ವಿಚಾರಣೆ ಬಳಸಿ. ಲಭ್ಯವಿರುವ ಸಮಾಲೋಚನಾ ಸಮಯವನ್ನು ನಮ್ಮ ತಂಡ ಖಚಿತಪಡಿಸುತ್ತದೆ.",
    ),
    links: [
      {
        label: t("Contact & appointment enquiry", "ಸಂಪರ್ಕ ಮತ್ತು ಅಪಾಯಿಂಟ್‌ಮೆಂಟ್ ವಿಚಾರಣೆ"),
        to: ROUTES.contact,
      },
    ],
  },
];
