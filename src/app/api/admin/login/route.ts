import { NextResponse } from "next/server";
import {
  ADMIN_COOKIE,
  adminNotConfigured,
  sessionCookieOptions,
  sessionToken,
  setupRequired,
  supabaseConfigured,
  verifyPassword,
} from "@/lib/adminAuth";

export const runtime = "nodejs";

export async function POST(req: Request) {
  if (!supabaseConfigured()) return adminNotConfigured();
  if (await setupRequired()) {
    return NextResponse.json(
      {
        error:
          "Password admin belum dibuat. Buat dulu dengan kode setup di halaman ini.",
        setupRequired: true,
      },
      { status: 409 }
    );
  }
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Format data tidak valid." }, { status: 400 });
  }
  const candidate = typeof body.password === "string" ? body.password : "";
  if (!(await verifyPassword(candidate))) {
    return NextResponse.json({ error: "Password salah." }, { status: 401 });
  }
  const token = await sessionToken();
  if (!token) return adminNotConfigured();
  const res = NextResponse.json({ ok: true });
  res.cookies.set(ADMIN_COOKIE, token, sessionCookieOptions());
  return res;
}
