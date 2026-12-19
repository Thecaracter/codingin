// Konten website coding.in yang bisa diedit dari dashboard admin (/admin).
// Nilai default di file ini sama persis dengan tampilan website sebelum ada
// dashboard. Kalau baris site_content di Supabase belum ada / Supabase tidak
// bisa diakses, website tetap tampil dari default ini.

export type Service = {
  num: string;
  title: string;
  desc: string;
  points: string[];
  fit: string;
  time: string;
  price: string;
};

export type Tier = {
  name: string;
  forWhom: string;
  price: string;
  promoPrice: string;
  promoNote: string;
  sub: string;
  points: string[];
  hot: boolean;
  badge: string;
};

export type PriceRow = {
  name: string;
  sub: string;
  setup: string;
  subscription: string;
};

export type Faq = { q: string; a: string };

export type Product = {
  name: string;
  tagline: string;
  desc: string;
  price: string;
  badge: string;
  features: string[];
  ctaText: string;
  ctaUrl: string;
  imageUrl: string;
  visible: boolean;
};

export type PortfolioItem = {
  name: string;
  title: string;
  desc: string;
  tech: string[];
  repo: string;
  live: string;
  badge: string;
  imageUrl: string;
  visible: boolean;
};

export type SeoPage = { title: string; description: string; keywords: string[] };
export type Seo = {
  siteTitle: string; titleTemplate: string; description: string; keywords: string[];
  ogTitle: string; ogDescription: string; ogImage: string;
  twitterCard: "summary_large_image" | "summary";
  robotsIndex: boolean;
  googleVerification: string;
  bingVerification: string;
  organization: { name: string; url: string; logo: string; sameAs: string[] };
  pages: Record<string, SeoPage>;
};

export type SiteContent = {
  seo: Seo;
  announcement: string;
  hero: {
    badge: string;
    titleLines: string[];
    sub: string;
    noteStrong: string;
    note: string;
  };
  contact: {
    whatsappDisplay: string;
    whatsappNumber: string;
    email: string;
    tiktok: string;
    github: string;
  };
  services: Service[];
  products: Product[];
  portfolio: PortfolioItem[];
  tiers: Tier[];
  prices: PriceRow[];
  faqs: Faq[];
};


const PORTFOLIO_DEFAULT: PortfolioItem[] = [
  {
    name: "klinik_ads",
    title: "Website klinik + booking + asisten AI",
    desc: "Website ADA Dental Studio dengan booking slot real-time, live chat asisten AI, dan dashboard admin berbasis Google Sheets.",
    tech: ["Next.js", "React", "Firebase", "Google Sheets"],
    repo: "https://github.com/Thecaracter/klinik_ads",
    live: "https://klinik-ads.vercel.app",
    badge: "Live",
    imageUrl: "/demo-klinik.jpg",
    visible: true,
  },
  {
    name: "Lokana",
    title: "Aplikasi desktop ruang kerja admin",
    desc: "Semua dunia chat dalam satu ruang: WhatsApp pelanggan, Excel asli, panel notifikasi, dan AI Agent yang meminta izin sebelum bertindak.",
    tech: ["Rust", "Tauri", "TypeScript", "AI Agent"],
    repo: "https://github.com/Thecaracter/Lokana",
    live: "",
    badge: "Dalam pengembangan",
    imageUrl: "",
    visible: true,
  },
  {
    name: "inventaris",
    title: "Sistem inventaris web",
    desc: "Aplikasi pengelolaan stok berbasis web untuk mencatat barang masuk, keluar, dan sisa persediaan, dengan akses login admin.",
    tech: ["TypeScript", "Next.js"],
    repo: "https://github.com/Thecaracter/inventaris",
    live: "https://inventaris-barang-chi.vercel.app",
    badge: "Live",
    imageUrl: "",
    visible: true,
  },
  {
    name: "sims_ppob",
    title: "SIMS PPOB — pembayaran digital",
    desc: "Aplikasi pembayaran PPOB berbasis web dengan alur transaksi dan riwayat pembayaran.",
    tech: ["TypeScript", "Next.js"],
    repo: "https://github.com/Thecaracter/sims_ppob",
    live: "https://sims-ppob-rizqinurandiputra.vercel.app",
    badge: "Live",
    imageUrl: "",
    visible: true,
  },
  {
    name: "mini_dashboard_disbursement",
    title: "Dashboard pencairan dana",
    desc: "Dashboard operasional untuk memantau pencairan dan transaksi keuangan dari satu layar, dengan akses login.",
    tech: ["Next.js", "TypeScript"],
    repo: "https://github.com/Thecaracter/mini_dashboard_disbursement",
    live: "https://dashboard-three-gules-36.vercel.app",
    badge: "Dashboard keuangan",
    imageUrl: "",
    visible: true,
  },
  {
    name: "dikantin_kantin_side_GetX",
    title: "Dikantin — aplikasi kantin Flutter",
    desc: "Aplikasi mobile kantin sisi penjual dengan Flutter dan GetX untuk mengelola menu dan pesanan.",
    tech: ["Flutter", "Dart", "GetX"],
    repo: "https://github.com/Thecaracter/dikantin_kantin_side_GetX",
    live: "",
    badge: "Mobile",
    imageUrl: "",
    visible: true,
  },
  {
    name: "Pendaftaran",
    title: "Sistem pendaftaran lomba Laravel",
    desc: "Aplikasi pendaftaran lomba berbasis Laravel dengan pengelolaan peserta dan data kompetisi.",
    tech: ["Laravel", "PHP", "MySQL"],
    repo: "https://github.com/Thecaracter/Pendaftaran",
    live: "",
    badge: "Laravel",
    imageUrl: "",
    visible: true,
  },
  {
    name: "dashboard-iot",
    title: "Dashboard IoT realtime",
    desc: "Dashboard pemantauan data perangkat IoT secara realtime dalam satu layar.",
    tech: ["Vite", "TypeScript"],
    repo: "https://github.com/Thecaracter/dashboard-iot",
    live: "https://dashboard-iot-ten.vercel.app",
    badge: "Dashboard realtime",
    imageUrl: "",
    visible: true,
  },
];

