import type { Metadata } from "next";
import LandingPage, { type LandingData } from "@/components/LandingPage";

export const metadata: Metadata = {
  title: "Asisten AI WhatsApp untuk CS & Sales Bisnis",
  description: "Chatbot AI WhatsApp yang menjawab dari katalog, harga, dan FAQ resmi perusahaan 24 jam, meneruskan pertanyaan rumit ke admin. Setup Rp1,5–3,5 juta, langganan mulai Rp349 ribu/bulan.",
  keywords: ["chatbot AI WhatsApp", "asisten AI WhatsApp", "otomasi WhatsApp bisnis", "AI CS WhatsApp"],
  alternates: { canonical: "/layanan/asisten-ai-whatsapp" },
  openGraph: {
    title: "Asisten AI WhatsApp untuk CS & Sales Bisnis | coding.in",
    description: "Chatbot AI WhatsApp yang menjawab dari katalog, harga, dan FAQ resmi perusahaan 24 jam, meneruskan pertanyaan rumit ke admin. Setup Rp1,5–3,5 juta, langganan mulai Rp349 ribu/bulan.",
    url: "https://codingin-ten.vercel.app/layanan/asisten-ai-whatsapp",
    siteName: "coding.in",
    locale: "id_ID",
    type: "website",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "coding.in" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Asisten AI WhatsApp untuk CS & Sales Bisnis | coding.in",
    description: "Chatbot AI WhatsApp yang menjawab dari katalog, harga, dan FAQ resmi perusahaan 24 jam, meneruskan pertanyaan rumit ke admin. Setup Rp1,5–3,5 juta, langganan mulai Rp349 ribu/bulan.",
    images: ["/og.png"],
  },
};

const data: LandingData = {
  "slug": "asisten-ai-whatsapp",
  "eyebrow": "Asisten AI WhatsApp",
  "demo": true,
  "h1": "Asisten AI WhatsApp yang menjawab dari data resmi perusahaan.",
  "lead": "Chat di luar jam kerja tetap terbalas dari katalog, harga, dan FAQ yang Bapak/Ibu setujui. Pertanyaan rumit diteruskan ke admin manusia lengkap dengan ringkasannya, jadi tidak ada calon pelanggan yang hilang karena menunggu.",
  "problemTitle": "Kalau masih manual",
  "problems": [
    "Chat malam dan akhir pekan baru terbalas jam kerja berikutnya",
    "Admin menjawab pertanyaan harga dan jadwal yang sama berulang-ulang",
    "Leads tercecer di HP masing-masing, follow-up bergantung ingatan",
    "Jawaban antar admin tidak konsisten, harga bisa berbeda-beda"
  ],
  "solutionTitle": "Dengan asisten AI coding.in",
  "solutions": [
    "Balas otomatis 24 jam hanya dari data resmi, tidak mengarang harga",
    "Kualifikasi kebutuhan, budget, dan jadwal sebelum diteruskan ke admin",
    "Follow-up terjadwal untuk leads yang belum closing",
    "Jalur resmi WhatsApp Business Platform untuk nomor utama perusahaan"
  ],
  "features": [
    {
      "title": "Basis pengetahuan resmi",
      "desc": "Katalog, harga, dan FAQ disusun dari data perusahaan dan disetujui sebelum live. Di luar data, diteruskan ke manusia."
    },
    {
      "title": "Serah terima ke admin",
      "desc": "Pertanyaan rumit masuk ke admin lengkap dengan ringkasan percakapan, bukan mulai dari nol."
    },
    {
      "title": "Kualifikasi leads",
      "desc": "Kebutuhan, budget, dan jadwal ditanyakan otomatis supaya admin fokus ke prospek yang serius."
    },
    {
      "title": "Follow-up terjadwal",
      "desc": "Pengingat follow-up otomatis, leads tidak lagi bergantung ingatan admin."
    },
    {
      "title": "Nomor perusahaan aman",
      "desc": "Jalur resmi Meta untuk nomor utama. Biaya per pesan dari Meta ditunjukkan apa adanya."
    },
    {
      "title": "Pelatihan admin",
      "desc": "Admin diajari mengelola basis pengetahuan dan mengambil alih percakapan sampai bisa jalan sendiri."
    }
  ],
  "priceTitle": "Harga asisten AI WhatsApp.",
  "priceLines": [
    "Setup Rp1,5–3,5 juta tergantung jumlah katalog dan alur percakapan, langganan Rp349–799 rb/bulan",
    "Termasuk penyusunan basis pengetahuan dan pelatihan admin",
    "Biaya per pesan WhatsApp resmi dari Meta diteruskan transparan sesuai tagihan aslinya"
  ],
  "faqs": [
    {
      "q": "AI-nya bisa mengarang harga ke pelanggan?",
      "a": "Tidak, selama datanya benar. Asisten hanya menjawab dari katalog, harga, dan FAQ yang disetujui. Harga yang tidak ada di data tidak dikarang; pertanyaannya diteruskan ke admin manusia."
    },
    {
      "q": "WhatsApp-nya resmi atau tidak? Nomor saya aman?",
      "a": "Untuk nomor utama perusahaan dipasang jalur resmi WhatsApp Business Platform dari Meta. Jalur tidak resmi lebih murah tapi nomor bisa diblokir permanen, jadi tidak dipasang di nomor utama klien."
    },
    {
      "q": "Berapa lama sampai bisa dipakai?",
      "a": "Umumnya 3–7 hari setelah data katalog dan FAQ siap. Menyusun data yang belum rapi adalah bagian dari pekerjaan coding.in."
    }
  ],
  "waText": "Halo coding.in, saya dari [nama perusahaan]. Saya ingin asisten AI WhatsApp. Chat yang paling sering masuk ke kami adalah: "
};

export default function Page() {
  return <LandingPage data={data} />;
}
