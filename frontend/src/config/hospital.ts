/**
 * Centralized hospital configuration, verified contact channels,
 * clearly marked placeholders, and media references.
 */

/**
 * Google Business Profile identity. The Place ID is stable for this listing,
 * while a text query is not: a search URL lands on a results list that Google
 * ranks by proximity, and can resolve to a different business. Both links below
 * are built from the ID so they land on this hospital's profile.
 */
const GOOGLE_PLACE_ID = "ChIJ-7eBzUP_xjsRfK_WwLFJl98";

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

  // Temporary enquiry channel until the appointment backend is available.
  whatsappNumber: "917899220081",
  whatsappDisplay: "+91 7899220081",
  opdHoursDisplay: "[Opening Hours Placeholder — Emergency Care Available]",
  features: {
    appointmentEnquiryToWhatsApp: true,
  },
  googlePlaceId: GOOGLE_PLACE_ID,
  /** Opens this listing in Google Maps (directions, place details). */
  googleMapsUrl: `https://www.google.com/maps/place/?q=place_id:${GOOGLE_PLACE_ID}`,
  /**
   * Opens this listing with its reviews panel expanded. Google resolves it to
   * the business profile rather than to search results, and hands off to the
   * Maps app on mobile.
   */
  googleReviewsUrl: `https://search.google.com/local/reviews?placeid=${GOOGLE_PLACE_ID}`,
  googleMapsEmbedUrl:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2615.8310310964316!2d75.70872939279329!3d16.82351959054527!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc6ff43cd81b7fb%3A0xdf9749b1c0d6af7c!2sHealing%20Hands%20Multispeciality%20Hospital%20in%20Vijayapura!5e0!3m2!1sen!2sin!4v1796387348810!5m2!1sen!2sin",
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
  generalSurgery: "/specialities/general-surgery",
  gynaecology: "/specialities/gynaecology",
  treatments: "/treatments",
  laparoscopic: "/treatments/laparoscopic-surgery",
  laserProctology: "/treatments/laser-proctology",
  facilities: "/facilities",
  patientInfo: "/patient-information",
  contact: "/contact",
  privacy: "/privacy-policy",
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
  heroCare: "/assets/optimized/hospital/hospital-care-local-1081w.webp",
  laparoscopic: "/assets/optimized/surgery/hh-003-laparoscopic-surgery-294w.webp",
  laserHero: "/assets/optimized/laser-proctology/laser-hero-1672w.webp",
  surgicalConsultation: "/assets/optimized/hospital/hh-009-general-surgery-consultation-328w.webp",
  facilityIcu: "/assets/optimized/facilities/hh-018-intensive-care-unit-298w.webp",
  facilityModularOt: "/assets/optimized/facilities/hh-017-modular-operation-theatre-279w.webp",
  facilityLabourWard: "/assets/optimized/facilities/hh-020-labour-ward-320w.webp",
  facilityEmergencyWard: "/assets/optimized/facilities/hh-019-emergency-care-306w.webp",
  facilitySpecialRoom: "/assets/optimized/facilities/hh-021-inpatient-patient-room-263w.webp",
  facilityDiagnostics: "/assets/optimized/facilities/hh-024-laboratory-diagnostics-248w.webp",
} as const;
