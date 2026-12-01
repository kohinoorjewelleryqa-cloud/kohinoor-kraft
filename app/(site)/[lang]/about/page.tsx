import type { Metadata } from "next";
import TextPage from "@/components/TextPage";
import { ABOUT } from "@/lib/content";
import { PHOTOS } from "@/lib/photos";
import type { Lang } from "@/lib/i18n";
import { t } from "@/lib/i18n";
import { SEO, pageMeta } from "@/lib/seo";

export async function generateMetadata({ params }: { params: Promise<{ lang: Lang }> }): Promise<Metadata> {
  const { lang } = await params;
  return pageMeta(lang, "/about", SEO["about"][lang]);
}
export default async function About({ params }: { params: Promise<{ lang: Lang }> }) {
  const { lang } = await params;
  const d = t(lang);
  return <TextPage lang={lang} hero={PHOTOS.souq} photo={PHOTOS.bench} title={ABOUT[lang].title} intro={ABOUT[lang].paras} sections={d.trust.map(([h, p]) => ({ h, p }))} />;
}
