import type { MetadataRoute } from "next";

const base = "https://codingin-ten.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    { url: base, lastModified: now, changeFrequency: "weekly", priority: 1 },
    { url: `${base}/layanan/website-klinik`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/layanan/asisten-ai-whatsapp`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/layanan/booking-online-klinik`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/layanan/website-perusahaan`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
  ];
}
