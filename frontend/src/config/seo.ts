import seoData from "./seo.json";

export interface RouteSeo {
  title: string;
  description: string;
}

/**
 * Canonical, indexable route metadata shared by the React pages and the
 * build-time route shell generator (`scripts/generate-route-html.mjs`).
 * Each key is also the route's self-referencing canonical path.
 */
export const ROUTE_SEO: Record<string, RouteSeo> = seoData;

/** Origin used for canonical and social URLs in generated route shells. */
export const SITE_ORIGIN = "https://healinghandshospital.in";
