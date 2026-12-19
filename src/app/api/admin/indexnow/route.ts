import { NextResponse } from "next/server";
import { guardAdmin } from "@/lib/adminAuth";
import { INDEXNOW_HOST, INDEXNOW_KEY, INDEXNOW_URLS } from "@/lib/indexnow";

export const runtime = "nodejs";

// Ping IndexNow (Bing dkk, bukan Google) dengan URL publik situs.
// Hanya admin login yang bisa memicu, dari tab SEO dashboard.
export async function POST(req: Request) {
  const guard = await guardAdmin(req);
  if (guard) return guard;
  try {
    const res = await fetch("https://api.indexnow.org/indexnow", {
      method: "POST",
      headers: { "Content-Type": "application/json; charset=utf-8" },
      body: JSON.stringify({
        host: INDEXNOW_HOST,
        key: INDEXNOW_KEY,
        keyLocation: `https://${INDEXNOW_HOST}/${INDEXNOW_KEY}.txt`,
        urlList: INDEXNOW_URLS,
      }),
      cache: "no-store",
    });
    // IndexNow: 200 diterima, 202 diterima & kunci sedang diverifikasi.
    const ok = res.status === 200 || res.status === 202;
    return NextResponse.json({
      ok,
      status: res.status,
      urls: INDEXNOW_URLS.length,
      message: ok
        ? `${INDEXNOW_URLS.length} URL terkirim ke IndexNow (Bing dkk). Google tidak memakai IndexNow; untuk Google pakai Search Console.`
        : `IndexNow menolak (HTTP ${res.status}). Periksa file kunci ${INDEXNOW_KEY}.txt bisa dibuka publik.`,
    });
  } catch {
    return NextResponse.json({
      ok: false,
      message: "Gagal menghubungi api.indexnow.org. Coba lagi nanti.",
    });
  }
}
