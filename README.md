# coding.in — Website

Website resmi **coding.in**, studio perangkat lunak independen di Jakarta:
website perusahaan, booking online, asisten AI WhatsApp, dan laporan otomatis
untuk klinik, percetakan, katering, distributor, dan bisnis jasa.

Live: https://codingin-ten.vercel.app
Demo produk: https://klinik-ads.vercel.app
WhatsApp: 0851-1753-1567 · TikTok: @coding.in_

## Identitas visual

Arah desain: **Product SaaS Bersih** (dipilih founder 18 Des 2026) — abu
terang, kartu putih membulat, navigasi dan tombol pill, panel dashboard
besar di hero.

| Warna | Hex | Pakai |
| --- | --- | --- |
| Abu Terang | `#F4F6F5` | Latar utama |
| Putih | `#FFFFFF` | Kartu dan panel |
| Tinta | `#12211A` | Teks dan judul |
| Hijau Operasional | `#0B5A43` | Brand utama, tombol, tautan |
| Hijau Tua | `#0C2D23` | Sidebar dashboard, panel penutup |
| Hijau Lembut | `#E4F0E8` | Badge dan panel penekanan |
| Kuning Sinyal | `#E9A820` | Aksen tunggal, titik pada logo |

Tipografi: Bricolage Grotesque (judul), Instrument Sans (teks),
IBM Plex Mono (label kecil).

## Menjalankan

```bash
pnpm install
pnpm dev
```

## Deploy

Repo ini terhubung ke proyek Vercel `codingin`. Push ke `main` men-deploy
production; branch lain menghasilkan preview deployment.

## SEO

Halaman layanan untuk pencarian (masuk sitemap.xml):

- `/layanan/website-klinik` — jasa website klinik + booking + asisten AI
- `/layanan/asisten-ai-whatsapp` — chatbot AI WhatsApp CS & sales
- `/layanan/booking-online-klinik` — sistem booking online klinik
- `/layanan/website-perusahaan` — jasa website perusahaan penghasil leads

Metadata, canonical, Open Graph (`public/og.png` 1200×630 gaya Product SaaS
Bersih), dan JSON-LD (Organization, WebSite, FAQPage, ItemList produk,
Service per layanan, BreadcrumbList) terpasang. `/admin` dan `/api`
diblokir di robots.txt; crawler pencarian AI diizinkan eksplisit, crawler
pelatihan model diblokir. Judul/deskripsi diatur dari dashboard tab SEO
(target judul tampil 50–60 karakter, deskripsi 140–160).

- `/llms.txt` — ringkasan markdown untuk crawler AI dari data konten yang
  sama. Google Search mengabaikannya; sebagian alat AI membacanya.
- IndexNow — tombol di tab SEO mengirim 5 URL publik ke Bing dkk
  (Google tidak ikut). File kunci publik ada di `public/<kunci>.txt`,
  kuncinya di `src/lib/indexnow.ts`.
- Verifikasi Search Console / Bing — isi kodenya di tab SEO dashboard,
  atau verifikasi domain lewat DNS (lebih kuat). Submit `sitemap.xml`
  di kedua alat itu.

## Analitik

- **Vercel Analytics + Speed Insights** terpasang di `src/app/layout.tsx`
  (`@vercel/analytics`, `@vercel/speed-insights`). Kalau datanya belum
  muncul, aktifkan di dashboard Vercel: proyek `codingin` → tab
  **Analytics** → Enable, dan tab **Speed Insights** → Enable.
- **Google Analytics 4 (opsional):** buat properti GA4, lalu tambahkan env
  `NEXT_PUBLIC_GA_ID` (format `G-XXXXXXXXXX`) di Vercel proyek `codingin`
  (Production), lalu redeploy. Tanpa env itu, script GA tidak dimuat.

## Dashboard admin & password

Dashboard di `/admin` (noindex, diblokir robots.txt). Password admin
tersimpan di **Supabase** tabel `public.admin_settings` sebagai hash
scrypt + salt — password asli tidak pernah disimpan dan tidak bisa
dibaca balik. Ganti password dari tab **Keamanan** di dashboard;
mengganti password otomatis mengeluarkan semua sesi login lain.

Password pertama dibuat pemilik sendiri di `/admin`: selama tabel
`admin_settings` kosong, halaman itu menampilkan form **Buat password
admin** yang meminta kode setup sekali pakai (kedaluwarsa 2 jam, hash-nya
di tabel `public.admin_setup`) plus password pilihan pemilik. Env
`ADMIN_PASSWORD` di Vercel **tidak dipakai lagi** dan boleh dihapus.

Kalau terkunci (lupa password): hapus baris `id=1` di tabel
`admin_settings` lewat dashboard Supabase, lalu minta Syifa membuatkan
kode setup baru — Syifa menyimpan hash scrypt kode itu ke `admin_setup`
(`insert ... on conflict (id) do update set setup_code_hash=..., salt=...,
expires_at=now()+interval '2 hours', used_at=null, attempts=0`) dan
memberikan kodenya ke pemilik. Pemilik membuka `/admin` dan membuat
password baru. Tidak ada password di env Vercel.
