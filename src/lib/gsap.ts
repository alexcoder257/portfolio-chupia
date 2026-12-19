"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";
import type Lenis from "lenis";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP);
}

/** The page's Lenis instance, set by <SmoothScroll>. Null with reduced motion. */
let lenis: Lenis | null = null;
export const setLenis = (instance: Lenis | null) => {
  lenis = instance;
};

export const reducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Smooth-scrolls to a selector, falling back to native scrolling. */
export function scrollToTarget(target: string, offset = 140) {
  if (lenis) {
    lenis.scrollTo(target, { offset: -offset, duration: 1.4 });
    return;
  }
  const el = document.querySelector<HTMLElement>(target);
  const top = el
    ? el.getBoundingClientRect().top + window.scrollY - offset
    : 0;
  window.scrollTo({ top, behavior: reducedMotion() ? "auto" : "smooth" });
}

/** Freezes page scrolling while a modal is open. */
export function lockScroll(locked: boolean) {
  if (lenis) {
    if (locked) lenis.stop();
    else lenis.start();
  }
  document.documentElement.style.overflow = locked ? "hidden" : "";
}

export { gsap, ScrollTrigger, SplitText, useGSAP };
