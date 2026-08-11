import { messagesByLocale } from "@/lib/i18n/messages";

export const locales = ["en", "fa", "ar"] as const;
export type Locale = (typeof locales)[number];

export function isLocale(value: string): value is Locale {
  return locales.includes(value as Locale);
}

export const rtlLocales: Locale[] = ["fa", "ar"];

export type Service = {
  slug: string;
  title: string;
  short: string;
  overview: string;
};

// Static interface copy lives only in messages/{en,fa,ar}.json.
export const copyByLocale = messagesByLocale;
