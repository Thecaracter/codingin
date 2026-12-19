import LeadForm from "@/components/LeadForm";
import Motion from "@/components/Motion";
import SavingsCalc from "@/components/SavingsCalc";
import ChatWidget from "@/components/ChatWidget";
import { getContent } from "@/lib/content";
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  return pageMetadata(await getContent(), "home", "/");
}

const steps = [
  ["Ngobrol soal masalahnya", "Apa yang paling sering bikin admin lembur, order hilang, atau pelanggan tidak terbalas? Dari situ ditentukan satu masalah pertama."],
  ["Ruang lingkup tertulis", "Fitur, harga, waktu, dan yang tidak termasuk, ditulis sebelum mulai. Tambahan dibahas sebagai tahap berikutnya, bukan tagihan kejutan."],
  ["Demo yang bisa dicoba", "Bapak/Ibu dan admin mencoba versi berjalan sebelum pelunasan. Yang dinilai sistemnya, bukan janji di proposal."],
  ["Pelatihan admin", "Admin diajari sampai bisa jalan sendiri, dengan panduan singkat tertulis."],
  ["Serah terima & perawatan", "Domain, akun, dan data atas nama perusahaan. Perawatan bulanan tersedia tanpa kewajiban berlangganan selamanya."],
];

const parseRupiah = (v: string) => {
  const n = Number(v.replace(/[^0-9]/g, ""));
  return Number.isFinite(n) && n > 0 ? n : 0;
};
const formatRupiah = (n: number) => "Rp" + n.toLocaleString("id-ID");
// Harga terendah dari teks harga layanan, mis. "Setup Rp1,5–3,5 jt" -> 1500000.
const minPriceIdr = (v: string) => {
  const m = v.match(/Rp\s*([\d]+(?:[.,]\d+)?)\s*(jt|rb)?/i);
  if (!m) return 0;
  const n = Number(m[1].replace(",", "."));
  if (!Number.isFinite(n) || n <= 0) return 0;
  return Math.round(n * (m[2]?.toLowerCase() === "jt" ? 1_000_000 : m[2]?.toLowerCase() === "rb" ? 1_000 : 1));
};