export const DEFAULT_CONTENT: SiteContent = {
  seo: {
    siteTitle: "Jasa Website & Otomasi WhatsApp Bisnis | coding.in",
    titleTemplate: "%s | coding.in",
    description:
      "coding.in membangun website, booking online, asisten AI WhatsApp, dan dashboard operasional untuk klinik dan bisnis jasa di Jabodetabek. Demo live bisa dicoba.",
    keywords: [
      "jasa pembuatan website Jakarta", "chatbot AI WhatsApp", "sistem booking online klinik",
      "otomasi WhatsApp bisnis", "dashboard operasional", "website klinik",
      "booking online klinik", "asisten AI WhatsApp", "jasa website perusahaan", "coding.in",
    ],
    ogTitle: "coding.in — Satu masalah dulu. Baru sistemnya.",
    ogDescription: "Website, booking, dan otomasi WhatsApp untuk bisnis yang operasionalnya masih manual.",
    ogImage: "/og.png",
    twitterCard: "summary_large_image",
    robotsIndex: true,
    googleVerification: "",
    bingVerification: "",
    organization: {
      name: "coding.in",
      url: "https://codingin-ten.vercel.app",
      logo: "https://codingin-ten.vercel.app/icon.svg",
      sameAs: ["https://www.tiktok.com/@coding.in_", "https://github.com/Thecaracter"],
    },
    pages: {
      home: {
        title: "Jasa Website & Otomasi WhatsApp Bisnis | coding.in",
        description:
          "coding.in membangun website, booking online, asisten AI WhatsApp, dan dashboard operasional untuk klinik dan bisnis jasa di Jabodetabek. Demo live bisa dicoba.",
        keywords: [],
      },
      "website-klinik": {
        title: "Jasa Website Klinik + Booking Online AI",
        description:
          "Website klinik dengan booking slot real-time, asisten AI dari data klinik, dan dashboard admin. Demo live ADA Dental Studio bisa dicoba sebelum memutuskan.",
        keywords: ["website klinik", "jasa website klinik", "website klinik gigi", "booking online klinik"],
      },
      "asisten-ai-whatsapp": {
        title: "Asisten AI WhatsApp untuk CS & Sales Bisnis",
        description:
          "Chatbot AI WhatsApp menjawab dari katalog, harga, dan FAQ resmi bisnis Anda 24 jam, lalu meneruskan pertanyaan rumit ke admin. Setup mulai Rp1,5 juta.",
        keywords: ["chatbot AI WhatsApp", "asisten AI WhatsApp", "otomasi WhatsApp bisnis", "AI CS WhatsApp"],
      },
      "booking-online-klinik": {
        title: "Sistem Booking Online Klinik + Pengingat WA",
        description:
          "Sistem booking online klinik anti-bentrok dengan pengingat WhatsApp H-1 dan 2 jam sebelum jadwal, plus dashboard per cabang. Setup mulai Rp1,5 juta.",
        keywords: ["booking online klinik", "sistem reservasi klinik", "aplikasi booking klinik", "pengingat WhatsApp pasien"],
      },
      "website-perusahaan": {
        title: "Jasa Website Perusahaan Penghasil Leads",
        description:
          "Website perusahaan untuk supplier, kontraktor, ekspedisi, dan konsultan: profil, layanan, portofolio, form leads, dan SEO lokal. Mulai Rp2,9 juta.",
        keywords: ["jasa website perusahaan", "website company profile", "jasa pembuatan website Jakarta", "website penghasil leads"],
      },
    },
  },
  announcement: "",
  hero: {
    badge: "Demo klinik bisa dicoba sekarang",
    titleLines: ["Operasional bisnis rapi,", "tanpa admin", "kerja dua kali."],
    sub: "coding.in membangun asisten WhatsApp, booking online, website, dan dashboard operasional untuk klinik dan perusahaan jasa yang operasionalnya masih manual.",
    noteStrong: "Satu pintu untuk sistem operasional perusahaan.",
    note: "Harga dan ruang lingkup tertulis di awal, demo bisa dicoba sebelum pelunasan.",
  },
  contact: {
    whatsappDisplay: "0851-1753-1567",
    whatsappNumber: "6285117531567",
    email: "rizqinurandiputra1@gmail.com",
    tiktok: "@coding.in_",
    github: "Thecaracter",
  },
  services: [
    {
      num: "01",
      title: "Asisten AI WhatsApp untuk CS & sales",
      desc: "Chat di luar jam kerja tetap terbalas dari katalog, harga, dan FAQ resmi bisnis Bapak/Ibu. Pertanyaan rumit diteruskan ke admin manusia lengkap dengan ringkasannya.",
      points: ["Balas otomatis 24 jam dari data resmi", "Kualifikasi kebutuhan, budget, jadwal", "Follow-up terjadwal"],
      fit: "Klinik, percetakan, katering, distributor, properti",
      time: "3–7 hari setelah data siap",
      price: "Setup Rp1,5–3,5 jt · Rp349–799 rb/bln",
    },
    {
      num: "02",
      title: "Booking online + pengingat WhatsApp",
      desc: "Pelanggan memilih layanan, petugas, dan jam sendiri. Jadwal terkunci otomatis, admin melihat semuanya dari satu dashboard.",
      points: ["Anti-bentrok dan reschedule mandiri", "Pengingat H-1 dan 2 jam sebelum jadwal", "Dashboard per cabang"],
      fit: "Klinik, salon, bengkel, studio, kursus, rental",
      time: "1–2 minggu",
      price: "Setup Rp1,5–3 jt · Rp199–399 rb/bln/cabang",
    },
    {
      num: "03",
      title: "Website perusahaan penghasil leads",
      desc: "Bukan brosur online. Website dibangun supaya calon klien percaya, menemukan Bapak/Ibu di Google, dan menghubungi lewat WhatsApp yang klik-nya tercatat.",
      points: ["Profil, layanan, portofolio, form leads", "SEO lokal + Google Business Profile", "Domain atas nama perusahaan"],
      fit: "Supplier, kontraktor, ekspedisi, konsultan, klinik",
      time: "5–10 hari",
      price: "Rp2,9–5,9 jt · perawatan Rp150–350 rb/bln",
    },
    {
      num: "04",
      title: "Dashboard & laporan operasional",
      desc: "Penjualan, stok, piutang, dan pencairan terpantau dari satu dashboard, bukan rekap manual satu-satu. Ringkasannya bisa dikirim ke WhatsApp owner sebagai opsi.",
      points: ["Dashboard penjualan, stok, dan piutang", "Rekap harian dan mingguan otomatis", "Peringatan stok menipis dan piutang jatuh tempo"],
      fit: "Distributor, toko multi-cabang, seller e-commerce",
      time: "1–3 minggu per alur",
      price: "Setup Rp2–5 jt · Rp299–599 rb/bln",
    },
    {
      num: "05",
      title: "Aplikasi internal sesuai SOP",
      desc: "Inventaris, pembayaran PPOB, pendaftaran, absensi, dan tracking order mengikuti cara kerja perusahaan Bapak/Ibu. Dibangun per modul, dibayar per tahap yang selesai.",
      points: ["Multi-role: owner, admin, gudang, sales", "Ekspor Excel, laporan per cabang", "Ruang lingkup tertulis di awal"],
      fit: "Perusahaan 20–200 karyawan, multi-cabang",
      time: "3–8 minggu bertahap",
      price: "Mulai Rp5 jt per modul",
    },
    {
      num: "06",
      title: "Aplikasi mobile Android",
      desc: "Untuk tim lapangan yang laporannya masih manual: kunjungan sales, absensi, order katalog. Dibangun bertahap sebagai MVP, terhubung ke backend yang sama dengan sistem web.",
      points: ["Flutter, satu basis kode", "Terhubung sistem web", "MVP bertahap per fitur"],
      fit: "Distributor, jasa servis, logistik",
      time: "4–8 minggu untuk MVP",
      price: "Mulai Rp10 jt · perawatan Rp500 rb–1 jt/bln",
    },
  ],
  tiers: [
    {
      name: "Klinik Kecil",
      forWhom: "Praktik mandiri dan klinik 1 cabang yang chat-nya mulai kewalahan.",
      price: "Rp2.500.000",
      promoPrice: "Rp1.500.000",
      promoNote: "Promo 3 klien pertama",
      sub: "Langganan mulai Rp349 rb/bulan",
      points: ["Asisten AI WhatsApp dari data klinik", "Booking online 1 cabang", "Pengingat jadwal otomatis"],
      hot: false,
      badge: "",
    },
    {
      name: "Klinik Berkembang",
      forWhom: "Klinik dengan admin khusus yang ingin booking, chat, dan laporan menyatu.",
      price: "Rp3.900.000",
      promoPrice: "Rp2.900.000",
      promoNote: "Promo 3 klien pertama",
      sub: "Langganan mulai Rp549 rb/bulan",
      points: [
        "Semua fitur Klinik Kecil",
        "Website klinik penghasil leads",
        "Dashboard & ringkasan laporan operasional",
        "Dashboard admin tanpa sentuh kode",
      ],
      hot: true,
      badge: "Rekomendasi",
    },
    {
      name: "Multi-cabang & Perusahaan",
      forWhom: "Beberapa cabang atau perusahaan jasa dengan pipeline sales yang perlu terpantau.",
      price: "Mulai Rp5 jt",
      promoPrice: "",
      promoNote: "",
      sub: "Langganan mulai Rp799 rb/bulan",
      points: [
        "Semua fitur Klinik Berkembang",
        "CRM pipeline berbasis WhatsApp",
        "Aplikasi internal sesuai SOP",
        "Pendampingan admin tiap cabang",
      ],
      hot: false,
      badge: "",
    },
  ],
  prices: [
    { name: "Asisten AI WhatsApp", sub: "Termasuk basis pengetahuan dan pelatihan admin", setup: "Rp1,5–3,5 juta", subscription: "Rp349–799 ribu/bln" },
    { name: "Booking online + pengingat WA", sub: "Termasuk website booking bermerek perusahaan", setup: "Rp1,5–3 juta", subscription: "Rp199–399 ribu/bln/cabang" },
    { name: "Website perusahaan", sub: "Profil, layanan, portofolio, form leads, SEO lokal", setup: "Rp2,9–5,9 juta", subscription: "Perawatan Rp150–350 ribu/bln" },
    { name: "Dashboard & laporan operasional", sub: "Per alur data dari Excel/Google Sheets/sistem yang ada", setup: "Rp2–5 juta", subscription: "Rp299–599 ribu/bln" },
    { name: "Aplikasi internal", sub: "Per modul, dibayar per tahap selesai", setup: "Mulai Rp5 juta", subscription: "Perawatan sesuai modul" },
    { name: "Aplikasi mobile Android (MVP)", sub: "Terhubung backend web yang sama", setup: "Mulai Rp10 juta", subscription: "Rp500 ribu–1 juta/bln" },
  ],
  products: [
    {
      name: "Paket Website Klinik + Booking + Asisten AI",
      tagline: "Seperti yang sudah berjalan untuk ADA Dental Studio, Pluit",
      desc: "Website klinik dengan booking slot real-time, asisten AI yang menjawab dari data klinik, dan dashboard admin tanpa menyentuh kode. Pasien memilih jadwal sendiri, admin melihat semuanya dari satu layar.",
      price: "Promo setup Rp2.900.000 (normal Rp3.900.000) · langganan mulai Rp549 rb/bulan",
      badge: "Ada demo live",
      features: [
        "Booking online anti-bentrok + pengingat WhatsApp",
        "Asisten AI menjawab dari katalog dan FAQ klinik",
        "Dashboard dokter, layanan, reservasi, dan FAQ",
        "Demo bisa dicoba sebelum pelunasan",
      ],
      ctaText: "Lihat demo klinik",
      ctaUrl: "https://klinik-ads.vercel.app",
      imageUrl: "/demo-klinik.jpg",
      visible: true,
    },
    {
      name: "Asisten AI WhatsApp",
      tagline: "Chat pelanggan terbalas 24 jam dari data resmi perusahaan",
      desc: "Asisten yang menjawab pertanyaan katalog, harga, dan jadwal dari data yang Bapak/Ibu setujui. Pertanyaan rumit diteruskan ke admin manusia lengkap dengan ringkasannya, jadi tidak ada chat yang hilang di luar jam kerja.",
      price: "Setup Rp1,5–3,5 jt · Rp349–799 rb/bulan",
      badge: "",
      features: [
        "Balas otomatis 24 jam, tidak mengarang harga",
        "Kualifikasi kebutuhan, budget, dan jadwal",
        "Follow-up terjadwal untuk leads yang belum closing",
        "Jalur resmi WhatsApp Business Platform",
      ],
      ctaText: "Minta pemetaan kebutuhan",
      ctaUrl: "",
      imageUrl: "",
      visible: true,
    },
    {
      name: "Paket Website Perusahaan + Form Leads",
      tagline: "Seperti website coding.in ini: profil, layanan, harga terbuka, form masuk ke dashboard",
      desc: "Website perusahaan yang dibangun untuk menghasilkan leads, bukan sekadar brosur online: layanan dan harga jelas, bukti kerja bisa dibuka, form penawaran masuk ke dashboard admin, dan tombol WhatsApp di setiap bagian penting.",
      price: "Rp2,9–5,9 jt · perawatan Rp150–350 rb/bulan",
      badge: "",
      features: [
        "Profil, layanan, portofolio, dan harga terbuka",
        "Form leads tersimpan rapi, bukan tercecer di chat",
        "SEO dasar + halaman per layanan",
        "Konten bisa diedit sendiri dari dashboard admin",
      ],
      ctaText: "Minta penawaran",
      ctaUrl: "",
      imageUrl: "",
      visible: true,
    },
    {
      name: "Dashboard Operasional",
      tagline: "Inventaris, pencairan, dan laporan terpantau dari satu layar",
      desc: "Dashboard untuk memantau stok, transaksi, dan pencairan tanpa rekap manual. Dibangun mengikuti alur data perusahaan Bapak/Ibu, dengan akses login per peran supaya angka sensitif tidak terbuka untuk semua orang.",
      price: "Setup Rp2–5 jt · Rp299–599 rb/bulan",
      badge: "",
      features: [
        "Pantau stok, penjualan, dan piutang real-time",
        "Login per peran: owner, admin, gudang",
        "Rekap harian dan mingguan otomatis",
        "Ringkasan bisa dikirim ke WhatsApp owner",
      ],
      ctaText: "Minta pemetaan kebutuhan",
      ctaUrl: "",
      imageUrl: "",
      visible: true,
    },
  ],
  portfolio: PORTFOLIO_DEFAULT,
  faqs: [
    {
      q: "WhatsApp-nya resmi atau tidak? Nomor saya aman?",
      a: "Untuk nomor utama perusahaan, coding.in memasang jalur resmi WhatsApp Business Platform dari Meta. Ada biaya per pesan dari Meta dan itu ditunjukkan apa adanya. Jalur tidak resmi lebih murah, tapi nomor bisa diblokir permanen, jadi tidak dipasang di nomor utama klien dan risikonya selalu disampaikan tertulis.",
    },
    {
      q: "AI-nya bisa mengarang harga atau janji ke pelanggan?",
      a: "Tidak, selama datanya benar. Asisten AI hanya menjawab dari katalog, harga, dan FAQ yang Bapak/Ibu setujui. Harga yang tidak ada di data tidak dikarang; pertanyaan di luar itu diteruskan ke admin manusia.",
    },
    {
      q: "Domain, akun, dan data milik siapa?",
      a: "Milik perusahaan Bapak/Ibu. Domain, akun layanan, dan data didaftarkan atas nama perusahaan, bukan coding.in. Kalau berhenti berlangganan perawatan, asetnya tetap di tangan Bapak/Ibu.",
    },
    {
      q: "Harus langsung ambil paket besar?",
      a: "Tidak. Sebagian besar kebutuhan cukup dimulai dari satu layanan, biasanya asisten WhatsApp atau booking online, lalu ditambah setelah yang pertama terbukti menghemat waktu admin.",
    },
    {
      q: "Data katalog dan harga saya belum rapi. Bagaimana?",
      a: "Itu normal dan menyusunnya bagian dari pekerjaan coding.in. Cukup sediakan daftar layanan dan harga yang berlaku, formatnya bebas. Basis pengetahuan AI disusun dari situ dan Bapak/Ibu menyetujui isinya sebelum live.",
    },
    {
      q: "Berapa lama sampai bisa dipakai?",
      a: "Asisten WhatsApp 3–7 hari setelah data katalog siap, booking online 1–2 minggu, website perusahaan 5–10 hari. Aplikasi internal dan mobile dibangun bertahap per modul.",
    },
  ],
};

