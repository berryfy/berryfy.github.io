import { ArrowRight } from "lucide-react";

import Button from "@/components/atoms/Button";
import { localizedRoutes } from "@/constants/site";
import PostCard from "@/features/blog/components/PostCard";
import { loadPost, publishedPosts } from "@/features/blog/utils/posts";
import {
  latestPostCount,
  latestPostsCopy,
} from "@/features/home/constants/latest-posts";
import type { PublicLocale } from "@/types/site";

// 블로그 최신 글. 카드는 블로그 목록과 같은 PostCard를 쓴다. 발행된 글이 없으면 섹션을 숨긴다.
const LatestPostsSection = async ({ locale }: { locale: PublicLocale }) => {
  const posts = await Promise.all(
    publishedPosts
      .slice(0, latestPostCount)
      .map((post) => loadPost(post, locale)),
  );
  if (posts.length === 0) return null;
  const copy = latestPostsCopy[locale];

  return (
    <section
      id="blog"
      aria-labelledby="latest-posts-title"
      className="scroll-mt-24 pt-12 sm:pt-20"
    >
      <div className="mx-auto max-w-page px-4 sm:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-caption text-muted-foreground">
              {copy.label}
            </p>
            <h2
              id="latest-posts-title"
              className="mt-3 max-w-prose font-display text-display-md font-extrabold tracking-[-0.04em] text-pretty"
            >
              {copy.title}
            </h2>
          </div>
          <Button
            href={localizedRoutes.blog.paths[locale]}
            variant="ghost"
            className="-ml-5 self-start sm:-mr-5 sm:ml-0 sm:self-auto"
          >
            {copy.action}
            <ArrowRight aria-hidden="true" />
          </Button>
        </div>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <PostCard key={post.slug} post={post} locale={locale} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default LatestPostsSection;
