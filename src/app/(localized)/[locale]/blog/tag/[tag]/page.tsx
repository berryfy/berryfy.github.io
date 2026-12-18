import { notFound } from "next/navigation";

import BlogIndexPage from "@/features/blog/components/BlogIndexPage";
import { createBlogTagMetadata } from "@/features/blog/utils/metadata";
import { findTag, tagSlug, usedTags } from "@/features/blog/utils/posts";
import { publicLocaleFromSlug, publicLocaleParams } from "@/lib/locale";

export const dynamicParams = false;

export function generateStaticParams() {
  return publicLocaleParams().flatMap(({ locale }) =>
    usedTags().map((tag) => ({ locale, tag: tagSlug(tag) })),
  );
}

interface Props {
  params: Promise<{ locale: string; tag: string }>;
}

export async function generateMetadata({ params }: Props) {
  const { locale: slugLocale, tag: slug } = await params;
  const locale = publicLocaleFromSlug(slugLocale);
  const tag = findTag(slug);
  return locale && tag ? createBlogTagMetadata(locale, tag) : {};
}

export default async function Page({ params }: Props) {
  const { locale: slugLocale, tag: slug } = await params;
  const locale = publicLocaleFromSlug(slugLocale);
  const tag = findTag(slug);
  if (!locale || locale === "en" || !tag) notFound();
  return <BlogIndexPage locale={locale} tag={tag} />;
}