export default async function Home() {
  const content = await getContent();
  const { hero, contact, services, products, portfolio, tiers, prices, faqs } = content;
  const visiblePortfolio = portfolio.filter((item) => item.visible && item.name.trim());
  const visibleProducts = products.filter((p) => p.visible && p.name.trim());
  const waLink = (text: string) =>
    `https://wa.me/${contact.whatsappNumber}?text=${encodeURIComponent(text)}`;
  const WA_MAIN = waLink(
    "Halo coding.in, saya dari [nama perusahaan]. Proses yang paling sering bikin admin kami lembur adalah: "
  );
  const tiktokHandle = contact.tiktok.startsWith("@") ? contact.tiktok : `@${contact.tiktok}`;

  const siteUrl = "https://codingin-ten.vercel.app";
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        url: siteUrl,
        name: "coding.in",
        inLanguage: "id-ID",
        publisher: { "@id": `${siteUrl}/#organization` },
      },
      {
        "@type": "FAQPage",
        mainEntity: faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
      {
        "@type": "ItemList",
        name: "Produk coding.in",
        itemListElement: visibleProducts.map((prod, i) => ({
          "@type": "ListItem",
          position: i + 1,
          item: {
            "@type": "Product",
            name: prod.name,
            description: prod.desc,
            brand: { "@type": "Brand", name: "coding.in" },
            offers: {
              "@type": "Offer",
              priceCurrency: "IDR",
              price: parseRupiah(prod.price) || undefined,
              description: prod.price,
              availability: "https://schema.org/InStock",
              url: prod.ctaUrl || `${siteUrl}/#produk`,
            },
          },
        })),
      },
      ...services.map((svc) => ({
        "@type": "Service",
        name: svc.title,
        description: svc.desc,
        provider: { "@id": `${siteUrl}/#organization` },
        areaServed: ["Jakarta", "Bogor", "Depok", "Tangerang", "Bekasi", "Indonesia"],
        offers: {
          "@type": "Offer",
          priceCurrency: "IDR",
          description: svc.price,
          priceSpecification: {
            "@type": "PriceSpecification",
            priceCurrency: "IDR",
            minPrice: minPriceIdr(svc.price) || undefined,
          },
        },
      })),
    ],
  };
  const landingLinks: Record<string, string> = {
    "01": "/layanan/asisten-ai-whatsapp",
    "02": "/layanan/booking-online-klinik",
    "03": "/layanan/website-perusahaan",
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <a className="skip" href="#layanan">Lewati ke layanan</a>
      <div className="scroll-progress" aria-hidden="true" />
      {content.announcement ? (
        <div className="announce">{content.announcement}</div>
      ) : null}

      <header>
        <div className="wrap header-in">
          <a className="wordmark" href="#" aria-label="coding.in — ke atas">
            coding<span className="dot">.</span>in
          </a>
          <nav className="main" aria-label="Navigasi utama">
            <a href="#layanan">Layanan</a>
            {visibleProducts.length ? <a href="#produk">Produk</a> : null}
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
              <span className="pill"><span className="pulse" /> {hero.badge}</span>
              <h1>
                {hero.titleLines.map((line) => (
                  <span className="line" key={line}><span className="line-inner">{line}</span></span>
                ))}
              </h1>
              <p className="hero-sub">{hero.sub}</p>
              <div className="hero-cta">
                <a className="btn" href={WA_MAIN} target="_blank" rel="noopener noreferrer">
                  Minta pemetaan kebutuhan
                </a>
                <a className="btn ghost" href="https://klinik-ads.vercel.app" target="_blank" rel="noopener noreferrer">
                  Lihat demo live
                </a>
              </div>
              <p className="hero-note">
                <strong>{hero.noteStrong}</strong> {hero.note}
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
            <h2>Enam sistem, satu prinsip: dipakai admin setiap hari.</h2>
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
                  {landingLinks[s.num] ? (
                    <a className="svc-more" href={landingLinks[s.num]}>Pelajari layanan ini →</a>
                  ) : null}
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

{/* PRODUK */}
        {visibleProducts.length ? (
          <section className="block" id="produk">
            <div className="wrap">
              <p className="eyebrow">Produk</p>
              <h2>Paket siap pasang, ruang lingkupnya jelas.</h2>
              <p className="lead">
                Produk yang sudah terbukti bentuknya. Harga titik awal untuk ruang
                lingkup standar, finalnya tertulis sebelum mulai.
              </p>
              <div className="product-grid">
                {visibleProducts.map((prod) => (
                  <article className="product-card" key={prod.name}>
                    {prod.imageUrl ? (
                      <div className="product-img">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={prod.imageUrl} alt={`Tampilan ${prod.name}`} loading="lazy" />
                      </div>
                    ) : null}
                    <div className="product-body">
                      {prod.badge ? <span className="product-badge">{prod.badge}</span> : null}
                      <h3>{prod.name}</h3>
                      {prod.tagline ? <p className="product-tagline">{prod.tagline}</p> : null}
                      <p>{prod.desc}</p>
                      {prod.features.length ? (
                        <ul>
                          {prod.features.map((f) => <li key={f}>{f}</li>)}
                        </ul>
                      ) : null}
                      <div className="product-foot">
                        <strong>{prod.price}</strong>
                        <a
                          className="btn"
                          href={prod.ctaUrl || WA_MAIN}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          {prod.ctaText || "Minta penawaran"}
                        </a>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>
        ) : null}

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
                    <b>{tiktokHandle}</b> dan GitHub <b>{contact.github}</b>.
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
              <a className="btn ghost" href={`https://github.com/${contact.github}`} target="_blank" rel="noopener noreferrer">
                Semua repo di GitHub
              </a>
            </div>
            <div className="portfolio-grid">
              {visiblePortfolio.map((item) => (
                <article className="repo-card" key={item.name}>
                  {item.imageUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img className="repo-img" src={item.imageUrl} alt={`Tampilan ${item.title}`} loading="lazy" />
                  ) : null}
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
                    {item.repo ? (
                      <a href={item.repo} target="_blank" rel="noopener noreferrer">Lihat repo ↗</a>
                    ) : null}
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
                asisten WhatsApp, booking online, website penghasil leads, dashboard
                operasional, aplikasi internal, dan aplikasi mobile.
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
              <div className="fact"><span>Layanan inti</span>Asisten AI WhatsApp, booking online, website perusahaan, dashboard operasional, aplikasi internal dan mobile.</div>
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
              {tiers.map((tier) => (
                <div className={tier.hot ? "tier-card tier-hot" : "tier-card"} key={tier.name}>
                  {tier.badge ? <span className="tier-badge">{tier.badge}</span> : null}
                  <p className="tier-name">{tier.name}</p>
                  <p className="tier-for">{tier.forWhom}</p>
                  {tier.promoPrice ? (() => {
                    const normal = parseRupiah(tier.price);
                    const promo = parseRupiah(tier.promoPrice);
                    const hemat = normal > promo && promo > 0 ? normal - promo : 0;
                    const pct = hemat ? Math.round((hemat / normal) * 100) : 0;
                    return (
                      <div className="tier-price-block">
                        <div className="tier-promo-row">
                          {tier.promoNote ? <span className="tier-promo-note">{tier.promoNote}</span> : null}
                          {hemat ? <span className="tier-hemat">Hemat {formatRupiah(hemat)} ({pct}%)</span> : null}
                        </div>
                        <p className="tier-normal"><span className="tier-normal-label">Harga normal</span><s>{tier.price}</s></p>
                        <p className="tier-price tier-promo">{tier.promoPrice}<span>setup, sekali bayar</span></p>
                      </div>
                    );
                  })() : (
                    <div className="tier-price-block tier-price-plain">
                      <p className="tier-price">{tier.price}<span>setup, sekali bayar</span></p>
                    </div>
                  )}
                  <p className="tier-sub">{tier.sub}</p>
                  <ul>
                    {tier.points.map((pt) => <li key={pt}>{pt}</li>)}
                  </ul>
                  <a className={tier.hot ? "btn" : "btn ghost"} href="#mulai">Minta penawaran</a>
                </div>
              ))}
            </div>
            <p className="tier-note">Paket di atas titik awal untuk ruang lingkup standar. Rincian per layanan ada di tabel berikut.</p>
            <div className="price-card">
              <div className="table-scroll">
                <table className="price">
                  <thead>
                    <tr><th>Layanan</th><th>Setup / proyek</th><th className="r">Langganan</th></tr>
                  </thead>
                  <tbody>
                    {prices.map((row) => (
                      <tr key={row.name}>
                        <td><strong>{row.name}</strong><span className="sub">{row.sub}</span></td>
                        <td>{row.setup}</td>
                        <td className="r">{row.subscription}</td>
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
                  <li>Proyek: DP 50%, pelunasan setelah demo diterima.</li>
                  <li>Langganan minimum 3 bulan dibayar di muka, bulan ke-4 dan seterusnya bebas berhenti kapan pun.</li>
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
                <a href={WA_MAIN} target="_blank" rel="noopener noreferrer">WhatsApp {contact.whatsappDisplay}</a>.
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
                <div><span>WhatsApp</span><a href={WA_MAIN} target="_blank" rel="noopener noreferrer">{contact.whatsappDisplay}</a></div>
                <div><span>Email</span><a href={`mailto:${contact.email}`}>{contact.email}</a></div>
                <div><span>TikTok</span><a href={`https://www.tiktok.com/${tiktokHandle}`} target="_blank" rel="noopener noreferrer">{tiktokHandle}</a></div>
                <div><span>GitHub</span><a href={`https://github.com/${contact.github}`} target="_blank" rel="noopener noreferrer">github.com/Thecaracter</a></div>
                <div><span>Demo live</span><a href="https://klinik-ads.vercel.app" target="_blank" rel="noopener noreferrer">klinik-ads.vercel.app</a></div>
                <div><span>Basis</span>Cengkareng, Jakarta Barat · Jabodetabek dan jarak jauh</div>
              </div>
              <nav className="footer-layanan" aria-label="Halaman layanan">
                <span>Layanan:</span>
                <a href="/layanan/website-klinik">Website klinik</a>
                <a href="/layanan/asisten-ai-whatsapp">Asisten AI WhatsApp</a>
                <a href="/layanan/booking-online-klinik">Booking online klinik</a>
                <a href="/layanan/website-perusahaan">Website perusahaan</a>
              </nav>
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
          Chat WhatsApp — {contact.whatsappDisplay}
        </a>
      </div>
    </>
  );
}
