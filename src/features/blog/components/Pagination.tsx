import { ChevronLeft, ChevronRight } from "lucide-react";
import Link from "next/link";

import { blogCopy } from "@/features/blog/constants/copy";
import { cn } from "@/lib/utils";
import type { PublicLocale } from "@/types/site";

interface PaginationProps {
  locale: PublicLocale;
  page: number;
  total: number;
  /** 쪽 번호로 그 쪽의 주소를 만든다. */
  href: (page: number) => string;
}

const itemClassName =
  "inline-flex size-11 items-center justify-center rounded-full font-mono text-small transition-colors outline-none focus-visible:ring-3 focus-visible:ring-ring/60";

// 목록 쪽 이동. 현재 쪽은 강조색 배경으로, 없는 방향의 화살표는 흐리게 자리만 지킨다.
const Pagination = ({ locale, page, total, href }: PaginationProps) => {
  if (total < 2) return null;
  const copy = blogCopy[locale];
  const pages = Array.from({ length: total }, (_, index) => index + 1);

  const arrow = (target: number, label: string, icon: React.ReactNode) =>
    target >= 1 && target <= total ? (
      <Link
        href={href(target)}
        rel={target < page ? "prev" : "next"}
        aria-label={label}
        className={cn(
          itemClassName,
          "text-muted-foreground hover:bg-accent hover:text-foreground",
        )}
      >
        {icon}
      </Link>
    ) : (
      <span
        aria-hidden="true"
        className={cn(itemClassName, "text-muted-foreground/40")}
      >
        {icon}
      </span>
    );

  return (
    <nav aria-label={copy.pagination} className="mt-12 flex justify-center">
      <ul className="flex items-center gap-1 [&_svg]:size-4">
        <li>
          {arrow(
            page - 1,
            copy.previousPage,
            <ChevronLeft aria-hidden="true" />,
          )}
        </li>
        {pages.map((item) => (
          <li key={item}>
            <Link
              href={href(item)}
              aria-label={copy.pageLabel(item)}
              aria-current={item === page ? "page" : undefined}
              className={cn(
                itemClassName,
                item === page
                  ? "bg-primary font-semibold text-primary-foreground"
                  : "text-muted-foreground hover:bg-accent hover:text-foreground",
              )}
            >
              {item}
            </Link>
          </li>
        ))}
        <li>
          {arrow(page + 1, copy.nextPage, <ChevronRight aria-hidden="true" />)}
        </li>
      </ul>
    </nav>
  );
};

export default Pagination;
