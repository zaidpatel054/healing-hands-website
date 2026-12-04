import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { HOSPITAL_CONFIG } from "../../config/hospital";

interface SeoHeadProps {
  title: string;
  description: string;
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

export function SeoHead({ title, description }: SeoHeadProps) {
  const { pathname } = useLocation();

  useEffect(() => {
    document.title = title;
    upsertMeta('meta[name="description"]', "name", "description", description);
    upsertMeta('meta[property="og:title"]', "property", "og:title", title);
    upsertMeta('meta[property="og:description"]', "property", "og:description", description);

    const origin = window.location.origin;
    const canonicalUrl = `${origin}${pathname}`;

    let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.setAttribute("rel", "canonical");
      document.head.appendChild(canonical);
    }
    canonical.setAttribute("href", canonicalUrl);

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
  }, [title, description, pathname]);

  return null;
}
