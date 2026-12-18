import { notFound } from "next/navigation";

import BlogPostPage from "@/features/blog/components/BlogPostPage";

import { createBlogPostMetadata } from "@/features/blog/utils/metadata";
import { findPost, publishedPosts } from "@/features/blog/utils/posts";
import { publicLocaleFromSlug, publicLocaleParams } from "@/lib/locale";

export const dynamicParams = false;

export function generateStaticParams() {
  return publicLocaleParams().flatMap(({ locale }) =>
    publishedPosts.map(({ slug }) => ({ locale, slug })),
  );
}

interface Props {
  params: Promise<{ locale: string; slug: string }>;
}

export async function generateMetadata({ params }: Props) {
  const { locale: slugLocale, slug } = await params;
  const locale = publicLocaleFromSlug(slugLocale);
  return locale ? createBlogPostMetadata(slug, locale) : {};
}

export default async function Page({ params }: Props) {
  const { locale: slugLocale, slug } = await params;
  const locale = publicLocaleFromSlug(slugLocale);
  const post = findPost(slug);
  if (!locale || locale === "en" || !post) notFound();
  return <BlogPostPage post={post} locale={locale} />;
}
