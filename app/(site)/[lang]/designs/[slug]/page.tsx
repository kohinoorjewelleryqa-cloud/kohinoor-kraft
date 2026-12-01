import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { optionFor } from "@/lib/stones";
import Customiser from "@/components/Customiser";
import { getCatalog, getDesign } from "@/lib/catalog";
import { mainOf } from "@/lib/cats";
import { KARATS, qar } from "@/lib/gold";
import { fromPrice } from "@/lib/budget";
import type { Lang } from "@/lib/i18n";
import { href, pick, t } from "@/lib/i18n";
import { pageMeta, breadcrumbLd, ld, SITE } from "@/lib/seo";

export async function generateStaticParams() {
  const { designs } = await getCatalog();
  return designs.flatMap((d) => [{ lang: "en", slug: d.slug }, { lang: "ar", slug: d.slug }]);
}
export const dynamicParams = true;

export async function generateMetadata({ params }: { params: Promise<{ lang: Lang; slug: string }> }): Promise<Metadata> {
  const { lang, slug } = await params;
  const d = await getDesign(slug);
  if (!d) return {};
  const name = pick(d, "name", lang);
  const own = pick(d, "description", lang);
  const description = lang === "ar"
    ? `${own ? `${own} ` : ""}تُصنع حسب الطلب من الذهب ${d.karats.map((k) => `عيار ${Number(k).toLocaleString("ar-QA")}`).join(" أو ")} في الدوحة، بسعر حسب سعر الذهب اليوم.`
    : `${own ? `${own} ` : ""}Custom made in ${d.karats.map((k) => `${k}K`).join(", ")} gold in Doha, priced on today's gold rate.`;
  return pageMeta(lang, `/designs/${slug}`, { title: lang === "ar" ? `${name} ذهب حسب الطلب` : `${name} in Gold, Custom Made`, description }, { images: d.images.slice(0, 1) });
}

export default async function DesignPage({ params, searchParams }: { params: Promise<{ lang: Lang; slug: string }>; searchParams: Promise<{ name?: string; font?: string; color?: string; stone?: string }> }) {
  const { lang, slug } = await params;
  const sp = await searchParams;
  const design = await getDesign(slug);
  if (!design) notFound();
  const d = t(lang);
  const { categories, settings, stones } = await getCatalog();
  const cat = categories.find((c) => c.slug === design.category);
  const main = cat ? mainOf(categories, cat.slug) : undefined;
  const weeks: [number, number] = [Math.max(1, Math.round(settings.production_min_days / 7)), Math.max(1, Math.round(settings.production_max_days / 7))];
  const n = (v: number) => v.toLocaleString(lang === "ar" ? "ar-QA" : "en-US");
  const karatList = design.karats.map((k) => KARATS.find((x) => x.id === k)?.[lang] ?? k).join(lang === "ar" ? "، " : ", ");
  const url = `${SITE}/${lang}/designs/${design.slug}`;
  const productLd = {
    "@context": "https://schema.org", "@type": "Product",
    name: pick(design, "name", lang),
    description: pick(design, "description", lang) || undefined,
    image: design.images.length ? design.images : undefined,
    sku: design.slug,
    brand: { "@type": "Brand", name: "Kohinoor Kraft Jewellery" },
    material: `${design.karats.map((k) => `${k}K`).join(" / ")} gold`,
    category: [main && main.slug !== cat?.slug ? pick(main, "name", lang) : null, cat ? pick(cat, "name", lang) : null].filter(Boolean).join(" > ") || undefined,
    // Made to order: the "from" price is the lightest weight in the lowest karat on today's gold rate.
    offers: {
      "@type": "Offer", url, priceCurrency: "QAR", price: Math.round(fromPrice(design, settings.rates)),
      priceValidUntil: new Date(Date.now() + 2 * 864e5).toISOString().slice(0, 10),
      availability: "https://schema.org/PreOrder", itemCondition: "https://schema.org/NewCondition",
      seller: { "@id": `${SITE}/#store` },
      // Custom pieces can't be returned (Terms, section 6).
      hasMerchantReturnPolicy: { "@type": "MerchantReturnPolicy", applicableCountry: "QA", returnPolicyCategory: "https://schema.org/MerchantReturnNotPermitted" },
    },
  };
  const crumbs = breadcrumbLd([
    [d.nav.designs, `/${lang}/designs`],
    ...(main && main.slug !== cat?.slug ? [[pick(main, "name", lang), `/${lang}/designs?cat=${main.slug}`] as [string, string]] : []),
    ...(cat ? [[pick(cat, "name", lang), `/${lang}/designs?cat=${cat.slug}`] as [string, string]] : []),
    [pick(design, "name", lang), `/${lang}/designs/${design.slug}`],
  ]);
  return (
    <main className="wrap page">
      <script type="application/ld+json" dangerouslySetInnerHTML={ld([productLd, crumbs])} />
      <nav className="crumbs" aria-label="Breadcrumb">
        <Link href={href(lang, "/designs")}>{d.nav.designs}</Link><span aria-hidden="true">/</span>
        {main && main.slug !== cat?.slug && <><Link href={`${href(lang, "/designs")}?cat=${main.slug}`}>{pick(main, "name", lang)}</Link><span aria-hidden="true">/</span></>}
        {cat && <><Link href={`${href(lang, "/designs")}?cat=${cat.slug}`}>{pick(cat, "name", lang)}</Link><span aria-hidden="true">/</span></>}
        <span>{pick(design, "name", lang)}</span>
      </nav>
      <header className="dhead">
        <h1>{pick(design, "name", lang)}</h1>
        {pick(design, "description", lang) && <p>{pick(design, "description", lang)}</p>}
        <ul className="facts">
          <li>{d.design.karatsAvailable} {karatList}</li>
          <li>{d.design.weight}: <bdi className="num">{n(design.weight_min)}–{n(design.weight_max)} {d.design.grams}</bdi></li>
        </ul>
      </header>
      <Customiser lang={lang} d={d} design={design} categories={categories} rates={settings.rates} weeks={weeks} initial={{ name: sp.name?.slice(0, 20), font: sp.font, color: sp.color, stone: optionFor(design, sp.stone, stones)?.id }} stones={stones} />
    </main>
  );
}
