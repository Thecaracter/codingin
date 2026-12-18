import { NextResponse } from "next/server";
import {
  ADMIN_COOKIE,
  adminConfigured,
  adminNotConfigured,
  hashPassword,
  sessionCookieOptions,
  sessionToken,
  storePasswordHash,
  verifyPassword,
} from "@/lib/adminAuth";

export const runtime = "nodejs";

export async function POST(req: Request) {
  if (!(await adminConfigured())) return adminNotConfigured();
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Format data tidak valid." }, { status: 400 });
  }
  const candidate = typeof body.password === "string" ? body.password : "";
  const via = await verifyPassword(candidate);
  if (!via) {
    return NextResponse.json({ error: "Password salah." }, { status: 401 });
  }
  // Bootstrap: login pertama lewat env -> simpan hash ke Supabase,
  // setelah itu Supabase jadi sumber kebenaran password.
  if (via === "env") {
    await storePasswordHash(await hashPassword(candidate));
  }
  const token = await sessionToken();
  if (!token) return adminNotConfigured();
  const res = NextResponse.json({ ok: true });
  res.cookies.set(ADMIN_COOKIE, token, sessionCookieOptions());
  return res;
}
