import type { Metadata } from "next";

import { localizedRoutes, siteConfig } from "@/constants/site";
import { blogCopy, blogEyebrow } from "@/features/blog/constants/copy";
import { blogCategories } from "@/features/blog/constants/taxonomy";
import type { CategoryId } from "@/features/blog/types/blog";
import {
  blogIndexPaths,
  categoryPaths,
  findPost,
  loadPost,
  postPaths,
  publishedPosts,
  tagPaths,
} from "@/features/blog/utils/posts";
import { createSocialMetadata } from "@/lib/social-metadata";
import type { PublicLocale } from "@/types/site";

interface PageMetadataOptions {
  noindex?: boolean;
  locale: PublicLocale;
  paths: Record<PublicLocale, string>;
  title: string;
  description: string;
  image?: { url: string; width: number; height: number; alt: string };
}

// `localizedRoutes.blog.indexable`이 false인 동안(공개 전) 블로그 페이지는 noindex다.
// true로 바꾸면 noindex가 빠지고 사이트맵에도 글과 카테고리가 들어간다.
const createPageMetadata = ({
  locale,
  paths,
  title,
  description,
  image,
  noindex = false,
}: PageMetadataOptions): Metadata => ({
  metadataBase: new URL(siteConfig.url),
  title: { absolute: title },
  description,
  alternates: {
    canonical: paths[locale],
    languages: { ...paths, "x-default": paths.en },
  },
  ...(!localizedRoutes.blog.indexable
    ? { robots: { index: false, follow: false } }
    : noindex
      ? { robots: { index: false, follow: true } }
      : {}),
  ...createSocialMetadata({
    locale,
    path: paths[locale],
    title,
    description,
    image,
  }),
});

export const createBlogIndexMetadata = (
  locale: PublicLocale,
  category?: CategoryId,
) =>
  createPageMetadata({
    locale,
    paths: category ? categoryPaths(category) : blogIndexPaths,
    title: category
      ? `${blogCategories[category][locale]} | ${blogEyebrow} | ${siteConfig.name}`
      : `${blogCopy[locale].title} | ${blogEyebrow} | ${siteConfig.name}`,
    description: blogCopy[locale].description,
  });

// 태그 목록은 글 몇 편만 모인 얇은 페이지라 블로그를 공개한 뒤에도 noindex로 두고 사이트맵에서 뺀다.
// 링크는 따라가게(follow) 해서 글 수집에는 도움이 되게 한다.
export const createBlogTagMetadata = (locale: PublicLocale, tag: string) =>
  createPageMetadata({
    locale,
    paths: tagPaths(tag),
    title: `#${tag} | ${blogEyebrow} | ${siteConfig.name}`,
    description: blogCopy[locale].tagDescription(
      publishedPosts.filter((post) => post.tags.includes(tag)).length,
    ),
    noindex: true,
  });

export const createBlogPostMetadata = async (
  slug: string,
  locale: PublicLocale,
): Promise<Metadata> => {
  const post = findPost(slug);
  if (!post) return {};
  const { title, description, coverAlt } = (await loadPost(post, locale)).meta;
  const base = createPageMetadata({
    locale,
    paths: postPaths(slug),
    title: `${title} | ${siteConfig.name}`,
    description,
    // 썸네일을 지정한 글은 SNS 공유 이미지로도 쓴다.
    image: post.cover && {
      url: post.cover.src,
      width: post.cover.width,
      height: post.cover.height,
      alt: coverAlt ?? title,
    },
  });
  // 글은 article 형식으로 작성일·수정일·카테고리·태그를 함께 알린다.
  return {
    ...base,
    openGraph: {
      ...base.openGraph,
      type: "article",
      publishedTime: post.publishedAt,
      modifiedTime: post.updatedAt ?? post.publishedAt,
      section: blogCategories[post.category][locale],
      tags: [...post.tags],
    },
  };
};
