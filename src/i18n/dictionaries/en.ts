import type { ServiceId } from "@/data/profile";

const sharedDetails = [
  "High-resolution PNG/JPG file",
  "Personal, non-commercial use (commercial use available as an add-on)",
];

const sharedAddons = [
  "Complex / highly detailed character + weapons or props: +50k–300k VND (approx. +$2–$12)",
  "Background: available on request, quoted based on your needs",
  "Commercial use: 4x the base price",
  "Private commission (not posted publicly): please let me know beforehand",
];

const refNote =
  "Please provide a fully detailed character reference — no vague references or text-only descriptions";
const tosNote = "Please read my Terms of Service before requesting";
const painted =
  "Fully rendered / painted style, with a focus on color, atmosphere and visual storytelling";

export const en = {
  meta: {
    title: "Chupia — Semi-realistic Illustration Artist · Commissions Open",
    description:
      "Vietnamese digital artist (Vietnam University of Fine Arts) painting fully rendered semi-realistic illustrations. Commissions open: headshot $45, half body $60, full body from $70.",
    ogTitle: "Chupia — Semi-realistic Illustration · Commissions Open",
    ogDescription:
      "Fully rendered characters and scenes with a focus on color and atmosphere. Headshot $45 · Half body $60 · Full body $70–100 · Chibi.",
    ogAlt: "Water Spirit by Chupia — available for new projects",
  },
  header: {
    backToTop: "Back to top",
    copyHandle: "Copy handle",
    copied: "Copied!",
    currency: "Currency",
    language: "Language",
    commissionMe: "Commission me",
    toDark: "Switch to dark mode",
    toLight: "Switch to light mode",
  },
  profile: {
    bannerAlt: "Water Spirit — banner artwork by Chupia",
    avatarAlt: "Chupia's avatar",
    follow: "Follow on VGen",
    seeCommissions: "See commissions",
    langCode: "VI",
    intro:
      "Hi, I'm Chupia! I'm a digital artist specializing in semi-realistic full illustrations.",
    origin: "Vietnamese artist 🇻🇳",
    story:
      "I bring characters and scenes to life through fully rendered artwork, with a focus on color, atmosphere, and visual storytelling.",
    aboutMe: "About me",
    notice: "Please commission or follow to help me get Verified on VGen ~",
    status: "Available for new projects",
    joined: "Joined Nov 2026",
    pricingTitle: "Commission pricing (USD)",
    pricing: [
      { label: "Headshot", price: "$45", note: "" },
      { label: "Half body", price: "$60", note: "" },
      { label: "Full body", price: "$70–100", note: "depending on complexity" },
    ],
    altHandles: "@chupia or @Totenbito",
    languages: [{ name: "Vietnamese", level: "Fluent" }],
    languagesTitle: "Languages",
    educationTitle: "Education",
    education: "Vietnam University of Fine Arts",
    contactTitle: "Contact",
    phone: "Phone",
    email: "Email",
  },
  tabs: {
    aria: "Sections",
    commissions: "Commissions",
    portfolio: "Portfolio",
    about: "About",
  },
  commissions: {
    from: "From",
    showDetails: "Includes & details",
    hideDetails: "Hide details",
    includes: "Includes",
    details: "Details",
    addons: "Add-ons",
    important: "Important",
    startRequest: "Start request",
    message: "Message Chupia on VGen",
    prevImage: "Previous image",
    nextImage: "Next image",
    showImage: "Show image {n}",
    sampleAlt: "{title} — sample {n}",
    slotsFew: "Only {n} slots left",
    slotsMany: "{n} slots left",
    services: {
      "full-body": {
        title: "Semi-realistic Full Body Illustration",
        includes: [
          "One semi-realistic full body illustration of one character",
          painted,
        ],
        details: sharedDetails,
        addons: sharedAddons,
        important: [
          "Base price $70, up to $100 depending on complexity — the final price will be confirmed in my proposal",
          refNote,
          tosNote,
        ],
      },
      "half-body": {
        title: "Semi-realistic Half Body Illustration",
        includes: [
          "One semi-realistic half body illustration of one character",
          painted,
        ],
        details: sharedDetails,
        addons: sharedAddons,
        important: [
          "Base price $60 — the final price will be confirmed in my proposal",
          refNote,
          tosNote,
        ],
      },
      headshot: {
        title: "Semi-realistic Headshot",
        includes: [
          "One semi-realistic headshot (head and shoulders) of one character",
          painted,
        ],
        details: sharedDetails,
        addons: sharedAddons,
        important: [
          "Base price $45 — the final price will be confirmed in my proposal",
          refNote,
          tosNote,
        ],
      },
      chibi: {
        title: "Chibi",
        includes: [
          "1x colored",
          "PNG files high resolution",
          "Canvas size 2000×2000",
          "Personal use only",
        ],
        details: [] as string[],
        addons: ["Chibi"],
        important: [] as string[],
      },
    } satisfies Record<
      ServiceId,
      {
        title: string;
        includes: string[];
        details: string[];
        addons: string[];
        important: string[];
      }
    >,
  },
  portfolio: {
    all: "All",
    works: "{n} works",
    view: "View artwork",
    open: "Open {title}",
  },
  lightbox: {
    close: "Close",
    prev: "Previous artwork",
    next: "Next artwork",
    image: "Image {n}",
  },
  about: {
    eyebrow: "About me",
    headingA: "Characters & scenes,",
    headingB: "fully rendered.",
    pricing: "Pricing",
    findMe: "Find me",
    dialog: "About Chupia",
    close: "Close",
  },
  footer: {
    marquee: [
      "Available for new projects",
      "Commissions open",
      "Semi-realistic illustration",
    ],
    eyebrow: "Let's create something",
    heading: "Bring your character to life.",
    request: "Request on VGen",
    seePortfolio: "See portfolio",
    rights: "All artwork belongs to the artist.",
    backToTop: "Back to top ↑",
  },
};

export type Dictionary = typeof en;
