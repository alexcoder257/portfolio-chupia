"use client";

import Image from "next/image";
import { profile, VGEN_URL } from "@/data/profile";
import { scrollToTarget } from "@/lib/gsap";
import { useUI } from "./providers";
import {
  CapIcon,
  ChatIcon,
  CheckIcon,
  ChevronRight,
  GlobeIcon,
  MailIcon,
  PhoneIcon,
  socialIcon,
} from "./icons";

export function Banner() {
  const { t } = useUI();
  return (
    <div className="relative h-[260px] overflow-hidden bg-ink sm:h-[320px]">
      {/* Scrubbed by ScrollTrigger so the art drifts slower than the page. */}
      <div data-parallax className="absolute inset-x-0 -top-6 -bottom-24">
        <div data-intro="banner" className="relative size-full">
          <Image
            src={profile.banner}
            alt={t.profile.bannerAlt}
            fill
            priority
            sizes="100vw"
            className="object-cover object-[50%_30%]"
          />
        </div>
      </div>
      <div className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-black/45 to-transparent" />
    </div>
  );
}

export function ProfileCard() {
  const { t, setAboutOpen } = useUI();
  const p = t.profile;

  return (
    <div id="profile-card" className="relative z-10">
      <div
        data-intro="avatar"
        className="-mt-[120px] size-[160px] overflow-hidden rounded-full border-[5px] border-paper bg-paper shadow-[0_12px_40px_-12px_rgba(0,0,0,0.35)] transition-[border-color] duration-500 sm:size-[200px]"
      >
        <Image
          src={profile.avatar}
          alt={p.avatarAlt}
          width={200}
          height={200}
          priority
          className="size-full object-cover"
        />
      </div>

      <h1
        data-intro="name"
        className="mt-7 text-[2.6rem] leading-none font-black tracking-tight"
      >
        {profile.name}
      </h1>
      <p data-intro="fade" className="mt-2 text-mute">
        {profile.handle}
      </p>

      <div data-intro="fade" className="mt-5 flex items-center gap-2">
        <a
          href={VGEN_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="flex h-9 min-w-44 items-center justify-center rounded-full bg-fg px-5 text-sm font-bold text-paper transition-opacity duration-300 hover:opacity-85"
        >
          {p.follow}
        </a>
        <button
          type="button"
          onClick={() => scrollToTarget("#commissions")}
          aria-label={p.seeCommissions}
          className="grid size-9 place-items-center rounded-full bg-line/70 transition-colors duration-300 hover:bg-lime hover:text-ink"
        >
          <ChatIcon className="size-[18px]" />
        </button>
      </div>

      <div data-intro="fade" className="mt-9 max-w-[270px]">
        <p className="flex items-center gap-1.5 text-sm text-mute">
          <GlobeIcon className="size-3.5" /> {p.langCode}
        </p>
        <p className="mt-1.5 flex items-center gap-1.5 text-sm text-mute">
          <CapIcon className="size-3.5 shrink-0" /> {p.education}
        </p>
        <p className="mt-3 leading-relaxed text-fg/70">
          {p.intro}
          <br />
          {p.origin}
          <br />
          <span className="line-clamp-1">{p.story}</span>
        </p>
        <button
          type="button"
          onClick={() => setAboutOpen(true)}
          className="group mt-2 flex items-center gap-1 text-sm font-bold"
        >
          {p.aboutMe}
          <ChevronRight className="size-3.5 transition-transform duration-300 group-hover:translate-x-1" />
        </button>
      </div>

      <hr data-intro="fade" className="mt-4 max-w-[270px] border-line" />

      <ul data-intro="fade" className="mt-4 flex gap-1.5">
        <li>
          <a
            href={`mailto:${profile.contact.email}`}
            aria-label={`${p.email}: ${profile.contact.email}`}
            title={profile.contact.email}
            className="grid size-10 place-items-center rounded-full transition-colors duration-300 hover:bg-lime hover:text-ink"
          >
            <MailIcon className="size-[22px]" />
          </a>
        </li>
        <li>
          <a
            href={profile.contact.phoneHref}
            aria-label={`${p.phone}: ${profile.contact.phone}`}
            title={profile.contact.phone}
            className="grid size-10 place-items-center rounded-full transition-colors duration-300 hover:bg-lime hover:text-ink"
          >
            <PhoneIcon className="size-[21px]" />
          </a>
        </li>
        {profile.socials.map((s) => {
          const Icon = socialIcon(s.name);
          return (
            <li key={s.name}>
              <a
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.name}
                className="grid size-10 place-items-center rounded-full transition-colors duration-300 hover:bg-lime hover:text-ink"
              >
                <Icon className="size-[22px]" />
              </a>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export function StatusBar() {
  const { t } = useUI();
  return (
    <div
      data-intro="status"
      className="relative z-10 overflow-hidden rounded-[28px] shadow-[0_20px_50px_-20px_rgba(0,0,0,0.45)] lg:-mt-[72px]"
    >
      <p className="bg-ink/70 px-6 pt-3 pb-9 text-[15px] text-white backdrop-blur-md">
        {t.profile.notice}
      </p>
      <p className="relative -mt-6 flex items-center gap-3 rounded-[28px] bg-lime px-5 py-3 text-xl font-medium text-ink sm:text-[28px]">
        <CheckIcon className="size-6 shrink-0" />
        {t.profile.status}
        <span className="relative ml-auto flex size-3 shrink-0">
          <span className="absolute inline-flex size-full animate-ping rounded-full bg-ink/40" />
          <span className="relative inline-flex size-3 rounded-full bg-ink" />
        </span>
      </p>
    </div>
  );
}
