import type { Metadata } from "next";
import LandingPage, { type LandingData } from "@/components/LandingPage";

export const metadata: Metadata = {
  title: "Jasa Website Perusahaan Penghasil Leads",
  description: "Website perusahaan untuk supplier, kontraktor, ekspedisi, konsultan, dan klinik: profil, layanan, portofolio, form leads, SEO lokal. Rp2,9–5,9 juta, domain atas nama perusahaan.",
  keywords: ["jasa website perusahaan", "website company profile", "jasa pembuatan website Jakarta", "website penghasil leads"],
  alternates: { canonical: "/layanan/website-perusahaan" },
  openGraph: {
    title: "Jasa Website Perusahaan Penghasil Leads | coding.in",
    description: "Website perusahaan untuk supplier, kontraktor, ekspedisi, konsultan, dan klinik: profil, layanan, portofolio, form leads, SEO lokal. Rp2,9–5,9 juta, domain atas nama perusahaan.",
    url: "https://codingin-ten.vercel.app/layanan/website-perusahaan",
    siteName: "coding.in",
    locale: "id_ID",
    type: "website",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "coding.in" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Jasa Website Perusahaan Penghasil Leads | coding.in",
    description: "Website perusahaan untuk supplier, kontraktor, ekspedisi, konsultan, dan klinik: profil, layanan, portofolio, form leads, SEO lokal. Rp2,9–5,9 juta, domain atas nama perusahaan.",
    images: ["/og.png"],
  },
};

const data: LandingData = {
  "slug": "website-perusahaan",
  "eyebrow": "Website perusahaan",
  "demo": false,
  "h1": "Website perusahaan yang menghasilkan leads, bukan brosur online.",
  "lead": "Calon klien menemukan perusahaan Bapak/Ibu di Google, percaya dari profil dan portofolio yang rapi, lalu menghubungi lewat WhatsApp atau form yang kirimannya tercatat. Domain dan akun atas nama perusahaan.",
  "problemTitle": "Kalau masih mengandalkan brosur dan chat",
  "problems": [
    "Calon klien mencari di Google dan menemukan kompetitor lebih dulu",
    "Profil perusahaan tersebar di PDF lama dan media sosial, tidak ada yang resmi",
    "Pertanyaan masuk lewat banyak jalur, tidak tercatat siapa menindaklanjuti",
    "Harga dan layanan ditanyakan berulang karena tidak ada halaman resmi"
  ],
  "solutionTitle": "Dengan website perusahaan coding.in",
  "solutions": [
    "Profil, layanan, dan portofolio dalam satu alamat resmi perusahaan",
    "Form leads dan tombol WhatsApp yang klik-nya tercatat",
    "SEO lokal dan Google Business Profile supaya mudah ditemukan",
    "Domain, akun, dan data milik perusahaan, bukan vendor"
  ],
  "features": [
    {
      "title": "Halaman layanan yang menjual",
      "desc": "Tiap layanan punya halaman sendiri dengan masalah, solusi, dan harga kisaran yang jelas."
    },
    {
      "title": "Form leads tercatat",
      "desc": "Nama, perusahaan, WhatsApp, dan kebutuhan masuk ke database, bukan hilang di chat."
    },
    {
      "title": "SEO lokal",
      "desc": "Struktur, metadata, dan data terstruktur disiapkan untuk pencarian lokal Jabodetabek dan Indonesia."
    },
    {
      "title": "Cepat di HP",
      "desc": "Mayoritas calon klien membuka dari HP. Tampilan mobile diprioritaskan, bukan sisa desktop."
    },
    {
      "title": "Bisa diedit sendiri",
      "desc": "Dashboard admin untuk mengubah teks, layanan, produk, dan harga tanpa programmer."
    },
    {
      "title": "Terhubung WhatsApp",
      "desc": "Tombol chat dengan pesan siap kirim, calon klien tidak perlu mengetik dari nol."
    }
  ],
  "priceTitle": "Harga website perusahaan.",
  "priceLines": [
    "Rp2,9–5,9 juta tergantung jumlah halaman dan kebutuhan, perawatan Rp150–350 rb/bulan",
    "Termasuk profil, layanan, portofolio, form leads, dan SEO lokal dasar",
    "Harga final tertulis setelah kebutuhan dipetakan, tidak berubah di tengah pengerjaan"
  ],
  "faqs": [
    {
      "q": "Domain dan akun milik siapa?",
      "a": "Milik perusahaan Bapak/Ibu. Domain, akun layanan, dan data didaftarkan atas nama perusahaan, bukan coding.in."
    },
    {
      "q": "Berapa lama pengerjaannya?",
      "a": "Website perusahaan umumnya 5–10 hari setelah materi profil, layanan, dan foto siap. Materi yang belum rapi dibantu disusun."
    },
    {
      "q": "Setelah jadi, siapa yang mengubah isinya?",
      "a": "Tim Bapak/Ibu sendiri lewat dashboard admin, atau serahkan ke coding.in lewat paket perawatan bulanan."
    }
  ],
  "waText": "Halo coding.in, saya dari [nama perusahaan]. Saya ingin website perusahaan. Bidang usaha kami: "
};

export default function Page() {
  return <LandingPage data={data} />;
}
