import { Clock, Map as MapIcon, MapPin, MessageCircle, Navigation, Phone } from "lucide-react";
import { AppointmentEnquiryForm } from "../components/forms/AppointmentEnquiryForm";
import { SeoHead } from "../components/ui/SeoHead";
import { HOSPITAL_CONFIG, buildWhatsAppUrl } from "../config/hospital";
import { useLanguage } from "../context/useLanguage";
import { SHARED_COPY, pickText } from "../data/i18n";

export function ContactPage() {
  const { lang } = useLanguage();

  return (
    <>
      <SeoHead
        title="Contact & Appointments — Healing Hands Multispeciality Hospital"
        description="Submit an appointment enquiry or contact Healing Hands Multispeciality Hospital in Vijayapura, Karnataka via phone or WhatsApp."
      />

      <section className="bg-surface-container-low px-gutter-md py-gutter-xl md:px-0 md:py-section-sm border-b border-outline-variant">
        <div className="mx-auto max-w-6xl md:px-gutter-xl flex flex-col gap-gutter-sm">
          <span className="font-label text-label-sm uppercase tracking-wider text-secondary">
            {lang === "kn"
              ? "ಅಪಾಯಿಂಟ್‌ಮೆಂಟ್ ವಿಚಾರಣೆ"
              : "APPOINTMENTS & ENQUIRIES"}
          </span>
          <h1 className="font-headline text-display-lg-mobile md:text-headline-lg text-brand-navy">
            {lang === "kn" ? "ಸಮಾಲೋಚನೆ ಕಾಯ್ದಿರಿಸಿ" : "Book a Consultation"}
          </h1>
          <p className="font-body text-body-md md:text-body-lg text-on-surface-variant max-w-2xl">
            {lang === "kn"
              ? "ಕೆಳಗಿನ ಫಾರ್ಮ್ ಮೂಲಕ ಅಥವಾ ವಾಟ್ಸಾಪ್ / ಫೋನ್ ಮೂಲಕ ವಿಜಯಪುರದ ನಮ್ಮ ಡೆಸ್ಕ್ ಅನ್ನು ಸಂಪರ್ಕಿಸಿ."
              : "Submit an appointment enquiry below or reach our Vijayapura desk via WhatsApp or phone."}
          </p>
        </div>
      </section>

      <section className="bg-surface px-gutter-md py-gutter-xl md:px-0 md:py-section-lg">
        <div className="mx-auto max-w-6xl md:px-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg lg:gap-gutter-xl">
          <div className="lg:col-span-7">
            <AppointmentEnquiryForm variant="desktop" />
          </div>

          <div className="lg:col-span-5 flex flex-col gap-gutter-md">
            <div className="rounded-lg border border-outline-variant bg-surface-container-low p-gutter-md md:p-gutter-lg flex flex-col gap-gutter-md">
              <h2 className="font-headline text-title-md md:text-title-lg text-brand-navy">
                {lang === "kn" ? "ಆಸ್ಪತ್ರೆಯ ವಿಳಾಸ" : "Hospital Location"}
              </h2>

              <div className="flex items-start gap-gutter-sm">
                <MapPin
                  size={18}
                  className="text-primary shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <p className="font-body text-body-sm md:text-body-md text-on-surface-variant">
                  {HOSPITAL_CONFIG.name}, {HOSPITAL_CONFIG.fullAddress}
                </p>
              </div>

              <div className="flex items-start gap-gutter-sm">
                <Phone
                  size={18}
                  className="text-primary shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div className="font-body text-body-sm md:text-body-md text-on-surface-variant tabular-nums">
                  <a
                    href={HOSPITAL_CONFIG.landlineTelHref}
                    className="hover:text-primary hover:underline"
                  >
                    {HOSPITAL_CONFIG.landlineDisplay}
                  </a>{" "}
                  <span>• {HOSPITAL_CONFIG.whatsappDisplay}</span>
                </div>
              </div>

              <div className="flex items-start gap-gutter-sm">
                <Clock
                  size={18}
                  className="text-primary shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <p className="font-body text-body-sm md:text-body-md text-on-surface-variant tabular-nums">
                  {HOSPITAL_CONFIG.opdHoursDisplay}
                </p>
              </div>

              <div className="hidden md:flex flex-wrap gap-gutter-sm pt-1">
                <a
                  href={buildWhatsAppUrl(
                    "Hello Healing Hands Hospital, I would like to enquire about an appointment."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-gutter-xs rounded bg-secondary px-gutter-md py-2.5 font-label text-label-md text-on-secondary hover:bg-on-secondary-container transition-colors duration-state-change"
                >
                  <MessageCircle size={16} aria-hidden="true" />
                  <span>{pickText(SHARED_COPY.ctaWhatsAppEnquiry, lang)}</span>
                </a>
                <a
                  href={HOSPITAL_CONFIG.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-gutter-xs rounded border border-primary bg-surface px-gutter-md py-2.5 font-label text-label-md text-primary hover:bg-surface-container-low transition-colors duration-state-change"
                >
                  <Navigation size={16} aria-hidden="true" />
                  <span>{lang === "kn" ? "ಮಾರ್ಗಸೂಚಿ" : "Get Directions"}</span>
                </a>
              </div>
            </div>

            <a
              href={HOSPITAL_CONFIG.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:flex h-48 items-center justify-center rounded-lg border border-outline-variant bg-surface p-gutter-lg text-center hover:border-primary transition-colors duration-state-change"
            >
              <div className="flex flex-col items-center gap-1">
                <MapIcon size={28} className="text-primary" aria-hidden="true" />
                <span className="font-label text-label-md text-on-surface">
                  Google Maps Integration Placeholder
                </span>
                <span className="font-body text-body-sm text-on-surface-variant">
                  {HOSPITAL_CONFIG.addressLine1}, {HOSPITAL_CONFIG.city},{" "}
                  {HOSPITAL_CONFIG.state}
                </span>
              </div>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
