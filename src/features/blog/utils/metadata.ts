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
} from "@/features/blog/utils/posts";
import { createSocialMetadata } from "@/lib/social-metadata";
import type { PublicLocale } from "@/types/site";

interface PageMetadataOptions {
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
}: PageMetadataOptions): Metadata => ({
  metadataBase: new URL(siteConfig.url),
  title: { absolute: title },
  description,
  alternates: {
    canonical: paths[locale],
    languages: { ...paths, "x-default": paths.en },
  },
  ...(localizedRoutes.blog.indexable
    ? {}
    : { robots: { index: false, follow: false } }),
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
