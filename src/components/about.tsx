"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { profile } from "@/data/profile";
import { gsap, lockScroll, useGSAP } from "@/lib/gsap";
import { useUI } from "./providers";
import {
  CapIcon,
  CloseIcon,
  MailIcon,
  PhoneIcon,
  socialIcon,
  SparkIcon,
} from "./icons";

function Bio() {
  const { t } = useUI();
  const p = t.profile;
  return (
    <div className="space-y-4 text-[17px] leading-relaxed text-fg/80">
      <p>
        {p.intro}
        <br />
        {p.origin}
        <br />
        {p.story}
      </p>
      <div>
        <p className="font-bold text-fg">{p.pricingTitle}</p>
        <ul className="mt-1">
          {p.pricing.map((item) => (
            <li key={item.label}>
              • {item.label}: {item.price}
              {item.note ? `, ${item.note}` : ""}
            </li>
          ))}
        </ul>
        <p className="mt-1">{p.altHandles}</p>
      </div>
    </div>
  );
}

function Languages() {
  const { t } = useUI();
  return (
    <div className="flex flex-wrap gap-2">
      {t.profile.languages.map((l) => (
        <span
          key={l.name}
          className="rounded-xl border border-line px-3 py-2 text-[15px]"
        >
          {l.name} <span className="text-mute">· {l.level}</span>
        </span>
      ))}
    </div>
  );
}

function Education() {
  const { t } = useUI();
  return (
    <p className="flex items-center gap-2.5 text-[15px]">
      <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-lime text-ink">
        <CapIcon className="size-[18px]" />
      </span>
      {t.profile.education}
    </p>
  );
}

