import type { PublicLocale } from "@/types/site";

export const featuredGamesCopy = {
  "zh-TW": {
    label: "精選遊戲",
    title: "今天想玩哪一款？",
    action: "認識這款遊戲",
  },
  id: {
    label: "Game pilihan",
    title: "Hari ini mau main apa?",
    action: "Lihat detail game",
  },
  en: {
    label: "Featured",
    title: "Find your next favorite.",
    action: "Explore the game",
  },
  ko: {
    label: "추천 작품",
    title: "오늘은 이 게임 어때요?",
    action: "게임 알아보기",
  },
  ja: {
    label: "おすすめ",
    title: "次は、こんなゲームはいかが？",
    action: "ゲームを詳しく見る",
  },
} as const satisfies Record<
  PublicLocale,
  { label: string; title: string; action: string }
>;
