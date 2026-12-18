import Link from "next/link";

import { blogCopy } from "@/features/blog/constants/copy";
import { blogCategories } from "@/features/blog/constants/taxonomy";
import type { CategoryId } from "@/features/blog/types/blog";
import {
  blogIndexPaths,
  categoryPaths,
  filterPosts,
  usedCategories,
} from "@/features/blog/utils/posts";
import { cn } from "@/lib/utils";
import type { PublicLocale } from "@/types/site";

// 카테고리 이동. 현재 항목은 장식 없이 글자 굵기와 밝기로만 구분하고, 이름 옆에 글 수를 흐리게 붙인다.
const CategoryNav = ({
  locale,
  current,
}: {
  locale: PublicLocale;
  current?: CategoryId;
}) => {
  const items = [
    {
      key: "all",
      label: blogCopy[locale].all,
      href: blogIndexPaths[locale],
      count: filterPosts({}).length,
    },
    ...usedCategories().map((id) => ({
      key: id,
      label: blogCategories[id][locale],
      href: categoryPaths(id)[locale],
      count: filterPosts({ category: id }).length,
    })),
  ];

  return (
    <nav aria-label={blogCopy[locale].categories}>
      <ul className="-ml-4 flex flex-wrap gap-1">
        {items.map((item) => {
          const active = (current ?? "all") === item.key;
          return (
            <li key={item.key}>
              <Link
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "inline-flex h-11 items-center gap-1.5 rounded-full px-4 text-small transition-colors outline-none hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring/60",
                  active
                    ? "font-semibold text-foreground"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                {item.label}
                <span className="font-mono text-caption font-normal text-muted-foreground tabular-nums">
                  {item.count}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
};

export default CategoryNav;
