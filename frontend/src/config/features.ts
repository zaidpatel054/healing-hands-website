/**
 * Launch feature flags.
 *
 * A speciality page that is still a template under development is switched
 * off here. While a page is off:
 *   - its detail route renders the 404 page (with a noindex robots meta),
 *   - it is removed from the header dropdown, footer, speciality directory,
 *     home page, doctor page and sitemap.
 *
 * Turn a page on only after its content, clinical accuracy, English + Kannada
 * copy and responsive layout have been reviewed. When a flag changes, keep
 * `public/sitemap.xml`, `src/config/seo.json` and the route-shell list in
 * `public/_redirects` in sync so only published routes return an indexable
 * HTML shell.
 */
export const SPECIALITY_PAGE_FLAGS = {
  "general-surgery": true,
  gynaecology: true,
  orthopaedics: false,
  "general-medicine": false,
  paediatrics: false,
  oncosurgery: false,
} as const satisfies Record<string, boolean>;

/**
 * A speciality is published only when its flag is explicitly `true`, so a new
 * entry added to the speciality data stays hidden until it is launched.
 */
export function isSpecialityPageEnabled(slug: string): boolean {
  return (SPECIALITY_PAGE_FLAGS as Record<string, boolean>)[slug] === true;
}
