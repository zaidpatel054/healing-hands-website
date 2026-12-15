import {
  Activity,
  AlertTriangle,
  ArrowRight,
  Check,
  CheckCircle2,
  ChevronRight,
  Clock3,
  HeartPulse,
  MessageCircle,
  Phone,
  Scissors,
  ShieldCheck,
  Stethoscope,
} from "lucide-react";
import { Link } from "react-router-dom";
import { useState } from "react";
import anaesthesiaImage from "../assets/images/laparoscopic/01_anaesthesia.jpg";
import portsImage from "../assets/images/laparoscopic/02_small_incision_ports.jpg";
import instrumentsImage from "../assets/images/laparoscopic/03_camera_and_instruments.jpg";
import closureImage from "../assets/images/laparoscopic/04_incision_closure.jpg";
import { AccordionGroup } from "../components/ui/Accordion";
import { ImageWithFallback } from "../components/ui/ImageWithFallback";
import { SeoHead } from "../components/ui/SeoHead";
import {
  HOSPITAL_CONFIG,
  ROUTES,
  STITCH_IMAGES,
  buildWhatsAppUrl,
} from "../config/hospital";
import { useLanguage } from "../context/useLanguage";
import type { BilingualText } from "../data/i18n";
import { SHARED_COPY, pickText } from "../data/i18n";

const t = (en: string, kn: string): BilingualText => ({ en, kn });

