"use client";

import { useState } from "react";

export default function SavingsCalc() {
  const [chats, setChats] = useState(60);
  const [minutes, setMinutes] = useState(4);
  const hoursDay = (chats * minutes) / 60;
  const hoursMonth = hoursDay * 26;
  const autoMonth = hoursMonth * 0.7;
  return (
    <div className="calc-card">
      <div className="calc-controls">
        <label>
          <span>Chat pelanggan per hari <b>{chats}</b></span>
          <input type="range" min={10} max={300} step={10} value={chats}
            onChange={(e) => setChats(Number(e.target.value))} />
        </label>
        <label>
          <span>Rata-rata balas + catat per chat <b>{minutes} menit</b></span>
          <input type="range" min={1} max={10} step={1} value={minutes}
            onChange={(e) => setMinutes(Number(e.target.value))} />
        </label>
      </div>
      <div className="calc-result">
        <div><b>{hoursDay.toFixed(1).replace(".", ",")} jam</b><span>waktu admin per hari untuk chat saja</span></div>
        <div><b>{Math.round(hoursMonth)} jam</b><span>per bulan, 26 hari kerja</span></div>
        <div className="calc-hi"><b>±{Math.round(autoMonth)} jam</b><span>yang bisa diambil alih asisten otomatis untuk pertanyaan dan booking rutin</span></div>
      </div>
      <p className="calc-note">
        Perkiraan kasar dari angka Bapak/Ibu sendiri, bukan janji hasil. Angka pastinya
        dipetakan dari pola chat perusahaan sebelum penawaran ditulis.
      </p>
    </div>
  );
}
