/**
 * Centralized hospital configuration, verified contact channels,
 * clearly marked placeholders, and media references.
 */

export const HOSPITAL_CONFIG = {
  name: "Healing Hands Multispeciality Hospital",
  shortName: "Healing Hands",
  subtitle: "Multispeciality Hospital",
  city: "Vijayapura",
  state: "Karnataka",
  country: "India",
  postalCode: "586101",

  // Verified details present in the existing repository Footer.tsx
  addressLine1: "Punekar Towers, New Naubagh Road",
  addressLine2: "Behind Central Bus Stand",
  fullAddress:
    "Punekar Towers, New Naubagh Road, Behind Central Bus Stand, Vijayapura, Karnataka 586101, India",
  email: "healinghandshospital20@gmail.com",
  landlineDisplay: "08352-352583",
  landlineTelHref: "tel:08352352583",

  // Placeholders — update with actual verified hospital numbers & timings
  whatsappNumber: "", // PLACEHOLDER: e.g. "9198XXXXXXXX" (digits only, with country code)
  whatsappDisplay: "[WhatsApp Number Placeholder]",
  opdHoursDisplay: "[Opening Hours Placeholder — Emergency Care Available]",
  googleMapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Punekar+Towers+New+Naubagh+Road+Vijayapura+Karnataka+586101",
  googleMapsEmbedPlaceholder: true,

  // Lead surgeon (verified from project prompt & Stitch)
  leadSurgeon: {
    name: "Dr. Mohammed Saquib Patel",
    credentials: "MBBS, MS (General Surgery)",
    roles: ["General Surgeon", "Laparoscopic Surgery", "Laser Proctology"],
  },
} as const;

export const ROUTES = {
  home: "/",
  about: "/about-us",
  doctor: "/our-doctor",
  specialities: "/specialities",
  specialityDetail: "/specialities/:slug",
  treatments: "/treatments",
  laparoscopic: "/treatments/laparoscopic-surgery",
  laserProctology: "/treatments/laser-proctology",
  facilities: "/facilities",
  patientInfo: "/patient-information",
  contact: "/contact",
} as const;

/**
 * Builds a prefilled WhatsApp enquiry URL using the configured WhatsApp number
 * (or wa.me/?text=... when the placeholder number is not yet configured).
 */
export function buildWhatsAppUrl(message: string): string {
  const digits = HOSPITAL_CONFIG.whatsappNumber.replace(/\D/g, "");
  const encoded = encodeURIComponent(message);
  if (digits.length >= 10) {
    return `https://wa.me/${digits}?text=${encoded}`;
  }
  return `https://wa.me/?text=${encoded}`;
}

export const STITCH_IMAGES = {
  heroCare: "/assets/stitch/hospital/hospital-care-local.png",
  laparoscopic: "/assets/healing-hands/hh-003-laparoscopic-surgery.jpg",
  laserSuite: "/assets/healing-hands/hh-004-minimally-invasive-surgery.jpg",
  surgicalConsultation: "/assets/healing-hands/hh-009-general-surgery-consultation.jpg",
  facilityIcu: "/assets/healing-hands/hh-018-intensive-care-unit.jpg",
  facilityModularOt: "/assets/healing-hands/hh-017-modular-operation-theatre.jpg",
  facilityLabourWard: "/assets/healing-hands/hh-020-labour-ward.jpg",
  facilityEmergencyWard: "/assets/healing-hands/hh-019-emergency-care.jpg",
  facilitySpecialRoom: "/assets/healing-hands/hh-021-inpatient-patient-room.jpg",
  facilityDiagnostics: "/assets/healing-hands/hh-024-laboratory-diagnostics.jpg",
} as const;
