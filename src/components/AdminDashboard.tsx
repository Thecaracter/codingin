"use client";

import { useCallback, useEffect, useState } from "react";
import type {
  Faq,
  PriceRow,
  PortfolioItem,
  Product,
  Seo,
  Service,
  SiteContent,
  Tier,
} from "@/lib/content";

type Lead = {
  id: string;
  created_at: string;
  name: string;
  company: string | null;
  whatsapp: string;
  need: string;
  story: string;
  source: string;
  status: string;
};

const TABS = [
  "Ringkasan",
  "Konten",
  "Layanan",
  "Produk",
  "Portofolio",
  "Paket & Harga",
  "FAQ",
  "Leads",
  "AI Penulis",
  "SEO",
  "Keamanan",
] as const;
type Tab = (typeof TABS)[number];

const LEAD_STATUSES = ["baru", "dihubungi", "penawaran", "deal", "batal"];
const TAB_META: Record<Tab, string> = {
  Ringkasan: "Kondisi website dan leads dalam sekali lihat.",
  Konten: "Hero, pengumuman, dan kontak perusahaan di website.",
  Layanan: "Layanan yang ditawarkan beserta harga dan waktu pengerjaan.",
  Produk: "Produk yang tampil di section Produk website.",
  Portofolio: "Bukti kerja yang tampil di website, urut dari atas.",
  "Paket & Harga": "Paket segmen dan tabel harga per layanan.",
  FAQ: "Pertanyaan yang sering ditanyakan calon klien.",
  Leads: "Kiriman form website. Tindaklanjuti lewat WhatsApp.",
  "AI Penulis": "Buat draft deskripsi, sunting, lalu simpan.",
  SEO: "Judul & deskripsi Google, gambar share, dan data organisasi.",
  Keamanan: "Password admin dan sesi login.",
};

const ICON_PATHS: Record<string, string[]> = {
  Ringkasan: ["M4 4h7v7H4z", "M13 4h7v7h-7z", "M4 13h7v7H4z", "M13 13h7v7h-7z"],
  Konten: ["M6 3h8l4 4v14H6z", "M14 3v4h4", "M9 12h6", "M9 16h6"],
  Layanan: ["M12 3l9 5-9 5-9-5z", "M3 13l9 5 9-5"],
  Produk: ["M12 3l8 4.5v9L12 21l-8-4.5v-9z", "M4 7.5l8 4.5 8-4.5", "M12 12v9"],
  Portofolio: ["M3 8h18v12H3z", "M9 8V6a3 3 0 0 1 6 0v2", "M3 13h18"],
  "Paket & Harga": ["M3 12V4h8l9 9-8 8z", "M7.5 7.5h.01"],
  FAQ: ["M12 21a9 9 0 1 1 0-18 9 9 0 0 1 0 18z", "M9.5 9.5A2.5 2.5 0 1 1 12 12.5V14", "M12 17h.01"],
  Leads: ["M3 13l3-8h12l3 8v6H3z", "M3 13h6l1.5 2h3L15 13h6"],
  "AI Penulis": ["M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z", "M18.5 15.5l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8z"],
  SEO: ["M11 5a6 6 0 1 0 0 12 6 6 0 0 0 0-12z", "M20 20l-3.8-3.8", "M8.5 11h5", "M11 8.5v5"],
  Keamanan: ["M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6z", "M9 12l2 2 4-4"],
  external: ["M14 4h6v6", "M20 4L11 13", "M19 14v6H5V5h6"],
  logout: ["M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4", "M16 17l5-5-5-5", "M21 12H9"],
  chevUp: ["M6 15l6-6 6 6"],
  chevDown: ["M6 9l6 6 6-6"],
  arrow: ["M5 12h14", "M13 6l6 6-6 6"],
  check: ["M4 12.5l5 5L20 6.5"],
  alert: ["M12 21a9 9 0 1 1 0-18 9 9 0 0 1 0 18z", "M12 8v5", "M12 16.5h.01"],
  plus: ["M12 5v14", "M5 12h14"],
  inbox: ["M3 13l3-8h12l3 8v6H3z", "M3 13h6l1.5 2h3L15 13h6"],
};

function Icon({ name, size = 19 }: { name: string; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {(ICON_PATHS[name] || []).map((d) => (
        <path key={d} d={d} />
      ))}
    </svg>
  );
}

function StatusChip({ on, onText, offText }: { on: boolean; onText: string; offText: string }) {
  return (
    <span className={on ? "admin-chip on" : "admin-chip"}>
      <span className="admin-dot" aria-hidden="true" />
      {on ? onText : offText}
    </span>
  );
}

function CountUp({ value }: { value: number }) {
  const [shown, setShown] = useState(value);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || value === 0) {
      setShown(value); return;
    }
    let raf = 0; const t0 = performance.now(); const dur = 650;
    const tick = (t: number) => {
      const k = Math.min(1, (t - t0) / dur);
      setShown(Math.round(value * (1 - Math.pow(1 - k, 3))));
      if (k < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [value]);
  return <>{shown}</>;
}

function Skeleton({ rows = 3 }: { rows?: number }) {
  return (
    <div className="admin-card admin-skeleton" role="status" aria-label="Memuat">
      <span className="admin-skel admin-skel-title" />
      {Array.from({ length: rows }).map((_, i) => (
        <span key={i} className="admin-skel" style={{ width: `${92 - i * 14}%` }} />
      ))}
    </div>
  );
}

function EmptyState({ icon, title, text }: { icon: string; title: string; text: string }) {
  return (
    <div className="admin-card admin-empty">
      <span className="admin-empty-icon">
        <Icon name={icon} size={24} />
      </span>
      <strong>{title}</strong>
      <p className="admin-muted">{text}</p>
    </div>
  );
}

function AuthShell({
  title,
  desc,
  children,
}: {
  title: string;
  desc: string;
  children: React.ReactNode;
}) {
  return (
    <div className="admin-auth">
      <aside className="admin-auth-brand">
        <p className="admin-wordmark light">
          coding<span className="dot">.</span>in
        </p>
        <div className="admin-auth-pitch">
          <h2>Semua isi website, diatur dari satu tempat.</h2>
          <ul>
            <li>
              <Icon name="check" size={17} /> Edit konten, layanan, produk, dan harga
            </li>
            <li>
              <Icon name="check" size={17} /> Pantau leads dan tindaklanjuti via WhatsApp
            </li>
            <li>
              <Icon name="check" size={17} /> Tulis deskripsi dibantu AI Penulis
            </li>
          </ul>
        </div>
        <p className="admin-auth-live">
          <span className="admin-dot live" aria-hidden="true" /> Live
          <span className="admin-mono">codingin-ten.vercel.app</span>
        </p>
      </aside>
      <main className="admin-auth-main">
        <div className="admin-auth-form">
          <h1>{title}</h1>
          <p className="admin-muted">{desc}</p>
          {children}
        </div>
      </main>
    </div>
  );
}


async function api(path: string, init?: RequestInit) {
  const res = await fetch(path, {
    ...init,
    headers: { "Content-Type": "application/json", ...(init?.headers || {}) },
  });
  const data = await res.json().catch(() => ({}));
  return { status: res.status, data };
}

function Field({
  label,
  value,
  onChange,
  textarea,
  rows,
  hint,
  type,
  mono,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  textarea?: boolean;
  rows?: number;
  hint?: string;
  type?: string;
  mono?: boolean;
}) {
  return (
    <label className="admin-field">
      <span>{label}</span>
      {textarea ? (
        <textarea
          value={value}
          rows={rows || 3}
          onChange={(e) => onChange(e.target.value)}
        />
      ) : (
        <input className={mono ? "admin-mono" : undefined} type={type || "text"} value={value} onChange={(e) => onChange(e.target.value)} />
      )}
      {hint ? <small>{hint}</small> : null}
    </label>
  );
}

function move<T>(arr: T[], i: number, dir: -1 | 1): T[] {
  const j = i + dir;
  if (j < 0 || j >= arr.length) return arr;
  const next = [...arr];
  [next[i], next[j]] = [next[j], next[i]];
  return next;
}

