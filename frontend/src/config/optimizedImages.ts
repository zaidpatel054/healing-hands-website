export interface OptimizedImageMetadata {
  width: number;
  height: number;
  srcSet: string;
  sizes: string;
}

const image = (
  width: number,
  height: number,
  variants: string[],
  sizes = "(max-width: 768px) 100vw, 33vw",
): OptimizedImageMetadata => ({
  width,
  height,
  srcSet: variants.join(", "),
  sizes,
});

export const OPTIMIZED_IMAGE_METADATA: Record<string, OptimizedImageMetadata> = {
  "/assets/optimized/hospital/hospital-care-local-1081w.webp": image(
    1081,
    912,
    [
      "/assets/optimized/hospital/hospital-care-local-400w.webp 400w",
      "/assets/optimized/hospital/hospital-care-local-800w.webp 800w",
      "/assets/optimized/hospital/hospital-care-local-1081w.webp 1081w",
    ],
    "(max-width: 1024px) 100vw, 50vw",
  ),
  "/assets/optimized/doctors/doctor-portrait-concept-1024w.webp": image(
    1024,
    1536,
    [
      "/assets/optimized/doctors/doctor-portrait-concept-400w.webp 400w",
      "/assets/optimized/doctors/doctor-portrait-concept-800w.webp 800w",
      "/assets/optimized/doctors/doctor-portrait-concept-1024w.webp 1024w",
    ],
  ),
  "/assets/optimized/surgery/hh-003-laparoscopic-surgery-294w.webp": image(294, 185, [
    "/assets/optimized/surgery/hh-003-laparoscopic-surgery-294w.webp 294w",
  ]),
  "/assets/optimized/laser-proctology/laser-hero-1672w.webp": image(
    1672,
    941,
    [
      "/assets/optimized/laser-proctology/laser-hero-400w.webp 400w",
      "/assets/optimized/laser-proctology/laser-hero-720w.webp 720w",
      "/assets/optimized/laser-proctology/laser-hero-800w.webp 800w",
      "/assets/optimized/laser-proctology/laser-hero-1200w.webp 1200w",
      "/assets/optimized/laser-proctology/laser-hero-1672w.webp 1672w",
    ],
    "(max-width: 1024px) 100vw, 50vw",
  ),
  "/assets/optimized/hospital/hh-009-general-surgery-consultation-328w.webp": image(328, 158, [
    "/assets/optimized/hospital/hh-009-general-surgery-consultation-328w.webp 328w",
  ]),
  "/assets/optimized/hospital/hh-010-gynaecology-consultation-319w.webp": image(319, 158, [
    "/assets/optimized/hospital/hh-010-gynaecology-consultation-319w.webp 319w",
  ]),
  "/assets/optimized/hospital/hh-012-orthopaedics-joint-care-291w.webp": image(291, 145, [
    "/assets/optimized/hospital/hh-012-orthopaedics-joint-care-291w.webp 291w",
  ]),
  "/assets/optimized/hospital/hh-014-general-medicine-consultation-327w.webp": image(327, 145, [
    "/assets/optimized/hospital/hh-014-general-medicine-consultation-327w.webp 327w",
  ]),
  "/assets/optimized/hospital/hh-015-paediatrics-child-care-320w.webp": image(320, 145, [
    "/assets/optimized/hospital/hh-015-paediatrics-child-care-320w.webp 320w",
  ]),
  "/assets/optimized/hospital/hh-016-oncosurgery-consultation-294w.webp": image(294, 155, [
    "/assets/optimized/hospital/hh-016-oncosurgery-consultation-294w.webp 294w",
  ]),
  "/assets/optimized/facilities/hh-017-modular-operation-theatre-279w.webp": image(279, 155, [
    "/assets/optimized/facilities/hh-017-modular-operation-theatre-279w.webp 279w",
  ]),
  "/assets/optimized/facilities/hh-018-intensive-care-unit-298w.webp": image(298, 155, [
    "/assets/optimized/facilities/hh-018-intensive-care-unit-298w.webp 298w",
  ]),
  "/assets/optimized/facilities/hh-019-emergency-care-306w.webp": image(306, 155, [
    "/assets/optimized/facilities/hh-019-emergency-care-306w.webp 306w",
  ]),
  "/assets/optimized/facilities/hh-020-labour-ward-320w.webp": image(320, 155, [
    "/assets/optimized/facilities/hh-020-labour-ward-320w.webp 320w",
  ]),
  "/assets/optimized/facilities/hh-021-inpatient-patient-room-263w.webp": image(263, 153, [
    "/assets/optimized/facilities/hh-021-inpatient-patient-room-263w.webp 263w",
  ]),
  "/assets/optimized/facilities/hh-024-laboratory-diagnostics-248w.webp": image(248, 153, [
    "/assets/optimized/facilities/hh-024-laboratory-diagnostics-248w.webp 248w",
  ]),
  // General Surgery page — hero and condition illustrations
  "/assets/optimized/general-surgery/hh-gs-hero-1672w.webp": image(
    1672,
    941,
    [
      "/assets/optimized/general-surgery/hh-gs-hero-400w.webp 400w",
      "/assets/optimized/general-surgery/hh-gs-hero-800w.webp 800w",
      "/assets/optimized/general-surgery/hh-gs-hero-1200w.webp 1200w",
      "/assets/optimized/general-surgery/hh-gs-hero-1672w.webp 1672w",
    ],
    "(max-width: 1024px) 100vw, 48vw",
  ),
  "/assets/optimized/general-surgery/hh-gs-gallbladder-stone-1672w.webp": image(
    1672,
    941,
    [
      "/assets/optimized/general-surgery/hh-gs-gallbladder-stone-400w.webp 400w",
      "/assets/optimized/general-surgery/hh-gs-gallbladder-stone-800w.webp 800w",
      "/assets/optimized/general-surgery/hh-gs-gallbladder-stone-1200w.webp 1200w",
      "/assets/optimized/general-surgery/hh-gs-gallbladder-stone-1672w.webp 1672w",
    ],
    "(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 400px",
  ),
  "/assets/optimized/general-surgery/hh-gs-hernia-1672w.webp": image(
    1672,
    941,
    [
      "/assets/optimized/general-surgery/hh-gs-hernia-400w.webp 400w",
      "/assets/optimized/general-surgery/hh-gs-hernia-800w.webp 800w",
      "/assets/optimized/general-surgery/hh-gs-hernia-1200w.webp 1200w",
      "/assets/optimized/general-surgery/hh-gs-hernia-1672w.webp 1672w",
    ],
    "(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 400px",
  ),
  "/assets/optimized/general-surgery/hh-gs-appendix-1672w.webp": image(
    1672,
    941,
    [
      "/assets/optimized/general-surgery/hh-gs-appendix-400w.webp 400w",
      "/assets/optimized/general-surgery/hh-gs-appendix-800w.webp 800w",
      "/assets/optimized/general-surgery/hh-gs-appendix-1200w.webp 1200w",
      "/assets/optimized/general-surgery/hh-gs-appendix-1672w.webp 1672w",
    ],
    "(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 400px",
  ),
  "/assets/optimized/general-surgery/hh-gs-cyst-1672w.webp": image(
    1672,
    941,
    [
      "/assets/optimized/general-surgery/hh-gs-cyst-400w.webp 400w",
      "/assets/optimized/general-surgery/hh-gs-cyst-800w.webp 800w",
      "/assets/optimized/general-surgery/hh-gs-cyst-1200w.webp 1200w",
      "/assets/optimized/general-surgery/hh-gs-cyst-1672w.webp 1672w",
    ],
    "(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 400px",
  ),
  "/assets/optimized/gynaecology/hh-gyn-hero-1672w.webp": image(
    1672,
    941,
    [
      "/assets/optimized/gynaecology/hh-gyn-hero-400w.webp 400w",
      "/assets/optimized/gynaecology/hh-gyn-hero-800w.webp 800w",
      "/assets/optimized/gynaecology/hh-gyn-hero-1200w.webp 1200w",
      "/assets/optimized/gynaecology/hh-gyn-hero-1672w.webp 1672w",
    ],
    "(max-width: 1024px) 100vw, 48vw",
  ),
  "/assets/optimized/gynaecology/hh-gyn-menstrual-bleeding-1672w.webp": image(
    1672,
    941,
    [
      "/assets/optimized/gynaecology/hh-gyn-menstrual-bleeding-400w.webp 400w",
      "/assets/optimized/gynaecology/hh-gyn-menstrual-bleeding-800w.webp 800w",
      "/assets/optimized/gynaecology/hh-gyn-menstrual-bleeding-1200w.webp 1200w",
      "/assets/optimized/gynaecology/hh-gyn-menstrual-bleeding-1672w.webp 1672w",
    ],
    "(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 400px",
  ),
  "/assets/optimized/gynaecology/hh-gyn-pcos-1672w.webp": image(
    1672,
    941,
    [
      "/assets/optimized/gynaecology/hh-gyn-pcos-400w.webp 400w",
      "/assets/optimized/gynaecology/hh-gyn-pcos-800w.webp 800w",
      "/assets/optimized/gynaecology/hh-gyn-pcos-1200w.webp 1200w",
      "/assets/optimized/gynaecology/hh-gyn-pcos-1672w.webp 1672w",
    ],
    "(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 400px",
  ),
  "/assets/optimized/gynaecology/hh-gyn-fibroids-1672w.webp": image(
    1672,
    941,
    [
      "/assets/optimized/gynaecology/hh-gyn-fibroids-400w.webp 400w",
      "/assets/optimized/gynaecology/hh-gyn-fibroids-800w.webp 800w",
      "/assets/optimized/gynaecology/hh-gyn-fibroids-1200w.webp 1200w",
      "/assets/optimized/gynaecology/hh-gyn-fibroids-1672w.webp 1672w",
    ],
    "(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 400px",
  ),
  "/assets/optimized/gynaecology/hh-gyn-ovarian-cyst-1672w.webp": image(
    1672,
    941,
    [
      "/assets/optimized/gynaecology/hh-gyn-ovarian-cyst-400w.webp 400w",
      "/assets/optimized/gynaecology/hh-gyn-ovarian-cyst-800w.webp 800w",
      "/assets/optimized/gynaecology/hh-gyn-ovarian-cyst-1200w.webp 1200w",
      "/assets/optimized/gynaecology/hh-gyn-ovarian-cyst-1672w.webp 1672w",
    ],
    "(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 400px",
  ),
  "/assets/optimized/gynaecology/hh-gyn-endometriosis-1672w.webp": image(
    1672,
    941,
    [
      "/assets/optimized/gynaecology/hh-gyn-endometriosis-400w.webp 400w",
      "/assets/optimized/gynaecology/hh-gyn-endometriosis-800w.webp 800w",
      "/assets/optimized/gynaecology/hh-gyn-endometriosis-1200w.webp 1200w",
      "/assets/optimized/gynaecology/hh-gyn-endometriosis-1672w.webp 1672w",
    ],
    "(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 400px",
  ),
  "/assets/optimized/gynaecology/hh-gyn-antenatal-care-1672w.webp": image(
    1672,
    941,
    [
      "/assets/optimized/gynaecology/hh-gyn-antenatal-care-400w.webp 400w",
      "/assets/optimized/gynaecology/hh-gyn-antenatal-care-800w.webp 800w",
      "/assets/optimized/gynaecology/hh-gyn-antenatal-care-1200w.webp 1200w",
      "/assets/optimized/gynaecology/hh-gyn-antenatal-care-1672w.webp 1672w",
    ],
    "(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 400px",
  ),
  // Existing proctology illustrations reused from the Laser Surgery & Proctology page
  "/assets/optimized/illustrations/hh-005-piles-haemorrhoids-illustration-264w.jpg": image(
    264,
    185,
    ["/assets/optimized/illustrations/hh-005-piles-haemorrhoids-illustration-264w.jpg 264w"],
    "(max-width: 768px) 100vw, 264px",
  ),
  "/assets/optimized/illustrations/hh-006-anal-fissure-illustration-294w.jpg": image(
    294,
    158,
    ["/assets/optimized/illustrations/hh-006-anal-fissure-illustration-294w.jpg 294w"],
    "(max-width: 768px) 100vw, 294px",
  ),
  "/assets/optimized/illustrations/hh-007-anal-fistula-illustration-290w.jpg": image(
    290,
    158,
    ["/assets/optimized/illustrations/hh-007-anal-fistula-illustration-290w.jpg 290w"],
    "(max-width: 768px) 100vw, 290px",
  ),
  "/assets/optimized/illustrations/hh-008-pilonidal-sinus-illustration-267w.jpg": image(
    267,
    158,
    ["/assets/optimized/illustrations/hh-008-pilonidal-sinus-illustration-267w.jpg 267w"],
    "(max-width: 768px) 100vw, 267px",
  ),
};

export const OPTIMIZED_LOGO = "/assets/optimized/icons/hh-logo-400w.png";
export const OPTIMIZED_LOGO_SRCSET =
  "/assets/optimized/icons/hh-logo-96w.png 96w, /assets/optimized/icons/hh-logo-160w.png 160w, /assets/optimized/icons/hh-logo-400w.png 400w";
export const OPTIMIZED_FALLBACK = "/assets/optimized/hospital/hh-hospital-image-1081w.webp";
