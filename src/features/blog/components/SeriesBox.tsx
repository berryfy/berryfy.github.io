import { Layers } from "lucide-react";
import Link from "next/link";

import { blogCopy } from "@/features/blog/constants/copy";
import { blogSeries } from "@/features/blog/constants/taxonomy";
import type { BlogPost } from "@/features/blog/types/blog";
import { postPaths } from "@/features/blog/utils/posts";
import { cn } from "@/lib/utils";
import type { PublicLocale } from "@/types/site";

interface SeriesBoxProps {
  post: BlogPost;
  // 예약 글까지 포함한 시리즈 전체 편수.
  total: number;
  items: readonly { post: BlogPost; title: string }[];
  locale: PublicLocale;
}

// 시리즈 목차. 지금 글은 굵고 밝은 글자로, 나머지는 링크로 보여 준다.
const SeriesBox = ({ post, total, items, locale }: SeriesBoxProps) => {
  if (!post.series) return null;
  const copy = blogCopy[locale];

  return (
    <nav
      aria-labelledby="series-title"
      className="mt-16 rounded-lg bg-card p-6 text-card-foreground shadow-raised sm:p-8"
    >
      <p className="flex items-center gap-1.5 font-mono text-caption text-muted-foreground">
        <Layers aria-hidden="true" className="size-3.5" />
        {copy.seriesPart(post.series.order, total)}
      </p>
      <p
        id="series-title"
        className="mt-2 font-display text-title-sm font-extrabold tracking-[-0.02em]"
      >
        {blogSeries[post.series.id][locale]}
      </p>
      <ol className="mt-4">
        {items.map((item) => {
          const current = item.post.slug === post.slug;
          return (
            <li key={item.post.slug}>
              <Link
                href={postPaths(item.post.slug)[locale]}
                aria-current={current ? "page" : undefined}
                className={cn(
                  "flex min-h-11 items-baseline gap-3 rounded-xs py-2 text-small outline-none focus-visible:ring-3 focus-visible:ring-ring/60",
                  current
                    ? "font-semibold text-foreground"
                    : "text-muted-foreground transition-colors hover:text-foreground",
                )}
              >
                <span className="font-mono text-caption">
                  {String(item.post.series?.order).padStart(2, "0")}
                </span>
                {item.title}
              </Link>
            </li>
          );
        })}
      </ol>
    </nav>
  );
};

export default SeriesBox;
