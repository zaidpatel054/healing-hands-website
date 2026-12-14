import type { BilingualText } from "./i18n";

/**
 * Privacy notice for the public website.
 *
 * Wording describes only what the site actually does: consent-gated Google
 * Analytics, WhatsApp-based enquiries, self-hosted fonts and click-to-load
 * maps. It is written to support the Digital Personal Data Protection Act,
 * 2023 and should be reviewed by the hospital's legal adviser before it is
 * relied on. Do not add claims about data practices that the code does not
 * implement.
 */

export const PRIVACY_PAGE = {
  title: { en: "Privacy Policy", kn: "ಗೌಪ್ಯತಾ ನೀತಿ" },
  seoTitle: "Privacy Policy | Healing Hands Multispeciality Hospital",
  seoDescription:
    "How Healing Hands Multispeciality Hospital handles personal data on this website: consent-based analytics, WhatsApp appointment enquiries, cookies and your rights.",
  updated: {
    en: "Last updated: 14 December 2026",
    kn: "ಕೊನೆಯ ನವೀಕರಣ: 14 ಡಿಸೆಂಬರ್ 2026",
  },
  intro: {
    en: "This notice explains what personal data this website collects, why we collect it, and the choices you have. It is published under the Digital Personal Data Protection Act, 2023 (India).",
    kn: "ಈ ವೆಬ್‌ಸೈಟ್ ಯಾವ ವೈಯಕ್ತಿಕ ಮಾಹಿತಿಯನ್ನು ಸಂಗ್ರಹಿಸುತ್ತದೆ, ಏಕೆ ಸಂಗ್ರಹಿಸುತ್ತದೆ ಮತ್ತು ನಿಮಗೆ ಯಾವ ಆಯ್ಕೆಗಳಿವೆ ಎಂಬುದನ್ನು ಈ ಸೂಚನೆ ವಿವರಿಸುತ್ತದೆ. ಇದನ್ನು ಭಾರತದ ಡಿಜಿಟಲ್ ವೈಯಕ್ತಿಕ ದತ್ತಾಂಶ ಸಂರಕ್ಷಣಾ ಅಧಿನಿಯಮ, 2023 ರ ಅಡಿಯಲ್ಲಿ ಪ್ರಕಟಿಸಲಾಗಿದೆ.",
  },
} as const;

export interface PolicySection {
  id: string;
  heading: BilingualText;
  paragraphs: BilingualText[];
  list?: { term: BilingualText; description: BilingualText }[];
}

