import type { PublicLocale } from "@/types/site";

// 홈에 보여 줄 블로그 최신 글 수. 3열 한 줄을 채운다.
export const latestPostCount = 3;

export const latestPostsCopy = {
  en: { label: "Blog", title: "Fresh from the blog.", action: "All posts" },
  ko: { label: "블로그", title: "블로그 새 글", action: "모든 글 보기" },
  ja: {
    label: "ブログ",
    title: "ブログの新着記事",
    action: "すべての記事を見る",
  },
  "zh-TW": { label: "部落格", title: "部落格最新文章", action: "查看所有文章" },
  id: {
    label: "Blog",
    title: "Tulisan terbaru di blog",
    action: "Lihat semua tulisan",
  },
} as const satisfies Record<
  PublicLocale,
  { label: string; title: string; action: string }
>;
