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
import { SHARED_COPY, pickText } from "../data/i18n";

const PROCESS_STEPS = [
  {
    number: "01",
    title: "Anaesthesia",
    image: anaesthesiaImage,
    width: 368,
    height: 276,
    text: "The patient is usually given general anaesthesia, meaning they are asleep and monitored throughout the procedure. The anaesthesia plan depends on the operation and the patient's health.",
  },
  {
    number: "02",
    title: "Small Incisions and Ports",
    image: portsImage,
    width: 360,
    height: 276,
    text: "The surgeon makes a few small incisions in the abdomen. Small access tubes, called ports or trocars, are placed through these openings so that the camera and instruments can be introduced.",
  },
  {
    number: "03",
    title: "Camera and Specialised Instruments",
    image: instrumentsImage,
    width: 398,
    height: 276,
    text: "A laparoscope, which is a thin camera, provides a magnified view of the operating area on a monitor. The surgeon uses specialised instruments through the ports while viewing the internal structures.",
  },
  {
    number: "04",
    title: "Completion and Closure",
    image: closureImage,
    width: 366,
    height: 276,
    text: "After the operation, the instruments and ports are removed. The gas used to create working space is released, and the small incisions are closed with appropriate stitches, dressings or other closure methods.",
  },
];

const COMPARISON_ROWS = [
  ["Incision size", "Usually a few small incisions", "One larger incision, depending on the operation"],
  ["Postoperative pain", "Often less, but discomfort can still occur", "Pain varies with the operation and incision"],
  ["Scarring", "Small scars that can fade over time", "A larger scar may result"],
  ["Hospital stay", "May be shorter for some procedures", "May be longer for some procedures"],
  ["Recovery", "May allow an earlier return for some patients", "Recovery depends on the operation and individual health"],
];

const BENEFITS = [
  [Scissors, "Smaller incisions", "Keyhole access can mean smaller skin openings for suitable operations."],
  [HeartPulse, "Usually less postoperative pain", "Many patients experience less pain, although discomfort is still possible."],
  [ShieldCheck, "Smaller scars", "Small incisions may leave smaller scars than an open approach."],
  [Clock3, "Potentially shorter hospital stay", "Some suitable procedures may allow an earlier discharge."],
  [Activity, "Potentially quicker recovery", "Return to normal activities depends on the procedure and your recovery."],
] as const;

const RISKS = [
  "Bleeding",
  "Infection",
  "Injury to surrounding organs",
  "Anaesthesia-related risks",
  "Blood clots",
  "Possible conversion to open surgery",
];

const MYTHS = [
  ["Laparoscopic surgery leaves no scars.", "Small incisions are made, and they can leave small scars."],
  ["It is completely painless.", "Some pain or discomfort can occur after surgery."],
  ["Recovery is always immediate.", "Recovery varies depending on the operation and the individual."],
  ["Everyone is eligible.", "Suitability depends on the patient's health and surgical condition."],
  ["Open surgery means failure.", "Conversion to open surgery may be the safest decision in certain circumstances."],
  ["Laparoscopic surgery is always better.", "The appropriate surgical approach depends on the individual patient and procedure."],
];

const PROCEDURES = [
  {
    title: "General Surgery",
    icon: Scissors,
    examples: [
      "Laparoscopic gallbladder removal (cholecystectomy)",
      "Laparoscopic hernia repair",
      "Laparoscopic appendectomy",
    ],
    link: ROUTES.specialityDetail.replace(":slug", "general-surgery"),
    linkText: "Explore General Surgery",
  },
  {
    title: "Gynaecological Surgery",
    icon: HeartPulse,
    examples: [
      "Laparoscopic hysterectomy",
      "Laparoscopic ovarian cyst surgery",
      "Selected endometriosis procedures",
      "Laparoscopic tubectomy",
    ],
    link: ROUTES.specialityDetail.replace(":slug", "gynaecology"),
    linkText: "Explore Gynaecology",
  },
];

