import type { CategoryId, SeriesId } from "@/features/blog/types/blog";
import type { PublicLocale } from "@/types/site";

// 카테고리 id는 카테고리 목록 주소(`/blog/category/<id>/`)에만 쓰고 글 주소에는 넣지 않는다.
export const blogCategories = {
  "game-design": {
    en: "Game design",
    ko: "게임 디자인",
    ja: "ゲームデザイン",
    "zh-TW": "遊戲設計",
    id: "Desain game",
  },
  "dev-notes": {
    en: "Dev notes",
    ko: "개발 노트",
    ja: "開発ノート",
    "zh-TW": "開發筆記",
    id: "Catatan pengembangan",
  },
} as const satisfies Record<CategoryId, Record<PublicLocale, string>>;

export const blogSeries = {
  "game-design-101": {
    en: "Game design theory for game developers",
    ko: "게임 개발자를 위한 게임학 입문",
    ja: "ゲーム開発者のためのゲーム学入門",
    "zh-TW": "給遊戲開發者的遊戲學入門",
    id: "Belajar teori desain game untuk developer",
  },
} as const satisfies Record<SeriesId, Record<PublicLocale, string>>;
