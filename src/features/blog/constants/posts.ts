import type { BlogPost } from "@/features/blog/types/blog";

// 글을 추가하면 `src/content/blog/<slug>/`에 언어별 MDX 다섯 개를 두고 여기에 한 항목 추가한다.
// 순서는 상관없다. 목록은 발행 시각 내림차순으로 정렬한다.
const series = (order: number) => ({ id: "game-design-101", order }) as const;

export const blogPosts = [
  {
    slug: "mda-framework",
    category: "game-design",
    publishedAt: "2026-11-01T10:42:00+09:00",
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
    publishedAt: "2026-11-02T21:17:00+09:00",
    updatedAt: "2026-12-27T14:51:37+09:00",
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
    publishedAt: "2026-11-04T09:53:00+09:00",
    tags: ["Flow", "Difficulty", "Psychology", "Level design"],
    series: series(3),
    cover: { src: "/images/blog/flow-cover.webp", width: 1200, height: 630 },
  },
  {
    slug: "player-motivation",
    category: "game-design",
    publishedAt: "2026-11-05T22:36:00+09:00",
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
    publishedAt: "2026-11-07T11:08:00+09:00",
    updatedAt: "2026-12-26T10:19:17+09:00",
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
    publishedAt: "2026-11-09T20:24:00+09:00",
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
    publishedAt: "2026-11-10T13:47:00+09:00",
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
    publishedAt: "2026-11-12T22:11:00+09:00",
    tags: ["Onboarding", "Tutorial", "UX", "Level design", "Super Mario Bros."],
    series: series(8),
    cover: {
      src: "/images/blog/onboard-cover.webp",
      lightSrc: "/images/blog/onboard-cover-light.webp",
      width: 1200,
      height: 630,
    },
  },
  {
    slug: "game-economy",
    category: "game-design",
    publishedAt: "2026-11-14T10:29:00+09:00",
    tags: ["Economy", "Balance", "Monetization", "Spreadsheet"],
    series: series(9),
    cover: {
      src: "/images/blog/econ-cover.webp",
      lightSrc: "/images/blog/econ-cover-light.webp",
      width: 1200,
      height: 630,
    },
  },
  {
    slug: "playtesting-and-metrics",
    category: "game-design",
    publishedAt: "2026-11-15T19:56:00+09:00",
    tags: ["Playtesting", "Analytics", "Retention", "UX"],
    series: series(10),
    cover: {
      src: "/images/blog/tester-cover.webp",
      lightSrc: "/images/blog/tester-cover-light.webp",
      width: 1200,
      height: 630,
    },
  },
  {
    slug: "why-godot",
    cover: {
      src: "/images/blog/godot-cover.webp",
      lightSrc: "/images/blog/godot-cover-light.webp",
      width: 1200,
      height: 630,
    },
    category: "dev-notes",
    publishedAt: "2026-11-16T20:41:00+09:00",
    tags: ["Godot", "Unity", "Flutter", "Game engine", "Solo dev"],
  },
  {
    slug: "game-ui-ux",
    category: "game-design",
    publishedAt: "2026-12-20T21:34:00+09:00",
    tags: ["UI", "UX", "HUD", "Accessibility", "Mobile"],
  },
] as const satisfies readonly BlogPost[];
