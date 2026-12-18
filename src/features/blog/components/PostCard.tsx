import { ArrowRight } from "lucide-react";
import Link from "next/link";

import PostMeta from "@/features/blog/components/PostMeta";
import PostThumbnail from "@/features/blog/components/PostThumbnail";
import { blogCategories } from "@/features/blog/constants/taxonomy";
import type { LoadedPost } from "@/features/blog/types/blog";
import { postPaths } from "@/features/blog/utils/posts";
import type { PublicLocale } from "@/types/site";

const PostCard = ({
  post,
  locale,
}: {
  post: LoadedPost;
  locale: PublicLocale;
}) => (
  <article className="group relative flex flex-col overflow-hidden rounded-lg bg-card shadow-raised transition-[background-color,box-shadow,translate] duration-300 ease-standard focus-within:bg-popover focus-within:shadow-overlay hover:bg-popover hover:shadow-overlay motion-safe:focus-within:-translate-y-1 motion-safe:hover:-translate-y-1 motion-reduce:transition-none">
    <PostThumbnail
      className="[&>*]:transition-transform [&>*]:duration-500 [&>*]:ease-standard motion-safe:group-focus-within:[&>*]:scale-105 motion-safe:group-hover:[&>*]:scale-105 motion-reduce:[&>*]:transition-none"
      cover={post.cover}
      alt={post.meta.coverAlt}
      sizes="(min-width: 1024px) 368px, (min-width: 640px) 50vw, 100vw"
    />
    <div className="flex flex-1 flex-col p-6 sm:p-8">
      <p className="mb-3 font-mono text-caption text-muted-foreground">
        {blogCategories[post.category][locale]}
        {post.series ? ` · #${post.series.order}` : null}
      </p>
      <PostMeta post={post} minutes={post.minutes} locale={locale} />
      <h2 className="mt-3 font-display text-title-md font-extrabold tracking-[-0.03em] text-pretty">
        <Link
          href={postPaths(post.slug)[locale]}
          className="rounded-xs transition-colors duration-300 outline-none group-hover:text-primary after:absolute after:inset-0 after:rounded-lg focus-visible:text-primary focus-visible:after:ring-3 focus-visible:after:ring-ring/60 focus-visible:after:ring-inset"
        >
          {post.meta.title}
        </Link>
      </h2>
      <p className="mt-3 flex-1 text-body text-pretty text-muted-foreground">
        {post.meta.description}
      </p>
      <ArrowRight
        aria-hidden="true"
        className="mt-6 size-5 text-muted-foreground transition-[color,translate] duration-300 ease-standard group-focus-within:text-primary group-hover:text-primary motion-safe:group-focus-within:translate-x-1 motion-safe:group-hover:translate-x-1 motion-reduce:transition-none"
      />
    </div>
  </article>
);

export default PostCard;
