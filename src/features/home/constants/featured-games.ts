import type { PublicLocale } from "@/types/site";

export const featuredGamesCopy = {
  "zh-TW": {
    label: "精選遊戲",
    title: "今天想玩哪一款？",
    action: "查看遊戲介紹",
    more: "查看更多遊戲",
    pageTitle: "所有遊戲",
    pageDescription:
      "berryfy 的每一款遊戲都在這裡。從藥水分類謎題到殭屍塔防，找找看今天想玩哪一款。",
  },
  id: {
    label: "Game pilihan",
    title: "Hari ini mau main apa?",
    action: "Lihat detail game",
    more: "Lihat game lainnya",
    pageTitle: "Semua game",
    pageDescription:
      "Semua game buatan berryfy ada di sini, dari puzzle ramuan sampai tower defense zombi. Mau main yang mana hari ini?",
  },
  en: {
    label: "Featured",
    title: "Find your next favorite.",
    action: "Explore the game",
    more: "More games",
    pageTitle: "All games",
    pageDescription:
      "Every berryfy game in one place, from potion-sorting puzzles to zombie tower defense. Which one will you try today?",
  },
  ko: {
    label: "추천 게임",
    title: "오늘은 이 게임 어때요?",
    action: "게임 알아보기",
    more: "게임 더 보기",
    pageTitle: "모든 게임",
    pageDescription:
      "포션 색깔 퍼즐부터 좀비 디펜스까지, berryfy가 만든 게임을 한곳에 모았어요. 오늘은 어떤 게임을 해 볼까요?",
  },
  ja: {
    label: "おすすめ",
    title: "今日はどのゲームで遊ぶ？",
    action: "ゲームを詳しく見る",
    more: "ほかのゲームも見る",
    pageTitle: "すべてのゲーム",
    pageDescription:
      "ポーションの色分けパズルからゾンビのタワーディフェンスまで、berryfyのゲームをまとめました。今日はどれで遊ぶ？",
  },
} as const satisfies Record<
  PublicLocale,
  {
    label: string;
    title: string;
    action: string;
    more: string;
    pageTitle: string;
    pageDescription: string;
  }
>;