const LABELS = {
  breadcrumb: t("Laparoscopic Surgery", "ಲ್ಯಾಪರೊಸ್ಕೋಪಿಕ್ ಶಸ್ತ್ರಚಿಕಿತ್ಸೆ"),
  eyebrow: t(
    "Patient Education | Advanced Surgical Care",
    "ರೋಗಿ ಶಿಕ್ಷಣ | ಸುಧಾರಿತ ಶಸ್ತ್ರಚಿಕಿತ್ಸಾ ಆರೈಕೆ",
  ),
  heroTitle: t(
    "Understanding Laparoscopic Surgery",
    "ಲ್ಯಾಪರೊಸ್ಕೋಪಿಕ್ ಶಸ್ತ್ರಚಿಕಿತ್ಸೆಯನ್ನು ಅರ್ಥಮಾಡಿಕೊಳ್ಳುವುದು",
  ),
  heroIntro: t(
    "Laparoscopic surgery, also called keyhole or minimally invasive surgery, uses small incisions and a camera to help the surgeon perform selected operations. The right approach depends on your condition and individual assessment.",
    "ಲ್ಯಾಪರೊಸ್ಕೋಪಿಕ್ ಶಸ್ತ್ರಚಿಕಿತ್ಸೆ, ಇದನ್ನು ಕೀಹೋಲ್ ಅಥವಾ ಕನಿಷ್ಠ ಆಕ್ರಮಣಕಾರಿ ಶಸ್ತ್ರಚಿಕಿತ್ಸೆ ಎಂದೂ ಕರೆಯುತ್ತಾರೆ, ಸಣ್ಣ ಛೇದನಗಳು ಮತ್ತು ಕ್ಯಾಮೆರಾ ಬಳಸಿ ವೈದ್ಯರು ಆಯ್ದ ಕ್ರಿಯೆಗಳನ್ನು ನಿರ್ವಹಿಸಲು ಸಹಾಯ ಮಾಡುತ್ತದೆ. ಸೂಕ್ತ ವಿಧಾನವು ನಿಮ್ಮ ಸ್ಥಿತಿ ಮತ್ತು ವೈಯಕ್ತಿಕ ಮೌಲ್ಯಮಾಪನವನ್ನು ಅವಲಂಬಿಸಿರುತ್ತದೆ.",
  ),
  heroImageAlt: t(
    "Laparoscopic surgical team using a camera and specialised instruments",
    "ಕ್ಯಾಮೆರಾ ಮತ್ತು ವಿಶೇಷ ಉಪಕರಣಗಳನ್ನು ಬಳಸುತ್ತಿರುವ ಲ್ಯಾಪರೊಸ್ಕೋಪಿಕ್ ಶಸ್ತ್ರಚಿಕಿತ್ಸಾ ತಂಡ",
  ),
  bookConsultation: t("Book a Consultation", "ಸಮಾಲೋಚನೆ ಬುಕ್ ಮಾಡಿ"),
  talkToTeam: t("Talk to Our Team", "ನಮ್ಮ ತಂಡದೊಂದಿಗೆ ಮಾತನಾಡಿ"),

  basicsLabel: t("01 | The basics", "01 | ಮೂಲಭೂತ ಅಂಶಗಳು"),
  basicsTitle: t(
    "What is laparoscopic surgery?",
    "ಲ್ಯಾಪರೊಸ್ಕೋಪಿಕ್ ಶಸ್ತ್ರಚಿಕಿತ್ಸೆ ಎಂದರೇನು?",
  ),
  basicsP1: t(
    "Minimally invasive or keyhole surgery is an approach in which the surgeon works through small openings rather than one larger open incision.",
    "ಕನಿಷ್ಠ ಆಕ್ರಮಣಕಾರಿ ಅಥವಾ ಕೀಹೋಲ್ ಶಸ್ತ್ರಚಿಕಿತ್ಸೆಯಲ್ಲಿ ವೈದ್ಯರು ಒಂದು ದೊಡ್ಡ ಛೇದನದ ಬದಲು ಸಣ್ಣ ರಂಧ್ರಗಳ ಮೂಲಕ ಕೆಲಸ ಮಾಡುತ್ತಾರೆ.",
  ),
  basicsP2: t(
    "A laparoscope is a thin camera that sends a magnified view of the inside of the abdomen to a monitor. Specialised instruments pass through small access tubes so the surgeon can carry out the operation while viewing the internal structures.",
    "ಲ್ಯಾಪರೊಸ್ಕೋಪ್ ಎಂಬುದು ತೆಳುವಾದ ಕ್ಯಾಮೆರಾ; ಇದು ಉದರದ ಒಳಭಾಗದ ವರ್ಧಿತ ನೋಟವನ್ನು ಮಾನಿಟರ್‌ಗೆ ರವಾನಿಸುತ್ತದೆ. ವೈದ್ಯರು ಒಳ ರಚನೆಗಳನ್ನು ನೋಡುತ್ತಾ ಕ್ರಿಯೆ ನಡೆಸಲು ವಿಶೇಷ ಉಪಕರಣಗಳು ಸಣ್ಣ ಪ್ರವೇಶ ಕೊಳವೆಗಳ ಮೂಲಕ ಹಾದು ಹೋಗುತ್ತವೆ.",
  ),
  basicsP3: t(
    "Compared with traditional open surgery, the access incisions are usually smaller. However, the best approach depends on the procedure, the patient's health and the surgeon's assessment.",
    "ಸಾಂಪ್ರದಾಯಿಕ ತೆರೆದ ಶಸ್ತ್ರಚಿಕಿತ್ಸೆಗೆ ಹೋಲಿಸಿದರೆ, ಪ್ರವೇಶ ಛೇದನಗಳು ಸಾಮಾನ್ಯವಾಗಿ ಚಿಕ್ಕದಾಗಿರುತ್ತವೆ. ಆದರೆ ಉತ್ತಮ ವಿಧಾನವು ಕ್ರಿಯೆ, ರೋಗಿಯ ಆರೋಗ್ಯ ಮತ್ತು ವೈದ್ಯರ ಮೌಲ್ಯಮಾಪನವನ್ನು ಅವಲಂಬಿಸಿರುತ್ತದೆ.",
  ),

  processLabel: t("02 | The process", "02 | ಕ್ರಿಯೆಯ ಹಂತಗಳು"),
  processTitle: t(
    "How is laparoscopic surgery performed?",
    "ಲ್ಯಾಪರೊಸ್ಕೋಪಿಕ್ ಶಸ್ತ್ರಚಿಕಿತ್ಸೆ ಹೇಗೆ ನಡೆಯುತ್ತದೆ?",
  ),
  processIntro: t(
    "These are the general stages of laparoscopic surgery. The exact technique and steps may vary depending on the procedure and the patient's condition.",
    "ಇವು ಲ್ಯಾಪರೊಸ್ಕೋಪಿಕ್ ಶಸ್ತ್ರಚಿಕಿತ್ಸೆಯ ಸಾಮಾನ್ಯ ಹಂತಗಳು. ನಿಖರ ತಂತ್ರ ಮತ್ತು ಹಂತಗಳು ಕ್ರಿಯೆ ಮತ್ತು ರೋಗಿಯ ಸ್ಥಿತಿಯನ್ನು ಅವಲಂಬಿಸಿ ಬದಲಾಗಬಹುದು.",
  ),

  optionsLabel: t(
    "03 | Understanding the options",
    "03 | ಆಯ್ಕೆಗಳನ್ನು ಅರ್ಥಮಾಡಿಕೊಳ್ಳುವುದು",
  ),
  optionsTitle: t(
    "Laparoscopic vs traditional open surgery",
    "ಲ್ಯಾಪರೊಸ್ಕೋಪಿಕ್ ಮತ್ತು ಸಾಂಪ್ರದಾಯಿಕ ತೆರೆದ ಶಸ್ತ್ರಚಿಕಿತ್ಸೆ",
  ),
  comparisonConsideration: t("Consideration", "ಪರಿಗಣನೆ"),
  comparisonLaparoscopic: t("Laparoscopic approach", "ಲ್ಯಾಪರೊಸ್ಕೋಪಿಕ್ ವಿಧಾನ"),
  comparisonOpen: t("Traditional open approach", "ಸಾಂಪ್ರದಾಯಿಕ ತೆರೆದ ವಿಧಾನ"),
  comparisonNote: t(
    "Outcomes vary depending on the type of operation, the patient's health and individual circumstances. Your surgeon will explain which approach is appropriate.",
    "ಫಲಿತಾಂಶಗಳು ಕ್ರಿಯೆಯ ಪ್ರಕಾರ, ರೋಗಿಯ ಆರೋಗ್ಯ ಮತ್ತು ವೈಯಕ್ತಿಕ ಸಂದರ್ಭಗಳನ್ನು ಅವಲಂಬಿಸಿ ಬದಲಾಗುತ್ತವೆ. ಯಾವ ವಿಧಾನ ಸೂಕ್ತ ಎಂಬುದನ್ನು ನಿಮ್ಮ ವೈದ್ಯರು ವಿವರಿಸುತ್ತಾರೆ.",
  ),

  benefitsLabel: t("04 | Potential advantages", "04 | ಸಂಭಾವ್ಯ ಪ್ರಯೋಜನಗಳು"),
  benefitsTitle: t(
    "Benefits of laparoscopic surgery",
    "ಲ್ಯಾಪರೊಸ್ಕೋಪಿಕ್ ಶಸ್ತ್ರಚಿಕಿತ್ಸೆಯ ಪ್ರಯೋಜನಗಳು",
  ),

  risksLabel: t("05 | Important considerations", "05 | ಪ್ರಮುಖ ಪರಿಗಣನೆಗಳು"),
  risksTitle: t("Risks and limitations", "ಅಪಾಯಗಳು ಮತ್ತು ಮಿತಿಗಳು"),
  risksIntro: t(
    "Laparoscopic surgery is not suitable for everyone. The decision depends on your condition, medical history, previous operations, overall health and the procedure being considered.",
    "ಲ್ಯಾಪರೊಸ್ಕೋಪಿಕ್ ಶಸ್ತ್ರಚಿಕಿತ್ಸೆ ಎಲ್ಲರಿಗೂ ಸೂಕ್ತವಲ್ಲ. ನಿರ್ಧಾರವು ನಿಮ್ಮ ಸ್ಥಿತಿ, ವೈದ್ಯಕೀಯ ಇತಿಹಾಸ, ಹಿಂದಿನ ಶಸ್ತ್ರಚಿಕಿತ್ಸೆಗಳು, ಸಾಮಾನ್ಯ ಆರೋಗ್ಯ ಮತ್ತು ಪರಿಗಣಿಸಿದ ಕ್ರಿಯೆಯನ್ನು ಅವಲಂಬಿಸಿರುತ್ತದೆ.",
  ),
  risksCardTitle: t(
    "Potential risks discussed before surgery",
    "ಶಸ್ತ್ರಚಿಕಿತ್ಸೆಗೆ ಮೊದಲು ಚರ್ಚಿಸುವ ಸಂಭಾವ್ಯ ಅಪಾಯಗಳು",
  ),
  risksNote: t(
    "Your surgical and anaesthesia teams will discuss the risks, alternatives and what would happen if the planned approach needs to change.",
    "ಯೋಜಿತ ವಿಧಾನ ಬದಲಾಗಬೇಕಾದರೆ ಏನಾಗುತ್ತದೆ ಎಂಬುದೂ ಸೇರಿದಂತೆ ಅಪಾಯಗಳು ಮತ್ತು ಪರ್ಯಾಯಗಳನ್ನು ನಿಮ್ಮ ಶಸ್ತ್ರಚಿಕಿತ್ಸಾ ಮತ್ತು ಅರಿವಳಿಕೆ ತಂಡಗಳು ಚರ್ಚಿಸುತ್ತವೆ.",
  ),

  mythsLabel: t("06 | Clear answers", "06 | ಸ್ಪಷ್ಟ ಉತ್ತರಗಳು"),
  mythsTitle: t("Myths vs facts", "ಅಪೋಹಗಳು ಮತ್ತು ಸತ್ಯಗಳು"),
  mythsIntro: t(
    "Open each card for a straightforward explanation. Individual advice always comes from your treating team.",
    "ಸರಳ ವಿವರಣೆಗಾಗಿ ಪ್ರತಿ ಕಾರ್ಡ್ ತೆರೆಯಿರಿ. ವೈಯಕ್ತಿಕ ಸಲಹೆ ಯಾವಾಗಲೂ ನಿಮ್ಮ ಚಿಕಿತ್ಸಾ ತಂಡದಿಂದ ಬರುತ್ತದೆ.",
  ),
  mythPrefix: t("Myth:", "ಅಪೋಹ:"),
  factPrefix: t("Fact:", "ಸತ್ಯ:"),

  proceduresLabel: t("07 | Examples to discuss", "07 | ಚರ್ಚಿಸಬಹುದಾದ ಉದಾಹರಣೆಗಳು"),
  proceduresTitle: t(
    "Procedures that may use a laparoscopic approach",
    "ಲ್ಯಾಪರೊಸ್ಕೋಪಿಕ್ ವಿಧಾನ ಬಳಸಬಹುದಾದ ಕ್ರಿಯೆಗಳು",
  ),
  proceduresNote: t(
    "The examples below are general laparoscopic procedures. They are not a confirmation that every procedure is currently offered at Healing Hands. Please confirm availability and suitability with the hospital.",
    "ಕೆಳಗಿನ ಉದಾಹರಣೆಗಳು ಸಾಮಾನ್ಯ ಲ್ಯಾಪರೊಸ್ಕೋಪಿಕ್ ಕ್ರಿಯೆಗಳು. ಹೀಲಿಂಗ್ ಹ್ಯಾಂಡ್ಸ್‌ನಲ್ಲಿ ಪ್ರತಿ ಕ್ರಿಯೆಯೂ ಈಗ ಲಭ್ಯವಿದೆ ಎಂಬುದನ್ನು ಇವು ಖಚಿತಪಡಿಸುವುದಿಲ್ಲ. ಲಭ್ಯತೆ ಮತ್ತು ಸೂಕ್ತತೆಯನ್ನು ಆಸ್ಪತ್ರೆಯೊಂದಿಗೆ ದೃಢೀಕರಿಸಿ.",
  ),

  recoveryLabel: t("08 | After the operation", "08 | ಕ್ರಿಯೆಯ ನಂತರ"),
  recoveryTitle: t(
    "Recovery after laparoscopic surgery",
    "ಲ್ಯಾಪರೊಸ್ಕೋಪಿಕ್ ಶಸ್ತ್ರಚಿಕಿತ್ಸೆಯ ನಂತರ ಚೇತರಿಕೆ",
  ),
  recoveryIntro: t(
    "Recovery depends on the type of procedure, your overall health and the surgeon's instructions. Your care team will provide guidance specific to you.",
    "ಚೇತರಿಕೆ ಕ್ರಿಯೆಯ ಪ್ರಕಾರ, ನಿಮ್ಮ ಸಾಮಾನ್ಯ ಆರೋಗ್ಯ ಮತ್ತು ವೈದ್ಯರ ಸೂಚನೆಗಳನ್ನು ಅವಲಂಬಿಸಿರುತ್ತದೆ. ನಿಮ್ಮ ಆರೈಕೆ ತಂಡವು ನಿಮಗೆ ನಿರ್ದಿಷ್ಟ ಮಾರ್ಗದರ್ಶನ ನೀಡುತ್ತದೆ.",
  ),

  faqLabel: t("09 | Patient questions", "09 | ರೋಗಿಗಳ ಪ್ರಶ್ನೆಗಳು"),
  faqTitle: t("Frequently asked questions", "ಪದೇ ಪದೇ ಕೇಳಲಾಗುವ ಪ್ರಶ್ನೆಗಳು"),

  ctaTitle: t(
    "Could laparoscopic surgery be right for you?",
    "ಲ್ಯಾಪರೊಸ್ಕೋಪಿಕ್ ಶಸ್ತ್ರಚಿಕಿತ್ಸೆ ನಿಮಗೆ ಸೂಕ್ತವಾಗಬಹುದೇ?",
  ),
  ctaBody: t(
    "A consultation allows the surgeon to assess your symptoms, medical history and investigations before discussing whether a laparoscopic approach is appropriate.",
    "ಸಮಾಲೋಚನೆಯಲ್ಲಿ ವೈದ್ಯರು ನಿಮ್ಮ ಲಕ್ಷಣಗಳು, ವೈದ್ಯಕೀಯ ಇತಿಹಾಸ ಮತ್ತು ತಪಾಸಣೆಗಳನ್ನು ಪರಿಶೀಲಿಸಿ, ಲ್ಯಾಪರೊಸ್ಕೋಪಿಕ್ ವಿಧಾನ ಸೂಕ್ತವೇ ಎಂದು ಚರ್ಚಿಸುತ್ತಾರೆ.",
  ),
  whatsappAppointment: t("WhatsApp Appointment", "ವಾಟ್ಸಾಪ್ ಅಪಾಯಿಂಟ್‌ಮೆಂಟ್"),
  call: t("Call", "ಕರೆ ಮಾಡಿ"),
};

