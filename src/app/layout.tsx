import type { Metadata } from "next";
import { Bricolage_Grotesque, Instrument_Sans, IBM_Plex_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import Script from "next/script";
import "./globals.css";

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  weight: ["400", "600", "700", "800"],
  variable: "--font-display",
  display: "swap",
});

const instrument = Instrument_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-body",
  display: "swap",
});

const mono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

const siteUrl = "https://codingin-ten.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "coding.in — Website, Booking, dan Otomasi WhatsApp untuk Bisnis",
    template: "%s | coding.in",
  },
  alternates: { canonical: "/" },
  description:
    "Studio perangkat lunak independen di Jakarta. Asisten AI WhatsApp, booking online, website perusahaan, dan laporan otomatis untuk klinik, percetakan, katering, distributor, dan bisnis jasa.",
  keywords: [
    "jasa pembuatan website Jakarta",
    "chatbot AI WhatsApp",
    "sistem booking online klinik",
    "otomasi WhatsApp bisnis",
    "dashboard laporan otomatis",
    "website klinik",
    "booking online klinik",
    "asisten AI WhatsApp",
    "jasa website perusahaan",
    "CRM WhatsApp",
    "coding.in",
  ],
  authors: [{ name: "coding.in" }],
  openGraph: {
    title: "coding.in — Satu masalah dulu. Baru sistemnya.",
    description:
      "Website, booking, dan otomasi WhatsApp untuk bisnis yang operasionalnya masih manual.",
    url: siteUrl,
    siteName: "coding.in",
    locale: "id_ID",
    type: "website",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "coding.in" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "coding.in — Satu masalah dulu. Baru sistemnya.",
    description:
      "Website, booking, dan otomasi WhatsApp untuk bisnis yang operasionalnya masih manual.",
    images: ["/og.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  category: "technology",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": ["Organization", "ProfessionalService"],
  "@id": `${siteUrl}/#organization`,
  name: "coding.in",
  url: siteUrl,
  logo: `${siteUrl}/icon.svg`,
  image: `${siteUrl}/og.png`,
  contactPoint: {
    "@type": "ContactPoint",
    telephone: "+62-851-1753-1567",
    contactType: "sales",
    availableLanguage: ["id"],
  },
  telephone: "+62-851-1753-1567",
  email: "rizqinurandiputra1@gmail.com",
    address: {
    "@type": "PostalAddress",
    addressLocality: "Jakarta Barat",
    addressRegion: "DKI Jakarta",
    addressCountry: "ID",
  },
  areaServed: ["Jakarta", "Bogor", "Depok", "Tangerang", "Bekasi", "Indonesia"],
  sameAs: ["https://www.tiktok.com/@coding.in_", "https://github.com/Thecaracter"],
  makesOffer: [
    "Asisten AI WhatsApp",
    "Sistem booking online",
    "Website perusahaan",
    "Dashboard laporan otomatis",
    "CRM pipeline sales",
    "Aplikasi internal",
    "Aplikasi mobile Android",
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" className={`${bricolage.variable} ${instrument.variable} ${mono.variable}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
        <Analytics />
        <SpeedInsights />
        {process.env.NEXT_PUBLIC_GA_ID ? (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${process.env.NEXT_PUBLIC_GA_ID}`}
              strategy="afterInteractive"
            />
            <Script id="ga4" strategy="afterInteractive">
              {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${process.env.NEXT_PUBLIC_GA_ID}');`}
            </Script>
          </>
        ) : null}
      </body>
    </html>
  );
}