export default function AdminDashboard() {
  const [auth, setAuth] = useState<"loading" | "in" | "out" | "unconfigured" | "setup">(
    "loading"
  );
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [setupCode, setSetupCode] = useState("");
  const [setupPw, setSetupPw] = useState("");
  const [setupConfirm, setSetupConfirm] = useState("");
  const [setupError, setSetupError] = useState("");
  const [setupBusy, setSetupBusy] = useState(false);
  const [tab, setTab] = useState<Tab>("Ringkasan");
  const [content, setContent] = useState<SiteContent | null>(null);
  const [leads, setLeads] = useState<Lead[] | null>(null);
  const [toast, setToast] = useState<{ msg: string; ok: boolean } | null>(null);
  const [savedSnapshot, setSavedSnapshot] = useState("");
  const [saving, setSaving] = useState(false);
  const [aiPrompt, setAiPrompt] = useState("");
  const [aiResult, setAiResult] = useState("");
  const [aiMode, setAiMode] = useState("");
  const [aiBusy, setAiBusy] = useState(false);
  const [pwCurrent, setPwCurrent] = useState("");
  const [pwNew, setPwNew] = useState("");
  const [pwConfirm, setPwConfirm] = useState("");
  const [pwBusy, setPwBusy] = useState(false);
  const [pwError, setPwError] = useState("");
  const [candidates, setCandidates] = useState<Array<PortfolioItem & { source?: string }>>([]);
  const [importMsg, setImportMsg] = useState("");
  const [importBusy, setImportBusy] = useState(false);

  const flash = (msg: string, ok = true) => {
    setToast({ msg, ok });
    window.setTimeout(() => setToast(null), 4200);
  };

  const loadAll = useCallback(async () => {
    const [c, l] = await Promise.all([
      api("/api/admin/content"),
      api("/api/admin/leads"),
    ]);
    if (c.status === 200) {
      setContent(c.data.content as SiteContent);
      setSavedSnapshot(JSON.stringify(c.data.content));
    }
    if (l.status === 200) setLeads(l.data.leads as Lead[]);
    else setLeads([]);
  }, []);

  useEffect(() => {
    (async () => {
      const { status, data } = await api("/api/admin/me");
      if (status === 503) setAuth("unconfigured");
      else if (data.setupRequired) setAuth("setup");
      else if (data.ok) {
        setAuth("in");
        loadAll();
      } else setAuth("out");
    })();
  }, [loadAll]);

  const login = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError("");
    const { status, data } = await api("/api/admin/login", {
      method: "POST",
      body: JSON.stringify({ password }),
    });
    if (status === 200) {
      setAuth("in");
      setPassword("");
      loadAll();
    } else if (data.setupRequired) {
      setAuth("setup");
    } else {
      setLoginError(data.error || "Gagal masuk. Coba lagi.");
    }
  };

  const setup = async (e: React.FormEvent) => {
    e.preventDefault();
    setSetupError("");
    if (setupPw.length < 10) {
      setSetupError("Password minimal 10 karakter.");
      return;
    }
    if (setupPw !== setupConfirm) {
      setSetupError("Konfirmasi password tidak sama.");
      return;
    }
    setSetupBusy(true);
    const { status, data } = await api("/api/admin/setup", {
      method: "POST",
      body: JSON.stringify({
        code: setupCode,
        password: setupPw,
        confirmPassword: setupConfirm,
      }),
    });
    setSetupBusy(false);
    if (status === 200) {
      setSetupCode("");
      setSetupPw("");
      setSetupConfirm("");
      setAuth("in");
      loadAll();
      flash("Password admin tersimpan di Supabase. Selamat datang!");
    } else {
      setSetupError(data.error || "Gagal membuat password. Coba lagi.");
    }
  };

  const logout = async () => {
    await api("/api/admin/logout", { method: "POST" });
    setAuth("out");
    setContent(null);
    setLeads(null);
    setSavedSnapshot("");
  };

  const save = async () => {
    if (!content) return;
    const seoErr = validateSeo(content.seo);
    if (seoErr) { flash(seoErr, false); setTab("SEO"); return; }
    setSaving(true);
    const { status, data } = await api("/api/admin/content", {
      method: "PUT",
      body: JSON.stringify({ content }),
    });
    setSaving(false);
    if (status === 200) {
      setContent(data.content as SiteContent);
      setSavedSnapshot(JSON.stringify(data.content));
      flash("Tersimpan. Website langsung memakai konten terbaru.");
    } else {
      flash(data.error || "Gagal menyimpan. Coba lagi.", false);
    }
  };

  const askAi = async (
    prompt: string,
    context: string
  ): Promise<string | null> => {
    const { status, data } = await api("/api/admin/ai", {
      method: "POST",
      body: JSON.stringify({ prompt, context }),
    });
    if (status !== 200) {
      flash(data.error || "AI penulis gagal. Coba lagi.", false);
      return null;
    }
    setAiMode(data.mode || "");
    return data.text as string;
  };

  const setLeadStatus = async (id: string, status: string) => {
    setLeads((prev) =>
      prev ? prev.map((l) => (l.id === id ? { ...l, status } : l)) : prev
    );
    const res = await api("/api/admin/leads", {
      method: "PATCH",
      body: JSON.stringify({ id, status }),
    });
    if (res.status !== 200) flash(res.data.error || "Gagal mengubah status lead.", false);
    else flash("Status lead diperbarui.");
  };

  if (auth === "loading") {
    return (
      <AuthShell title="Dashboard Admin" desc="Memuat dashboard…">
        <p className="admin-muted">Sebentar, memeriksa sesi login.</p>
      </AuthShell>
    );
  }

  if (auth === "unconfigured") {
    return (
      <AuthShell title="Dashboard belum dikonfigurasi" desc="Server belum terhubung ke Supabase.">
        <p className="admin-muted">
          Minta Syifa memeriksa koneksi Supabase, lalu muat ulang halaman ini.
        </p>
        <a className="admin-back" href="/">
          Kembali ke website
        </a>
      </AuthShell>
    );
  }

  if (auth === "setup") {
    return (
      <AuthShell
        title="Buat password admin"
        desc="Password admin belum ada. Masukkan kode setup sekali pakai dari Syifa, lalu buat password sendiri. Password tersimpan sebagai hash di Supabase, bukan di Vercel."
      >
        <form className="admin-auth-fields" onSubmit={setup}>
          <Field label="Kode setup" value={setupCode} onChange={setSetupCode} />
          <Field
            type="password"
            label="Password baru (minimal 10 karakter)"
            value={setupPw}
            onChange={setSetupPw}
          />
          <Field
            type="password"
            label="Konfirmasi password"
            value={setupConfirm}
            onChange={setSetupConfirm}
          />
          {setupError ? <p className="admin-error">{setupError}</p> : null}
          <button className="admin-btn admin-btn-full" type="submit" disabled={setupBusy}>
            {setupBusy ? "Menyimpan…" : "Buat password & masuk"}
          </button>
          <a className="admin-back" href="/">
            Kembali ke website
          </a>
        </form>
      </AuthShell>
    );
  }

  if (auth === "out") {
    return (
      <AuthShell
        title="Dashboard Admin"
        desc="Edit konten website, tambah produk, dan pantau leads dari sini."
      >
        <form className="admin-auth-fields" onSubmit={login}>
          <Field
            type="password"
            label="Password admin"
            value={password}
            onChange={setPassword}
          />
          {loginError ? <p className="admin-error">{loginError}</p> : null}
          <button className="admin-btn admin-btn-full" type="submit">
            Masuk
          </button>
          <a className="admin-back" href="/">
            Kembali ke website
          </a>
        </form>
      </AuthShell>
    );
  }

  const newLeads = leads?.filter((l) => l.status === "baru").length ?? 0;

  const dirty = Boolean(content) && JSON.stringify(content) !== savedSnapshot;
  const saveState = saving ? "Menyimpan…" : dirty ? "Belum disimpan" : "Tersimpan";

  return (
    <div className="admin-app">
      <aside className="admin-side">
        <p className="admin-wordmark light">
          coding<span className="dot">.</span>in
        </p>
        <nav className="admin-nav" aria-label="Menu dashboard">
          {TABS.map((t) => (
            <button
              key={t}
              className={tab === t ? "admin-tab on" : "admin-tab"}
              onClick={() => setTab(t)}
              aria-current={tab === t ? "page" : undefined}
            >
              <Icon name={t} />
              <span>{t}</span>
              {t === "Leads" && newLeads ? (
                <span className="admin-count">{newLeads}</span>
              ) : null}
            </button>
          ))}
        </nav>
        <div className="admin-side-foot">
          <a href="/" target="_blank" rel="noreferrer">
            <Icon name="external" size={17} /> Lihat website
          </a>
          <button onClick={logout}>
            <Icon name="logout" size={17} /> Keluar
          </button>
        </div>
      </aside>

      <div className="admin-main">
        <header className="admin-topbar">
          <div className="admin-topbar-title">
            <h1>{tab}</h1>
            <p>{TAB_META[tab]}</p>
          </div>
          <div className="admin-topbar-actions">
            <span className={dirty ? "admin-savestate dirty" : "admin-savestate"} role="status">
              <span className="admin-dot" aria-hidden="true" />
              {saveState}
            </span>
            <a className="admin-iconbtn admin-mobile-only" href="/" target="_blank" rel="noreferrer" aria-label="Lihat website">
              <Icon name="external" size={18} />
            </a>
            <button className="admin-iconbtn admin-mobile-only" onClick={logout} aria-label="Keluar">
              <Icon name="logout" size={18} />
            </button>
          </div>
        </header>

        <main className="admin-content" key={tab}>
      {toast ? (
        <div className={toast.ok ? "admin-toast" : "admin-toast error"} role="status">
          <Icon name={toast.ok ? "check" : "alert"} size={18} />
          <span>{toast.msg}</span>
        </div>
      ) : null}

      {!content && tab !== "Leads" && tab !== "AI Penulis" && tab !== "Keamanan" ? (
<Skeleton rows={4} />
      ) : null}

      {tab === "Ringkasan" && content ? (
        <section>
          <div className="admin-stats">
            <button type="button" className="admin-stat-card" onClick={() => setTab("Leads")}>
              <span className="admin-stat-top">
                <span className="admin-stat-icon"><Icon name="Leads" size={18} /></span>
                {newLeads ? <span className="admin-chip warn"><span className="admin-dot" aria-hidden="true" />Baru</span> : <span className="admin-chip on"><span className="admin-dot" aria-hidden="true" />Beres</span>}
              </span>
              <span className="admin-stat-label">Leads baru</span>
              <strong className="admin-stat"><CountUp value={newLeads} /></strong>
              <span className="admin-muted">Belum dihubungi. Ketuk untuk membuka Leads.</span>
            </button>
            <div className="admin-stat-card">
              <span className="admin-stat-top">
                <span className="admin-stat-icon"><Icon name="inbox" size={18} /></span>
              </span>
              <span className="admin-stat-label">Total leads</span>
              <strong className="admin-stat"><CountUp value={leads?.length ?? 0} /></strong>
              <span className="admin-muted">Dari form website, 100 terbaru.</span>
            </div>
            <button type="button" className="admin-stat-card" onClick={() => setTab("Produk")}>
              <span className="admin-stat-top">
                <span className="admin-stat-icon"><Icon name="Produk" size={18} /></span>
                <StatusChip on={content.products.some((p) => p.visible)} onText="Tampil" offText="Kosong" />
              </span>
              <span className="admin-stat-label">Produk tampil</span>
              <strong className="admin-stat">
                <CountUp value={content.products.filter((p) => p.visible).length} />
                <span className="admin-stat-of"> / {content.products.length}</span>
              </strong>
              <span className="admin-muted">Tambah atau sembunyikan di tab Produk.</span>
            </button>
            <button type="button" className="admin-stat-card" onClick={() => setTab("Portofolio")}>
              <span className="admin-stat-top">
                <span className="admin-stat-icon"><Icon name="Portofolio" size={18} /></span>
                <StatusChip on={content.portfolio.some((p) => p.visible)} onText="Tampil" offText="Kosong" />
              </span>
              <span className="admin-stat-label">Portofolio tampil</span>
              <strong className="admin-stat">
                <CountUp value={content.portfolio.filter((p) => p.visible).length} />
                <span className="admin-stat-of"> / {content.portfolio.length}</span>
              </strong>
              <span className="admin-muted">Bukti kerja di section Bukti Kerja.</span>
            </button>
          </div>

          <div className="admin-grid">
            <div className="admin-card">
              <div className="admin-section-head">
                <h2>Jalan pintas</h2>
                <p>Pekerjaan yang paling sering dilakukan.</p>
              </div>
              <div className="admin-links">
                <button onClick={() => setTab("Produk")}>
                  <span>Tambah produk</span><Icon name="arrow" size={16} />
                </button>
                <button onClick={() => setTab("Konten")}>
                  <span>Edit hero &amp; kontak</span><Icon name="arrow" size={16} />
                </button>
                <button onClick={() => setTab("Layanan")}>
                  <span>{content.services.length} layanan aktif — kelola layanan</span><Icon name="arrow" size={16} />
                </button>
                <button onClick={() => setTab("AI Penulis")}>
                  <span>Tulis deskripsi dengan AI</span><Icon name="arrow" size={16} />
                </button>
                <a href="https://klinik-ads.vercel.app" target="_blank" rel="noreferrer">
                  <span>Buka demo klinik</span><Icon name="external" size={16} />
                </a>
              </div>
            </div>
            <div className="admin-card">
              <div className="admin-section-head">
                <h2>Website</h2>
                <p>Perubahan yang disimpan langsung tampil di website.</p>
              </div>
              <p className="admin-live-row">
                <span className="admin-chip on"><span className="admin-dot" aria-hidden="true" />Live</span>
                <span className="admin-mono">codingin-ten.vercel.app</span>
              </p>
              <p className="admin-muted">
                {dirty
                  ? "Ada perubahan yang belum disimpan. Simpan dari bar di bawah agar tampil di website."
                  : "Semua perubahan sudah tersimpan dan tampil di website."}
              </p>
              <a className="admin-btn ghost" href="/" target="_blank" rel="noreferrer">
                <Icon name="external" size={16} /> Lihat website
              </a>
            </div>
          </div>
        </section>
      ) : null}

      {tab === "Konten" && content ? (
        <section>
          <div className="admin-card">
            <div className="admin-section-head">
              <h2>Hero &amp; pengumuman</h2>
              <p>Bagian paling atas yang pertama dilihat pengunjung website.</p>
            </div>
          <Field
            label="Pengumuman (kosongkan bila tidak ada)"
            value={content.announcement}
            onChange={(v) => setContent({ ...content, announcement: v })}
            hint="Tampil sebagai strip di paling atas website."
          />
          <Field
            label="Badge hero"
            value={content.hero.badge}
            onChange={(v) =>
              setContent({ ...content, hero: { ...content.hero, badge: v } })
            }
          />
          <Field
            label="Judul hero (satu baris per baris)"
            textarea
            rows={3}
            value={content.hero.titleLines.join("\n")}
            onChange={(v) =>
              setContent({
                ...content,
                hero: {
                  ...content.hero,
                  titleLines: v.split("\n").filter((x) => x.trim()),
                },
              })
            }
          />
          <Field
            label="Subjudul hero"
            textarea
            value={content.hero.sub}
            onChange={(v) =>
              setContent({ ...content, hero: { ...content.hero, sub: v } })
            }
          />
          <Field
            label="Catatan hero (bagian tebal)"
            value={content.hero.noteStrong}
            onChange={(v) =>
              setContent({ ...content, hero: { ...content.hero, noteStrong: v } })
            }
          />
          <Field
            label="Catatan hero (lanjutan)"
            value={content.hero.note}
            onChange={(v) =>
              setContent({ ...content, hero: { ...content.hero, note: v } })
            }
          />
          </div>
          <div className="admin-card">
            <div className="admin-section-head">
              <h2>Kontak perusahaan</h2>
              <p>Nomor dan akun resmi coding.in yang tampil di website.</p>
            </div>
          <div className="admin-cols">
            <Field
              label="WhatsApp (tampil)"
              value={content.contact.whatsappDisplay}
              onChange={(v) =>
                setContent({
                  ...content,
                  contact: { ...content.contact, whatsappDisplay: v },
                })
              }
            />
            <Field
              label="WhatsApp (nomor link, format 62…)"
          mono
              value={content.contact.whatsappNumber}
              onChange={(v) =>
                setContent({
                  ...content,
                  contact: { ...content.contact, whatsappNumber: v },
                })
              }
            />
            <Field
              label="Email"
              value={content.contact.email}
              onChange={(v) =>
                setContent({
                  ...content,
                  contact: { ...content.contact, email: v },
                })
              }
            />
            <Field
              label="TikTok"
              value={content.contact.tiktok}
              onChange={(v) =>
                setContent({
                  ...content,
                  contact: { ...content.contact, tiktok: v },
                })
              }
            />
            <Field
              label="GitHub (username)"
              value={content.contact.github}
              onChange={(v) =>
                setContent({
                  ...content,
                  contact: { ...content.contact, github: v },
                })
              }
            />
          </div>
          </div>
        </section>
      ) : null}

      {tab === "Layanan" && content ? (
        <section>
          {content.services.length === 0 ? (
            <EmptyState icon="Layanan" title="Belum ada layanan." text="Tambah layanan pertama dengan tombol di bawah, lalu simpan." />
          ) : null}
          {content.services.map((svc, i) => (
            <div className="admin-card" key={i}>
              <div className="admin-item-head">
                <strong>
                  {svc.num} · {svc.title || "Layanan baru"}
                </strong>
                <ItemTools
                  onUp={() =>
                    setContent({ ...content, services: move(content.services, i, -1) })
                  }
                  onDown={() =>
                    setContent({ ...content, services: move(content.services, i, 1) })
                  }
                  onRemove={() =>
                    setContent({
                      ...content,
                      services: content.services.filter((_, j) => j !== i),
                    })
                  }
                />
              </div>
              <ServiceEditor
                svc={svc}
                onChange={(next) =>
                  setContent({
                    ...content,
                    services: content.services.map((s, j) => (j === i ? next : s)),
                  })
                }
                onAi={async () => {
                  const text = await askAi(
                    `Tulis deskripsi layanan "${svc.title}" untuk website coding.in. Cocok untuk: ${svc.fit}.`,
                    svc.title
                  );
                  if (text)
                    setContent((prev) =>
                      prev
                        ? {
                            ...prev,
                            services: prev.services.map((s, j) =>
                              j === i ? { ...s, desc: text } : s
                            ),
                          }
                        : prev
                    );
                }}
              />
            </div>
          ))}
          <button
            className="admin-btn ghost"
            onClick={() =>
              setContent({
                ...content,
                services: [
                  ...content.services,
                  {
                    num: String(content.services.length + 1).padStart(2, "0"),
                    title: "",
                    desc: "",
                    points: [],
                    fit: "",
                    time: "",
                    price: "",
                  },
                ],
              })
            }
          >
            + Tambah layanan
          </button>
        </section>
      ) : null}

      {tab === "Produk" && content ? (
        <section>
          <p className="admin-muted admin-intro">
            Produk dengan saklar Tampil aktif muncul di section Produk website.
            Sembunyikan tanpa menghapus dengan mematikan saklarnya.
          </p>
          {content.products.length === 0 ? (
            <EmptyState icon="Produk" title="Belum ada produk." text="Tambah produk pertama dengan tombol di bawah, lalu simpan." />
          ) : null}
          {content.products.map((prod, i) => (
            <div className="admin-card" key={i}>
              <div className="admin-item-head">
                <strong className="admin-item-title">{prod.name || "Produk baru"} <StatusChip on={prod.visible} onText="Tampil" offText="Tersembunyi" /></strong>
                <label className="admin-check">
                  <input
                    type="checkbox"
                    checked={prod.visible}
                    onChange={(e) =>
                      setContent({
                        ...content,
                        products: content.products.map((p, j) =>
                          j === i ? { ...p, visible: e.target.checked } : p
                        ),
                      })
                    }
                  />
                  Tampil
                </label>
                <ItemTools
                  onUp={() =>
                    setContent({ ...content, products: move(content.products, i, -1) })
                  }
                  onDown={() =>
                    setContent({ ...content, products: move(content.products, i, 1) })
                  }
                  onRemove={() =>
                    setContent({
                      ...content,
                      products: content.products.filter((_, j) => j !== i),
                    })
                  }
                />
              </div>
              <ProductEditor
                prod={prod}
                onChange={(next) =>
                  setContent({
                    ...content,
                    products: content.products.map((p, j) => (j === i ? next : p)),
                  })
                }
                onAi={async () => {
                  const text = await askAi(
                    `Tulis deskripsi produk "${prod.name}" (${prod.tagline}) untuk website coding.in. Fitur: ${prod.features.join(", ")}.`,
                    prod.name
                  );
                  if (text)
                    setContent((prev) =>
                      prev
                        ? {
                            ...prev,
                            products: prev.products.map((p, j) =>
                              j === i ? { ...p, desc: text } : p
                            ),
                          }
                        : prev
                    );
                }}
              />
            </div>
          ))}
          <button
            className="admin-btn ghost"
            onClick={() =>
              setContent({
                ...content,
                products: [
                  ...content.products,
                  {
                    name: "",
                    tagline: "",
                    desc: "",
                    price: "",
                    badge: "",
                    features: [],
                    ctaText: "Minta penawaran",
                    ctaUrl: "",
                    imageUrl: "",
                    visible: true,
                  },
                ],
              })
            }
          >
            + Tambah produk
          </button>
        </section>
      ) : null}

      {tab === "Portofolio" && content ? (
        <section>
          <p className="admin-muted admin-intro">
            Kartu portofolio dengan saklar Tampil aktif muncul di section Bukti
            Kerja website. Urutan di sini adalah urutan tampilnya.
          </p>
          <div className="admin-card">
            <div className="admin-section-head">
              <h2>Impor dari GitHub/Vercel</h2>
              <p>
                Menarik daftar repo dan proyek jadi kandidat. Tidak ada yang
                langsung tampil di website sebelum Papah tambahkan dan simpan.
              </p>
            </div>
            <button
              className="admin-btn ghost"
              disabled={importBusy}
              onClick={async () => {
                setImportBusy(true);
                const { status, data } = await api("/api/admin/import-portfolio", {
                  method: "POST",
                  body: "{}",
                });
                setImportBusy(false);
                if (status !== 200) {
                  setImportMsg(data.error || "Gagal impor. Coba lagi.");
                  return;
                }
                setCandidates(Array.isArray(data.candidates) ? data.candidates : []);
                setImportMsg(data.message || "");
              }}
            >
              {importBusy ? "Menarik data..." : "Impor dari GitHub/Vercel"}
            </button>
            {importMsg ? <p className="admin-muted">{importMsg}</p> : null}
            {candidates.length ? (
              <div>
                {candidates
                  .filter(
                    (c) =>
                      !content.portfolio.some(
                        (p) => p.name.toLowerCase() === c.name.toLowerCase()
                      )
                  )
                  .map((c) => (
                    <div className="admin-item-head" key={c.name}>
                      <span>
                        <strong>{c.name}</strong>{" "}
                        <small>
                          {c.source || ""}
                          {c.live ? <> · <span className="admin-mono">{c.live}</span></> : ""}
                        </small>
                      </span>
                      <button
                        className="admin-btn ghost small"
                        onClick={() =>
                          setContent({
                            ...content,
                            portfolio: [
                              ...content.portfolio,
                              { ...c, visible: true },
                            ],
                          })
                        }
                      >
                        + Tambahkan
                      </button>
                    </div>
                  ))}
              </div>
            ) : null}
          </div>
          {content.portfolio.length === 0 ? (
            <EmptyState icon="Portofolio" title="Belum ada portofolio." text="Impor dari GitHub/Vercel di atas, atau tambah manual dengan tombol di bawah." />
          ) : null}
          {content.portfolio.map((item, i) => (
            <div className="admin-card" key={i}>
              <div className="admin-item-head">
                <strong className="admin-item-title">{item.name || "Portofolio baru"} <StatusChip on={item.visible} onText="Tampil" offText="Tersembunyi" /></strong>
                <label className="admin-check">
                  <input
                    type="checkbox"
                    checked={item.visible}
                    onChange={(e) =>
                      setContent({
                        ...content,
                        portfolio: content.portfolio.map((p, j) =>
                          j === i ? { ...p, visible: e.target.checked } : p
                        ),
                      })
                    }
                  />
                  Tampil
                </label>
                <ItemTools
                  onUp={() =>
                    setContent({ ...content, portfolio: move(content.portfolio, i, -1) })
                  }
                  onDown={() =>
                    setContent({ ...content, portfolio: move(content.portfolio, i, 1) })
                  }
                  onRemove={() =>
                    setContent({
                      ...content,
                      portfolio: content.portfolio.filter((_, j) => j !== i),
                    })
                  }
                />
              </div>
              <PortfolioEditor
                item={item}
                onChange={(next) =>
                  setContent({
                    ...content,
                    portfolio: content.portfolio.map((p, j) => (j === i ? next : p)),
                  })
                }
                onAi={async () => {
                  const text = await askAi(
                    `Tulis deskripsi portofolio "${item.title}" (repo ${item.name}) untuk website coding.in. Teknologi: ${item.tech.join(", ")}.`,
                    item.name
                  );
                  if (text)
                    setContent((prev) =>
                      prev
                        ? {
                            ...prev,
                            portfolio: prev.portfolio.map((p, j) =>
                              j === i ? { ...p, desc: text } : p
                            ),
                          }
                        : prev
                    );
                }}
              />
            </div>
          ))}
          <button
            className="admin-btn ghost"
            onClick={() =>
              setContent({
                ...content,
                portfolio: [
                  ...content.portfolio,
                  {
                    name: "",
                    title: "",
                    desc: "",
                    tech: [],
                    repo: "",
                    live: "",
                    badge: "",
                    imageUrl: "",
                    visible: true,
                  },
                ],
              })
            }
          >
            + Tambah portofolio
          </button>
        </section>
      ) : null}

      {tab === "Paket & Harga" && content ? (
        <section>
          <h2 className="admin-section-title">Paket segmen</h2>
          {content.tiers.length === 0 ? (
            <EmptyState icon="Paket & Harga" title="Belum ada paket." text="Tambah paket pertama dengan tombol di bawah, lalu simpan." />
          ) : null}
          {content.tiers.map((tier, i) => (
            <div className="admin-card" key={i}>
              <div className="admin-item-head">
                <strong className="admin-item-title">{tier.name || "Paket baru"} <StatusChip on={tier.hot} onText="Ditonjolkan" offText="Standar" /></strong>
                <label className="admin-check">
                  <input
                    type="checkbox"
                    checked={tier.hot}
                    onChange={(e) =>
                      setContent({
                        ...content,
                        tiers: content.tiers.map((t, j) =>
                          j === i ? { ...t, hot: e.target.checked } : t
                        ),
                      })
                    }
                  />
                  Ditonjolkan
                </label>
                <ItemTools
                  onUp={() =>
                    setContent({ ...content, tiers: move(content.tiers, i, -1) })
                  }
                  onDown={() =>
                    setContent({ ...content, tiers: move(content.tiers, i, 1) })
                  }
                  onRemove={() =>
                    setContent({
                      ...content,
                      tiers: content.tiers.filter((_, j) => j !== i),
                    })
                  }
                />
              </div>
              <TierEditor
                tier={tier}
                onChange={(next) =>
                  setContent({
                    ...content,
                    tiers: content.tiers.map((t, j) => (j === i ? next : t)),
                  })
                }
              />
            </div>
          ))}
          <button
            className="admin-btn ghost"
            onClick={() =>
              setContent({
                ...content,
                tiers: [
                  ...content.tiers,
                  { name: "", forWhom: "", price: "", promoPrice: "", promoNote: "", sub: "", points: [], hot: false, badge: "" },
                ],
              })
            }
          >
            + Tambah paket
          </button>

          <h2 className="admin-section-title">Tabel harga per layanan</h2>
          {content.prices.length === 0 ? (
            <EmptyState icon="Paket & Harga" title="Belum ada baris harga." text="Tambah baris harga pertama dengan tombol di bawah, lalu simpan." />
          ) : null}
          {content.prices.map((row, i) => (
            <div className="admin-card" key={i}>
              <div className="admin-item-head">
                <strong>{row.name || "Baris baru"}</strong>
                <ItemTools
                  onUp={() =>
                    setContent({ ...content, prices: move(content.prices, i, -1) })
                  }
                  onDown={() =>
                    setContent({ ...content, prices: move(content.prices, i, 1) })
                  }
                  onRemove={() =>
                    setContent({
                      ...content,
                      prices: content.prices.filter((_, j) => j !== i),
                    })
                  }
                />
              </div>
              <PriceEditor
                row={row}
                onChange={(next) =>
                  setContent({
                    ...content,
                    prices: content.prices.map((p, j) => (j === i ? next : p)),
                  })
                }
              />
            </div>
          ))}
          <button
            className="admin-btn ghost"
            onClick={() =>
              setContent({
                ...content,
                prices: [
                  ...content.prices,
                  { name: "", sub: "", setup: "", subscription: "" },
                ],
              })
            }
          >
            + Tambah baris harga
          </button>
        </section>
      ) : null}

      {tab === "FAQ" && content ? (
        <section>
          {content.faqs.length === 0 ? (
            <EmptyState icon="FAQ" title="Belum ada pertanyaan." text="Tambah pertanyaan pertama dengan tombol di bawah, lalu simpan." />
          ) : null}
          {content.faqs.map((faq, i) => (
            <div className="admin-card" key={i}>
              <div className="admin-item-head">
                <strong>{faq.q || "Pertanyaan baru"}</strong>
                <ItemTools
                  onUp={() =>
                    setContent({ ...content, faqs: move(content.faqs, i, -1) })
                  }
                  onDown={() =>
                    setContent({ ...content, faqs: move(content.faqs, i, 1) })
                  }
                  onRemove={() =>
                    setContent({
                      ...content,
                      faqs: content.faqs.filter((_, j) => j !== i),
                    })
                  }
                />
              </div>
              <FaqEditor
                faq={faq}
                onChange={(next) =>
                  setContent({
                    ...content,
                    faqs: content.faqs.map((f, j) => (j === i ? next : f)),
                  })
                }
              />
            </div>
          ))}
          <button
            className="admin-btn ghost"
            onClick={() =>
              setContent({ ...content, faqs: [...content.faqs, { q: "", a: "" }] })
            }
          >
            + Tambah pertanyaan
          </button>
        </section>
      ) : null}

      {tab === "Leads" ? (
        <section>
          {leads === null ? (
<Skeleton rows={3} />
          ) : leads.length === 0 ? (
            <div className="admin-card admin-empty">
              <span className="admin-empty-icon"><Icon name="Leads" size={24} /></span>
              <strong>Belum ada leads masuk.</strong>
              <p className="admin-muted">
                Kiriman form website akan muncul di sini. Sementara itu, outreach
                WhatsApp tetap jalan seperti biasa.
              </p>
              <a className="admin-btn ghost" href="/" target="_blank" rel="noreferrer">
                <Icon name="external" size={16} /> Lihat website
              </a>
            </div>
          ) : (
            leads.map((lead) => (
              <div className="admin-card admin-lead" key={lead.id}>
                <div className="admin-item-head">
                  <strong className="admin-item-title">
                    {lead.name}
                    {lead.company ? ` · ${lead.company}` : ""}
                    <span className={`admin-chip lead-${lead.status}`}>
                      <span className="admin-dot" aria-hidden="true" />
                      {lead.status}
                    </span>
                  </strong>
                  <span className="admin-muted">
                    {new Date(lead.created_at).toLocaleString("id-ID", {
                      dateStyle: "medium",
                      timeStyle: "short",
                    })}
                  </span>
                </div>
                <p>
                  <b>Kebutuhan:</b> {lead.need}
                </p>
                <p className="admin-muted">{lead.story}</p>
                <div className="admin-lead-actions">
                  <a
                    className="admin-btn ghost"
                    href={`https://wa.me/${lead.whatsapp.replace(/\D/g, "").replace(/^0/, "62")}`}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Chat WhatsApp {lead.whatsapp}
                  </a>
                  <label className="admin-field admin-inline">
                    <span>Status</span>
                    <select
                      value={lead.status}
                      onChange={(e) => setLeadStatus(lead.id, e.target.value)}
                    >
                      {LEAD_STATUSES.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                  </label>
                </div>
              </div>
            ))
          )}
        </section>
      ) : null}

      {tab === "AI Penulis" ? (
        <section className="admin-card">
          <div className="admin-section-head">
            <h2>Tulis deskripsi dengan AI</h2>
            <p>
            Minta draft deskripsi layanan, produk, atau pengumuman. Hasilnya
            selalu bisa disunting sebelum disimpan. Tombol “Tulis dengan AI” di
            tiap layanan/produk mengisi deskripsinya langsung.
            </p>
          </div>
          <Field
            label="Mau dibuatkan teks apa?"
            textarea
            rows={4}
            value={aiPrompt}
            onChange={setAiPrompt}
            hint="Contoh: deskripsi produk booking online untuk klinik gigi 2 cabang, tekankan anti-bentrok dan pengingat WhatsApp."
          />
          <button
            className="admin-btn"
            disabled={aiBusy}
            onClick={async () => {
              setAiBusy(true);
              const text = await askAi(aiPrompt, "");
              setAiBusy(false);
              if (text) setAiResult(text);
            }}
          >
            {aiBusy ? "Menulis…" : "Buatkan draft"}
          </button>
          {aiResult ? (
            <div className="admin-ai-result">
              <p className="admin-muted">
                Mode: {aiMode === "template" ? "template (AI belum dipasang)" : aiMode}
              </p>
              <pre>{aiResult}</pre>
              <button
                className="admin-btn ghost"
                onClick={() => {
                  navigator.clipboard?.writeText(aiResult);
                  flash("Draft disalin. Tempel ke layanan/produk yang dituju.");
                }}
              >
                Salin draft
              </button>
            </div>
          ) : null}
        </section>
      ) : null}

      {tab === "SEO" && content ? (
        <SeoEditor seo={content.seo} onChange={(seo) => setContent({ ...content, seo })} />
      ) : null}

      {tab === "Keamanan" ? (
        <section className="admin-card">
          <div className="admin-section-head">
            <h2>Ganti password admin</h2>
            <p>
            Password tersimpan di Supabase sebagai hash (tidak bisa dibaca
            balik, termasuk oleh Mamah). Mengganti password otomatis
            mengeluarkan semua sesi login lain.
            </p>
          </div>
          <Field
            label="Password sekarang"
            type="password"
            value={pwCurrent}
            onChange={setPwCurrent}
          />
          <Field
            label="Password baru (minimal 10 karakter)"
            type="password"
            value={pwNew}
            onChange={setPwNew}
          />
          <Field
            label="Ulangi password baru"
            type="password"
            value={pwConfirm}
            onChange={setPwConfirm}
          />
          {pwError ? <p className="admin-error">{pwError}</p> : null}
          <button
            className="admin-btn"
            disabled={pwBusy}
            onClick={async () => {
              setPwError("");
              if (pwNew.length < 10) {
                setPwError("Password baru minimal 10 karakter.");
                return;
              }
              if (pwNew !== pwConfirm) {
                setPwError("Ulangi password baru tidak sama.");
                return;
              }
              setPwBusy(true);
              const { status, data } = await api("/api/admin/change-password", {
                method: "POST",
                body: JSON.stringify({
                  currentPassword: pwCurrent,
                  newPassword: pwNew,
                }),
              });
              setPwBusy(false);
              if (status === 200) {
                setPwCurrent("");
                setPwNew("");
                setPwConfirm("");
                flash("Password berhasil diganti dan tersimpan di Supabase.");
              } else {
                setPwError(data.error || "Gagal mengganti password. Coba lagi.");
              }
            }}
          >
            {pwBusy ? "Menyimpan…" : "Ganti password"}
          </button>
        </section>
      ) : null}
        </main>

        {dirty ? (
          <div className="admin-savebar" role="region" aria-label="Simpan perubahan">
            <span className="admin-savebar-text">
              <span className="admin-dot warn" aria-hidden="true" />
              Ada perubahan belum disimpan. Baru tampil di website setelah disimpan.
            </span>
            <button className="admin-btn admin-savebar-btn" disabled={saving} onClick={save}>
              {saving ? "Menyimpan…" : "Simpan perubahan"}
            </button>
          </div>
        ) : null}
      </div>
    </div>
  );
}

