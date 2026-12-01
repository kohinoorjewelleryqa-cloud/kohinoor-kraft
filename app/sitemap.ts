import type { MetadataRoute } from "next";
import { getCatalog } from "@/lib/catalog";
import { SITE } from "@/lib/seo";

export const revalidate = 3600;

// Every page in English and Arabic, each linked to its other-language version.
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const { designs, categories } = await getCatalog();
  const now = new Date();
  const entry = (path: string, priority: number, changeFrequency: "daily" | "weekly" | "monthly", images?: string[]) =>
    (["en", "ar"] as const).map((lang) => ({
      url: `${SITE}/${lang}${path}`,
      lastModified: now,
      changeFrequency,
      priority,
      alternates: { languages: { en: `${SITE}/en${path}`, ar: `${SITE}/ar${path}` } },
      // Image addresses go into the XML as they are, so "&" must be escaped.
      ...(images?.length ? { images: images.map((u) => u.replace(/&/g, "&amp;")) } : {}),
    }));
  const catPath = (slug: string) => `/designs?cat=${encodeURIComponent(slug)}`;
  return [
    ...entry("", 1, "daily"),
    ...entry("/designs", 0.9, "daily"),
    ...categories.flatMap((c) => entry(catPath(c.slug), 0.8, "daily")),
    ...designs.flatMap((d) => entry(`/designs/${d.slug}`, 0.8, "daily", d.images.slice(0, 5))),
    ...entry("/create", 0.8, "monthly"),
    ...entry("/gold-rate", 0.8, "daily"),
    ...entry("/used-gold", 0.7, "daily"),
    ...entry("/portfolio", 0.6, "weekly"),
    ...entry("/about", 0.5, "monthly"),
    ...entry("/contact", 0.6, "monthly"),
    ...entry("/faq", 0.5, "monthly"),
    ...entry("/terms", 0.2, "monthly"),
    ...entry("/privacy", 0.2, "monthly"),
  ];
}
