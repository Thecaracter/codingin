import LeadForm from "@/components/LeadForm";

const WA_NUMBER = "6285117531567";
const waLink = (text: string) =>
  `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`;

const WA_MAIN = waLink(
  "Halo Rizqi, saya dari [nama perusahaan]. Proses yang paling sering bikin admin kami lembur adalah: "
);

const services = [
  {
    num: "01",
    title: "Asisten AI WhatsApp untuk CS & sales",
    desc: "Chat yang masuk di luar jam kerja tetap terbalas dari katalog, harga, dan FAQ bisnis Bapak/Ibu — bukan karangan AI. Pertanyaan yang rumit diteruskan ke admin manusia lengkap dengan ringkasannya, jadi admin tidak membaca ulang dari awal.",
    points: [
      "Balas otomatis 24 jam dari data resmi bisnis",
      "Kualifikasi leads: kebutuhan, budget, jadwal",
      "Follow-up terjadwal dan laporan jumlah chat",
    ],
    fit: "Klinik, percetakan, katering, distributor, properti, jasa B2B.",
    time: "3–7 hari setelah data katalog siap.",
    price: "Setup Rp1,5–3,5 juta · langganan Rp349–799 ribu/bulan",
  },
  {
    num: "02",
    title: "Booking online + pengingat WhatsApp",
    desc: "Pelanggan memilih layanan, petugas, dan jam sendiri di website. Jadwal terkunci otomatis sehingga tidak bentrok, data masuk ke dashboard admin, dan pengingat terkirim sebelum jadwalnya — mengurangi pelanggan yang lupa datang.",
    points: [
      "Anti-bentrok dan reschedule mandiri",
      "Pengingat H-1 dan 2 jam sebelum jadwal",
      "Dashboard admin per cabang",
    ],
    fit: "Klinik, salon, bengkel, studio, kursus, rental.",
    time: "1–2 minggu.",
    price: "Setup Rp1,5–3 juta · langganan Rp199–399 ribu/bulan/cabang",
  },
  {
    num: "03",
    title: "Website perusahaan yang menghasilkan leads",
    desc: "Bukan sekadar brosur online. Website dibangun supaya calon klien B2B percaya, menemukan Bapak/Ibu di Google, dan menghubungi lewat tombol WhatsApp yang klik-nya tercatat — jadi ketahuan halaman mana yang menghasilkan chat.",
    points: [
      "Profil, layanan, portofolio, dan form leads",
      "SEO lokal dan Google Business Profile dibantu setup",
      "Domain dan akun atas nama perusahaan Bapak/Ibu",
    ],
    fit: "Supplier, kontraktor, ekspedisi, konsultan, klinik, sekolah.",
    time: "5–10 hari.",
    price: "Rp2,9–5,9 juta · perawatan Rp150–350 ribu/bulan",
  },
  {
    num: "04",
    title: "Laporan otomatis ke WhatsApp owner",
    desc: "Data penjualan, stok, dan piutang yang sekarang direkap manual ditarik otomatis dari Excel atau Google Sheets. Ringkasannya masuk ke WhatsApp owner setiap pagi — tanpa admin copy-paste, tanpa menunggu akhir minggu.",
    points: [
      "Rekap harian/mingguan dan grafik yang terbaca sekilas",
      "Peringatan stok menipis dan piutang jatuh tempo",
    ],
    fit: "Distributor, toko multi-cabang, seller e-commerce, kontraktor.",
    time: "1–3 minggu per alur laporan.",
    price: "Setup Rp2–5 juta · langganan Rp299–599 ribu/bulan",
  },
  {
    num: "05",
    title: "CRM pipeline sales berbasis WhatsApp",
    desc: "Leads dari iklan dan chat tidak lagi tercecer di HP masing-masing sales. Setiap prospek punya status, penanggung jawab, dan pengingat follow-up. Owner melihat pipeline seluruh tim dalam satu layar. Harga langganan flat per perusahaan, bukan per user — tim sales bertambah, biaya tidak ikut membengkak.",
    points: [],
    fit: "Properti, dealer, distributor B2B, jasa dengan tim sales 3–20 orang.",
    time: "2–4 minggu.",
    price: "Setup Rp3–6 juta · langganan Rp399–799 ribu/bulan",
  },
  {
    num: "06",
    title: "Aplikasi internal sesuai SOP perusahaan",
    desc: "Stok, invoice, absensi, approval, dan tracking order yang mengikuti cara kerja perusahaan Bapak/Ibu — bukan memaksa tim mengikuti cara kerja software jadi. Dibangun per modul, dibayar per tahap yang selesai dan bisa dicoba.",
    points: [
      "Multi-role: owner, admin, gudang, sales",
      "Ekspor Excel dan laporan per cabang",
      "Ruang lingkup tertulis sebelum mulai",
    ],
    fit: "Perusahaan 20–200 karyawan, multi-cabang.",
    time: "3–8 minggu, bertahap.",
    price: "Mulai Rp5 juta per modul",
  },
  {
    num: "07",
    title: "Aplikasi mobile Android",
    desc: "Untuk tim lapangan yang laporannya masih manual — kunjungan sales, absensi GPS dan foto, order katalog — atau kanal order khusus pelanggan. Dibangun dengan Flutter, terhubung ke backend yang sama dengan sistem web.",
    points: [],
    fit: "Distributor dengan sales lapangan, jasa servis, logistik.",
    time: "4–8 minggu untuk MVP.",
    price: "Mulai Rp10 juta · perawatan Rp500 ribu–1 juta/bulan",
  },
];