const PROCESS_STEPS: {
  number: string;
  title: BilingualText;
  image: string;
  width: number;
  height: number;
  text: BilingualText;
}[] = [
  {
    number: "01",
    title: t("Anaesthesia", "ಅರಿವಳಿಕೆ"),
    image: anaesthesiaImage,
    width: 368,
    height: 276,
    text: t(
      "The patient is usually given general anaesthesia, meaning they are asleep and monitored throughout the procedure. The anaesthesia plan depends on the operation and the patient's health.",
      "ರೋಗಿಗೆ ಸಾಮಾನ್ಯವಾಗಿ ಸಾಮಾನ್ಯ ಅರಿವಳಿಕೆ ನೀಡಲಾಗುತ್ತದೆ; ಅಂದರೆ ಅವರು ಕ್ರಿಯೆಯ ಉದ್ದಕ್ಕೂ ನಿದ್ರೆಯಲ್ಲಿದ್ದು ಮೇಲ್ವಿಚಾರಣೆ ಮಾಡಲಾಗುತ್ತದೆ. ಅರಿವಳಿಕೆಯ ಯೋಜನೆ ಕ್ರಿಯೆ ಮತ್ತು ರೋಗಿಯ ಆರೋಗ್ಯವನ್ನು ಅವಲಂಬಿಸಿರುತ್ತದೆ.",
    ),
  },
  {
    number: "02",
    title: t("Small Incisions and Ports", "ಸಣ್ಣ ಛೇದನಗಳು ಮತ್ತು ಪೋರ್ಟ್‌ಗಳು"),
    image: portsImage,
    width: 360,
    height: 276,
    text: t(
      "The surgeon makes a few small incisions in the abdomen. Small access tubes, called ports or trocars, are placed through these openings so that the camera and instruments can be introduced.",
      "ವೈದ್ಯರು ಉದರದಲ್ಲಿ ಕೆಲವು ಸಣ್ಣ ಛೇದನಗಳನ್ನು ಮಾಡುತ್ತಾರೆ. ಪೋರ್ಟ್ ಅಥವಾ ಟ್ರೋಕಾರ್ ಎಂದು ಕರೆಯುವ ಸಣ್ಣ ಪ್ರವೇಶ ಕೊಳವೆಗಳನ್ನು ಈ ರಂಧ್ರಗಳ ಮೂಲಕ ಇರಿಸಲಾಗುತ್ತದೆ, ಇದರಿಂದ ಕ್ಯಾಮೆರಾ ಮತ್ತು ಉಪಕರಣಗಳನ್ನು ಒಳಗೆ ತರಬಹುದು.",
    ),
  },
  {
    number: "03",
    title: t("Camera and Specialised Instruments", "ಕ್ಯಾಮೆರಾ ಮತ್ತು ವಿಶೇಷ ಉಪಕರಣಗಳು"),
    image: instrumentsImage,
    width: 398,
    height: 276,
    text: t(
      "A laparoscope, which is a thin camera, provides a magnified view of the operating area on a monitor. The surgeon uses specialised instruments through the ports while viewing the internal structures.",
      "ತೆಳುವಾದ ಕ್ಯಾಮೆರಾದಂತಹ ಲ್ಯಾಪರೊಸ್ಕೋಪ್, ಕಾರ್ಯಾಚರಣಾ ಪ್ರದೇಶದ ವರ್ಧಿತ ನೋಟವನ್ನು ಮಾನಿಟರ್‌ನಲ್ಲಿ ನೀಡುತ್ತದೆ. ವೈದ್ಯರು ಒಳ ರಚನೆಗಳನ್ನು ನೋಡುತ್ತಾ ಪೋರ್ಟ್‌ಗಳ ಮೂಲಕ ವಿಶೇಷ ಉಪಕರಣಗಳನ್ನು ಬಳಸುತ್ತಾರೆ.",
    ),
  },
  {
    number: "04",
    title: t("Completion and Closure", "ಕ್ರಿಯೆ ಮುಗಿದ ನಂತರ ಮುಚ್ಚುವಿಕೆ"),
    image: closureImage,
    width: 366,
    height: 276,
    text: t(
      "After the operation, the instruments and ports are removed. The gas used to create working space is released, and the small incisions are closed with appropriate stitches, dressings or other closure methods.",
      "ಕ್ರಿಯೆಯ ನಂತರ ಉಪಕರಣಗಳು ಮತ್ತು ಪೋರ್ಟ್‌ಗಳನ್ನು ತೆಗೆದುಹಾಕಲಾಗುತ್ತದೆ. ಕೆಲಸದ ಜಾಗವನ್ನು ಸೃಷ್ಟಿಸಲು ಬಳಸಿದ ಅನಿಲವನ್ನು ಬಿಡುಗಡೆ ಮಾಡಲಾಗುತ್ತದೆ, ಮತ್ತು ಸಣ್ಣ ಛೇದನಗಳನ್ನು ಸೂಕ್ತ ಹೊಲಿಗೆಗಳು, ಕಟ್ಟುಗಳು ಅಥವಾ ಇತರ ಮುಚ್ಚುವ ವಿಧಾನಗಳಿಂದ ಮುಚ್ಚಲಾಗುತ್ತದೆ.",
    ),
  },
];

