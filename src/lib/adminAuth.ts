import { createHmac, timingSafeEqual } from "crypto";

// Auth dashboard admin: satu password dari env ADMIN_PASSWORD.
// Cookie sesi = HMAC-SHA256(password, 'codingin-admin'), jadi password
// aslinya tidak pernah disimpan di browser.

export const ADMIN_COOKIE = "admin_session";

export function adminPassword(): string | null {
  const pw = process.env.ADMIN_PASSWORD;
  return pw && pw.length >= 8 ? pw : null;
}

export function sessionToken(password: string): string {
  return createHmac("sha256", password).update("codingin-admin").digest("hex");
}

function safeEqual(a: string, b: string): boolean {
  const ba = Buffer.from(a);
  const bb = Buffer.from(b);
  if (ba.length !== bb.length) return false;
  return timingSafeEqual(ba, bb);
}

export function checkPassword(candidate: string): boolean {
  const pw = adminPassword();
  if (!pw || !candidate) return false;
  // Bandingkan hash-nya supaya panjang password tidak bocor dari timing.
  return safeEqual(sessionToken(candidate), sessionToken(pw));
}

export function isAdmin(req: Request): boolean {
  const pw = adminPassword();
  if (!pw) return false;
  const cookie = req.headers.get("cookie") || "";
  const match = cookie
    .split(";")
    .map((c) => c.trim())
    .find((c) => c.startsWith(`${ADMIN_COOKIE}=`));
  if (!match) return false;
  const value = decodeURIComponent(match.slice(ADMIN_COOKIE.length + 1));
  return safeEqual(value, sessionToken(pw));
}

export function adminNotConfigured(): Response {
  return Response.json(
    { error: "Dashboard belum dikonfigurasi. ADMIN_PASSWORD belum dipasang di server." },
    { status: 503 }
  );
}

export function adminUnauthorized(): Response {
  return Response.json(
    { error: "Sesi admin tidak valid. Silakan masuk lagi." },
    { status: 401 }
  );
}

// Pintu untuk semua API admin: kembalikan Response error, atau null kalau lolos.
export function guardAdmin(req: Request): Response | null {
  if (!adminPassword()) return adminNotConfigured();
  if (!isAdmin(req)) return adminUnauthorized();
  return null;
}
