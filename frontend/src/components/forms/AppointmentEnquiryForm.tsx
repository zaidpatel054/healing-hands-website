import { useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { MessageCircle, Phone } from "lucide-react";
import {
  buildWhatsAppUrl,
  HOSPITAL_CONFIG,
} from "../../config/hospital";
import { useLanguage } from "../../context/useLanguage";
import { trackContactClick } from "../../lib/analytics";

export interface AppointmentFormValues {
  patientName: string;
  phoneNumber: string;
  speciality: string;
  preferredDate: string;
  message: string;
}

interface AppointmentEnquiryFormProps {
  variant?: "desktop" | "compact";
  defaultSpeciality?: string;
}

const SPECIALITY_OPTIONS = [
  {
    value: "General Surgery / Laparoscopic",
    en: "General Surgery / Laparoscopic",
    kn: "ಸಾಮಾನ್ಯ ಶಸ್ತ್ರಚಿಕಿತ್ಸೆ / ಲ್ಯಾಪರೊಸ್ಕೋಪಿಕ್",
  },
  {
    value: "Laser Proctology (Piles / Fissure / Fistula)",
    en: "Laser Proctology (Piles / Fissure / Fistula)",
    kn: "ಲೇಸರ್ ಪ್ರಾಕ್ಟಾಲಜಿ (ಮೂಲವ್ಯಾಧಿ / ಫಿಶರ್ / ಫಿಸ್ಟುಲಾ)",
  },
  {
    value: "Gynaecology",
    en: "Gynaecology (Visiting Specialist)",
    kn: "ಸ್ತ್ರೀರೋಗ ವಿಭಾಗ (ಭೇಟಿ ನೀಡುವ ತಜ್ಞರು)",
  },
  {
    value: "Orthopaedics",
    en: "Orthopaedics (Visiting Specialist)",
    kn: "ಮೂಳೆ ಮತ್ತು ಕೀಲು ವಿಭಾಗ (ಭೇಟಿ ನೀಡುವ ತಜ್ಞರು)",
  },
  {
    value: "General Medicine",
    en: "General Medicine (Visiting Specialist)",
    kn: "ಸಾಮಾನ್ಯ ವೈದ್ಯಕೀಯ ವಿಭಾಗ (ಭೇಟಿ ನೀಡುವ ತಜ್ಞರು)",
  },
  {
    value: "Paediatrics",
    en: "Paediatrics (Visiting Specialist)",
    kn: "ಮಕ್ಕಳ ವಿಭಾಗ (ಭೇಟಿ ನೀಡುವ ತಜ್ಞರು)",
  },
  {
    value: "Oncosurgery",
    en: "Oncosurgery (Visiting Specialist)",
    kn: "ಆಂಕೊಸರ್ಜರಿ ವಿಭಾಗ (ಭೇಟಿ ನೀಡುವ ತಜ್ಞರು)",
  },
];

export function AppointmentEnquiryForm({
  variant = "desktop",
  defaultSpeciality = "General Surgery / Laparoscopic",
}: AppointmentEnquiryFormProps) {
  const { lang } = useLanguage();
  const [submittedData, setSubmittedData] = useState<AppointmentFormValues | null>(
    null
  );

  const {
    register,
    handleSubmit,
    control,
    formState: { errors, isSubmitting },
  } = useForm<AppointmentFormValues>({
    defaultValues: {
      patientName: "",
      phoneNumber: "",
      speciality: defaultSpeciality,
      preferredDate: "",
      message: "",
    },
  });

  const [currentSpeciality, currentName, currentDate] = useWatch({
    control,
    name: ["speciality", "patientName", "preferredDate"],
  });

  const whatsappMessage = (() => {
    const parts = [
      "Hello Healing Hands Hospital, I would like to enquire about an appointment.",
    ];
    if (currentName?.trim()) parts.push(`Patient Name: ${currentName.trim()}`);
    if (currentSpeciality) parts.push(`Speciality: ${currentSpeciality}`);
    if (currentDate) parts.push(`Preferred Date: ${currentDate}`);
    return parts.join(" ");
  })();

  const onSubmit = (data: AppointmentFormValues) => {
    const message = [
      "Hello Healing Hands Hospital, I would like to enquire about an appointment.",
      `Patient Name: ${data.patientName.trim()}`,
      `Phone: ${data.phoneNumber.trim()}`,
      `Speciality: ${data.speciality}`,
      data.preferredDate ? `Preferred Date: ${data.preferredDate}` : "",
      data.message.trim() ? `Note: ${data.message.trim()}` : "",
    ]
      .filter(Boolean)
      .join("\n");

    if (HOSPITAL_CONFIG.features.appointmentEnquiryToWhatsApp) {
      trackContactClick("whatsapp");
      window.open(buildWhatsAppUrl(message), "_blank", "noopener,noreferrer");
      return;
    }

    setSubmittedData(data);
  };

  const isCompact = variant === "compact";

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className={`rounded-xl border border-outline-variant bg-surface shadow-sm flex flex-col gap-gutter-md ${
        isCompact ? "p-gutter-md" : "p-gutter-xl"
      }`}
    >
      <div>
        <h3
          className={`font-headline ${
            isCompact ? "text-title-lg" : "text-headline-sm"
          } text-brand-navy`}
        >
          {lang === "kn"
            ? "ಅಪಾಯಿಂಟ್‌ಮೆಂಟ್ ವಿಚಾರಣೆ ಫಾರ್ಮ್"
            : isCompact
              ? "Appointment Enquiry Form"
              : "Request an Appointment Enquiry"}
        </h3>
        <p className="font-body text-body-sm text-on-surface-variant mt-1">
          {lang === "kn"
            ? "ಎಲ್ಲಾ ಅರ್ಜಿಗಳನ್ನು ವಿಚಾರಣೆಗಳೆಂದು ಪರಿಗಣಿಸಲಾಗುತ್ತದೆ. ತಜ್ಞ ವೈದ್ಯರ ಲಭ್ಯತೆ ಮತ್ತು ಸಮಯವನ್ನು ಖಚಿತಪಡಿಸಲು ನಮ್ಮ ತಂಡವು ನಿಮ್ಮನ್ನು ಸಂಪರ್ಕಿಸುತ್ತದೆ."
            : "All submissions are treated as appointment enquiries. Our team will contact you to confirm specialist availability and timings."}
        </p>
      </div>

      {!isCompact && (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-sm rounded-lg border border-outline-variant bg-surface-container-low p-gutter-md">
          <div className="flex items-center gap-2">
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary text-on-primary font-label text-label-sm">
              1
            </span>
            <span className="font-body text-body-sm text-on-surface">
              {lang === "kn" ? "ಅರ್ಜಿ ಅಥವಾ ವಾಟ್ಸಾಪ್" : "Submit or WhatsApp"}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary text-on-primary font-label text-label-sm">
              2
            </span>
            <span className="font-body text-body-sm text-on-surface">
              {lang === "kn" ? "ಸಮಯ ಖಚಿತಪಡಿಸಿ" : "Confirm Slot Timing"}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-secondary text-on-secondary font-label text-label-sm">
              3
            </span>
            <span className="font-body text-body-sm text-on-surface">
              {lang === "kn" ? "ವಿಜಯಪುರಕ್ಕೆ ಭೇಟಿ" : "Visit Vijayapura"}
            </span>
          </div>
        </div>
      )}

      <div
        className={`grid grid-cols-1 ${
          isCompact ? "" : "sm:grid-cols-2"
        } gap-gutter-md`}
      >
        <label className="flex flex-col gap-gutter-xs">
          <span className="font-label text-label-md text-on-surface">
            {lang === "kn" ? "ರೋಗಿಯ ಹೆಸರು" : "Patient Name"}{" "}
            <span className="text-error" aria-hidden="true">
              *
            </span>
          </span>
          <input
            type="text"
            placeholder={
              lang === "kn"
                ? "ರೋಗಿಯ ಪೂರ್ಣ ಹೆಸರನ್ನು ನಮೂದಿಸಿ"
                : "Enter patient's full name"
            }
            aria-invalid={Boolean(errors.patientName)}
            className="w-full rounded border border-outline-variant bg-surface px-gutter-md py-2.5 font-body text-body-md text-on-surface placeholder:text-on-surface-variant focus:border-primary focus:ring-1 focus:ring-primary"
            {...register("patientName", {
              required:
                lang === "kn"
                  ? "ದಯವಿಟ್ಟು ರೋಗಿಯ ಹೆಸರನ್ನು ನಮೂದಿಸಿ"
                  : "Please enter the patient's full name",
              minLength: {
                value: 2,
                message:
                  lang === "kn"
                    ? "ಕನಿಷ್ಠ 2 ಅಕ್ಷರಗಳನ್ನು ನಮೂದಿಸಿ"
                    : "Name must be at least 2 characters",
              },
            })}
          />
          {errors.patientName && (
            <span role="alert" className="font-body text-body-sm text-error">
              {errors.patientName.message}
            </span>
          )}
        </label>

        <label className="flex flex-col gap-gutter-xs">
          <span className="font-label text-label-md text-on-surface">
            {lang === "kn" ? "ಫೋನ್ ಸಂಖ್ಯೆ" : "Phone Number"}{" "}
            <span className="text-error" aria-hidden="true">
              *
            </span>
          </span>
          <div className="relative flex items-center">
            <Phone
              size={18}
              className="pointer-events-none absolute left-3 text-on-surface-variant"
              aria-hidden="true"
            />
            <input
              type="tel"
              inputMode="numeric"
              placeholder="+91 98XXX XXXXX"
              aria-invalid={Boolean(errors.phoneNumber)}
              className="w-full rounded border border-outline-variant bg-surface pl-10 pr-gutter-md py-2.5 font-body text-body-md text-on-surface placeholder:text-on-surface-variant focus:border-primary focus:ring-1 focus:ring-primary"
              {...register("phoneNumber", {
                required:
                  lang === "kn"
                    ? "ದಯವಿಟ್ಟು ಫೋನ್ ಸಂಖ್ಯೆಯನ್ನು ನಮೂದಿಸಿ"
                    : "Please enter a valid phone number",
                validate: (value) => {
                  const digits = value.replace(/\D/g, "");
                  if (digits.length < 10 || digits.length > 13) {
                    return lang === "kn"
                      ? "ಮಾನ್ಯ 10-ಅಂಕಿಯ ಮೊಬೈಲ್ ಸಂಖ್ಯೆಯನ್ನು ನಮೂದಿಸಿ"
                      : "Enter a valid 10-digit mobile or landline number";
                  }
                  return true;
                },
              })}
            />
          </div>
          {errors.phoneNumber && (
            <span role="alert" className="font-body text-body-sm text-error">
              {errors.phoneNumber.message}
            </span>
          )}
        </label>
      </div>

      <div
        className={`grid grid-cols-1 ${
          isCompact ? "" : "sm:grid-cols-2"
        } gap-gutter-md`}
      >
        <label className="flex flex-col gap-gutter-xs">
          <span className="font-label text-label-md text-on-surface">
            {lang === "kn" ? "ಆದ್ಯತೆಯ ವಿಭಾಗ" : "Preferred Speciality"}
          </span>
          <select
            className="w-full rounded border border-outline-variant bg-surface px-gutter-md py-2.5 font-body text-body-md text-on-surface focus:border-primary focus:ring-1 focus:ring-primary"
            {...register("speciality")}
          >
            {SPECIALITY_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {lang === "kn" ? opt.kn : opt.en}
              </option>
            ))}
          </select>
        </label>

        <label className="flex flex-col gap-gutter-xs">
          <span className="font-label text-label-md text-on-surface">
            {lang === "kn"
              ? "ಆದ್ಯತೆಯ ಸಮಾಲೋಚನೆ ದಿನಾಂಕ"
              : "Preferred Consultation Date"}
          </span>
          <input
            type="date"
            className="w-full rounded border border-outline-variant bg-surface px-gutter-md py-2.5 font-body text-body-md text-on-surface focus:border-primary focus:ring-1 focus:ring-primary"
            {...register("preferredDate")}
          />
        </label>
      </div>

      {!isCompact && (
        <label className="flex flex-col gap-gutter-xs">
          <span className="font-label text-label-md text-on-surface">
            {lang === "kn" ? "ಸಂಕ್ಷಿಪ್ತ ಸಂದೇಶ" : "Brief Message"}
          </span>
          <textarea
            rows={3}
            placeholder={
              lang === "kn"
                ? "ನಿಮ್ಮ ಸಮಾಲೋಚನೆಯ ಅಗತ್ಯ ಅಥವಾ ಆದ್ಯತೆಯ ಸಮಯವನ್ನು ಸಂಕ್ಷಿಪ್ತವಾಗಿ ತಿಳಿಸಿ"
                : "Briefly describe your consultation need or preferred timing"
            }
            className="w-full rounded border border-outline-variant bg-surface px-gutter-md py-2.5 font-body text-body-md text-on-surface placeholder:text-on-surface-variant focus:border-primary focus:ring-1 focus:ring-primary"
            {...register("message")}
          />
        </label>
      )}

      <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-xs">
        <button
          type="submit"
          disabled={isSubmitting}
          data-component-id="button-primary"
          data-component-type="button"
          data-component-variant="primary"
          className="inline-flex w-full sm:w-auto items-center justify-center rounded bg-primary px-gutter-lg py-3 font-label text-label-lg text-on-primary shadow-sm hover:bg-on-primary-container transition-colors duration-state-change cursor-pointer"
        >
          {lang === "kn" ? "ವಿಚಾರಣೆ ಸಲ್ಲಿಸಿ" : "Send Appointment Enquiry"}
        </button>

        <a
          href={buildWhatsAppUrl(whatsappMessage)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex w-full sm:w-auto items-center justify-center gap-gutter-sm rounded bg-secondary px-gutter-lg py-3 font-label text-label-lg text-on-secondary shadow-sm hover:bg-on-secondary-container transition-colors duration-state-change"
        >
          <MessageCircle size={18} aria-hidden="true" />
          <span>
            {lang === "kn" ? "ವಾಟ್ಸಾಪ್‌ನಲ್ಲಿ ವಿಚಾರಿಸಿ" : "Enquire on WhatsApp"}
          </span>
        </a>
      </div>

      {submittedData && (
        <div
          role="status"
          className="rounded-lg border border-secondary/30 bg-secondary-container p-gutter-md text-on-secondary-container font-body text-body-sm flex flex-col gap-2"
        >
          <p className="font-semibold">
            {lang === "kn"
              ? `ಧನ್ಯವಾದಗಳು, ${submittedData.patientName}. ತಜ್ಞ ವೈದ್ಯರ ಲಭ್ಯತೆ ಮತ್ತು ಸಮಯವನ್ನು ಖಚಿತಪಡಿಸಲು ನಮ್ಮ ಸಂಯೋಜನಾ ಡೆಸ್ಕ್ ನಿಮ್ಮನ್ನು ಸಂಪರ್ಕಿಸುತ್ತದೆ.`
              : `Thank you, ${submittedData.patientName}. Our coordination desk will contact you on ${submittedData.phoneNumber} to confirm specialist availability for ${submittedData.speciality}.`}
          </p>
          <p>
            {lang === "kn"
              ? "ತ್ವರಿತ ಪ್ರತಿಕ್ರಿಯೆಗಾಗಿ, ನೀವು ಈ ವಿವರಗಳೊಂದಿಗೆ ವಾಟ್ಸಾಪ್ ಸಂದೇಶವನ್ನೂ ಕಳುಹಿಸಬಹುದು:"
              : "For immediate coordination, you can also send these details directly on WhatsApp:"}{" "}
            <a
              href={buildWhatsAppUrl(
                `Hello Healing Hands Hospital, Appointment Enquiry — Name: ${submittedData.patientName}, Phone: ${submittedData.phoneNumber}, Speciality: ${submittedData.speciality}${
                  submittedData.preferredDate
                    ? `, Date: ${submittedData.preferredDate}`
                    : ""
                }${submittedData.message ? `, Note: ${submittedData.message}` : ""}.`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold underline text-on-secondary-container"
            >
              {lang === "kn" ? "ವಾಟ್ಸಾಪ್‌ನಲ್ಲಿ ಕಳುಹಿಸಿ" : "Send via WhatsApp →"}
            </a>
          </p>
        </div>
      )}
    </form>
  );
}
