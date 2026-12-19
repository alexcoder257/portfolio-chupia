"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { artworks, profile } from "@/data/profile";
import { fmt } from "@/i18n/config";
import { gsap, lockScroll, useGSAP } from "@/lib/gsap";
import { useUI } from "./providers";
import { ChevronLeft, ChevronRight, CloseIcon } from "./icons";

type Props = {
  index: number;
  onChange: (index: number) => void;
  onClose: () => void;
};

export function Lightbox({ index, onChange, onClose }: Props) {
  const { t } = useUI();
  const root = useRef<HTMLDivElement>(null);
  const [sub, setSub] = useState(0);
  const art = artworks[index];
  const image = art.images[Math.min(sub, art.images.length - 1)];

  const step = (dir: number) => {
    setSub(0);
    onChange((index + dir + artworks.length) % artworks.length);
  };

  const close = () => {
    gsap.to(root.current, {
      autoAlpha: 0,
      duration: 0.35,
      ease: "power2.in",
      onComplete: onClose,
    });
  };

  useEffect(() => {
    lockScroll(true);
    return () => lockScroll(false);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  // Open animation
  useGSAP(
    () => {
      gsap.from(root.current, { autoAlpha: 0, duration: 0.4 });
      gsap.from("[data-lb-panel]", {
        y: 40,
        scale: 0.96,
        duration: 0.8,
        ease: "expo.out",
      });
    },
    { scope: root },
  );

  // Swap animation when the artwork changes
  useGSAP(
    () => {
      gsap.fromTo(
        "[data-lb-image]",
        { autoAlpha: 0, scale: 0.97 },
        { autoAlpha: 1, scale: 1, duration: 0.6, ease: "expo.out" },
      );
    },
    { scope: root, dependencies: [index, sub] },
  );

  return createPortal(
    <div
      ref={root}
      role="dialog"
      aria-modal="true"
      aria-label={art.title}
      className="fixed inset-0 z-[100] flex flex-col bg-ink/92 text-white backdrop-blur-xl"
      onClick={(e) => e.target === e.currentTarget && close()}
    >
      <div className="flex items-center justify-between gap-4 px-5 py-4 sm:px-8">
        <div className="flex min-w-0 items-center gap-3">
          <Image
            src={profile.avatar}
            alt=""
            width={36}
            height={36}
            className="size-9 rounded-full"
          />
          <div className="min-w-0">
            <p className="truncate text-lg leading-tight font-black">{art.title}</p>
            <p className="text-sm text-white/55">
              {profile.name} · {index + 1} / {artworks.length}
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={close}
          aria-label={t.lightbox.close}
          className="grid size-11 shrink-0 place-items-center rounded-full bg-white/10 transition hover:rotate-90 hover:bg-lime hover:text-ink"
        >
          <CloseIcon className="size-5" />
        </button>
      </div>

      <div
        data-lb-panel
        className="relative min-h-0 flex-1 px-4 sm:px-20"
        onClick={(e) => e.target === e.currentTarget && close()}
      >
        <div data-lb-image className="relative size-full">
          <Image
            key={image.src}
            src={image.src}
            alt={art.title}
            fill
            sizes="100vw"
            quality={90}
            className="object-contain"
          />
        </div>

        <button
          type="button"
          onClick={() => step(-1)}
          aria-label={t.lightbox.prev}
          className="absolute top-1/2 left-3 grid size-12 -translate-y-1/2 place-items-center rounded-full bg-white/10 transition hover:bg-lime hover:text-ink sm:left-6"
        >
          <ChevronLeft className="size-5" />
        </button>
        <button
          type="button"
          onClick={() => step(1)}
          aria-label={t.lightbox.next}
          className="absolute top-1/2 right-3 grid size-12 -translate-y-1/2 place-items-center rounded-full bg-white/10 transition hover:bg-lime hover:text-ink sm:right-6"
        >
          <ChevronRight className="size-5" />
        </button>
      </div>

      <div className="flex min-h-20 items-center justify-center gap-2 px-4 py-4">
        {art.images.length > 1 &&
          art.images.map((img, i) => (
            <button
              key={img.src}
              type="button"
              onClick={() => setSub(i)}
              aria-label={fmt(t.lightbox.image, { n: i + 1 })}
              className={`relative size-14 overflow-hidden rounded-xl transition-all duration-300 ${
                i === sub
                  ? "ring-2 ring-lime ring-offset-2 ring-offset-ink"
                  : "opacity-50 hover:opacity-100"
              }`}
            >
              <Image src={img.src} alt="" fill sizes="56px" className="object-cover" />
            </button>
          ))}
      </div>
    </div>,
    document.body,
  );
}
