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
      "想找個小遊戲放鬆一下，還是需要實用的小工具？來看看 berryfy 推出的 Android App。",
    appActionLabel: "前往 Google Play 查看",
    storeActionLabel: "在 Google Play 查看所有應用程式",
    availabilityNote: "可下載的應用程式會因所在地區和裝置而異。",
  },
  id: {
    title: "Aplikasi lain dari berryfy",
    metaDescription:
      "Cari game untuk bersantai atau alat praktis sehari-hari? Jelajahi aplikasi Android dari berryfy.",
    appActionLabel: "Lihat di Google Play",
    storeActionLabel: "Lihat semua aplikasi di Google Play",
    availabilityNote:
      "Ketersediaan aplikasi bergantung pada negara dan perangkatmu.",
  },
  en: {
    title: "More apps from berryfy",
    metaDescription:
      "Browse berryfy’s Android games, everyday tools, and K-pop fan apps.",
    appActionLabel: "View on Google Play",
    storeActionLabel: "See all our apps on Google Play",
    availabilityNote: "Availability may vary by country or device.",
  },
  ko: {
    title: "다른 앱도 만나보세요",
    metaDescription:
      "가볍게 즐기는 게임부터 생활에 유용한 도구와 K팝 팬 앱까지, berryfy의 안드로이드 앱을 둘러보세요.",
    appActionLabel: "Google Play에서 보기",
    storeActionLabel: "Google Play에서 모든 앱 보기",
    availabilityNote: "국가나 기기에 따라 일부 앱이 표시되지 않을 수 있습니다.",
  },
  ja: {
    title: "ほかのアプリもチェック",
    metaDescription:
      "気軽に遊べるゲームから便利なツール、推し活アプリまで、berryfyのAndroidアプリをご紹介します。",
    appActionLabel: "Google Playで見る",
    storeActionLabel: "Google Playですべてのアプリを見る",
    availabilityNote: "国や端末によって利用できないアプリがあります。",
  },
};
