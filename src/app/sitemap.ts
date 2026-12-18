import type { MetadataRoute } from "next";

import { localizedRoutes, siteConfig } from "@/constants/site";
import {
  categoryPaths,
  postPaths,
  publishedPosts,
  usedCategories,
} from "@/features/blog/utils/posts";
import type { PublicLocale } from "@/types/site";

export const dynamic = "force-static";
const absolute = (path: string) => `${siteConfig.url}${path}`;

// 한 페이지의 언어별 주소를 모두 싣고, 각 항목에 같은 hreflang 묶음(x-default 포함)을 붙인다.
const entries = (
  paths: Record<PublicLocale, string>,
  lastModified?: string,
): MetadataRoute.Sitemap => {
  const languages: Record<string, string> = Object.fromEntries(
    Object.entries(paths).map(([code, path]) => [code, absolute(path)]),
  );
  languages["x-default"] = absolute(paths.en);
  return Object.values(paths).map((path) => ({
    url: absolute(path),
    ...(lastModified ? { lastModified } : {}),
    alternates: { languages },
  }));
};

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = Object.values(localizedRoutes)
    .filter((route) => route.indexable)
    .flatMap(({ paths }) => entries(paths));
  // 블로그 목록은 위 routes에 들어 있고, 글과 카테고리는 공개한 뒤에만 싣는다.
  if (!localizedRoutes.blog.indexable) return pages;
  return [
    ...pages,
    ...usedCategories().flatMap((id) => entries(categoryPaths(id))),
    ...publishedPosts.flatMap((post) =>
      entries(postPaths(post.slug), post.updatedAt ?? post.publishedAt),
    ),
  ];
}
