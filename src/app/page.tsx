import LeadForm from "@/components/LeadForm";
import Motion from "@/components/Motion";
import SavingsCalc from "@/components/SavingsCalc";
import ChatWidget from "@/components/ChatWidget";

const WA_NUMBER = "6285117531567";
const waLink = (text: string) =>
  `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`;

const WA_MAIN = waLink(
  "Halo coding.in, saya dari [nama perusahaan]. Proses yang paling sering bikin admin kami lembur adalah: "
);

const services = [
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
    title: "Laporan otomatis ke WhatsApp owner",
    desc: "Penjualan, stok, dan piutang ditarik otomatis dari Excel atau Google Sheets. Ringkasannya masuk WhatsApp owner setiap pagi, tanpa rekap manual.",
    points: ["Rekap harian dan mingguan", "Peringatan stok menipis", "Peringatan piutang jatuh tempo"],
    fit: "Distributor, toko multi-cabang, seller e-commerce",
    time: "1–3 minggu per alur",
    price: "Setup Rp2–5 jt · Rp299–599 rb/bln",
  },
  {
    num: "05",
    title: "CRM pipeline sales berbasis WhatsApp",
    desc: "Leads tidak lagi tercecer di HP masing-masing sales. Setiap prospek punya status, penanggung jawab, dan pengingat follow-up. Harga flat per perusahaan, bukan per user.",
    points: ["Pipeline seluruh tim satu layar", "Pengingat follow-up otomatis", "Flat per perusahaan"],
    fit: "Properti, dealer, distributor B2B, tim sales 3–20 orang",
    time: "2–4 minggu",
    price: "Setup Rp3–6 jt · Rp399–799 rb/bln",
  },
  {
    num: "06",
    title: "Aplikasi internal sesuai SOP",
    desc: "Stok, invoice, absensi, approval, dan tracking order mengikuti cara kerja perusahaan Bapak/Ibu. Dibangun per modul, dibayar per tahap yang selesai.",
    points: ["Multi-role: owner, admin, gudang, sales", "Ekspor Excel, laporan per cabang", "Ruang lingkup tertulis di awal"],
    fit: "Perusahaan 20–200 karyawan, multi-cabang",
    time: "3–8 minggu bertahap",
    price: "Mulai Rp5 jt per modul",
  },
  {
    num: "07",
    title: "Aplikasi mobile Android",
    desc: "Untuk tim lapangan yang laporannya masih manual: kunjungan sales, absensi GPS dan foto, order katalog. Terhubung ke backend yang sama dengan sistem web.",
    points: ["Flutter, satu basis kode", "Terhubung sistem web", "MVP bertahap per fitur"],
    fit: "Distributor, jasa servis, logistik",
    time: "4–8 minggu untuk MVP",
    price: "Mulai Rp10 jt · perawatan Rp500 rb–1 jt/bln",
  },
];

const portfolio = [
  {
    name: "klinik_ads",
    title: "Website klinik + booking + asisten AI",
    desc: "Website ADA Dental Studio dengan booking slot real-time, live chat asisten AI, dan dashboard admin berbasis Google Sheets.",
    tech: ["Next.js", "React", "Firebase", "Google Sheets"],
    repo: "https://github.com/Thecaracter/klinik_ads",
    live: "https://klinik-ads.vercel.app",
    badge: "Live",
  },
  {
    name: "Lokana",
    title: "Aplikasi desktop ruang kerja admin",
    desc: "Semua dunia chat dalam satu ruang: WhatsApp pelanggan, Excel asli, panel notifikasi, dan AI Agent yang meminta izin sebelum bertindak.",
    tech: ["Rust", "Tauri", "TypeScript", "AI Agent"],
    repo: "https://github.com/Thecaracter/Lokana",
    badge: "Dalam pengembangan",
  },
  {
    name: "dikantin_kantin_side_GetX",
    title: "Dikantin — aplikasi kantin Flutter",
    desc: "Aplikasi mobile kantin sisi penjual dengan Flutter dan GetX, bagian dari produk Dikantin yang terbit di Play Store.",
    tech: ["Flutter", "Dart", "GetX"],
    repo: "https://github.com/Thecaracter/dikantin_kantin_side_GetX",
    badge: "Mobile",
  },
  {
    name: "inventaris",
    title: "Sistem inventaris web",
    desc: "Aplikasi pengelolaan stok berbasis web untuk mencatat barang masuk, keluar, dan sisa persediaan.",
    tech: ["TypeScript", "Next.js"],
    repo: "https://github.com/Thecaracter/inventaris",
    live: "https://inventaris-one-rose.vercel.app",
    badge: "Live",
  },
  {
    name: "sims_ppob",
    title: "SIMS PPOB — pembayaran digital",
    desc: "Aplikasi pembayaran PPOB berbasis web dengan alur transaksi dan riwayat pembayaran.",
    tech: ["TypeScript", "Next.js"],
    repo: "https://github.com/Thecaracter/sims_ppob",
    live: "https://sims-ppob-theta.vercel.app",
    badge: "Live",
  },
  {
    name: "Pendaftaran",
    title: "Sistem pendaftaran lomba Laravel",
    desc: "Aplikasi pendaftaran lomba berbasis Laravel dengan pengelolaan peserta dan data kompetisi.",
    tech: ["Laravel", "PHP", "MySQL"],
    repo: "https://github.com/Thecaracter/Pendaftaran",
    badge: "Laravel",
  },
];

