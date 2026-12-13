import type { Metadata } from "next";

import { siteConfig } from "@/constants/site";
import {
  type VtuberIdolExtraLocale,
  vtuberIdolExtraPageCopy,
  vtuberIdolExtraPaths,
} from "@/features/legal/constants/vtuber-idol-privacy-extra";
import { vtuberIdolPrivacy } from "@/features/legal/constants/vtuber-idol-privacy";
import { vtuberIdolPrivacyLocalePaths } from "@/features/legal/constants/vtuber-idol-privacy-copy";
import type { LanguageOption, SiteLocale } from "@/types/site";

export type VtuberIdolLocale = SiteLocale | VtuberIdolExtraLocale;

const labels: Record<VtuberIdolLocale, [string, string]> = {
  en: ["English", "EN"],
  ko: ["한국어", "KO"],
  ja: ["日本語", "JA"],
  "zh-TW": ["繁體中文", "ZH"],
  id: ["Bahasa Indonesia", "ID"],
};

export const vtuberIdolAllPaths: Record<VtuberIdolLocale, string> = {
  ...vtuberIdolPrivacyLocalePaths,
  ...vtuberIdolExtraPaths,
};

export const vtuberIdolLanguageOptions: readonly LanguageOption[] = (
  Object.keys(labels) as VtuberIdolLocale[]
).map((code) => ({
  code,
  label: labels[code][0],
  shortLabel: labels[code][1],
  path: vtuberIdolAllPaths[code],
}));

export const vtuberIdolAllAlternates = {
  ...vtuberIdolAllPaths,
  "x-default": vtuberIdolAllPaths.en,
};

export function createVtuberIdolExtraMetadata(
  locale: VtuberIdolExtraLocale,
): Metadata {
  const page = vtuberIdolExtraPageCopy[locale];
  const path = vtuberIdolExtraPaths[locale];
  const title = `${vtuberIdolPrivacy.appName} ${page.pageTitle} | ${siteConfig.name}`;
  return {
    metadataBase: new URL(siteConfig.url),
    title,
    description: page.description,
    alternates: { canonical: path, languages: vtuberIdolAllAlternates },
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