const COMPARISON_ROWS: [BilingualText, BilingualText, BilingualText][] = [
  [
    t("Incision size", "ಛೇದನದ ಗಾತ್ರ"),
    t("Usually a few small incisions", "ಸಾಮಾನ್ಯವಾಗಿ ಕೆಲವು ಸಣ್ಣ ಛೇದನಗಳು"),
    t(
      "One larger incision, depending on the operation",
      "ಕ್ರಿಯೆಯನ್ನು ಅವಲಂಬಿಸಿ ಒಂದು ದೊಡ್ಡ ಛೇದನ",
    ),
  ],
  [
    t("Postoperative pain", "ಶಸ್ತ್ರಚಿಕಿತ್ಸಾ ನಂತರದ ನೋವು"),
    t(
      "Often less, but discomfort can still occur",
      "ಸಾಮಾನ್ಯವಾಗಿ ಕಡಿಮೆ, ಆದರೆ ಅಸ್ವಸ್ಥತೆ ಉಂಟಾಗಬಹುದು",
    ),
    t(
      "Pain varies with the operation and incision",
      "ನೋವು ಕ್ರಿಯೆ ಮತ್ತು ಛೇದನವನ್ನು ಅವಲಂಬಿಸಿ ಬದಲಾಗುತ್ತದೆ",
    ),
  ],
  [
    t("Scarring", "ಕಲೆಗಳು"),
    t(
      "Small scars that can fade over time",
      "ಕಾಲಕ್ರಮೇಣ ಮಸುಕಾಗಬಹುದಾದ ಸಣ್ಣ ಕಲೆಗಳು",
    ),
    t("A larger scar may result", "ದೊಡ್ಡ ಕಲೆ ಉಳಿಯಬಹುದು"),
  ],
  [
    t("Hospital stay", "ಆಸ್ಪತ್ರೆಯಲ್ಲಿ ಉಳಿಯುವಿಕೆ"),
    t(
      "May be shorter for some procedures",
      "ಕೆಲವು ಕ್ರಿಯೆಗಳಿಗೆ ಕಡಿಮೆ ಇರಬಹುದು",
    ),
    t(
      "May be longer for some procedures",
      "ಕೆಲವು ಕ್ರಿಯೆಗಳಿಗೆ ಹೆಚ್ಚು ಇರಬಹುದು",
    ),
  ],
  [
    t("Recovery", "ಚೇತರಿಕೆ"),
    t(
      "May allow an earlier return for some patients",
      "ಕೆಲವು ರೋಗಿಗಳಿಗೆ ಬೇಗ ಸಾಮಾನ್ಯ ಜೀವನಕ್ಕೆ ಮರಳಲು ಸಹಾಯವಾಗಬಹುದು",
    ),
    t(
      "Recovery depends on the operation and individual health",
      "ಚೇತರಿಕೆ ಕ್ರಿಯೆ ಮತ್ತು ವೈಯಕ್ತಿಕ ಆರೋಗ್ಯವನ್ನು ಅವಲಂಬಿಸಿರುತ್ತದೆ",
    ),
  ],
];

/**
 * The two approaches compared in the table, one card each below md where the
 * three-column layout cannot carry its own headings. `column` is the index of
 * that approach's value in a COMPARISON_ROWS tuple, so the feature order and
 * the wording stay shared with the table.
 */
const COMPARISON_OPTIONS: {
  key: string;
  title: BilingualText;
  column: 1 | 2;
}[] = [
  { key: "laparoscopic", title: LABELS.comparisonLaparoscopic, column: 1 },
  { key: "open", title: LABELS.comparisonOpen, column: 2 },
];

const BENEFITS = [
  [
    Scissors,
    t("Smaller incisions", "ಸಣ್ಣ ಛೇದನಗಳು"),
    t(
      "Keyhole access can mean smaller skin openings for suitable operations.",
      "ಸೂಕ್ತ ಕ್ರಿಯೆಗಳಿಗೆ ಕೀಹೋಲ್ ಪ್ರವೇಶವು ಚರ್ಮದ ಸಣ್ಣ ರಂಧ್ರಗಳನ್ನು ಅರ್ಥೈಸಬಹುದು.",
    ),
  ],
  [
    HeartPulse,
    t(
      "Usually less postoperative pain",
      "ಸಾಮಾನ್ಯವಾಗಿ ಕಡಿಮೆ ಶಸ್ತ್ರಚಿಕಿತ್ಸಾ ನಂತರದ ನೋವು",
    ),
    t(
      "Many patients experience less pain, although discomfort is still possible.",
      "ಅನೇಕ ರೋಗಿಗಳಿಗೆ ಕಡಿಮೆ ನೋವು ಅನುಭವವಾಗುತ್ತದೆ, ಆದರೂ ಅಸ್ವಸ್ಥತೆ ಸಾಧ್ಯ.",
    ),
  ],
  [
    ShieldCheck,
    t("Smaller scars", "ಸಣ್ಣ ಕಲೆಗಳು"),
    t(
      "Small incisions may leave smaller scars than an open approach.",
      "ಸಣ್ಣ ಛೇದನಗಳು ತೆರೆದ ವಿಧಾನಕ್ಕಿಂತ ಸಣ್ಣ ಕಲೆಗಳನ್ನು ಬಿಡಬಹುದು.",
    ),
  ],
  [
    Clock3,
    t(
      "Potentially shorter hospital stay",
      "ಸಂಭಾವ್ಯ ಕಡಿಮೆ ಆಸ್ಪತ್ರೆ ವಾಸ",
    ),
    t(
      "Some suitable procedures may allow an earlier discharge.",
      "ಕೆಲವು ಸೂಕ್ತ ಕ್ರಿಯೆಗಳಲ್ಲಿ ಬೇಗ ಬಿಡುಗಡೆ ಸಾಧ್ಯ.",
    ),
  ],
  [
    Activity,
    t("Potentially quicker recovery", "ಸಂಭಾವ್ಯ ವೇಗದ ಚೇತರಿಕೆ"),
    t(
      "Return to normal activities depends on the procedure and your recovery.",
      "ಸಾಮಾನ್ಯ ಚಟುವಟಿಕೆಗಳಿಗೆ ಮರಳುವುದು ಕ್ರಿಯೆ ಮತ್ತು ನಿಮ್ಮ ಚೇತರಿಕೆಯನ್ನು ಅವಲಂಬಿಸಿರುತ್ತದೆ.",
    ),
  ],
] as const;

const RISKS: BilingualText[] = [
  t("Bleeding", "ರಕ್ತಸ್ರಾವ"),
  t("Infection", "ಸೋಂಕು"),
  t("Injury to surrounding organs", "ಸುತ್ತಮುತ್ತಲಿನ ಅಂಗಗಳಿಗೆ ಗಾಯ"),
  t("Anaesthesia-related risks", "ಅರಿವಳಿಕೆಗೆ ಸಂಬಂಧಿಸಿದ ಅಪಾಯಗಳು"),
  t("Blood clots", "ರಕ್ತ ಹೆಪ್ಪುಗಟ್ಟುವಿಕೆ"),
  t(
    "Possible conversion to open surgery",
    "ತೆರೆದ ಶಸ್ತ್ರಚಿಕಿತ್ಸೆಗೆ ಬದಲಾಗುವ ಸಾಧ್ಯತೆ",
  ),
];

const MYTHS: [BilingualText, BilingualText][] = [
  [
    t(
      "Laparoscopic surgery leaves no scars.",
      "ಲ್ಯಾಪರೊಸ್ಕೋಪಿಕ್ ಶಸ್ತ್ರಚಿಕಿತ್ಸೆಯಿಂದ ಯಾವುದೇ ಕಲೆ ಉಳಿಯುವುದಿಲ್ಲ.",
    ),
    t(
      "Small incisions are made, and they can leave small scars.",
      "ಸಣ್ಣ ಛೇದನಗಳನ್ನು ಮಾಡಲಾಗುತ್ತದೆ, ಅವು ಸಣ್ಣ ಕಲೆಗಳನ್ನು ಬಿಡಬಹುದು.",
    ),
  ],
  [
    t("It is completely painless.", "ಇದು ಸಂಪೂರ್ಣ ನೋವುರಹಿತ."),
    t(
      "Some pain or discomfort can occur after surgery.",
      "ಶಸ್ತ್ರಚಿಕಿತ್ಸೆಯ ನಂತರ ಸ್ವಲ್ಪ ನೋವು ಅಥವಾ ಅಸ್ವಸ್ಥತೆ ಉಂಟಾಗಬಹುದು.",
    ),
  ],
  [
    t("Recovery is always immediate.", "ಚೇತರಿಕೆ ಯಾವಾಗಲೂ ತಕ್ಷಣ."),
    t(
      "Recovery varies depending on the operation and the individual.",
      "ಚೇತರಿಕೆ ಕ್ರಿಯೆ ಮತ್ತು ವ್ಯಕ್ತಿಯನ್ನು ಅವಲಂಬಿಸಿ ಬದಲಾಗುತ್ತದೆ.",
    ),
  ],
  [
    t("Everyone is eligible.", "ಎಲ್ಲರೂ ಅರ್ಹರು."),
    t(
      "Suitability depends on the patient's health and surgical condition.",
      "ಸೂಕ್ತತೆಯು ರೋಗಿಯ ಆರೋಗ್ಯ ಮತ್ತು ಶಸ್ತ್ರಚಿಕಿತ್ಸಾ ಸ್ಥಿತಿಯನ್ನು ಅವಲಂಬಿಸಿರುತ್ತದೆ.",
    ),
  ],
  [
    t("Open surgery means failure.", "ತೆರೆದ ಶಸ್ತ್ರಚಿಕಿತ್ಸೆ ಎಂದರೆ ವೈಫಲ್ಯ."),
    t(
      "Conversion to open surgery may be the safest decision in certain circumstances.",
      "ಕೆಲವು ಸಂದರ್ಭಗಳಲ್ಲಿ ತೆರೆದ ಶಸ್ತ್ರಚಿಕಿತ್ಸೆಗೆ ಬದಲಾಗುವುದು ಸುರಕ್ಷಿತ ನಿರ್ಧಾರವಾಗಿರಬಹುದು.",
    ),
  ],
  [
    t(
      "Laparoscopic surgery is always better.",
      "ಲ್ಯಾಪರೊಸ್ಕೋಪಿಕ್ ಶಸ್ತ್ರಚಿಕಿತ್ಸೆ ಯಾವಾಗಲೂ ಉತ್ತಮ.",
    ),
    t(
      "The appropriate surgical approach depends on the individual patient and procedure.",
      "ಸೂಕ್ತ ಶಸ್ತ್ರಚಿಕಿತ್ಸಾ ವಿಧಾನವು ರೋಗಿ ಮತ್ತು ಕ್ರಿಯೆಯನ್ನು ಅವಲಂಬಿಸಿರುತ್ತದೆ.",
    ),
  ],
];

