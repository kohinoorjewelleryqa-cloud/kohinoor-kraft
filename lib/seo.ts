/**
 * Search engine setup: page titles and descriptions in English and Arabic, language links,
 * and the structured data Google reads (shop details, designs, breadcrumbs).
 */
import type { Metadata } from "next";
import type { Lang } from "./i18n";
import type { Settings } from "./types";

/** The live address. Production always uses it, so a missing or outdated NEXT_PUBLIC_SITE_URL can't send Google to the wrong place. */
export const PROD_URL = "https://www.kohinoorkraftjewellery.shop";
const envUrl = (process.env.NEXT_PUBLIC_SITE_URL || "").replace(/\/+$/, "");
export const SITE = process.env.VERCEL_ENV === "production" ? PROD_URL : envUrl || "http://localhost:3000";

type Txt = { title: string; description: string };
/** Search titles and descriptions for each page. `title` is followed by " | Kohinoor Kraft Jewellery" on the page. */
export const SEO: Record<string, Record<Lang, Txt>> = {
  home: {
    en: { title: "Kohinoor Kraft Jewellery | Custom Gold Jewellery in Doha, Qatar", description: "Custom gold jewellery made to your design in Doha: name necklaces, rings, bangles and bridal sets in 22K, 21K and 18K gold. Live price on today's gold rate. Gold Souq, Doha." },
    ar: { title: "كوهينور كرافت للمجوهرات | مجوهرات ذهبية حسب الطلب في الدوحة، قطر", description: "مجوهرات ذهبية تُصنع حسب تصميمك في الدوحة: قلائد بالأسماء، خواتم، أساور وأطقم عرائس من الذهب عيار ٢٢ و٢١ و١٨، بسعر محسوب على سعر الذهب اليوم. سوق الذهب، الدوحة." },
  },
  designs: {
    en: { title: "Gold Jewellery Designs: Custom Made in Doha", description: "Browse custom gold jewellery designs for women, men and kids: name necklaces, rings, bracelets, bangles and bridal sets, priced on today's gold rate in Qatar." },
    ar: { title: "تصاميم مجوهرات ذهبية تُصنع حسب الطلب في الدوحة", description: "تصفّح تصاميم المجوهرات الذهبية للنساء والرجال والأطفال: قلائد بالأسماء، خواتم، أساور، بناجر وأطقم عرائس، بأسعار حسب سعر الذهب اليوم في قطر." },
  },
  create: {
    en: { title: "Design Your Own Gold Jewellery", description: "Send us your idea or a photo and our goldsmiths in Doha will make it in 22K, 21K or 18K gold. Free quote and design approval before we start." },
    ar: { title: "صمّم مجوهراتك الذهبية بنفسك", description: "أرسل لنا فكرتك أو صورة، وسيصوغها صاغتنا في الدوحة من الذهب عيار ٢٢ أو ٢١ أو ١٨. عرض سعر مجاني وموافقة على التصميم قبل البدء." },
  },
  portfolio: {
    en: { title: "Our Work: Custom Gold Pieces Made in Doha", description: "Name necklaces, rings, bangles and bridal sets we have made for customers in Qatar. See the craftsmanship of Kohinoor Kraft Jewellery." },
    ar: { title: "أعمالنا: قطع ذهبية صُنعت حسب الطلب في الدوحة", description: "قلائد بالأسماء وخواتم وبناجر وأطقم عرائس صنعناها لعملائنا في قطر. شاهد حِرفية كوهينور كرافت للمجوهرات." },
  },
  "gold-rate": {
    en: { title: "Today's Gold Rate in Qatar (22K, 21K, 18K)", description: "Today's gold rate in Qatar per gram for 22K, 21K and 18K gold, updated daily by Kohinoor Kraft Jewellery, Gold Souq, Doha, with a jewellery price calculator." },
    ar: { title: "سعر الذهب اليوم في قطر (عيار ٢٢ و٢١ و١٨)", description: "سعر غرام الذهب اليوم في قطر لعيار ٢٢ و٢١ و١٨، يُحدَّث يوميًا من كوهينور كرافت للمجوهرات، سوق الذهب، الدوحة، مع حاسبة لسعر القطعة." },
  },
  "used-gold": {
    en: { title: "Sell or Exchange Old Gold in Doha", description: "Exchange or sell your old gold in Doha at a fair rate. Check today's buying rate for 22K, 21K and 18K gold and put its value towards a new custom piece." },
    ar: { title: "بيع أو استبدال الذهب المستعمل في الدوحة", description: "استبدل أو بِع ذهبك المستعمل في الدوحة بسعر عادل. اطّلع على سعر الشراء اليوم لعيار ٢٢ و٢١ و١٨ واستخدم قيمته في قطعة جديدة حسب الطلب." },
  },
  about: {
    en: { title: "About Us: Goldsmiths in the Gold Souq, Doha", description: "Kohinoor Kraft Jewellery makes custom gold jewellery by hand in the Old Gold Souq, Doha: hallmarked gold, clear pricing and design approval before we make it." },
    ar: { title: "من نحن: صاغة ذهب في سوق الذهب، الدوحة", description: "كوهينور كرافت للمجوهرات تصوغ المجوهرات الذهبية يدويًا حسب الطلب في سوق الذهب القديم بالدوحة: ذهب مدموغ، أسعار واضحة، وموافقة على التصميم قبل الصياغة." },
  },
  contact: {
    en: { title: "Contact Us: Visit Our Shop in Gold Souq, Doha", description: "Visit Kohinoor Kraft Jewellery in the Old Gold Souq, Doha, or call and WhatsApp us about custom gold jewellery, quotes and orders." },
    ar: { title: "اتصل بنا: زورونا في سوق الذهب، الدوحة", description: "زوروا كوهينور كرافت للمجوهرات في سوق الذهب القديم بالدوحة، أو اتصلوا أو راسلونا على واتساب بخصوص المجوهرات الذهبية حسب الطلب والأسعار والطلبات." },
  },
  faq: {
    en: { title: "Questions About Custom Gold Jewellery", description: "How custom gold jewellery orders work at Kohinoor Kraft: pricing on the gold rate, karats, making time, design approval, sizes and delivery in Qatar." },
    ar: { title: "أسئلة عن المجوهرات الذهبية حسب الطلب", description: "كيف تتم طلبات المجوهرات الذهبية حسب الطلب في كوهينور كرافت: التسعير حسب سعر الذهب، العيارات، مدة الصياغة، الموافقة على التصميم، المقاسات والتوصيل في قطر." },
  },
  terms: {
    en: { title: "Terms & Conditions", description: "Terms for custom gold jewellery orders at Kohinoor Kraft Jewellery, Doha." },
    ar: { title: "الشروط والأحكام", description: "شروط طلبات المجوهرات الذهبية حسب الطلب في كوهينور كرافت للمجوهرات، الدوحة." },
  },
  privacy: {
    en: { title: "Privacy Policy", description: "How Kohinoor Kraft Jewellery handles your details." },
    ar: { title: "سياسة الخصوصية", description: "كيف تتعامل كوهينور كرافت للمجوهرات مع بياناتك." },
  },
};

