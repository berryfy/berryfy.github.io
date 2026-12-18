import { notFound } from "next/navigation";

import BlogIndexPage from "@/features/blog/components/BlogIndexPage";
import { createBlogIndexMetadata } from "@/features/blog/utils/metadata";
import { extraPages } from "@/features/blog/utils/posts";
import { publicLocaleFromSlug, publicLocaleParams } from "@/lib/locale";

export const dynamicParams = false;

export function generateStaticParams() {
  return publicLocaleParams().flatMap(({ locale }) =>
    extraPages({}).map((page) => ({ locale, page: String(page) })),
  );
}

interface Props {
  params: Promise<{ locale: string; page: string }>;
}

const findPage = (value: string) =>
  extraPages({}).find((page) => String(page) === value);

export async function generateMetadata({ params }: Props) {
  const { locale: slugLocale, page: slug } = await params;
  const locale = publicLocaleFromSlug(slugLocale);
  const page = findPage(slug);
  return locale && page ? createBlogIndexMetadata(locale, undefined, page) : {};
}

export default async function Page({ params }: Props) {
  const { locale: slugLocale, page: slug } = await params;
  const locale = publicLocaleFromSlug(slugLocale);
  const page = findPage(slug);
  if (!locale || locale === "en" || !page) notFound();
  return <BlogIndexPage locale={locale} page={page} />;
}