const SEO_PAGES: Array<{ key: string; label: string; path: string }> = [
  { key: "home", label: "Beranda", path: "/" },
  { key: "website-klinik", label: "Website Klinik", path: "/layanan/website-klinik" },
  { key: "asisten-ai-whatsapp", label: "Asisten AI WhatsApp", path: "/layanan/asisten-ai-whatsapp" },
  { key: "booking-online-klinik", label: "Booking Online Klinik", path: "/layanan/booking-online-klinik" },
  { key: "website-perusahaan", label: "Website Perusahaan", path: "/layanan/website-perusahaan" },
];

function validateSeo(seo: Seo): string {
  if (!seo.siteTitle.trim()) return "SEO: judul situs tidak boleh kosong.";
  if (!seo.description.trim()) return "SEO: deskripsi situs tidak boleh kosong.";
  for (const pg of SEO_PAGES) {
    const page = seo.pages[pg.key];
    if (!page?.title.trim()) return `SEO: judul halaman ${pg.label} tidak boleh kosong.`;
    if (!page?.description.trim()) return `SEO: deskripsi halaman ${pg.label} tidak boleh kosong.`;
  }
  return "";
}

function CharField({ label, value, onChange, min, max, textarea, hint }: {
  label: string; value: string; onChange: (v: string) => void;
  min: number; max: number; textarea?: boolean; hint?: string;
}) {
  const n = value.length;
  const state = n === 0 ? "bad" : n < min ? "warn" : n <= max ? "good" : "bad";
  const note = n === 0 ? "wajib diisi" : n < min ? `agak pendek, target ${min}–${max}` : n <= max ? `pas (${min}–${max})` : `kepanjangan, target ${min}–${max}, akan terpotong di Google`;
  return (
    <label className="admin-field">
      <span className="admin-field-top">{label}
        <small className={`admin-charcount ${state}`}>{n} karakter · {note}</small>
      </span>
      {textarea
        ? <textarea value={value} rows={3} onChange={(e) => onChange(e.target.value)} />
        : <input type="text" value={value} onChange={(e) => onChange(e.target.value)} />}
      <span className="admin-charbar" aria-hidden="true">
        <span className={state} style={{ width: `${Math.min(100, (n / max) * 100)}%` }} />
      </span>
      {hint ? <small>{hint}</small> : null}
    </label>
  );
}