export const PRIVACY_SECTIONS: PolicySection[] = [
  {
    id: "who-we-are",
    heading: { en: "Who we are", kn: "ನಾವು ಯಾರು" },
    paragraphs: [
      {
        en: "This website is operated by Healing Hands Multispeciality Hospital, Punekar Towers, New Naubagh Road, Behind Central Bus Stand, Vijayapura, Karnataka 586101, India. We are the data fiduciary (the organisation that decides how personal data is processed) for the data described in this notice.",
        kn: "ಈ ವೆಬ್‌ಸೈಟ್ ಅನ್ನು ಹೀಲಿಂಗ್ ಹ್ಯಾಂಡ್ಸ್ ಮಲ್ಟಿಸ್ಪೆಷಾಲಿಟಿ ಆಸ್ಪತ್ರೆ, ಪುಣೇಕರ್ ಟವರ್ಸ್, ನ್ಯೂ ನೌಬಾಗ್ ರಸ್ತೆ, ಸೆಂಟ್ರಲ್ ಬಸ್ ನಿಲ್ದಾಣದ ಹಿಂದೆ, ವಿಜಯಪುರ, ಕರ್ನಾಟಕ 586101, ಭಾರತ ನಿರ್ವಹಿಸುತ್ತದೆ. ಈ ಸೂಚನೆಯಲ್ಲಿ ವಿವರಿಸಿರುವ ಮಾಹಿತಿಗೆ ನಾವು ದತ್ತಾಂಶ ಫಿಡ್ಯೂಷರಿ (ವೈಯಕ್ತಿಕ ಮಾಹಿತಿಯನ್ನು ಹೇಗೆ ಪ್ರಕ್ರಿಯೆಗೊಳಿಸಬೇಕೆಂದು ನಿರ್ಧರಿಸುವ ಸಂಸ್ಥೆ) ಆಗಿದ್ದೇವೆ.",
      },
      {
        en: "You can reach us at healinghandshospital20@gmail.com or 08352-352583 for any question about this notice or your data.",
        kn: "ಈ ಸೂಚನೆ ಅಥವಾ ನಿಮ್ಮ ಮಾಹಿತಿಯ ಬಗ್ಗೆ ಯಾವುದೇ ಪ್ರಶ್ನೆಗೆ healinghandshospital20@gmail.com ಅಥವಾ 08352-352583 ನಲ್ಲಿ ನಮ್ಮನ್ನು ಸಂಪರ್ಕಿಸಬಹುದು.",
      },
    ],
  },
  {
    id: "what-we-collect",
    heading: {
      en: "What we collect and why",
      kn: "ನಾವು ಏನು ಸಂಗ್ರಹಿಸುತ್ತೇವೆ ಮತ್ತು ಏಕೆ",
    },
    paragraphs: [
      {
        en: "We collect only what is needed for the purposes below.",
        kn: "ಕೆಳಗಿನ ಉದ್ದೇಶಗಳಿಗೆ ಅಗತ್ಯವಿರುವುದನ್ನು ಮಾತ್ರ ನಾವು ಸಂಗ್ರಹಿಸುತ್ತೇವೆ.",
      },
    ],
    list: [
      {
        term: {
          en: "Website analytics, only with your consent",
          kn: "ವೆಬ್‌ಸೈಟ್ ಅನಾಲಿಟಿಕ್ಸ್, ನಿಮ್ಮ ಒಪ್ಪಿಗೆಯಿಂದ ಮಾತ್ರ",
        },
        description: {
          en: "Pages and sections you view, the page you arrived from, an approximate city-level location derived from your IP address, browser and device type, language, and the time of your visit. Purpose: to understand which information is useful and to improve the website. Google Analytics 4 collects this, and it is loaded through Google Tag Manager only after you accept.",
          kn: "ನೀವು ನೋಡುವ ಪುಟಗಳು ಮತ್ತು ವಿಭಾಗಗಳು, ನೀವು ಬಂದ ಪುಟ, ನಿಮ್ಮ IP ವಿಳಾಸದಿಂದ ಪಡೆಯುವ ಅಂದಾಜು ನಗರ ಮಟ್ಟದ ಸ್ಥಳ, ಬ್ರೌಸರ್ ಮತ್ತು ಸಾಧನದ ಪ್ರಕಾರ, ಭಾಷೆ ಮತ್ತು ಭೇಟಿಯ ಸಮಯ. ಉದ್ದೇಶ: ಯಾವ ಮಾಹಿತಿ ಉಪಯುಕ್ತವೆಂದು ಅರ್ಥಮಾಡಿಕೊಂಡು ವೆಬ್‌ಸೈಟ್ ಸುಧಾರಿಸುವುದು. ನೀವು ಒಪ್ಪಿಗೆ ನೀಡಿದ ನಂತರ ಮಾತ್ರ ಗೂಗಲ್ ಟ್ಯಾಗ್ ಮ್ಯಾನೇಜರ್ ಮೂಲಕ ಲೋಡ್ ಆಗುವ ಗೂಗಲ್ ಅನಾಲಿಟಿಕ್ಸ್ 4 ಇದನ್ನು ಸಂಗ್ರಹಿಸುತ್ತದೆ.",
        },
      },
      {
        term: {
          en: "Appointment enquiries you choose to send",
          kn: "ನೀವು ಕಳುಹಿಸಲು ಆಯ್ಕೆಮಾಡುವ ಅಪಾಯಿಂಟ್‌ಮೆಂಟ್ ವಿಚಾರಣೆಗಳು",
        },
        description: {
          en: "Your name, phone number, speciality, preferred date and any note you type. The form does not send data to our servers: it opens WhatsApp with your message so you can review it before sending. Purpose: to respond to your enquiry and help schedule a consultation. Once you send the message, WhatsApp (Meta) processes it under its own terms, and our staff use it to contact you.",
          kn: "ನಿಮ್ಮ ಹೆಸರು, ದೂರವಾಣಿ ಸಂಖ್ಯೆ, ವಿಭಾಗ, ಆದ್ಯತೆಯ ದಿನಾಂಕ ಮತ್ತು ನೀವು ಬರೆಯುವ ಟಿಪ್ಪಣಿ. ಫಾರ್ಮ್ ನಮ್ಮ ಸರ್ವರ್‌ಗಳಿಗೆ ಮಾಹಿತಿ ಕಳುಹಿಸುವುದಿಲ್ಲ: ನೀವು ಕಳುಹಿಸುವ ಮೊದಲು ಪರಿಶೀಲಿಸಲು ವಾಟ್ಸಾಪ್‌ನಲ್ಲಿ ನಿಮ್ಮ ಸಂದೇಶವನ್ನು ತೆರೆಯುತ್ತದೆ. ಉದ್ದೇಶ: ನಿಮ್ಮ ವಿಚಾರಣೆಗೆ ಉತ್ತರಿಸಿ ಸಮಾಲೋಚನೆಯ ಸಮಯ ಸಂಯೋಜಿಸಲು ಸಹಾಯ ಮಾಡುವುದು. ಸಂದೇಶ ಕಳುಹಿಸಿದ ನಂತರ ವಾಟ್ಸಾಪ್ (ಮೆಟಾ) ತನ್ನ ಸ್ವಂತ ನಿಯಮಗಳ ಅಡಿಯಲ್ಲಿ ಅದನ್ನು ಪ್ರಕ್ರಿಯೆಗೊಳಿಸುತ್ತದೆ; ನಿಮ್ಮನ್ನು ಸಂಪರ್ಕಿಸಲು ನಮ್ಮ ಸಿಬ್ಬಂದಿ ಅದನ್ನು ಬಳಸುತ್ತಾರೆ.",
        },
      },
      {
        term: {
          en: "Calls, email and WhatsApp messages you start",
          kn: "ನೀವು ಪ್ರಾರಂಭಿಸುವ ಕರೆಗಳು, ಇಮೇಲ್ ಮತ್ತು ವಾಟ್ಸಾಪ್ ಸಂದೇಶಗಳು",
        },
        description: {
          en: "When you contact us directly, we receive the details you choose to share (for example your name, phone number and the content of your message) so that we can respond.",
          kn: "ನೀವು ನೇರವಾಗಿ ಸಂಪರ್ಕಿಸಿದಾಗ, ನೀವು ಹಂಚಿಕೊಳ್ಳಲು ಆಯ್ಕೆಮಾಡುವ ವಿವರಗಳನ್ನು (ಉದಾಹರಣೆಗೆ ಹೆಸರು, ದೂರವಾಣಿ ಸಂಖ್ಯೆ ಮತ್ತು ಸಂದೇಶದ ವಿಷಯ) ನಾವು ಸ್ವೀಕರಿಸುತ್ತೇವೆ, ಇದರಿಂದ ನಾವು ಉತ್ತರಿಸಬಹುದು.",
        },
      },
    ],
  },
  {
    id: "cookies",
    heading: { en: "Cookies and local storage", kn: "ಕುಕಿಗಳು ಮತ್ತು ಸ್ಥಳೀಯ ಸಂಗ್ರಹ" },
    paragraphs: [
      {
        en: "We use the following technologies on this website.",
        kn: "ಈ ವೆಬ್‌ಸೈಟ್‌ನಲ್ಲಿ ನಾವು ಈ ಕೆಳಗಿನ ತಂತ್ರಜ್ಞಾನಗಳನ್ನು ಬಳಸುತ್ತೇವೆ.",
      },
    ],
    list: [
      {
        term: { en: "Essential", kn: "ಅತ್ಯಗತ್ಯ" },
        description: {
          en: "hh_lang remembers your language choice and hh_consent remembers this decision. They are stored in your browser's local storage, contain no tracking identifiers, and are always allowed because the site cannot work without them.",
          kn: "hh_lang ನಿಮ್ಮ ಭಾಷೆಯ ಆಯ್ಕೆಯನ್ನು ಮತ್ತು hh_consent ಈ ನಿರ್ಧಾರವನ್ನು ನೆನಪಿಟ್ಟುಕೊಳ್ಳುತ್ತದೆ. ಇವು ನಿಮ್ಮ ಬ್ರೌಸರ್‌ನ ಸ್ಥಳೀಯ ಸಂಗ್ರಹದಲ್ಲಿರುತ್ತವೆ, ಯಾವುದೇ ಟ್ರ್ಯಾಕಿಂಗ್ ಗುರುತುಗಳನ್ನು ಹೊಂದಿರುವುದಿಲ್ಲ ಮತ್ತು ವೆಬ್‌ಸೈಟ್ ಇವುಗಳಿಲ್ಲದೆ ಕಾರ್ಯನಿರ್ವಹಿಸದ ಕಾರಣ ಯಾವಾಗಲೂ ಅನುಮತಿಸಲಾಗುತ್ತದೆ.",
        },
      },
      {
        term: { en: "Analytics, only after you accept", kn: "ಅನಾಲಿಟಿಕ್ಸ್, ನೀವು ಒಪ್ಪಿದ ನಂತರ ಮಾತ್ರ" },
        description: {
          en: "Google Analytics sets first-party cookies such as _ga and _ga_<property> to distinguish visitors and sessions. They are not set if you decline or withdraw consent.",
          kn: "ಸಂದರ್ಶಕರು ಮತ್ತು ಸೆಷನ್‌ಗಳನ್ನು ಗುರುತಿಸಲು ಗೂಗಲ್ ಅನಾಲಿಟಿಕ್ಸ್ _ga ಮತ್ತು _ga_<ಆಸ್ತಿ> ನಂತಹ ಫಸ್ಟ್-ಪಾರ್ಟಿ ಕುಕಿಗಳನ್ನು ಸೆಟ್ ಮಾಡುತ್ತದೆ. ನೀವು ನಿರಾಕರಿಸಿದರೆ ಅಥವಾ ಒಪ್ಪಿಗೆ ಹಿಂಪಡೆದರೆ ಅವು ಸೆಟ್ ಆಗುವುದಿಲ್ಲ.",
        },
      },
      {
        term: { en: "Maps", kn: "ನಕ್ಷೆಗಳು" },
        description: {
          en: "The Google Map on the home and contact pages loads only when you choose “Load map”. Until then, no request is sent to Google Maps.",
          kn: "ಮುಖಪುಟ ಮತ್ತು ಸಂಪರ್ಕ ಪುಟಗಳಲ್ಲಿರುವ ಗೂಗಲ್ ನಕ್ಷೆ ನೀವು “ನಕ್ಷೆ ಲೋಡ್ ಮಾಡಿ” ಆಯ್ಕೆ ಮಾಡಿದಾಗ ಮಾತ್ರ ಲೋಡ್ ಆಗುತ್ತದೆ. ಅಲ್ಲಿಯವರೆಗೆ ಗೂಗಲ್ ಮ್ಯಾಪ್ಸ್‌ಗೆ ಯಾವುದೇ ವಿನಂತಿ ಹೋಗುವುದಿಲ್ಲ.",
        },
      },
      {
        term: { en: "Advertising", kn: "ಜಾಹೀರಾತು" },
        description: {
          en: "We do not enable advertising, remarketing or advertising personalisation tags. Advertising consent signals are denied.",
          kn: "ನಾವು ಜಾಹೀರಾತು, ರೀಮಾರ್ಕೆಟಿಂಗ್ ಅಥವಾ ಜಾಹೀರಾತು ವೈಯಕ್ತೀಕರಣ ಟ್ಯಾಗ್‌ಗಳನ್ನು ಸಕ್ರಿಯಗೊಳಿಸುವುದಿಲ್ಲ. ಜಾಹೀರಾತು ಒಪ್ಪಿಗೆ ಸಂಕೇತಗಳನ್ನು ನಿರಾಕರಿಸಲಾಗಿದೆ.",
        },
      },
      {
        term: { en: "Fonts", kn: "ಫಾಂಟ್‌ಗಳು" },
        description: {
          en: "Web fonts are served from this website, not from a third-party font service.",
          kn: "ವೆಬ್ ಫಾಂಟ್‌ಗಳನ್ನು ಈ ವೆಬ್‌ಸೈಟ್‌ನಿಂದಲೇ ನೀಡಲಾಗುತ್ತದೆ, ಬಾಹ್ಯ ಫಾಂಟ್ ಸೇವೆಯಿಂದಲ್ಲ.",
        },
      },
    ],
  },
  {
    id: "consent",
    heading: {
      en: "Your consent and how to withdraw it",
      kn: "ನಿಮ್ಮ ಒಪ್ಪಿಗೆ ಮತ್ತು ಅದನ್ನು ಹಿಂಪಡೆಯುವ ವಿಧಾನ",
    },
    paragraphs: [
      {
        en: "Analytics stays off until you choose “Accept analytics”. You can withdraw at any time using “Cookie preferences” in the footer. Withdrawal takes effect immediately: the page reloads without the analytics tag, the consent signal is set to denied, and the analytics cookies we can access are deleted.",
        kn: "ನೀವು “ಅನಾಲಿಟಿಕ್ಸ್ ಒಪ್ಪಿಕೊಳ್ಳಿ” ಆಯ್ಕೆ ಮಾಡುವವರೆಗೆ ಅನಾಲಿಟಿಕ್ಸ್ ಆಫ್ ಆಗಿರುತ್ತದೆ. ಕೆಳಭಾಗದಲ್ಲಿರುವ “ಕುಕಿ ಆದ್ಯತೆಗಳು” ಬಳಸಿ ಯಾವಾಗ ಬೇಕಾದರೂ ಒಪ್ಪಿಗೆ ಹಿಂಪಡೆಯಬಹುದು. ಹಿಂಪಡೆಯುವಿಕೆ ತಕ್ಷಣ ಜಾರಿಗೆ ಬರುತ್ತದೆ: ಪುಟವು ಅನಾಲಿಟಿಕ್ಸ್ ಟ್ಯಾಗ್ ಇಲ್ಲದೆ ಮತ್ತೆ ಲೋಡ್ ಆಗುತ್ತದೆ, ಒಪ್ಪಿಗೆ ಸಂಕೇತ ನಿರಾಕರಿಸಲ್ಪಡುತ್ತದೆ ಮತ್ತು ನಮಗೆ ಪ್ರವೇಶವಿರುವ ಅನಾಲಿಟಿಕ್ಸ್ ಕುಕಿಗಳನ್ನು ಅಳಿಸಲಾಗುತ್ತದೆ.",
      },
      {
        en: "Declining or withdrawing never limits access to any part of this website or to hospital services.",
        kn: "ನಿರಾಕರಿಸುವುದು ಅಥವಾ ಹಿಂಪಡೆಯುವುದು ಈ ವೆಬ್‌ಸೈಟ್‌ನ ಯಾವುದೇ ಭಾಗಕ್ಕೆ ಅಥವಾ ಆಸ್ಪತ್ರೆಯ ಸೇವೆಗಳಿಗೆ ಪ್ರವೇಶವನ್ನು ಎಂದಿಗೂ ಮಿತಿಗೊಳಿಸುವುದಿಲ್ಲ.",
      },
    ],
  },
  {
    id: "sharing",
    heading: {
      en: "Sharing and processing outside India",
      kn: "ಹಂಚಿಕೆ ಮತ್ತು ಭಾರತದ ಹೊರಗಿನ ಪ್ರಕ್ರಿಯೆ",
    },
    paragraphs: [
      {
        en: "Analytics data is processed by Google, which may process it on servers outside India. We do not sell personal data. We share enquiry information only with the staff who need it to respond, with service providers such as WhatsApp (Meta) when you choose to send a message through it, and where the law requires it.",
        kn: "ಅನಾಲಿಟಿಕ್ಸ್ ಮಾಹಿತಿಯನ್ನು ಗೂಗಲ್ ಪ್ರಕ್ರಿಯೆಗೊಳಿಸುತ್ತದೆ; ಅದು ಭಾರತದ ಹೊರಗಿನ ಸರ್ವರ್‌ಗಳಲ್ಲಿ ಪ್ರಕ್ರಿಯೆಗೊಳಿಸಬಹುದು. ನಾವು ವೈಯಕ್ತಿಕ ಮಾಹಿತಿಯನ್ನು ಮಾರಾಟ ಮಾಡುವುದಿಲ್ಲ. ವಿಚಾರಣಾ ಮಾಹಿತಿಯನ್ನು ಉತ್ತರಿಸಲು ಅಗತ್ಯವಿರುವ ಸಿಬ್ಬಂದಿಗೆ, ನೀವು ಸಂದೇಶ ಕಳುಹಿಸಲು ಆಯ್ಕೆಮಾಡಿದಾಗ ವಾಟ್ಸಾಪ್ (ಮೆಟಾ) ನಂತಹ ಸೇವಾ ಪೂರೈಕೆದಾರರಿಗೆ ಮತ್ತು ಕಾನೂನು ಕಡ್ಡಾಯಪಡಿಸಿದಾಗ ಮಾತ್ರ ಹಂಚಿಕೊಳ್ಳುತ್ತೇವೆ.",
      },
    ],
  },
  {
    id: "retention",
    heading: { en: "How long we keep data", kn: "ಮಾಹಿತಿಯನ್ನು ಎಷ್ಟು ಕಾಲ ಇಡುತ್ತೇವೆ" },
    paragraphs: [
      {
        en: "Analytics data is kept for the retention period configured for our Google Analytics property, after which it is deleted or aggregated. Appointment messages are kept only as long as needed to respond and for related follow-up, then removed in line with hospital record-keeping requirements and applicable law.",
        kn: "ನಮ್ಮ ಗೂಗಲ್ ಅನಾಲಿಟಿಕ್ಸ್ ಆಸ್ತಿಗೆ ಸೆಟ್ ಮಾಡಿರುವ ಧಾರಣ ಅವಧಿಯವರೆಗೆ ಅನಾಲಿಟಿಕ್ಸ್ ಮಾಹಿತಿಯನ್ನು ಇಡಲಾಗುತ್ತದೆ; ನಂತರ ಅದನ್ನು ಅಳಿಸಲಾಗುತ್ತದೆ ಅಥವಾ ಸಂಕ್ಷೇಪಿಸಲಾಗುತ್ತದೆ. ಅಪಾಯಿಂಟ್‌ಮೆಂಟ್ ಸಂದೇಶಗಳನ್ನು ಉತ್ತರಿಸಲು ಮತ್ತು ಸಂಬಂಧಿತ ಅನುಸರಣೆಗೆ ಅಗತ್ಯವಿರುವಷ್ಟು ಕಾಲ ಮಾತ್ರ ಇಡಲಾಗುತ್ತದೆ; ನಂತರ ಆಸ್ಪತ್ರೆಯ ದಾಖಲೆ ನಿರ್ವಹಣಾ ಅಗತ್ಯಗಳು ಮತ್ತು ಅನ್ವಯವಾಗುವ ಕಾನೂನಿಗೆ ಅನುಗುಣವಾಗಿ ತೆಗೆದುಹಾಕಲಾಗುತ್ತದೆ.",
      },
    ],
  },
  {
    id: "rights",
    heading: { en: "Your rights", kn: "ನಿಮ್ಮ ಹಕ್ಕುಗಳು" },
    paragraphs: [
      {
        en: "Under the Digital Personal Data Protection Act, 2023 you may ask for: a summary of the personal data we process about you and the way it is processed; correction or completion of inaccurate or incomplete data; erasure of data that is no longer needed; nomination of another person to exercise your rights in the event of death or incapacity; and grievance redressal.",
        kn: "ಡಿಜಿಟಲ್ ವೈಯಕ್ತಿಕ ದತ್ತಾಂಶ ಸಂರಕ್ಷಣಾ ಅಧಿನಿಯಮ, 2023 ರ ಅಡಿಯಲ್ಲಿ ನೀವು ಈ ಕೆಳಗಿನವುಗಳನ್ನು ಕೇಳಬಹುದು: ನಿಮ್ಮ ಬಗ್ಗೆ ನಾವು ಪ್ರಕ್ರಿಯೆಗೊಳಿಸುವ ವೈಯಕ್ತಿಕ ಮಾಹಿತಿಯ ಸಾರಾಂಶ ಮತ್ತು ಅದನ್ನು ಪ್ರಕ್ರಿಯೆಗೊಳಿಸುವ ವಿಧಾನ; ತಪ್ಪಾದ ಅಥವಾ ಅಪೂರ್ಣ ಮಾಹಿತಿಯ ತಿದ್ದುಪಡಿ ಅಥವಾ ಪೂರ್ಣಗೊಳಿಸುವಿಕೆ; ಇನ್ನು ಅಗತ್ಯವಿಲ್ಲದ ಮಾಹಿತಿಯ ಅಳಿಸುವಿಕೆ; ಮರಣ ಅಥವಾ ಅಸಮರ್ಥತೆಯ ಸಂದರ್ಭದಲ್ಲಿ ನಿಮ್ಮ ಹಕ್ಕುಗಳನ್ನು ಚಲಾಯಿಸಲು ಇನ್ನೊಬ್ಬ ವ್ಯಕ್ತಿಯನ್ನು ನಾಮನಿರ್ದೇಶನ ಮಾಡುವುದು; ಮತ್ತು ದೂರು ಪರಿಹಾರ.",
      },
      {
        en: "Write to us using the contact details in this notice. We may need to verify your identity before acting on a request.",
        kn: "ಈ ಸೂಚನೆಯಲ್ಲಿರುವ ಸಂಪರ್ಕ ವಿವರಗಳನ್ನು ಬಳಸಿ ನಮಗೆ ಬರೆಯಿರಿ. ವಿನಂತಿಯ ಮೇಲೆ ಕ್ರಮ ತೆಗೆದುಕೊಳ್ಳುವ ಮೊದಲು ನಿಮ್ಮ ಗುರುತನ್ನು ಪರಿಶೀಲಿಸುವ ಅಗತ್ಯವಿರಬಹುದು.",
      },
    ],
  },
  {
    id: "grievance",
    heading: { en: "Grievance Officer", kn: "ದೂರು ನಿವಾರಣಾಧಿಕಾರಿ" },
    paragraphs: [
      {
        en: "Grievance Officer, Hospital Administration, Healing Hands Multispeciality Hospital, Punekar Towers, New Naubagh Road, Behind Central Bus Stand, Vijayapura, Karnataka 586101. Email: healinghandshospital20@gmail.com. Phone: 08352-352583. Please write “Privacy request” in the subject line.",
        kn: "ದೂರು ನಿವಾರಣಾಧಿಕಾರಿ, ಆಸ್ಪತ್ರೆ ಆಡಳಿತ, ಹೀಲಿಂಗ್ ಹ್ಯಾಂಡ್ಸ್ ಮಲ್ಟಿಸ್ಪೆಷಾಲಿಟಿ ಆಸ್ಪತ್ರೆ, ಪುಣೇಕರ್ ಟವರ್ಸ್, ನ್ಯೂ ನೌಬಾಗ್ ರಸ್ತೆ, ಸೆಂಟ್ರಲ್ ಬಸ್ ನಿಲ್ದಾಣದ ಹಿಂದೆ, ವಿಜಯಪುರ, ಕರ್ನಾಟಕ 586101. ಇಮೇಲ್: healinghandshospital20@gmail.com. ದೂರವಾಣಿ: 08352-352583. ವಿಷಯ ಸಾಲಿನಲ್ಲಿ “ಗೌಪ್ಯತಾ ವಿನಂತಿ” ಎಂದು ಬರೆಯಿರಿ.",
      },
      {
        en: "We aim to respond within the timelines required by law. If your complaint is not resolved, you may approach the Data Protection Board of India.",
        kn: "ಕಾನೂನು ನಿಗದಿಪಡಿಸಿದ ಸಮಯದೊಳಗೆ ಉತ್ತರಿಸಲು ನಾವು ಪ್ರಯತ್ನಿಸುತ್ತೇವೆ. ನಿಮ್ಮ ದೂರು ಪರಿಹಾರವಾಗದಿದ್ದರೆ, ನೀವು ಭಾರತದ ಡೇಟಾ ಸಂರಕ್ಷಣಾ ಮಂಡಳಿಯನ್ನು ಸಂಪರ್ಕಿಸಬಹುದು.",
      },
    ],
  },
  {
    id: "children",
    heading: { en: "Children's data", kn: "ಮಕ್ಕಳ ಮಾಹಿತಿ" },
    paragraphs: [
      {
        en: "This website is not directed at children. We do not knowingly collect personal data of children. If you believe a child's personal data has been provided to us through this website, contact us and we will delete it.",
        kn: "ಈ ವೆಬ್‌ಸೈಟ್ ಮಕ್ಕಳಿಗೆ ಉದ್ದೇಶಿಸಿಲ್ಲ. ಮಕ್ಕಳ ವೈಯಕ್ತಿಕ ಮಾಹಿತಿಯನ್ನು ನಾವು ಉದ್ದೇಶಪೂರ್ವಕವಾಗಿ ಸಂಗ್ರಹಿಸುವುದಿಲ್ಲ. ಈ ವೆಬ್‌ಸೈಟ್ ಮೂಲಕ ಮಗುವಿನ ವೈಯಕ್ತಿಕ ಮಾಹಿತಿ ನಮಗೆ ನೀಡಲಾಗಿದೆ ಎಂದು ನೀವು ಭಾವಿಸಿದರೆ, ನಮ್ಮನ್ನು ಸಂಪರ್ಕಿಸಿ; ನಾವು ಅದನ್ನು ಅಳಿಸುತ್ತೇವೆ.",
      },
    ],
  },
  {
    id: "changes",
    heading: { en: "Changes to this notice", kn: "ಈ ಸೂಚನೆಯ ಬದಲಾವಣೆಗಳು" },
    paragraphs: [
      {
        en: "We may update this notice when our practices change. The date at the top shows the current version. If a change affects what you have consented to, we will ask for your choice again before applying it.",
        kn: "ನಮ್ಮ ಕಾರ್ಯವಿಧಾನಗಳು ಬದಲಾದಾಗ ಈ ಸೂಚನೆಯನ್ನು ನವೀಕರಿಸಬಹುದು. ಮೇಲಿನ ದಿನಾಂಕ ಪ್ರಸ್ತುತ ಆವೃತ್ತಿಯನ್ನು ತೋರಿಸುತ್ತದೆ. ನೀವು ಒಪ್ಪಿಗೆ ನೀಡಿದ ವಿಷಯಕ್ಕೆ ಬದಲಾವಣೆ ಪರಿಣಾಮ ಬೀರಿದರೆ, ಅದನ್ನು ಜಾರಿಗೊಳಿಸುವ ಮೊದಲು ನಾವು ಮತ್ತೆ ನಿಮ್ಮ ಆಯ್ಕೆಯನ್ನು ಕೇಳುತ್ತೇವೆ.",
      },
    ],
  },
  {
    id: "medical-information",
    heading: { en: "Medical information", kn: "ವೈದ್ಯಕೀಯ ಮಾಹಿತಿ" },
    paragraphs: [
      {
        en: "Medical information on this website is for patient education only and does not replace a consultation with a qualified clinician. It is not medical advice for your individual condition.",
        kn: "ಈ ವೆಬ್‌ಸೈಟ್‌ನಲ್ಲಿನ ವೈದ್ಯಕೀಯ ಮಾಹಿತಿ ರೋಗಿ ಶಿಕ್ಷಣಕ್ಕಾಗಿ ಮಾತ್ರ ಮತ್ತು ಅರ್ಹ ವೈದ್ಯರ ಸಮಾಲೋಚನೆಗೆ ಪರ್ಯಾಯವಲ್ಲ. ಇದು ನಿಮ್ಮ ವೈಯಕ್ತಿಕ ಸ್ಥಿತಿಗೆ ವೈದ್ಯಕೀಯ ಸಲಹೆಯಲ್ಲ.",
      },
    ],
  },
];