function isObj(v: unknown): v is Record<string, unknown> {
  return typeof v === "object" && v !== null && !Array.isArray(v);
}

function str(v: unknown, fallback: string): string {
  return typeof v === "string" ? v : fallback;
}

function strArr(v: unknown, fallback: string[]): string[] {
  if (!Array.isArray(v)) return fallback;
  const out = v.filter((x): x is string => typeof x === "string");
  return out.length ? out : fallback;
}

// Gabungkan konten dari database di atas default, field demi field, supaya
// data lama/parsial tidak pernah merusak tampilan.
export function mergeContent(raw: unknown): SiteContent {
  const d = DEFAULT_CONTENT;
  if (!isObj(raw)) return d;
  const hero = isObj(raw.hero) ? raw.hero : {};
  const contact = isObj(raw.contact) ? raw.contact : {};
  const seoRaw = isObj(raw.seo) ? raw.seo : {};
  const orgRaw = isObj(seoRaw.organization) ? seoRaw.organization : {};
  const pagesRaw = isObj(seoRaw.pages) ? seoRaw.pages : {};
  const seo: Seo = {
    siteTitle: str(seoRaw.siteTitle, d.seo.siteTitle),
    titleTemplate: str(seoRaw.titleTemplate, d.seo.titleTemplate),
    description: str(seoRaw.description, d.seo.description),
    keywords: strArr(seoRaw.keywords, d.seo.keywords),
    ogTitle: str(seoRaw.ogTitle, d.seo.ogTitle),
    ogDescription: str(seoRaw.ogDescription, d.seo.ogDescription),
    ogImage: str(seoRaw.ogImage, d.seo.ogImage),
    twitterCard: seoRaw.twitterCard === "summary" ? "summary" : "summary_large_image",
    robotsIndex: seoRaw.robotsIndex !== false,
    googleVerification: str(seoRaw.googleVerification, d.seo.googleVerification),
    bingVerification: str(seoRaw.bingVerification, d.seo.bingVerification),
    organization: {
      name: str(orgRaw.name, d.seo.organization.name),
      url: str(orgRaw.url, d.seo.organization.url),
      logo: str(orgRaw.logo, d.seo.organization.logo),
      sameAs: Array.isArray(orgRaw.sameAs) ? orgRaw.sameAs.filter((x): x is string => typeof x === "string") : d.seo.organization.sameAs,
    },
    pages: Object.fromEntries(
      Object.entries(d.seo.pages).map(([k, def]) => {
        const pg = isObj(pagesRaw[k]) ? (pagesRaw[k] as Record<string, unknown>) : {};
        return [k, {
          title: str(pg.title, def.title),
          description: str(pg.description, def.description),
          keywords: Array.isArray(pg.keywords) ? pg.keywords.filter((x): x is string => typeof x === "string") : def.keywords,
        }];
      })
    ),
  };
  return {
    seo,
    announcement: str(raw.announcement, d.announcement),
    hero: {
      badge: str(hero.badge, d.hero.badge),
      titleLines: strArr(hero.titleLines, d.hero.titleLines),
      sub: str(hero.sub, d.hero.sub),
      noteStrong: str(hero.noteStrong, d.hero.noteStrong),
      note: str(hero.note, d.hero.note),
    },
    contact: {
      whatsappDisplay: str(contact.whatsappDisplay, d.contact.whatsappDisplay),
      whatsappNumber: str(contact.whatsappNumber, d.contact.whatsappNumber).replace(/\D/g, "") || d.contact.whatsappNumber,
      email: str(contact.email, d.contact.email),
      tiktok: str(contact.tiktok, d.contact.tiktok),
      github: str(contact.github, d.contact.github),
    },
    services: Array.isArray(raw.services) && raw.services.length
      ? raw.services.filter(isObj).map((s, i) => ({
          num: str(s.num, String(i + 1).padStart(2, "0")),
          title: str(s.title, ""),
          desc: str(s.desc, ""),
          points: strArr(s.points, []),
          fit: str(s.fit, ""),
          time: str(s.time, ""),
          price: str(s.price, ""),
        }))
      : d.services,
    tiers: Array.isArray(raw.tiers) && raw.tiers.length
      ? raw.tiers.filter(isObj).map((t) => ({
          name: str(t.name, ""),
          forWhom: str(t.forWhom, ""),
          price: str(t.price, ""),
          promoPrice: str(t.promoPrice, ""),
          promoNote: str(t.promoNote, ""),
          sub: str(t.sub, ""),
          points: strArr(t.points, []),
          hot: t.hot === true,
          badge: str(t.badge, ""),
        }))
      : d.tiers,
    prices: Array.isArray(raw.prices) && raw.prices.length
      ? raw.prices.filter(isObj).map((p) => ({
          name: str(p.name, ""),
          sub: str(p.sub, ""),
          setup: str(p.setup, ""),
          subscription: str(p.subscription, ""),
        }))
      : d.prices,
    products: Array.isArray(raw.products)
      ? raw.products.filter(isObj).map((p) => ({
          name: str(p.name, ""),
          tagline: str(p.tagline, ""),
          desc: str(p.desc, ""),
          price: str(p.price, ""),
          badge: str(p.badge, ""),
          features: strArr(p.features, []),
          ctaText: str(p.ctaText, "Minta penawaran"),
          ctaUrl: str(p.ctaUrl, ""),
          imageUrl: str(p.imageUrl, ""),
          visible: p.visible !== false,
        }))
      : d.products,
    portfolio: Array.isArray(raw.portfolio)
      ? raw.portfolio.filter(isObj).map((p) => ({
          name: str(p.name, ""),
          title: str(p.title, ""),
          desc: str(p.desc, ""),
          tech: strArr(p.tech, []),
          repo: str(p.repo, ""),
          live: str(p.live, ""),
          badge: str(p.badge, ""),
          imageUrl: str(p.imageUrl, ""),
          visible: p.visible !== false,
        }))
      : d.portfolio,
    faqs: Array.isArray(raw.faqs) && raw.faqs.length
      ? raw.faqs.filter(isObj).map((f) => ({ q: str(f.q, ""), a: str(f.a, "") }))
      : d.faqs,
  };
}

export function supabaseEnv(): { url: string; key: string } | null {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) return null;
  return { url: url.replace(/\/$/, ""), key };
}

export function supabaseHeaders(key: string): Record<string, string> {
  return {
    apikey: key,
    Authorization: `Bearer ${key}`,
    "Content-Type": "application/json",
  };
}

// Ambil konten dari Supabase (server-only). Selalu jatuh ke default bila
// env belum ada, baris belum ada, atau ada error apa pun.
export async function getContent(): Promise<SiteContent> {
  const env = supabaseEnv();
  if (!env) return DEFAULT_CONTENT;
  try {
    const res = await fetch(
      `${env.url}/rest/v1/site_content?key=eq.main&select=value`,
      { headers: supabaseHeaders(env.key), cache: "no-store" }
    );
    if (!res.ok) return DEFAULT_CONTENT;
    const rows = (await res.json()) as Array<{ value?: unknown }>;
    if (!Array.isArray(rows) || !rows.length) return DEFAULT_CONTENT;
    return mergeContent(rows[0].value);
  } catch {
    return DEFAULT_CONTENT;
  }
}