function TagInput({ label, values, onChange, hint }: {
  label: string; values: string[]; onChange: (v: string[]) => void; hint?: string;
}) {
  const [draft, setDraft] = useState("");
  const add = () => {
    const v = draft.trim();
    if (v && !values.includes(v)) onChange([...values, v]);
    setDraft("");
  };
  return (
    <div className="admin-field">
      <span>{label}</span>
      <div className="admin-tags">
        {values.map((v) => (
          <span key={v} className="admin-tag">{v}
            <button type="button" aria-label={`Hapus ${v}`} onClick={() => onChange(values.filter((x) => x !== v))}>×</button>
          </span>
        ))}
        <input
          value={draft} placeholder="Ketik lalu Enter"
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => { if (e.key === "Enter" || e.key === ",") { e.preventDefault(); add(); } }}
          onBlur={add}
        />
      </div>
      {hint ? <small>{hint}</small> : null}
    </div>
  );
}

function SeoEditor({ seo, onChange }: { seo: Seo; onChange: (s: Seo) => void }) {
  const [pageKey, setPageKey] = useState("home");
  const page = seo.pages[pageKey] || { title: "", description: "", keywords: [] };
  const meta = SEO_PAGES.find((x) => x.key === pageKey) || SEO_PAGES[0];
  const setPage = (patch: Partial<typeof page>) =>
    onChange({ ...seo, pages: { ...seo.pages, [pageKey]: { ...page, ...patch } } });
  const serpTitle = pageKey === "home" ? page.title : seo.titleTemplate.replace("%s", page.title);
  const ogImg = seo.ogImage.startsWith("http") || seo.ogImage.startsWith("/") ? seo.ogImage : `/${seo.ogImage}`;
  return (
    <section className="admin-seo">
      <div className="admin-card">
        <div className="admin-section-head">
          <h2>Umum</h2>
          <p>Judul ideal 50–60 karakter, kata kunci di depan. Deskripsi 140–160 karakter, manfaat utama di 120 karakter pertama. Perubahan tampil setelah disimpan.</p>
        </div>
        <CharField label="Judul situs (default)" value={seo.siteTitle} min={50} max={60}
          onChange={(v) => onChange({ ...seo, siteTitle: v })} />
        <Field label="Template judul halaman" value={seo.titleTemplate} mono
          hint="%s diganti judul halaman, contoh: Jasa Website Klinik | coding.in"
          onChange={(v) => onChange({ ...seo, titleTemplate: v })} />
        <CharField label="Deskripsi situs (default)" value={seo.description} min={140} max={160} textarea
          onChange={(v) => onChange({ ...seo, description: v })} />
        <TagInput label="Kata kunci situs" values={seo.keywords}
          hint="Google hampir tidak memakai meta keywords untuk ranking; isi seperlunya, jangan menumpuk."
          onChange={(v) => onChange({ ...seo, keywords: v })} />
        <div className="admin-cols">
          <Field label="Judul share (WhatsApp/sosial)" value={seo.ogTitle}
            onChange={(v) => onChange({ ...seo, ogTitle: v })} />
          <Field label="Deskripsi share" value={seo.ogDescription}
            onChange={(v) => onChange({ ...seo, ogDescription: v })} />
          <Field label="Gambar share (OG image)" value={seo.ogImage} mono
            hint="Ukuran ideal 1200×630. Boleh /og.png atau URL gambar publik."
            onChange={(v) => onChange({ ...seo, ogImage: v })} />
          <label className="admin-field">
            <span>Kartu Twitter/X</span>
            <select value={seo.twitterCard}
              onChange={(e) => onChange({ ...seo, twitterCard: e.target.value as Seo["twitterCard"] })}>
              <option value="summary_large_image">Gambar besar (summary_large_image)</option>
              <option value="summary">Gambar kecil (summary)</option>
            </select>
          </label>
        </div>
        {seo.ogImage ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img className="admin-og-thumb" src={ogImg} alt="Pratinjau gambar share" />
        ) : null}
        <label className="admin-check admin-seo-robots">
          <input type="checkbox" checked={seo.robotsIndex}
            onChange={(e) => onChange({ ...seo, robotsIndex: e.target.checked })} />
          <span>Izinkan Google mengindeks website (robots index)</span>
        </label>
        {!seo.robotsIndex ? (
          <p className="admin-error">Peringatan: indeks dimatikan. Google akan menghapus website dari hasil pencarian. /admin dan /api selalu diblokir apa pun pengaturannya.</p>
        ) : (
          <p className="admin-muted">/admin dan /api selalu diblokir dari Google, apa pun pengaturannya.</p>
        )}
      </div>

      <div className="admin-card">
        <div className="admin-section-head">
          <h2>Halaman</h2>
          <p>Tiap halaman judul dan deskripsinya sendiri, tidak boleh sama persis antar halaman.</p>
        </div>
        <div className="admin-seo-pages" role="tablist" aria-label="Pilih halaman">
          {SEO_PAGES.map((pg) => (
            <button key={pg.key} type="button" role="tab" aria-selected={pageKey === pg.key}
              className={pageKey === pg.key ? "admin-seo-pagechip on" : "admin-seo-pagechip"}
              onClick={() => setPageKey(pg.key)}>{pg.label}</button>
          ))}
        </div>
        <CharField label={`Judul — ${meta.label}`} value={page.title}
          min={pageKey === "home" ? 50 : 38} max={pageKey === "home" ? 60 : 48}
          hint={pageKey === "home" ? undefined : "Di Google tampil ditambah template \"| coding.in\" (12 karakter), jadi target tampil 50–60."}
          onChange={(v) => setPage({ title: v })} />
        <CharField label={`Deskripsi — ${meta.label}`} value={page.description} min={140} max={160} textarea
          onChange={(v) => setPage({ description: v })} />
        <TagInput label={`Kata kunci — ${meta.label}`} values={page.keywords}
          onChange={(v) => setPage({ keywords: v })} />

        <div className="admin-seo-previews">
          <div>
            <h3 className="admin-seo-preview-title">Pratinjau Google</h3>
            <div className="admin-serp">
              <p className="admin-serp-site"><span className="admin-serp-fav">c.</span> coding.in</p>
              <p className="admin-serp-url">codingin-ten.vercel.app{meta.path === "/" ? "" : meta.path}</p>
              <p className="admin-serp-title">{serpTitle || "(judul kosong)"}</p>
              <p className="admin-serp-desc">{page.description || "(deskripsi kosong)"}</p>
            </div>
          </div>
          <div>
            <h3 className="admin-seo-preview-title">Pratinjau share WhatsApp</h3>
            <div className="admin-wa-card">
              {seo.ogImage ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={ogImg} alt="" />
              ) : null}
              <div className="admin-wa-body">
                <strong>{pageKey === "home" ? seo.ogTitle : serpTitle}</strong>
                <p>{pageKey === "home" ? seo.ogDescription : page.description}</p>
                <span>codingin-ten.vercel.app</span>
              </div>
            </div>
          </div>
        </div>
      </div>


      <SeoHealth seo={seo} />

      <div className="admin-card">
        <div className="admin-section-head">
          <h2>Verifikasi &amp; IndexNow</h2>
          <p>Tempel kode verifikasi dari Google Search Console / Bing Webmaster Tools (metode tag HTML, ambil isi <em>content</em>-nya saja), simpan, lalu klik Verifikasi di sana. Submit sitemap.xml di kedua alat itu.</p>
        </div>
        <div className="admin-cols">
          <Field label="Kode verifikasi Google Search Console" value={seo.googleVerification} mono
            hint="Kosong = tidak ada tag verifikasi. Alternatif lebih kuat: verifikasi domain lewat DNS."
            onChange={(v) => onChange({ ...seo, googleVerification: v.trim() })} />
          <Field label="Kode verifikasi Bing (msvalidate.01)" value={seo.bingVerification} mono
            hint="Bing juga bisa impor situs dari Search Console."
            onChange={(v) => onChange({ ...seo, bingVerification: v.trim() })} />
        </div>
        <IndexNowButton />
        <p className="admin-muted">
          Berkas publik: <a href="/sitemap.xml" target="_blank" rel="noopener noreferrer">sitemap.xml</a> ·{" "}
          <a href="/robots.txt" target="_blank" rel="noopener noreferrer">robots.txt</a> ·{" "}
          <a href="/llms.txt" target="_blank" rel="noopener noreferrer">llms.txt</a> (ringkasan untuk crawler AI; Google mengabaikannya, sebagian alat AI membacanya)
        </p>
      </div>

      <div className="admin-card">
        <div className="admin-section-head">
          <h2>Organisasi &amp; Sosial</h2>
          <p>Data terstruktur (JSON-LD) yang dibaca Google dan AI. Harus sama dengan yang tampil di website, jangan mengarang.</p>
        </div>
        <div className="admin-cols">
          <Field label="Nama organisasi" value={seo.organization.name}
            onChange={(v) => onChange({ ...seo, organization: { ...seo.organization, name: v } })} />
          <Field label="URL organisasi" value={seo.organization.url} mono
            onChange={(v) => onChange({ ...seo, organization: { ...seo.organization, url: v } })} />
          <Field label="Logo (URL)" value={seo.organization.logo} mono
            hint="Idealnya persegi minimal 112×112."
            onChange={(v) => onChange({ ...seo, organization: { ...seo.organization, logo: v } })} />
        </div>
        <Field label="Profil resmi (sameAs, satu URL per baris)" textarea mono
          value={seo.organization.sameAs.join("\n")}
          hint="Hanya profil yang benar-benar milik coding.in."
          onChange={(v) => onChange({ ...seo, organization: { ...seo.organization, sameAs: v.split("\n").map((x) => x.trim()).filter(Boolean) } })} />
      </div>
    </section>
  );
}



