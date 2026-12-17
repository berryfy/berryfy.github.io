import { localizedRoutes } from "@/constants/site";
import type { MoreAppsPageCopy } from "@/features/more-apps/types/more-apps";
import type { PublicLocale } from "@/types/site";

export const moreAppsLocalePaths = localizedRoutes.moreApps.paths;
export const moreAppsLanguageAlternates = {
  ...moreAppsLocalePaths,
  "x-default": moreAppsLocalePaths.en,
};

export const moreAppsCopy: Record<PublicLocale, MoreAppsPageCopy> = {
  "zh-TW": {
    title: "看看我們的其他作品",
    metaDescription:
      "想找款小遊戲，或是日常用得上的工具？來看看 berryfy 的 Android 應用程式。",
    appActionLabel: "前往 Google Play 查看",
    storeActionLabel: "在 Google Play 查看所有應用程式",
    availabilityNote: "可下載的應用程式會因所在地區和裝置而異。",
  },
  id: {
    title: "Coba juga aplikasi lainnya",
    metaDescription:
      "Cari game untuk bersantai atau alat praktis sehari-hari? Jelajahi aplikasi Android dari berryfy.",
    appActionLabel: "Lihat di Google Play",
    storeActionLabel: "Lihat semua aplikasi di Google Play",
    availabilityNote:
      "Ketersediaan aplikasi bergantung pada negara dan perangkatmu.",
  },
  en: {
    title: "More apps to enjoy",
    metaDescription:
      "Simple tools and games made for everyday moments. Find something new for your Android device.",
    appActionLabel: "View on Google Play",
    storeActionLabel: "See every app on Google Play",
    availabilityNote: "Availability may vary by country or device.",
  },
  ko: {
    title: "다른 앱도 만나보세요",
    metaDescription:
      "일상의 작은 순간을 위한 도구와 게임을 만듭니다. Android에서 새로운 앱을 찾아보세요.",
    appActionLabel: "Google Play에서 보기",
    storeActionLabel: "Google Play에서 모든 앱 보기",
    availabilityNote: "국가나 기기에 따라 일부 앱이 표시되지 않을 수 있습니다.",
  },
  ja: {
    title: "ほかのアプリもどうぞ",
    metaDescription:
      "毎日の小さな時間に寄り添うツールとゲーム。Androidで新しいアプリを見つけてください。",
    appActionLabel: "Google Playで見る",
    storeActionLabel: "Google Playですべてのアプリを見る",
    availabilityNote: "国や端末によって利用できないアプリがあります。",
  },
};
