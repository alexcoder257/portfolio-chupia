import type { Metadata, Viewport } from "next";
import { Be_Vietnam_Pro } from "next/font/google";
import localFont from "next/font/local";
import { notFound } from "next/navigation";
import Script from "next/script";
import { hasLocale, locales } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import "../globals.css";

const satoshi = localFont({
  src: "../fonts/Satoshi-Variable.woff2",
  variable: "--font-satoshi",
  weight: "300 900",
  display: "swap",
});

// Satoshi has no full Vietnamese diacritics, so the /vi page uses this instead.
const beVietnam = Be_Vietnam_Pro({
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "700", "900"],
  variable: "--font-vietnam",
  display: "swap",
});

/**
 * Runs before first paint: marks JS as available (so GSAP can hide what it
 * reveals) and applies the saved or system theme, so there is no flash.
 */
const bootScript = `(function(){var d=document.documentElement;d.classList.add('js');try{var t=localStorage.getItem('theme');if(t==='dark'||(t!=='light'&&matchMedia('(prefers-color-scheme: dark)').matches))d.classList.add('dark')}catch(e){}})()`;

/**
 * Public origin of the site: NEXT_PUBLIC_SITE_URL if set (custom domain),
 * else the production domain Vercel provides at build time.
 */
function siteUrl() {
  if (process.env.NEXT_PUBLIC_SITE_URL) {
    return new URL(process.env.NEXT_PUBLIC_SITE_URL);
  }
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) {
    return new URL(`https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`);
  }
  return new URL("http://localhost:3000");
}

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({
  params,
}: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const t = getDictionary(lang).meta;
  return {
    // Link previews need absolute URLs for the OG image.
    metadataBase: siteUrl(),
    title: t.title,
    description: t.description,
    applicationName: "Chupia",
    authors: [{ name: "Chupia", url: "https://vgen.co/Chupia6868" }],
    alternates: {
      canonical: `/${lang}`,
      languages: Object.fromEntries(locales.map((l) => [l, `/${l}`])),
    },
    // Link previews (Facebook, Messenger, Zalo, Discord, X…): the VGen banner
    // with name and status, one image per language (public/og).
    openGraph: {
      type: "website",
      siteName: "Chupia",
      url: `/${lang}`,
      title: t.ogTitle,
      description: t.ogDescription,
      locale: lang === "vi" ? "vi_VN" : "en_US",
      alternateLocale: lang === "vi" ? ["en_US"] : ["vi_VN"],
      images: [
        {
          url: `/og/og-${lang}.jpg`,
          width: 1200,
          height: 630,
          alt: t.ogAlt,
          type: "image/jpeg",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: t.ogTitle,
      description: t.ogDescription,
      images: [`/og/og-${lang}.jpg`],
    },
  };
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f8f7f8" },
    { media: "(prefers-color-scheme: dark)", color: "#0d0d0f" },
  ],
};

export default async function RootLayout({
  children,
  params,
}: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();

  return (
    // No className on <html>: the theme, Lenis and the boot script add their
    // own classes there, and React would wipe them when the language changes.
    <html lang={lang} suppressHydrationWarning>
      <body className={`${satoshi.variable} ${beVietnam.variable}`}>
        <Script id="boot" strategy="beforeInteractive">
          {bootScript}
        </Script>
        {children}
      </body>
    </html>
  );
}
