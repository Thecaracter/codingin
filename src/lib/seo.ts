import type { Metadata } from "next";
import type { SiteContent } from "./content";

export const SITE_URL = "https://codingin-ten.vercel.app";

function abs(path: string): string {
  if (!path) return `${SITE_URL}/og.png`;
  return path.startsWith("http") ? path : `${SITE_URL}${path.startsWith("/") ? "" : "/"}${path}`;
}

export function baseMetadata(content: SiteContent): Metadata {
  const seo = content.seo;
  return {
    metadataBase: new URL(SITE_URL),
    title: { default: seo.siteTitle, template: seo.titleTemplate || "%s | coding.in" },
    alternates: { canonical: "/", languages: { "id-ID": "/" } },
    description: seo.description,
    keywords: seo.keywords,
    authors: [{ name: seo.organization.name }],
    openGraph: {
      title: seo.ogTitle, description: seo.ogDescription, url: SITE_URL,
      siteName: seo.organization.name, locale: "id_ID", type: "website",
      images: [{ url: seo.ogImage || "/og.png", width: 1200, height: 630, alt: seo.organization.name }],
    },
    twitter: {
      card: seo.twitterCard, title: seo.ogTitle, description: seo.ogDescription,
      images: [seo.ogImage || "/og.png"],
    },
    robots: seo.robotsIndex
      ? { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 } }
      : { index: false, follow: false, googleBot: { index: false, follow: false } },
    category: "technology",
    verification: {
      ...(seo.googleVerification ? { google: seo.googleVerification } : {}),
      ...(seo.bingVerification ? { other: { "msvalidate.01": seo.bingVerification } } : {}),
    },
  };
}

export function pageMetadata(content: SiteContent, key: string, path: string): Metadata {
  const seo = content.seo;
  const page = seo.pages[key];
  if (!page) return {};
  const isHome = key === "home";
  const ogTitle = isHome ? seo.ogTitle : `${page.title} | ${seo.organization.name}`;
  const ogDesc = isHome ? seo.ogDescription : page.description;
  return {
    title: isHome ? { absolute: page.title } : page.title,
    description: page.description,
    keywords: page.keywords.length ? page.keywords : seo.keywords,
    alternates: { canonical: path, languages: { "id-ID": path } },
    openGraph: {
      title: ogTitle, description: ogDesc, url: `${SITE_URL}${path === "/" ? "" : path}`,
      siteName: seo.organization.name, locale: "id_ID", type: "website",
      images: [{ url: seo.ogImage || "/og.png", width: 1200, height: 630, alt: seo.organization.name }],
    },
    twitter: { card: seo.twitterCard, title: ogTitle, description: ogDesc, images: [seo.ogImage || "/og.png"] },
    robots: seo.robotsIndex
      ? { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 } }
      : { index: false, follow: false, googleBot: { index: false, follow: false } },
  };
}

export function organizationJsonLd(content: SiteContent) {
  const org = content.seo.organization;
  const phone = "+" + content.contact.whatsappNumber.replace(/^(\d{2})(\d{3})(\d{4})(\d+)$/, "$1-$2-$3-$4");
  return {
    "@context": "https://schema.org",
    "@type": ["Organization", "ProfessionalService"],
    "@id": `${SITE_URL}/#organization`,
    name: org.name,
    url: org.url || SITE_URL,
    logo: abs(org.logo),
    image: abs(content.seo.ogImage),
    contactPoint: { "@type": "ContactPoint", telephone: phone, contactType: "sales", availableLanguage: ["id"], url: `https://wa.me/${content.contact.whatsappNumber}` },
    telephone: phone,
    email: content.contact.email,
    address: { "@type": "PostalAddress", addressLocality: "Jakarta Barat", addressRegion: "DKI Jakarta", addressCountry: "ID" },
    areaServed: ["Jakarta", "Bogor", "Depok", "Tangerang", "Bekasi", "Indonesia"],
    sameAs: org.sameAs,
    knowsAbout: content.services.map((s) => s.title),
    makesOffer: content.services.map((s) => s.title),
  };
}
