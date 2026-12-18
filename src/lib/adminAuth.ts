import { createHmac, randomBytes, scrypt, timingSafeEqual } from "crypto";
import { promisify } from "util";

// Auth dashboard admin.
// Sumber kebenaran password: tabel public.admin_settings di Supabase,
// disimpan sebagai hash scrypt + salt (password asli tidak pernah disimpan).
// Env ADMIN_PASSWORD hanya bootstrap/fallback selama tabel masih kosong:
// login pertama yang berhasil lewat env otomatis menyimpan hash-nya ke
// Supabase, setelah itu env tidak dipakai lagi untuk verifikasi.
// Cookie sesi = HMAC dari hash tersimpan (atau password env saat bootstrap),
// jadi mengganti password otomatis membatalkan semua sesi lama.

export const ADMIN_COOKIE = "admin_session";

const scryptAsync = promisify(scrypt) as (
  password: string,
  salt: string,
  keylen: number,
  options: { N: number; r: number; p: number }
) => Promise<Buffer>;

const SCRYPT_OPTS = { N: 16384, r: 8, p: 1 };
const KEYLEN = 64;

export function adminPassword(): string | null {
  const pw = process.env.ADMIN_PASSWORD;
  return pw && pw.length >= 8 ? pw : null;
}

function supabaseEnv(): { url: string; key: string } | null {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) return null;
  return { url: url.replace(/\/$/, ""), key };
}

function supabaseHeaders(key: string): Record<string, string> {
  return {
    apikey: key,
    Authorization: `Bearer ${key}`,
    "Content-Type": "application/json",
  };
}

export type StoredHash = { passwordHash: string; salt: string };

export async function getStoredHash(): Promise<StoredHash | null> {
  const env = supabaseEnv();
  if (!env) return null;
  try {
    const res = await fetch(
      `${env.url}/rest/v1/admin_settings?id=eq.1&select=password_hash,salt`,
      { headers: supabaseHeaders(env.key), cache: "no-store" }
    );
    if (!res.ok) return null;
    const rows = (await res.json()) as Array<{
      password_hash?: string | null;
      salt?: string | null;
    }>;
    if (!Array.isArray(rows) || !rows.length) return null;
    const { password_hash, salt } = rows[0];
    if (!password_hash || !salt) return null;
    return { passwordHash: password_hash, salt };
  } catch {
    return null;
  }
}

export async function hashPassword(password: string): Promise<StoredHash> {
  const salt = randomBytes(16).toString("hex");
  const derived = await scryptAsync(password, salt, KEYLEN, SCRYPT_OPTS);
  return { passwordHash: derived.toString("hex"), salt };
}

export async function storePasswordHash(stored: StoredHash): Promise<boolean> {
  const env = supabaseEnv();
  if (!env) return false;
  try {
    const res = await fetch(`${env.url}/rest/v1/admin_settings`, {
      method: "POST",
      headers: {
        ...supabaseHeaders(env.key),
        Prefer: "resolution=merge-duplicates,return=minimal",
      },
      body: JSON.stringify({
        id: 1,
        password_hash: stored.passwordHash,
        salt: stored.salt,
        updated_at: new Date().toISOString(),
      }),
    });
    return res.ok;
  } catch {
    return false;
  }
}

function safeEqual(a: string, b: string): boolean {
  const ba = Buffer.from(a);
  const bb = Buffer.from(b);
  if (ba.length !== bb.length) return false;
  return timingSafeEqual(ba, bb);
}

async function verifyAgainstHash(
  candidate: string,
  stored: StoredHash
): Promise<boolean> {
  try {
    const derived = await scryptAsync(candidate, stored.salt, KEYLEN, SCRYPT_OPTS);
    const expected = Buffer.from(stored.passwordHash, "hex");
    if (derived.length !== expected.length) return false;
    return timingSafeEqual(derived, expected);
  } catch {
    return false;
  }
}

// Hasil verifikasi login:
// - "supabase": cocok dengan hash di admin_settings (sumber kebenaran)
// - "env": tabel masih kosong, cocok dengan ADMIN_PASSWORD (bootstrap;
//   pemanggil wajib menyimpan hash-nya ke Supabase setelah ini)
// - null: tidak cocok / belum dikonfigurasi
export async function verifyPassword(
  candidate: string
): Promise<"supabase" | "env" | null> {
  if (!candidate) return null;
  const stored = await getStoredHash();
  if (stored) {
    return (await verifyAgainstHash(candidate, stored)) ? "supabase" : null;
  }
  const pw = adminPassword();
  if (!pw) return null;
  return safeEqual(
    createHmac("sha256", candidate).update("codingin-admin").digest("hex"),
    createHmac("sha256", pw).update("codingin-admin").digest("hex")
  )
    ? "env"
    : null;
}

// Rahasia sesi: hash tersimpan bila ada, kalau belum password env.
// Berubah setiap password diganti -> sesi lama otomatis tidak valid.
async function sessionSecret(): Promise<string | null> {
  const stored = await getStoredHash();
  if (stored) return stored.passwordHash;
  return adminPassword();
}

export async function sessionToken(): Promise<string | null> {
  const secret = await sessionSecret();
  if (!secret) return null;
  return createHmac("sha256", secret).update("codingin-admin").digest("hex");
}

export async function adminConfigured(): Promise<boolean> {
  if (adminPassword()) return true;
  return (await getStoredHash()) !== null;
}

export async function isAdmin(req: Request): Promise<boolean> {
  const token = await sessionToken();
  if (!token) return false;
  const cookie = req.headers.get("cookie") || "";
  const match = cookie
    .split(";")
    .map((c) => c.trim())
    .find((c) => c.startsWith(`${ADMIN_COOKIE}=`));
  if (!match) return false;
  const value = decodeURIComponent(match.slice(ADMIN_COOKIE.length + 1));
  return safeEqual(value, token);
}

export function adminNotConfigured(): Response {
  return Response.json(
    {
      error:
        "Dashboard belum dikonfigurasi. Password admin belum ada di Supabase maupun env server.",
    },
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
export async function guardAdmin(req: Request): Promise<Response | null> {
  if (!(await adminConfigured())) return adminNotConfigured();
  if (!(await isAdmin(req))) return adminUnauthorized();
  return null;
}

export function sessionCookieOptions() {
  return {
    httpOnly: true,
    sameSite: "lax" as const,
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
    secure: process.env.NODE_ENV === "production",
  };
}
