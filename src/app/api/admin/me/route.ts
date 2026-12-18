import { NextResponse } from "next/server";
import { adminNotConfigured, adminPassword, isAdmin } from "@/lib/adminAuth";

export const runtime = "nodejs";

export async function GET(req: Request) {
  if (!adminPassword()) return adminNotConfigured();
  return NextResponse.json({ ok: isAdmin(req) });
}
