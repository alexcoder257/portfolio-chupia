"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";
import { gsap, reducedMotion } from "@/lib/gsap";
import { useUI } from "./providers";

const STORAGE_KEY = "theme";

// The .dark class on <html> is the source of truth (set before paint by the
// boot script in the layout); components subscribe to it.
function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["class"],
  });
  return () => observer.disconnect();
}
const getSnapshot = () => document.documentElement.classList.contains("dark");
const getServerSnapshot = () => false;

export function useIsDark() {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

function applyTheme(dark: boolean) {
  document.documentElement.classList.toggle("dark", dark);
}

export function ThemeToggle() {
  const { t } = useUI();
  const dark = useIsDark();
  const button = useRef<HTMLButtonElement>(null);
  const icon = useRef<HTMLSpanElement>(null);

  // Follow the OS setting until the visitor picks a theme themselves.
  useEffect(() => {
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const onChange = (e: MediaQueryListEvent) => {
      if (!localStorage.getItem(STORAGE_KEY)) applyTheme(e.matches);
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const toggle = () => {
    const next = !dark;
    try {
      localStorage.setItem(STORAGE_KEY, next ? "dark" : "light");
    } catch {
      /* storage unavailable: the choice lasts for this page view */
    }

    gsap.fromTo(
      icon.current,
      { rotate: next ? -90 : 90, scale: 0.4 },
      { rotate: 0, scale: 1, duration: 0.7, ease: "back.out(2)" },
    );

    if (!document.startViewTransition || reducedMotion()) {
      applyTheme(next);
      return;
    }

    // Grow the new theme as a circle from the button.
    const rect = button.current!.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    const r = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y),
    );
    const transition = document.startViewTransition(() => applyTheme(next));
    transition.ready.then(() => {
      document.documentElement.animate(
        {
          clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${r}px at ${x}px ${y}px)`],
        },
        {
          duration: 700,
          easing: "cubic-bezier(0.65, 0, 0.35, 1)",
          pseudoElement: "::view-transition-new(root)",
        },
      );
    });
  };

  return (
    <button
      ref={button}
      type="button"
      onClick={toggle}
      aria-label={dark ? t.header.toLight : t.header.toDark}
      title={dark ? t.header.toLight : t.header.toDark}
      className="grid size-10 place-items-center rounded-full bg-ink/45 text-white backdrop-blur-md transition-colors duration-500 group-[.is-solid]/header:bg-ink/90 hover:text-lime"
    >
      <span ref={icon} className="grid place-items-center">
        {dark ? <SunIcon /> : <MoonIcon />}
      </span>
    </button>
  );
}

const SunIcon = () => (
  <svg viewBox="0 0 24 24" className="size-[18px]" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" aria-hidden>
    <circle cx="12" cy="12" r="4.2" />
    <path d="M12 2.5v2M12 19.5v2M4.6 4.6l1.4 1.4M18 18l1.4 1.4M2.5 12h2M19.5 12h2M4.6 19.4L6 18M18 6l1.4-1.4" />
  </svg>
);

const MoonIcon = () => (
  <svg viewBox="0 0 24 24" className="size-[18px]" fill="currentColor" aria-hidden>
    <path d="M20.5 14.6A8.5 8.5 0 0 1 9.4 3.5a8.5 8.5 0 1 0 11.1 11.1z" />
  </svg>
);
