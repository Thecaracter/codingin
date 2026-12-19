import { NextResponse } from "next/server";
import {
  ADMIN_COOKIE,
  adminNotConfigured,
  getStoredHash,
  hashPassword,
  markSetupUsed,
  sessionCookieOptions,
  sessionToken,
  storePasswordHash,
  supabaseConfigured,
  verifySetupCode,
} from "@/lib/adminAuth";

export const runtime = "nodejs";

// First-run: pemilik membuat password admin sendiri dengan kode setup
// sekali pakai. Password disimpan sebagai hash scrypt di Supabase.
export async function POST(req: Request) {
  if (!supabaseConfigured()) return adminNotConfigured();
  if (await getStoredHash()) {
    return NextResponse.json(
      { error: "Password admin sudah dibuat. Silakan masuk seperti biasa." },
      { status: 409 }
    );
  }
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Format data tidak valid." }, { status: 400 });
  }
  const code = typeof body.code === "string" ? body.code : "";
  const password = typeof body.password === "string" ? body.password : "";
  const confirm =
    typeof body.confirmPassword === "string" ? body.confirmPassword : "";
  if (password.length < 10) {
    return NextResponse.json(
      { error: "Password minimal 10 karakter." },
      { status: 400 }
    );
  }
  if (confirm && confirm !== password) {
    return NextResponse.json(
      { error: "Konfirmasi password tidak sama." },
      { status: 400 }
    );
  }
  if (!(await verifySetupCode(code))) {
    return NextResponse.json(
      {
        error:
          "Kode setup tidak valid, sudah dipakai, atau kedaluwarsa. Minta kode baru ke Syifa.",
      },
      { status: 401 }
    );
  }
  const stored = await storePasswordHash(await hashPassword(password));
  if (!stored) {
    return NextResponse.json(
      { error: "Gagal menyimpan password ke Supabase. Coba lagi." },
      { status: 502 }
    );
  }
  await markSetupUsed();
  const token = await sessionToken();
  const res = NextResponse.json({ ok: true });
  if (token) res.cookies.set(ADMIN_COOKIE, token, sessionCookieOptions());
  return res;
}
