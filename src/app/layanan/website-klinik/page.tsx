import type { Metadata } from "next";
import LandingPage, { type LandingData } from "@/components/LandingPage";

export const metadata: Metadata = {
  title: "Jasa Website Klinik dengan Booking Online & Asisten AI",
  description: "Website klinik dengan booking slot real-time, asisten AI dari data klinik, dan dashboard admin. Demo live ADA Dental Studio bisa dicoba. Promo setup Rp2.900.000 untuk 3 klien pertama.",
  keywords: ["website klinik", "jasa website klinik", "website klinik gigi", "booking online klinik"],
  alternates: { canonical: "/layanan/website-klinik" },
  openGraph: {
    title: "Jasa Website Klinik dengan Booking Online & Asisten AI | coding.in",
    description: "Website klinik dengan booking slot real-time, asisten AI dari data klinik, dan dashboard admin. Demo live ADA Dental Studio bisa dicoba. Promo setup Rp2.900.000 untuk 3 klien pertama.",
    url: "https://codingin-ten.vercel.app/layanan/website-klinik",
    siteName: "coding.in",
    locale: "id_ID",
    type: "website",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "coding.in" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Jasa Website Klinik dengan Booking Online & Asisten AI | coding.in",
    description: "Website klinik dengan booking slot real-time, asisten AI dari data klinik, dan dashboard admin. Demo live ADA Dental Studio bisa dicoba. Promo setup Rp2.900.000 untuk 3 klien pertama.",
    images: ["/og.png"],
  },
};

const data: LandingData = {
  "slug": "website-klinik",
  "eyebrow": "Website klinik",
  "demo": true,
  "h1": "Website klinik yang menerima booking, bukan sekadar brosur online.",
  "lead": "Pasien memilih dokter dan slot kosong langsung di website, pertanyaan umum dijawab asisten AI dari data klinik, dan admin mengelola semuanya dari satu dashboard. Contohnya sudah berjalan untuk ADA Dental Studio di Pluit dan bisa Bapak/Ibu coba sekarang.",
  "problemTitle": "Kalau masih manual",
  "problems": [
    "Reservasi lewat chat bolak-balik, admin mengetik ulang ke buku atau spreadsheet",
    "Chat malam baru terbalas pagi, calon pasien pindah ke klinik lain",
    "Jadwal dokter dan harga layanan tersebar di Instagram, pasien bingung mencari yang resmi",
    "Tidak ada jalur resmi yang muncul saat pasien mencari klinik di Google"
  ],
  "solutionTitle": "Dengan website klinik coding.in",
  "solutions": [
    "Pasien booking slot real-time, jadwal terkunci otomatis anti-bentrok",
    "Asisten AI menjawab dari katalog, harga, dan FAQ resmi klinik, 24 jam",
    "Pengingat WhatsApp terkirim sebelum jadwal, mengurangi pasien tidak datang",
    "Dashboard dokter, layanan, reservasi, dan FAQ tanpa menyentuh kode"
  ],
  "features": [
    {
      "title": "Booking slot real-time",
      "desc": "Pasien memilih layanan, dokter, dan jam yang benar-benar kosong. Reschedule mandiri tanpa chat admin."
    },
    {
      "title": "Asisten AI dari data klinik",
      "desc": "Menjawab harga, jadwal, dan pertanyaan umum hanya dari data yang klinik setujui. Tidak mengarang harga."
    },
    {
      "title": "Dashboard admin sederhana",
      "desc": "Dokter, layanan, harga, dan reservasi diubah admin sendiri. Tanpa programmer untuk perubahan harian."
    },
    {
      "title": "Pengingat WhatsApp",
      "desc": "Pengingat H-1 dan 2 jam sebelum jadwal supaya slot tidak kosong karena pasien lupa."
    },
    {
      "title": "SEO lokal klinik",
      "desc": "Struktur halaman dan data terstruktur supaya klinik lebih mudah ditemukan pencarian lokal."
    },
    {
      "title": "Domain milik klinik",
      "desc": "Domain dan akun didaftarkan atas nama klinik, bukan coding.in. Aset tetap di tangan klinik."
    }
  ],
  "priceTitle": "Harga website klinik, dibuka di depan.",
  "priceLines": [
    "Paket Klinik Berkembang: promo setup Rp2.900.000 (normal Rp3.900.000) untuk 3 klien pertama, langganan mulai Rp549 rb/bulan",
    "Paket Klinik Kecil: promo setup Rp1.500.000 (normal Rp2.500.000) untuk 3 klien pertama, langganan mulai Rp349 rb/bulan",
    "Harga final tertulis setelah kebutuhan dipetakan, tidak berubah di tengah pengerjaan"
  ],
  "faqs": [
    {
      "q": "Sudah ada contoh yang bisa dicoba?",
      "a": "Ada. Website ADA Dental Studio di klinik-ads.vercel.app bisa dibuka dan dicoba booking serta asisten AI-nya langsung, tanpa login dan tanpa bayar."
    },
    {
      "q": "Berapa lama pengerjaannya?",
      "a": "Website klinik dengan booking umumnya 1–2 minggu setelah data dokter, layanan, dan harga siap. Data yang belum rapi dibantu disusun."
    },
    {
      "q": "Kalau berhenti berlangganan, website-nya bagaimana?",
      "a": "Domain, akun, dan data milik klinik. Langganan minimum 3 bulan dibayar di muka, bulan ke-4 dan seterusnya bebas berhenti kapan pun."
    }
  ],
  "waText": "Halo coding.in, saya dari [nama klinik]. Saya ingin website klinik dengan booking online. Kondisi kami sekarang: "
};

export default function Page() {
  return <LandingPage data={data} />;
}