function SeoHealth({ seo }: { seo: Seo }) {
  const rendered = (key: string) =>
    key === "home" ? seo.pages[key]?.title || "" : seo.titleTemplate.replace("%s", seo.pages[key]?.title || "");
  const checks: Array<{ ok: boolean; label: string }> = [
    ...SEO_PAGES.map((pg) => {
      const n = rendered(pg.key).length;
      return { ok: n >= 50 && n <= 60, label: `Judul ${pg.label} tampil ${n} karakter (target 50–60)` };
    }),
    ...SEO_PAGES.map((pg) => {
      const n = (seo.pages[pg.key]?.description || "").length;
      return { ok: n >= 140 && n <= 160, label: `Deskripsi ${pg.label} ${n} karakter (target 140–160)` };
    }),
    { ok: Boolean(seo.ogImage.trim()), label: seo.ogImage ? `Gambar share terpasang (${seo.ogImage})` : "Gambar share belum diisi" },
    { ok: seo.robotsIndex, label: seo.robotsIndex ? "Indeks Google menyala" : "Indeks Google MATI — website hilang dari pencarian" },
    { ok: Boolean(seo.googleVerification), label: seo.googleVerification ? "Verifikasi Search Console terisi" : "Verifikasi Search Console belum diisi" },
    { ok: true, label: "sitemap.xml, robots.txt, llms.txt terpasang" },
  ];
  const passed = checks.filter((c) => c.ok).length;
  return (
    <div className="admin-card">
      <div className="admin-section-head">
        <h2>Kesehatan SEO — {passed}/{checks.length}</h2>
        <p>Dihitung langsung dari isian di tab ini. Hijau bukan janji peringkat; fondasi teknisnya yang dijaga rapi.</p>
      </div>
      <ul className="admin-seo-health">
        {checks.map((c) => (
          <li key={c.label} className={c.ok ? "ok" : "bad"}>
            <span aria-hidden="true">{c.ok ? "✓" : "!"}</span>{c.label}
          </li>
        ))}
      </ul>
    </div>
  );
}

