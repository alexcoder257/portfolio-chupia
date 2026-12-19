"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import { currencyFor, type Currency } from "@/data/profile";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";

type UIState = {
  lang: Locale;
  t: Dictionary;
  currency: Currency;
  setCurrency: (c: Currency) => void;
  aboutOpen: boolean;
  setAboutOpen: (open: boolean) => void;
};

const UIContext = createContext<UIState | null>(null);

export function Providers({
  lang,
  dict,
  children,
}: {
  lang: Locale;
  dict: Dictionary;
  children: ReactNode;
}) {
  const [currency, setCurrency] = useState<Currency>(currencyFor[lang]);
  const [aboutOpen, setAboutOpen] = useState(false);
  return (
    <UIContext.Provider
      value={{ lang, t: dict, currency, setCurrency, aboutOpen, setAboutOpen }}
    >
      {children}
    </UIContext.Provider>
  );
}

export function useUI() {
  const ctx = useContext(UIContext);
  if (!ctx) throw new Error("useUI must be used inside <Providers>");
  return ctx;
}
