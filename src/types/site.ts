export type SiteLocale = "en" | "ko" | "ja";

export type PublicLocale = SiteLocale | "zh-TW" | "id";
export type LanguagePaths = Record<SiteLocale, string> &
  Partial<Record<PublicLocale, string>>;

export interface LanguageOption {
  code: string;
  label: string;
  shortLabel: string;
  path: string;
}