function IndexNowButton() {
  const [state, setState] = useState<"idle" | "busy" | "done" | "error">("idle");
  const [msg, setMsg] = useState("");
  const send = async () => {
    setState("busy"); setMsg("");
    try {
      const res = await fetch("/api/admin/indexnow", { method: "POST" });
      const data = await res.json().catch(() => ({}));
      setMsg(data.message || (res.ok ? "Terkirim." : "Gagal mengirim."));
      setState(data.ok ? "done" : "error");
    } catch {
      setMsg("Gagal menghubungi server. Coba lagi.");
      setState("error");
    }
  };
  return (
    <div className="admin-indexnow">
      <button type="button" className="admin-btn ghost" disabled={state === "busy"} onClick={send}>
        {state === "busy" ? "Mengirim…" : "Kirim ke IndexNow (Bing dkk)"}
      </button>
      <small>Memberi tahu Bing/Yandex/Naver 5 URL publik berubah. Google tidak memakai IndexNow.</small>
      {msg ? <p className={state === "error" ? "admin-error" : "admin-muted"} role="status">{msg}</p> : null}
    </div>
  );
}

function ItemTools({
  onUp,
  onDown,
  onRemove,
}: {
  onUp: () => void;
  onDown: () => void;
  onRemove: () => void;
}) {
  return (
    <div className="admin-tools">
      <button type="button" onClick={onUp} aria-label="Naikkan urutan" title="Naikkan urutan">
        <Icon name="chevUp" size={17} />
      </button>
      <button type="button" onClick={onDown} aria-label="Turunkan urutan" title="Turunkan urutan">
        <Icon name="chevDown" size={17} />
      </button>
      <button type="button" className="danger" onClick={onRemove}>
        Hapus
      </button>
    </div>
  );
}

