# Chupia — Portfolio

Portfolio site for **Chupia** ([@Chupia6868 on VGen](https://vgen.co/Chupia6868)), a Vietnamese digital artist specializing in semi-realistic full illustrations. Layout and colors follow the VGen profile page.

## Stack

- **Next.js 16** (App Router) + **TypeScript**
- **Tailwind CSS 4**
- **GSAP** (ScrollTrigger, SplitText) for animation
- **Lenis** for smooth scrolling, driven by GSAP's ticker

## Develop

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build
npm run lint
```

## Languages & theme

- Routes `/en` and `/vi`. `src/proxy.ts` sends `/` to the saved language (cookie `NEXT_LOCALE`) or the browser's `Accept-Language`.
- Text lives in `src/i18n/dictionaries/en.ts` and `vi.ts` (the Vietnamese file is type-checked against the English one, so a missing key fails the build). To add a language, add a dictionary, register it in `src/i18n/get-dictionary.ts` and add the code to `locales` in `src/i18n/config.ts`.
- The Vietnamese page uses Be Vietnam Pro, because Satoshi lacks full Vietnamese diacritics.
- Dark mode: follows the OS until the visitor clicks the toggle; the choice is saved in `localStorage`. Colors are CSS variables in `src/app/globals.css` (`paper`, `card`, `fg`, `mute`, `line`).

## Editing content

Images, prices, contact details, links and the artwork list live in `src/data/profile.ts`; translatable text lives in the dictionaries.

Optimized images are cached for 31 days (`minimumCacheTTL` in `next.config.ts`) and that cache cannot be purged. **To replace an image, save it under a new file name** (e.g. `water-spirit-v2.webp`) and update its path in `src/data/profile.ts`; overwriting the old file can keep serving the old picture for up to a month.

## Link previews & icons

- Open Graph / Twitter images: `public/og/og-en.jpg` and `og-vi.jpg` (1200×630, built from the VGen banner). Titles and descriptions are in the dictionaries under `meta`.
- Icons: `src/app/favicon.ico`, `icon.png`, `apple-icon.png` (from the avatar).
- Preview URLs are absolute. On Vercel they use the project's production domain automatically; with a custom domain, set `NEXT_PUBLIC_SITE_URL` (e.g. `https://chupia.art`).
- Facebook caches previews: after changing them, re-scrape the link in the [Sharing Debugger](https://developers.facebook.com/tools/debug/).
Images are in `public/images/` (`profile/`, `services/`, `portfolio/`).

To add an artwork: drop the file in `public/images/portfolio/` and add an `art(...)` line (slug, title, width, height) to `artworks`.

## Structure

```
src/
  app/            layout, page, global styles, Satoshi font
  components/     header, profile, section tabs, commissions, portfolio, lightbox, about, footer
  components/smooth-scroll.tsx   Lenis + page-wide GSAP animations
  lib/gsap.ts     plugin registration, scroll helpers
  data/profile.ts all content
```

Animations respect `prefers-reduced-motion` (Lenis and the scroll effects are turned off).

Font: [Satoshi](https://www.fontshare.com/fonts/satoshi) by Indian Type Foundry, ITF Free Font License.
