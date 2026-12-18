import type { BlogPost } from "@/features/blog/types/blog";

// 글을 추가하면 `src/content/blog/<slug>/`에 언어별 MDX 다섯 개를 두고 여기에 한 항목 추가한다.
// 순서는 상관없다. 목록은 발행 시각 내림차순으로 정렬한다.
const series = (order: number) => ({ id: "game-design-101", order }) as const;

export const blogPosts = [
  {
    slug: "mda-framework",
    category: "game-design",
    publishedAt: "2026-12-01T10:57:00+09:00",
    tags: ["MDA", "Game design", "Aesthetics", "Player experience"],
    series: series(1),
    cover: {
      src: "/images/blog/mda-cover.webp",
      width: 1200,
      height: 630,
    },
  },
  {
    slug: "core-loop",
    category: "game-design",
    publishedAt: "2026-12-03T11:09:00+09:00",
    tags: ["Core loop", "Game design", "Retention", "Stardew Valley"],
    series: series(2),
    cover: {
      src: "/images/blog/core-loop-cover.webp",
      width: 1200,
      height: 630,
    },
  },
  {
    slug: "flow-and-difficulty",
    category: "game-design",
    publishedAt: "2026-12-05T11:12:00+09:00",
    tags: ["Flow", "Difficulty", "Psychology", "Level design"],
    series: series(3),
    cover: { src: "/images/blog/flow-cover.webp", width: 1200, height: 630 },
  },
  {
    slug: "player-motivation",
    category: "game-design",
    publishedAt: "2026-12-07T10:04:00+09:00",
    tags: ["Motivation", "SDT", "Psychology", "Player types", "Retention"],
    series: series(4),
    cover: {
      src: "/images/blog/sdt-cover.webp",
      lightSrc: "/images/blog/sdt-cover-light.webp",
      width: 1200,
      height: 630,
    },
  },
  {
    slug: "meaningful-choices",
    category: "game-design",
    publishedAt: "2026-12-09T22:59:00+09:00",
    tags: ["Decisions", "Game design", "Trade-offs", "Balance"],
    series: series(5),
    cover: {
      src: "/images/blog/choice-cover.webp",
      lightSrc: "/images/blog/choice-cover-light.webp",
      width: 1200,
      height: 630,
    },
  },
  {
    slug: "game-feel",
    category: "game-design",
    publishedAt: "2026-12-11T09:14:00+09:00",
    tags: ["Game feel", "Juice", "Feedback", "Polish", "Accessibility"],
    series: series(6),
    cover: {
      src: "/images/blog/feel-cover.webp",
      lightSrc: "/images/blog/feel-cover-light.webp",
      width: 1200,
      height: 630,
    },
  },
  {
    slug: "rewards-and-motivation",
    category: "game-design",
    publishedAt: "2026-12-13T10:20:00+09:00",
    tags: ["Rewards", "Ethics", "Psychology", "Dark patterns", "Monetization"],
    series: series(7),
    cover: {
      src: "/images/blog/reward-cover.webp",
      lightSrc: "/images/blog/reward-cover-light.webp",
      width: 1200,
      height: 630,
    },
  },
  {
    slug: "onboarding",
    category: "game-design",
    publishedAt: "2026-12-15T22:02:00+09:00",
    tags: ["Onboarding", "Tutorial", "UX", "Level design", "Super Mario Bros."],
    series: series(8),
  },
  {
    slug: "game-economy",
    category: "game-design",
    publishedAt: "2026-12-17T21:29:00+09:00",
    tags: ["Economy", "Balance", "Monetization", "Spreadsheet"],
    series: series(9),
  },
  {
    slug: "playtesting-and-metrics",
    category: "game-design",
    publishedAt: "2026-12-19T21:11:00+09:00",
    tags: ["Playtesting", "Analytics", "Retention", "UX"],
    series: series(10),
  },
] as const satisfies readonly BlogPost[];
