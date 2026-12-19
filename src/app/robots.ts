import type { MetadataRoute } from "next";
import { getContent } from "@/lib/content";

export const dynamic = "force-dynamic";

// Crawler pencarian/jawaban AI diizinkan eksplisit supaya coding.in bisa
// dikutip AI Overviews, ChatGPT Search, Perplexity, dan Claude Search.
// Crawler pelatihan model diblokir. Toggle robotsIndex di dashboard tetap
// berkuasa: mati = semua diblokir.
const AI_SEARCH_BOTS = ["OAI-SearchBot", "PerplexityBot", "Claude-SearchBot", "Google-Extended"];
const AI_TRAINING_BOTS = ["GPTBot", "CCBot", "ClaudeBot", "anthropic-ai"];

export default async function robots(): Promise<MetadataRoute.Robots> {
  const { seo } = await getContent();
  if (!seo.robotsIndex) {
    return {
      rules: { userAgent: "*", disallow: ["/", "/admin", "/api"] },
      sitemap: "https://codingin-ten.vercel.app/sitemap.xml",
    };
  }
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: ["/admin", "/api"] },
      ...AI_SEARCH_BOTS.map((userAgent) => ({ userAgent, allow: "/", disallow: ["/admin", "/api"] })),
      ...AI_TRAINING_BOTS.map((userAgent) => ({ userAgent, disallow: "/" })),
    ],
    sitemap: "https://codingin-ten.vercel.app/sitemap.xml",
  };
}
