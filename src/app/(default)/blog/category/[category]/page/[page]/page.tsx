import { notFound } from "next/navigation";

import BlogIndexPage from "@/features/blog/components/BlogIndexPage";
import { withPlaceholder } from "@/features/blog/utils/static-params";
import { createBlogIndexMetadata } from "@/features/blog/utils/metadata";
import { extraPages, usedCategories } from "@/features/blog/utils/posts";

export const dynamicParams = false;

const placeholder = { category: "-", page: "2" };

// 정적 내보내기는 빈 목록을 허용하지 않아, 2쪽이 필요한 목록이 없으면 404가 되는 자리 하나를 만든다.
export function generateStaticParams() {
  return withPlaceholder(
    usedCategories().flatMap((item) =>
      extraPages({ category: item }).map((page) => ({
        category: item,
        page: String(page),
      })),
    ),
    placeholder,
  );
}

interface Props {
  params: Promise<{ category: string; page: string }>;
}

const findItem = (slug: string) => usedCategories().find((id) => id === slug);

const resolve = async ({ params }: Props) => {
  const { category: slug, page: pageSlug } = await params;
  const item = findItem(slug);
  const page = item
    ? extraPages({ category: item }).find((value) => String(value) === pageSlug)
    : undefined;
  return item && page ? { item, page } : null;
};

export async function generateMetadata(props: Props) {
  const found = await resolve(props);
  if (!found) return {};
  const { item, page } = found;
  return createBlogIndexMetadata("en", item, page);
}

export default async function Page(props: Props) {
  const found = await resolve(props);
  if (!found) notFound();
  const { item, page } = found;
  return <BlogIndexPage locale="en" category={item} page={page} />;
}
