"use client";

import { useEffect, type ReactNode } from "react";
import Lenis from "lenis";
import {
  gsap,
  ScrollTrigger,
  SplitText,
  setLenis,
  useGSAP,
} from "@/lib/gsap";
import { SCROLL_RESTORE_KEY } from "./language-switch";

/**
 * Lenis drives the smooth scroll; GSAP's ticker drives Lenis so ScrollTrigger
 * and the scroll position never drift apart. Also runs the page-wide
 * animations: intro timeline, scroll reveals and banner parallax.
 */
export function SmoothScroll({ children }: { children: ReactNode }) {
  // --- Lenis ---------------------------------------------------------------
  useEffect(() => {
    // After a language switch, come back to where the visitor was reading.
    try {
      const saved = sessionStorage.getItem(SCROLL_RESTORE_KEY);
      if (saved) {
        sessionStorage.removeItem(SCROLL_RESTORE_KEY);
        window.scrollTo(0, Number(saved));
      }
    } catch {
      /* storage unavailable */
    }

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      // Let scrollable panels inside modals scroll natively.
      prevent: (node) => node.closest("[data-lenis-prevent]") !== null,
    });
    setLenis(lenis);

    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      setLenis(null);
    };
  }, []);

  // --- Animations ----------------------------------------------------------
  useGSAP(() => {
    const mm = gsap.matchMedia();

    // Header turns solid once the banner scrolls away (always on).
    const header = document.getElementById("site-header");
    if (header) {
      ScrollTrigger.create({
        start: 180,
        // Past the max scroll so the class stays on at the very bottom.
        end: () => ScrollTrigger.maxScroll(window) + 1,
        toggleClass: { targets: header, className: "is-solid" },
      });
    }

    mm.add("(prefers-reduced-motion: reduce)", () => {
      gsap.set("[data-intro], [data-reveal]", { autoAlpha: 1 });
    });

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      // Intro
      const intro = gsap.timeline({ defaults: { ease: "expo.out" } });
      intro
        .fromTo(
          "[data-intro='banner']",
          { autoAlpha: 0, scale: 1.18 },
          { autoAlpha: 1, scale: 1, duration: 1.8 },
        )
        .fromTo(
          "[data-intro='avatar']",
          { autoAlpha: 0, scale: 0.4, rotate: -14 },
          {
            autoAlpha: 1,
            scale: 1,
            rotate: 0,
            duration: 1.2,
            ease: "back.out(1.6)",
          },
          0.35,
        );

      const nameEl = document.querySelector("[data-intro='name']");
      if (nameEl) {
        gsap.set(nameEl, { autoAlpha: 1 });
        const split = SplitText.create(nameEl, { type: "chars", mask: "chars" });
        intro.from(
          split.chars,
          { yPercent: 110, duration: 1, stagger: 0.045 },
          0.55,
        );
      }

      intro
        .fromTo(
          "[data-intro='status']",
          { autoAlpha: 0, y: 60 },
          { autoAlpha: 1, y: 0, duration: 1.2 },
          0.5,
        )
        .fromTo(
          "[data-intro='fade']",
          { autoAlpha: 0, y: 24 },
          { autoAlpha: 1, y: 0, duration: 1, stagger: 0.06 },
          0.7,
        );

      // Banner parallax: the art drifts slower than the page.
      gsap.to("[data-parallax]", {
        yPercent: 22,
        ease: "none",
        scrollTrigger: {
          trigger: "[data-parallax]",
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });

      // Scroll reveals
      gsap.set("[data-reveal]", { autoAlpha: 0, y: 48 });
      ScrollTrigger.batch("[data-reveal]", {
        start: "top 88%",
        once: true,
        onEnter: (els) =>
          gsap.to(els, {
            autoAlpha: 1,
            y: 0,
            duration: 1.1,
            ease: "expo.out",
            stagger: 0.1,
            overwrite: true,
          }),
      });
    });

    // Images change layout as they load; re-measure once they settle.
    const onLoad = () => ScrollTrigger.refresh();
    window.addEventListener("load", onLoad);
    return () => window.removeEventListener("load", onLoad);
  });

  return <>{children}</>;
}