const RECOVERY_STEPS = [
  ["Early movement", "Mobilise early only as advised by the surgical team."],
  ["Wound care", "Keep wounds clean and follow the wound-care instructions provided."],
  ["Gradual activity", "Return to normal activities gradually and follow individual restrictions."],
  ["Follow-up", "Attend follow-up appointments and report concerns promptly."],
  ["Treatment plan", "Follow medication, diet and activity instructions from your care team."],
];

const FAQS = [
  {
    id: "lap-safe",
    question: "Is laparoscopic surgery safe?",
    answer: "Laparoscopic surgery is used for many operations, but every procedure has risks. Your surgeon will assess your health and explain the expected benefits, risks and alternatives.",
  },
  {
    id: "lap-anaesthesia",
    question: "Does it require general anaesthesia?",
    answer: "Many laparoscopic operations are performed under general anaesthesia. The anaesthesia plan depends on the operation and your overall health.",
  },
  {
    id: "lap-incisions",
    question: "How many incisions are made?",
    answer: "The number and position of incisions vary by procedure. Your surgeon will explain the expected port placements for your operation.",
  },
  {
    id: "lap-scars",
    question: "Will I have scars?",
    answer: "Yes. Laparoscopic surgery uses small incisions, and these can leave small scars that may fade over time.",
  },
  {
    id: "lap-recovery",
    question: "How long does recovery take?",
    answer: "Recovery depends on the operation, your health and your surgeon's instructions. There is no single recovery time that applies to every patient.",
  },
  {
    id: "lap-eligible",
    question: "Can every patient undergo laparoscopic surgery?",
    answer: "No. Suitability depends on the condition being treated, previous operations, medical history and the surgeon's assessment.",
  },
  {
    id: "lap-conversion",
    question: "Can laparoscopic surgery be converted to open surgery?",
    answer: "Yes. Conversion may be recommended if it is safer or necessary to complete the operation. Your surgeon will discuss this possibility before surgery.",
  },
];

