"use client";

import { useRef } from "react";
import { profile, VGEN_URL } from "@/data/profile";
import { gsap, ScrollTrigger, scrollToTarget, useGSAP } from "@/lib/gsap";
import { useUI } from "./providers";
import {
  ArrowUpRight,
  MailIcon,
  Monogram,
  PhoneIcon,
  socialIcon,
  SparkIcon,
} from "./icons";

export function Footer() {
  const { t } = useUI();
  const f = t.footer;
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // Endless marquee; scroll velocity speeds it up and flips direction.
        const loop = gsap.to(track.current, {
          xPercent: -50,
          duration: 28,
          ease: "none",
          repeat: -1,
        });
        ScrollTrigger.create({
          trigger: root.current,
          start: "top bottom",
          end: "bottom top",
          onUpdate: (self) => {
            const v = self.getVelocity() / 300;
            gsap.to(loop, {
              timeScale: gsap.utils.clamp(
                -4,
                4,
                self.direction * Math.max(1, Math.abs(v)),
              ),
              duration: 0.3,
              overwrite: true,
            });
            gsap.to(loop, { timeScale: self.direction, duration: 1.2, delay: 0.3 });
          },
        });
        gsap.from("[data-footer-cta]", {
          yPercent: 40,
          autoAlpha: 0,
          duration: 1.2,
          ease: "expo.out",
          scrollTrigger: { trigger: root.current, start: "top 75%" },
        });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  const items = [...f.marquee, ...f.marquee];

  return (
    <footer
      ref={root}
      className="mt-28 overflow-hidden bg-ink text-white dark:bg-black"
    >
      <div className="overflow-hidden border-b border-white/10 bg-lime py-4 text-ink">
        <div ref={track} className="flex w-max">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex shrink-0 items-center" aria-hidden={dup === 1}>
              {items.map((text, i) => (
                <span
                  key={`${dup}-${i}`}
                  className="flex items-center gap-6 px-6 text-3xl font-black tracking-tight whitespace-nowrap sm:text-5xl"
                >
                  {text}
                  <SparkIcon className="size-6 sm:size-8" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <div className="mx-auto max-w-[1440px] px-5 py-20 sm:px-10">
        <div
          data-footer-cta
          className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between"
        >
          <div>
            <p className="text-sm font-bold tracking-widest text-white/50 uppercase">
              {f.eyebrow}
            </p>
            <h2 className="mt-4 max-w-[14ch] text-5xl leading-[0.95] font-black tracking-tight sm:text-7xl">
              {f.heading}
            </h2>
            <div className="mt-8 flex flex-col gap-2 text-lg sm:flex-row sm:gap-6">
              <a
                href={`mailto:${profile.contact.email}`}
                className="flex w-fit items-center gap-2 text-white/80 transition-colors hover:text-lime"
              >
                <MailIcon className="size-5" /> {profile.contact.email}
              </a>
              <a
                href={profile.contact.phoneHref}
                className="flex w-fit items-center gap-2 text-white/80 transition-colors hover:text-lime"
              >
                <PhoneIcon className="size-5" /> {profile.contact.phone}
              </a>
            </div>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href={VGEN_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-2 rounded-full bg-lime px-7 py-4 text-lg font-bold text-ink transition-transform duration-300 hover:-translate-y-1"
            >
              {f.request}
              <ArrowUpRight className="size-5 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
            </a>
            <button
              type="button"
              onClick={() => scrollToTarget("#portfolio")}
              className="rounded-full border border-white/20 px-7 py-4 text-lg font-bold transition-colors duration-300 hover:border-lime hover:text-lime"
            >
              {f.seePortfolio}
            </button>
          </div>
        </div>

        <div className="mt-20 flex flex-col gap-6 border-t border-white/10 pt-8 text-sm text-white/50 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <Monogram className="size-8 shrink-0" />
            <span>
              © 2026 {profile.name} · {profile.handle}. {f.rights}
            </span>
          </div>
          <div className="flex items-center gap-2">
            {profile.socials.map((s) => {
              const Icon = socialIcon(s.name);
              return (
                <a
                  key={s.name}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.name}
                  className="grid size-10 place-items-center rounded-full bg-white/5 text-white transition-colors hover:bg-lime hover:text-ink"
                >
                  <Icon className="size-5" />
                </a>
              );
            })}
            <button
              type="button"
              onClick={() => scrollToTarget("#top", 0)}
              className="ml-2 rounded-full bg-white/5 px-4 py-2.5 font-bold text-white transition-colors hover:bg-lime hover:text-ink"
            >
              {f.backToTop}
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
