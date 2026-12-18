import { notFound } from "next/navigation";

import BlogIndexPage from "@/features/blog/components/BlogIndexPage";
import { createBlogTagMetadata } from "@/features/blog/utils/metadata";
import { findTag, tagSlug, usedTags } from "@/features/blog/utils/posts";

export const dynamicParams = false;

export function generateStaticParams() {
  return usedTags().map((tag) => ({ tag: tagSlug(tag) }));
}

interface Props {
  params: Promise<{ tag: string }>;
}

export async function generateMetadata({ params }: Props) {
  const tag = findTag((await params).tag);
  return tag ? createBlogTagMetadata("en", tag) : {};
}

export default async function Page({ params }: Props) {
  const tag = findTag((await params).tag);
  if (!tag) notFound();
  return <BlogIndexPage locale="en" tag={tag} />;
}
