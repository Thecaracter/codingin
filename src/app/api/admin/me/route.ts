import { NextResponse } from "next/server";
import { adminConfigured, adminNotConfigured, isAdmin } from "@/lib/adminAuth";

export const runtime = "nodejs";

export async function GET(req: Request) {
  if (!(await adminConfigured())) return adminNotConfigured();
  return NextResponse.json({ ok: await isAdmin(req) });
}
