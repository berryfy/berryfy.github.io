import type { Metadata } from "next";

import {
  languageAlternates,
  localeDetails,
  siteConfig,
} from "@/constants/site";
import type { SiteCopy } from "@/features/home/types/home";
import { createSocialMetadata } from "@/lib/social-metadata";
import type { PublicLocale } from "@/types/site";

export function createHomeMetadata(
  locale: PublicLocale,
  copy: SiteCopy,
): Metadata {
  const subject = {
    en: "Mobile games, everyday tools and K-pop fan apps",
    ko: "베리파이 모바일 게임과 생활 앱, K팝 팬 앱",
    ja: "スマホゲーム・便利ツール・推し活アプリ",
    "zh-TW": "手機遊戲、生活小工具與追星 App",
    id: "Game mobile, aplikasi praktis, dan aplikasi penggemar K-pop",
  }[locale];
  const title = `${siteConfig.name} — ${subject}`;

  return {
    metadataBase: new URL(siteConfig.url),
    title: { absolute: title },
    description: copy.description,
    alternates: {
      canonical: localeDetails[locale].path,
      languages: languageAlternates,
    },
    ...createSocialMetadata({
      locale,
      path: localeDetails[locale].path,
      title,
      description: copy.description,
    }),
  };
}
