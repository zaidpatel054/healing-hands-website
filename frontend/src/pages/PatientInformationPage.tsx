import { Link } from "react-router-dom";
import { SeoHead } from "../components/ui/SeoHead";
import { ROUTES } from "../config/hospital";
import { useLanguage } from "../context/useLanguage";

const VISIT_STEPS = [
  {
    num: "1",
    title: {
      en: "1. Send an Enquiry First",
      kn: "1. ಮೊದಲು ವಿಚಾರಣೆ ಕಳುಹಿಸಿ",
    },
    desc: {
      en: "Message us on WhatsApp or call before travelling to share your concern or preferred speciality.",
      kn: "ಪ್ರಯಾಣಿಸುವ ಮೊದಲು ನಿಮ್ಮ ಆರೋಗ್ಯ ಸಮಸ್ಯೆ ಅಥವಾ ಆದ್ಯತೆಯ ವಿಭಾಗವನ್ನು ಹಂಚಿಕೊಳ್ಳಲು ವಾಟ್ಸಾಪ್ ಅಥವಾ ಕರೆ ಮಾಡಿ.",
    },
  },
  {
    num: "2",
    title: {
      en: "2. Confirm Doctor Availability",
      kn: "2. ವೈದ್ಯರ ಲಭ್ಯತೆಯನ್ನು ಖಚಿತಪಡಿಸಿ",
    },
    desc: {
      en: "We confirm Dr. Patel's surgical OPD timings or the visiting specialist's consultation schedule.",
      kn: "ಡಾ. ಪಟೇಲ್ ಅವರ ಶಸ್ತ್ರಚಿಕಿತ್ಸಾ ಒಪಿಡಿ ಸಮಯ ಅಥವಾ ಭೇಟಿ ನೀಡುವ ತಜ್ಞರ ಸಮಾಲೋಚನೆ ವೇಳಾಪಟ್ಟಿಯನ್ನು ನಾವು ಖಚಿತಪಡಿಸುತ್ತೇವೆ.",
    },
  },
  {
    num: "3",
    title: {
      en: "3. Carry Previous Reports",
      kn: "3. ಹಿಂದಿನ ವರದಿಗಳನ್ನು ತನ್ನಿ",
    },
    desc: {
      en: "Bring ultrasound, CT, blood test results, prescriptions, and photo ID.",
      kn: "ಅಲ್ಟ್ರಾಸೌಂಡ್, ಸಿಟಿ ಸ್ಕ್ಯಾನ್, ರಕ್ತ ಪರೀಕ್ಷೆ ವರದಿಗಳು, ಔಷಧಿ ಚೀಟಿ ಮತ್ತು ಗುರುತಿನ ಚೀಟಿಯನ್ನು ತನ್ನಿ.",
    },
  },
  {
    num: "4",
    title: {
      en: "4. Follow-Up Guidance",
      kn: "4. ಅನುಸರಣಾ ಮಾರ್ಗದರ್ಶನ",
    },
    desc: {
      en: "Clear post-consultation and follow-up instructions are shared before you return home.",
      kn: "ನೀವು ಮನೆಗೆ ಮರಳುವ ಮೊದಲು ಸಮಾಲೋಚನೆ ಮತ್ತು ಚೇತರಿಕೆಯ ಸ್ಪಷ್ಟ ಸೂಚನೆಗಳನ್ನು ಹಂಚಿಕೊಳ್ಳಲಾಗುತ್ತದೆ.",
    },
  },
];

