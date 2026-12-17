import type { PublicLocale } from "@/types/site";

export const themeConfig = {
  defaultTheme: "dark",
  storageKey: "berryfy-theme",
} as const;

export const themeToggleLabels: Record<PublicLocale, string> = {
  "zh-TW": "切換淺色或深色模式",
  id: "Ganti tema terang atau gelap",
  en: "Toggle color theme",
  ko: "색상 테마 전환",
  ja: "カラーテーマを切り替える",
};
