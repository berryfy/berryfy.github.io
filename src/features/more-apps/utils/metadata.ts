import type { Metadata } from "next";

import { siteConfig } from "@/constants/site";
import {
  moreAppsCopy,
  moreAppsLanguageAlternates,
  moreAppsLocalePaths,
} from "@/features/more-apps/constants/more-apps-copy";
import { createSocialMetadata } from "@/lib/social-metadata";
import type { PublicLocale } from "@/types/site";

export function createMoreAppsMetadata(locale: PublicLocale): Metadata {
  const copy = moreAppsCopy[locale];
  const canonical =
    locale === siteConfig.defaultLocale
      ? siteConfig.routes.moreApps
      : moreAppsLocalePaths[locale];

  const subject = {
    en: "Android apps and games on Google Play",
    ko: "안드로이드 앱과 게임 전체 목록",
    ja: "Androidアプリ・ゲーム一覧",
    "zh-TW": "Android 應用程式與遊戲一覽",
    id: "Daftar aplikasi dan game Android",
  }[locale];
  const title = `${subject} | ${siteConfig.name}`;

  return {
    metadataBase: new URL(siteConfig.url),
    title,
    description: copy.metaDescription,
    alternates: {
      canonical,
      languages: moreAppsLanguageAlternates,
    },
    robots: {
      index: true,
      follow: true,
    },
    ...createSocialMetadata({
      locale,
      path: canonical,
      title,
      description: copy.metaDescription,
    }),
  };
}
