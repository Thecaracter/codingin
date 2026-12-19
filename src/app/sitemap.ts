import type { MetadataRoute } from "next";

const base = "https://codingin-ten.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date("2026-12-19"); // tanggal perubahan konten terakhir, bukan jam request
  return [
    { url: base, lastModified: now, changeFrequency: "weekly", priority: 1 },
    { url: `${base}/layanan/website-klinik`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/layanan/asisten-ai-whatsapp`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/layanan/booking-online-klinik`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/layanan/website-perusahaan`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
  ];
}
