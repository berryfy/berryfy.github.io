import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";

import BlogIndexPage from "@/features/blog/components/BlogIndexPage";
import BlogPostPage from "@/features/blog/components/BlogPostPage";
import {
  createBlogIndexMetadata,
  createBlogPostMetadata,
  createBlogTagMetadata,
} from "@/features/blog/utils/metadata";
import {
  extraPages,
  findPost,
  findTag,
  publishedPosts,
  tagSlug,
  usedCategories,
  usedTags,
} from "@/features/blog/utils/posts";
import { publicLocaleFromSlug, publicLocaleParams } from "@/lib/locale";
import type { PublicLocale } from "@/types/site";

type Params = Record<string, string>;

interface RouteSpec<Value> {
  /** 언어를 뺀 경로 값 목록. */
  params: () => Params[];
  /** 경로 값으로 페이지 내용을 찾는다. 없으면 404. */
  resolve: (params: Params) => Value | undefined;
  metadata: (
    locale: PublicLocale,
    value: Value,
  ) => Metadata | Promise<Metadata>;
  page: (locale: PublicLocale, value: Value) => ReactNode;
}

interface RouteProps {
  params: Promise<Params>;
}

// 정적 내보내기는 generateStaticParams가 빈 배열이면 빌드를 멈춘다.
// 목록이 비면 어떤 값과도 맞지 않는 자리 하나를 넘겨 그 주소를 404로 만든다.
const orPlaceholder = (list: Params[], keys: string[]) =>
  list.length > 0
    ? list
    : [
        Object.fromEntries(
          keys.map((key) => [
            key,
            key === "page" ? "2" : key === "locale" ? "ko" : "-",
          ]),
        ),
      ];

// 블로그 경로 하나를 영어(접두사 없음)와 나머지 언어(`[locale]`) 두 갈래로 만든다.
// 페이지 파일에서는 세그먼트 설정만 글자 그대로 두고 나머지를 다시 내보낸다.
//   const route = blogRoutes.category.en;
//   export const dynamicParams = false;
//   export const generateStaticParams = route.generateStaticParams;
//   export const generateMetadata = route.generateMetadata;
//   export default route.Page;
const defineRoute = <Value,>(keys: string[], spec: RouteSpec<Value>) => {
  const resolve = async (props: RouteProps, localized: boolean) => {
    const { locale: slug, ...rest } = await props.params;
    const locale = localized ? publicLocaleFromSlug(slug ?? "") : "en";
    const value = spec.resolve(rest);
    return locale && (!localized || locale !== "en") && value !== undefined
      ? { locale, value }
      : null;
  };
  const build = (localized: boolean) => ({
    generateStaticParams: () =>
      orPlaceholder(
        localized
          ? publicLocaleParams().flatMap(({ locale }) =>
              spec.params().map((params) => ({ locale, ...params })),
            )
          : spec.params(),
        localized ? ["locale", ...keys] : keys,
      ),
    generateMetadata: async (props: RouteProps) => {
      const found = await resolve(props, localized);
      return found ? spec.metadata(found.locale, found.value) : {};
    },
    Page: async (props: RouteProps) => {
      const found = await resolve(props, localized);
      if (!found) notFound();
      return spec.page(found.locale, found.value);
    },
  });
  return { en: build(false), localized: build(true) };
};

const findPage = (filter: Parameters<typeof extraPages>[0], value: string) =>
  extraPages(filter).find((page) => String(page) === value);

const findCategory = (value: string) =>
  usedCategories().find((id) => id === value);

export const blogRoutes = {
  indexPage: defineRoute(["page"], {
    params: () => extraPages({}).map((page) => ({ page: String(page) })),
    resolve: ({ page }) => findPage({}, page),
    metadata: (locale, page) =>
      createBlogIndexMetadata(locale, undefined, page),
    page: (locale, page) => <BlogIndexPage locale={locale} page={page} />,
  }),
  category: defineRoute(["category"], {
    params: () => usedCategories().map((category) => ({ category })),
    resolve: ({ category }) => findCategory(category),
    metadata: (locale, category) => createBlogIndexMetadata(locale, category),
    page: (locale, category) => (
      <BlogIndexPage locale={locale} category={category} />
    ),
  }),
  categoryPage: defineRoute(["category", "page"], {
    params: () =>
      usedCategories().flatMap((category) =>
        extraPages({ category }).map((page) => ({
          category,
          page: String(page),
        })),
      ),
    resolve: (params) => {
      const category = findCategory(params.category);
      const page = category && findPage({ category }, params.page);
      return category && page ? { category, page } : undefined;
    },
    metadata: (locale, { category, page }) =>
      createBlogIndexMetadata(locale, category, page),
    page: (locale, { category, page }) => (
      <BlogIndexPage locale={locale} category={category} page={page} />
    ),
  }),
  tag: defineRoute(["tag"], {
    params: () => usedTags().map((tag) => ({ tag: tagSlug(tag) })),
    resolve: ({ tag }) => findTag(tag),
    metadata: (locale, tag) => createBlogTagMetadata(locale, tag),
    page: (locale, tag) => <BlogIndexPage locale={locale} tag={tag} />,
  }),
  tagPage: defineRoute(["tag", "page"], {
    params: () =>
      usedTags().flatMap((tag) =>
        extraPages({ tag }).map((page) => ({
          tag: tagSlug(tag),
          page: String(page),
        })),
      ),
    resolve: (params) => {
      const tag = findTag(params.tag);
      const page = tag && findPage({ tag }, params.page);
      return tag && page ? { tag, page } : undefined;
    },
    metadata: (locale, { tag, page }) =>
      createBlogTagMetadata(locale, tag, page),
    page: (locale, { tag, page }) => (
      <BlogIndexPage locale={locale} tag={tag} page={page} />
    ),
  }),
  post: defineRoute(["slug"], {
    params: () => publishedPosts.map(({ slug }) => ({ slug })),
    resolve: ({ slug }) => findPost(slug),
    metadata: (locale, post) => createBlogPostMetadata(post.slug, locale),
    page: (locale, post) => <BlogPostPage post={post} locale={locale} />,
  }),
};
