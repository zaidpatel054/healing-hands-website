import { ROUTES } from "../config/hospital";
import type { BilingualText } from "./i18n";
import { PUBLISHED_SPECIALITIES } from "./specialities";

export interface NavItem {
  to: string;
  label: BilingualText;
  children?: { to: string; label: BilingualText }[];
}

/**
 * Desktop navigation. Labels are deliberately short so the full row keeps
 * comfortable spacing from 1360px up. Only published specialities and real
 * treatment pages appear as dropdown children; the parent link already covers
 * the "All ..." overview, which the dropdown repeats as a footer link.
 */
export const PRIMARY_NAV_ITEMS: NavItem[] = [
  { to: ROUTES.home, label: { en: "Home", kn: "ಮುಖಪುಟ" } },
  { to: ROUTES.about, label: { en: "About Us", kn: "ನಮ್ಮ ಬಗ್ಗೆ" } },
  {
    to: ROUTES.specialities,
    label: { en: "Specialities", kn: "ವಿಭಾಗಗಳು" },
    children: PUBLISHED_SPECIALITIES.map((spec) => ({
      to: spec.route,
      label: spec.title,
    })),
  },
  {
    to: ROUTES.treatments,
    label: { en: "Surgical Care", kn: "ಶಸ್ತ್ರಚಿಕಿತ್ಸೆ" },
    children: [
      { to: ROUTES.laparoscopic, label: { en: "Laparoscopic Surgery", kn: "ಲ್ಯಾಪರೊಸ್ಕೋಪಿಕ್ ಶಸ್ತ್ರಚಿಕಿತ್ಸೆ" } },
      { to: ROUTES.laserProctology, label: { en: "Laser Surgery & Proctology", kn: "ಲೇಸರ್ ಮತ್ತು ಪ್ರಾಕ್ಟಾಲಜಿ" } },
    ],
  },
  { to: ROUTES.facilities, label: { en: "Facilities", kn: "ಸೌಲಭ್ಯಗಳು" } },
  { to: ROUTES.patientInfo, label: { en: "Patient Information", kn: "ರೋಗಿಗಳ ಮಾಹಿತಿ" } },
  { to: ROUTES.contact, label: { en: "Contact", kn: "ಸಂಪರ್ಕ" } },
];

export const MOBILE_DRAWER_ITEMS: { to: string; label: BilingualText }[] = [
  { to: ROUTES.home, label: { en: "Home", kn: "ಮುಖಪುಟ" } },
  { to: ROUTES.about, label: { en: "About Us", kn: "ನಮ್ಮ ಬಗ್ಗೆ" } },
  { to: ROUTES.doctor, label: { en: "Our Doctor", kn: "ನಮ್ಮ ವೈದ್ಯರು" } },
  { to: ROUTES.specialities, label: { en: "Our Specialities", kn: "ವಿಭಾಗಗಳು" } },
  { to: ROUTES.treatments, label: { en: "Advanced Surgical Care", kn: "ಸುಧಾರಿತ ಶಸ್ತ್ರಚಿಕಿತ್ಸೆ" } },
  { to: ROUTES.facilities, label: { en: "Facilities", kn: "ಸೌಲಭ್ಯಗಳು" } },
  { to: ROUTES.patientInfo, label: { en: "Patient Information", kn: "ರೋಗಿಗಳ ಮಾಹಿತಿ" } },
  { to: ROUTES.contact, label: { en: "Contact Us", kn: "ಸಂಪರ್ಕಿಸಿ" } },
];

export const FOOTER_SURGICAL_LINKS: { to: string; label: BilingualText }[] = [
  { to: ROUTES.laparoscopic, label: { en: "Laparoscopic Surgery", kn: "ಲ್ಯಾಪರೊಸ್ಕೋಪಿಕ್ ಶಸ್ತ್ರಚಿಕಿತ್ಸೆ" } },
  { to: ROUTES.laserProctology, label: { en: "Laser Surgery & Proctology", kn: "ಲೇಸರ್ ಶಸ್ತ್ರಚಿಕಿತ್ಸೆ ಮತ್ತು ಪ್ರಾಕ್ಟಾಲಜಿ" } },
  // Only published speciality pages are linked; unpublished templates stay hidden.
  ...PUBLISHED_SPECIALITIES.map((spec) => ({
    to: spec.route,
    label: spec.title,
  })),
];
