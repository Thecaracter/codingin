import { NextResponse } from "next/server";
import { guardAdmin } from "@/lib/adminAuth";
import { supabaseEnv, supabaseHeaders } from "@/lib/content";

export const runtime = "nodejs";

const STATUSES = ["baru", "dihubungi", "penawaran", "deal", "batal"];

export async function GET(req: Request) {
  const guard = await guardAdmin(req);
  if (guard) return guard;
  const env = supabaseEnv();
  if (!env) {
    return NextResponse.json(
      { error: "Supabase belum dikonfigurasi di server." },
      { status: 503 }
    );
  }
  const res = await fetch(
    `${env.url}/rest/v1/leads?select=id,created_at,name,company,whatsapp,need,story,source,status&order=created_at.desc&limit=100`,
    { headers: supabaseHeaders(env.key), cache: "no-store" }
  );
  if (!res.ok) {
    return NextResponse.json({ error: "Gagal membaca leads." }, { status: 502 });
  }
  const leads = await res.json();
  return NextResponse.json({ ok: true, leads });
}

export async function PATCH(req: Request) {
  const guard = await guardAdmin(req);
  if (guard) return guard;
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Format data tidak valid." }, { status: 400 });
  }
  const id = typeof body.id === "string" ? body.id : "";
  const status = typeof body.status === "string" ? body.status : "";
  if (!id || !STATUSES.includes(status)) {
    return NextResponse.json({ error: "ID atau status tidak valid." }, { status: 400 });
  }
  const env = supabaseEnv();
  if (!env) {
    return NextResponse.json(
      { error: "Supabase belum dikonfigurasi di server." },
      { status: 503 }
    );
  }
  const res = await fetch(
    `${env.url}/rest/v1/leads?id=eq.${encodeURIComponent(id)}`,
    {
      method: "PATCH",
      headers: { ...supabaseHeaders(env.key), Prefer: "return=minimal" },
      body: JSON.stringify({ status }),
    }
  );
  if (!res.ok) {
    return NextResponse.json({ error: "Gagal memperbarui status." }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}