function Contact() {
  const { t } = useUI();
  const { phone, phoneHref, email } = profile.contact;
  const rows = [
    { Icon: MailIcon, label: t.profile.email, value: email, href: `mailto:${email}` },
    { Icon: PhoneIcon, label: t.profile.phone, value: phone, href: phoneHref },
  ];
  return (
    <ul className="flex flex-col gap-2">
      {rows.map(({ Icon, label, value, href }) => (
        <li key={href}>
          <a
            href={href}
            className="group flex items-center gap-3 rounded-2xl border border-line px-3 py-2.5 transition-colors duration-300 hover:border-lime hover:bg-lime hover:text-ink"
          >
            <Icon className="size-[18px] shrink-0" />
            <span className="min-w-0">
              <span className="block text-xs text-mute group-hover:text-ink/60">
                {label}
              </span>
              <span className="block truncate font-bold">{value}</span>
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}

function Socials() {
  return (
    <ul className="flex flex-col gap-2">
      {profile.socials.map((s) => {
        const Icon = socialIcon(s.name);
        return (
          <li key={s.name}>
            <a
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex w-fit items-center gap-2 font-bold"
            >
              <Icon className="size-4" />
              <span className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_2px] bg-bottom-left bg-no-repeat transition-[background-size] duration-500 group-hover:bg-[length:100%_2px]">
                {s.name}
              </span>
            </a>
          </li>
        );
      })}
    </ul>
  );
}

/** Full "About" section on the page. */
export function AboutSection() {
  const { t } = useUI();
  const a = t.about;
  return (
    <section id="about" className="scroll-mt-36 pt-20">
      <div className="grid gap-4 lg:grid-cols-[1.4fr_1fr]">
        <div data-reveal className="rounded-[28px] bg-card p-7 sm:p-10">
          <p className="flex items-center gap-2 text-sm font-bold tracking-widest text-mute uppercase">
            <SparkIcon className="size-3.5 text-fg" /> {a.eyebrow}
          </p>
          <h2 className="mt-4 text-4xl leading-[1.05] font-black tracking-tight sm:text-5xl">
            {a.headingA} <br className="hidden sm:block" />
            <span className="relative inline-block">
              <span className="absolute inset-x-[-4px] bottom-1 h-[38%] -skew-x-6 bg-lime dark:hidden" />
              <span className="relative dark:text-lime">{a.headingB}</span>
            </span>
          </h2>
          <div className="mt-8">
            <Bio />
          </div>
        </div>

        <div className="flex flex-col gap-4">
          <div
            data-reveal
            className="rounded-[28px] bg-ink p-7 text-white ring-line sm:p-8 dark:ring-1"
          >
            <p className="text-sm font-bold tracking-widest text-white/50 uppercase">
              {a.pricing}
            </p>
            <ul className="mt-4 divide-y divide-white/10">
              {t.profile.pricing.map((p) => (
                <li
                  key={p.label}
                  className="flex items-baseline justify-between gap-4 py-3"
                >
                  <span className="text-lg">{p.label}</span>
                  <span className="text-2xl font-black text-lime">{p.price}</span>
                </li>
              ))}
            </ul>
          </div>
          <div data-reveal className="grid flex-1 gap-6 rounded-[28px] bg-card p-7 sm:p-8">
            <div>
              <p className="mb-3 text-sm font-bold">{t.profile.languagesTitle}</p>
              <Languages />
            </div>
            <div>
              <p className="mb-3 text-sm font-bold">{t.profile.educationTitle}</p>
              <Education />
            </div>
            <div>
              <p className="mb-3 text-sm font-bold">{t.profile.contactTitle}</p>
              <Contact />
            </div>
            <div>
              <p className="mb-3 text-sm font-bold">{a.findMe}</p>
              <Socials />
            </div>
            <p className="text-sm text-mute">
              {profile.handle} · {t.profile.joined}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

/** VGen-style "About me" dialog opened from the profile sidebar. */
export function AboutModal() {
  const { t, aboutOpen, setAboutOpen } = useUI();
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!aboutOpen) return;
    lockScroll(true);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setAboutOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      lockScroll(false);
      window.removeEventListener("keydown", onKey);
    };
  }, [aboutOpen, setAboutOpen]);

  useGSAP(
    () => {
      if (!aboutOpen) return;
      gsap.from(root.current, { autoAlpha: 0, duration: 0.35 });
      gsap.from("[data-modal-panel]", {
        y: 50,
        scale: 0.95,
        duration: 0.8,
        ease: "expo.out",
      });
    },
    { scope: root, dependencies: [aboutOpen] },
  );

  if (!aboutOpen) return null;

  return (
    <div
      ref={root}
      role="dialog"
      aria-modal="true"
      aria-label={t.about.dialog}
      className="fixed inset-0 z-[100] grid place-items-center bg-ink/60 p-4 backdrop-blur-sm"
      onClick={(e) => e.target === e.currentTarget && setAboutOpen(false)}
    >
      <div
        data-modal-panel
        data-lenis-prevent
        className="max-h-[90vh] w-full max-w-[600px] overflow-y-auto rounded-[28px] bg-paper p-8 ring-line dark:ring-1"
      >
        <button
          type="button"
          onClick={() => setAboutOpen(false)}
          aria-label={t.about.close}
          className="-ml-2 grid size-10 place-items-center rounded-full transition hover:rotate-90 hover:bg-lime hover:text-ink"
        >
          <CloseIcon className="size-6" />
        </button>
        <div className="mt-4 flex items-center gap-4">
          <Image
            src={profile.avatar}
            alt=""
            width={64}
            height={64}
            className="size-16 rounded-full"
          />
          <div>
            <h2 className="text-4xl font-black tracking-tight">{profile.name}</h2>
            <p className="font-bold text-mute">
              {profile.handle} · {t.profile.joined}
            </p>
          </div>
        </div>
        <div className="mt-6">
          <Bio />
        </div>
        <hr className="my-6 border-line" />
        <p className="mb-3 text-sm font-bold">{t.profile.languagesTitle}</p>
        <Languages />
        <hr className="my-6 border-line" />
        <p className="mb-3 text-sm font-bold">{t.profile.educationTitle}</p>
        <Education />
        <hr className="my-6 border-line" />
        <p className="mb-3 text-sm font-bold">{t.profile.contactTitle}</p>
        <Contact />
        <hr className="my-6 border-line" />
        <Socials />
      </div>
    </div>
  );
}
