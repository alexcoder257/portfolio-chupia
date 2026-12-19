"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { formatPrice, services, VGEN_URL, type Service } from "@/data/profile";
import { fmt } from "@/i18n/config";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { useUI } from "./providers";
import { ChatIcon, ChevronDown, ChevronLeft, ChevronRight } from "./icons";

export function Commissions() {
  return (
    <section id="commissions" className="scroll-mt-36 pt-8">
      <div className="rounded-[36px] border border-line bg-card/40 p-3 sm:p-6 lg:p-10">
        <ul className="flex flex-col gap-4">
          {services.map((s) => (
            <li key={s.id} data-reveal>
              <CommissionCard service={s} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** Animates a number toward `target`, starting a little below it. */
function useCountUp(target: number) {
  const [value, setValue] = useState(target);
  const first = useRef(true);
  useGSAP(
    () => {
      if (first.current) {
        first.current = false;
        return;
      }
      const counter = { v: target * 0.6 };
      gsap.to(counter, {
        v: target,
        duration: 0.9,
        ease: "power3.out",
        onUpdate: () => setValue(Math.round(counter.v)),
      });
    },
    { dependencies: [target] },
  );
  return value;
}

function CommissionCard({ service }: { service: Service }) {
  const { t, lang, currency } = useUI();
  const c = t.commissions;
  const text = c.services[service.id];
  const [open, setOpen] = useState(false);
  const details = useRef<HTMLDivElement>(null);
  const price = useCountUp(service.price[currency]);

  // Expand / collapse the details panel.
  useGSAP(
    () => {
      if (!details.current) return;
      gsap.to(details.current, {
        height: open ? "auto" : 0,
        autoAlpha: open ? 1 : 0,
        duration: 0.7,
        ease: "expo.inOut",
        onComplete: () => ScrollTrigger.refresh(),
      });
    },
    { dependencies: [open] },
  );

  const sections: [string, string[]][] = [
    [c.includes, text.includes],
    [c.details, text.details],
    [c.addons, text.addons],
    [c.important, text.important],
  ];

  return (
    <article className="group relative overflow-hidden rounded-[28px] bg-card shadow-[0_1px_2px_rgba(0,0,0,0.04)] transition-[box-shadow,background-color] duration-500 hover:shadow-[0_24px_60px_-30px_rgba(0,0,0,0.35)]">
      <div className="grid md:grid-cols-[minmax(0,400px)_1fr]">
        <Carousel images={service.images} title={text.title} />

        <div className="flex flex-col p-6 pb-12 sm:p-8 sm:pb-12">
          <h3 className="max-w-[24ch] text-2xl leading-tight font-black tracking-tight sm:text-[26px]">
            {text.title}
          </h3>
          <p className="mt-2 text-xl text-fg/60 sm:text-[22px]">
            {c.from}{" "}
            <span className="tabular-nums">
              {formatPrice(price, currency, lang)}
            </span>
          </p>

          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            className="mt-4 flex w-fit items-center gap-1 text-sm font-bold text-mute transition-colors hover:text-fg"
          >
            {open ? c.hideDetails : c.showDetails}
            <ChevronDown
              className={`size-4 transition-transform duration-500 ${open ? "rotate-180" : ""}`}
            />
          </button>

          <div ref={details} className="invisible h-0 overflow-hidden opacity-0">
            <div className="grid gap-5 pt-5 sm:grid-cols-2">
              {sections
                .filter(([, items]) => items.length > 0)
                .map(([label, items]) => (
                  <div key={label}>
                    <p className="text-xs font-bold tracking-widest text-mute uppercase">
                      {label}
                    </p>
                    <ul className="mt-2 space-y-1.5 text-[15px] leading-snug text-fg/80">
                      {items.map((it) => (
                        <li key={it} className="flex gap-2">
                          <span className="mt-2 size-1.5 shrink-0 rounded-full bg-lime ring-2 ring-fg/10" />
                          {it}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
            </div>
          </div>

          <div className="mt-auto flex items-center gap-2 pt-6">
            <a
              href={VGEN_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="relative flex h-11 flex-1 items-center justify-center overflow-hidden rounded-full bg-lime font-bold text-ink transition-transform duration-300 hover:-translate-y-0.5 sm:max-w-[390px]"
            >
              <span className="relative z-10">{c.startRequest}</span>
              <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/60 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
            </a>
            <a
              href={VGEN_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={c.message}
              className="grid size-11 place-items-center rounded-full bg-paper transition-colors duration-300 hover:bg-lime hover:text-ink"
            >
              <ChatIcon className="size-5" />
            </a>
          </div>
        </div>
      </div>

      <span className="absolute right-0 bottom-0 rounded-tl-2xl bg-lime px-4 py-1 text-xs font-bold text-ink [clip-path:polygon(12%_0,100%_0,100%_100%,0_100%)]">
        {fmt(service.slots <= 5 ? c.slotsFew : c.slotsMany, { n: service.slots })}
      </span>
    </article>
  );
}

function Carousel({
  images,
  title,
}: {
  images: Service["images"];
  title: string;
}) {
  const { t } = useUI();
  const c = t.commissions;
  const [index, setIndex] = useState(0);
  const track = useRef<HTMLDivElement>(null);

  const go = (dir: number) =>
    setIndex((i) => (i + dir + images.length) % images.length);

  useGSAP(
    () => {
      gsap.to(track.current, {
        xPercent: -100 * index,
        duration: 0.8,
        ease: "expo.out",
      });
    },
    { dependencies: [index] },
  );

  return (
    <div className="relative aspect-[400/218] overflow-hidden bg-ink md:aspect-auto md:min-h-[218px]">
      <div ref={track} className="absolute inset-0 flex">
        {images.map((img, i) => (
          <div key={img.src} className="relative h-full w-full shrink-0">
            {/* Blurred copy fills the side space, like VGen's cards. */}
            <Image
              src={img.src}
              alt=""
              fill
              sizes="400px"
              className="scale-125 object-cover opacity-70 blur-2xl"
            />
            <Image
              src={img.src}
              alt={fmt(c.sampleAlt, { title, n: i + 1 })}
              fill
              sizes="(min-width: 768px) 400px, 100vw"
              className="object-contain transition-transform duration-700 group-hover:scale-[1.04]"
            />
          </div>
        ))}
      </div>

      <button
        type="button"
        onClick={() => go(-1)}
        aria-label={c.prevImage}
        className="absolute top-1/2 left-3 grid size-7 -translate-y-1/2 place-items-center rounded-full bg-black/35 text-white backdrop-blur transition hover:bg-black/60"
      >
        <ChevronLeft className="size-4" />
      </button>
      <button
        type="button"
        onClick={() => go(1)}
        aria-label={c.nextImage}
        className="absolute top-1/2 right-3 grid size-7 -translate-y-1/2 place-items-center rounded-full bg-black/35 text-white backdrop-blur transition hover:bg-black/60"
      >
        <ChevronRight className="size-4" />
      </button>

      <div className="absolute inset-x-0 bottom-2 flex justify-center gap-1">
        {images.map((img, i) => (
          <button
            key={img.src}
            type="button"
            onClick={() => setIndex(i)}
            aria-label={fmt(c.showImage, { n: i + 1 })}
            className={`h-1.5 rounded-full transition-all duration-500 ${
              i === index ? "w-4 bg-white" : "w-1.5 bg-white/50"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
