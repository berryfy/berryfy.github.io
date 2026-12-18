import type { MDXContent } from "mdx/types";

import type { PostHeading } from "@/features/blog/utils/headings";

// 글 파일(`src/content/blog/<slug>/<locale>.mdx`)이 `export const meta`로 내보내는 값.
export interface PostMeta {
  title: string;
  description: string;
  // 썸네일 대체 글. 썸네일을 지정한 글에만 쓴다.
  coverAlt?: string;
}

export interface PostModule {
  default: MDXContent;
  meta: PostMeta;
}

// 언어와 상관없이 같은 값은 목록 한 곳에서 관리한다.
// 썸네일은 SNS 공유 이미지와 같은 1200×630 비율로 만든다. 글자가 없는 이미지를 쓰면 모든 언어에 함께 쓸 수 있다.
export interface PostCoverCredit {
  author: string;
  source: string;
  url: string;
  // "public-domain"은 언어별 문구로 바꿔 보여 주고, 그 밖의 값(예: "CC BY 4.0")은 그대로 보여 준다.
  license: string;
}

export interface PostCover {
  lightSrc?: string;
  src: string;
  width: number;
  height: number;
  // 외부 이미지를 썼을 때의 출처. 본문에 같은 이미지를 넣을 때 `<Figure credit>`에도 같은 값을 쓴다.
  credit?: PostCoverCredit;
}

export type CategoryId = "game-design" | "dev-notes";
export type SeriesId = "game-design-101";

// 주소에는 slug만 쓴다. 카테고리·시리즈는 바뀌어도 글 주소가 그대로다.
// 날짜는 시간대를 붙인 ISO 8601(`2026-12-01T10:57:00+09:00`)로 쓴다. 발행 시각이 지나야 빌드에 포함된다.
export interface BlogPost {
  slug: string;
  category: CategoryId;
  publishedAt: string;
  updatedAt?: string;
  tags: readonly string[];
  series?: { id: SeriesId; order: number };
  cover?: PostCover;
}

export interface LoadedPost extends BlogPost {
  meta: PostMeta;
  Content: MDXContent;
  minutes: number;
  headings: PostHeading[];
}
