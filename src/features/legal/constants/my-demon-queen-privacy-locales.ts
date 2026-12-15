import type { Metadata } from "next";

import { siteConfig } from "@/constants/site";
import {
  type MyDemonQueenExtraLocale,
  myDemonQueenExtraPageCopy,
  myDemonQueenExtraPaths,
} from "@/features/legal/constants/my-demon-queen-privacy-extra";
import { myDemonQueenPrivacyLocalePaths } from "@/features/legal/constants/my-demon-queen-privacy-copy";
import type { LanguageOption, SiteLocale } from "@/types/site";

export type MyDemonQueenLocale = SiteLocale | MyDemonQueenExtraLocale;

const labels: Record<MyDemonQueenLocale, [string, string]> = {
  en: ["English", "EN"],
  ko: ["한국어", "KO"],
  ja: ["日本語", "JA"],
  "zh-TW": ["繁體中文", "ZH"],
  id: ["Bahasa Indonesia", "ID"],
};

export const myDemonQueenAllPaths: Record<MyDemonQueenLocale, string> = {
  ...myDemonQueenPrivacyLocalePaths,
  ...myDemonQueenExtraPaths,
};

export const myDemonQueenLanguageOptions: readonly LanguageOption[] = (
  Object.keys(labels) as MyDemonQueenLocale[]
).map((code) => ({
  code,
  label: labels[code][0],
  shortLabel: labels[code][1],
  path: myDemonQueenAllPaths[code],
}));

export const myDemonQueenAllAlternates = {
  ...myDemonQueenAllPaths,
  "x-default": myDemonQueenAllPaths.en,
};

export function createMyDemonQueenExtraMetadata(
  locale: MyDemonQueenExtraLocale,
): Metadata {
  const page = myDemonQueenExtraPageCopy[locale];
  const path = myDemonQueenExtraPaths[locale];
  const title = `${page.appName} ${page.pageTitle} | ${siteConfig.name}`;
  return {
    metadataBase: new URL(siteConfig.url),
    title,
    description: page.description,
    alternates: { canonical: path, languages: myDemonQueenAllAlternates },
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
