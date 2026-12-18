import { NextResponse } from "next/server";
import { guardAdmin } from "@/lib/adminAuth";

export const runtime = "nodejs";

// Impor kandidat portofolio dari GitHub dan/atau Vercel (server-only).
// Token hanya dibaca dari env server dan tidak pernah dikirim ke browser.
// Hasilnya kandidat untuk dipilih pemilik di dashboard, bukan auto-publish.
type Candidate = {
  name: string;
  title: string;
  desc: string;
  tech: string[];
  repo: string;
  live: string;
  badge: string;
  imageUrl: string;
  visible: boolean;
  source: string;
};

export async function POST(req: Request) {
  const guard = await guardAdmin(req);
  if (guard) return guard;

  const githubToken = process.env.GITHUB_TOKEN;
  const vercelToken = process.env.VERCEL_TOKEN;
  if (!githubToken && !vercelToken) {
    return NextResponse.json({
      ok: false,
      candidates: [],
      message:
        "Token GitHub/Vercel belum dipasang di Vercel (env GITHUB_TOKEN dan/atau VERCEL_TOKEN). Pasang dulu di Vercel proyek codingin, lalu redeploy. Menambah portofolio manual tetap bisa lewat tombol Tambah portofolio.",
    });
  }

  const byName = new Map<string, Candidate>();
  const errors: string[] = [];

  if (githubToken) {
    try {
      const res = await fetch(
        "https://api.github.com/user/repos?per_page=100&sort=updated&affiliation=owner",
        {
          headers: {
            Authorization: `Bearer ${githubToken}`,
            Accept: "application/vnd.github+json",
            "User-Agent": "codingin-admin",
          },
          cache: "no-store",
        }
      );
      if (!res.ok) throw new Error(`GitHub ${res.status}`);
      const repos = (await res.json()) as Array<Record<string, unknown>>;
      for (const r of repos) {
        if (r.fork === true || r.private === true) continue;
        const name = String(r.name || "");
        if (!name) continue;
        byName.set(name.toLowerCase(), {
          name,
          title: name.replace(/[_-]/g, " "),
          desc: typeof r.description === "string" ? r.description : "",
          tech: typeof r.language === "string" && r.language ? [r.language] : [],
          repo: typeof r.html_url === "string" ? r.html_url : "",
          live: typeof r.homepage === "string" ? r.homepage : "",
          badge: "",
          imageUrl: "",
          visible: false,
          source: "GitHub",
        });
      }
    } catch {
      errors.push("Gagal membaca repo GitHub. Periksa GITHUB_TOKEN.");
    }
  }

  if (vercelToken) {
    try {
      const team = process.env.VERCEL_TEAM_ID;
      const url = `https://api.vercel.com/v9/projects?limit=100${team ? `&teamId=${encodeURIComponent(team)}` : ""}`;
      const res = await fetch(url, {
        headers: { Authorization: `Bearer ${vercelToken}` },
        cache: "no-store",
      });
      if (!res.ok) throw new Error(`Vercel ${res.status}`);
      const data = (await res.json()) as {
        projects?: Array<Record<string, unknown>>;
      };
      for (const proj of data.projects || []) {
        const link = (proj.link || {}) as Record<string, unknown>;
        const repoName = typeof link.repo === "string" ? link.repo : "";
        const targets = (proj.targets || {}) as Record<string, unknown>;
        const production = (targets.production || {}) as Record<string, unknown>;
        const alias = Array.isArray(production.alias)
          ? production.alias.find((a) => typeof a === "string")
          : undefined;
        const live = alias ? `https://${alias}` : "";
        const key = (repoName || String(proj.name || "")).toLowerCase();
        if (!key) continue;
        const existing = byName.get(key);
        if (existing) {
          if (live) existing.live = live;
          if (!existing.badge) existing.badge = "Live";
          existing.source = "GitHub + Vercel";
        } else {
          byName.set(key, {
            name: repoName || String(proj.name || ""),
            title: String(proj.name || repoName).replace(/[_-]/g, " "),
            desc: "",
            tech:
              typeof proj.framework === "string" && proj.framework
                ? [proj.framework]
                : [],
            repo: repoName ? `https://github.com/Thecaracter/${repoName}` : "",
            live,
            badge: live ? "Live" : "",
            imageUrl: "",
            visible: false,
            source: "Vercel",
          });
        }
      }
    } catch {
      errors.push("Gagal membaca proyek Vercel. Periksa VERCEL_TOKEN.");
    }
  }

  const candidates = [...byName.values()].sort((a, b) =>
    a.name.localeCompare(b.name)
  );
  return NextResponse.json({
    ok: candidates.length > 0,
    candidates,
    message: errors.length
      ? errors.join(" ")
      : `${candidates.length} kandidat ditemukan. Pilih yang mau ditambahkan, lalu simpan.`,
  });
}
