import { notFound } from "next/navigation";

import BlogIndexPage from "@/features/blog/components/BlogIndexPage";
import { createBlogIndexMetadata } from "@/features/blog/utils/metadata";
import { usedCategories } from "@/features/blog/utils/posts";

export const dynamicParams = false;

export function generateStaticParams() {
  return usedCategories().map((category) => ({ category }));
}

interface Props {
  params: Promise<{ category: string }>;
}

const findCategory = (value: string) =>
  usedCategories().find((id) => id === value);

export async function generateMetadata({ params }: Props) {
  const category = findCategory((await params).category);
  return category ? createBlogIndexMetadata("en", category) : {};
}

export default async function Page({ params }: Props) {
  const category = findCategory((await params).category);
  if (!category) notFound();
  return <BlogIndexPage locale="en" category={category} />;
}
