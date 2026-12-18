import type { Metadata } from "next";
import LandingPage, { type LandingData } from "@/components/LandingPage";

export const metadata: Metadata = {
  title: "Sistem Booking Online Klinik + Pengingat WhatsApp",
  description: "Sistem booking online klinik anti-bentrok dengan pengingat WhatsApp H-1 dan 2 jam sebelum jadwal, dashboard per cabang. Setup Rp1,5–3 juta, mulai Rp199 ribu/bulan/cabang.",
  keywords: ["booking online klinik", "sistem reservasi klinik", "aplikasi booking klinik", "pengingat WhatsApp pasien"],
  alternates: { canonical: "/layanan/booking-online-klinik" },
  openGraph: {
    title: "Sistem Booking Online Klinik + Pengingat WhatsApp | coding.in",
    description: "Sistem booking online klinik anti-bentrok dengan pengingat WhatsApp H-1 dan 2 jam sebelum jadwal, dashboard per cabang. Setup Rp1,5–3 juta, mulai Rp199 ribu/bulan/cabang.",
    url: "https://codingin-ten.vercel.app/layanan/booking-online-klinik",
    siteName: "coding.in",
    locale: "id_ID",
    type: "website",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "coding.in" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Sistem Booking Online Klinik + Pengingat WhatsApp | coding.in",
    description: "Sistem booking online klinik anti-bentrok dengan pengingat WhatsApp H-1 dan 2 jam sebelum jadwal, dashboard per cabang. Setup Rp1,5–3 juta, mulai Rp199 ribu/bulan/cabang.",
    images: ["/og.png"],
  },
};

const data: LandingData = {
  "slug": "booking-online-klinik",
  "eyebrow": "Booking online klinik",
  "demo": true,
  "h1": "Booking online klinik anti-bentrok, pengingatnya otomatis.",
  "lead": "Pasien memilih layanan, dokter, dan jam sendiri dari slot yang benar-benar kosong. Jadwal terkunci otomatis, pengingat WhatsApp terkirim sebelum jadwal, dan admin melihat semua reservasi dari satu dashboard.",
  "problemTitle": "Kalau masih manual",
  "problems": [
    "Booking dicatat di buku atau spreadsheet, rawan dua pasien di jam yang sama",
    "Admin bolak-balik chat hanya untuk mencocokkan jadwal kosong",
    "Pasien lupa jadwal dan tidak datang, slot terbuang",
    "Reschedule berarti chat ulang dari awal"
  ],
  "solutionTitle": "Dengan booking online coding.in",
  "solutions": [
    "Slot terkunci otomatis saat pasien booking, tidak bisa bentrok",
    "Pengingat H-1 dan 2 jam sebelum jadwal lewat WhatsApp",
    "Reschedule mandiri oleh pasien, admin langsung terinfo",
    "Dashboard per cabang untuk klinik multi-cabang"
  ],
  "features": [
    {
      "title": "Slot real-time per dokter",
      "desc": "Jadwal tiap dokter dan layanan tampil sesuai ketersediaan sebenarnya, bukan tebakan admin."
    },
    {
      "title": "Pengingat WhatsApp",
      "desc": "Dua pengingat otomatis sebelum jadwal, mengurangi pasien tidak datang tanpa kabar."
    },
    {
      "title": "Dashboard reservasi",
      "desc": "Semua booking hari ini, besok, dan per cabang dalam satu layar untuk admin."
    },
    {
      "title": "Reschedule mandiri",
      "desc": "Pasien memindah jadwal sendiri dari tautan booking, tanpa antre dibalas admin."
    },
    {
      "title": "Terhubung asisten AI",
      "desc": "Pertanyaan jadwal di WhatsApp bisa dijawab asisten AI dari data slot yang sama."
    },
    {
      "title": "Bermerek klinik",
      "desc": "Halaman booking memakai nama dan identitas klinik, domain atas nama klinik."
    }
  ],
  "priceTitle": "Harga booking online klinik.",
  "priceLines": [
    "Setup Rp1,5–3 juta, langganan Rp199–399 rb/bulan/cabang",
    "Bisa digabung paket website klinik: promo setup Rp2.900.000 (normal Rp3.900.000) untuk 3 klien pertama",
    "Harga final tertulis setelah jumlah dokter dan cabang dipetakan"
  ],
  "faqs": [
    {
      "q": "Bisa dicoba dulu sebelum memutuskan?",
      "a": "Bisa. Demo booking ADA Dental Studio di klinik-ads.vercel.app terbuka untuk umum, silakan coba memilih slot seperti pasien."
    },
    {
      "q": "Klinik kami multi-cabang, bisa?",
      "a": "Bisa. Dashboard dipisah per cabang, pasien booking ke cabang yang tepat, dan owner melihat ringkasannya."
    },
    {
      "q": "Pasien yang tidak paham teknologi bagaimana?",
      "a": "Booking lewat WhatsApp tetap dilayani admin seperti biasa. Booking online adalah jalur tambahan, bukan pengganti paksa."
    }
  ],
  "waText": "Halo coding.in, saya dari [nama klinik]. Saya ingin booking online klinik. Jumlah dokter dan cabang kami: "
};

export default function Page() {
  return <LandingPage data={data} />;
}