export function LaparoscopicSurgeryPage() {
  const { lang } = useLanguage();
  const [openMyths, setOpenMyths] = useState<Record<number, boolean>>({});
  const whatsappUrl = buildWhatsAppUrl(
    "Hello Healing Hands Hospital, I would like to discuss whether laparoscopic surgery may be appropriate for me."
  );

  return (
    <>
      <SeoHead
        title="Laparoscopic Surgery in Vijayapura | Healing Hands Hospital"
        description="Understand laparoscopic or keyhole surgery, its steps, benefits, risks, recovery and common procedures. Consult Healing Hands Hospital in Vijayapura for an individual assessment."
      />

      <section className="bg-surface-container-low border-b border-outline-variant px-gutter-md py-gutter-xl md:px-0 md:py-section-lg">
        <div className="mx-auto max-w-7xl md:px-gutter-xl grid items-center gap-gutter-xl lg:grid-cols-2">
          <div className="flex flex-col gap-gutter-md">
            <nav aria-label="Breadcrumb" className="hidden md:flex items-center gap-1.5 font-label text-label-sm text-on-surface-variant">
              <Link to={ROUTES.home} className="hover:text-primary">{pickText(SHARED_COPY.navHome, lang)}</Link>
              <ChevronRight size={14} aria-hidden="true" />
              <Link to={ROUTES.treatments} className="hover:text-primary">{pickText(SHARED_COPY.navTreatments, lang)}</Link>
              <ChevronRight size={14} aria-hidden="true" />
              <span className="text-on-surface">Laparoscopic Surgery</span>
            </nav>
            <span className="font-label text-label-sm uppercase tracking-wider text-secondary">Patient Education | Advanced Surgical Care</span>
            <h1 className="font-headline text-display-lg-mobile md:text-display-lg text-brand-navy">Understanding Laparoscopic Surgery</h1>
            <p className="max-w-2xl font-body text-body-md md:text-body-lg text-on-surface-variant">
              Laparoscopic surgery, also called keyhole or minimally invasive surgery, uses small incisions and a camera to help the surgeon perform selected operations. The right approach depends on your condition and individual assessment.
            </p>
            <div className="flex flex-col gap-gutter-sm sm:flex-row">
              <Link to={ROUTES.contact} className="inline-flex items-center justify-center gap-2 rounded bg-primary px-gutter-lg py-3 font-label text-label-lg text-on-primary shadow-sm transition-colors hover:bg-on-primary-container">
                Book a Consultation <ArrowRight size={18} aria-hidden="true" />
              </Link>
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 rounded border border-primary bg-surface px-gutter-lg py-3 font-label text-label-lg text-primary transition-colors hover:bg-surface-container-low">
                <MessageCircle size={18} aria-hidden="true" /> Talk to Our Team
              </a>
            </div>
          </div>
          <ImageWithFallback
            src={STITCH_IMAGES.laparoscopic}
            alt="Laparoscopic surgical team using a camera and specialised instruments"
            priority
            className="aspect-[16/10] w-full rounded-xl border border-outline-variant object-cover shadow-md"
          />
        </div>
      </section>

      <section className="bg-surface px-gutter-md py-section-md md:px-0 md:py-section-lg">
        <div className="mx-auto max-w-4xl md:px-gutter-xl">
          <div className="flex flex-col gap-gutter-md">
            <span className="font-label text-label-sm uppercase tracking-wider text-secondary">01 | The basics</span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-brand-navy">What is laparoscopic surgery?</h2>
            <p className="font-body text-body-md text-on-surface-variant">Minimally invasive or keyhole surgery is an approach in which the surgeon works through small openings rather than one larger open incision.</p>
            <p className="font-body text-body-md text-on-surface-variant">A laparoscope is a thin camera that sends a magnified view of the inside of the abdomen to a monitor. Specialised instruments pass through small access tubes so the surgeon can carry out the operation while viewing the internal structures.</p>
            <p className="font-body text-body-md text-on-surface-variant">Compared with traditional open surgery, the access incisions are usually smaller. However, the best approach depends on the procedure, the patient's health and the surgeon's assessment.</p>
          </div>
        </div>
      </section>

      <section className="bg-surface-container-low border-y border-outline-variant px-gutter-md py-section-md md:px-0 md:py-section-lg">
        <div className="mx-auto max-w-7xl md:px-gutter-xl">
          <div className="mb-gutter-xl max-w-3xl">
            <span className="font-label text-label-sm uppercase tracking-wider text-secondary">02 | The process</span>
            <h2 className="mt-2 font-headline text-headline-lg-mobile md:text-headline-lg text-brand-navy">How is laparoscopic surgery performed?</h2>
            <p className="mt-3 font-body text-body-md text-on-surface-variant">These are the general stages of laparoscopic surgery. The exact technique and steps may vary depending on the procedure and the patient's condition.</p>
          </div>
          <div className="grid gap-gutter-md md:grid-cols-2 xl:grid-cols-4">
            {PROCESS_STEPS.map((step, index) => (
              <article key={step.number} className="relative rounded-xl border border-outline-variant bg-surface p-gutter-md shadow-sm">
                <div className="mb-gutter-md overflow-hidden rounded-lg bg-surface-container-low">
                  <img src={step.image} alt={`${step.title} during laparoscopic surgery`} width={step.width} height={step.height} loading="lazy" decoding="async" className="aspect-[4/3] h-auto w-full object-contain" />
                </div>
                <div className="mb-2 flex items-center gap-2">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary font-label text-label-sm text-on-primary">{step.number}</span>
                  <h3 className="font-headline text-title-lg text-brand-navy">{step.title}</h3>
                </div>
                <p className="font-body text-body-sm text-on-surface-variant">{step.text}</p>
                {index < PROCESS_STEPS.length - 1 && <ArrowRight className="absolute -right-5 top-1/2 z-10 hidden text-secondary xl:block" size={28} aria-hidden="true" />}
              </article>
            ))}
          </div>
          <p className="mt-gutter-lg rounded-lg border border-secondary/30 bg-secondary-container px-gutter-md py-gutter-sm font-body text-body-sm text-on-secondary-container">These are the general stages of laparoscopic surgery. The exact technique and steps may vary depending on the procedure and the patient's condition.</p>
        </div>
      </section>

      <section className="bg-surface px-gutter-md py-section-md md:px-0 md:py-section-lg">
        <div className="mx-auto max-w-7xl md:px-gutter-xl">
          <span className="font-label text-label-sm uppercase tracking-wider text-secondary">03 | Understanding the options</span>
          <h2 className="mt-2 font-headline text-headline-lg-mobile md:text-headline-lg text-brand-navy">Laparoscopic vs traditional open surgery</h2>
          <div className="mt-gutter-lg overflow-hidden rounded-xl border border-outline-variant shadow-sm">
            <div className="hidden md:grid grid-cols-[1.1fr_1fr_1fr] bg-surface-container-low font-label text-label-md text-brand-navy">
              <div className="p-gutter-md">Consideration</div><div className="border-l border-outline-variant p-gutter-md">Laparoscopic approach</div><div className="border-l border-outline-variant p-gutter-md">Traditional open approach</div>
            </div>
            {COMPARISON_ROWS.map(([label, laparoscopic, open]) => (
              <div key={label} className="grid grid-cols-1 border-t border-outline-variant md:grid-cols-[1.1fr_1fr_1fr]">
                <div className="bg-surface-container-low p-gutter-md font-title text-title-md text-brand-navy">{label}</div>
                <div className="border-t border-outline-variant p-gutter-md font-body text-body-sm text-on-surface-variant md:border-l">{laparoscopic}</div>
                <div className="border-t border-outline-variant p-gutter-md font-body text-body-sm text-on-surface-variant md:border-l">{open}</div>
              </div>
            ))}
          </div>
          <p className="mt-gutter-md font-body text-body-sm text-on-surface-variant">Outcomes vary depending on the type of operation, the patient's health and individual circumstances. Your surgeon will explain which approach is appropriate.</p>
        </div>
      </section>

      <section className="bg-surface-container-low border-y border-outline-variant px-gutter-md py-section-md md:px-0 md:py-section-lg">
        <div className="mx-auto max-w-7xl md:px-gutter-xl">
          <div className="max-w-3xl"><span className="font-label text-label-sm uppercase tracking-wider text-secondary">04 | Potential advantages</span><h2 className="mt-2 font-headline text-headline-lg-mobile md:text-headline-lg text-brand-navy">Benefits of laparoscopic surgery</h2></div>
          <div className="mt-gutter-lg grid gap-gutter-md sm:grid-cols-2 lg:grid-cols-5">
            {BENEFITS.map(([Icon, title, text]) => <article key={title} className="rounded-xl border border-outline-variant bg-surface p-gutter-md shadow-sm"><Icon className="mb-gutter-md text-secondary" size={28} strokeWidth={1.8} aria-hidden="true" /><h3 className="font-headline text-title-md text-brand-navy">{title}</h3><p className="mt-2 font-body text-body-sm text-on-surface-variant">{text}</p></article>)}
          </div>
        </div>
      </section>

      <section className="bg-surface px-gutter-md py-section-md md:px-0 md:py-section-lg">
        <div className="mx-auto max-w-7xl md:px-gutter-xl grid gap-gutter-xl lg:grid-cols-[0.8fr_1.2fr]">
          <div><span className="font-label text-label-sm uppercase tracking-wider text-secondary">05 | Important considerations</span><h2 className="mt-2 font-headline text-headline-lg-mobile md:text-headline-lg text-brand-navy">Risks and limitations</h2><p className="mt-3 font-body text-body-md text-on-surface-variant">Laparoscopic surgery is not suitable for everyone. The decision depends on your condition, medical history, previous operations, overall health and the procedure being considered.</p></div>
          <div className="rounded-xl border border-secondary/30 bg-secondary-container p-gutter-md md:p-gutter-lg"><div className="flex items-start gap-gutter-sm"><AlertTriangle className="mt-0.5 shrink-0 text-secondary" size={24} aria-hidden="true" /><div><h3 className="font-headline text-title-lg text-on-secondary-container">Potential risks discussed before surgery</h3><ul className="mt-gutter-md grid gap-2 sm:grid-cols-2">{RISKS.map((risk) => <li key={risk} className="flex items-start gap-2 font-body text-body-sm text-on-secondary-container"><CheckCircle2 size={17} className="mt-0.5 shrink-0" aria-hidden="true" />{risk}</li>)}</ul><p className="mt-gutter-md font-body text-body-sm text-on-secondary-container">Your surgical and anaesthesia teams will discuss the risks, alternatives and what would happen if the planned approach needs to change.</p></div></div></div>
        </div>
      </section>

      <section className="bg-surface-container-low border-y border-outline-variant px-gutter-md py-section-md md:px-0 md:py-section-lg">
        <div className="mx-auto max-w-7xl md:px-gutter-xl"><div className="max-w-3xl"><span className="font-label text-label-sm uppercase tracking-wider text-secondary">06 | Clear answers</span><h2 className="mt-2 font-headline text-headline-lg-mobile md:text-headline-lg text-brand-navy">Myths vs facts</h2><p className="mt-3 font-body text-body-md text-on-surface-variant">Open each card for a straightforward explanation. Individual advice always comes from your treating team.</p></div><div className="mt-gutter-lg grid items-start gap-gutter-md md:grid-cols-2">{MYTHS.map(([myth, fact], index) => { const isOpen = Boolean(openMyths[index]); const panelId = `myth-fact-${index}`; return <article key={myth} className="rounded-xl border border-outline-variant bg-surface p-gutter-md shadow-sm"><button type="button" aria-expanded={isOpen} aria-controls={panelId} onClick={() => setOpenMyths((current) => ({ ...current, [index]: !current[index] }))} className="flex w-full cursor-pointer items-start gap-gutter-sm text-left font-title text-title-md text-brand-navy"><span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary text-label-sm text-on-primary">{index + 1}</span><span className="flex-1">Myth: {myth}</span><ChevronRight className={`mt-1 shrink-0 transition-transform ${isOpen ? "rotate-90" : ""}`} size={18} aria-hidden="true" /></button>{isOpen && <div id={panelId} role="region" className="mt-gutter-md border-t border-outline-variant pt-gutter-md"><p className="font-body text-body-sm text-on-surface-variant"><strong className="text-secondary">Fact:</strong> {fact}</p></div>}</article>; })}</div></div>
      </section>

      <section className="bg-surface px-gutter-md py-section-md md:px-0 md:py-section-lg">
        <div className="mx-auto max-w-7xl md:px-gutter-xl"><div className="max-w-3xl"><span className="font-label text-label-sm uppercase tracking-wider text-secondary">07 | Examples to discuss</span><h2 className="mt-2 font-headline text-headline-lg-mobile md:text-headline-lg text-brand-navy">Procedures that may use a laparoscopic approach</h2><p className="mt-3 font-body text-body-md text-on-surface-variant">The examples below are general laparoscopic procedures. They are not a confirmation that every procedure is currently offered at Healing Hands. Please confirm availability and suitability with the hospital.</p></div><div className="mt-gutter-lg grid gap-gutter-md lg:grid-cols-2">{PROCEDURES.map(({ title, icon: Icon, examples, link, linkText }) => <article key={title} className="rounded-xl border border-outline-variant bg-surface-container-low p-gutter-lg"><Icon className="text-secondary" size={30} aria-hidden="true" /><h3 className="mt-gutter-md font-headline text-headline-sm text-brand-navy">{title}</h3><ul className="mt-gutter-md grid gap-2">{examples.map((example) => <li key={example} className="flex items-start gap-2 font-body text-body-md text-on-surface-variant"><Check className="mt-1 shrink-0 text-secondary" size={17} aria-hidden="true" />{example}</li>)}</ul><Link to={link} className="mt-gutter-lg inline-flex items-center gap-1 font-label text-label-md text-primary hover:underline">{linkText}<ArrowRight size={16} aria-hidden="true" /></Link></article>)}</div></div>
      </section>

      <section className="bg-surface-container-low border-y border-outline-variant px-gutter-md py-section-md md:px-0 md:py-section-lg">
        <div className="mx-auto max-w-7xl md:px-gutter-xl"><div className="max-w-3xl"><span className="font-label text-label-sm uppercase tracking-wider text-secondary">08 | After the operation</span><h2 className="mt-2 font-headline text-headline-lg-mobile md:text-headline-lg text-brand-navy">Recovery after laparoscopic surgery</h2><p className="mt-3 font-body text-body-md text-on-surface-variant">Recovery depends on the type of procedure, your overall health and the surgeon's instructions. Your care team will provide guidance specific to you.</p></div><div className="mt-gutter-lg grid gap-gutter-md sm:grid-cols-2 lg:grid-cols-5">{RECOVERY_STEPS.map(([title, text], index) => <article key={title} className="rounded-xl border border-outline-variant bg-surface p-gutter-md"><div className="flex h-9 w-9 items-center justify-center rounded-full bg-secondary-container font-label text-label-md text-on-secondary-container">{index + 1}</div><h3 className="mt-gutter-md font-headline text-title-md text-brand-navy">{title}</h3><p className="mt-2 font-body text-body-sm text-on-surface-variant">{text}</p></article>)}</div></div>
      </section>

      <section className="bg-surface px-gutter-md py-section-md md:px-0 md:py-section-lg">
        <div className="mx-auto max-w-4xl md:px-gutter-xl"><div className="mb-gutter-lg"><span className="font-label text-label-sm uppercase tracking-wider text-secondary">09 | Patient questions</span><h2 className="mt-2 font-headline text-headline-lg-mobile md:text-headline-lg text-brand-navy">Frequently asked questions</h2></div><AccordionGroup items={FAQS} defaultOpenId="lap-safe" /></div>
      </section>

      <section className="bg-primary px-gutter-md py-section-lg md:px-0 md:py-section-xl">
        <div className="mx-auto max-w-5xl md:px-gutter-xl text-center"><Stethoscope className="mx-auto text-secondary-container" size={38} aria-hidden="true" /><h2 className="mt-gutter-md font-headline text-headline-lg-mobile md:text-headline-lg text-on-primary">Could laparoscopic surgery be right for you?</h2><p className="mx-auto mt-gutter-md max-w-2xl font-body text-body-md text-primary-container">A consultation allows the surgeon to assess your symptoms, medical history and investigations before discussing whether a laparoscopic approach is appropriate.</p><div className="mt-gutter-lg flex flex-col justify-center gap-gutter-sm sm:flex-row"><a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 rounded bg-secondary px-gutter-lg py-3 font-label text-label-lg text-on-secondary hover:bg-on-secondary-container"><MessageCircle size={18} aria-hidden="true" /> WhatsApp Appointment</a><a href={HOSPITAL_CONFIG.landlineTelHref} className="inline-flex items-center justify-center gap-2 rounded border border-primary-container px-gutter-lg py-3 font-label text-label-lg text-on-primary hover:bg-on-primary-container"><Phone size={18} aria-hidden="true" /> Call {HOSPITAL_CONFIG.landlineDisplay}</a></div></div>
      </section>
    </>
  );
}