const PROCEDURES = [
  {
    title: t("General Surgery", "ಸಾಮಾನ್ಯ ಶಸ್ತ್ರಚಿಕಿತ್ಸೆ"),
    icon: Scissors,
    examples: [
      t(
        "Laparoscopic gallbladder removal (cholecystectomy)",
        "ಲ್ಯಾಪರೊಸ್ಕೋಪಿಕ್ ಪಿತ್ತಕೋಶ ತೆಗೆಯುವಿಕೆ (ಕೋಲಿಸಿಸ್ಟೆಕ್ಟಮಿ)",
      ),
      t("Laparoscopic hernia repair", "ಲ್ಯಾಪರೊಸ್ಕೋಪಿಕ್ ಹರ್ನಿಯಾ ದುರಸ್ತಿ"),
      t("Laparoscopic appendectomy", "ಲ್ಯಾಪರೊಸ್ಕೋಪಿಕ್ ಅಪೆಂಡೆಕ್ಟಮಿ"),
    ],
    link: ROUTES.specialityDetail.replace(":slug", "general-surgery"),
    linkText: t("Explore General Surgery", "ಸಾಮಾನ್ಯ ಶಸ್ತ್ರಚಿಕಿತ್ಸೆ ನೋಡಿ"),
  },
  {
    title: t("Gynaecological Surgery", "ಸ್ತ್ರೀರೋಗ ಶಸ್ತ್ರಚಿಕಿತ್ಸೆ"),
    icon: HeartPulse,
    examples: [
      t("Laparoscopic hysterectomy", "ಲ್ಯಾಪರೊಸ್ಕೋಪಿಕ್ ಹಿಸ್ಟರೆಕ್ಟಮಿ"),
      t(
        "Laparoscopic ovarian cyst surgery",
        "ಲ್ಯಾಪರೊಸ್ಕೋಪಿಕ್ ಅಂಡಾಶಯ ಸಿಸ್ಟ್ ಶಸ್ತ್ರಚಿಕಿತ್ಸೆ",
      ),
      t(
        "Selected endometriosis procedures",
        "ಆಯ್ದ ಎಂಡೋಮೆಟ್ರಿಯೋಸಿಸ್ ಕ್ರಿಯೆಗಳು",
      ),
      t("Laparoscopic tubectomy", "ಲ್ಯಾಪರೊಸ್ಕೋಪಿಕ್ ಟ್ಯೂಬೆಕ್ಟಮಿ"),
    ],
    link: ROUTES.specialityDetail.replace(":slug", "gynaecology"),
    linkText: t("Explore Gynaecology", "ಸ್ತ್ರೀರೋಗ ನೋಡಿ"),
  },
];

const RECOVERY_STEPS: [BilingualText, BilingualText][] = [
  [
    t("Early movement", "ಬೇಗ ಚಲನೆ"),
    t(
      "Mobilise early only as advised by the surgical team.",
      "ಶಸ್ತ್ರಚಿಕಿತ್ಸಾ ತಂಡ ಸೂಚಿಸಿದಂತೆ ಮಾತ್ರ ಬೇಗ ಚಲಿಸಿ.",
    ),
  ],
  [
    t("Wound care", "ಗಾಯದ ಆರೈಕೆ"),
    t(
      "Keep wounds clean and follow the wound-care instructions provided.",
      "ಗಾಯಗಳನ್ನು ಸ್ವಚ್ಛವಾಗಿಡಿ ಮತ್ತು ನೀಡಿದ ಗಾಯ ಆರೈಕೆ ಸೂಚನೆಗಳನ್ನು ಪಾಲಿಸಿ.",
    ),
  ],
  [
    t("Gradual activity", "ಕ್ರಮೇಣ ಚಟುವಟಿಕೆ"),
    t(
      "Return to normal activities gradually and follow individual restrictions.",
      "ಸಾಮಾನ್ಯ ಚಟುವಟಿಕೆಗಳಿಗೆ ಕ್ರಮೇಣ ಮರಳಿ, ವೈಯಕ್ತಿಕ ನಿರ್ಬಂಧಗಳನ್ನು ಪಾಲಿಸಿ.",
    ),
  ],
  [
    t("Follow-up", "ಮುಂದಿನ ಭೇಟಿ"),
    t(
      "Attend follow-up appointments and report concerns promptly.",
      "ಮುಂದಿನ ಭೇಟಿಗಳಿಗೆ ಹಾಜರಾಗಿ ಮತ್ತು ಕಳವಳಗಳನ್ನು ತಕ್ಷಣ ತಿಳಿಸಿ.",
    ),
  ],
  [
    t("Treatment plan", "ಚಿಕಿತ್ಸಾ ಯೋಜನೆ"),
    t(
      "Follow medication, diet and activity instructions from your care team.",
      "ನಿಮ್ಮ ಆರೈಕೆ ತಂಡದ ಔಷಧಿ, ಆಹಾರ ಮತ್ತು ಚಟುವಟಿಕೆ ಸೂಚನೆಗಳನ್ನು ಪಾಲಿಸಿ.",
    ),
  ],
];

