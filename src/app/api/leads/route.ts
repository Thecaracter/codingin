import { NextResponse } from "next/server";

export const runtime = "nodejs";

const MAX = { name: 120, company: 160, whatsapp: 24, need: 80, story: 2000 };

function clean(value: unknown, max: number): string {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

export async function POST(req: Request) {
  let payload: Record<string, unknown>;
  try {
    payload = await req.json();
  } catch {
    return NextResponse.json({ error: "Format data tidak valid." }, { status: 400 });
  }

  // Honeypot: bot mengisi field tersembunyi ini, manusia tidak.
  if (clean(payload.website, 200)) {
    return NextResponse.json({ ok: true });
  }

  const lead = {
    name: clean(payload.name, MAX.name),
    company: clean(payload.company, MAX.company) || null,
    whatsapp: clean(payload.whatsapp, MAX.whatsapp).replace(/[\s-]/g, ""),
    need: clean(payload.need, MAX.need),
    story: clean(payload.story, MAX.story),
    source: "website-codingin",
  };

  if (!lead.name || !lead.need || !lead.story) {
    return NextResponse.json({ error: "Nama, kebutuhan, dan cerita masalah wajib diisi." }, { status: 400 });
  }
  if (!/^(\+?62|0)8\d{7,13}$/.test(lead.whatsapp)) {
    return NextResponse.json({ error: "Nomor WhatsApp tidak valid. Pakai format 08xxxxxxxxxx." }, { status: 400 });
  }

  const url = process.env.SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !serviceKey) {
    return NextResponse.json(
      { error: "Form sedang disiapkan. Sementara ini chat WhatsApp langsung ke 0851-1753-1567 ya." },
      { status: 503 }
    );
  }

  const res = await fetch(`${url}/rest/v1/leads`, {
    method: "POST",
    headers: {
      apikey: serviceKey,
      Authorization: `Bearer ${serviceKey}`,
      "Content-Type": "application/json",
      Prefer: "return=minimal",
    },
    body: JSON.stringify(lead),
  });

  if (!res.ok) {
    console.error("Supabase insert leads failed:", res.status, await res.text().catch(() => ""));
    return NextResponse.json(
      { error: "Gagal menyimpan. Coba lagi, atau chat WhatsApp langsung ke 0851-1753-1567." },
      { status: 502 }
    );
  }

  return NextResponse.json({ ok: true });
}
