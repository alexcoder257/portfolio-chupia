"use client";

import { useState } from "react";
import { profile, VGEN_URL, type Currency } from "@/data/profile";
import { scrollToTarget } from "@/lib/gsap";
import { useUI } from "./providers";
import { ArrowUpRight, Monogram } from "./icons";
import { LanguageSwitch } from "./language-switch";
import { ThemeToggle } from "./theme-toggle";

export function Header() {
  const { t, currency, setCurrency } = useUI();
  const [copied, setCopied] = useState(false);

  const copyHandle = async () => {
    try {
      await navigator.clipboard.writeText(profile.handle);
      setCopied(true);
      setTimeout(() => setCopied(false), 1400);
    } catch {
      /* clipboard unavailable: ignore */
    }
  };

  return (
    <header
      id="site-header"
      className="group/header fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,backdrop-filter] duration-500 [&.is-solid]:bg-paper/80 [&.is-solid]:shadow-[0_1px_0_var(--color-line)] [&.is-solid]:backdrop-blur-xl"
    >
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-3 px-4 sm:px-7">
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => scrollToTarget("#top", 0)}
            aria-label={t.header.backToTop}
            className="shrink-0 transition-transform duration-300 hover:scale-110 hover:rotate-[-12deg]"
          >
            <Monogram className="size-9" />
          </button>
          <button
            type="button"
            onClick={copyHandle}
            title={t.header.copyHandle}
            className="relative hidden text-xl font-black tracking-tight text-white drop-shadow-[0_1px_8px_rgba(0,0,0,0.35)] transition-colors duration-500 group-[.is-solid]/header:text-fg group-[.is-solid]/header:drop-shadow-none sm:block"
          >
            /{profile.slug}
            <span
              className={`pointer-events-none absolute -bottom-7 left-1/2 -translate-x-1/2 rounded-full bg-ink px-2.5 py-1 text-xs font-bold whitespace-nowrap text-lime transition-all duration-300 ${
                copied ? "opacity-100" : "translate-y-1 opacity-0"
              }`}
            >
              {t.header.copied}
            </span>
          </button>
        </div>

        <div className="flex items-center gap-1.5 sm:gap-2">
          <div
            role="group"
            aria-label={t.header.currency}
            className="flex rounded-full bg-ink/45 p-1 text-sm font-bold text-white backdrop-blur-md transition-colors duration-500 group-[.is-solid]/header:bg-ink/90"
          >
            {(["USD", "VND"] as Currency[]).map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setCurrency(c)}
                aria-pressed={currency === c}
                className={`rounded-full px-2.5 py-1.5 transition-colors duration-300 sm:px-3 ${
                  currency === c ? "bg-white text-ink" : "hover:text-lime"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
          <LanguageSwitch />
          <ThemeToggle />
          <a
            href={VGEN_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group/cta ml-1 hidden items-center gap-1.5 rounded-full bg-lime px-4 py-2.5 text-sm font-bold text-ink shadow-[0_6px_20px_-6px_rgba(184,255,38,0.8)] transition-transform duration-300 hover:-translate-y-0.5 lg:flex"
          >
            {t.header.commissionMe}
            <ArrowUpRight className="size-4 transition-transform duration-300 group-hover/cta:translate-x-0.5 group-hover/cta:-translate-y-0.5" />
          </a>
        </div>
      </div>
    </header>
  );
}
