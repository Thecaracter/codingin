import Link from "next/link";
import { DEFAULT_CONTENT } from "@/lib/content";

export type LandingData = {
  slug: string;
  eyebrow: string;
  h1: string;
  lead: string;
  problemTitle: string;
  problems: string[];
  solutionTitle: string;
  solutions: string[];
  features: { title: string; desc: string }[];
  priceTitle: string;
  priceLines: string[];
  faqs: { q: string; a: string }[];
  waText: string;
  demo?: boolean;
};

const TERMS =
  "DP 50%, pelunasan setelah demo diterima. Langganan minimum 3 bulan dibayar di muka, bulan ke-4 dan seterusnya bebas berhenti kapan pun.";

export default function LandingPage({ data }: { data: LandingData }) {
  const contact = DEFAULT_CONTENT.contact;
  const wa = `https://wa.me/${contact.whatsappNumber}?text=${encodeURIComponent(data.waText)}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: data.h1,
        serviceType: data.eyebrow,
        description: data.lead,
        provider: { "@id": "https://codingin-ten.vercel.app/#organization" },
        areaServed: ["Jakarta", "Bogor", "Depok", "Tangerang", "Bekasi", "Indonesia"],
        url: `https://codingin-ten.vercel.app/layanan/${data.slug}`,
      },
      {
        "@type": "FAQPage",
        mainEntity: data.faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Beranda", item: "https://codingin-ten.vercel.app" },
          { "@type": "ListItem", position: 2, name: data.eyebrow, item: `https://codingin-ten.vercel.app/layanan/${data.slug}` },
        ],
      },
    ],
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <header>
        <div className="wrap header-in">
          <Link className="wordmark" href="/" aria-label="coding.in — beranda">
            coding<span className="dot">.</span>in
          </Link>
          <nav className="main" aria-label="Navigasi">
            <Link href="/#layanan">Layanan</Link>
            <Link href="/#produk">Produk</Link>
            <Link href="/#harga">Harga</Link>
            <Link href="/#bukti">Bukti kerja</Link>
          </nav>
          <a className="btn small" href={wa} target="_blank" rel="noopener noreferrer">Chat WhatsApp</a>
        </div>
      </header>
      <main>
        <section className="landing-hero">
          <div className="wrap">
            <nav className="landing-breadcrumb" aria-label="Breadcrumb">
              <Link href="/">Beranda</Link> <span aria-hidden="true">/</span>{" "}
              <span aria-current="page">{data.eyebrow}</span>
            </nav>
            <p className="eyebrow">{data.eyebrow}</p>
            <h1>{data.h1}</h1>
            <p className="hero-sub">{data.lead}</p>
            <div className="hero-cta">
              <a className="btn" href={wa} target="_blank" rel="noopener noreferrer">Minta pemetaan kebutuhan</a>
              {data.demo ? (
                <a className="btn ghost" href="https://klinik-ads.vercel.app" target="_blank" rel="noopener noreferrer">Lihat demo live</a>
              ) : (
                <Link className="btn ghost" href="/#harga">Lihat harga</Link>
              )}
            </div>
          </div>
        </section>

        <section className="block">
          <div className="wrap compare-grid">
            <div className="compare-card compare-old">
              <h2>{data.problemTitle}</h2>
              <ul>{data.problems.map((p) => <li key={p}>{p}</li>)}</ul>
            </div>
            <div className="compare-card compare-new">
              <h2>{data.solutionTitle}</h2>
              <ul>{data.solutions.map((s) => <li key={s}>{s}</li>)}</ul>
            </div>
          </div>
        </section>

        <section className="block">
          <div className="wrap">
            <p className="eyebrow">Yang didapat</p>
            <h2>Fitur yang dipakai admin setiap hari.</h2>
            <div className="svc-grid landing-features">
              {data.features.map((f) => (
                <article className="svc-card" key={f.title}>
                  <h3>{f.title}</h3>
                  <p>{f.desc}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="block">
          <div className="wrap narrow">
            <p className="eyebrow">Investasi</p>
            <h2>{data.priceTitle}</h2>
            <div className="white-card landing-price">
              <ul className="check-list">
                {data.priceLines.map((l) => <li key={l}>{l}</li>)}
              </ul>
              <p>{TERMS}</p>
              <a className="btn" href={wa} target="_blank" rel="noopener noreferrer">Chat WhatsApp {contact.whatsappDisplay}</a>
            </div>
          </div>
        </section>

        <section className="block">
          <div className="wrap narrow">
            <p className="eyebrow">Pertanyaan umum</p>
            <h2>Yang biasanya ditanyakan.</h2>
            <div className="faq-list">
              {data.faqs.map((f) => (
                <details className="faq" key={f.q}>
                  <summary>{f.q}<span className="plus" aria-hidden="true">+</span></summary>
                  <p>{f.a}</p>
                </details>
              ))}
            </div>
            <p className="landing-back">
              Layanan lain: <Link href="/layanan/website-klinik">Website klinik</Link> ·{" "}
              <Link href="/layanan/asisten-ai-whatsapp">Asisten AI WhatsApp</Link> ·{" "}
              <Link href="/layanan/booking-online-klinik">Booking online klinik</Link> ·{" "}
              <Link href="/layanan/website-perusahaan">Website perusahaan</Link> ·{" "}
              <Link href="/">Beranda coding.in</Link>
            </p>
          </div>
        </section>
      </main>
      <footer className="landing-footer">
        <div className="wrap">
          <span>© 2026 coding.in — Jakarta Barat, melayani Jabodetabek dan jarak jauh se-Indonesia.</span>
          <a href={wa} target="_blank" rel="noopener noreferrer">WhatsApp {contact.whatsappDisplay}</a>
        </div>
      </footer>
    </>
  );
}
