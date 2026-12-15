import {
  Activity,
  AlertTriangle,
  ArrowRight,
  Check,
  CheckCircle2,
  ChevronRight,
  Clock3,
  MessageCircle,
  Phone,
  Scissors,
  ShieldCheck,
  Stethoscope,
  Target,
} from "lucide-react";
import { useMemo } from "react";
import { Link } from "react-router-dom";
import { AccordionGroup } from "../components/ui/Accordion";
import { ImageWithFallback } from "../components/ui/ImageWithFallback";
import { SeoHead } from "../components/ui/SeoHead";
import {
  HOSPITAL_CONFIG,
  ROUTES,
  buildWhatsAppUrl,
} from "../config/hospital";
import { useLanguage } from "../context/useLanguage";
import type { BilingualText } from "../data/i18n";
import { SHARED_COPY, pickText } from "../data/i18n";
import {
  LP_BENEFITS,
  LP_COMPARISON_ROWS,
  LP_CONDITIONS,
  LP_FAQS,
  LP_IMAGES,
  LP_MYTHS,
  LP_PREPARATION,
  LP_PROCEDURE_STEPS,
  LP_RECOVERY,
  LP_RELATED_LINKS,
  LP_RISKS,
} from "../data/laserProctology";

const t = (en: string, kn: string): BilingualText => ({ en, kn });

/** Icons paired with the advantage cards, in the same order as LP_BENEFITS. */
const BENEFIT_ICONS = [ShieldCheck, Scissors, Target, Clock3, Activity] as const;