export function PatientInformationPage() {
  const { lang } = useLanguage();

  return (
    <>
      <SeoHead
        title="Patient Information & Visit Planning — Healing Hands Hospital"
        description="Consultation preparation, surgical education, and pre-travel coordination for patients visiting Healing Hands Multispeciality Hospital in Vijayapura."
      />

      <section className="bg-surface-container-low px-gutter-md py-gutter-xl md:px-0 md:py-section-sm border-b border-outline-variant">
        <div className="mx-auto max-w-4xl md:px-gutter-xl flex flex-col gap-gutter-sm">
          <span className="font-label text-label-sm uppercase tracking-wider text-secondary">
            {lang === "kn" ? "ರೋಗಿಗಳ ಮಾಹಿತಿ ಕೇಂದ್ರ" : "PATIENT INFORMATION HUB"}
          </span>
          <h1 className="font-headline text-display-lg-mobile md:text-headline-lg text-brand-navy">
            {lang === "kn"
              ? "ರೋಗಿಗಳ ಮಾಹಿತಿ ಮತ್ತು ಭೇಟಿ ಯೋಜನೆ"
              : "Patient Information & Visit Planning"}
          </h1>
          <p className="font-body text-body-md md:text-body-lg text-on-surface-variant">
            {lang === "kn"
              ? "ವಿಜಯಪುರಕ್ಕೆ ಭೇಟಿ ನೀಡುವ ರೋಗಿಗಳಿಗೆ ಸಮಾಲೋಚನೆ ಸಿದ್ಧತೆ, ಆರೋಗ್ಯ ಶಿಕ್ಷಣ ಮತ್ತು ಪ್ರಯಾಣ ಮಾರ್ಗದರ್ಶನ."
              : "Consultation preparation, surgical education, FAQs, and pre-travel coordination for patients visiting Vijayapura."}
          </p>
        </div>
      </section>

      <section className="bg-surface px-gutter-md py-gutter-xl md:px-0 md:py-section-lg">
        <div className="mx-auto max-w-4xl md:px-gutter-xl flex flex-col gap-gutter-md">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
            {VISIT_STEPS.map((step) => (
              <div
                key={step.num}
                className="rounded-lg border border-outline-variant bg-surface-container-low p-gutter-md md:p-gutter-lg flex flex-col gap-1"
              >
                <span className="font-headline text-title-md text-brand-navy">
                  {lang === "kn" ? step.title.kn : step.title.en}
                </span>
                <p className="font-body text-body-sm md:text-body-md text-on-surface-variant">
                  {lang === "kn" ? step.desc.kn : step.desc.en}
                </p>
              </div>
            ))}
          </div>

          <div className="rounded-lg border border-outline-variant bg-surface p-gutter-md md:p-gutter-lg flex flex-col gap-2 mt-2">
            <span className="font-label text-label-sm uppercase tracking-wider text-secondary">
              {lang === "kn" ? "ಆರೋಗ್ಯ ಶಿಕ್ಷಣ" : "HEALTH EDUCATION"}
            </span>
            <Link
              to={ROUTES.laparoscopic}
              className="font-label text-label-md md:text-label-lg text-primary hover:underline w-fit"
            >
              {lang === "kn"
                ? "ಲ್ಯಾಪರೊಸ್ಕೋಪಿಕ್ ಶಸ್ತ್ರಚಿಕಿತ್ಸೆ ಮಾರ್ಗದರ್ಶಿ →"
                : "Laparoscopic Surgery Guide →"}
            </Link>
            <Link
              to={ROUTES.laserProctology}
              className="font-label text-label-md md:text-label-lg text-primary hover:underline w-fit"
            >
              {lang === "kn"
                ? "ಲೇಸರ್ ಶಸ್ತ್ರಚಿಕಿತ್ಸೆ ಮತ್ತು ಪ್ರಾಕ್ಟಾಲಜಿ ಮಾರ್ಗದರ್ಶಿ →"
                : "Laser Surgery & Proctology Guide →"}
            </Link>
          </div>

          <Link
            to={ROUTES.contact}
            data-component-id="button-primary"
            data-component-type="button"
            data-component-variant="primary"
            className="inline-flex w-full md:w-fit items-center justify-center rounded bg-primary px-gutter-lg py-3 font-label text-label-lg text-on-primary shadow-sm mt-2 hover:bg-on-primary-container transition-colors duration-state-change"
          >
            {lang === "kn"
              ? "ಅಪಾಯಿಂಟ್‌ಮೆಂಟ್ ವಿಚಾರಿಸಿ"
              : "Send Appointment Enquiry"}
          </Link>
        </div>
      </section>
    </>
  );
}
