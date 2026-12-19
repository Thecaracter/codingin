import { NextResponse } from "next/server";
import {
  adminNotConfigured,
  isAdmin,
  setupRequired,
  supabaseConfigured,
} from "@/lib/adminAuth";

export const runtime = "nodejs";

export async function GET(req: Request) {
  if (!supabaseConfigured()) return adminNotConfigured();
  if (await setupRequired()) {
    return NextResponse.json({ ok: false, setupRequired: true });
  }
  return NextResponse.json({ ok: await isAdmin(req), setupRequired: false });
}
