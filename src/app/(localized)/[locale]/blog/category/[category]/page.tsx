import { notFound } from "next/navigation";

import BlogIndexPage from "@/features/blog/components/BlogIndexPage";
import { createBlogIndexMetadata } from "@/features/blog/utils/metadata";
import { usedCategories } from "@/features/blog/utils/posts";
import { publicLocaleFromSlug, publicLocaleParams } from "@/lib/locale";

export const dynamicParams = false;

export function generateStaticParams() {
  return publicLocaleParams().flatMap(({ locale }) =>
    usedCategories().map((category) => ({ locale, category })),
  );
}

interface Props {
  params: Promise<{ locale: string; category: string }>;
}

const findCategory = (value: string) =>
  usedCategories().find((id) => id === value);

export async function generateMetadata({ params }: Props) {
  const { locale: slugLocale, category: slug } = await params;
  const locale = publicLocaleFromSlug(slugLocale);
  const category = findCategory(slug);
  return locale && category ? createBlogIndexMetadata(locale, category) : {};
}

export default async function Page({ params }: Props) {
  const { locale: slugLocale, category: slug } = await params;
  const locale = publicLocaleFromSlug(slugLocale);
  const category = findCategory(slug);
  if (!locale || locale === "en" || !category) notFound();
  return <BlogIndexPage locale={locale} category={category} />;
}
