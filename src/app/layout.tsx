import type { Metadata } from "next";
import { Bricolage_Grotesque, Instrument_Sans, Instrument_Serif, IBM_Plex_Mono } from "next/font/google";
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

const serif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: "italic",
  variable: "--font-serif",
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
  title: "coding.in — Website, Booking, dan Otomasi WhatsApp untuk Bisnis",
  description:
    "Studio perangkat lunak independen di Jakarta. Asisten AI WhatsApp, booking online, website perusahaan, dan laporan otomatis untuk klinik, percetakan, katering, distributor, dan bisnis jasa.",
  keywords: [
    "jasa pembuatan website Jakarta",
    "chatbot AI WhatsApp",
    "sistem booking online klinik",
    "otomasi WhatsApp bisnis",
    "dashboard laporan otomatis",
    "coding.in",
  ],
  authors: [{ name: "Rizqi Nur Andi Putra" }],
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
  robots: { index: true, follow: true },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "coding.in",
  url: siteUrl,
  telephone: "+62-851-1753-1567",
  email: "rizqinurandiputra1@gmail.com",
  founder: { "@type": "Person", name: "Rizqi Nur Andi Putra" },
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
    <html lang="id" className={`${bricolage.variable} ${instrument.variable} ${serif.variable} ${mono.variable}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
