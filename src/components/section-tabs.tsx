"use client";

import { useRef, useState } from "react";
import { gsap, ScrollTrigger, scrollToTarget, useGSAP } from "@/lib/gsap";
import { useUI } from "./providers";
import { CheckIcon } from "./icons";

const tabIds = ["commissions", "portfolio", "about"] as const;
type TabId = (typeof tabIds)[number];

export function SectionTabs() {
  const { t } = useUI();
  const [active, setActive] = useState<TabId>("commissions");
  const nav = useRef<HTMLElement>(null);
  const bar = useRef<HTMLSpanElement>(null);

  // Track which section is in view.
  useGSAP(() => {
    tabIds.forEach((id) =>
      ScrollTrigger.create({
        trigger: `#${id}`,
        start: "top 55%",
        end: "bottom 55%",
        onToggle: (self) => self.isActive && setActive(id),
      }),
    );
  });

  // Slide the underline to the active tab. Labels change width with the
  // language, so re-measure when the dictionary changes too.
  useGSAP(
    () => {
      const btn = nav.current?.querySelector<HTMLElement>(
        `[data-tab='${active}']`,
      );
      if (!btn || !bar.current) return;
      gsap.to(bar.current, {
        x: btn.offsetLeft,
        width: btn.offsetWidth,
        duration: 0.6,
        ease: "expo.out",
      });
    },
    { dependencies: [active, t], scope: nav },
  );

  return (
    <nav
      ref={nav}
      id="section-tabs"
      aria-label={t.tabs.aria}
      data-intro="fade"
      className="sticky top-16 z-30 -mx-4 bg-paper/85 px-4 backdrop-blur-xl sm:mx-0 sm:px-0"
    >
      <div className="no-scrollbar relative flex gap-1 overflow-x-auto border-b border-line">
        {tabIds.map((id) => (
          <button
            key={id}
            type="button"
            data-tab={id}
            onClick={() => scrollToTarget(`#${id}`, 130)}
            aria-current={active === id ? "true" : undefined}
            className={`flex shrink-0 items-center gap-2 px-4 py-4 text-2xl font-black tracking-tight transition-colors duration-300 sm:text-[28px] ${
              active === id ? "text-fg" : "text-fg/40 hover:text-fg/70"
            }`}
          >
            {t.tabs[id]}
            {id === "commissions" && (
              <span className="grid size-5 place-items-center rounded-full bg-lime text-ink">
                <CheckIcon className="size-3" strokeWidth={3} />
              </span>
            )}
          </button>
        ))}
        <span
          ref={bar}
          aria-hidden
          className="absolute bottom-0 left-0 h-[3px] w-0 rounded-full bg-fg"
        />
      </div>
    </nav>
  );
}
