// Language-neutral content, mirrored from https://vgen.co/Chupia6868
// (captured Dec 2026). Translatable text lives in src/i18n/dictionaries.

import type { Locale } from "@/i18n/config";

export const VGEN_URL = "https://vgen.co/Chupia6868";

export const profile = {
  name: "Chupia",
  handle: "@Chupia6868",
  slug: "Chupia6868",
  avatar: "/images/profile/avatar.webp",
  banner: "/images/profile/banner.webp",
  contact: {
    phone: "0977 027 208",
    phoneHref: "tel:+84977027208",
    email: "had62881@gmail.com",
  },
  socials: [
    { name: "Facebook", href: "https://www.facebook.com/angthuha.431938" },
    { name: "Instagram", href: "https://www.instagram.com/totenbito" },
  ],
} as const;

export type Currency = "USD" | "VND";

/** Default currency shown for each language. */
export const currencyFor: Record<Locale, Currency> = { en: "USD", vi: "VND" };

export type ServiceId = "full-body" | "half-body" | "headshot" | "chibi";

export type Service = {
  id: ServiceId;
  /** Starting price in each currency, as listed on VGen. */
  price: Record<Currency, number>;
  slots: number;
  images: { src: string; w: number; h: number }[];
};

const img = (name: string, w: number, h: number) => ({
  src: `/images/services/${name}.webp`,
  w,
  h,
});

export const services: Service[] = [
  {
    id: "full-body",
    price: { USD: 70, VND: 1823220 },
    slots: 3,
    images: [
      img("full-body-1", 404, 549),
      img("full-body-2", 412, 549),
      img("full-body-3", 881, 549),
      img("full-body-4", 389, 549),
      img("full-body-5", 389, 549),
    ],
  },
  {
    id: "half-body",
    price: { USD: 60, VND: 1562760 },
    slots: 3,
    images: [
      img("half-body-1", 366, 549),
      img("half-body-2", 388, 549),
      img("half-body-3", 477, 549),
      img("half-body-4", 775, 549),
    ],
  },
  {
    id: "headshot",
    price: { USD: 45, VND: 1172070 },
    slots: 3,
    images: [
      img("headshot-1", 775, 549),
      img("headshot-2", 775, 549),
      img("headshot-3", 778, 549),
      img("headshot-4", 775, 549),
    ],
  },
  {
    id: "chibi",
    // VGen lists ₫390,690; the USD figure uses the same rate as the other services.
    price: { USD: 15, VND: 390690 },
    slots: 20,
    images: [
      img("chibi-1", 549, 549),
      img("chibi-2", 549, 549),
      img("chibi-3", 549, 549),
      img("chibi-4", 549, 549),
      img("chibi-5", 549, 549),
      img("chibi-6", 549, 549),
    ],
  },
];

export type Artwork = {
  slug: string;
  title: string;
  images: { src: string; w: number; h: number }[];
};

const art = (slug: string, title: string, w: number, h: number): Artwork => ({
  slug,
  title,
  images: [{ src: `/images/portfolio/${slug}.webp`, w, h }],
});

// Same order as the VGen portfolio grid. Titles are artwork names and stay as-is.
export const artworks: Artwork[] = [
  art("cms-for-nari-bae", "cms for Nari Bae", 2500, 1486),
  art("water-spirit", "Water Spirit", 2500, 1428),
  art("under-the-branches", "Under the Branches", 2500, 1313),
  art("fireworks-festival", "fireworks festival", 2500, 1415),
  {
    slug: "chibi",
    title: "Chibi",
    images: [
      { src: "/images/portfolio/chibi-1.webp", w: 2500, h: 2500 },
      { src: "/images/portfolio/chibi-2.webp", w: 2048, h: 2048 },
      { src: "/images/portfolio/chibi-3.webp", w: 2048, h: 2048 },
      { src: "/images/portfolio/chibi-4.webp", w: 2500, h: 2500 },
      { src: "/images/portfolio/chibi-5.webp", w: 2500, h: 2500 },
    ],
  },
  art("cms-for-vuong-bao-anh", "cms for Vuong Bao Anh", 1472, 2047),
  art("roses-in-bloom", "Roses in Bloom", 2500, 1428),
  art("silver-whisper", "Silver Whisper", 1871, 1325),
  art("the-archers", "The Archers", 2500, 1446),
  art("rose-gaze", "Rose Gaze", 2500, 1765),
  art("golden-dragon", "Golden Dragon", 2000, 2300),
  art("harvest-goddess", "Harvest Goddess", 1841, 2500),
  art("blue-ribbon", "Blue Ribbon", 1325, 1871),
  art("crimson-petals", "Crimson Petals", 1871, 1325),
  art("the-white-veil", "The White Veil", 2500, 1558),
  art("blue-gaze", "Blue Gaze", 1871, 1325),
  art("lady-in-red", "Lady in Red", 1200, 1800),
  art("butterfly-night", "Butterfly Night", 2500, 1578),
  art("simple", "Simple", 1620, 2160),
  art("untitled", "🫪", 1328, 2500),
];

export function formatPrice(value: number, currency: Currency, locale: Locale) {
  const n = value.toLocaleString(locale === "vi" ? "vi-VN" : "en-US");
  if (currency === "USD") return `$${n}`;
  return locale === "vi" ? `${n}₫` : `₫${n}`;
}
