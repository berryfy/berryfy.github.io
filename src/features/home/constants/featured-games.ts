import type { PublicLocale } from "@/types/site";

export const featuredGamesCopy = {
  "zh-TW": {
    label: "精選遊戲",
    title: "今天想玩哪一款？",
    action: "查看遊戲介紹",
    more: "查看更多遊戲",
  },
  id: {
    label: "Game pilihan",
    title: "Hari ini mau main apa?",
    action: "Lihat detail game",
    more: "Lihat game lainnya",
  },
  en: {
    label: "Featured",
    title: "Find your next favorite.",
    action: "Explore the game",
    more: "More games",
  },
  ko: {
    label: "추천 게임",
    title: "오늘은 이 게임 어때요?",
    action: "게임 알아보기",
    more: "게임 더 보기",
  },
  ja: {
    label: "おすすめ",
    title: "今日はどのゲームで遊ぶ？",
    action: "ゲームを詳しく見る",
    more: "ほかのゲームも見る",
  },
} as const satisfies Record<
  PublicLocale,
  { label: string; title: string; action: string; more: string }
>;
