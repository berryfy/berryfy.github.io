import { siteLocales, publicLocales } from "@/constants/site";
import type { SiteLocale } from "@/types/site";

export function isSiteLocale(value: string): value is SiteLocale {
  return siteLocales.some((locale) => locale === value);
}

export function publicLocaleFromSlug(slug: string) {
  return publicLocales.find((code) => code.toLowerCase() === slug);
}

export function publicLocaleParams(includeEnglish = false) {
  return publicLocales
    .filter((code) => includeEnglish || code !== "en")
    .map((code) => ({ locale: code.toLowerCase() }));
}
