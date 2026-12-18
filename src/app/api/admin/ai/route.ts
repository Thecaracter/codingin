import { NextResponse } from "next/server";
import { guardAdmin } from "@/lib/adminAuth";

export const runtime = "nodejs";

const SYSTEM_PROMPT = [
  "Kamu copywriter coding.in, perusahaan pengembang perangkat lunak di Jakarta",
  "yang membangun sistem operasional untuk klinik dan perusahaan jasa:",
  "asisten AI WhatsApp, booking online, website perusahaan, dashboard operasional,",
  "aplikasi internal, dan aplikasi mobile.",
  "Tulis dalam bahasa Indonesia yang operasional dan konkret, sebut masalah",
  "nyata admin (chat tidak terbalas, booking bentrok, rekap manual) dan hasil",
  "nyatanya. Dilarang mengarang klien, testimoni, jumlah pengguna, atau angka",
  "hasil. Dilarang frasa kosong seperti 'solusi inovatif terdepan', 'terbaik',",
  "'nomor satu'. Sapa pembaca sebagai Bapak/Ibu bila perlu. Maksimal sekitar",
  "120 kata kecuali diminta lain. Keluarkan hanya teks jadinya, tanpa pembuka",
  "seperti 'Berikut draftnya'.",
].join(" ");

// Generator draft berbasis template: dipakai bila GEMINI_API_KEY dan
// GROQ_API_KEY belum dipasang. Hasilnya kerangka terstruktur dari kata kunci
// prompt, jelas ditandai mode 'template' supaya tidak dikira AI beneran.
function templateDraft(prompt: string, context: string): string {
  const clean = prompt.replace(/\s+/g, " ").trim();
  const lower = clean.toLowerCase();
  const konteks = context.replace(/\s+/g, " ").trim();

  const masalah: string[] = [];
  if (/chat|whatsapp|wa\b|balas/.test(lower))
    masalah.push("chat pelanggan yang masuk di luar jam kerja tidak terbalas sampai admin masuk");
  if (/booking|jadwal|reservasi|antri/.test(lower))
    masalah.push("jadwal dicatat manual sehingga rawan bentrok dan pelanggan tidak dapat kepastian");
  if (/laporan|rekap|excel|stok|piutang/.test(lower))
    masalah.push("rekap laporan dikerjakan manual satu-satu dan owner baru tahu angka setelah selesai");
  if (/lead|sales|follow|prospek/.test(lower))
    masalah.push("leads tercecer di HP masing-masing sales dan follow-up bergantung ingatan admin");
  if (/website|web\b|google|seo/.test(lower))
    masalah.push("calon klien sulit menemukan dan mempercayai perusahaan karena belum ada website resmi");
  if (!masalah.length)
    masalah.push("proses yang masih manual membuat admin mengerjakan hal yang sama berulang kali");

  const solusi: string[] = [];
  if (/chat|whatsapp|wa\b|balas|ai\b/.test(lower))
    solusi.push("asisten WhatsApp yang menjawab dari katalog, harga, dan FAQ resmi perusahaan selama 24 jam, lalu meneruskan pertanyaan rumit ke admin manusia lengkap dengan ringkasannya");
  if (/booking|jadwal|reservasi|antri/.test(lower))
    solusi.push("booking online tempat pelanggan memilih layanan dan jam sendiri, jadwal terkunci otomatis, dan pengingat terkirim sebelum jadwal");
  if (/laporan|rekap|excel|stok|piutang/.test(lower))
    solusi.push("dashboard operasional yang menarik data dari Excel atau Google Sheets, dengan ringkasan yang bisa dikirim ke WhatsApp owner");
  if (/lead|sales|follow|prospek/.test(lower))
    solusi.push("pipeline leads satu layar dengan status, penanggung jawab, dan pengingat follow-up terjadwal");
  if (/website|web\b|google|seo/.test(lower))
    solusi.push("website perusahaan dengan profil, layanan, portofolio, dan form leads yang masuk langsung ke WhatsApp");
  if (!solusi.length)
    solusi.push("sistem yang mengikuti cara kerja perusahaan Bapak/Ibu, dibangun bertahap per modul dan bisa dicoba dulu sebelum pelunasan");

  const judul = konteks || clean.slice(0, 80);
  return [
    `Draft untuk: ${judul}`,
    "",
    `Masalah yang sering terjadi: ${masalah.join("; ")}.`,
    "",
    `coding.in membangun ${solusi.join(", serta ")}. Harga dan ruang lingkup tertulis di awal, demo bisa dicoba sebelum pelunasan, dan akun serta data tetap milik perusahaan Bapak/Ibu.`,
    "",
    "Catatan: ini draft kerangka dari mode template (belum AI). Pasang GEMINI_API_KEY atau GROQ_API_KEY di Vercel supaya penulis AI-nya jalan penuh, atau sunting draft ini manual sebelum dipakai.",
  ].join("\n");
}

async function callGemini(key: string, prompt: string): Promise<string | null> {
  try {
    const res = await fetch(
      "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent",
      {
        method: "POST",
        headers: { "Content-Type": "application/json", "x-goog-api-key": key },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: SYSTEM_PROMPT }] },
          contents: [{ role: "user", parts: [{ text: prompt }] }],
        }),
      }
    );
    if (!res.ok) return null;
    const data = (await res.json()) as {
      candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }>;
    };
    const text = data.candidates?.[0]?.content?.parts
      ?.map((p) => p.text || "")
      .join("")
      .trim();
    return text || null;
  } catch {
    return null;
  }
}

async function callGroq(key: string, prompt: string): Promise<string | null> {
  try {
    const res = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${key}`,
      },
      body: JSON.stringify({
        model: "llama-3.3-70b-versatile",
        messages: [
          { role: "system", content: SYSTEM_PROMPT },
          { role: "user", content: prompt },
        ],
        temperature: 0.7,
      }),
    });
    if (!res.ok) return null;
    const data = (await res.json()) as {
      choices?: Array<{ message?: { content?: string } }>;
    };
    return data.choices?.[0]?.message?.content?.trim() || null;
  } catch {
    return null;
  }
}

export async function POST(req: Request) {
  const guard = await guardAdmin(req);
  if (guard) return guard;
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Format data tidak valid." }, { status: 400 });
  }
  const prompt =
    typeof body.prompt === "string" ? body.prompt.trim().slice(0, 4000) : "";
  const context =
    typeof body.context === "string" ? body.context.trim().slice(0, 1000) : "";
  if (!prompt) {
    return NextResponse.json(
      { error: "Tulis dulu mau dibuatkan teks apa." },
      { status: 400 }
    );
  }
  const fullPrompt = context ? `${prompt}\n\nKonteks: ${context}` : prompt;

  const geminiKey = process.env.GEMINI_API_KEY;
  if (geminiKey) {
    const text = await callGemini(geminiKey, fullPrompt);
    if (text) return NextResponse.json({ ok: true, mode: "gemini", text });
  }
  const groqKey = process.env.GROQ_API_KEY;
  if (groqKey) {
    const text = await callGroq(groqKey, fullPrompt);
    if (text) return NextResponse.json({ ok: true, mode: "groq", text });
  }
  return NextResponse.json({
    ok: true,
    mode: "template",
    text: templateDraft(prompt, context),
  });
}
