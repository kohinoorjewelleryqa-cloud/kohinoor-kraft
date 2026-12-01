import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import "../../globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import NavProgress from "@/components/NavProgress";
import Motion from "@/components/Motion";
import { Suspense } from "react";
import { getCatalog } from "@/lib/catalog";
import { LANGS, dirOf, isLang, t } from "@/lib/i18n";
import { FONTS_URL } from "@/lib/fonts";
import { SEO, SITE, ld, storeLd, websiteLd } from "@/lib/seo";


export const revalidate = 600;

export function generateStaticParams() { return LANGS.map((lang) => ({ lang })); }

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  const d = t(lang);
  return {
    metadataBase: new URL(SITE),
    title: { default: SEO.home[lang].title, template: `%s | ${d.brand}` },
    description: SEO.home[lang].description,
    applicationName: d.brand,
    keywords: lang === "ar"
      ? ["مجوهرات ذهب حسب الطلب الدوحة", "قلادة اسم ذهب قطر", "خواتم ذهب قطر", "أطقم عرائس ذهب الدوحة", "سعر الذهب اليوم قطر", "بيع الذهب المستعمل الدوحة", "سوق الذهب الدوحة", "كوهينور كرافت"]
      : ["custom gold jewellery Doha", "gold name necklace Qatar", "custom gold rings Qatar", "bridal gold sets Doha", "gold rate today Qatar", "sell old gold Doha", "Gold Souq Doha jeweller", "Kohinoor Kraft"],
    category: "shopping",
    openGraph: { siteName: d.brand, type: "website", locale: lang === "ar" ? "ar_QA" : "en_QA" },
    twitter: { card: "summary_large_image" },
    robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
    // Optional: the code from Google Search Console's "HTML tag" method, set in Vercel as GOOGLE_SITE_VERIFICATION.
    verification: process.env.GOOGLE_SITE_VERIFICATION ? { google: process.env.GOOGLE_SITE_VERIFICATION } : undefined,
    formatDetection: { telephone: false },
  };
}
// No pinch or double-tap zoom on phones (the layout is built to fit every screen).
export const viewport: Viewport = { width: "device-width", initialScale: 1, maximumScale: 1, userScalable: false, viewportFit: "cover", themeColor: "#123B2F" };

export default async function SiteLayout({ children, params }: { children: React.ReactNode; params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const { settings, demo, categories } = await getCatalog();
  return (
    <html lang={lang} dir={dirOf(lang)}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link rel="stylesheet" href={FONTS_URL} />
      </head>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={ld([storeLd(settings, lang), websiteLd(lang)])} />
        <NavProgress />
        <Suspense fallback={null}><Motion /></Suspense>
        {demo && <div className="demo-bar">Demo mode: sample designs. Connect Supabase to use real data.</div>}
        <Header lang={lang} settings={settings} categories={categories} />
        <div className="page-in">{children}</div>
        <Footer lang={lang} settings={settings} />
        <a className="wa-float" href={`https://wa.me/${settings.whatsapp}`} target="_blank" rel="noopener" aria-label={t(lang).whatsapp}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.4 14.1c-.2.6-1.3 1.2-1.8 1.3-.5.1-1 .1-3.3-.8a11.6 11.6 0 0 1-4.6-4.1c-.4-.5-1-1.6-1-2.8 0-1.3.7-2 .9-2.2.3-.3.6-.4.8-.4h.6c.2 0 .4 0 .6.5l.8 2c.1.2.1.4 0 .5l-.3.5-.4.5c-.1.1-.3.3-.1.6.2.3.7 1.2 1.6 1.9 1.1.9 2 1.2 2.3 1.4.3.1.5.1.6-.1l.9-1c.2-.3.4-.2.6-.1l2 .9c.3.1.4.2.5.3.1.2.1.7-.1 1.2z"/></svg>
        </a>
      </body>
    </html>
  );
}
