import { NextResponse } from "next/server";
import {
  ADMIN_COOKIE,
  adminNotConfigured,
  adminPassword,
  checkPassword,
  sessionToken,
} from "@/lib/adminAuth";

export const runtime = "nodejs";

export async function POST(req: Request) {
  const pw = adminPassword();
  if (!pw) return adminNotConfigured();
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Format data tidak valid." }, { status: 400 });
  }
  const candidate = typeof body.password === "string" ? body.password : "";
  if (!checkPassword(candidate)) {
    return NextResponse.json({ error: "Password salah." }, { status: 401 });
  }
  const res = NextResponse.json({ ok: true });
  res.cookies.set(ADMIN_COOKIE, sessionToken(pw), {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
    secure: process.env.NODE_ENV === "production",
  });
  return res;
}
