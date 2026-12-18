import { FolderOpen, Layers } from "lucide-react";
import Link from "next/link";

import { blogCopy } from "@/features/blog/constants/copy";
import { blogCategories } from "@/features/blog/constants/taxonomy";
import type { BlogPost } from "@/features/blog/types/blog";
import { categoryPaths, seriesTotal } from "@/features/blog/utils/posts";
import type { PublicLocale } from "@/types/site";

// 글 위의 분류 줄: 카테고리(링크)와 시리즈 몇 편째. 목록 카드와 글 상세가 같은 모양으로 쓴다.
// 카드 전체를 덮는 링크 위에서도 눌리도록 카테고리 링크를 한 층 올린다.
const PostEyebrow = ({
  post,
  locale,
}: {
  post: BlogPost;
  locale: PublicLocale;
}) => (
  <p className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-caption text-muted-foreground [&_svg]:size-3.5 [&_svg]:shrink-0">
    <Link
      href={categoryPaths(post.category)[locale]}
      className="relative z-10 -my-3 inline-flex min-h-11 items-center gap-1.5 rounded-xs transition-colors outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/60"
    >
      <FolderOpen aria-hidden="true" />
      {blogCategories[post.category][locale]}
    </Link>
    {post.series ? (
      <span className="inline-flex items-center gap-1.5">
        <Layers aria-hidden="true" />
        {blogCopy[locale].seriesPart(post.series.order, seriesTotal(post))}
      </span>
    ) : null}
  </p>
);

export default PostEyebrow;
