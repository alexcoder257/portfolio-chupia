"use client";

import { LOCALE_COOKIE, localeLabels, locales, type Locale } from "@/i18n/config";
import { useUI } from "./providers";

/** sessionStorage key: scroll position to restore after switching language. */
export const SCROLL_RESTORE_KEY = "restore-scroll";

/**
 * Switches language with a full page load. The locale is the root route
 * segment, so a client-side switch would remount the whole root layout anyway
 * (and React would wipe the theme/Lenis classes on <html>). The scroll
 * position is carried over through sessionStorage.
 */
function switchTo(locale: Locale) {
  document.cookie = `${LOCALE_COOKIE}=${locale}; path=/; max-age=31536000; samesite=lax`;
  try {
    sessionStorage.setItem(SCROLL_RESTORE_KEY, String(Math.round(window.scrollY)));
  } catch {
    /* storage unavailable: the new page starts at the top */
  }
  // A full load is intended here; see the comment above.
  // eslint-disable-next-line @next/next/no-location-assign-relative-destination
  window.location.assign(`/${locale}`);
}

export function LanguageSwitch() {
  const { lang, t } = useUI();

  return (
    <div
      role="group"
      aria-label={t.header.language}
      className="flex rounded-full bg-ink/45 p-1 text-sm font-bold text-white backdrop-blur-md transition-colors duration-500 group-[.is-solid]/header:bg-ink/90"
    >
      {locales.map((l) => (
        <button
          key={l}
          type="button"
          lang={l}
          onClick={() => l !== lang && switchTo(l)}
          aria-pressed={lang === l}
          className={`rounded-full px-2.5 py-1.5 transition-colors duration-300 ${
            lang === l ? "bg-white text-ink" : "hover:text-lime"
          }`}
        >
          {localeLabels[l]}
        </button>
      ))}
    </div>
  );
}
