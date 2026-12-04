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
  "/assets/optimized/surgery/hh-004-minimally-invasive-surgery-262w.webp": image(262, 185, [
    "/assets/optimized/surgery/hh-004-minimally-invasive-surgery-262w.webp 262w",
  ]),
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
};

export const OPTIMIZED_LOGO = "/assets/optimized/icons/hh-logo-400w.png";
export const OPTIMIZED_LOGO_SRCSET =
  "/assets/optimized/icons/hh-logo-400w.png 400w, /assets/optimized/icons/hh-logo-800w.png 800w";
export const OPTIMIZED_FALLBACK = "/assets/optimized/hospital/hh-hospital-image-1081w.webp";
