"use client";

import { useState } from "react";

type Status = "idle" | "sending" | "ok" | "error";

const needs = [
  "Asisten AI WhatsApp",
  "Booking online",
  "Website perusahaan",
  "Laporan otomatis",
  "CRM pipeline sales",
  "Aplikasi internal",
  "Aplikasi mobile",
  "Belum tahu, minta dipetakan",
];

export default function LeadForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    setStatus("sending");
    setMessage("");
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const body = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(body.error || "Gagal mengirim. Coba lagi atau chat WhatsApp langsung.");
      setStatus("ok");
      setMessage("Terkirim. Tim coding.in akan menghubungi lewat WhatsApp yang Bapak/Ibu tulis.");
      form.reset();
    } catch (err) {
      setStatus("error");
      setMessage(err instanceof Error ? err.message : "Gagal mengirim. Coba lagi atau chat WhatsApp langsung.");
    }
  }

  return (
    <form className="lead-form" onSubmit={onSubmit}>
      <div className="field-row">
        <label>
          Nama
          <input name="name" required autoComplete="name" placeholder="Nama Bapak/Ibu" />
        </label>
        <label>
          Perusahaan
          <input name="company" autoComplete="organization" placeholder="Nama perusahaan / klinik / toko" />
        </label>
      </div>
      <div className="field-row">
        <label>
          Nomor WhatsApp
          <input
            name="whatsapp"
            required
            inputMode="tel"
            autoComplete="tel"
            placeholder="08xxxxxxxxxx"
            pattern="[0-9+\\- ]{9,20}"
          />
        </label>
        <label>
          Kebutuhan
          <select name="need" required defaultValue={needs[needs.length - 1]}>
            {needs.map((n) => (
              <option key={n} value={n}>{n}</option>
            ))}
          </select>
        </label>
      </div>
      <label>
        Proses apa yang paling sering bikin admin lembur?
        <textarea
          name="story"
          required
          rows={4}
          placeholder="Contoh: order masuk lewat WA, admin rekap manual ke Excel tiap malam, sering ada yang kelewat."
        />
      </label>
      {/* honeypot anti-spam */}
      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hp" />
      <button className="btn" type="submit" disabled={status === "sending"}>
        {status === "sending" ? "Mengirim…" : "Kirim permintaan penawaran"}
      </button>
      {message && (
        <p className={`form-msg ${status}`} role={status === "error" ? "alert" : "status"}>
          {message}
        </p>
      )}
      <p className="form-note">
        Data hanya dipakai untuk menghubungi Bapak/Ibu soal kebutuhan ini. Tidak dijual,
        tidak dipakai untuk blast.
      </p>
    </form>
  );
}
