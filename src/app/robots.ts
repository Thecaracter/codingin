import type { MetadataRoute } from "next";
import { getContent } from "@/lib/content";

export const dynamic = "force-dynamic";

export default async function robots(): Promise<MetadataRoute.Robots> {
  const { seo } = await getContent();
  return {
    rules: seo.robotsIndex
      ? { userAgent: "*", allow: "/", disallow: ["/admin", "/api"] }
      : { userAgent: "*", disallow: ["/", "/admin", "/api"] },
    sitemap: "https://codingin-ten.vercel.app/sitemap.xml",
  };
}