const LABELS = {
  breadcrumbCurrent: t("Laser Surgery & Proctology", "ಲೇಸರ್ ಶಸ್ತ್ರಚಿಕಿತ್ಸೆ ಮತ್ತು ಪ್ರಾಕ್ಟಾಲಜಿ"),
  eyebrow: t("Patient Education | Anorectal Care", "ರೋಗಿ ಶಿಕ್ಷಣ | ಗುದದ ಆರೈಕೆ"),
  heroTitle: t(
    "Laser Surgery & Proctology",
    "ಲೇಸರ್ ಶಸ್ತ್ರಚಿಕಿತ್ಸೆ ಮತ್ತು ಪ್ರಾಕ್ಟಾಲಜಿ",
  ),
  heroIntro: t(
    "Proctology covers common conditions of the anus, rectum and the skin around them — piles, fissure, fistula and pilonidal sinus. Treatment may be medical, a small office procedure, or surgery. Where it is suitable, laser energy can be used instead of a conventional cut. Suitability is always decided after a clinical assessment.",
    "ಪ್ರಾಕ್ಟಾಲಜಿಯು ಗುದ, ಗುದನಾಳ ಮತ್ತು ಅದರ ಸುತ್ತಲಿನ ಚರ್ಮದ ಸಾಮಾನ್ಯ ಸಮಸ್ಯೆಗಳನ್ನು ಒಳಗೊಳ್ಳುತ್ತದೆ — ಮೂಲವ್ಯಾಧಿ, ಫಿಶರ್, ಫಿಸ್ಟುಲಾ ಮತ್ತು ಪೈಲೋನಿಡಲ್ ಸೈನಸ್. ಚಿಕಿತ್ಸೆಯು ಔಷಧೀಯ, ಸಣ್ಣ ಹೊರರೋಗಿ ವಿಧಾನ ಅಥವಾ ಶಸ್ತ್ರಚಿಕಿತ್ಸೆಯಾಗಿರಬಹುದು. ಸೂಕ್ತವಾದ ಸಂದರ್ಭದಲ್ಲಿ ಸಾಂಪ್ರದಾಯಿಕ ಕತ್ತರಿಸುವಿಕೆಗೆ ಬದಲಾಗಿ ಲೇಸರ್ ಶಕ್ತಿಯನ್ನು ಬಳಸಬಹುದು. ಸೂಕ್ತತೆಯನ್ನು ಯಾವಾಗಲೂ ವೈದ್ಯಕೀಯ ಮೌಲ್ಯಮಾಪನದ ನಂತರವೇ ನಿರ್ಧರಿಸಲಾಗುತ್ತದೆ.",
  ),

  basicsLabel: t("01 | The basics", "01 | ಮೂಲಭೂತ ಅಂಶಗಳು"),
  basicsTitle: t("What is laser proctology?", "ಲೇಸರ್ ಪ್ರಾಕ್ಟಾಲಜಿ ಎಂದರೇನು?"),
  basicsP1: t(
    "Proctology is the branch of surgery that deals with conditions of the lower rectum and anus. Many of these conditions are common, treatable and not a reason for embarrassment. The first step is always an examination and a clear diagnosis.",
    "ಪ್ರಾಕ್ಟಾಲಜಿ ಎಂಬುದು ಕೆಳಗಿನ ಗುದನಾಳ ಮತ್ತು ಗುದದ ಸಮಸ್ಯೆಗಳನ್ನು ನಿರ್ವಹಿಸುವ ಶಸ್ತ್ರಚಿಕಿತ್ಸಾ ವಿಭಾಗ. ಇವುಗಳಲ್ಲಿ ಅನೇಕ ಸಮಸ್ಯೆಗಳು ಸಾಮಾನ್ಯ, ಚಿಕಿತ್ಸೆಗೆ ಒಳಪಡುವಂತಹವು ಮತ್ತು ನಾಚಿಕೆಪಡುವ ಅಗತ್ಯವಿಲ್ಲ. ಮೊದಲ ಹಂತ ಯಾವಾಗಲೂ ಪರೀಕ್ಷೆ ಮತ್ತು ಸ್ಪಷ್ಟ ರೋಗನಿರ್ಣಯ.",
  ),
  basicsP2: t(
    "A laser is a focused beam of light energy. In selected proctology procedures it is used to divide or seal tissue. Because the energy also coagulates small blood vessels as it works, there may be less bleeding during the procedure than with a conventional cut.",
    "ಲೇಸರ್ ಎಂಬುದು ಕೇಂದ್ರೀಕೃತ ಬೆಳಕಿನ ಶಕ್ತಿಯ ಕಿರಣ. ಆಯ್ದ ಪ್ರಾಕ್ಟಾಲಜಿ ಕ್ರಿಯೆಗಳಲ್ಲಿ ಅಂಗಾಂಶವನ್ನು ಕತ್ತರಿಸಲು ಅಥವಾ ಮುಚ್ಚಲು ಇದನ್ನು ಬಳಸಲಾಗುತ್ತದೆ. ಈ ಶಕ್ತಿಯು ಸಣ್ಣ ರಕ್ತನಾಳಗಳನ್ನು ಹೆಪ್ಪುಗಟ್ಟಿಸುವುದರಿಂದ, ಸಾಂಪ್ರದಾಯಿಕ ಕತ್ತರಿಸುವಿಕೆಗಿಂತ ಕ್ರಿಯೆಯ ಸಮಯದಲ್ಲಿ ರಕ್ತಸ್ರಾವ ಕಡಿಮೆಯಾಗಬಹುದು.",
  ),
  basicsP3: t(
    "Laser is not automatically better than conventional surgery. The right technique depends on the condition, its size and position, any previous surgery, and the tissue involved. Your surgeon will explain the options that apply to you — including non-surgical ones.",
    "ಲೇಸರ್ ಸ್ವಯಂಚಾಲಿತವಾಗಿ ಸಾಂಪ್ರದಾಯಿಕ ಶಸ್ತ್ರಚಿಕಿತ್ಸೆಗಿಂತ ಉತ್ತಮವಲ್ಲ. ಸರಿಯಾದ ವಿಧಾನವು ಸಮಸ್ಯೆ, ಅದರ ಗಾತ್ರ ಮತ್ತು ಸ್ಥಾನ, ಹಿಂದಿನ ಶಸ್ತ್ರಚಿಕಿತ್ಸೆ ಮತ್ತು ಸಂಬಂಧಿತ ಅಂಗಾಂಶವನ್ನು ಅವಲಂಬಿಸಿದೆ. ಶಸ್ತ್ರಚಿಕಿತ್ಸೆ ಅಲ್ಲದ ಆಯ್ಕೆಗಳ ಒಳಗೊಂಡು, ನಿಮಗೆ ಅನ್ವಯವಾಗುವ ಆಯ್ಕೆಗಳನ್ನು ವೈದ್ಯರು ವಿವರಿಸುತ್ತಾರೆ.",
  ),

  conditionsLabel: t("02 | Conditions we assess", "02 | ನಾವು ಪರಿಶೀಲಿಸುವ ಸಮಸ್ಯೆಗಳು"),
  conditionsTitle: t(
    "Common proctology conditions",
    "ಸಾಮಾನ್ಯ ಪ್ರಾಕ್ಟಾಲಜಿ ಸಮಸ್ಯೆಗಳು",
  ),
  conditionsIntro: t(
    "These are the conditions most often seen in a proctology clinic. Each is assessed individually — the options below are examples of what may be discussed, not a treatment plan.",
    "ಪ್ರಾಕ್ಟಾಲಜಿ ಚಿಕಿತ್ಸಾಲಯದಲ್ಲಿ ಹೆಚ್ಚಾಗಿ ಕಾಣುವ ಸಮಸ್ಯೆಗಳು ಇವು. ಪ್ರತಿಯೊಂದನ್ನೂ ಪ್ರತ್ಯೇಕವಾಗಿ ಪರಿಶೀಲಿಸಲಾಗುತ್ತದೆ — ಕೆಳಗಿನ ಆಯ್ಕೆಗಳು ಚರ್ಚಿಸಬಹುದಾದ ಉದಾಹರಣೆಗಳು, ಚಿಕಿತ್ಸಾ ಯೋಜನೆ ಅಲ್ಲ.",
  ),
  optionsLabel: t("Options that may be discussed", "ಚರ್ಚಿಸಬಹುದಾದ ಆಯ್ಕೆಗಳು"),
  discussCta: t("Discuss this condition", "ಈ ಸಮಸ್ಯೆಯ ಬಗ್ಗೆ ಚರ್ಚಿಸಿ"),

  processLabel: t("03 | The process", "03 | ಪ್ರಕ್ರಿಯೆ"),
  processTitle: t(
    "What happens during treatment?",
    "ಚಿಕಿತ್ಸೆಯ ಸಮಯದಲ್ಲಿ ಏನಾಗುತ್ತದೆ?",
  ),
  processIntro: t(
    "These are the general stages. The exact technique, anaesthesia and length of stay vary with the condition and the procedure chosen.",
    "ಇವು ಸಾಮಾನ್ಯ ಹಂತಗಳು. ನಿಖರ ವಿಧಾನ, ಅರಿವಳಿಕೆ ಮತ್ತು ಆಸ್ಪತ್ರೆ ವಾಸದ ಅವಧಿ ಸಮಸ್ಯೆ ಮತ್ತು ಆಯ್ದ ಕ್ರಿಯೆಯನ್ನು ಅವಲಂಬಿಸಿ ಬದಲಾಗುತ್ತದೆ.",
  ),

  compareLabel: t("04 | Understanding the options", "04 | ಆಯ್ಕೆಗಳನ್ನು ಅರ್ಥಮಾಡಿಕೊಳ್ಳಿ"),
  compareTitle: t(
    "Laser-assisted vs conventional surgery",
    "ಲೇಸರ್ ಸಹಾಯದ vs ಸಾಂಪ್ರದಾಯಿಕ ಶಸ್ತ್ರಚಿಕಿತ್ಸೆ",
  ),
  compareHeadA: t("Consideration", "ಪರಿಗಣನೆ"),
  compareHeadB: t("Laser-assisted", "ಲೇಸರ್ ಸಹಾಯದ"),
  compareHeadC: t("Conventional", "ಸಾಂಪ್ರದಾಯಿಕ"),
  compareNote: t(
    "This comparison is general information, not a promise of a better outcome. Your surgeon will recommend the approach that is safer and more appropriate for your condition.",
    "ಈ ಹೋಲಿಕೆ ಸಾಮಾನ್ಯ ಮಾಹಿತಿ, ಉತ್ತಮ ಫಲಿತಾಂಶದ ಭರವಸೆ ಅಲ್ಲ. ನಿಮ್ಮ ಸಮಸ್ಯೆಗೆ ಸುರಕ್ಷಿತ ಮತ್ತು ಹೆಚ್ಚು ಸೂಕ್ತವಾದ ವಿಧಾನವನ್ನು ವೈದ್ಯರು ಶಿಫಾರಸು ಮಾಡುತ್ತಾರೆ.",
  ),

  benefitsLabel: t("05 | Potential advantages", "05 | ಸಂಭಾವ್ಯ ಪ್ರಯೋಜನಗಳು"),
  benefitsTitle: t(
    "Why a laser may be considered",
    "ಲೇಸರ್ ಏಕೆ ಪರಿಗಣಿಸಬಹುದು",
  ),
  benefitsNote: t(
    "Every point below is a possibility, not a guarantee. Some patients do not experience these advantages, and conventional surgery is sometimes the better choice.",
    "ಕೆಳಗಿನ ಪ್ರತಿಯೊಂದೂ ಸಾಧ್ಯತೆ, ಖಾತರಿ ಅಲ್ಲ. ಕೆಲವರಿಗೆ ಈ ಪ್ರಯೋಜನಗಳು ಸಿಗದೇ ಇರಬಹುದು, ಮತ್ತು ಕೆಲವೊಮ್ಮೆ ಸಾಂಪ್ರದಾಯಿಕ ಶಸ್ತ್ರಚಿಕಿತ್ಸೆಯೇ ಉತ್ತಮ ಆಯ್ಕೆ.",
  ),

  risksLabel: t("06 | Important considerations", "06 | ಪ್ರಮುಖ ಅಂಶಗಳು"),
  risksTitle: t("Risks and limitations", "ಅಪಾಯಗಳು ಮತ್ತು ಮಿತಿಗಳು"),
  risksIntro: t(
    "No proctology procedure is risk-free. The team will discuss the specific risks for your procedure, how they are managed, and what to do if something changes after you go home.",
    "ಯಾವುದೇ ಪ್ರಾಕ್ಟಾಲಜಿ ಕ್ರಿಯೆ ಅಪಾಯರಹಿತವಲ್ಲ. ನಿಮ್ಮ ಕ್ರಿಯೆಗೆ ಸಂಬಂಧಿಸಿದ ನಿರ್ದಿಷ್ಟ ಅಪಾಯಗಳು, ಅವುಗಳ ನಿರ್ವಹಣೆ ಮತ್ತು ಮನೆಗೆ ಹೋದ ನಂತರ ಏನಾದರೂ ಬದಲಾದರೆ ಏನು ಮಾಡಬೇಕು ಎಂಬುದನ್ನು ತಂಡ ಚರ್ಚಿಸುತ್ತದೆ.",
  ),
  risksHeading: t("Discussed before the procedure", "ಕ್ರಿಯೆಗೆ ಮೊದಲು ಚರ್ಚಿಸಲಾಗುತ್ತದೆ"),

  mythsLabel: t("07 | Clear answers", "07 | ಸ್ಪಷ್ಟ ಉತ್ತರಗಳು"),
  mythsTitle: t("Myths vs facts", "ಕಲ್ಪನೆ vs ಸತ್ಯ"),
  mythsIntro: t(
    "Open each card for a straightforward explanation. Individual advice always comes from your treating team.",
    "ಪ್ರತಿ ಕಾರ್ಡ್ ತೆರೆದು ಸರಳ ವಿವರಣೆ ಓದಿ. ವೈಯಕ್ತಿಕ ಸಲಹೆ ಯಾವಾಗಲೂ ನಿಮ್ಮ ಚಿಕಿತ್ಸಾ ತಂಡದಿಂದ.",
  ),
  mythPrefix: t("Myth", "ಕಲ್ಪನೆ"),
  factPrefix: t("Fact", "ಸತ್ಯ"),

  prepLabel: t("08 | Before the procedure", "08 | ಕ್ರಿಯೆಗೆ ಮೊದಲು"),
  prepTitle: t("Preparing for treatment", "ಚಿಕಿತ್ಸೆಗೆ ಸಿದ್ಧತೆ"),
  prepIntro: t(
    "Your team will give instructions specific to your procedure. The points below are general and do not replace those instructions.",
    "ನಿಮ್ಮ ಕ್ರಿಯೆಗೆ ಸಂಬಂಧಿಸಿದ ನಿರ್ದೇಶನಗಳನ್ನು ತಂಡ ನೀಡುತ್ತದೆ. ಕೆಳಗಿನ ಅಂಶಗಳು ಸಾಮಾನ್ಯ ಮಾಹಿತಿ; ಆ ನಿರ್ದೇಶನಗಳಿಗೆ ಬದಲಿಯಲ್ಲ.",
  ),

  recoveryLabel: t("09 | After the procedure", "09 | ಕ್ರಿಯೆಯ ನಂತರ"),
  recoveryTitle: t("Recovery and follow-up", "ಚೇತರಿಕೆ ಮತ್ತು ಮುಂದಿನ ಭೇಟಿ"),
  recoveryIntro: t(
    "Recovery depends on the procedure, your general health and how you heal. Your surgeon will give you a timeline that applies to you.",
    "ಚೇತರಿಕೆ ಕ್ರಿಯೆ, ನಿಮ್ಮ ಸಾಮಾನ್ಯ ಆರೋಗ್ಯ ಮತ್ತು ಗುಣವಾಗುವಿಕೆಯನ್ನು ಅವಲಂಬಿಸಿದೆ. ನಿಮಗೆ ಅನ್ವಯವಾಗುವ ಸಮಯಾವಧಿಯನ್ನು ವೈದ್ಯರು ನೀಡುತ್ತಾರೆ.",
  ),
  warningTitle: t("Seek medical advice promptly if you notice", "ಈ ಲಕ್ಷಣಗಳು ಕಂಡುಬಂದರೆ ತಕ್ಷಣ ವೈದ್ಯಕೀಯ ಸಲಹೆ ಪಡೆಯಿರಿ"),

  faqLabel: t("10 | Patient questions", "10 | ರೋಗಿಗಳ ಪ್ರಶ್ನೆಗಳು"),
  faqTitle: t("Frequently asked questions", "ಪದೇ ಪದೇ ಕೇಳುವ ಪ್ರಶ್ನೆಗಳು"),

  relatedLabel: t("Related care", "ಸಂಬಂಧಿತ ಆರೈಕೆ"),
  relatedTitle: t("Explore related specialities", "ಸಂಬಂಧಿತ ವಿಭಾಗಗಳನ್ನು ನೋಡಿ"),

  surgeonLabel: t("Lead Proctology Surgeon", "ಪ್ರಮುಖ ಪ್ರಾಕ್ಟಾಲಜಿ ಶಸ್ತ್ರಚಿಕಿತ್ಸಕ"),
  surgeonNote: t(
    "Proctology assessment and surgery are provided by the hospital's general surgical team. Availability of specific procedures is confirmed at consultation.",
    "ಪ್ರಾಕ್ಟಾಲಜಿ ಮೌಲ್ಯಮಾಪನ ಮತ್ತು ಶಸ್ತ್ರಚಿಕಿತ್ಸೆಯನ್ನು ಆಸ್ಪತ್ರೆಯ ಸಾಮಾನ್ಯ ಶಸ್ತ್ರಚಿಕಿತ್ಸಾ ತಂಡ ನೀಡುತ್ತದೆ. ನಿರ್ದಿಷ್ಟ ಕ್ರಿಯೆಗಳ ಲಭ್ಯತೆಯನ್ನು ಸಮಾಲೋಚನೆಯಲ್ಲಿ ದೃಢೀಕರಿಸಲಾಗುತ್ತದೆ.",
  ),

  ctaTitle: t(
    "Do not put off a proctology concern",
    "ಪ್ರಾಕ್ಟಾಲಜಿ ಸಮಸ್ಯೆಯನ್ನು ನಿರ್ಲಕ್ಷಿಸಬೇಡಿ",
  ),
  ctaText: t(
    "Bleeding, pain, a lump or discharge are common and usually treatable. A consultation allows the surgeon to examine the area, reach a diagnosis and discuss the options that apply to you.",
    "ರಕ್ತಸ್ರಾವ, ನೋವು, ಗಂಟು ಅಥವಾ ಸ್ರಾವ ಸಾಮಾನ್ಯ ಮತ್ತು ಸಾಮಾನ್ಯವಾಗಿ ಚಿಕಿತ್ಸೆಗೆ ಒಳಪಡುತ್ತದೆ. ಸಮಾಲೋಚನೆಯಲ್ಲಿ ವೈದ್ಯರು ಪರೀಕ್ಷಿಸಿ, ರೋಗನಿರ್ಣಯ ಮಾಡಿ, ನಿಮಗೆ ಅನ್ವಯವಾಗುವ ಆಯ್ಕೆಗಳನ್ನು ಚರ್ಚಿಸುತ್ತಾರೆ.",
  ),
};

