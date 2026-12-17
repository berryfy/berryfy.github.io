import type { SiteLocale } from "@/types/site";
import { gameLocalePaths, localizedRoutes } from "@/constants/site";

export const lulu = {
  id: "lulus-potion-shop",
  trailerId: "GxLWM68EXWQ",
  paths: gameLocalePaths,
  name: "Lulu’s Potion Shop",
  image: () => "/images/games/lulus_potion_shop.webp",
  prefix: "lulu",
  width: 1795,
  height: 876,
  storeUrl:
    "https://play.google.com/store/apps/details?id=com.berryfy.potion_sort_quest",
  copy: {
    en: {
      category: "Cozy puzzle · Android",
      tagline: "Mix potions. Make friends. Settle in.",
      description:
        "Help apprentice witch Lulu fill potion orders and get to know the customers who keep coming back.",
      imageAlt:
        "Lulu, her friends and Mochi the cat sharing a lively afternoon in the potion shop",
    },
    ko: {
      category: "포션 정렬 퍼즐 · Android",
      tagline: "어서 오세요, 루루의 포션 가게예요.",
      description:
        "같은 색 포션을 모아 주문을 완성해요. 손님들과 수다도 떨고, 작은 가게도 조금씩 키워 보세요.",
      imageAlt:
        "포션 가게에서 루루와 친구들, 고양이 모치가 함께 보내는 활기찬 오후",
    },
    ja: {
      category: "色分けパズル · Android",
      tagline: "ルルのポーション屋さんへようこそ。",
      description:
        "同じ色のポーションを集めて注文を完成。常連さんとのおしゃべりを楽しみながら、お店を少しずつ育てましょう。",
      imageAlt:
        "ポーション屋さんでルルと仲間たち、猫のモチが過ごすにぎやかな午後",
    },
  },
} as const;

export const queen = {
  id: "my-demon-queen",
  paths: localizedRoutes.myDemonQueen.paths,
  name: "My Demon Queen",
  prefix: "queen",
  image: (locale: SiteLocale) => `/images/games/queen-feature-${locale}.webp`,
  width: 1024,
  height: 500,
  storeUrl: null,
  trailerId: null,
  copy: {
    en: {
      category: "Idle clicker · Android",
      tagline: "The Demon Queen has moved in.",
      description:
        "Tap for mana, raise a tiny army of pets and help the queen pick out an outfit for the day.",
      imageAlt:
        "The Demon Queen with a purple slime and a baby dragon on a moonlit balcony",
    },
    ko: {
      category: "방치형 클리커 · Android",
      tagline: "우리 집에 마왕님이 이사 왔어요.",
      description:
        "톡톡 눌러 마력을 모으고, 꼬마 펫들을 키워 보세요. 오늘 마왕님이 입을 옷도 골라 주세요.",
      imageAlt: "달빛 발코니에서 보라색 슬라임, 아기 용과 함께 있는 마왕님",
    },
    ja: {
      category: "放置系クリッカー · Android",
      tagline: "うちに魔王様がやってきた。",
      description:
        "タップで魔力を集めて、小さなペットたちを育てよう。魔王様の今日のコーデも決めてあげてね。",
      imageAlt:
        "月明かりのバルコニーで紫のスライムと小さなドラゴンに囲まれた魔王様",
    },
  },
} as const;

export const featuredGames = [lulu, queen] as const;
export type FeaturedGame = (typeof featuredGames)[number];
export const comingSoon = {
  en: "Coming soon to Google Play",
  ko: "Google Play 출시 예정",
  ja: "Google Play で近日公開",
};