const prices = [
  ["Asisten AI WhatsApp", "Termasuk penyusunan basis pengetahuan dan pelatihan admin", "Rp1,5–3,5 juta", "Rp349–799 ribu/bln"],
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
    a: "coding.in memasang jalur resmi WhatsApp Business Platform dari Meta untuk nomor utama perusahaan. Memang ada biaya per pesan dari Meta, dan itu ditunjukkan apa adanya. Jalur tidak resmi lebih murah, tapi nomor bisa diblokir permanen — coding.in tidak memasangnya di nomor utama klien, dan risikonya selalu disampaikan tertulis sebelum Bapak/Ibu memutuskan.",
  },
  {
    q: "AI-nya bisa mengarang harga atau janji ke pelanggan?",
    a: "Tidak, selama datanya benar. Asisten AI hanya menjawab dari katalog, harga, dan FAQ yang Bapak/Ibu setujui. Harga yang tidak ada di data tidak akan dikarang; pertanyaan di luar itu diteruskan ke admin manusia lengkap dengan ringkasannya.",
  },
  {
    q: "Domain, akun, dan data milik siapa?",
    a: "Milik perusahaan Bapak/Ibu. Domain, akun layanan, dan data didaftarkan atas nama perusahaan, bukan atas nama coding.in. Kalau suatu hari berhenti berlangganan perawatan, asetnya tetap di tangan Bapak/Ibu.",
  },
  {
    q: "Harus langsung ambil paket besar?",
    a: "Tidak. Sebagian besar kebutuhan cukup dimulai dari satu layanan — biasanya asisten WhatsApp atau booking online — lalu ditambah setelah yang pertama terbukti menghemat waktu admin. Satu masalah dulu, baru sistemnya.",
  },
  {
    q: "Saya belum punya data katalog/harga yang rapi. Bagaimana?",
    a: "Itu normal, dan menyusunnya adalah bagian dari pekerjaan coding.in. Bapak/Ibu cukup menyediakan daftar layanan dan harga yang berlaku — formatnya bebas, dari foto price list sampai spreadsheet berantakan. Basis pengetahuan AI disusun dari situ dan Bapak/Ibu yang menyetujui isinya sebelum live.",
  },
  {
    q: "Berapa lama sampai bisa dipakai?",
    a: "Asisten WhatsApp 3–7 hari setelah data katalog siap, booking online 1–2 minggu, website perusahaan 5–10 hari. Aplikasi internal dan mobile dibangun bertahap per modul, dan setiap tahap bisa dicoba sebelum lanjut ke tahap berikutnya.",
  },
];

