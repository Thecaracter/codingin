import { NextResponse } from "next/server";
import { guardAdmin } from "@/lib/adminAuth";
import {
  getContent,
  mergeContent,
  supabaseEnv,
  supabaseHeaders,
} from "@/lib/content";

export const runtime = "nodejs";

export async function GET(req: Request) {
  const guard = await guardAdmin(req);
  if (guard) return guard;
  return NextResponse.json({ ok: true, content: await getContent() });
}

export async function PUT(req: Request) {
  const guard = await guardAdmin(req);
  if (guard) return guard;
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Format data tidak valid." }, { status: 400 });
  }
  const raw = (body as { content?: unknown }).content ?? body;
  if (typeof raw !== "object" || raw === null || Array.isArray(raw)) {
    return NextResponse.json({ error: "Konten tidak valid." }, { status: 400 });
  }
  const content = mergeContent(raw);
  const env = supabaseEnv();
  if (!env) {
    return NextResponse.json(
      { error: "Supabase belum dikonfigurasi di server, konten belum bisa disimpan." },
      { status: 503 }
    );
  }
  const res = await fetch(`${env.url}/rest/v1/site_content`, {
    method: "POST",
    headers: {
      ...supabaseHeaders(env.key),
      Prefer: "resolution=merge-duplicates,return=minimal",
    },
    body: JSON.stringify({
      key: "main",
      value: content,
      updated_at: new Date().toISOString(),
    }),
  });
  if (!res.ok) {
    console.error("Supabase upsert site_content failed:", res.status);
    return NextResponse.json(
      { error: "Gagal menyimpan ke database. Coba lagi sebentar." },
      { status: 502 }
    );
  }
  return NextResponse.json({ ok: true, content });
}
