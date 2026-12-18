import { notFound } from "next/navigation";

import BlogIndexPage from "@/features/blog/components/BlogIndexPage";
import { createBlogIndexMetadata } from "@/features/blog/utils/metadata";
import { extraPages } from "@/features/blog/utils/posts";

export const dynamicParams = false;

export function generateStaticParams() {
  return extraPages({}).map((page) => ({ page: String(page) }));
}

interface Props {
  params: Promise<{ page: string }>;
}

const findPage = (value: string) =>
  extraPages({}).find((page) => String(page) === value);

export async function generateMetadata({ params }: Props) {
  const page = findPage((await params).page);
  return page ? createBlogIndexMetadata("en", undefined, page) : {};
}

export default async function Page({ params }: Props) {
  const page = findPage((await params).page);
  if (!page) notFound();
  return <BlogIndexPage locale="en" page={page} />;
}
