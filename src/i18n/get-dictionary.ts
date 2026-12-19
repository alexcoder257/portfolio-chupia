import type { Locale } from "./config";
import { en, type Dictionary } from "./dictionaries/en";
import { vi } from "./dictionaries/vi";

const dictionaries: Record<Locale, Dictionary> = { en, vi };

export const getDictionary = (locale: Locale): Dictionary =>
  dictionaries[locale];

export type { Dictionary };
