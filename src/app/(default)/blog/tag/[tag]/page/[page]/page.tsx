import { notFound } from "next/navigation";

import BlogIndexPage from "@/features/blog/components/BlogIndexPage";
import { withPlaceholder } from "@/features/blog/utils/static-params";
import { createBlogTagMetadata } from "@/features/blog/utils/metadata";
import {
  extraPages,
  findTag,
  tagSlug,
  usedTags,
} from "@/features/blog/utils/posts";

export const dynamicParams = false;

const placeholder = { tag: "-", page: "2" };

// 정적 내보내기는 빈 목록을 허용하지 않아, 2쪽이 필요한 목록이 없으면 404가 되는 자리 하나를 만든다.
export function generateStaticParams() {
  return withPlaceholder(
    usedTags().flatMap((item) =>
      extraPages({ tag: item }).map((page) => ({
        tag: tagSlug(item),
        page: String(page),
      })),
    ),
    placeholder,
  );
}

interface Props {
  params: Promise<{ tag: string; page: string }>;
}

const findItem = (slug: string) => findTag(slug);

const resolve = async ({ params }: Props) => {
  const { tag: slug, page: pageSlug } = await params;
  const item = findItem(slug);
  const page = item
    ? extraPages({ tag: item }).find((value) => String(value) === pageSlug)
    : undefined;
  return item && page ? { item, page } : null;
};

export async function generateMetadata(props: Props) {
  const found = await resolve(props);
  if (!found) return {};
  const { item, page } = found;
  return createBlogTagMetadata("en", item, page);
}

export default async function Page(props: Props) {
  const found = await resolve(props);
  if (!found) notFound();
  const { item, page } = found;
  return <BlogIndexPage locale="en" tag={item} page={page} />;
}