function ServiceEditor({
  svc,
  onChange,
  onAi,
}: {
  svc: Service;
  onChange: (s: Service) => void;
  onAi: () => void;
}) {
  return (
    <div>
      <div className="admin-cols">
        <Field label="Nomor" value={svc.num} onChange={(v) => onChange({ ...svc, num: v })} />
        <Field label="Judul" value={svc.title} onChange={(v) => onChange({ ...svc, title: v })} />
        <Field label="Waktu pengerjaan" value={svc.time} onChange={(v) => onChange({ ...svc, time: v })} />
        <Field label="Harga" value={svc.price} onChange={(v) => onChange({ ...svc, price: v })} />
      </div>
      <Field
        label="Deskripsi"
        textarea
        value={svc.desc}
        onChange={(v) => onChange({ ...svc, desc: v })}
      />
      <button type="button" className="admin-btn ghost small" onClick={onAi}>
        Tulis dengan AI
      </button>
      <Field
        label="Poin keunggulan (satu per baris)"
        textarea
        value={svc.points.join("\n")}
        onChange={(v) =>
          onChange({ ...svc, points: v.split("\n").filter((x) => x.trim()) })
        }
      />
      <Field
        label="Cocok untuk"
        value={svc.fit}
        onChange={(v) => onChange({ ...svc, fit: v })}
      />
    </div>
  );
}