const prices = [
  ["Asisten AI WhatsApp", "Termasuk basis pengetahuan dan pelatihan admin", "Rp1,5–3,5 juta", "Rp349–799 ribu/bln"],
  ["Booking online + pengingat WA", "Termasuk website booking bermerek perusahaan", "Rp1,5–3 juta", "Rp199–399 ribu/bln/cabang"],
  ["Website perusahaan", "Profil, layanan, portofolio, form leads, SEO lokal", "Rp2,9–5,9 juta", "Perawatan Rp150–350 ribu/bln"],
  ["Laporan otomatis ke WA owner", "Per alur laporan dari Excel/Google Sheets", "Rp2–5 juta", "Rp299–599 ribu/bln"],
  ["CRM pipeline sales", "Flat per perusahaan, bukan per user", "Rp3–6 juta", "Rp399–799 ribu/bln"],
  ["Aplikasi internal", "Per modul, dibayar per tahap selesai", "Mulai Rp5 juta", "Perawatan sesuai modul"],
  ["Aplikasi mobile Android (MVP)", "Terhubung backend web yang sama", "Mulai Rp10 juta", "Rp500 ribu–1 juta/bln"],
];

const faqs = [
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
];

const steps = [
  ["Ngobrol soal masalahnya", "Apa yang paling sering bikin admin lembur, order hilang, atau pelanggan tidak terbalas? Dari situ ditentukan satu masalah pertama."],
  ["Ruang lingkup tertulis", "Fitur, harga, waktu, dan yang tidak termasuk, ditulis sebelum mulai. Tambahan dibahas sebagai tahap berikutnya, bukan tagihan kejutan."],
  ["Demo yang bisa dicoba", "Bapak/Ibu dan admin mencoba versi berjalan sebelum pelunasan. Yang dinilai sistemnya, bukan janji di proposal."],
  ["Pelatihan admin", "Admin diajari sampai bisa jalan sendiri, dengan panduan singkat tertulis."],
  ["Serah terima & perawatan", "Domain, akun, dan data atas nama perusahaan. Perawatan bulanan tersedia tanpa kewajiban berlangganan selamanya."],
];