/**
 * The two approaches compared in the table, one card each below md where the
 * three-column layout cannot carry its own headings. `column` is the field of
 * that approach's value in LP_COMPARISON_ROWS, so the feature order and the
 * wording stay shared with the table.
 */
const COMPARISON_OPTIONS: {
  key: string;
  title: BilingualText;
  column: "laser" | "conventional";
}[] = [
  { key: "laser", title: LABELS.compareHeadB, column: "laser" },
  { key: "conventional", title: LABELS.compareHeadC, column: "conventional" },
];

export function LaserProctologyPage() {
  const { lang } = useLanguage();
  const faqItems = LP_FAQS.map((faq) => ({
    id: faq.id,
    question: pickText(faq.question, lang),
    answer: pickText(faq.answer, lang),
  }));

  const whatsappUrl = buildWhatsAppUrl(
    "Hello Healing Hands Hospital, I would like to enquire about laser surgery and proctology care.",
  );

  const structuredData = useMemo(() => {
    const origin = typeof window === "undefined" ? "" : window.location.origin;
    const pageUrl = `${origin}${ROUTES.laserProctology}`;

    return [
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${origin}/` },
          {
            "@type": "ListItem",
            position: 2,
            name: "Advanced Surgical Care",
            item: `${origin}${ROUTES.treatments}`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: "Laser Surgery & Proctology",
            item: pageUrl,
          },
        ],
      },
      {
        "@context": "https://schema.org",
        "@type": "MedicalWebPage",
        name: "Laser Surgery & Proctology in Vijayapura",
        description:
          "Patient information on piles, anal fissure, anal fistula and pilonidal sinus, and the role of laser-assisted or conventional proctology surgery at Healing Hands Multispeciality Hospital, Vijayapura.",
        url: pageUrl,
        inLanguage: ["en-IN", "kn-IN"],
        about: {
          "@type": "MedicalSpecialty",
          name: "Proctology",
        },
        publisher: {
          "@type": "Hospital",
          name: HOSPITAL_CONFIG.name,
          address: {
            "@type": "PostalAddress",
            addressLocality: "Vijayapura",
            addressRegion: "Karnataka",
            addressCountry: "IN",
          },
        },
      },
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: LP_FAQS.map((faq) => ({
          "@type": "Question",
          name: faq.question.en,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer.en,
          },
        })),
      },
    ];
  }, []);

  return (
    <>
      <SeoHead
        title="Laser Surgery & Proctology in Vijayapura | Healing Hands Hospital"
        description="Understand piles, anal fissure, anal fistula and pilonidal sinus, and the role of laser-assisted or conventional proctology surgery. Consult Healing Hands Multispeciality Hospital, Vijayapura, for an individual assessment."
        structuredData={structuredData}
      />

      {/* Hero */}
      <section className="border-b border-outline-variant bg-surface-container-low px-gutter-md py-gutter-xl md:px-0 md:py-section-lg">
        <div className="mx-auto grid max-w-7xl items-center gap-gutter-xl md:px-gutter-xl lg:grid-cols-2">
          <div className="flex flex-col gap-gutter-md">
            <nav
              aria-label={pickText(SHARED_COPY.a11yBreadcrumb, lang)}
              className="hidden items-center gap-1.5 font-label text-label-sm text-on-surface-variant md:flex"
            >
              <Link to={ROUTES.home} className="hover:text-primary">
                {pickText(SHARED_COPY.navHome, lang)}
              </Link>
              <ChevronRight size={14} aria-hidden="true" />
              <Link to={ROUTES.treatments} className="hover:text-primary">
                {pickText(SHARED_COPY.navTreatments, lang)}
              </Link>
              <ChevronRight size={14} aria-hidden="true" />
              <span className="text-on-surface">{pickText(LABELS.breadcrumbCurrent, lang)}</span>
            </nav>
            <span className="font-label text-label-sm uppercase tracking-wider text-secondary">
              {pickText(LABELS.eyebrow, lang)}
            </span>
            <h1 className="font-headline text-display-lg-mobile text-brand-navy md:text-display-lg">
              {pickText(LABELS.heroTitle, lang)}
            </h1>
            <p className="max-w-2xl font-body text-body-md text-on-surface-variant md:text-body-lg">
              {pickText(LABELS.heroIntro, lang)}
            </p>
            <div className="flex flex-col gap-gutter-sm sm:flex-row">
              <Link
                to={ROUTES.contact}
                className="inline-flex items-center justify-center gap-2 rounded bg-primary px-gutter-lg py-3 font-label text-label-lg text-on-primary shadow-sm transition-colors hover:bg-on-primary-container"
              >
                {pickText(SHARED_COPY.ctaBookConsultation, lang)}
                <ArrowRight size={18} aria-hidden="true" />
              </Link>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded border border-primary bg-surface px-gutter-lg py-3 font-label text-label-lg text-primary transition-colors hover:bg-surface-container-low"
              >
                <MessageCircle size={18} aria-hidden="true" />
                {pickText(SHARED_COPY.ctaWhatsAppEnquiry, lang)}
              </a>
            </div>
          </div>
          <div>
            <ImageWithFallback
              src={LP_IMAGES.hero}
              alt={pickText(
                t(
                  "Surgeon performing a laser procedure with a laser handpiece beside an endoscopic monitor",
                  "ಎಂಡೋಸ್ಕೋಪಿಕ್ ಮಾನಿಟರ್ ಪಕ್ಕದಲ್ಲಿ ಲೇಸರ್ ಹ್ಯಾಂಡ್‌ಪೀಸ್ ಬಳಸಿ ವೈದ್ಯರು ಲೇಸರ್ ಕ್ರಿಯೆ ನಡೆಸುತ್ತಿರುವುದು",
                ),
                lang,
              )}
              priority
              className="aspect-[16/9] w-full rounded-xl border border-outline-variant object-cover object-center shadow-md"
            />
            <p className="mt-2 text-right font-body text-body-sm text-on-surface-variant">
              {pickText(t("Representative image", "ಪ್ರಾತಿನಿಧಿಕ ಚಿತ್ರ"), lang)}
            </p>
          </div>
        </div>
      </section>

      {/* Basics */}
      <section className="bg-surface px-gutter-md py-section-md md:px-0 md:py-section-lg">
        <div className="mx-auto max-w-4xl md:px-gutter-xl">
          <div className="flex flex-col gap-gutter-md">
            <span className="font-label text-label-sm uppercase tracking-wider text-secondary">
              {pickText(LABELS.basicsLabel, lang)}
            </span>
            <h2 className="font-headline text-headline-lg-mobile text-brand-navy md:text-headline-lg">
              {pickText(LABELS.basicsTitle, lang)}
            </h2>
            <p className="font-body text-body-md text-on-surface-variant">
              {pickText(LABELS.basicsP1, lang)}
            </p>
            <p className="font-body text-body-md text-on-surface-variant">
              {pickText(LABELS.basicsP2, lang)}
            </p>
            <p className="font-body text-body-md text-on-surface-variant">
              {pickText(LABELS.basicsP3, lang)}
            </p>
          </div>
        </div>
      </section>

      {/* Conditions */}
      <section className="border-y border-outline-variant bg-surface-container-low px-gutter-md py-section-md md:px-0 md:py-section-lg">
        <div className="mx-auto max-w-7xl md:px-gutter-xl">
          <div className="mb-gutter-xl max-w-3xl">
            <span className="font-label text-label-sm uppercase tracking-wider text-secondary">
              {pickText(LABELS.conditionsLabel, lang)}
            </span>
            <h2 className="mt-2 font-headline text-headline-lg-mobile text-brand-navy md:text-headline-lg">
              {pickText(LABELS.conditionsTitle, lang)}
            </h2>
            <p className="mt-3 font-body text-body-md text-on-surface-variant">
              {pickText(LABELS.conditionsIntro, lang)}
            </p>
          </div>
          <div className="grid gap-gutter-md md:grid-cols-2">
            {LP_CONDITIONS.map((condition) => (
              <article
                key={condition.id}
                id={condition.id}
                className="flex flex-col overflow-hidden rounded-xl border border-outline-variant bg-surface shadow-sm"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-surface-container-low">
                  <img
                    src={condition.image}
                    alt={pickText(condition.imageAlt, lang)}
                    width={condition.width}
                    height={condition.height}
                    loading="lazy"
                    decoding="async"
                    className="absolute inset-0 h-full w-full object-cover object-center"
                  />
                </div>
                <div className="flex flex-1 flex-col gap-gutter-sm p-gutter-md md:p-gutter-lg">
                  <h3 className="font-headline text-title-lg text-brand-navy">
                    {pickText(condition.name, lang)}
                  </h3>
                  <p className="font-body text-body-sm text-on-surface-variant md:text-body-md">
                    {pickText(condition.summary, lang)}
                  </p>
                  <div className="mt-1">
                    <p className="font-label text-label-sm uppercase tracking-wider text-secondary">
                      {pickText(LABELS.optionsLabel, lang)}
                    </p>
                    <ul className="mt-2 grid gap-1.5">
                      {condition.options.map((option) => (
                        <li
                          key={option.en}
                          className="flex items-start gap-2 font-body text-body-sm text-on-surface-variant"
                        >
                          <Check
                            className="mt-0.5 shrink-0 text-secondary"
                            size={16}
                            aria-hidden="true"
                          />
                          {pickText(option, lang)}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <Link
                    to={ROUTES.contact}
                    className="mt-gutter-sm inline-flex items-center gap-1 font-label text-label-md text-primary hover:underline"
                  >
                    {pickText(LABELS.discussCta, lang)}
                    <ArrowRight size={16} aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="bg-surface px-gutter-md py-section-md md:px-0 md:py-section-lg">
        <div className="mx-auto max-w-7xl md:px-gutter-xl">
          <div className="mb-gutter-xl max-w-3xl">
            <span className="font-label text-label-sm uppercase tracking-wider text-secondary">
              {pickText(LABELS.processLabel, lang)}
            </span>
            <h2 className="mt-2 font-headline text-headline-lg-mobile text-brand-navy md:text-headline-lg">
              {pickText(LABELS.processTitle, lang)}
            </h2>
            <p className="mt-3 font-body text-body-md text-on-surface-variant">
              {pickText(LABELS.processIntro, lang)}
            </p>
          </div>
          <div className="grid gap-gutter-md md:grid-cols-2 xl:grid-cols-4">
            {LP_PROCEDURE_STEPS.map((step, index) => (
              <article
                key={step.number}
                className="relative rounded-xl border border-outline-variant bg-surface p-gutter-md shadow-sm"
              >
                <div className="mb-gutter-md flex items-center gap-2">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary font-label text-label-sm text-on-primary">
                    {step.number}
                  </span>
                  <h3 className="font-headline text-title-lg text-brand-navy">
                    {pickText(step.title, lang)}
                  </h3>
                </div>
                <p className="font-body text-body-sm text-on-surface-variant">
                  {pickText(step.text, lang)}
                </p>
                {index < LP_PROCEDURE_STEPS.length - 1 && (
                  <ArrowRight
                    className="absolute -right-5 top-1/2 z-10 hidden text-secondary xl:block"
                    size={28}
                    aria-hidden="true"
                  />
                )}
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Comparison */}
      <section className="border-y border-outline-variant bg-surface-container-low px-gutter-md py-section-md md:px-0 md:py-section-lg">
        <div className="mx-auto max-w-7xl md:px-gutter-xl">
          <span className="font-label text-label-sm uppercase tracking-wider text-secondary">
            {pickText(LABELS.compareLabel, lang)}
          </span>
          <h2 className="mt-2 font-headline text-headline-lg-mobile text-brand-navy md:text-headline-lg">
            {pickText(LABELS.compareTitle, lang)}
          </h2>
          {/*
           * Below md each approach gets its own card with every value under its
           * feature label; the three-column table returns at md. Both layouts
           * read LP_COMPARISON_ROWS, so the wording and the feature order cannot
           * drift between them.
           */}
          <div className="mt-gutter-lg flex flex-col gap-gutter-md md:hidden">
            {COMPARISON_OPTIONS.map((option) => (
              <article
                key={option.key}
                className="overflow-hidden rounded-xl border border-outline-variant bg-surface shadow-sm"
              >
                <h3 className="border-b border-outline-variant bg-surface-container-low px-gutter-md py-gutter-sm font-headline text-title-md text-brand-navy">
                  {pickText(option.title, lang)}
                </h3>
                <dl className="divide-y divide-outline-variant">
                  {LP_COMPARISON_ROWS.map((row) => (
                    <div key={row.label.en} className="px-gutter-md py-gutter-sm">
                      <dt className="font-label text-label-sm uppercase tracking-wider text-secondary">
                        {pickText(row.label, lang)}
                      </dt>
                      <dd className="mt-1 font-body text-body-sm text-on-surface-variant">
                        {pickText(row[option.column], lang)}
                      </dd>
                    </div>
                  ))}
                </dl>
              </article>
            ))}
          </div>

          <div className="mt-gutter-lg hidden overflow-hidden rounded-xl border border-outline-variant bg-surface shadow-sm md:block">
            <div className="grid grid-cols-[1.1fr_1fr_1fr] bg-surface-container-low font-label text-label-md text-brand-navy">
              <div className="p-gutter-md">{pickText(LABELS.compareHeadA, lang)}</div>
              <div className="border-l border-outline-variant p-gutter-md">
                {pickText(LABELS.compareHeadB, lang)}
              </div>
              <div className="border-l border-outline-variant p-gutter-md">
                {pickText(LABELS.compareHeadC, lang)}
              </div>
            </div>
            {LP_COMPARISON_ROWS.map((row) => (
              <div
                key={row.label.en}
                className="grid grid-cols-[1.1fr_1fr_1fr] border-t border-outline-variant"
              >
                <div className="bg-surface-container-low p-gutter-md font-title text-title-md text-brand-navy">
                  {pickText(row.label, lang)}
                </div>
                <div className="border-l border-outline-variant p-gutter-md font-body text-body-sm text-on-surface-variant">
                  {pickText(row.laser, lang)}
                </div>
                <div className="border-l border-outline-variant p-gutter-md font-body text-body-sm text-on-surface-variant">
                  {pickText(row.conventional, lang)}
                </div>
              </div>
            ))}
          </div>
          <p className="mt-gutter-md font-body text-body-sm text-on-surface-variant">
            {pickText(LABELS.compareNote, lang)}
          </p>
        </div>
      </section>

      {/* Benefits */}
      <section className="bg-surface px-gutter-md py-section-md md:px-0 md:py-section-lg">
        <div className="mx-auto max-w-7xl md:px-gutter-xl">
          <div className="max-w-3xl">
            <span className="font-label text-label-sm uppercase tracking-wider text-secondary">
              {pickText(LABELS.benefitsLabel, lang)}
            </span>
            <h2 className="mt-2 font-headline text-headline-lg-mobile text-brand-navy md:text-headline-lg">
              {pickText(LABELS.benefitsTitle, lang)}
            </h2>
          </div>
          <div className="mt-gutter-lg grid gap-gutter-md sm:grid-cols-2 lg:grid-cols-5">
            {LP_BENEFITS.map((benefit, index) => {
              const Icon = BENEFIT_ICONS[index] ?? ShieldCheck;
              return (
                <article
                  key={benefit.title.en}
                  className="rounded-xl border border-outline-variant bg-surface p-gutter-md shadow-sm"
                >
                  <Icon
                    className="mb-gutter-md text-secondary"
                    size={28}
                    strokeWidth={1.8}
                    aria-hidden="true"
                  />
                  <h3 className="font-headline text-title-md text-brand-navy">
                    {pickText(benefit.title, lang)}
                  </h3>
                  <p className="mt-2 font-body text-body-sm text-on-surface-variant">
                    {pickText(benefit.text, lang)}
                  </p>
                </article>
              );
            })}
          </div>
          <p className="mt-gutter-lg rounded-lg border border-secondary/30 bg-secondary-container px-gutter-md py-gutter-sm font-body text-body-sm text-on-secondary-container">
            {pickText(LABELS.benefitsNote, lang)}
          </p>
        </div>
      </section>

      {/* Risks */}
      <section className="border-y border-outline-variant bg-surface-container-low px-gutter-md py-section-md md:px-0 md:py-section-lg">
        <div className="mx-auto grid max-w-7xl gap-gutter-xl md:px-gutter-xl lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <span className="font-label text-label-sm uppercase tracking-wider text-secondary">
              {pickText(LABELS.risksLabel, lang)}
            </span>
            <h2 className="mt-2 font-headline text-headline-lg-mobile text-brand-navy md:text-headline-lg">
              {pickText(LABELS.risksTitle, lang)}
            </h2>
            <p className="mt-3 font-body text-body-md text-on-surface-variant">
              {pickText(LABELS.risksIntro, lang)}
            </p>
          </div>
          <div className="rounded-xl border border-secondary/30 bg-secondary-container p-gutter-md md:p-gutter-lg">
            <div className="flex items-start gap-gutter-sm">
              <AlertTriangle
                className="mt-0.5 shrink-0 text-secondary"
                size={24}
                aria-hidden="true"
              />
              <div>
                <h3 className="font-headline text-title-lg text-on-secondary-container">
                  {pickText(LABELS.risksHeading, lang)}
                </h3>
                <ul className="mt-gutter-md grid gap-2 sm:grid-cols-2">
                  {LP_RISKS.map((risk) => (
                    <li
                      key={risk.en}
                      className="flex items-start gap-2 font-body text-body-sm text-on-secondary-container"
                    >
                      <CheckCircle2
                        size={17}
                        className="mt-0.5 shrink-0"
                        aria-hidden="true"
                      />
                      {pickText(risk, lang)}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Myths */}
      <section className="bg-surface px-gutter-md py-section-md md:px-0 md:py-section-lg">
        <div className="mx-auto max-w-7xl md:px-gutter-xl">
          <div className="max-w-3xl">
            <span className="font-label text-label-sm uppercase tracking-wider text-secondary">
              {pickText(LABELS.mythsLabel, lang)}
            </span>
            <h2 className="mt-2 font-headline text-headline-lg-mobile text-brand-navy md:text-headline-lg">
              {pickText(LABELS.mythsTitle, lang)}
            </h2>
            <p className="mt-3 font-body text-body-md text-on-surface-variant">
              {pickText(LABELS.mythsIntro, lang)}
            </p>
          </div>
          <div className="mt-gutter-lg grid items-start gap-gutter-md md:grid-cols-2">
            {LP_MYTHS.map((item, index) => (
              <article
                key={item.myth.en}
                className="rounded-xl border border-outline-variant bg-surface-container-low p-gutter-md shadow-sm"
              >
                <h3 className="flex items-start gap-2 font-title text-title-md text-brand-navy">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary font-label text-label-sm text-on-primary">
                    {index + 1}
                  </span>
                  <span className="flex-1">
                    <span className="font-label text-label-sm uppercase tracking-wider text-secondary">
                      {pickText(LABELS.mythPrefix, lang)}:{" "}
                    </span>
                    {pickText(item.myth, lang)}
                  </span>
                </h3>
                <p className="mt-gutter-sm border-t border-outline-variant pt-gutter-sm font-body text-body-sm text-on-surface-variant">
                  <strong className="text-secondary">
                    {pickText(LABELS.factPrefix, lang)}:{" "}
                  </strong>
                  {pickText(item.fact, lang)}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Preparation + Recovery */}
      <section className="border-y border-outline-variant bg-surface-container-low px-gutter-md py-section-md md:px-0 md:py-section-lg">
        <div className="mx-auto grid max-w-7xl gap-gutter-xl md:px-gutter-xl lg:grid-cols-2">
          <div>
            <span className="font-label text-label-sm uppercase tracking-wider text-secondary">
              {pickText(LABELS.prepLabel, lang)}
            </span>
            <h2 className="mt-2 font-headline text-headline-lg-mobile text-brand-navy md:text-headline-lg">
              {pickText(LABELS.prepTitle, lang)}
            </h2>
            <p className="mt-3 font-body text-body-md text-on-surface-variant">
              {pickText(LABELS.prepIntro, lang)}
            </p>
            <ul className="mt-gutter-lg grid gap-gutter-sm">
              {LP_PREPARATION.map((item) => (
                <li
                  key={item.en}
                  className="flex items-start gap-gutter-sm rounded-lg border border-outline-variant bg-surface p-gutter-md"
                >
                  <CheckCircle2
                    className="mt-0.5 shrink-0 text-secondary"
                    size={20}
                    aria-hidden="true"
                  />
                  <span className="font-body text-body-sm text-on-surface-variant">
                    {pickText(item, lang)}
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <span className="font-label text-label-sm uppercase tracking-wider text-secondary">
              {pickText(LABELS.recoveryLabel, lang)}
            </span>
            <h2 className="mt-2 font-headline text-headline-lg-mobile text-brand-navy md:text-headline-lg">
              {pickText(LABELS.recoveryTitle, lang)}
            </h2>
            <p className="mt-3 font-body text-body-md text-on-surface-variant">
              {pickText(LABELS.recoveryIntro, lang)}
            </p>
            <div className="mt-gutter-lg grid gap-gutter-sm sm:grid-cols-2">
              {LP_RECOVERY.map((item, index) => (
                <article
                  key={item.title.en}
                  className="rounded-lg border border-outline-variant bg-surface p-gutter-md"
                >
                  <div className="flex items-center gap-2">
                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-secondary-container font-label text-label-sm text-on-secondary-container">
                      {index + 1}
                    </span>
                    <h3 className="font-headline text-title-md text-brand-navy">
                      {pickText(item.title, lang)}
                    </h3>
                  </div>
                  <p className="mt-2 font-body text-body-sm text-on-surface-variant">
                    {pickText(item.text, lang)}
                  </p>
                </article>
              ))}
            </div>
            <div className="mt-gutter-md rounded-lg border border-secondary/40 bg-secondary-container p-gutter-md">
              <p className="flex items-start gap-2 font-body text-body-sm text-on-secondary-container">
                <AlertTriangle
                  className="mt-0.5 shrink-0 text-secondary"
                  size={18}
                  aria-hidden="true"
                />
                <span>
                  <strong>{pickText(LABELS.warningTitle, lang)}</strong>{" "}
                  {pickText(
                    t(
                      "heavy bleeding, fever, severe pain, difficulty passing urine or stool, or foul-smelling discharge.",
                      "ಹೆಚ್ಚು ರಕ್ತಸ್ರಾವ, ಜ್ವರ, ತೀವ್ರ ನೋವು, ಮೂತ್ರ ಅಥವಾ ಮಲ ವಿಸರ್ಜಿಸಲು ಕಷ್ಟ, ಅಥವಾ ದುರ್ವಾಸನೆಯ ಸ್ರಾವ.",
                    ),
                    lang,
                  )}
                </span>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-surface px-gutter-md py-section-md md:px-0 md:py-section-lg">
        <div className="mx-auto max-w-4xl md:px-gutter-xl">
          <div className="mb-gutter-lg">
            <span className="font-label text-label-sm uppercase tracking-wider text-secondary">
              {pickText(LABELS.faqLabel, lang)}
            </span>
            <h2 className="mt-2 font-headline text-headline-lg-mobile text-brand-navy md:text-headline-lg">
              {pickText(LABELS.faqTitle, lang)}
            </h2>
          </div>
          <AccordionGroup items={faqItems} defaultOpenId="lp-safe" />
        </div>
      </section>

      {/* Surgeon + related */}
      <section className="border-y border-outline-variant bg-surface-container-low px-gutter-md py-section-md md:px-0 md:py-section-lg">
        <div className="mx-auto grid max-w-7xl gap-gutter-xl md:px-gutter-xl lg:grid-cols-[1fr_1.1fr]">
          <div className="rounded-xl border border-outline-variant bg-surface p-gutter-lg">
            <span className="font-label text-label-sm uppercase tracking-wider text-secondary">
              {pickText(LABELS.surgeonLabel, lang)}
            </span>
            <p className="mt-2 font-headline text-title-lg text-brand-navy">
              {HOSPITAL_CONFIG.leadSurgeon.name}
            </p>
            <p className="font-body text-body-sm text-on-surface-variant">
              {HOSPITAL_CONFIG.leadSurgeon.credentials}
            </p>
            <p className="mt-gutter-sm font-body text-body-sm text-on-surface-variant">
              {pickText(LABELS.surgeonNote, lang)}
            </p>
            <Link
              to={ROUTES.doctor}
              className="mt-gutter-md inline-flex items-center gap-1 font-label text-label-md text-primary hover:underline"
            >
              {pickText(SHARED_COPY.ctaLearnMore, lang)}
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
          <div>
            <span className="font-label text-label-sm uppercase tracking-wider text-secondary">
              {pickText(LABELS.relatedLabel, lang)}
            </span>
            <h2 className="mt-2 font-headline text-headline-lg-mobile text-brand-navy md:text-headline-lg">
              {pickText(LABELS.relatedTitle, lang)}
            </h2>
            <div className="mt-gutter-md grid gap-gutter-sm sm:grid-cols-2">
              {LP_RELATED_LINKS.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className="flex items-center justify-between gap-2 rounded-lg border border-outline-variant bg-surface p-gutter-md font-label text-label-md text-brand-navy transition-colors hover:border-primary hover:text-primary"
                >
                  {pickText(link.label, lang)}
                  <ArrowRight size={16} aria-hidden="true" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-primary px-gutter-md py-section-lg md:px-0 md:py-section-xl">
        <div className="mx-auto max-w-5xl text-center md:px-gutter-xl">
          <Stethoscope
            className="mx-auto text-secondary-container"
            size={38}
            aria-hidden="true"
          />
          <h2 className="mt-gutter-md font-headline text-headline-lg-mobile text-on-primary md:text-headline-lg">
            {pickText(LABELS.ctaTitle, lang)}
          </h2>
          <p className="mx-auto mt-gutter-md max-w-2xl font-body text-body-md text-primary-container">
            {pickText(LABELS.ctaText, lang)}
          </p>
          <div className="mt-gutter-lg flex flex-col justify-center gap-gutter-sm sm:flex-row">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded bg-secondary px-gutter-lg py-3 font-label text-label-lg text-on-secondary transition-colors hover:bg-on-secondary-container"
            >
              <MessageCircle size={18} aria-hidden="true" />
              {pickText(SHARED_COPY.ctaWhatsAppEnquiry, lang)}
            </a>
            <a
              href={HOSPITAL_CONFIG.landlineTelHref}
              className="inline-flex items-center justify-center gap-2 rounded border border-primary-container px-gutter-lg py-3 font-label text-label-lg text-on-primary transition-colors hover:bg-on-primary-container"
            >
              <Phone size={18} aria-hidden="true" />
              {HOSPITAL_CONFIG.landlineDisplay}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
