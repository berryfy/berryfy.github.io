import { CalendarDays, Clock, PencilLine } from "lucide-react";

import { blogCopy } from "@/features/blog/constants/copy";
import type { BlogPost } from "@/features/blog/types/blog";
import {
  formatPostDate,
  formatPostDateTime,
  isUpdated,
} from "@/features/blog/utils/posts";
import type { PublicLocale } from "@/types/site";

interface PostMetaProps {
  post: BlogPost;
  minutes: number;
  locale: PublicLocale;
  showUpdated?: boolean;
}

// 작성일 · 수정일 · 읽는 시간. 수치·라벨이라 mono 보조 글자와 작은 아이콘으로 둔다.
// 수정일은 작성일과 날짜가 다를 때만 보여 준다.
const PostMeta = ({
  post,
  minutes,
  locale,
  showUpdated = false,
}: PostMetaProps) => {
  const copy = blogCopy[locale];

  return (
    <p className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-caption text-muted-foreground [&_svg]:size-3.5 [&_svg]:shrink-0">
      <span className="inline-flex items-center gap-1.5">
        <CalendarDays aria-hidden="true" />
        <span className="sr-only">{copy.published}</span>
        <time dateTime={post.publishedAt}>
          {showUpdated
            ? formatPostDateTime(post.publishedAt, locale)
            : formatPostDate(post.publishedAt, locale)}
        </time>
      </span>
      {showUpdated && isUpdated(post) ? (
        <span className="inline-flex items-center gap-1.5">
          <PencilLine aria-hidden="true" />
          {copy.updated}
          <time dateTime={post.updatedAt}>
            {formatPostDateTime(post.updatedAt, locale)}
          </time>
        </span>
      ) : null}
      <span className="inline-flex items-center gap-1.5">
        <Clock aria-hidden="true" />
        {copy.readingTime(minutes)}
      </span>
    </p>
  );
};

export default PostMeta;