export default function Home() {
  return (
    <>
      <a className="skip" href="#layanan">Lewati ke layanan</a>
      <div className="scroll-progress" aria-hidden="true" />

      <header>
        <div className="wrap header-in">
          <a className="wordmark" href="#" aria-label="coding.in — ke atas">
            coding<span className="dot">.</span>in
          </a>
          <nav className="main" aria-label="Navigasi utama">
            <a href="#layanan">Layanan</a>
            <a href="#bukti">Bukti kerja</a>
            <a href="#cara-kerja">Cara kerja</a>
            <a href="#harga">Harga</a>
            <a href="#tentang">Tentang</a>
          </nav>
          <a className="btn small" href={WA_MAIN} target="_blank" rel="noopener noreferrer">
            Chat WhatsApp
          </a>
        </div>
      </header>

      <main>
        {/* HERO */}
        <section className="hero">
          <div className="hero-bg" aria-hidden="true"><span className="orbit orbit-a" /><span className="orbit orbit-b" /></div>
          <div className="wrap hero-grid">
            <div>
              <span className="pill"><span className="pulse" /> Demo klinik bisa dicoba sekarang</span>
              <h1>
                <span className="line"><span className="line-inner">Operasional bisnis rapi,</span></span>
                <span className="line"><span className="line-inner">tanpa admin</span></span>
                <span className="line"><span className="line-inner">kerja dua kali.</span></span>
              </h1>
              <p className="hero-sub">
                coding.in membangun asisten WhatsApp, booking online, website, dan laporan
                otomatis untuk klinik dan perusahaan jasa yang operasionalnya masih manual.
              </p>
              <div className="hero-cta">
                <a className="btn" href={WA_MAIN} target="_blank" rel="noopener noreferrer">
                  Minta pemetaan kebutuhan
                </a>
                <a className="btn ghost" href="https://klinik-ads.vercel.app" target="_blank" rel="noopener noreferrer">
                  Lihat demo live
                </a>
              </div>
              <p className="hero-note">
                <strong>Satu pintu untuk sistem operasional perusahaan.</strong> Harga dan ruang lingkup
                tertulis di awal, demo bisa dicoba sebelum pelunasan.
              </p>
            </div>

            <div className="app-wrap">
              <div className="float-chip chip-a" aria-hidden="true"><span className="pulse" /> Pengingat booking terkirim</div>
              <div className="float-chip chip-b" aria-hidden="true">Laporan owner · 07.00</div>
            <div className="app" aria-label="Contoh tampilan dashboard coding.in">
              <div className="app-head">
                <i /><i /><i />
                <span>dashboard.coding.in</span>
                <span className="app-tag">Contoh tampilan</span>
              </div>
              <div className="app-body">
                <aside className="app-side">
                  <strong>coding<span className="dot">.</span>in</strong>
                  <p className="on">Ringkasan</p>
                  <p>WhatsApp</p>
                  <p>Booking</p>
                  <p>Leads</p>
                  <p>Laporan</p>
                </aside>
                <div className="app-main">
                  <h3>Selamat pagi, Admin</h3>
                  <div className="app-cards">
                    <div className="app-card"><b>24 jam</b><span>chat pelanggan terjawab</span></div>
                    <div className="app-card"><b>Anti-bentrok</b><span>jadwal booking terkunci</span></div>
                    <div className="app-card"><b>Terpantau</b><span>leads dan follow-up sales</span></div>
                  </div>
                  <div className="chat-box">
                    <strong>Asisten WhatsApp</strong>
                    <div className="bubble">Halo, besok masih ada jadwal kosong?</div>
                    <div className="typing" aria-hidden="true"><i /><i /><i /></div>
                    <div className="bubble me">
                      Masih ada pukul 13.00 dan 15.30. Mau saya bantu amankan salah satunya?
                    </div>
                  </div>
                </div>
              </div>
            </div>
              <div className="app-toast" aria-hidden="true"><strong>Booking baru masuk</strong><span>Slot terkunci otomatis, admin terinfo.</span></div>
            </div>
          </div>

          <div className="industries" aria-label="Jenis bisnis yang dilayani">
            <div className="marquee">
              <div className="marquee-track">
                <span>Klinik</span><span>Percetakan</span><span>Katering</span>
                <span>Distributor</span><span>Properti</span><span>Logistik</span>
                <span aria-hidden="true">Klinik</span><span aria-hidden="true">Percetakan</span><span aria-hidden="true">Katering</span>
                <span aria-hidden="true">Distributor</span><span aria-hidden="true">Properti</span><span aria-hidden="true">Logistik</span>
              </div>
            </div>
          </div>

          <div className="wrap">
            <div className="proof">
              <div><b>Demo live</b><span>Website, booking, dan asisten AI ADA Dental Studio, Pluit</span></div>
              <div><b>Fokus operasional</b><span>Klinik, percetakan, katering, distributor, properti, logistik</span></div>
              <div><b>Sistem terhubung</b><span>WhatsApp, website, dan data admin dalam satu alur</span></div>
              <div><b>Harga terbuka</b><span>Kisaran tertulis di halaman ini sejak awal</span></div>
            </div>
          </div>
        </section>

        {/* LAYANAN */}
        <section className="block" id="layanan">
          <div className="wrap">
            <p className="eyebrow">Layanan</p>
            <h2>Tujuh sistem, satu prinsip: dipakai admin setiap hari.</h2>
            <p className="lead">
              Mulai dari satu yang paling terasa hasilnya. Semua harga kisaran awal untuk
              ruang lingkup standar, finalnya tertulis sebelum mulai.
            </p>
            <div className="svc-grid">
              {services.map((s) => (
                <article className="svc-card" key={s.num}>
                  <div className="svc-top">
                    <span className="svc-num">{s.num}</span>
                    <span className="svc-time">{s.time}</span>
                  </div>
                  <h3>{s.title}</h3>
                  <p>{s.desc}</p>
                  <ul>
                    {s.points.map((p) => <li key={p}>{p}</li>)}
                  </ul>
                  <div className="svc-foot">
                    <span>Cocok untuk: {s.fit}</span>
                    <strong>{s.price}</strong>
                  </div>
                </article>
              ))}
              <article className="svc-card svc-cta">
                <h3>Belum tahu butuh yang mana?</h3>
                <p>
                  Ceritakan satu proses yang paling sering bikin admin lembur. Tim coding.in membalas
                  dengan pemetaan awal: masalahnya apa, sistem apa yang cocok, kisaran biayanya.
                </p>
                <a className="btn" href={WA_MAIN} target="_blank" rel="noopener noreferrer">
                  Ceritakan masalahnya
                </a>
              </article>
            </div>
          </div>
        </section>

        {/* PERBANDINGAN + KALKULATOR */}
        <section className="block" id="perbandingan">
          <div className="wrap">
            <p className="eyebrow">Perbandingan</p>
            <h2>Manual seperti sekarang, atau sistem yang jalan sendiri.</h2>
            <div className="compare-grid">
              <div className="compare-card compare-old">
                <h3>Cara manual</h3>
                <ul>
                  <li>Chat malam baru terbalas pagi, calon pasien pindah ke kompetitor</li>
                  <li>Booking dicatat di buku atau spreadsheet, rawan bentrok jadwal</li>
                  <li>Admin rekap laporan satu-satu setiap hari</li>
                  <li>Follow-up leads bergantung ingatan admin</li>
                  <li>Owner tidak tahu angka hari ini sebelum rekap selesai</li>
                </ul>
              </div>
              <div className="compare-card compare-new">
                <h3>Dengan coding.in</h3>
                <ul>
                  <li>Asisten WhatsApp menjawab dan menerima booking 24 jam</li>
                  <li>Slot terkunci otomatis, pengingat terkirim sebelum jadwal</li>
                  <li>Laporan masuk ke WhatsApp owner setiap pagi</li>
                  <li>Pipeline leads terpantau, follow-up terjadwal</li>
                  <li>Admin fokus ke pelanggan yang benar-benar butuh manusia</li>
                </ul>
              </div>
            </div>
            <div className="calc-head">
              <h3>Berapa jam admin habis untuk chat?</h3>
              <p>Geser sesuai kondisi perusahaan Bapak/Ibu.</p>
            </div>
            <SavingsCalc />
          </div>
        </section>

        {/* BUKTI */}
        <section className="block" id="bukti">
          <div className="wrap">
            <p className="eyebrow">Bukti kerja</p>
            <h2>Yang bisa Bapak/Ibu buka dan coba sendiri, sekarang.</h2>
            <div className="case-grid">
              <div className="case-card">
                <span className="pill"><span className="pulse" /> Studi kasus · live</span>
                <h3>ADA Dental Studio — Pluit, Jakarta Utara</h3>
                <p>
                  Klinik gigi yang sebelumnya mengandalkan chat manual untuk reservasi.
                  Sekarang pasien memilih slot kosong dan memesan langsung di website,
                  pertanyaan umum dijawab asisten AI dari data klinik, dan admin mengelola
                  semuanya dari satu dashboard.
                </p>
                <div className="case-rows">
                  <div><b>Booking</b><span>Pilih dokter dan slot real-time, anti-bentrok</span></div>
                  <div><b>Asisten AI</b><span>Menjawab dari data klinik, tidak mengarang harga</span></div>
                  <div><b>Dashboard</b><span>Dokter, layanan, reservasi, FAQ tanpa menyentuh kode</span></div>
                  <div><b>Teknologi</b><span>Next.js, React, Google Sheets yang familiar bagi admin</span></div>
                </div>
                <a className="btn" href="https://klinik-ads.vercel.app" target="_blank" rel="noopener noreferrer">
                  Buka demo klinik-ads.vercel.app
                </a>
              </div>

              <div>
                <div className="honest-card">
                  <strong>Tidak ada testimoni di halaman ini.</strong>
                  <p>
                    coding.in tidak mencantumkan kutipan klien yang tidak bisa diverifikasi.
                    Buktinya demo yang bisa dibuka, portofolio repo di bawah, dan kanal perusahaan di TikTok{" "}
                    <b>@coding.in_</b> dan GitHub <b>Thecaracter</b>.
                  </p>
                </div>
              </div>
            </div>

            <figure className="demo-shot">
              <div className="demo-bar"><span /><span /><span /><b>klinik-ads.vercel.app</b></div>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/demo-klinik.jpg" alt="Tampilan website ADA Dental Studio yang dibuat coding.in" loading="lazy" />
              <figcaption>Screenshot asli website ADA Dental Studio. Klik demo di atas untuk mencoba booking dan asisten AI-nya langsung.</figcaption>
            </figure>

            <div className="portfolio-head">
              <div>
                <p className="eyebrow">Portofolio GitHub</p>
                <h3>Repo pilihan yang bisa Bapak/Ibu buka sendiri.</h3>
              </div>
              <a className="btn ghost" href="https://github.com/Thecaracter" target="_blank" rel="noopener noreferrer">
                Semua repo di GitHub
              </a>
            </div>
            <div className="portfolio-grid">
              {portfolio.map((item) => (
                <article className="repo-card" key={item.name}>
                  <div className="repo-top">
                    <span className="repo-name">{item.name}</span>
                    <span className="repo-badge">{item.badge}</span>
                  </div>
                  <h4>{item.title}</h4>
                  <p>{item.desc}</p>
                  <div className="chips">
                    {item.tech.map((t) => <span className="chip" key={t}>{t}</span>)}
                  </div>
                  <div className="repo-links">
                    <a href={item.repo} target="_blank" rel="noopener noreferrer">Lihat repo ↗</a>
                    {item.live && (
                      <a href={item.live} target="_blank" rel="noopener noreferrer">Buka live ↗</a>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* TENTANG PERUSAHAAN */}
        <section className="block" id="tentang">
          <div className="wrap about-grid">
            <div>
              <p className="eyebrow">Tentang perusahaan</p>
              <h2>Studio perangkat lunak untuk operasional perusahaan jasa.</h2>
              <p className="lead">
                coding.in adalah perusahaan pengembang perangkat lunak berbasis di Jakarta
                yang membangun sistem operasional untuk klinik dan perusahaan jasa:
                asisten WhatsApp, booking online, website penghasil leads, laporan
                otomatis, CRM, aplikasi internal, dan aplikasi mobile.
              </p>
              <p>
                Fokus perusahaan sempit dengan sengaja: bisnis yang order, booking, dan
                laporannya masih berjalan lewat chat dan rekap manual. Di bisnis seperti
                itu, sistem yang benar bukan yang paling canggih, tapi yang dipakai admin
                setiap hari tanpa perlu diingatkan.
              </p>
              <blockquote>
                “Kalau admin harus membuka tiga aplikasi untuk satu order, sistemnya yang
                salah — bukan adminnya.”
                <span>Prinsip kerja coding.in</span>
              </blockquote>
            </div>
            <div className="fact-card">
              <div className="fact"><span>Bidang usaha</span>Pengembangan perangkat lunak dan otomasi operasional perusahaan.</div>
              <div className="fact"><span>Layanan inti</span>Asisten AI WhatsApp, booking online, website perusahaan, laporan otomatis, CRM, aplikasi internal dan mobile.</div>
              <div className="fact"><span>Area layanan</span>Berbasis di Jakarta Barat, melayani Jabodetabek dan jarak jauh ke seluruh Indonesia.</div>
              <div className="fact"><span>Cara kerja sama</span>Pemetaan kebutuhan, penawaran tertulis, demo yang bisa dicoba, lalu pendampingan admin sampai sistem dipakai.</div>
              <div className="fact">
                <span>Teknologi</span>
                <div className="chips">
                  {["Laravel", "Next.js", "React", "Flutter", "Kotlin", "MySQL", "Firebase", "n8n", "WhatsApp Business API"].map((t) => (
                    <span className="chip" key={t}>{t}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CARA KERJA */}
        <section className="block" id="cara-kerja">
          <div className="wrap">
            <p className="eyebrow">Cara kerja</p>
            <h2>Jelas di awal, bisa dicoba di tengah, tidak mengunci di akhir.</h2>
            <div className="steps-progress" aria-hidden="true" />
            <div className="steps">
              {steps.map(([title, desc], i) => (
                <div className="step-card" key={title}>
                  <span className="step-n">{i + 1}</span>
                  <h3>{title}</h3>
                  <p>{desc}</p>
                </div>
              ))}
            </div>
            <div className="honest-grid">
              <div className="white-card">
                <p className="eyebrow">Kejujuran teknis</p>
                <p>
                  <strong>WhatsApp resmi vs tidak resmi.</strong> Jalur resmi Meta ada biaya
                  per pesan, tapi nomor perusahaan aman. Jalur tidak resmi lebih murah, namun
                  nomor bisa diblokir permanen — tidak dipasang di nomor utama klien.
                </p>
                <p>
                  <strong>AI dibatasi data.</strong> Asisten hanya menjawab dari katalog dan
                  FAQ yang disetujui. Di luar itu diteruskan ke manusia.
                </p>
              </div>
              <div className="white-card">
                <p className="eyebrow">Komitmen sederhana</p>
                <ul className="check-list">
                  <li>Harga dan ruang lingkup tertulis di awal</li>
                  <li>Demo berjalan sebelum pelunasan</li>
                  <li>Akun dan data milik perusahaan</li>
                  <li>Biaya pihak ketiga transparan, tanpa mark-up diam-diam</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* HARGA */}
        <section className="block" id="harga">
          <div className="wrap">
            <p className="eyebrow">Investasi</p>
            <h2>Harga dibuka di depan, bukan setelah negosiasi panjang.</h2>
            <p className="lead">
              Kisaran awal untuk ruang lingkup standar. Harga final tertulis setelah
              kebutuhan dipetakan dan tidak berubah di tengah pengerjaan.
            </p>
            <div className="tier-grid">
              <div className="tier-card">
                <p className="tier-name">Klinik Kecil</p>
                <p className="tier-for">Praktik mandiri dan klinik 1 cabang yang chat-nya mulai kewalahan.</p>
                <p className="tier-price">Mulai Rp1,5 jt<span>setup</span></p>
                <p className="tier-sub">Langganan mulai Rp349 rb/bulan</p>
                <ul>
                  <li>Asisten AI WhatsApp dari data klinik</li>
                  <li>Booking online 1 cabang</li>
                  <li>Pengingat jadwal otomatis</li>
                </ul>
                <a className="btn ghost" href="#mulai">Minta penawaran</a>
              </div>
              <div className="tier-card tier-hot">
                <span className="tier-badge">Paling dipilih</span>
                <p className="tier-name">Klinik Berkembang</p>
                <p className="tier-for">Klinik dengan admin khusus yang ingin booking, chat, dan laporan menyatu.</p>
                <p className="tier-price">Mulai Rp2,9 jt<span>setup</span></p>
                <p className="tier-sub">Langganan mulai Rp549 rb/bulan</p>
                <ul>
                  <li>Semua fitur Klinik Kecil</li>
                  <li>Website klinik penghasil leads</li>
                  <li>Laporan harian ke WhatsApp owner</li>
                  <li>Dashboard admin tanpa sentuh kode</li>
                </ul>
                <a className="btn" href="#mulai">Minta penawaran</a>
              </div>
              <div className="tier-card">
                <p className="tier-name">Multi-cabang &amp; Perusahaan</p>
                <p className="tier-for">Beberapa cabang atau perusahaan jasa dengan pipeline sales yang perlu terpantau.</p>
                <p className="tier-price">Mulai Rp5 jt<span>setup</span></p>
                <p className="tier-sub">Langganan mulai Rp799 rb/bulan</p>
                <ul>
                  <li>Semua fitur Klinik Berkembang</li>
                  <li>CRM pipeline berbasis WhatsApp</li>
                  <li>Aplikasi internal sesuai SOP</li>
                  <li>Pendampingan admin tiap cabang</li>
                </ul>
                <a className="btn ghost" href="#mulai">Minta penawaran</a>
              </div>
            </div>
            <p className="tier-note">Paket di atas titik awal untuk ruang lingkup standar. Rincian per layanan ada di tabel berikut.</p>
            <div className="price-card">
              <div className="table-scroll">
                <table className="price">
                  <thead>
                    <tr><th>Layanan</th><th>Setup / proyek</th><th className="r">Langganan</th></tr>
                  </thead>
                  <tbody>
                    {prices.map(([name, sub, setup, subsc]) => (
                      <tr key={name}>
                        <td><strong>{name}</strong><span className="sub">{sub}</span></td>
                        <td>{setup}</td>
                        <td className="r">{subsc}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
            <div className="price-notes">
              <div className="white-card">
                <p className="eyebrow">Catatan biaya</p>
                <ul className="check-list">
                  <li>Biaya pihak ketiga dibayar sesuai tagihan aslinya, ditunjukkan apa adanya.</li>
                  <li>Proyek: DP 40–50%, pelunasan setelah demo diterima.</li>
                  <li>Langganan minimum 3 bulan dibayar di muka, setelah itu bebas berhenti.</li>
                </ul>
              </div>
              <div className="white-card accent">
                <strong>Mulai dari yang kecil itu wajar.</strong>
                <p>
                  Sebagian besar kebutuhan cukup dimulai dari satu layanan, biasanya asisten
                  WhatsApp atau booking, lalu ditambah setelah terbukti menghemat waktu admin.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="block" id="faq">
          <div className="wrap narrow">
            <p className="eyebrow">Pertanyaan umum</p>
            <h2>Yang biasanya ditanyakan sebelum mulai.</h2>
            <div className="faq-list">
              {faqs.map((f) => (
                <details className="faq" key={f.q}>
                  <summary>{f.q}<span className="plus" aria-hidden="true">+</span></summary>
                  <p>{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* FORM */}
        <section className="block" id="penawaran">
          <div className="wrap lead-grid">
            <div>
              <p className="eyebrow">Minta penawaran</p>
              <h2>Tidak sempat chat panjang? Isi form ini saja.</h2>
              <p className="lead">
                Ceritakan satu proses yang paling sering bikin admin lembur. tim coding.in membaca
                sendiri setiap kiriman dan membalas lewat WhatsApp dengan pemetaan awal.
              </p>
              <p className="form-alt">
                Lebih suka langsung chat?{" "}
                <a href={WA_MAIN} target="_blank" rel="noopener noreferrer">WhatsApp 0851-1753-1567</a>.
                Dua-duanya sampai ke orang yang sama.
              </p>
            </div>
            <LeadForm />
          </div>
        </section>

        {/* KONTAK */}
        <section className="closing-wrap" id="kontak">
          <div className="wrap">
            <div className="closing">
              <p className="wordmark big">coding<span className="dot">.</span>in</p>
              <h2>Ceritakan satu proses yang paling sering bikin admin Bapak/Ibu lembur. Dari situ kita mulai.</h2>
              <div className="closing-cta">
                <a className="btn amber" href={WA_MAIN} target="_blank" rel="noopener noreferrer">
                  Chat WhatsApp sekarang
                </a>
                <span>Dibalas tim coding.in pada jam kerja, dengan konteks kebutuhan perusahaan Bapak/Ibu.</span>
              </div>
              <div className="contact-grid">
                <div><span>WhatsApp</span><a href={WA_MAIN} target="_blank" rel="noopener noreferrer">0851-1753-1567</a></div>
                <div><span>Email</span><a href="mailto:rizqinurandiputra1@gmail.com">rizqinurandiputra1@gmail.com</a></div>
                <div><span>TikTok</span><a href="https://www.tiktok.com/@coding.in_" target="_blank" rel="noopener noreferrer">@coding.in_</a></div>
                <div><span>GitHub</span><a href="https://github.com/Thecaracter" target="_blank" rel="noopener noreferrer">github.com/Thecaracter</a></div>
                <div><span>Demo live</span><a href="https://klinik-ads.vercel.app" target="_blank" rel="noopener noreferrer">klinik-ads.vercel.app</a></div>
                <div><span>Basis</span>Cengkareng, Jakarta Barat · Jabodetabek dan jarak jauh</div>
              </div>
              <footer>
                <span>© 2026 coding.in — Jakarta</span>
                <span>Satu masalah dulu. Baru sistemnya.</span>
              </footer>
            </div>
          </div>
        </section>
      </main>

      <Motion />
        <ChatWidget />
      <div className="sticky-cta">
        <a href={WA_MAIN} target="_blank" rel="noopener noreferrer">
          Chat WhatsApp — 0851-1753-1567
        </a>
      </div>
    </>
  );
}
