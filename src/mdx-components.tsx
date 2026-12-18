import type { MDXComponents } from "mdx/types";

// App Router에서 @next/mdx가 요구하는 파일. 블로그 서식은 `features/blog`의 컴포넌트 맵을 글마다 넘긴다.
export function useMDXComponents(): MDXComponents {
  return {};
}
