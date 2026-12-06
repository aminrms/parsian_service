import type { Metadata } from "next";
import { site } from "./site";

export const origin = process.env.SITE_URL ? new URL(process.env.SITE_URL).origin : undefined;

export function pageMetadata(title: string, description: string, path: string): Metadata {
  return {
    title,
    description,
    ...(origin && { alternates: { canonical: path } }),
    openGraph: {
      type: "website",
      locale: "fa_IR",
      siteName: site.name,
      title,
      description,
      ...(origin && {
        url: path,
        images: [{ url: "/images/social.jpg", width: 1200, height: 630, alt: "لوازم خانگی و تعمیرکار پارسیان سرویس" }],
      }),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      ...(origin && { images: ["/images/social.jpg"] }),
    },
  };
}

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: site.name,
    telephone: "+989368493399",
    areaServed: { "@type": "AdministrativeArea", name: "استان البرز" },
    contactPoint: { "@type": "ContactPoint", telephone: "+989368493399", contactType: "customer service", availableLanguage: "fa" },
    ...(origin && { url: origin, "@id": `${origin}/#business` }),
  };
}