export default function Home() {
  return (
    <>
      <a className="skip" href="#layanan">Lewati ke layanan</a>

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
        <div className="wrap hero">
          <div className="hero-grid">
            <div>
              <p className="mono eyebrow">Studio perangkat lunak independen · Jakarta</p>
              <h1>
                Chat terbalas. Booking rapi. Laporan <em>jadi sendiri.</em>
              </h1>
              <p className="hero-sub">
                coding.in membangun website, sistem booking, dan otomasi WhatsApp untuk
                klinik, percetakan, katering, distributor, dan bisnis jasa yang
                operasionalnya masih manual. Dikerjakan langsung oleh founder-nya —
                bukan dilempar ke freelancer anonim.
              </p>
              <div className="hero-cta">
                <a className="btn" href={WA_MAIN} target="_blank" rel="noopener noreferrer">
                  Ceritakan masalahnya
                </a>
                <a className="btn ghost" href="https://klinik-ads.vercel.app" target="_blank" rel="noopener noreferrer">
                  Lihat demo live
                </a>
              </div>
              <p className="hero-note">
                Pesan pertama cukup nama perusahaan dan satu proses yang ingin dirapikan.
                Tidak perlu menyiapkan dokumen apa pun.
              </p>
            </div>

            <div className="problems" aria-label="Masalah yang diselesaikan">
              <p className="mono p-head">Tiga masalah yang paling sering datang</p>
              <div className="problem">
                <span>Chat pelanggan masuk malam hari, baru terbalas pagi</span>
                <span className="mono">01</span>
              </div>
              <div className="problem">
                <span>Jadwal booking dicatat di buku atau spreadsheet terpisah</span>
                <span className="mono">02</span>
              </div>
              <div className="problem">
                <span>Laporan penjualan direkap admin satu-satu setiap hari</span>
                <span className="mono">03</span>
              </div>
              <div className="problem">
                <span>Leads tercecer di HP masing-masing sales, tidak ada follow-up</span>
                <span className="mono">04</span>
              </div>
            </div>
          </div>

          <div className="proof">
            <div>
              <span className="big">Demo bisa dibuka sekarang</span>
              <span className="lbl">Website + booking + asisten AI ADA Dental Studio, Pluit</span>
            </div>
            <div>
              <span className="big">IPK 3,90</span>
              <span className="lbl">D3 Manajemen Informatika, Politeknik Negeri Jember, Dengan Pujian</span>
            </div>
            <div>
              <span className="big">Juara 1 Web Apps 2023</span>
              <span className="lbl">Sertifikasi BNSP Junior Mobile Programmer</span>
            </div>
            <div>
              <span className="big">Harga dibuka di depan</span>
              <span className="lbl">Kisaran tertulis di halaman ini, bukan setelah negosiasi panjang</span>
            </div>
          </div>
        </div>

        {/* LAYANAN */}
        <section className="block" id="layanan">
          <div className="wrap">
            <div className="sec-head">
              <p className="mono" style={{ color: "var(--green)" }}>Layanan</p>
              <span className="no">01 — 07</span>
            </div>
            <h2>Tujuh sistem, satu prinsip: dipakai admin setiap hari.</h2>
            <p className="lead" style={{ marginBottom: 44 }}>
              Klik tiap layanan untuk melihat isinya, cocok untuk siapa, waktu pengerjaan,
              dan kisaran harganya. Mulai dari satu yang paling terasa hasilnya.
            </p>

            {services.map((s, i) => (
              <details className="svc" key={s.num} open={i === 0}>
                <summary>
                  <span className="num">{s.num}</span>
                  <h3>{s.title}</h3>
                  <span className="plus" aria-hidden="true">+</span>
                </summary>
                <div className="svc-body">
                  <span />
                  <div className="desc">
                    <p>{s.desc}</p>
                    {s.points.length > 0 && (
                      <ul>
                        {s.points.map((p) => (
                          <li key={p}>{p}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                  <div className="svc-meta">
                    <div className="row">
                      <b>Cocok untuk</b>
                      {s.fit}
                    </div>
                    <div className="row">
                      <b>Waktu</b>
                      {s.time}
                    </div>
                    <div className="row">
                      <b>Investasi</b>
                      {s.price}
                    </div>
                  </div>
                </div>
              </details>
            ))}
          </div>
        </section>

        {/* BUKTI */}
        <section className="block" id="bukti">
          <div className="wrap">
            <div className="sec-head">
              <p className="mono" style={{ color: "var(--green)" }}>Bukti kerja</p>
              <span className="no">DEMO LIVE</span>
            </div>
            <h2>Yang bisa Bapak/Ibu buka dan coba sendiri, sekarang.</h2>

            <div className="case-grid" style={{ marginTop: 36 }}>
              <div className="case-panel">
                <p className="mono" style={{ color: "var(--green)" }}>Studi kasus · live</p>
                <h3>ADA Dental Studio — Pluit, Jakarta Utara</h3>
                <p>
                  Klinik gigi yang sebelumnya mengandalkan chat manual untuk reservasi.
                  Sekarang pasien melihat jadwal dokter, memilih slot kosong, dan memesan
                  langsung di website. Pertanyaan umum dijawab asisten AI dari data klinik,
                  dan admin mengelola dokter, layanan, serta reservasi dari satu dashboard.
                </p>
                <table className="case-table">
                  <tbody>
                    <tr>
                      <td>Booking</td>
                      <td>Pilih dokter dan slot kosong secara real-time, anti-bentrok</td>
                    </tr>
                    <tr>
                      <td>Asisten AI</td>
                      <td>Menjawab dari data layanan dan FAQ klinik; tidak mengarang harga, tidak mendiagnosis</td>
                    </tr>
                    <tr>
                      <td>Dashboard admin</td>
                      <td>Kelola dokter, layanan, testimoni, FAQ, dan artikel tanpa menyentuh kode</td>
                    </tr>
                    <tr>
                      <td>Teknologi</td>
                      <td>Next.js, React, Google Sheets sebagai backend yang familiar bagi admin</td>
                    </tr>
                  </tbody>
                </table>
                <p style={{ marginTop: 26 }}>
                  Coba langsung, tanpa login dan tanpa bayar:
                  <br />
                  <a className="demo-link" href="https://klinik-ads.vercel.app" target="_blank" rel="noopener noreferrer">
                    klinik-ads.vercel.app
                  </a>
                </p>
                <p style={{ marginTop: 12, color: "var(--muted)", fontSize: 15 }}>
                  Sistem yang sama bisa disesuaikan untuk klinik, salon, bengkel, atau bisnis
                  booking lain — dengan nama, layanan, dan jadwal Bapak/Ibu sendiri.
                </p>
              </div>

              <div>
                <p className="mono" style={{ color: "var(--muted)", marginBottom: 8 }}>
                  Proyek terpilih lainnya
                </p>
                <div className="proj">
                  <strong>Dikantin</strong>
                  <span>Aplikasi Android/iOS, terbit di Play Store.</span>
                </div>
                <div className="proj">
                  <strong>Warta Vibe</strong>
                  <span>Otomasi konten dengan n8n dan Astro.</span>
                </div>
                <div className="proj">
                  <strong>Inventori &amp; SIMS PPOB</strong>
                  <span>Aplikasi pengelolaan stok dan pembayaran.</span>
                </div>
                <div className="proj">
                  <strong>Aplikasi BPS Probolinggo</strong>
                  <span>Aplikasi pendataan untuk kebutuhan survei.</span>
                </div>
                <div className="proj">
                  <strong>Lokana</strong>
                  <span>
                    Aplikasi desktop ruang kerja admin: WhatsApp pelanggan, Excel asli, dan AI
                    yang meminta izin sebelum bertindak. Dalam pengembangan dan pengujian —
                    belum dijual sampai lolos uji di PC selain milik pengembangnya.
                  </span>
                </div>

                <div className="amber-panel">
                  <p><strong>Tidak ada testimoni di halaman ini.</strong></p>
                  <p>
                    coding.in tidak mencantumkan kutipan klien yang tidak bisa diverifikasi.
                    Bukti yang ditawarkan adalah demo yang bisa dibuka dan founder yang bisa
                    dicek rekam jejaknya di TikTok <strong>@coding.in_</strong> dan GitHub{" "}
                    <strong>Thecaracter</strong>.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* TENTANG */}
        <section className="block" id="tentang">
          <div className="wrap">
            <div className="sec-head">
              <p className="mono" style={{ color: "var(--green)" }}>Tentang</p>
              <span className="no">FOUNDER</span>
            </div>
            <h2>Dikerjakan langsung oleh orang yang Bapak/Ibu ajak bicara.</h2>

            <div className="about-grid" style={{ marginTop: 28 }}>
              <div>
                <p className="lead">
                  coding.in adalah studio perangkat lunak independen di Jakarta. Bukan agency
                  besar, dan pekerjaan tidak dilempar ke freelancer anonim. Yang menggali
                  kebutuhan, menulis kode, dan mengajari admin memakai sistemnya adalah orang
                  yang sama: <strong>Rizqi Nur Andi Putra</strong>.
                </p>
                <p>
                  Fokusnya sempit dengan sengaja: bisnis jasa dan operasional yang order,
                  booking, dan laporannya masih berjalan lewat chat dan rekap manual. Di
                  bisnis seperti itu, sistem yang benar bukan yang paling canggih, tapi yang
                  dipakai admin setiap hari tanpa perlu diingatkan.
                </p>
                <p>
                  Karena itu setiap proyek dimulai dari satu masalah yang paling terasa,
                  dibuatkan versi yang bisa langsung dipakai, lalu dikembangkan setelah
                  terbukti jalan di operasional nyata.
                </p>
                <div className="quote">
                  “Kalau admin harus membuka tiga aplikasi untuk satu order, sistemnya yang
                  salah — bukan adminnya.”
                  <span className="mono">Prinsip kerja coding.in</span>
                </div>
              </div>

              <div>
                <div className="fact">
                  <span className="k mono">Basis</span>
                  Cengkareng, Jakarta Barat. Melayani Jabodetabek dan jarak jauh.
                </div>
                <div className="fact">
                  <span className="k mono">Founder</span>
                  Rizqi Nur Andi Putra — full-stack developer, 2+ tahun di software house dan freelance.
                </div>
                <div className="fact">
                  <span className="k mono">Pendidikan</span>
                  D3 Manajemen Informatika, Politeknik Negeri Jember. IPK 3,90, Dengan Pujian.
                </div>
                <div className="fact">
                  <span className="k mono">Pengakuan</span>
                  Juara 1 Web Apps 2023. Sertifikasi BNSP Junior Mobile Programmer. Pemateri
                  workshop Laravel dan React JS.
                </div>
                <div className="fact">
                  <span className="k mono">Teknologi yang dipakai</span>
                  <div className="chips">
                    {["Laravel", "Next.js", "React", "Flutter", "Kotlin", "MySQL", "Firebase", "n8n", "WhatsApp Business API"].map(
                      (t) => (
                        <span className="chip" key={t}>{t}</span>
                      )
                    )}
                  </div>
                  <span style={{ color: "var(--muted)", fontSize: 14.5 }}>
                    Dipilih mengikuti kebutuhan dan biaya operasional, bukan mengikuti tren.
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CARA KERJA */}
        <section className="block" id="cara-kerja">
          <div className="wrap">
            <div className="sec-head">
              <p className="mono" style={{ color: "var(--green)" }}>Cara kerja</p>
              <span className="no">5 LANGKAH</span>
            </div>
            <h2>Jelas di awal, bisa dicoba di tengah, tidak mengunci di akhir.</h2>

            <div style={{ marginTop: 36 }}>
              <div className="step">
                <span className="n">1</span>
                <h3>Ngobrol soal masalahnya</h3>
                <p>
                  Bukan langsung soal fitur. <b>Apa yang paling sering bikin admin lembur,
                  order hilang, atau pelanggan tidak terbalas?</b> Dari situ ditentukan satu
                  masalah pertama yang diselesaikan.
                </p>
              </div>
              <div className="step">
                <span className="n">2</span>
                <h3>Ruang lingkup tertulis</h3>
                <p>
                  Fitur, harga, waktu, dan yang <b>tidak</b> termasuk, ditulis sebelum mulai.
                  Kalau di tengah jalan ada tambahan, dibahas sebagai tahap berikutnya —
                  bukan tagihan kejutan.
                </p>
              </div>
              <div className="step">
                <span className="n">3</span>
                <h3>Demo yang bisa dicoba</h3>
                <p>
                  Bapak/Ibu dan admin mencoba versi berjalan sebelum pelunasan.{" "}
                  <b>Yang dinilai adalah sistemnya, bukan janji di proposal.</b>
                </p>
              </div>
              <div className="step">
                <span className="n">4</span>
                <h3>Pelatihan admin</h3>
                <p>
                  Admin diajari sampai bisa jalan sendiri, dengan panduan singkat tertulis.
                  Sistem yang hanya dipahami pembuatnya adalah beban, bukan aset.
                </p>
              </div>
              <div className="step">
                <span className="n">5</span>
                <h3>Serah terima &amp; perawatan</h3>
                <p>
                  Domain, akun, dan data atas nama perusahaan Bapak/Ibu. Perawatan bulanan
                  tersedia untuk update, backup, dan laporan —{" "}
                  <b>tanpa kewajiban berlangganan selamanya.</b>
                </p>
              </div>
            </div>

            <div className="honest">
              <div>
                <p className="mono" style={{ color: "var(--green)" }}>Kejujuran teknis</p>
                <p style={{ marginTop: 14 }}>
                  <strong>WhatsApp resmi vs tidak resmi.</strong> Jalur resmi Meta memang ada
                  biaya per pesan, tapi nomor perusahaan aman. Jalur tidak resmi lebih murah,
                  namun nomor bisa diblokir permanen — coding.in tidak memasangnya di nomor
                  utama klien, dan risikonya selalu disampaikan tertulis.
                </p>
                <p>
                  <strong>AI dibatasi data.</strong> Asisten AI hanya menjawab dari katalog dan
                  FAQ yang Bapak/Ibu setujui. Harga yang tidak ada di data tidak akan dikarang;
                  pertanyaan di luar itu diteruskan ke manusia.
                </p>
              </div>
              <div className="commit">
                <p className="mono" style={{ color: "var(--green)" }}>Komitmen sederhana</p>
                <ul>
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
            <div className="sec-head">
              <p className="mono" style={{ color: "var(--green)" }}>Investasi</p>
              <span className="no">TERBUKA</span>
            </div>
            <h2>Harga dibuka di depan, bukan setelah negosiasi panjang.</h2>
            <p className="lead">
              Angka berikut adalah kisaran awal untuk ruang lingkup standar. Harga final
              ditetapkan tertulis setelah kebutuhan dipetakan — dan tidak berubah di tengah
              pengerjaan untuk ruang lingkup yang sama.
            </p>

            <div className="table-scroll">
              <table className="price">
                <thead>
                  <tr>
                    <th>Layanan</th>
                    <th>Setup / proyek</th>
                    <th className="r">Langganan</th>
                  </tr>
                </thead>
                <tbody>
                  {prices.map(([name, sub, setup, subsc]) => (
                    <tr key={name}>
                      <td>
                        <strong>{name}</strong>
                        <span className="sub">{sub}</span>
                      </td>
                      <td>{setup}</td>
                      <td className="r">{subsc}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="price-notes">
              <div>
                <p className="mono" style={{ color: "var(--green)" }}>Catatan biaya</p>
                <ul>
                  <li>
                    Biaya pihak ketiga — domain, server, dan pesan WhatsApp resmi Meta —
                    dibayar sesuai tagihan aslinya, ditunjukkan apa adanya.
                  </li>
                  <li>Proyek: DP 40–50%, pelunasan setelah demo diterima.</li>
                  <li>Langganan: minimum 3 bulan, dibayar di muka, berhenti setelah itu bebas.</li>
                </ul>
              </div>
              <div className="commit">
                <p><strong>Mulai dari yang kecil itu wajar.</strong></p>
                <p style={{ marginTop: 10, fontSize: 15.5 }}>
                  Sebagian besar kebutuhan cukup dimulai dari satu layanan — biasanya asisten
                  WhatsApp atau booking — lalu ditambah setelah yang pertama terbukti
                  menghemat waktu admin.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="block" id="faq">
          <div className="wrap">
            <div className="sec-head">
              <p className="mono" style={{ color: "var(--green)" }}>Pertanyaan umum</p>
              <span className="no">FAQ</span>
            </div>
            <h2>Yang biasanya ditanyakan sebelum mulai.</h2>
            <div style={{ marginTop: 30 }}>
              {faqs.map((f) => (
                <details className="faq" key={f.q}>
                  <summary>
                    {f.q}
                    <span className="plus" aria-hidden="true">+</span>
                  </summary>
                  <p>{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>


        {/* FORM PENAWARAN */}
        <section className="block" id="penawaran">
          <div className="wrap">
            <div className="sec-head">
              <p className="mono" style={{ color: "var(--green)" }}>Minta penawaran</p>
              <span className="no">FORM LEADS</span>
            </div>
            <h2>Tidak sempat chat panjang? Isi form ini saja.</h2>
            <div className="lead-grid">
              <div>
                <p className="lead">
                  Ceritakan satu proses yang paling sering bikin admin lembur. Rizqi membaca
                  sendiri setiap kiriman dan membalas lewat WhatsApp dengan pemetaan awal:
                  masalahnya apa, sistem apa yang cocok, dan kisaran biayanya.
                </p>
                <p style={{ marginTop: 18, color: "var(--muted)" }}>
                  Lebih suka langsung chat?{" "}
                  <a href={WA_MAIN} target="_blank" rel="noopener noreferrer">
                    WhatsApp 0851-1753-1567
                  </a>
                  . Dua-duanya sampai ke orang yang sama.
                </p>
              </div>
              <LeadForm />
            </div>
          </div>
        </section>

        {/* KONTAK */}
        <section className="closing" id="kontak">
          <div className="wrap">
            <p className="mono" style={{ color: "var(--amber)" }}>Kontak</p>
            <p className="wordmark" style={{ marginTop: 18 }}>
              coding<span className="dot">.</span>in
            </p>
            <h2 style={{ marginTop: 26 }}>
              Ceritakan satu proses yang paling sering bikin admin Bapak/Ibu lembur.{" "}
              <em>Dari situ kita mulai.</em>
            </h2>

            <div className="closing-cta">
              <a className="btn amber" href={WA_MAIN} target="_blank" rel="noopener noreferrer">
                Chat WhatsApp sekarang
              </a>
              <span className="closing-note">
                Dibalas langsung oleh Rizqi, founder coding.in — bukan bot, bukan admin
                bergilir. (Bot-nya untuk klien.)
              </span>
            </div>

            <div className="contact-rows">
              <div className="contact-row">
                <span className="k mono">WhatsApp</span>
                <span>
                  <a href={WA_MAIN} target="_blank" rel="noopener noreferrer">0851-1753-1567</a>
                  {" "}— Rizqi Nur Andi Putra, founder
                </span>
              </div>
              <div className="contact-row">
                <span className="k mono">Email</span>
                <span>
                  <a href="mailto:rizqinurandiputra1@gmail.com">rizqinurandiputra1@gmail.com</a>
                </span>
              </div>
              <div className="contact-row">
                <span className="k mono">TikTok</span>
                <span>
                  <a href="https://www.tiktok.com/@coding.in_" target="_blank" rel="noopener noreferrer">@coding.in_</a>
                  {" "}— proses dan hasil kerja, bisa dicek siapa pun
                </span>
              </div>
              <div className="contact-row">
                <span className="k mono">GitHub</span>
                <span>
                  <a href="https://github.com/Thecaracter" target="_blank" rel="noopener noreferrer">github.com/Thecaracter</a>
                </span>
              </div>
              <div className="contact-row">
                <span className="k mono">Demo live</span>
                <span>
                  <a href="https://klinik-ads.vercel.app" target="_blank" rel="noopener noreferrer">klinik-ads.vercel.app</a>
                  {" "}— website, booking, dan asisten AI ADA Dental Studio
                </span>
              </div>
              <div className="contact-row">
                <span className="k mono">Basis</span>
                <span>Cengkareng, Jakarta Barat · melayani Jabodetabek dan jarak jauh</span>
              </div>
            </div>

            <footer>
              <span>
                © 2026 coding.in — Jakarta
                <span className="palette-dots" aria-hidden="true">
                  <i style={{ background: "#f6f1e7" }} />
                  <i style={{ background: "#132019" }} />
                  <i style={{ background: "#0b5a43" }} />
                  <i style={{ background: "#dde7dc" }} />
                  <i style={{ background: "#e9a820" }} />
                </span>
              </span>
              <span>Satu masalah dulu. Baru sistemnya.</span>
            </footer>
          </div>
        </section>
      </main>

      <div className="sticky-cta">
        <a href={WA_MAIN} target="_blank" rel="noopener noreferrer">
          Chat WhatsApp — 0851-1753-1567
        </a>
      </div>
    </>
  );
}