/**
 * Title, description, canonical address and English/Arabic links for a page.
 * `path` is the address without the language, e.g. "/designs" ("" for the home page).
 */
export function pageMeta(lang: Lang, path: string, t: Txt, opts: { absoluteTitle?: boolean; images?: string[]; query?: string; noindex?: boolean } = {}): Metadata {
  const q = opts.query ? `?${opts.query}` : "";
  const url = `/${lang}${path}${q}`;
  return {
    title: opts.absoluteTitle ? { absolute: t.title } : t.title,
    description: t.description,
    alternates: { canonical: url, languages: { en: `/en${path}${q}`, ar: `/ar${path}${q}`, "x-default": `/en${path}${q}` } },
    openGraph: {
      url, title: opts.absoluteTitle ? t.title : `${t.title} | ${lang === "ar" ? "كوهينور كرافت للمجوهرات" : "Kohinoor Kraft Jewellery"}`, description: t.description,
      locale: lang === "ar" ? "ar_QA" : "en_QA", alternateLocale: lang === "ar" ? "en_QA" : "ar_QA",
      siteName: lang === "ar" ? "كوهينور كرافت للمجوهرات" : "Kohinoor Kraft Jewellery", type: "website",
      // A page that sets its own preview loses the site's share image, so it is repeated here.
      images: opts.images?.length ? opts.images.map((u) => ({ url: u })) : [{ url: "/opengraph-image.jpg", width: 1200, height: 630, alt: "Kohinoor Kraft Jewellery: custom gold jewellery handcrafted in Doha, Qatar" }],
    },
    ...(opts.noindex ? { robots: { index: false, follow: true } } : {}),
  };
}

/** The shop as a local jewellery store (Google Search and Maps). */
export function storeLd(s: Settings, lang: Lang) {
  return {
    "@context": "https://schema.org",
    "@type": "JewelryStore",
    "@id": `${SITE}/#store`,
    name: "Kohinoor Kraft Jewellery",
    alternateName: "كوهينور كرافت للمجوهرات",
    description: SEO.home[lang].description,
    url: `${SITE}/${lang}`,
    logo: `${SITE}/icon.png`,
    image: `${SITE}/opengraph-image.jpg`,
    telephone: s.phone || undefined,
    email: s.email || undefined,
    priceRange: "QAR",
    currenciesAccepted: "QAR",
    address: { "@type": "PostalAddress", streetAddress: (lang === "ar" ? s.address_ar : s.address_en) || s.address_en, addressLocality: lang === "ar" ? "الدوحة" : "Doha", addressCountry: "QA" },
    areaServed: { "@type": "Country", name: "Qatar" },
    knowsLanguage: ["en", "ar"],
    contactPoint: s.whatsapp ? { "@type": "ContactPoint", telephone: `+${s.whatsapp}`, contactType: "customer service", availableLanguage: ["English", "Arabic"] } : undefined,
  };
}

export function websiteLd(lang: Lang) {
  return { "@context": "https://schema.org", "@type": "WebSite", "@id": `${SITE}/#website`, name: "Kohinoor Kraft Jewellery", alternateName: "كوهينور كرافت للمجوهرات", url: SITE, inLanguage: ["en", "ar"], publisher: { "@id": `${SITE}/#store` } };
}

/** Breadcrumb trail shown under the result in Google. Paths include the language, e.g. "/en/designs". */
export function breadcrumbLd(items: [string, string][]) {
  return { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: items.map(([name, path], i) => ({ "@type": "ListItem", position: i + 1, name, item: `${SITE}${path}` })) };
}

/** A <script type="application/ld+json"> body, safe to put in the page. */
export const ld = (data: unknown) => ({ __html: JSON.stringify(data).replace(/</g, "\\u003c") });
