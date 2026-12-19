"use client";

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import { artworks, type Artwork } from "@/data/profile";
import { fmt } from "@/i18n/config";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { useUI } from "./providers";
import { StackIcon } from "./icons";
import { Lightbox } from "./lightbox";

/** Places each artwork in the currently shortest column, keeping VGen's order. */
function masonry(items: Artwork[], cols: number) {
  const columns: { art: Artwork; index: number }[][] = Array.from(
    { length: cols },
    () => [],
  );
  const heights = new Array(cols).fill(0);
  items.forEach((art, index) => {
    const { w, h } = art.images[0];
    const col = heights.indexOf(Math.min(...heights));
    columns[col].push({ art, index });
    heights[col] += h / w + 0.14; // + caption
  });
  return columns;
}

function useColumns() {
  const [cols, setCols] = useState(3);
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const update = () => setCols(mq.matches ? 3 : 2);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);
  return cols;
}

export function Portfolio() {
  const { t } = useUI();
  const cols = useColumns();
  const columns = useMemo(() => masonry(artworks, cols), [cols]);
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const cards = gsap.utils.toArray<HTMLElement>("[data-art]");
        gsap.set(cards, { clipPath: "inset(100% 0% 0% 0% round 16px)" });
        gsap.set("[data-art] img", { scale: 1.35 });
        ScrollTrigger.batch(cards, {
          start: "top 92%",
          once: true,
          onEnter: (els) => {
            gsap.to(els, {
              clipPath: "inset(0% 0% 0% 0% round 16px)",
              duration: 1.3,
              ease: "expo.out",
              stagger: 0.12,
            });
            gsap.to(
              els.map((el) => el.querySelector("img")),
              { scale: 1, duration: 1.6, ease: "expo.out", stagger: 0.12 },
            );
          },
        });
        ScrollTrigger.refresh();
      });
      return () => mm.revert();
    },
    { dependencies: [cols], revertOnUpdate: true },
  );

  return (
    <section id="portfolio" className="scroll-mt-36 pt-14">
      <div data-reveal className="mb-6 flex flex-wrap items-center gap-2">
        <span className="flex items-center gap-2 rounded-full bg-line/70 p-1 pr-4 text-sm font-bold">
          <span className="rounded-full bg-fg px-2.5 py-1 text-paper">
            {t.portfolio.all}
          </span>
          {fmt(t.portfolio.works, { n: artworks.length })}
        </span>
      </div>

      <div className="flex gap-3 sm:gap-4">
        {columns.map((col, ci) => (
          <ul key={`${cols}-${ci}`} className="flex flex-1 flex-col gap-5 sm:gap-7">
            {col.map(({ art, index }) => (
              <li key={art.slug}>
                <ArtCard art={art} onOpen={() => setOpenIndex(index)} />
              </li>
            ))}
          </ul>
        ))}
      </div>

      {openIndex !== null && (
        <Lightbox
          index={openIndex}
          onChange={setOpenIndex}
          onClose={() => setOpenIndex(null)}
        />
      )}
    </section>
  );
}

function ArtCard({ art, onOpen }: { art: Artwork; onOpen: () => void }) {
  const { t } = useUI();
  const cover = art.images[0];
  return (
    <button
      type="button"
      onClick={onOpen}
      className="group block w-full text-left"
      aria-label={fmt(t.portfolio.open, { title: art.title })}
    >
      <div
        data-art
        className="relative overflow-hidden rounded-2xl bg-line"
        style={{ aspectRatio: `${cover.w} / ${cover.h}` }}
      >
        <Image
          src={cover.src}
          alt={art.title}
          fill
          sizes="(min-width: 1280px) 330px, (min-width: 768px) 30vw, 50vw"
          className="object-cover transition-[filter] duration-700 will-change-transform group-hover:brightness-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
        <span className="absolute bottom-3 left-3 translate-y-2 rounded-full bg-lime px-3 py-1 text-xs font-bold text-ink opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
          {t.portfolio.view}
        </span>
        {art.images.length > 1 && (
          <span className="absolute top-3 right-3 flex items-center gap-1 rounded-lg bg-ink/75 px-2 py-1 text-xs font-bold text-white backdrop-blur">
            <StackIcon className="size-3.5" />
            {art.images.length}
          </span>
        )}
      </div>
      <p className="mt-2.5 px-1 text-[17px] font-bold tracking-tight transition-colors group-hover:text-fg/60">
        {art.title}
      </p>
    </button>
  );
}
