import { ROUTES } from "../config/hospital";
import type { BilingualText } from "./i18n";

/**
 * Page-specific content for /specialities/gynaecology.
 * Content is deliberately conservative, describes common gynaecological
 * practice, and never promises a diagnosis, outcome or service availability.
 * Gynaecology is a visiting-specialist service at Healing Hands, so no
 * practitioner name, qualification or statistic is presented here.
 */

const t = (en: string, kn: string): BilingualText => ({ en, kn });

export const GYN_IMAGES = {
  hero: "/assets/optimized/gynaecology/hh-gyn-hero-1672w.webp",
  bleeding:
    "/assets/optimized/gynaecology/hh-gyn-menstrual-bleeding-1672w.webp",
  pcos: "/assets/optimized/gynaecology/hh-gyn-pcos-1672w.webp",
  fibroids: "/assets/optimized/gynaecology/hh-gyn-fibroids-1672w.webp",
  ovarianCyst:
    "/assets/optimized/gynaecology/hh-gyn-ovarian-cyst-1672w.webp",
  endometriosis:
    "/assets/optimized/gynaecology/hh-gyn-endometriosis-1672w.webp",
  antenatal:
    "/assets/optimized/gynaecology/hh-gyn-antenatal-care-1672w.webp",
} as const;

export interface GynaecologyCondition {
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

export const GYN_CONDITIONS: GynaecologyCondition[] = [
  {
    id: "pregnancy-delivery-care",
    name: t(
      "Pregnancy, Normal Delivery & LSCS",
      "ಗರ್ಭಧಾರಣೆ, ಸಾಮಾನ್ಯ ಹೆರಿಗೆ ಮತ್ತು ಎಲ್‌ಎಸ್‌ಸಿಎಸ್",
    ),
    description: t(
      "Antenatal care through pregnancy, with planning for the mode of delivery. A normal vaginal delivery is supported where it is safe, and a caesarean section (LSCS) is advised when there is a medical reason for it.",
      "ಗರ್ಭಧಾರಣೆಯ ಉದ್ದಕ್ಕೂ ಪ್ರಸವಪೂರ್ವ ಆರೈಕೆ ಮತ್ತು ಹೆರಿಗೆಯ ವಿಧಾನದ ಯೋಜನೆ. ಸುರಕ್ಷಿತವಾದಾಗ ಸಾಮಾನ್ಯ ಹೆರಿಗೆಗೆ ಬೆಂಬಲ ನೀಡಲಾಗುತ್ತದೆ; ವೈದ್ಯಕೀಯ ಕಾರಣವಿದ್ದಾಗ ಸಿಸೇರಿಯನ್ (ಎಲ್‌ಎಸ್‌ಸಿಎಸ್) ಸೂಚಿಸಲಾಗುತ್ತದೆ.",
    ),
    treatment: t(
      "Care includes scheduled antenatal check-ups, blood tests and scans as advised, and discussion of your delivery plan. The mode of delivery is decided by the obstetric team on clinical grounds, with your safety and the baby's safety first.",
      "ಸೂಚಿಸಿದಂತೆ ನಿಗದಿತ ಪ್ರಸವಪೂರ್ವ ತಪಾಸಣೆ, ರಕ್ತ ಪರೀಕ್ಷೆ ಮತ್ತು ಸ್ಕ್ಯಾನ್, ಹಾಗೂ ನಿಮ್ಮ ಹೆರಿಗೆ ಯೋಜನೆಯ ಚರ್ಚೆ ಇದರಲ್ಲಿ ಸೇರಿವೆ. ನಿಮ್ಮ ಮತ್ತು ಮಗುವಿನ ಸುರಕ್ಷತೆಯನ್ನು ಮೊದಲಿಗೆ ಇಟ್ಟುಕೊಂಡು ವೈದ್ಯಕೀಯ ಕಾರಣಗಳ ಆಧಾರದಲ್ಲಿ ಹೆರಿಗೆಯ ವಿಧಾನವನ್ನು ನಿರ್ಧರಿಸಲಾಗುತ್ತದೆ.",
    ),
    symptoms: [
      t(
        "Confirmed pregnancy needing antenatal check-ups",
        "ಪ್ರಸವಪೂರ್ವ ತಪಾಸಣೆ ಅಗತ್ಯವಿರುವ ದೃಢೀಕೃತ ಗರ್ಭಧಾರಣೆ",
      ),
      t(
        "Questions about normal delivery or caesarean section",
        "ಸಾಮಾನ್ಯ ಹೆರಿಗೆ ಅಥವಾ ಸಿಸೇರಿಯನ್ ಬಗ್ಗೆ ಪ್ರಶ್ನೆಗಳು",
      ),
      t(
        "Bleeding, pain, reduced fetal movement or high blood pressure in pregnancy",
        "ಗರ್ಭಧಾರಣೆಯಲ್ಲಿ ರಕ್ತಸ್ರಾವ, ನೋವು, ಮಗುವಿನ ಚಲನೆ ಕಡಿಮೆಯಾಗುವುದು ಅಥವಾ ಅಧಿಕ ರಕ್ತದೊತ್ತಡ",
      ),
      t(
        "Pre-existing conditions such as diabetes or thyroid problems",
        "ಮಧುಮೇಹ ಅಥವಾ ಥೈರಾಯ್ಡ್‌ನಂತಹ ಹಿಂದಿನಿಂದ ಇರುವ ಸಮಸ್ಯೆಗಳು",
      ),
    ],
    image: GYN_IMAGES.antenatal,
    imageAlt: t(
      "Representative image of a pregnant woman and her partner in a maternity consultation",
      "ಹೆರಿಗೆ ಸಮಾಲೋಚನೆಯಲ್ಲಿ ಗರ್ಭಿಣಿ ಮಹಿಳೆ ಮತ್ತು ಆಕೆಯ ಸಂಗಾತಿಯ ಪ್ರಾತಿನಿಧಿಕ ಚಿತ್ರ",
    ),
  },
  {
    id: "abnormal-uterine-bleeding",
    name: t("Abnormal Uterine Bleeding", "ಅಸಹಜ ಗರ್ಭಕೋಶ ರಕ್ತಸ್ರಾವ"),
    description: t(
      "Bleeding that is heavier, longer, more frequent or more irregular than usual. It is a common concern with many possible causes, including hormonal changes, fibroids, polyps and thyroid problems.",
      "ಸಾಮಾನ್ಯಕ್ಕಿಂತ ಹೆಚ್ಚು, ದೀರ್ಘ, ಪದೇ ಪದೇ ಅಥವಾ ಅನಿಯಮಿತವಾದ ರಕ್ತಸ್ರಾವ. ಇದು ಸಾಮಾನ್ಯ ಸಮಸ್ಯೆಯಾಗಿದ್ದು, ಹಾರ್ಮೋನ್ ಬದಲಾವಣೆ, ಫೈಬ್ರಾಯಿಡ್, ಪಾಲಿಪ್ ಮತ್ತು ಥೈರಾಯ್ಡ್ ಸಮಸ್ಯೆಗಳಂತಹ ಹಲವು ಕಾರಣಗಳಿರಬಹುದು.",
    ),
    treatment: t(
      "Assessment usually includes your history, an examination where appropriate, and an ultrasound. Treatment may include medication, a minor procedure, or surgery in selected cases.",
      "ಸಾಮಾನ್ಯವಾಗಿ ಇತಿಹಾಸ, ಸೂಕ್ತವಾದಾಗ ಪರೀಕ್ಷೆ ಮತ್ತು ಅಲ್ಟ್ರಾಸೌಂಡ್ ಮೂಲಕ ಮೌಲ್ಯಮಾಪನ ಮಾಡಲಾಗುತ್ತದೆ. ಚಿಕಿತ್ಸೆಯು ಔಷಧಿ, ಸಣ್ಣ ಪ್ರಕ್ರಿಯೆ ಅಥವಾ ಆಯ್ದ ಸಂದರ್ಭಗಳಲ್ಲಿ ಶಸ್ತ್ರಚಿಕಿತ್ಸೆಯನ್ನು ಒಳಗೊಳ್ಳಬಹುದು.",
    ),
    symptoms: [
      t(
        "Periods heavy enough to soak pads or clothes quickly",
        "ಪ್ಯಾಡ್ ಅಥವಾ ಬಟ್ಟೆಯನ್ನು ಬೇಗನೆ ಒದ್ದೆ ಮಾಡುವಷ್ಟು ಹೆಚ್ಚು ರಕ್ತಸ್ರಾವ",
      ),
      t(
        "Bleeding between periods or after intercourse",
        "ಋತುಸ್ರಾವದ ನಡುವೆ ಅಥವಾ ಸಂಭೋಗದ ನಂತರ ರಕ್ತಸ್ರಾವ",
      ),
      t(
        "Periods lasting longer than seven days",
        "ಏಳು ದಿನಗಳಿಗಿಂತ ಹೆಚ್ಚು ಕಾಲ ಮುಂದುವರಿಯುವ ಋತುಸ್ರಾವ",
      ),
      t(
        "Tiredness, breathlessness or pale skin",
        "ಆಯಾಸ, ಉಸಿರಾಟದ ತೊಂದರೆ ಅಥವಾ ಬಿಳಚಿಕೊಂಡ ಚರ್ಮ",
      ),
    ],
    image: GYN_IMAGES.bleeding,
    imageAlt: t(
      "Representative consultation image with an inset of the uterus and uterine lining",
      "ಗರ್ಭಕೋಶ ಮತ್ತು ಅದರ ಒಳಪದರದ ಚಿತ್ರಣದೊಂದಿಗೆ ಪ್ರಾತಿನಿಧಿಕ ಸಮಾಲೋಚನಾ ಚಿತ್ರ",
    ),
  },
  {
    id: "pcos",
    name: t(
      "Polycystic Ovary Syndrome (PCOS)",
      "ಪಾಲಿಸಿಸ್ಟಿಕ್ ಓವರಿ ಸಿಂಡ್ರೋಮ್ (ಪಿಸಿಒಎಸ್)",
    ),
    description: t(
      "A hormonal condition that can cause irregular or missed periods, acne, excess hair growth and multiple small follicles in the ovaries. Symptoms and their severity vary widely between women.",
      "ಅನಿಯಮಿತ ಅಥವಾ ತಪ್ಪಿಹೋದ ಋತುಸ್ರಾವ, ಮೊಡವೆ, ಅಧಿಕ ಕೂದಲು ಬೆಳವಣಿಗೆ ಮತ್ತು ಅಂಡಾಶಯದಲ್ಲಿ ಹಲವು ಸಣ್ಣ ಫಾಲಿಕಲ್‌ಗಳನ್ನು ಉಂಟುಮಾಡಬಹುದಾದ ಹಾರ್ಮೋನ್ ಸಮಸ್ಯೆ. ಲಕ್ಷಣಗಳು ಮತ್ತು ಅವುಗಳ ತೀವ್ರತೆ ಪ್ರತಿ ಮಹಿಳೆಗೂ ಬೇರೆ ಬೇರೆಯಾಗಿರುತ್ತದೆ.",
    ),
    treatment: t(
      "Management may include lifestyle measures, medication to regulate cycles, and treatment of related concerns. Care is planned around your symptoms and whether pregnancy is a goal.",
      "ಜೀವನಶೈಲಿ ಕ್ರಮಗಳು, ಚಕ್ರವನ್ನು ನಿಯಂತ್ರಿಸುವ ಔಷಧಿ ಮತ್ತು ಸಂಬಂಧಿತ ಸಮಸ್ಯೆಗಳ ಚಿಕಿತ್ಸೆಯನ್ನು ಒಳಗೊಳ್ಳಬಹುದು. ನಿಮ್ಮ ಲಕ್ಷಣಗಳು ಮತ್ತು ಗರ್ಭಧಾರಣೆಯ ಯೋಜನೆಯ ಆಧಾರದ ಮೇಲೆ ಆರೈಕೆ ಯೋಜಿಸಲಾಗುತ್ತದೆ.",
    ),
    symptoms: [
      t(
        "Irregular, infrequent or absent periods",
        "ಅನಿಯಮಿತ, ಅಪರೂಪದ ಅಥವಾ ಇಲ್ಲದ ಋತುಸ್ರಾವ",
      ),
      t(
        "Acne, oily skin or excess facial and body hair",
        "ಮೊಡವೆ, ಜಿಡ್ಡಿನ ಚರ್ಮ ಅಥವಾ ಮುಖ ಮತ್ತು ದೇಹದಲ್ಲಿ ಅಧಿಕ ಕೂದಲು",
      ),
      t(
        "Weight gain, particularly around the abdomen",
        "ತೂಕ ಹೆಚ್ಚಳ, ವಿಶೇಷವಾಗಿ ಹೊಟ್ಟೆಯ ಸುತ್ತ",
      ),
      t(
        "Difficulty conceiving or concerns about fertility",
        "ಗರ್ಭಧಾರಣೆಯಲ್ಲಿ ತೊಂದರೆ ಅಥವಾ ಫಲವತ್ತತೆಯ ಬಗ್ಗೆ ಚಿಂತೆ",
      ),
    ],
    image: GYN_IMAGES.pcos,
    imageAlt: t(
      "Representative consultation image with an inset of an ovary showing multiple small follicles",
      "ಹಲವು ಸಣ್ಣ ಫಾಲಿಕಲ್‌ಗಳಿರುವ ಅಂಡಾಶಯದ ಚಿತ್ರಣದೊಂದಿಗೆ ಪ್ರಾತಿನಿಧಿಕ ಸಮಾಲೋಚನಾ ಚಿತ್ರ",
    ),
  },
  {
    id: "fibroids",
    name: t("Uterine Fibroids", "ಗರ್ಭಕೋಶದ ಫೈಬ್ರಾಯಿಡ್"),
    description: t(
      "Non-cancerous growths that develop in or around the uterus. Many cause no symptoms at all; others cause heavy bleeding, pressure or pain, depending on their size and position.",
      "ಗರ್ಭಕೋಶದಲ್ಲಿ ಅಥವಾ ಅದರ ಸುತ್ತಲೂ ಬೆಳೆಯುವ ಕ್ಯಾನ್ಸರ್ ಅಲ್ಲದ ಗಡ್ಡೆಗಳು. ಹಲವು ಯಾವುದೇ ಲಕ್ಷಣಗಳನ್ನು ಉಂಟುಮಾಡುವುದಿಲ್ಲ; ಗಾತ್ರ ಮತ್ತು ಸ್ಥಾನದ ಆಧಾರದ ಮೇಲೆ ಇನ್ನು ಕೆಲವು ಹೆಚ್ಚು ರಕ್ತಸ್ರಾವ, ಒತ್ತಡ ಅಥವಾ ನೋವನ್ನು ಉಂಟುಮಾಡಬಹುದು.",
    ),
    treatment: t(
      "Options depend on size, symptoms and future pregnancy plans. They include observation, medication and surgical options such as hysteroscopic or laparoscopic surgery; hysterectomy is considered in selected cases.",
      "ಗಾತ್ರ, ಲಕ್ಷಣಗಳು ಮತ್ತು ಭವಿಷ್ಯದ ಗರ್ಭಧಾರಣೆಯ ಯೋಜನೆಯ ಆಧಾರದ ಮೇಲೆ ಆಯ್ಕೆಗಳು ಬದಲಾಗುತ್ತವೆ. ವೀಕ್ಷಣೆ, ಔಷಧಿ ಮತ್ತು ಹಿಸ್ಟರೋಸ್ಕೋಪಿಕ್ ಅಥವಾ ಲ್ಯಾಪರೊಸ್ಕೋಪಿಕ್ ಶಸ್ತ್ರಚಿಕಿತ್ಸೆಯಂತಹ ಆಯ್ಕೆಗಳಿವೆ; ಆಯ್ದ ಸಂದರ್ಭಗಳಲ್ಲಿ ಹಿಸ್ಟರೆಕ್ಟಮಿಯನ್ನು ಪರಿಗಣಿಸಲಾಗುತ್ತದೆ.",
    ),
    symptoms: [
      t(
        "Heavy or prolonged periods",
        "ಹೆಚ್ಚು ಅಥವಾ ದೀರ್ಘಕಾಲದ ಋತುಸ್ರಾವ",
      ),
      t(
        "Pelvic pressure, heaviness or a feeling of fullness",
        "ಶ್ರೋಣಿಯಲ್ಲಿ ಒತ್ತಡ, ಭಾರ ಅಥವಾ ತುಂಬಿದ ಭಾವನೆ",
      ),
      t(
        "Frequent urination or constipation",
        "ಪದೇ ಪದೇ ಮೂತ್ರ ವಿಸರ್ಜನೆ ಅಥವಾ ಮಲಬದ್ಧತೆ",
      ),
      t(
        "Pain during periods or intercourse",
        "ಋತುಸ್ರಾವದ ಸಮಯದಲ್ಲಿ ಅಥವಾ ಸಂಭೋಗದಲ್ಲಿ ನೋವು",
      ),
    ],
    image: GYN_IMAGES.fibroids,
    imageAlt: t(
      "Representative consultation image with an inset of a uterus containing fibroids",
      "ಫೈಬ್ರಾಯಿಡ್‌ಗಳಿರುವ ಗರ್ಭಕೋಶದ ಚಿತ್ರಣದೊಂದಿಗೆ ಪ್ರಾತಿನಿಧಿಕ ಸಮಾಲೋಚನಾ ಚಿತ್ರ",
    ),
    learnMore: {
      label: t(
        "Learn about laparoscopic hysterectomy",
        "ಲ್ಯಾಪರೊಸ್ಕೋಪಿಕ್ ಹಿಸ್ಟರೆಕ್ಟಮಿ ಬಗ್ಗೆ ತಿಳಿಯಿರಿ",
      ),
      to: ROUTES.laparoscopic,
    },
  },
  {
    id: "ovarian-cysts",
    name: t("Ovarian Cysts", "ಅಂಡಾಶಯದ ಸಿಸ್ಟ್"),
    description: t(
      "Fluid-filled sacs that form in or on an ovary. Many are harmless and settle on their own, but a persistent, large or unusual cyst needs assessment.",
      "ಅಂಡಾಶಯದಲ್ಲಿ ಅಥವಾ ಅದರ ಮೇಲೆ ರೂಪುಗೊಳ್ಳುವ ದ್ರವ ತುಂಬಿದ ಚೀಲಗಳು. ಬಹುತೇಕವು ಹಾನಿಕಾರಕವಲ್ಲ ಮತ್ತು ತಾವಾಗಿಯೇ ಕರಗುತ್ತವೆ, ಆದರೆ ನಿರಂತರ, ದೊಡ್ಡ ಅಥವಾ ಅಸಾಮಾನ್ಯ ಸಿಸ್ಟ್‌ಗೆ ತಪಾಸಣೆ ಅಗತ್ಯ.",
    ),
    treatment: t(
      "Many cysts need only monitoring with follow-up scans. Persistent, large or suspicious cysts may need surgery, which can often be laparoscopic in selected cases.",
      "ಬಹುತೇಕ ಸಿಸ್ಟ್‌ಗಳಿಗೆ ಮುಂದಿನ ಸ್ಕ್ಯಾನ್‌ಗಳೊಂದಿಗೆ ವೀಕ್ಷಣೆ ಮಾತ್ರ ಸಾಕು. ನಿರಂತರ, ದೊಡ್ಡ ಅಥವಾ ಸಂಶಯಾಸ್ಪದ ಸಿಸ್ಟ್‌ಗಳಿಗೆ ಶಸ್ತ್ರಚಿಕಿತ್ಸೆ ಅಗತ್ಯವಾಗಬಹುದು; ಆಯ್ದ ಸಂದರ್ಭಗಳಲ್ಲಿ ಇದು ಲ್ಯಾಪರೊಸ್ಕೋಪಿಕ್ ಆಗಿರಬಹುದು.",
    ),
    symptoms: [
      t(
        "Pelvic pain, sometimes sharp or one-sided",
        "ಶ್ರೋಣಿಯ ನೋವು, ಕೆಲವೊಮ್ಮೆ ತೀಕ್ಷ್ಣ ಅಥವಾ ಒಂದು ಬದಿಯಲ್ಲಿ",
      ),
      t(
        "Bloating or abdominal fullness",
        "ಹೊಟ್ಟೆ ಉಬ್ಬರ ಅಥವಾ ತುಂಬಿದ ಭಾವನೆ",
      ),
      t(
        "Pain during intercourse or bowel movements",
        "ಸಂಭೋಗ ಅಥವಾ ಮಲ ವಿಸರ್ಜನೆಯ ಸಮಯದಲ್ಲಿ ನೋವು",
      ),
      t(
        "Irregular periods or urinary urgency",
        "ಅನಿಯಮಿತ ಋತುಸ್ರಾವ ಅಥವಾ ಮೂತ್ರದ ತುರ್ತು",
      ),
    ],
    image: GYN_IMAGES.ovarianCyst,
    imageAlt: t(
      "Representative consultation image with an inset of an ovary containing a fluid-filled cyst",
      "ದ್ರವ ತುಂಬಿದ ಸಿಸ್ಟ್ ಇರುವ ಅಂಡಾಶಯದ ಚಿತ್ರಣದೊಂದಿಗೆ ಪ್ರಾತಿನಿಧಿಕ ಸಮಾಲೋಚನಾ ಚಿತ್ರ",
    ),
    learnMore: {
      label: t(
        "Learn about laparoscopic ovarian cyst surgery",
        "ಲ್ಯಾಪರೊಸ್ಕೋಪಿಕ್ ಅಂಡಾಶಯ ಸಿಸ್ಟ್ ಶಸ್ತ್ರಚಿಕಿತ್ಸೆ ಬಗ್ಗೆ ತಿಳಿಯಿರಿ",
      ),
      to: ROUTES.laparoscopic,
    },
  },
  {
    id: "endometriosis",
    name: t("Endometriosis", "ಎಂಡೊಮೆಟ್ರಿಯೋಸಿಸ್"),
    description: t(
      "A condition where tissue similar to the lining of the uterus grows outside it, causing inflammation, pain and sometimes scarring. It can affect periods, daily life and fertility.",
      "ಗರ್ಭಕೋಶದ ಒಳಪದರಕ್ಕೆ ಹೋಲುವ ಅಂಗಾಂಶ ಗರ್ಭಕೋಶದ ಹೊರಗೆ ಬೆಳೆಯುವ ಸ್ಥಿತಿ. ಇದು ಉರಿಯೂತ, ನೋವು ಮತ್ತು ಕೆಲವೊಮ್ಮೆ ಗಾಯದ ಗುರುತುಗಳನ್ನು ಉಂಟುಮಾಡುತ್ತದೆ. ಇದು ಋತುಸ್ರಾವ, ದಿನನಿತ್ಯದ ಜೀವನ ಮತ್ತು ಫಲವತ್ತತೆಯನ್ನು ಪ್ರಭಾವಿಸಬಹುದು.",
    ),
    treatment: t(
      "Management may include pain relief, hormonal treatment and, for selected cases, laparoscopic surgery. The plan depends on symptoms, examination findings and pregnancy plans.",
      "ನೋವು ನಿವಾರಣೆ, ಹಾರ್ಮೋನ್ ಚಿಕಿತ್ಸೆ ಮತ್ತು ಆಯ್ದ ಸಂದರ್ಭಗಳಲ್ಲಿ ಲ್ಯಾಪರೊಸ್ಕೋಪಿಕ್ ಶಸ್ತ್ರಚಿಕಿತ್ಸೆಯನ್ನು ಒಳಗೊಳ್ಳಬಹುದು. ಯೋಜನೆಯು ಲಕ್ಷಣಗಳು, ತಪಾಸಣೆಯ ಫಲಿತಾಂಶಗಳು ಮತ್ತು ಗರ್ಭಧಾರಣೆಯ ಯೋಜನೆಯನ್ನು ಅವಲಂಬಿಸಿರುತ್ತದೆ.",
    ),
    symptoms: [
      t(
        "Period pain that affects work, study or sleep",
        "ಕೆಲಸ, ಓದು ಅಥವಾ ನಿದ್ರೆಯನ್ನು ಪ್ರಭಾವಿಸುವ ಋತುಸ್ರಾವದ ನೋವು",
      ),
      t(
        "Ongoing pelvic or lower back pain",
        "ನಿರಂತರ ಶ್ರೋಣಿ ಅಥವಾ ಬೆನ್ನು ನೋವು",
      ),
      t(
        "Pain during or after intercourse",
        "ಸಂಭೋಗದ ಸಮಯದಲ್ಲಿ ಅಥವಾ ನಂತರ ನೋವು",
      ),
      t(
        "Difficulty conceiving",
        "ಗರ್ಭಧಾರಣೆಯಲ್ಲಿ ತೊಂದರೆ",
      ),
    ],
    image: GYN_IMAGES.endometriosis,
    imageAlt: t(
      "Representative consultation image with an inset showing endometrial tissue outside the uterus",
      "ಗರ್ಭಕೋಶದ ಹೊರಗೆ ಎಂಡೊಮೆಟ್ರಿಯಲ್ ಅಂಗಾಂಶವನ್ನು ತೋರಿಸುವ ಚಿತ್ರಣದೊಂದಿಗೆ ಪ್ರಾತಿನಿಧಿಕ ಸಮಾಲೋಚನಾ ಚಿತ್ರ",
    ),
    learnMore: {
      label: t(
        "Learn about laparoscopic gynaecological procedures",
        "ಲ್ಯಾಪರೊಸ್ಕೋಪಿಕ್ ಸ್ತ್ರೀರೋಗ ಶಸ್ತ್ರಚಿಕಿತ್ಸೆಗಳ ಬಗ್ಗೆ ತಿಳಿಯಿರಿ",
      ),
      to: ROUTES.laparoscopic,
    },
  },
];

export const GYN_SCOPE_AREAS: { label: BilingualText; text: BilingualText }[] = [
  {
    label: t("Menstrual & bleeding problems", "ಋತುಚಕ್ರ ಮತ್ತು ರಕ್ತಸ್ರಾವ ಸಮಸ್ಯೆಗಳು"),
    text: t(
      "Heavy, prolonged, irregular or painful periods.",
      "ಹೆಚ್ಚು, ದೀರ್ಘ, ಅನಿಯಮಿತ ಅಥವಾ ನೋವಿನ ಋತುಸ್ರಾವ.",
    ),
  },
  {
    label: t("PCOS & hormonal concerns", "ಪಿಸಿಒಎಸ್ ಮತ್ತು ಹಾರ್ಮೋನ್ ಸಮಸ್ಯೆಗಳು"),
    text: t(
      "Irregular cycles, acne, excess hair growth and weight concerns.",
      "ಅನಿಯಮಿತ ಚಕ್ರ, ಮೊಡವೆ, ಅಧಿಕ ಕೂದಲು ಬೆಳವಣಿಗೆ ಮತ್ತು ತೂಕದ ಸಮಸ್ಯೆಗಳು.",
    ),
  },
  {
    label: t("Fibroids & uterine conditions", "ಫೈಬ್ರಾಯಿಡ್ ಮತ್ತು ಗರ್ಭಕೋಶದ ಸಮಸ್ಯೆಗಳು"),
    text: t(
      "Fibroids, polyps and other causes of abnormal bleeding.",
      "ಫೈಬ್ರಾಯಿಡ್, ಪಾಲಿಪ್ ಮತ್ತು ಅಸಹಜ ರಕ್ತಸ್ರಾವದ ಇತರ ಕಾರಣಗಳು.",
    ),
  },
  {
    label: t("Ovarian cysts & pelvic masses", "ಅಂಡಾಶಯದ ಸಿಸ್ಟ್ ಮತ್ತು ಶ್ರೋಣಿ ಗಡ್ಡೆಗಳು"),
    text: t(
      "Assessment and follow-up of cysts and pelvic swelling.",
      "ಸಿಸ್ಟ್ ಮತ್ತು ಶ್ರೋಣಿ ಊತದ ತಪಾಸಣೆ ಮತ್ತು ಮುಂದುವರಿದ ಆರೈಕೆ.",
    ),
  },
  {
    label: t("Endometriosis & pelvic pain", "ಎಂಡೊಮೆಟ್ರಿಯೋಸಿಸ್ ಮತ್ತು ಶ್ರೋಣಿ ನೋವು"),
    text: t(
      "Persistent pelvic pain, painful periods and related concerns.",
      "ನಿರಂತರ ಶ್ರೋಣಿ ನೋವು, ನೋವಿನ ಋತುಸ್ರಾವ ಮತ್ತು ಸಂಬಂಧಿತ ಸಮಸ್ಯೆಗಳು.",
    ),
  },
  {
    label: t("Pregnancy & delivery care", "ಗರ್ಭಧಾರಣೆ ಮತ್ತು ಹೆರಿಗೆ ಆರೈಕೆ"),
    text: t(
      "Antenatal check-ups, normal delivery and caesarean section (LSCS) planning.",
      "ಪ್ರಸವಪೂರ್ವ ತಪಾಸಣೆ, ಸಾಮಾನ್ಯ ಹೆರಿಗೆ ಮತ್ತು ಸಿಸೇರಿಯನ್ (ಎಲ್‌ಎಸ್‌ಸಿಎಸ್) ಯೋಜನೆ.",
    ),
  },
];

export const GYN_CONSULT_REASONS: BilingualText[] = [
  t(
    "Periods that are very heavy, prolonged or irregular",
    "ತುಂಬಾ ಹೆಚ್ಚು, ದೀರ್ಘ ಅಥವಾ ಅನಿಯಮಿತ ಋತುಸ್ರಾವ",
  ),
  t(
    "Bleeding between periods or after intercourse",
    "ಋತುಸ್ರಾವದ ನಡುವೆ ಅಥವಾ ಸಂಭೋಗದ ನಂತರ ರಕ್ತಸ್ರಾವ",
  ),
  t(
    "Period pain that disrupts work, study or sleep",
    "ಕೆಲಸ, ಓದು ಅಥವಾ ನಿದ್ರೆಯನ್ನು ಅಡ್ಡಿಪಡಿಸುವ ಋತುಸ್ರಾವದ ನೋವು",
  ),
  t(
    "Ongoing pelvic or lower-abdominal pain",
    "ನಿರಂತರ ಶ್ರೋಣಿ ಅಥವಾ ಕೆಳಹೊಟ್ಟೆಯ ನೋವು",
  ),
  t(
    "A lump, swelling or feeling of fullness in the lower abdomen",
    "ಕೆಳಹೊಟ್ಟೆಯಲ್ಲಿ ಗಡ್ಡೆ, ಊತ ಅಥವಾ ತುಂಬಿದ ಭಾವನೆ",
  ),
  t(
    "Irregular, infrequent or absent periods",
    "ಅನಿಯಮಿತ, ಅಪರೂಪದ ಅಥವಾ ಇಲ್ಲದ ಋತುಸ್ರಾವ",
  ),
  t(
    "Acne, excess hair growth or weight change with irregular cycles",
    "ಅನಿಯಮಿತ ಚಕ್ರದೊಂದಿಗೆ ಮೊಡವೆ, ಅಧಿಕ ಕೂದಲು ಅಥವಾ ತೂಕ ಬದಲಾವಣೆ",
  ),
  t(
    "Difficulty conceiving or questions about fertility",
    "ಗರ್ಭಧಾರಣೆಯಲ್ಲಿ ತೊಂದರೆ ಅಥವಾ ಫಲವತ್ತತೆಯ ಪ್ರಶ್ನೆಗಳು",
  ),
  t(
    "Antenatal check-ups or pregnancy-related concerns",
    "ಪ್ರಸವಪೂರ್ವ ತಪಾಸಣೆ ಅಥವಾ ಗರ್ಭಧಾರಣೆಗೆ ಸಂಬಂಧಿಸಿದ ಚಿಂತೆಗಳು",
  ),
  t(
    "Persistent discharge, itching or discomfort",
    "ನಿರಂತರ ಸ್ರಾವ, ತುರಿಕೆ ಅಥವಾ ಅಸಹನೆ",
  ),
];

export const GYN_CONSULTATION_STEPS: {
  title: BilingualText;
  text: BilingualText;
}[] = [
  {
    title: t("History and discussion", "ಇತಿಹಾಸ ಮತ್ತು ಚರ್ಚೆ"),
    text: t(
      "Your cycle pattern, symptoms, previous treatment and pregnancy plans are discussed in confidence.",
      "ನಿಮ್ಮ ಋತುಚಕ್ರದ ಕ್ರಮ, ಲಕ್ಷಣಗಳು, ಹಿಂದಿನ ಚಿಕಿತ್ಸೆ ಮತ್ತು ಗರ್ಭಧಾರಣೆಯ ಯೋಜನೆಗಳನ್ನು ಗೋಪ್ಯವಾಗಿ ಚರ್ಚಿಸಲಾಗುತ್ತದೆ.",
    ),
  },
  {
    title: t("Examination and tests", "ಪರೀಕ್ಷೆ ಮತ್ತು ತಪಾಸಣೆ"),
    text: t(
      "An examination is offered where appropriate. An ultrasound or laboratory tests may be advised.",
      "ಸೂಕ್ತವಾದಾಗ ಪರೀಕ್ಷೆಯನ್ನು ನೀಡಲಾಗುತ್ತದೆ. ಅಲ್ಟ್ರಾಸೌಂಡ್ ಅಥವಾ ಪ್ರಯೋಗಾಲಯ ಪರೀಕ್ಷೆಗಳನ್ನು ಸೂಚಿಸಬಹುದು.",
    ),
  },
  {
    title: t("Findings and options", "ಫಲಿತಾಂಶಗಳು ಮತ್ತು ಆಯ್ಕೆಗಳು"),
    text: t(
      "The findings are explained in plain language, along with the benefits, risks and alternatives of each option.",
      "ಫಲಿತಾಂಶಗಳನ್ನು ಸರಳ ಭಾಷೆಯಲ್ಲಿ ವಿವರಿಸಲಾಗುತ್ತದೆ; ಪ್ರತಿ ಆಯ್ಕೆಯ ಪ್ರಯೋಜನ, ಅಪಾಯ ಮತ್ತು ಪರ್ಯಾಯಗಳೊಂದಿಗೆ.",
    ),
  },
  {
    title: t("Your treatment plan", "ನಿಮ್ಮ ಚಿಕಿತ್ಸಾ ಯೋಜನೆ"),
    text: t(
      "A plan is agreed with you, including follow-up. If a service is not available here, referral is discussed.",
      "ಮುಂದಿನ ತಪಾಸಣೆ ಸೇರಿದಂತೆ ನಿಮ್ಮೊಂದಿಗೆ ಯೋಜನೆ ಒಪ್ಪಿಕೊಳ್ಳಲಾಗುತ್ತದೆ. ಇಲ್ಲಿ ಲಭ್ಯವಿಲ್ಲದ ಸೇವೆಗೆ ಬೇರೆಡೆ ಶಿಫಾರಸು ಮಾಡುವ ಬಗ್ಗೆ ಚರ್ಚಿಸಲಾಗುತ್ತದೆ.",
    ),
  },
];

export const GYN_PREPARATION_ITEMS: BilingualText[] = [
  t(
    "Bring previous reports, scans and prescriptions",
    "ಹಿಂದಿನ ವರದಿಗಳು, ಸ್ಕ್ಯಾನ್ ಮತ್ತು ಔಷಧಿ ಚೀಟಿಗಳನ್ನು ತನ್ನಿ",
  ),
  t(
    "Note the date of your last period and your usual cycle length",
    "ಕೊನೆಯ ಋತುಸ್ರಾವದ ದಿನಾಂಕ ಮತ್ತು ಸಾಮಾನ್ಯ ಚಕ್ರದ ಅವಧಿಯನ್ನು ಬರೆದುಕೊಂಡು ಬನ್ನಿ",
  ),
  t(
    "List all medicines, including hormonal pills or supplements",
    "ಹಾರ್ಮೋನ್ ಮಾತ್ರೆಗಳು ಅಥವಾ ಪೂರಕಗಳು ಸೇರಿದಂತೆ ಎಲ್ಲಾ ಔಷಧಿಗಳ ಪಟ್ಟಿ ತನ್ನಿ",
  ),
  t(
    "Note any allergies or previous reactions to medication",
    "ಔಷಧಿಗೆ ಅಲರ್ಜಿ ಅಥವಾ ಹಿಂದಿನ ಪ್ರತಿಕ್ರಿಯೆಗಳನ್ನು ತಿಳಿಸಿ",
  ),
  t(
    "Ask whether fasting is needed if a procedure is planned",
    "ಪ್ರಕ್ರಿಯೆ ಯೋಜಿಸಿದ್ದರೆ ಉಪವಾಸ ಅಗತ್ಯವೇ ಎಂದು ಕೇಳಿ",
  ),
  t(
    "Bring a family member if you would like support",
    "ಬೆಂಬಲ ಬೇಕಿದ್ದರೆ ಕುಟುಂಬದ ಸದಸ್ಯರನ್ನು ಕರೆತನ್ನಿ",
  ),
  t(
    "Write down your questions beforehand",
    "ನಿಮ್ಮ ಪ್ರಶ್ನೆಗಳನ್ನು ಮೊದಲೇ ಬರೆದುಕೊಳ್ಳಿ",
  ),
];

export const GYN_RECOVERY_ITEMS: {
  title: BilingualText;
  text: BilingualText;
}[] = [
  {
    title: t("Follow your discharge advice", "ಡಿಸ್ಚಾರ್ಜ್ ಸೂಚನೆಗಳನ್ನು ಪಾಲಿಸಿ"),
    text: t(
      "Recovery instructions are specific to your procedure. Follow the written advice you are given.",
      "ಚೇತರಿಕೆಯ ಸೂಚನೆಗಳು ನಿಮ್ಮ ಪ್ರಕ್ರಿಯೆಗೆ ನಿರ್ದಿಷ್ಟವಾಗಿರುತ್ತವೆ. ನಿಮಗೆ ನೀಡಿದ ಲಿಖಿತ ಸೂಚನೆಗಳನ್ನು ಪಾಲಿಸಿ.",
    ),
  },
  {
    title: t("Pain relief", "ನೋವು ನಿವಾರಣೆ"),
    text: t(
      "Take medication exactly as prescribed and ask before adding anything else.",
      "ಸೂಚಿಸಿದಂತೆಯೇ ಔಷಧಿ ತೆಗೆದುಕೊಳ್ಳಿ; ಬೇರೆ ಯಾವುದನ್ನೂ ಸೇರಿಸುವ ಮೊದಲು ಕೇಳಿ.",
    ),
  },
  {
    title: t("Bleeding and discharge", "ರಕ್ತಸ್ರಾವ ಮತ್ತು ಸ್ರಾವ"),
    text: t(
      "Some spotting can occur after procedures. Report heavy bleeding or foul-smelling discharge.",
      "ಪ್ರಕ್ರಿಯೆಗಳ ನಂತರ ಸ್ವಲ್ಪ ರಕ್ತಸ್ರಾವ ಸಾಮಾನ್ಯ. ಹೆಚ್ಚು ರಕ್ತಸ್ರಾವ ಅಥವಾ ದುರ್ವಾಸನೆ ಸ್ರಾವವನ್ನು ತಕ್ಷಣ ತಿಳಿಸಿ.",
    ),
  },
  {
    title: t("Activity and rest", "ಚಟುವಟಿಕೆ ಮತ್ತು ವಿಶ್ರಾಂತಿ"),
    text: t(
      "Avoid heavy lifting and strenuous activity for the period your specialist advises.",
      "ನಿಮ್ಮ ತಜ್ಞರು ಸೂಚಿಸಿದ ಅವಧಿವರೆಗೆ ಭಾರ ಎತ್ತುವುದು ಮತ್ತು ಕಠಿಣ ಚಟುವಟಿಕೆಗಳನ್ನು ತಪ್ಪಿಸಿ.",
    ),
  },
  {
    title: t("Hygiene", "ನೈರ್ಮಲ್ಯ"),
    text: t(
      "Keep the area clean and follow the hygiene advice given for your procedure.",
      "ಪ್ರದೇಶವನ್ನು ಸ್ವಚ್ಛವಾಗಿಡಿ ಮತ್ತು ನಿಮ್ಮ ಪ್ರಕ್ರಿಯೆಗೆ ನೀಡಿದ ನೈರ್ಮಲ್ಯ ಸೂಚನೆಗಳನ್ನು ಪಾಲಿಸಿ.",
    ),
  },
  {
    title: t("Follow-up", "ಮುಂದಿನ ತಪಾಸಣೆ"),
    text: t(
      "Attend your review as scheduled so healing and test results can be checked.",
      "ಗುಣಮುಖ ಮತ್ತು ಪರೀಕ್ಷಾ ಫಲಿತಾಂಶಗಳನ್ನು ಪರಿಶೀಲಿಸಲು ನಿಗದಿತ ತಪಾಸಣೆಗೆ ಬನ್ನಿ.",
    ),
  },
];

export const GYN_TRUST_ITEMS: {
  title: BilingualText;
  text: BilingualText;
}[] = [
  {
    title: t("Appointments, not queues", "ಸರದಿ ಅಲ್ಲ, ಅಪಾಯಿಂಟ್‌ಮೆಂಟ್"),
    text: t(
      "Gynaecology consultations are by appointment, so there is time to discuss your concerns properly.",
      "ಸ್ತ್ರೀರೋಗ ಸಮಾಲೋಚನೆಗಳು ಅಪಾಯಿಂಟ್‌ಮೆಂಟ್ ಮೂಲಕ ನಡೆಯುತ್ತವೆ; ನಿಮ್ಮ ಚಿಂತೆಗಳನ್ನು ಸರಿಯಾಗಿ ಚರ್ಚಿಸಲು ಸಮಯ ಸಿಗುತ್ತದೆ.",
    ),
  },
  {
    title: t("Coordinated diagnostics", "ಸಂಯೋಜಿತ ತಪಾಸಣೆ"),
    text: t(
      "Imaging and laboratory investigations can be organised as part of your assessment.",
      "ನಿಮ್ಮ ತಪಾಸಣೆಯ ಭಾಗವಾಗಿ ಇಮೇಜಿಂಗ್ ಮತ್ತು ಪ್ರಯೋಗಾಲಯ ಪರೀಕ್ಷೆಗಳನ್ನು ಆಯೋಜಿಸಬಹುದು.",
    ),
  },
  {
    title: t("Surgical support on site", "ಸ್ಥಳದಲ್ಲೇ ಶಸ್ತ್ರಚಿಕಿತ್ಸಾ ಬೆಂಬಲ"),
    text: t(
      "A modular operation theatre and inpatient care are available when a procedure is advised.",
      "ಪ್ರಕ್ರಿಯೆ ಸೂಚಿಸಿದಾಗ ಮಾಡ್ಯುಲರ್ ಆಪರೇಷನ್ ಥಿಯೇಟರ್ ಮತ್ತು ಒಳರೋಗಿ ಆರೈಕೆ ಲಭ್ಯ.",
    ),
  },
  {
    title: t("Plain-language explanations", "ಸರಳ ಭಾಷೆಯ ವಿವರಣೆ"),
    text: t(
      "Findings, options, risks and alternatives are explained without unnecessary jargon.",
      "ಫಲಿತಾಂಶ, ಆಯ್ಕೆಗಳು, ಅಪಾಯ ಮತ್ತು ಪರ್ಯಾಯಗಳನ್ನು ಅನಗತ್ಯ ಪರಿಭಾಷೆ ಇಲ್ಲದೆ ವಿವರಿಸಲಾಗುತ್ತದೆ.",
    ),
  },
  {
    title: t("Privacy and discretion", "ಗೋಪ್ಯತೆ ಮತ್ತು ವಿವೇಚನೆ"),
    text: t(
      "Personal and reproductive health information is handled confidentially.",
      "ವೈಯಕ್ತಿಕ ಮತ್ತು ಸಂತಾನೋತ್ಪತ್ತಿ ಆರೋಗ್ಯ ಮಾಹಿತಿಯನ್ನು ಗೋಪ್ಯವಾಗಿ ನಿರ್ವಹಿಸಲಾಗುತ್ತದೆ.",
    ),
  },
  {
    title: t("Care that continues", "ಮುಂದುವರಿಯುವ ಆರೈಕೆ"),
    text: t(
      "Reports are reviewed at follow-up, and further steps are planned with you.",
      "ಮುಂದಿನ ತಪಾಸಣೆಯಲ್ಲಿ ವರದಿಗಳನ್ನು ಪರಿಶೀಲಿಸಿ, ಮುಂದಿನ ಕ್ರಮಗಳನ್ನು ನಿಮ್ಮೊಂದಿಗೆ ಯೋಜಿಸಲಾಗುತ್ತದೆ.",
    ),
  },
];

export const GYN_APPOINTMENT_STEPS: {
  title: BilingualText;
  text: BilingualText;
}[] = [
  {
    title: t("Call or message", "ಕರೆ ಮಾಡಿ ಅಥವಾ ಸಂದೇಶ ಕಳುಹಿಸಿ"),
    text: t(
      "Contact the hospital on 08352-352583 or WhatsApp to request a gynaecology appointment.",
      "ಸ್ತ್ರೀರೋಗ ಅಪಾಯಿಂಟ್‌ಮೆಂಟ್‌ಗಾಗಿ 08352-352583 ಗೆ ಕರೆ ಮಾಡಿ ಅಥವಾ ವಾಟ್ಸಾಪ್ ಮೂಲಕ ಸಂಪರ್ಕಿಸಿ.",
    ),
  },
  {
    title: t("Share your concern", "ನಿಮ್ಮ ಸಮಸ್ಯೆ ತಿಳಿಸಿ"),
    text: t(
      "Mention your main symptom and preferred day so the visit can be planned.",
      "ನಿಮ್ಮ ಮುಖ್ಯ ಲಕ್ಷಣ ಮತ್ತು ಇಷ್ಟದ ದಿನವನ್ನು ತಿಳಿಸಿ, ಭೇಟಿಯನ್ನು ಯೋಜಿಸಲು ಸಹಾಯವಾಗುತ್ತದೆ.",
    ),
  },
  {
    title: t("Attend your consultation", "ಸಮಾಲೋಚನೆಗೆ ಬನ್ನಿ"),
    text: t(
      "Bring your reports and medicine list. Arrive a little early for registration.",
      "ವರದಿಗಳು ಮತ್ತು ಔಷಧಿ ಪಟ್ಟಿ ತನ್ನಿ. ನೋಂದಣಿಗಾಗಿ ಸ್ವಲ್ಪ ಮೊದಲೇ ಬನ್ನಿ.",
    ),
  },
];

export const GYN_FAQS: {
  id: string;
  question: BilingualText;
  answer: BilingualText;
  links?: { label: BilingualText; to: string }[];
}[] = [
  {
    id: "gyn-appointment",
    question: t(
      "Do I need an appointment for gynaecology?",
      "ಸ್ತ್ರೀರೋಗ ವಿಭಾಗಕ್ಕೆ ಅಪಾಯಿಂಟ್‌ಮೆಂಟ್ ಅಗತ್ಯವೇ?",
    ),
    answer: t(
      "Yes. Gynaecology is a visiting-specialist service at Healing Hands and is seen by appointment. Call the hospital or message on WhatsApp to arrange a time.",
      "ಹೌದು. ಹೀಲಿಂಗ್ ಹ್ಯಾಂಡ್ಸ್‌ನಲ್ಲಿ ಸ್ತ್ರೀರೋಗ ವಿಭಾಗವು ಭೇಟಿ ನೀಡುವ ತಜ್ಞರ ಸೇವೆಯಾಗಿದ್ದು, ಅಪಾಯಿಂಟ್‌ಮೆಂಟ್ ಮೂಲಕ ನಡೆಯುತ್ತದೆ. ಸಮಯವನ್ನು ನಿಗದಿಪಡಿಸಲು ಆಸ್ಪತ್ರೆಗೆ ಕರೆ ಮಾಡಿ ಅಥವಾ ವಾಟ್ಸಾಪ್‌ನಲ್ಲಿ ಸಂದೇಶ ಕಳುಹಿಸಿ.",
    ),
    links: [{ label: t("Contact the hospital", "ಆಸ್ಪತ್ರೆಯನ್ನು ಸಂಪರ್ಕಿಸಿ"), to: ROUTES.contact }],
  },
  {
    id: "gyn-bring",
    question: t(
      "What should I bring to my first visit?",
      "ಮೊದಲ ಭೇಟಿಗೆ ಏನು ತರಬೇಕು?",
    ),
    answer: t(
      "Bring any previous reports, scans and prescriptions, a list of the medicines you take, and the dates of your last few periods. These details help the specialist understand your history.",
      "ಹಿಂದಿನ ವರದಿಗಳು, ಸ್ಕ್ಯಾನ್, ಔಷಧಿ ಚೀಟಿಗಳು, ನೀವು ತೆಗೆದುಕೊಳ್ಳುವ ಔಷಧಿಗಳ ಪಟ್ಟಿ ಮತ್ತು ಕೊನೆಯ ಕೆಲವು ಋತುಸ್ರಾವಗಳ ದಿನಾಂಕಗಳನ್ನು ತನ್ನಿ. ಈ ಮಾಹಿತಿ ನಿಮ್ಮ ಇತಿಹಾಸವನ್ನು ಅರ್ಥಮಾಡಿಕೊಳ್ಳಲು ಸಹಾಯ ಮಾಡುತ್ತದೆ.",
    ),
  },
  {
    id: "gyn-ultrasound",
    question: t(
      "Will I need an ultrasound?",
      "ನನಗೆ ಅಲ್ಟ್ರಾಸೌಂಡ್ ಅಗತ್ಯವಿದೆಯೇ?",
    ),
    answer: t(
      "That depends on your symptoms and examination. Ultrasound and laboratory investigations can be organised as part of your assessment when the specialist advises them.",
      "ಇದು ನಿಮ್ಮ ಲಕ್ಷಣಗಳು ಮತ್ತು ಪರೀಕ್ಷೆಯನ್ನು ಅವಲಂಬಿಸಿರುತ್ತದೆ. ತಜ್ಞರು ಸೂಚಿಸಿದಾಗ ಅಲ್ಟ್ರಾಸೌಂಡ್ ಮತ್ತು ಪ್ರಯೋಗಾಲಯ ಪರೀಕ್ಷೆಗಳನ್ನು ನಿಮ್ಮ ತಪಾಸಣೆಯ ಭಾಗವಾಗಿ ಆಯೋಜಿಸಬಹುದು.",
    ),
  },
  {
    id: "gyn-bleeding",
    question: t(
      "How do I know if my bleeding is abnormal?",
      "ನನ್ನ ರಕ್ತಸ್ರಾವ ಅಸಹಜವೇ ಎಂದು ಹೇಗೆ ತಿಳಿಯುವುದು?",
    ),
    answer: t(
      "Bleeding is usually worth assessing if periods are much heavier or longer than usual for you, if you bleed between periods or after intercourse, or if bleeding is accompanied by tiredness or breathlessness. There is no single normal pattern, so a consultation is the safest way to judge.",
      "ನಿಮಗೆ ಸಾಮಾನ್ಯಕ್ಕಿಂತ ಹೆಚ್ಚು ಅಥವಾ ದೀರ್ಘವಾದ ಋತುಸ್ರಾವ, ಋತುಸ್ರಾವದ ನಡುವೆ ಅಥವಾ ಸಂಭೋಗದ ನಂತರ ರಕ್ತಸ್ರಾವ, ಅಥವಾ ಆಯಾಸ ಅಥವಾ ಉಸಿರಾಟದ ತೊಂದರೆಯೊಂದಿಗೆ ರಕ್ತಸ್ರಾವ ಇದ್ದರೆ ತಪಾಸಣೆ ಅಗತ್ಯ. ಒಂದೇ ರೀತಿಯ ಸಾಮಾನ್ಯ ಕ್ರಮ ಎಂಬುದಿಲ್ಲ; ಸಮಾಲೋಚನೆಯೇ ಸರಿಯಾದ ಮಾರ್ಗ.",
    ),
  },
  {
    id: "gyn-pcos-cure",
    question: t("Can PCOS be cured?", "ಪಿಸಿಒಎಸ್ ಗುಣವಾಗುತ್ತದೆಯೇ?"),
    answer: t(
      "PCOS is a long-term hormonal condition rather than an infection that can be cured. It can usually be managed with lifestyle measures, medication and regular review, and symptoms often improve with treatment.",
      "ಪಿಸಿಒಎಸ್ ಗುಣವಾಗುವ ಸೋಂಕಲ್ಲ; ಇದು ದೀರ್ಘಕಾಲದ ಹಾರ್ಮೋನ್ ಸ್ಥಿತಿ. ಜೀವನಶೈಲಿ ಕ್ರಮಗಳು, ಔಷಧಿ ಮತ್ತು ನಿಯಮಿತ ತಪಾಸಣೆಯಿಂದ ಸಾಮಾನ್ಯವಾಗಿ ನಿರ್ವಹಿಸಬಹುದು; ಚಿಕಿತ್ಸೆಯಿಂದ ಲಕ್ಷಣಗಳು ಸುಧಾರಿಸುತ್ತವೆ.",
    ),
  },
  {
    id: "gyn-fibroids",
    question: t(
      "Do all fibroids need surgery?",
      "ಎಲ್ಲಾ ಫೈಬ್ರಾಯಿಡ್‌ಗಳಿಗೂ ಶಸ್ತ್ರಚಿಕಿತ್ಸೆ ಅಗತ್ಯವೇ?",
    ),
    answer: t(
      "No. Fibroids that cause no symptoms may only need monitoring. Surgery is considered when symptoms are significant, when growth is concerning, or when fertility or pregnancy plans are affected.",
      "ಇಲ್ಲ. ಲಕ್ಷಣಗಳನ್ನು ಉಂಟುಮಾಡದ ಫೈಬ್ರಾಯಿಡ್‌ಗಳಿಗೆ ವೀಕ್ಷಣೆ ಮಾತ್ರ ಸಾಕಾಗಬಹುದು. ಲಕ್ಷಣಗಳು ಗಮನಾರ್ಹವಾದಾಗ, ಬೆಳವಣಿಗೆ ಚಿಂತೆಗೆ ಕಾರಣವಾದಾಗ, ಅಥವಾ ಫಲವತ್ತತೆ ಅಥವಾ ಗರ್ಭಧಾರಣೆಯ ಯೋಜನೆಗಳ ಮೇಲೆ ಪರಿಣಾಮ ಬೀರಿದಾಗ ಶಸ್ತ್ರಚಿಕಿತ್ಸೆಯನ್ನು ಪರಿಗಣಿಸಲಾಗುತ್ತದೆ.",
    ),
  },
  {
    id: "gyn-cyst-cancer",
    question: t(
      "Are ovarian cysts cancer?",
      "ಅಂಡಾಶಯದ ಸಿಸ್ಟ್ ಕ್ಯಾನ್ಸರ್ ಆಗಿದೆಯೇ?",
    ),
    answer: t(
      "Most ovarian cysts are harmless and many resolve without treatment. A cyst that persists, grows, or looks unusual on imaging needs assessment to decide whether it should be monitored or removed.",
      "ಬಹುತೇಕ ಅಂಡಾಶಯದ ಸಿಸ್ಟ್‌ಗಳು ಹಾನಿಕಾರಕವಲ್ಲ ಮತ್ತು ಹಲವು ಚಿಕಿತ್ಸೆ ಇಲ್ಲದೆ ಕರಗುತ್ತವೆ. ನಿರಂತರವಾಗಿ ಇರುವ, ಬೆಳೆಯುವ ಅಥವಾ ಇಮೇಜಿಂಗ್‌ನಲ್ಲಿ ಅಸಾಮಾನ್ಯವಾಗಿ ಕಾಣುವ ಸಿಸ್ಟ್ ಅನ್ನು ವೀಕ್ಷಿಸಬೇಕೇ ಅಥವಾ ತೆಗೆಯಬೇಕೇ ಎಂದು ನಿರ್ಧರಿಸಲು ತಪಾಸಣೆ ಅಗತ್ಯ.",
    ),
  },
  {
    id: "gyn-laparoscopy",
    question: t(
      "Can my surgery be done laparoscopically?",
      "ನನ್ನ ಶಸ್ತ್ರಚಿಕಿತ್ಸೆಯನ್ನು ಲ್ಯಾಪರೊಸ್ಕೋಪಿಕ್ ಮೂಲಕ ಮಾಡಬಹುದೇ?",
    ),
    answer: t(
      "For selected gynaecological procedures, a laparoscopic approach may be suitable. Suitability depends on your condition, previous surgery and general health, and is confirmed after assessment.",
      "ಆಯ್ದ ಸ್ತ್ರೀರೋಗ ಪ್ರಕ್ರಿಯೆಗಳಿಗೆ ಲ್ಯಾಪರೊಸ್ಕೋಪಿಕ್ ವಿಧಾನ ಸೂಕ್ತವಾಗಬಹುದು. ಸೂಕ್ತತೆಯು ನಿಮ್ಮ ಸ್ಥಿತಿ, ಹಿಂದಿನ ಶಸ್ತ್ರಚಿಕಿತ್ಸೆ ಮತ್ತು ಸಾಮಾನ್ಯ ಆರೋಗ್ಯವನ್ನು ಅವಲಂಬಿಸಿದ್ದು, ತಪಾಸಣೆಯ ನಂತರ ಖಚಿತಪಡಿಸಲಾಗುತ್ತದೆ.",
    ),
    links: [
      {
        label: t("Laparoscopic surgery guide", "ಲ್ಯಾಪರೊಸ್ಕೋಪಿಕ್ ಶಸ್ತ್ರಚಿಕಿತ್ಸೆ ಮಾರ್ಗದರ್ಶಿ"),
        to: ROUTES.laparoscopic,
      },
    ],
  },
  {
    id: "gyn-antenatal",
    question: t(
      "Is antenatal care available here?",
      "ಇಲ್ಲಿ ಪ್ರಸವಪೂರ್ವ ಆರೈಕೆ ಲಭ್ಯವಿದೆಯೇ?",
    ),
    answer: t(
      "Yes. Antenatal check-ups, maternity care and delivery — including normal delivery and caesarean section (LSCS) where clinically indicated — are provided with the visiting specialist. Contact the hospital to plan your care. Emergency care is available at the hospital, so urgent concerns should not wait for a routine appointment.",
      "ಹೌದು. ಪ್ರಸವಪೂರ್ವ ತಪಾಸಣೆ, ಹೆರಿಗೆ ಆರೈಕೆ ಮತ್ತು ಹೆರಿಗೆ — ವೈದ್ಯಕೀಯವಾಗಿ ಸೂಚಿಸಿದಾಗ ಸಾಮಾನ್ಯ ಹೆರಿಗೆ ಮತ್ತು ಸಿಸೇರಿಯನ್ (ಎಲ್‌ಎಸ್‌ಸಿಎಸ್) ಸೇರಿದಂತೆ — ಭೇಟಿ ನೀಡುವ ತಜ್ಞರೊಂದಿಗೆ ಲಭ್ಯ. ನಿಮ್ಮ ಆರೈಕೆಯನ್ನು ಯೋಜಿಸಲು ಆಸ್ಪತ್ರೆಯನ್ನು ಸಂಪರ್ಕಿಸಿ. ಆಸ್ಪತ್ರೆಯಲ್ಲಿ ತುರ್ತು ಆರೈಕೆ ಲಭ್ಯವಿದ್ದು, ತುರ್ತು ಸಮಸ್ಯೆಗಳಿಗೆ ಸಾಮಾನ್ಯ ಅಪಾಯಿಂಟ್‌ಮೆಂಟ್‌ಗಾಗಿ ಕಾಯಬೇಡಿ.",
    ),
  },
  {
    id: "gyn-fertility",
    question: t(
      "Can I discuss fertility concerns?",
      "ಫಲವತ್ತತೆಯ ಚಿಂತೆಗಳನ್ನು ಚರ್ಚಿಸಬಹುದೇ?",
    ),
    answer: t(
      "Yes. Fertility concerns can be discussed during a consultation and initial assessment arranged. Where specialised fertility treatment is needed, referral to an appropriate centre may be advised.",
      "ಹೌದು. ಸಮಾಲೋಚನೆಯಲ್ಲಿ ಫಲವತ್ತತೆಯ ಚಿಂತೆಗಳನ್ನು ಚರ್ಚಿಸಬಹುದು ಮತ್ತು ಪ್ರಾಥಮಿಕ ತಪಾಸಣೆ ಆಯೋಜಿಸಬಹುದು. ವಿಶೇಷ ಫಲವತ್ತತೆ ಚಿಕಿತ್ಸೆ ಅಗತ್ಯವಿದ್ದಲ್ಲಿ ಸೂಕ್ತ ಕೇಂದ್ರಕ್ಕೆ ಶಿಫಾರಸು ಮಾಡಬಹುದು.",
    ),
  },
];
