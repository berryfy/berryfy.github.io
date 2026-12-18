import { notFound } from "next/navigation";

import BlogPostPage from "@/features/blog/components/BlogPostPage";

import { createBlogPostMetadata } from "@/features/blog/utils/metadata";
import { findPost, publishedPosts } from "@/features/blog/utils/posts";

export const dynamicParams = false;

export function generateStaticParams() {
  return publishedPosts.map(({ slug }) => ({ slug }));
}

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props) {
  return createBlogPostMetadata((await params).slug, "en");
}

export default async function Page({ params }: Props) {
  const post = findPost((await params).slug);
  if (!post) notFound();
  return <BlogPostPage post={post} locale="en" />;
}
