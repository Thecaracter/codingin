import { NextResponse } from "next/server";
import {
  ADMIN_COOKIE,
  guardAdmin,
  hashPassword,
  sessionCookieOptions,
  sessionToken,
  storePasswordHash,
  verifyPassword,
} from "@/lib/adminAuth";

export const runtime = "nodejs";

export async function POST(req: Request) {
  const guard = await guardAdmin(req);
  if (guard) return guard;
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Format data tidak valid." }, { status: 400 });
  }
  const current = typeof body.currentPassword === "string" ? body.currentPassword : "";
  const next = typeof body.newPassword === "string" ? body.newPassword : "";
  if (next.length < 10) {
    return NextResponse.json(
      { error: "Password baru minimal 10 karakter." },
      { status: 400 }
    );
  }
  if (next === current) {
    return NextResponse.json(
      { error: "Password baru sama dengan password sekarang." },
      { status: 400 }
    );
  }
  if (!(await verifyPassword(current))) {
    return NextResponse.json({ error: "Password sekarang salah." }, { status: 401 });
  }
  const stored = await storePasswordHash(await hashPassword(next));
  if (!stored) {
    return NextResponse.json(
      { error: "Gagal menyimpan password baru ke Supabase. Coba lagi." },
      { status: 502 }
    );
  }
  const token = await sessionToken();
  const res = NextResponse.json({ ok: true });
  if (token) res.cookies.set(ADMIN_COOKIE, token, sessionCookieOptions());
  return res;
}
