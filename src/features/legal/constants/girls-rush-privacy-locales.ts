import type { Metadata } from "next";

import { siteConfig } from "@/constants/site";
import {
  type GirlsRushExtraLocale,
  girlsRushExtraPageCopy,
  girlsRushExtraPaths,
} from "@/features/legal/constants/girls-rush-privacy-extra";
import { girlsRushPrivacyLocalePaths } from "@/features/legal/constants/girls-rush-privacy-copy";
import type { LanguageOption, SiteLocale } from "@/types/site";

export type GirlsRushLocale = SiteLocale | GirlsRushExtraLocale;

const labels: Record<GirlsRushLocale, [string, string]> = {
  en: ["English", "EN"],
  ko: ["한국어", "KO"],
  ja: ["日本語", "JA"],
  "zh-TW": ["繁體中文", "ZH"],
  id: ["Bahasa Indonesia", "ID"],
};

export const girlsRushAllPaths: Record<GirlsRushLocale, string> = {
  ...girlsRushPrivacyLocalePaths,
  ...girlsRushExtraPaths,
};

export const girlsRushLanguageOptions: readonly LanguageOption[] = (
  Object.keys(labels) as GirlsRushLocale[]
).map((code) => ({
  code,
  label: labels[code][0],
  shortLabel: labels[code][1],
  path: girlsRushAllPaths[code],
}));

export const girlsRushAllAlternates = {
  ...girlsRushAllPaths,
  "x-default": girlsRushAllPaths.en,
};

export function createGirlsRushExtraMetadata(
  locale: GirlsRushExtraLocale,
): Metadata {
  const page = girlsRushExtraPageCopy[locale];
  const path = girlsRushExtraPaths[locale];
  const title = `${page.appName} ${page.pageTitle} | ${siteConfig.name}`;
  return {
    metadataBase: new URL(siteConfig.url),
    title,
    description: page.description,
    alternates: { canonical: path, languages: girlsRushAllAlternates },
    // 앱에서 링크로 여는 문서라 검색 결과에 노출하지 않는다.
    robots: { index: false, follow: false },
    openGraph: {
      type: "website",
      siteName: siteConfig.name,
      locale: page.openGraphLocale,
      url: path,
      title,
      description: page.description,
    },
  };
}
