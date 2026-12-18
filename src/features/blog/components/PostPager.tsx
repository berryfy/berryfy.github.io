import { ArrowLeft, ArrowRight } from "lucide-react";
import Link from "next/link";

import { blogCopy } from "@/features/blog/constants/copy";
import { cn } from "@/lib/utils";
import type { PublicLocale } from "@/types/site";

interface PagerLink {
  href: string;
  title: string;
}

interface PostPagerProps {
  previous?: PagerLink;
  next?: PagerLink;
  locale: PublicLocale;
}

const linkClassName =
  "group flex min-h-11 flex-col gap-2 rounded-lg bg-card p-5 text-card-foreground shadow-raised transition-colors outline-none hover:bg-popover focus-visible:ring-3 focus-visible:ring-ring/60 sm:p-6";

// 이전·다음 글. 없는 쪽은 자리만 비워 두어 좌우 위치를 유지한다.
const PostPager = ({ previous, next, locale }: PostPagerProps) => {
  if (!previous && !next) return null;
  const copy = blogCopy[locale];

  return (
    <nav aria-label={`${copy.previous} / ${copy.next}`} className="mt-6">
      <ul className="grid gap-4 sm:grid-cols-2">
        <li>
          {previous ? (
            <Link href={previous.href} rel="prev" className={linkClassName}>
              <span className="flex items-center gap-1.5 font-mono text-caption text-muted-foreground">
                <ArrowLeft aria-hidden="true" className="size-3.5" />
                {copy.previous}
              </span>
              <span className="text-body font-semibold text-pretty">
                {previous.title}
              </span>
            </Link>
          ) : null}
        </li>
        <li>
          {next ? (
            <Link
              href={next.href}
              rel="next"
              className={cn(linkClassName, "sm:items-end sm:text-right")}
            >
              <span className="flex items-center gap-1.5 font-mono text-caption text-muted-foreground">
                {copy.next}
                <ArrowRight aria-hidden="true" className="size-3.5" />
              </span>
              <span className="text-body font-semibold text-pretty">
                {next.title}
              </span>
            </Link>
          ) : null}
        </li>
      </ul>
    </nav>
  );
};

export default PostPager;
