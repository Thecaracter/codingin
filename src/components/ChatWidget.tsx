"use client";

import { useEffect, useRef, useState } from "react";

type Msg = { from: "bot" | "user"; text: string };

const WA = "https://wa.me/6285117531567?text=" +
  encodeURIComponent("Halo coding.in, saya ingin bertanya tentang sistem untuk perusahaan kami.");

const QUICK = ["Berapa harganya?", "Lihat demo", "Layanan apa saja?", "Cara mulai gimana?"];

function answer(raw: string): string {
  const q = raw.toLowerCase();
  if (/(harga|biaya|paket|tarif|berapa)/.test(q))
    return "Paket titik awalnya: Klinik Kecil mulai Rp1,5 jt setup + Rp349 rb/bulan, Klinik Berkembang mulai Rp2,9 jt + Rp549 rb/bulan, Multi-cabang & Perusahaan mulai Rp5 jt + Rp799 rb/bulan. Harga final tertulis setelah kebutuhan dipetakan, tidak berubah di tengah pengerjaan. Detailnya ada di bagian Investasi di halaman ini.";
  if (/(demo|contoh|lihat|bukti|portofolio)/.test(q))
    return "Demo live-nya website ADA Dental Studio di klinik-ads.vercel.app — booking slot real-time, asisten AI, dan dashboard admin bisa Bapak/Ibu coba sendiri sekarang. Portofolio repo juga ada di bagian Bukti Kerja halaman ini.";
  if (/(layanan|fitur|bisa apa|jasa)/.test(q))
    return "Layanan coding.in: asisten AI WhatsApp 24 jam, booking online anti-bentrok, website perusahaan penghasil leads, laporan otomatis ke WhatsApp owner, CRM pipeline, aplikasi internal sesuai SOP, dan aplikasi mobile Android.";
  if (/(mulai|cara|proses|langkah|order|pesan)/.test(q))
    return "Mulai dari satu masalah yang paling terasa. Ceritakan proses yang paling sering bikin admin lembur lewat form di halaman ini atau WhatsApp 0851-1753-1567, lalu kami petakan kebutuhannya dan tuliskan penawarannya. DP 50%, pelunasan setelah demo diterima. Langganan minimum 3 bulan dibayar di muka, bulan ke-4 dan seterusnya bebas berhenti kapan pun.";
  if (/(whatsapp|wa|kontak|hubungi|telepon|admin|manusia)/.test(q))
    return "Bisa langsung WhatsApp ke 0851-1753-1567 pada jam kerja. Tombol hijau di bawah chat ini membuka WhatsApp dengan pesan yang sudah disiapkan.";
  if (/(klinik|gigi|salon|katering|percetakan|distributor|properti|logistik)/.test(q))
    return "Cocok. Fokus coding.in memang klinik dan perusahaan jasa yang order, booking, dan laporannya masih manual lewat chat. Sistemnya disesuaikan SOP perusahaan Bapak/Ibu, bukan template kaku.";
  if (/(lama|berapa lama|waktu pengerjaan|deadline)/.test(q))
    return "Tergantung ruang lingkup. Versi pertama yang bisa langsung dipakai biasanya didahulukan, lalu dikembangkan setelah terbukti jalan. Estimasi tertulis masuk di penawaran sebelum pengerjaan dimulai.";
  if (/(halo|hai|pagi|siang|sore|malam)/.test(q))
    return "Halo, selamat datang di coding.in. Silakan tanya soal layanan, harga, atau demo — atau ketuk salah satu tombol cepat di bawah.";
  return "Pertanyaan itu lebih tepat dijawab tim kami langsung supaya tidak salah info. Silakan lanjut ke WhatsApp 0851-1753-1567, atau tanya soal harga, layanan, dan demo di sini.";
}

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [typing, setTyping] = useState(false);
  const [input, setInput] = useState("");
  const [msgs, setMsgs] = useState<Msg[]>([
    { from: "bot", text: "Halo, saya asisten coding.in. Tanya soal layanan, harga paket, atau demo live — saya jawab dari data perusahaan." },
  ]);
  const bodyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bodyRef.current?.scrollTo({ top: bodyRef.current.scrollHeight, behavior: "smooth" });
  }, [msgs, typing, open]);

  function send(text: string) {
    const t = text.trim();
    if (!t || typing) return;
    setMsgs((m) => [...m, { from: "user", text: t }]);
    setInput("");
    setTyping(true);
    window.setTimeout(() => {
      setMsgs((m) => [...m, { from: "bot", text: answer(t) }]);
      setTyping(false);
    }, 900);
  }

  return (
    <div className="chat-widget">
      {open && (
        <div className="chat-panel" role="dialog" aria-label="Chat asisten coding.in">
          <div className="chat-head">
            <span className="pulse" />
            <div>
              <strong>Asisten coding.in</strong>
              <span>Menjawab dari data perusahaan · 24 jam</span>
            </div>
            <button type="button" aria-label="Tutup chat" onClick={() => setOpen(false)}>×</button>
          </div>
          <div className="chat-body" ref={bodyRef}>
            {msgs.map((m, i) => (
              <div key={i} className={`chat-msg ${m.from}`}>{m.text}</div>
            ))}
            {typing && (
              <div className="chat-msg bot chat-typing"><i /><i /><i /></div>
            )}
          </div>
          <div className="chat-quick">
            {QUICK.map((q) => (
              <button key={q} type="button" onClick={() => send(q)}>{q}</button>
            ))}
          </div>
          <form
            className="chat-form"
            onSubmit={(e) => { e.preventDefault(); send(input); }}
          >
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Tulis pertanyaan…"
              aria-label="Tulis pertanyaan"
            />
            <button type="submit" aria-label="Kirim">➤</button>
          </form>
          <a className="chat-wa" href={WA} target="_blank" rel="noopener noreferrer">
            Lanjut ke WhatsApp 0851-1753-1567
          </a>
        </div>
      )}
      <button
        type="button"
        className="chat-fab"
        aria-label={open ? "Tutup chat" : "Buka chat asisten coding.in"}
        onClick={() => setOpen((v) => !v)}
      >
        {open ? "×" : (
          <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
          </svg>
        )}
        {!open && <span className="chat-fab-label">Chat</span>}
      </button>
    </div>
  );
}
