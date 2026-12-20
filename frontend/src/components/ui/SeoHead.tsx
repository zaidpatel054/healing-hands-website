import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { HOSPITAL_CONFIG } from "../../config/hospital";
import { SITE_ORIGIN } from "../../config/seo";

interface SeoHeadProps {
  title: string;
  description: string;
  /** Optional social share image. A root-relative path is resolved against the current origin. */
  image?: string;
  /** Optional page-specific JSON-LD (for example breadcrumbs or a physician profile). */
  structuredData?: Record<string, unknown> | Record<string, unknown>[];
  /**
   * Keeps the page out of search results. Used by the 404 page and by routes
   * that are switched off behind a feature flag.
   */
  noindex?: boolean;
}

function upsertMeta(selector: string, attrName: "name" | "property", attrValue: string, content: string) {
  let el = document.querySelector<HTMLMetaElement>(selector);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

export function SeoHead({
  title,
  description,
  image,
  structuredData: pageStructuredData,
  noindex = false,
}: SeoHeadProps) {
  const { pathname } = useLocation();

  useEffect(() => {
    document.title = title;
    upsertMeta('meta[name="description"]', "name", "description", description);
    upsertMeta('meta[property="og:title"]', "property", "og:title", title);
    upsertMeta('meta[property="og:description"]', "property", "og:description", description);

    // Always point canonical and social metadata at the production origin so
    // preview and alternate hosts do not create competing canonical URLs.
    const origin = SITE_ORIGIN;
    const canonicalUrl = `${origin}${pathname}`;

    const shareImage = image
      ? image.startsWith("http")
        ? image
        : `${origin}${image.startsWith("/") ? "" : "/"}${image}`
      : null;

    if (shareImage) {
      upsertMeta('meta[property="og:image"]', "property", "og:image", shareImage);
      upsertMeta(
        'meta[property="og:image:alt"]',
        "property",
        "og:image:alt",
        title
      );
    } else {
      document.querySelector('meta[property="og:image"]')?.remove();
      document.querySelector('meta[property="og:image:alt"]')?.remove();
    }

    let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.setAttribute("rel", "canonical");
      document.head.appendChild(canonical);
    }
    canonical.setAttribute("href", canonicalUrl);

    // Unpublished or missing pages must not be indexed, and must not advertise
    // a canonical URL that search engines should keep.
    if (noindex) {
      upsertMeta('meta[name="robots"]', "name", "robots", "noindex, follow");
      canonical.remove();
    } else {
      upsertMeta('meta[name="robots"]', "name", "robots", "index, follow");
    }

    // Structured data using verified hospital facts only
    const ldId = "hh-hospital-jsonld";
    let ldScript = document.getElementById(ldId) as HTMLScriptElement | null;
    if (!ldScript) {
      ldScript = document.createElement("script");
      ldScript.id = ldId;
      ldScript.type = "application/ld+json";
      document.head.appendChild(ldScript);
    }

    const structuredData = {
      "@context": "https://schema.org",
      "@type": "Hospital",
      name: HOSPITAL_CONFIG.name,
      url: origin,
      email: HOSPITAL_CONFIG.email,
      telephone: HOSPITAL_CONFIG.landlineDisplay,
      address: {
        "@type": "PostalAddress",
        streetAddress: `${HOSPITAL_CONFIG.addressLine1}, ${HOSPITAL_CONFIG.addressLine2}`,
        addressLocality: HOSPITAL_CONFIG.city,
        addressRegion: HOSPITAL_CONFIG.state,
        postalCode: HOSPITAL_CONFIG.postalCode,
        addressCountry: "IN",
      },
      medicalSpecialty: [
        "General Surgery",
        "Laparoscopic Surgery",
        "Proctology",
        "Gynaecology",
        "Orthopaedics",
        "General Medicine",
        "Paediatrics",
        "Oncologic Surgery",
      ],
    };

    ldScript.textContent = JSON.stringify(structuredData);

    // Page-specific structured data (breadcrumbs, physician profile, etc.)
    const pageLdId = "hh-page-jsonld";
    const existingPageLd = document.getElementById(pageLdId);
    if (pageStructuredData) {
      let pageLd = existingPageLd as HTMLScriptElement | null;
      if (!pageLd) {
        pageLd = document.createElement("script");
        pageLd.id = pageLdId;
        pageLd.type = "application/ld+json";
        document.head.appendChild(pageLd);
      }
      pageLd.textContent = JSON.stringify(pageStructuredData);
    } else if (existingPageLd) {
      existingPageLd.remove();
    }
  }, [title, description, image, pathname, pageStructuredData, noindex]);

  return null;
}
