import { readFile } from "node:fs/promises";
import path from "node:path";

import { localizedRoutes, publicLocales } from "@/constants/site";
import { blogPosts } from "@/features/blog/constants/posts";
import { blogCategories } from "@/features/blog/constants/taxonomy";
import type {
  BlogPost,
  CategoryId,
  LoadedPost,
  PostModule,
} from "@/features/blog/types/blog";
import { extractHeadings } from "@/features/blog/utils/headings";
import type { PublicLocale } from "@/types/site";

export const blogIndexPaths = localizedRoutes.blog.paths;

// 발행 시각이 지난 글만 빌드에 넣는다. 예약 글은 그 시각 뒤의 빌드에서 나타난다.
export const publishedPosts: readonly BlogPost[] = [...blogPosts]
  .filter((post) => Date.parse(post.publishedAt) <= Date.now())
  .sort((a, b) => Date.parse(b.publishedAt) - Date.parse(a.publishedAt));

export const findPost = (slug: string): BlogPost | undefined =>
  publishedPosts.find((post) => post.slug === slug);

export const usedCategories = (): CategoryId[] =>
  Object.keys(blogCategories).filter((id) =>
    publishedPosts.some((post) => post.category === id),
  ) as CategoryId[];

export const categoryPaths = (id: CategoryId): Record<PublicLocale, string> =>
  Object.fromEntries(
    publicLocales.map((locale) => [
      locale,
      `${blogIndexPaths[locale]}category/${id}/`,
    ]),
  ) as Record<PublicLocale, string>;

// 태그 주소. 영어 태그를 소문자와 하이픈으로 바꾼다(예: "Super Mario Bros." → "super-mario-bros").
export const tagSlug = (tag: string) =>
  tag
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

// 발행된 글에 붙은 태그를 이름순으로 돌려준다.
export const usedTags = (): string[] =>
  [...new Set(publishedPosts.flatMap((post) => post.tags))].sort((a, b) =>
    a.localeCompare(b),
  );

export const findTag = (slug: string) =>
  usedTags().find((tag) => tagSlug(tag) === slug);

export const tagPaths = (tag: string): Record<PublicLocale, string> =>
  Object.fromEntries(
    publicLocales.map((locale) => [
      locale,
      `${blogIndexPaths[locale]}tag/${tagSlug(tag)}/`,
    ]),
  ) as Record<PublicLocale, string>;

// 목록은 한 페이지에 6편씩 보여 준다(3열이면 2줄, 2열이면 3줄).
export const postsPerPage = 6;

export interface PostListFilter {
  category?: CategoryId;
  tag?: string;
}

export const filterPosts = ({ category, tag }: PostListFilter) =>
  publishedPosts.filter(
    (post) =>
      (!category || post.category === category) &&
      (!tag || post.tags.includes(tag)),
  );

export const pageCount = (filter: PostListFilter) =>
  Math.max(1, Math.ceil(filterPosts(filter).length / postsPerPage));

// 2쪽부터의 쪽 번호. 1쪽은 목록 기본 주소를 쓴다.
export const extraPages = (filter: PostListFilter) =>
  Array.from({ length: pageCount(filter) - 1 }, (_, index) => index + 2);

// 목록의 언어별 주소. 2쪽부터는 기본 주소 뒤에 `page/<n>/`을 붙인다.
export const listPaths = (
  { category, tag }: PostListFilter,
  page = 1,
): Record<PublicLocale, string> => {
  const base = tag
    ? tagPaths(tag)
    : category
      ? categoryPaths(category)
      : blogIndexPaths;
  return Object.fromEntries(
    publicLocales.map((locale) => [
      locale,
      page > 1 ? `${base[locale]}page/${page}/` : base[locale],
    ]),
  ) as Record<PublicLocale, string>;
};

// 같은 시리즈의 발행된 글을 순서대로 돌려준다.
export const seriesPosts = (post: BlogPost): BlogPost[] =>
  post.series
    ? publishedPosts
        .filter((item) => item.series?.id === post.series?.id)
        .sort((a, b) => (a.series?.order ?? 0) - (b.series?.order ?? 0))
    : [];

export const seriesTotal = (post: BlogPost) =>
  (blogPosts as readonly BlogPost[]).filter(
    (item) => item.series?.id === post.series?.id,
  ).length;

// 이전·다음 글. 시리즈 글은 시리즈 순서, 나머지는 발행 순서를 따른다.
export const adjacentPosts = (post: BlogPost) => {
  const list = post.series ? seriesPosts(post) : [...publishedPosts].reverse();
  const index = list.findIndex((item) => item.slug === post.slug);
  return { previous: list[index - 1], next: list[index + 1] };
};

export const postPaths = (slug: string): Record<PublicLocale, string> =>
  Object.fromEntries(
    publicLocales.map((locale) => [
      locale,
      `${blogIndexPaths[locale]}${slug}/`,
    ]),
  ) as Record<PublicLocale, string>;

const postFile = (slug: string, locale: PublicLocale) =>
  `${slug}/${locale.toLowerCase()}.mdx`;

// 정적 빌드 때 원문을 읽는다.
const readSource = (slug: string, locale: PublicLocale) =>
  readFile(
    path.join(process.cwd(), "src/content/blog", postFile(slug, locale)),
    "utf8",
  );

// 중국어·일본어는 글자 수, 나머지는 낱말 수로 읽는 시간을 어림한다.
const readingMinutes = (source: string, locale: PublicLocale) => {
  const text = source.replace(/^export const meta[\s\S]*?};\s*/m, "");
  const units =
    locale === "ja" || locale === "zh-TW"
      ? text.replace(/\s/g, "").length / 500
      : text.split(/\s+/).length / 230;
  return Math.max(1, Math.round(units));
};

export const loadPost = async (
  post: BlogPost,
  locale: PublicLocale,
): Promise<LoadedPost> => {
  const mod: PostModule = await import(
    `@/content/blog/${post.slug}/${locale.toLowerCase()}.mdx`
  );
  const source = await readSource(post.slug, locale);
  return {
    ...post,
    meta: mod.meta,
    Content: mod.default,
    minutes: readingMinutes(source, locale),
    headings: extractHeadings(source),
  };
};

// 날짜는 작성 기준 시간대(한국)로 표시한다.
export const formatPostDate = (date: string, locale: PublicLocale) =>
  new Intl.DateTimeFormat(locale, {
    dateStyle: "long",
    timeZone: "Asia/Seoul",
  }).format(new Date(date));

// 글 상세에서는 시·분까지 24시간제로 보여 준다.
export const formatPostDateTime = (date: string, locale: PublicLocale) =>
  new Intl.DateTimeFormat(locale, {
    dateStyle: "long",
    timeStyle: "short",
    hourCycle: "h23",
    timeZone: "Asia/Seoul",
  }).format(new Date(date));

export const isUpdated = (
  post: BlogPost,
): post is BlogPost & {
  updatedAt: string;
} =>
  Boolean(post.updatedAt) &&
  formatPostDate(post.updatedAt!, "en") !==
    formatPostDate(post.publishedAt, "en");