const FAQS: {
  id: string;
  question: BilingualText;
  answer: BilingualText;
}[] = [
  {
    id: "lap-safe",
    question: t(
      "Is laparoscopic surgery safe?",
      "ಲ್ಯಾಪರೊಸ್ಕೋಪಿಕ್ ಶಸ್ತ್ರಚಿಕಿತ್ಸೆ ಸುರಕ್ಷಿತವೇ?",
    ),
    answer: t(
      "Laparoscopic surgery is used for many operations, but every procedure has risks. Your surgeon will assess your health and explain the expected benefits, risks and alternatives.",
      "ಲ್ಯಾಪರೊಸ್ಕೋಪಿಕ್ ಶಸ್ತ್ರಚಿಕಿತ್ಸೆಯನ್ನು ಅನೇಕ ಕ್ರಿಯೆಗಳಿಗೆ ಬಳಸಲಾಗುತ್ತದೆ, ಆದರೆ ಪ್ರತಿ ಕ್ರಿಯೆಗೂ ಅಪಾಯಗಳಿವೆ. ನಿಮ್ಮ ವೈದ್ಯರು ನಿಮ್ಮ ಆರೋಗ್ಯವನ್ನು ಮೌಲ್ಯಮಾಪನ ಮಾಡಿ ನಿರೀಕ್ಷಿತ ಪ್ರಯೋಜನಗಳು, ಅಪಾಯಗಳು ಮತ್ತು ಪರ್ಯಾಯಗಳನ್ನು ವಿವರಿಸುತ್ತಾರೆ.",
    ),
  },
  {
    id: "lap-anaesthesia",
    question: t(
      "Does it require general anaesthesia?",
      "ಇದಕ್ಕೆ ಸಾಮಾನ್ಯ ಅರಿವಳಿಕೆ ಅಗತ್ಯವೇ?",
    ),
    answer: t(
      "Many laparoscopic operations are performed under general anaesthesia. The anaesthesia plan depends on the operation and your overall health.",
      "ಅನೇಕ ಲ್ಯಾಪರೊಸ್ಕೋಪಿಕ್ ಕ್ರಿಯೆಗಳನ್ನು ಸಾಮಾನ್ಯ ಅರಿವಳಿಕೆಯಲ್ಲಿ ನಡೆಸಲಾಗುತ್ತದೆ. ಅರಿವಳಿಕೆಯ ಯೋಜನೆ ಕ್ರಿಯೆ ಮತ್ತು ನಿಮ್ಮ ಸಾಮಾನ್ಯ ಆರೋಗ್ಯವನ್ನು ಅವಲಂಬಿಸಿರುತ್ತದೆ.",
    ),
  },
  {
    id: "lap-incisions",
    question: t(
      "How many incisions are made?",
      "ಎಷ್ಟು ಛೇದನಗಳನ್ನು ಮಾಡಲಾಗುತ್ತದೆ?",
    ),
    answer: t(
      "The number and position of incisions vary by procedure. Your surgeon will explain the expected port placements for your operation.",
      "ಛೇದನಗಳ ಸಂಖ್ಯೆ ಮತ್ತು ಸ್ಥಾನ ಕ್ರಿಯೆಯ ಪ್ರಕಾರ ಬದಲಾಗುತ್ತದೆ. ನಿಮ್ಮ ಕ್ರಿಯೆಗೆ ನಿರೀಕ್ಷಿತ ಪೋರ್ಟ್ ಸ್ಥಾನಗಳನ್ನು ನಿಮ್ಮ ವೈದ್ಯರು ವಿವರಿಸುತ್ತಾರೆ.",
    ),
  },
  {
    id: "lap-scars",
    question: t("Will I have scars?", "ನನಗೆ ಕಲೆಗಳು ಉಳಿಯುತ್ತವೆಯೇ?"),
    answer: t(
      "Yes. Laparoscopic surgery uses small incisions, and these can leave small scars that may fade over time.",
      "ಹೌದು. ಲ್ಯಾಪರೊಸ್ಕೋಪಿಕ್ ಶಸ್ತ್ರಚಿಕಿತ್ಸೆಯಲ್ಲಿ ಸಣ್ಣ ಛೇದನಗಳನ್ನು ಬಳಸಲಾಗುತ್ತದೆ; ಇವು ಕಾಲಕ್ರಮೇಣ ಮಸುಕಾಗಬಹುದಾದ ಸಣ್ಣ ಕಲೆಗಳನ್ನು ಬಿಡಬಹುದು.",
    ),
  },
  {
    id: "lap-recovery",
    question: t(
      "How long does recovery take?",
      "ಚೇತರಿಕೆಗೆ ಎಷ್ಟು ಸಮಯ ಬೇಕು?",
    ),
    answer: t(
      "Recovery depends on the operation, your health and your surgeon's instructions. There is no single recovery time that applies to every patient.",
      "ಚೇತರಿಕೆ ಕ್ರಿಯೆ, ನಿಮ್ಮ ಆರೋಗ್ಯ ಮತ್ತು ವೈದ್ಯರ ಸೂಚನೆಗಳನ್ನು ಅವಲಂಬಿಸಿರುತ್ತದೆ. ಎಲ್ಲಾ ರೋಗಿಗಳಿಗೂ ಅನ್ವಯವಾಗುವ ಒಂದೇ ಚೇತರಿಕೆ ಸಮಯವಿಲ್ಲ.",
    ),
  },
  {
    id: "lap-eligible",
    question: t(
      "Can every patient undergo laparoscopic surgery?",
      "ಎಲ್ಲಾ ರೋಗಿಗಳಿಗೂ ಲ್ಯಾಪರೊಸ್ಕೋಪಿಕ್ ಶಸ್ತ್ರಚಿಕಿತ್ಸೆ ಸಾಧ್ಯವೇ?",
    ),
    answer: t(
      "No. Suitability depends on the condition being treated, previous operations, medical history and the surgeon's assessment.",
      "ಇಲ್ಲ. ಸೂಕ್ತತೆಯು ಚಿಕಿತ್ಸಿಸುವ ಸ್ಥಿತಿ, ಹಿಂದಿನ ಶಸ್ತ್ರಚಿಕಿತ್ಸೆಗಳು, ವೈದ್ಯಕೀಯ ಇತಿಹಾಸ ಮತ್ತು ವೈದ್ಯರ ಮೌಲ್ಯಮಾಪನವನ್ನು ಅವಲಂಬಿಸಿರುತ್ತದೆ.",
    ),
  },
  {
    id: "lap-conversion",
    question: t(
      "Can laparoscopic surgery be converted to open surgery?",
      "ಲ್ಯಾಪರೊಸ್ಕೋಪಿಕ್ ಶಸ್ತ್ರಚಿಕಿತ್ಸೆಯನ್ನು ತೆರೆದ ಶಸ್ತ್ರಚಿಕಿತ್ಸೆಗೆ ಬದಲಾಯಿಸಬಹುದೇ?",
    ),
    answer: t(
      "Yes. Conversion may be recommended if it is safer or necessary to complete the operation. Your surgeon will discuss this possibility before surgery.",
      "ಹೌದು. ಕ್ರಿಯೆಯನ್ನು ಪೂರ್ಣಗೊಳಿಸಲು ಸುರಕ್ಷಿತವಾದರೆ ಅಥವಾ ಅಗತ್ಯವಿದ್ದರೆ ಬದಲಾವಣೆ ಶಿಫಾರಸು ಮಾಡಬಹುದು. ಶಸ್ತ್ರಚಿಕಿತ್ಸೆಗೆ ಮೊದಲು ಈ ಸಾಧ್ಯತೆಯನ್ನು ನಿಮ್ಮ ವೈದ್ಯರು ಚರ್ಚಿಸುತ್ತಾರೆ.",
    ),
  },
];

