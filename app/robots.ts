import type { MetadataRoute } from "next";
import { SITE } from "@/lib/seo";
export default function robots(): MetadataRoute.Robots {
  return { rules: [{ userAgent: "*", allow: "/", disallow: ["/admin", "/api", "/en/track", "/ar/track"] }], sitemap: `${SITE}/sitemap.xml`, host: SITE };
}