function ProductEditor({
  prod,
  onChange,
  onAi,
}: {
  prod: Product;
  onChange: (p: Product) => void;
  onAi: () => void;
}) {
  return (
    <div>
      <div className="admin-cols">
        <Field label="Nama produk" value={prod.name} onChange={(v) => onChange({ ...prod, name: v })} />
        <Field label="Tagline" value={prod.tagline} onChange={(v) => onChange({ ...prod, tagline: v })} />
        <Field label="Harga" value={prod.price} onChange={(v) => onChange({ ...prod, price: v })} />
        <Field label="Badge (opsional)" value={prod.badge} onChange={(v) => onChange({ ...prod, badge: v })} />
        <Field label="Teks tombol" value={prod.ctaText} onChange={(v) => onChange({ ...prod, ctaText: v })} />
        <Field
          label="Link tombol (kosong = WhatsApp)"
          mono
          value={prod.ctaUrl}
          onChange={(v) => onChange({ ...prod, ctaUrl: v })}
        />
        <Field
          label="URL gambar (opsional)"
          mono
          value={prod.imageUrl}
          onChange={(v) => onChange({ ...prod, imageUrl: v })}
          hint="Boleh /demo-klinik.jpg atau URL gambar publik."
        />
      </div>
      <Field
        label="Deskripsi"
        textarea
        value={prod.desc}
        onChange={(v) => onChange({ ...prod, desc: v })}
      />
      <button type="button" className="admin-btn ghost small" onClick={onAi}>
        Tulis dengan AI
      </button>
      <Field
        label="Fitur (satu per baris)"
        textarea
        value={prod.features.join("\n")}
        onChange={(v) =>
          onChange({ ...prod, features: v.split("\n").filter((x) => x.trim()) })
        }
      />
    </div>
  );
}

function PortfolioEditor({
  item,
  onChange,
  onAi,
}: {
  item: PortfolioItem;
  onChange: (p: PortfolioItem) => void;
  onAi: () => void;
}) {
  return (
    <div>
      <div className="admin-cols">
        <Field label="Nama repo/proyek" value={item.name} onChange={(v) => onChange({ ...item, name: v })} />
        <Field label="Judul kartu" value={item.title} onChange={(v) => onChange({ ...item, title: v })} />
        <Field label="Badge (opsional)" value={item.badge} onChange={(v) => onChange({ ...item, badge: v })} />
        <Field label="Link repo GitHub"
          mono value={item.repo} onChange={(v) => onChange({ ...item, repo: v })} />
        <Field label="Link live (opsional)"
          mono value={item.live} onChange={(v) => onChange({ ...item, live: v })} />
        <Field
          label="URL gambar (opsional)"
          mono
          value={item.imageUrl}
          onChange={(v) => onChange({ ...item, imageUrl: v })}
          hint="Kosongkan bila tidak ada screenshot yang layak tampil."
        />
      </div>
      <Field
        label="Deskripsi"
        textarea
        value={item.desc}
        onChange={(v) => onChange({ ...item, desc: v })}
      />
      <button type="button" className="admin-btn ghost small" onClick={onAi}>
        Tulis dengan AI
      </button>
      <Field
        label="Teknologi (satu per baris)"
        textarea
        value={item.tech.join("\n")}
        onChange={(v) =>
          onChange({ ...item, tech: v.split("\n").filter((x) => x.trim()) })
        }
      />
    </div>
  );
}


function TierEditor({
  tier,
  onChange,
}: {
  tier: Tier;
  onChange: (t: Tier) => void;
}) {
  return (
    <div>
      <div className="admin-cols">
        <Field label="Nama paket" value={tier.name} onChange={(v) => onChange({ ...tier, name: v })} />
        <Field label="Badge (opsional)" value={tier.badge} onChange={(v) => onChange({ ...tier, badge: v })} />
        <Field label="Harga setup normal" value={tier.price} onChange={(v) => onChange({ ...tier, price: v })} />
        <Field label="Harga promo (opsional, dicoret dari normal)" value={tier.promoPrice} onChange={(v) => onChange({ ...tier, promoPrice: v })} />
        <Field label="Catatan promo (opsional)" value={tier.promoNote} onChange={(v) => onChange({ ...tier, promoNote: v })} />
        <Field label="Langganan" value={tier.sub} onChange={(v) => onChange({ ...tier, sub: v })} />
      </div>
      <Field
        label="Untuk siapa"
        textarea
        rows={2}
        value={tier.forWhom}
        onChange={(v) => onChange({ ...tier, forWhom: v })}
      />
      <Field
        label="Isi paket (satu per baris)"
        textarea
        value={tier.points.join("\n")}
        onChange={(v) =>
          onChange({ ...tier, points: v.split("\n").filter((x) => x.trim()) })
        }
      />
    </div>
  );
}

function PriceEditor({
  row,
  onChange,
}: {
  row: PriceRow;
  onChange: (r: PriceRow) => void;
}) {
  return (
    <div className="admin-cols">
      <Field label="Layanan" value={row.name} onChange={(v) => onChange({ ...row, name: v })} />
      <Field label="Keterangan" value={row.sub} onChange={(v) => onChange({ ...row, sub: v })} />
      <Field label="Setup / proyek" value={row.setup} onChange={(v) => onChange({ ...row, setup: v })} />
      <Field label="Langganan" value={row.subscription} onChange={(v) => onChange({ ...row, subscription: v })} />
    </div>
  );
}

function FaqEditor({
  faq,
  onChange,
}: {
  faq: Faq;
  onChange: (f: Faq) => void;
}) {
  return (
    <div>
      <Field label="Pertanyaan" value={faq.q} onChange={(v) => onChange({ ...faq, q: v })} />
      <Field
        label="Jawaban"
        textarea
        rows={4}
        value={faq.a}
        onChange={(v) => onChange({ ...faq, a: v })}
      />
    </div>
  );
}
