import createMDX from "@next/mdx";
import type { NextConfig } from "next";

// `*.dev.tsx` 라우트(브랜드 실험실)는 `pnpm dev`에서만 열리고 정적 빌드에는 포함되지 않는다.
const isDev = process.env.NODE_ENV === "development";

const nextConfig: NextConfig = {
  output: "export",
  pageExtensions: isDev ? ["dev.tsx", "tsx", "ts"] : ["tsx", "ts"],
  experimental: {
    globalNotFound: true,
  },
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
};

// 블로그 글(`src/content/blog/**/*.mdx`)은 라우트가 아니라 import로만 쓴다.
// Turbopack에서는 플러그인을 문자열 이름과 직렬화할 수 있는 옵션으로 넘긴다. GFM은 표·취소선·각주·체크 목록을 켠다.
const withMDX = createMDX({
  options: {
    remarkPlugins: ["remark-gfm"],
    // 코드 블록은 빌드할 때 색을 입힌다. 밝은·어두운 테마 색을 CSS 변수로 함께 넣고 globals.css에서 고른다.
    rehypePlugins: [
      [
        "@shikijs/rehype",
        {
          themes: { light: "github-light", dark: "github-dark" },
          defaultColor: false,
          addLanguageClass: true,
        },
      ],
    ],
  },
});

export default withMDX(nextConfig);