export function LaparoscopicSurgeryPage() {
  const { lang } = useLanguage();
  const [openMyths, setOpenMyths] = useState<Record<number, boolean>>({});
  const whatsappUrl = buildWhatsAppUrl(
    "Hello Healing Hands Hospital, I would like to discuss whether laparoscopic surgery may be appropriate for me."
  );
  const text = (value: BilingualText) => pickText(value, lang);
  const faqItems = FAQS.map((faq) => ({
    id: faq.id,
    question: text(faq.question),
    answer: text(faq.answer),
  }));

  return (
    <>
      <SeoHead
        title="Laparoscopic Surgery in Vijayapura | Healing Hands Hospital"
        description="Understand laparoscopic or keyhole surgery, its steps, benefits, risks, recovery and common procedures. Consult Healing Hands Hospital in Vijayapura for an individual assessment."
      />

      <section className="bg-surface-container-low border-b border-outline-variant px-gutter-md py-gutter-xl md:px-0 md:py-section-lg">
        <div className="mx-auto max-w-7xl md:px-gutter-xl grid items-center gap-gutter-xl lg:grid-cols-2">
          <div className="flex flex-col gap-gutter-md">
            <nav
              aria-label={pickText(SHARED_COPY.a11yBreadcrumb, lang)}
              className="hidden md:flex items-center gap-1.5 font-label text-label-sm text-on-surface-variant"
            >
              <Link to={ROUTES.home} className="hover:text-primary">
                {pickText(SHARED_COPY.navHome, lang)}
              </Link>
              <ChevronRight size={14} aria-hidden="true" />
              <Link to={ROUTES.treatments} className="hover:text-primary">
                {pickText(SHARED_COPY.navTreatments, lang)}
              </Link>
              <ChevronRight size={14} aria-hidden="true" />
              <span className="text-on-surface">{text(LABELS.breadcrumb)}</span>
            </nav>
            <span className="font-label text-label-sm uppercase tracking-wider text-secondary">
              {text(LABELS.eyebrow)}
            </span>
            <h1 className="font-headline text-display-lg-mobile md:text-display-lg text-brand-navy">
              {text(LABELS.heroTitle)}
            </h1>
            <p className="max-w-2xl font-body text-body-md md:text-body-lg text-on-surface-variant">
              {text(LABELS.heroIntro)}
            </p>
            <div className="flex flex-col gap-gutter-sm sm:flex-row">
              <Link
                to={ROUTES.contact}
                className="inline-flex items-center justify-center gap-2 rounded bg-primary px-gutter-lg py-3 font-label text-label-lg text-on-primary shadow-sm transition-colors hover:bg-on-primary-container"
              >
                {text(LABELS.bookConsultation)}{" "}
                <ArrowRight size={18} aria-hidden="true" />
              </Link>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded border border-primary bg-surface px-gutter-lg py-3 font-label text-label-lg text-primary transition-colors hover:bg-surface-container-low"
              >
                <MessageCircle size={18} aria-hidden="true" />{" "}
                {text(LABELS.talkToTeam)}
              </a>
            </div>
          </div>
          <ImageWithFallback
            src={STITCH_IMAGES.laparoscopic}
            alt={text(LABELS.heroImageAlt)}
            priority
            className="aspect-[16/10] w-full rounded-xl border border-outline-variant object-cover shadow-md"
          />
        </div>
      </section>

      <section className="bg-surface px-gutter-md py-section-md md:px-0 md:py-section-lg">
        <div className="mx-auto max-w-4xl md:px-gutter-xl">
          <div className="flex flex-col gap-gutter-md">
            <span className="font-label text-label-sm uppercase tracking-wider text-secondary">
              {text(LABELS.basicsLabel)}
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-brand-navy">
              {text(LABELS.basicsTitle)}
            </h2>
            <p className="font-body text-body-md text-on-surface-variant">
              {text(LABELS.basicsP1)}
            </p>
            <p className="font-body text-body-md text-on-surface-variant">
              {text(LABELS.basicsP2)}
            </p>
            <p className="font-body text-body-md text-on-surface-variant">
              {text(LABELS.basicsP3)}
            </p>
          </div>
        </div>
      </section>

      <section className="bg-surface-container-low border-y border-outline-variant px-gutter-md py-section-md md:px-0 md:py-section-lg">
        <div className="mx-auto max-w-7xl md:px-gutter-xl">
          <div className="mb-gutter-xl max-w-3xl">
            <span className="font-label text-label-sm uppercase tracking-wider text-secondary">
              {text(LABELS.processLabel)}
            </span>
            <h2 className="mt-2 font-headline text-headline-lg-mobile md:text-headline-lg text-brand-navy">
              {text(LABELS.processTitle)}
            </h2>
            <p className="mt-3 font-body text-body-md text-on-surface-variant">
              {text(LABELS.processIntro)}
            </p>
          </div>
          {/*
           * One list for both layouts: a snap scroller below md, the existing
           * grid from md up. No timers and no animation, so the steps only move
           * when the reader swipes. The negative margin bleeds the row to the
           * screen edges while the padding keeps the first card aligned with the
           * heading above it.
           */}
          <ul
            aria-label={text(LABELS.processTitle)}
            className="-mx-gutter-md flex snap-x snap-mandatory gap-gutter-md overflow-x-auto overscroll-x-contain scroll-px-gutter-md px-gutter-md py-1 no-scrollbar md:mx-0 md:grid md:grid-cols-2 md:overflow-visible md:px-0 md:py-0 md:snap-none xl:grid-cols-4"
          >
            {PROCESS_STEPS.map((step, index) => (
              <li
                key={step.number}
                className="w-[82vw] max-w-[20rem] shrink-0 snap-start md:w-auto md:max-w-none md:shrink"
              >
                <article className="relative h-full rounded-xl border border-outline-variant bg-surface p-gutter-md shadow-sm">
                  <div className="mb-gutter-md overflow-hidden rounded-lg bg-surface-container-low">
                    <img
                      src={step.image}
                      alt={`${text(step.title)} ${
                        lang === "kn"
                          ? "— ಲ್ಯಾಪರೊಸ್ಕೋಪಿಕ್ ಶಸ್ತ್ರಚಿಕಿತ್ಸೆಯ ಸಮಯದಲ್ಲಿ"
                          : "during laparoscopic surgery"
                      }`}
                      width={step.width}
                      height={step.height}
                      loading="lazy"
                      decoding="async"
                      className="aspect-[4/3] h-auto w-full object-contain"
                    />
                  </div>
                  <div className="mb-2 flex items-center gap-2">
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary font-label text-label-sm text-on-primary">
                      {step.number}
                    </span>
                    <h3 className="font-headline text-title-lg text-brand-navy">
                      {text(step.title)}
                    </h3>
                  </div>
                  <p className="font-body text-body-sm text-on-surface-variant">
                    {text(step.text)}
                  </p>
                  {index < PROCESS_STEPS.length - 1 && (
                    <ArrowRight
                      className="absolute -right-5 top-1/2 z-10 hidden text-secondary xl:block"
                      size={28}
                      aria-hidden="true"
                    />
                  )}
                </article>
              </li>
            ))}
          </ul>
          <p className="mt-gutter-lg rounded-lg border border-secondary/30 bg-secondary-container px-gutter-md py-gutter-sm font-body text-body-sm text-on-secondary-container">
            {text(LABELS.processIntro)}
          </p>
        </div>
      </section>

      <section className="bg-surface px-gutter-md py-section-md md:px-0 md:py-section-lg">
        <div className="mx-auto max-w-7xl md:px-gutter-xl">
          <span className="font-label text-label-sm uppercase tracking-wider text-secondary">
            {text(LABELS.optionsLabel)}
          </span>
          <h2 className="mt-2 font-headline text-headline-lg-mobile md:text-headline-lg text-brand-navy">
            {text(LABELS.optionsTitle)}
          </h2>
          {/*
           * Below md the table loses its column headings, so each approach gets
           * its own card with every value carrying its feature label. Same rows,
           * same order, same wording as the table; only the arrangement differs.
           */}
          <div className="mt-gutter-lg flex flex-col gap-gutter-md md:hidden">
            {COMPARISON_OPTIONS.map((option) => (
              <article
                key={option.key}
                className="overflow-hidden rounded-xl border border-outline-variant bg-surface shadow-sm"
              >
                <h3 className="border-b border-outline-variant bg-surface-container-low px-gutter-md py-gutter-sm font-headline text-title-md text-brand-navy">
                  {text(option.title)}
                </h3>
                <dl className="divide-y divide-outline-variant">
                  {COMPARISON_ROWS.map((row) => (
                    <div key={row[0].en} className="px-gutter-md py-gutter-sm">
                      <dt className="font-label text-label-sm uppercase tracking-wider text-secondary">
                        {text(row[0])}
                      </dt>
                      <dd className="mt-1 font-body text-body-sm text-on-surface-variant">
                        {text(row[option.column])}
                      </dd>
                    </div>
                  ))}
                </dl>
              </article>
            ))}
          </div>

          <div className="mt-gutter-lg hidden overflow-hidden rounded-xl border border-outline-variant shadow-sm md:block">
            <div className="grid grid-cols-[1.1fr_1fr_1fr] bg-surface-container-low font-label text-label-md text-brand-navy">
              <div className="p-gutter-md">
                {text(LABELS.comparisonConsideration)}
              </div>
              <div className="border-l border-outline-variant p-gutter-md">
                {text(LABELS.comparisonLaparoscopic)}
              </div>
              <div className="border-l border-outline-variant p-gutter-md">
                {text(LABELS.comparisonOpen)}
              </div>
            </div>
            {COMPARISON_ROWS.map(([label, laparoscopic, open]) => (
              <div
                key={label.en}
                className="grid grid-cols-[1.1fr_1fr_1fr] border-t border-outline-variant"
              >
                <div className="bg-surface-container-low p-gutter-md font-title text-title-md text-brand-navy">
                  {text(label)}
                </div>
                <div className="border-l border-outline-variant p-gutter-md font-body text-body-sm text-on-surface-variant">
                  {text(laparoscopic)}
                </div>
                <div className="border-l border-outline-variant p-gutter-md font-body text-body-sm text-on-surface-variant">
                  {text(open)}
                </div>
              </div>
            ))}
          </div>
          <p className="mt-gutter-md font-body text-body-sm text-on-surface-variant">
            {text(LABELS.comparisonNote)}
          </p>
        </div>
      </section>

      <section className="bg-surface-container-low border-y border-outline-variant px-gutter-md py-section-md md:px-0 md:py-section-lg">
        <div className="mx-auto max-w-7xl md:px-gutter-xl">
          <div className="max-w-3xl">
            <span className="font-label text-label-sm uppercase tracking-wider text-secondary">
              {text(LABELS.benefitsLabel)}
            </span>
            <h2 className="mt-2 font-headline text-headline-lg-mobile md:text-headline-lg text-brand-navy">
              {text(LABELS.benefitsTitle)}
            </h2>
          </div>
          <div className="mt-gutter-lg grid gap-gutter-md sm:grid-cols-2 lg:grid-cols-5">
            {BENEFITS.map(([Icon, title, description]) => (
              <article
                key={title.en}
                className="rounded-xl border border-outline-variant bg-surface p-gutter-md shadow-sm"
              >
                <Icon
                  className="mb-gutter-md text-secondary"
                  size={28}
                  strokeWidth={1.8}
                  aria-hidden="true"
                />
                <h3 className="font-headline text-title-md text-brand-navy">
                  {text(title)}
                </h3>
                <p className="mt-2 font-body text-body-sm text-on-surface-variant">
                  {text(description)}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-surface px-gutter-md py-section-md md:px-0 md:py-section-lg">
        <div className="mx-auto max-w-7xl md:px-gutter-xl grid gap-gutter-xl lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <span className="font-label text-label-sm uppercase tracking-wider text-secondary">
              {text(LABELS.risksLabel)}
            </span>
            <h2 className="mt-2 font-headline text-headline-lg-mobile md:text-headline-lg text-brand-navy">
              {text(LABELS.risksTitle)}
            </h2>
            <p className="mt-3 font-body text-body-md text-on-surface-variant">
              {text(LABELS.risksIntro)}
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
                  {text(LABELS.risksCardTitle)}
                </h3>
                <ul className="mt-gutter-md grid gap-2 sm:grid-cols-2">
                  {RISKS.map((risk) => (
                    <li
                      key={risk.en}
                      className="flex items-start gap-2 font-body text-body-sm text-on-secondary-container"
                    >
                      <CheckCircle2
                        size={17}
                        className="mt-0.5 shrink-0"
                        aria-hidden="true"
                      />
                      {text(risk)}
                    </li>
                  ))}
                </ul>
                <p className="mt-gutter-md font-body text-body-sm text-on-secondary-container">
                  {text(LABELS.risksNote)}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-surface-container-low border-y border-outline-variant px-gutter-md py-section-md md:px-0 md:py-section-lg">
        <div className="mx-auto max-w-7xl md:px-gutter-xl">
          <div className="max-w-3xl">
            <span className="font-label text-label-sm uppercase tracking-wider text-secondary">
              {text(LABELS.mythsLabel)}
            </span>
            <h2 className="mt-2 font-headline text-headline-lg-mobile md:text-headline-lg text-brand-navy">
              {text(LABELS.mythsTitle)}
            </h2>
            <p className="mt-3 font-body text-body-md text-on-surface-variant">
              {text(LABELS.mythsIntro)}
            </p>
          </div>
          <div className="mt-gutter-lg grid items-start gap-gutter-md md:grid-cols-2">
            {MYTHS.map(([myth, fact], index) => {
              const isOpen = Boolean(openMyths[index]);
              const panelId = `myth-fact-${index}`;
              return (
                <article
                  key={myth.en}
                  className="rounded-xl border border-outline-variant bg-surface p-gutter-md shadow-sm"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() =>
                      setOpenMyths((current) => ({
                        ...current,
                        [index]: !current[index],
                      }))
                    }
                    className="flex w-full cursor-pointer items-start gap-gutter-sm text-left font-title text-title-md text-brand-navy"
                  >
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary text-label-sm text-on-primary">
                      {index + 1}
                    </span>
                    <span className="flex-1">
                      {text(LABELS.mythPrefix)} {text(myth)}
                    </span>
                    <ChevronRight
                      className={`mt-1 shrink-0 transition-transform ${
                        isOpen ? "rotate-90" : ""
                      }`}
                      size={18}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <div
                      id={panelId}
                      role="region"
                      className="mt-gutter-md border-t border-outline-variant pt-gutter-md"
                    >
                      <p className="font-body text-body-sm text-on-surface-variant">
                        <strong className="text-secondary">
                          {text(LABELS.factPrefix)}
                        </strong>{" "}
                        {text(fact)}
                      </p>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-surface px-gutter-md py-section-md md:px-0 md:py-section-lg">
        <div className="mx-auto max-w-7xl md:px-gutter-xl">
          <div className="max-w-3xl">
            <span className="font-label text-label-sm uppercase tracking-wider text-secondary">
              {text(LABELS.proceduresLabel)}
            </span>
            <h2 className="mt-2 font-headline text-headline-lg-mobile md:text-headline-lg text-brand-navy">
              {text(LABELS.proceduresTitle)}
            </h2>
            <p className="mt-3 font-body text-body-md text-on-surface-variant">
              {text(LABELS.proceduresNote)}
            </p>
          </div>
          <div className="mt-gutter-lg grid gap-gutter-md lg:grid-cols-2">
            {PROCEDURES.map(({ title, icon: Icon, examples, link, linkText }) => (
              <article
                key={title.en}
                className="rounded-xl border border-outline-variant bg-surface-container-low p-gutter-lg"
              >
                <Icon className="text-secondary" size={30} aria-hidden="true" />
                <h3 className="mt-gutter-md font-headline text-headline-sm text-brand-navy">
                  {text(title)}
                </h3>
                <ul className="mt-gutter-md grid gap-2">
                  {examples.map((example) => (
                    <li
                      key={example.en}
                      className="flex items-start gap-2 font-body text-body-md text-on-surface-variant"
                    >
                      <Check
                        className="mt-1 shrink-0 text-secondary"
                        size={17}
                        aria-hidden="true"
                      />
                      {text(example)}
                    </li>
                  ))}
                </ul>
                <Link
                  to={link}
                  className="mt-gutter-lg inline-flex items-center gap-1 font-label text-label-md text-primary hover:underline"
                >
                  {text(linkText)}
                  <ArrowRight size={16} aria-hidden="true" />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-surface-container-low border-y border-outline-variant px-gutter-md py-section-md md:px-0 md:py-section-lg">
        <div className="mx-auto max-w-7xl md:px-gutter-xl">
          <div className="max-w-3xl">
            <span className="font-label text-label-sm uppercase tracking-wider text-secondary">
              {text(LABELS.recoveryLabel)}
            </span>
            <h2 className="mt-2 font-headline text-headline-lg-mobile md:text-headline-lg text-brand-navy">
              {text(LABELS.recoveryTitle)}
            </h2>
            <p className="mt-3 font-body text-body-md text-on-surface-variant">
              {text(LABELS.recoveryIntro)}
            </p>
          </div>
          <div className="mt-gutter-lg grid gap-gutter-md sm:grid-cols-2 lg:grid-cols-5">
            {RECOVERY_STEPS.map(([title, description], index) => (
              <article
                key={title.en}
                className="rounded-xl border border-outline-variant bg-surface p-gutter-md"
              >
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-secondary-container font-label text-label-md text-on-secondary-container">
                  {index + 1}
                </div>
                <h3 className="mt-gutter-md font-headline text-title-md text-brand-navy">
                  {text(title)}
                </h3>
                <p className="mt-2 font-body text-body-sm text-on-surface-variant">
                  {text(description)}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-surface px-gutter-md py-section-md md:px-0 md:py-section-lg">
        <div className="mx-auto max-w-4xl md:px-gutter-xl">
          <div className="mb-gutter-lg">
            <span className="font-label text-label-sm uppercase tracking-wider text-secondary">
              {text(LABELS.faqLabel)}
            </span>
            <h2 className="mt-2 font-headline text-headline-lg-mobile md:text-headline-lg text-brand-navy">
              {text(LABELS.faqTitle)}
            </h2>
          </div>
          <AccordionGroup items={faqItems} defaultOpenId="lap-safe" />
        </div>
      </section>

      <section className="bg-primary px-gutter-md py-section-lg md:px-0 md:py-section-xl">
        <div className="mx-auto max-w-5xl md:px-gutter-xl text-center">
          <Stethoscope
            className="mx-auto text-secondary-container"
            size={38}
            aria-hidden="true"
          />
          <h2 className="mt-gutter-md font-headline text-headline-lg-mobile md:text-headline-lg text-on-primary">
            {text(LABELS.ctaTitle)}
          </h2>
          <p className="mx-auto mt-gutter-md max-w-2xl font-body text-body-md text-primary-container">
            {text(LABELS.ctaBody)}
          </p>
          <div className="mt-gutter-lg flex flex-col justify-center gap-gutter-sm sm:flex-row">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded bg-secondary px-gutter-lg py-3 font-label text-label-lg text-on-secondary hover:bg-on-secondary-container"
            >
              <MessageCircle size={18} aria-hidden="true" />{" "}
              {text(LABELS.whatsappAppointment)}
            </a>
            <a
              href={HOSPITAL_CONFIG.landlineTelHref}
              className="inline-flex items-center justify-center gap-2 rounded border border-primary-container px-gutter-lg py-3 font-label text-label-lg text-on-primary hover:bg-on-primary-container"
            >
              <Phone size={18} aria-hidden="true" /> {text(LABELS.call)}{" "}
              {HOSPITAL_CONFIG.landlineDisplay}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
