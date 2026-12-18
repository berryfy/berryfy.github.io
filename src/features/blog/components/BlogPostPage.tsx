import { ArrowLeft, FolderOpen, Hash } from "lucide-react";
import Link from "next/link";

import Badge from "@/components/atoms/Badge";
import Button from "@/components/atoms/Button";
import SiteFooter from "@/components/widgets/SiteFooter";
import SiteHeader from "@/components/widgets/SiteHeader";
import { homeLocalePaths, mainContentId } from "@/constants/site";
import PostHero from "@/features/blog/components/PostHero";
import PostMeta from "@/features/blog/components/PostMeta";
import PostPager from "@/features/blog/components/PostPager";
import SeriesBox from "@/features/blog/components/SeriesBox";
import PostStructuredData from "@/features/blog/components/PostStructuredData";
import BackToTopButton from "@/features/blog/components/BackToTopButton";
import PostToc from "@/features/blog/components/PostToc";
import { blogCopy } from "@/features/blog/constants/copy";
import { blogCategories } from "@/features/blog/constants/taxonomy";
import type { BlogPost } from "@/features/blog/types/blog";
import { viewerLocale } from "@/features/blog/constants/viewer";
import { postComponents } from "@/features/blog/utils/mdx-components";
import {
  adjacentPosts,
  blogIndexPaths,
  categoryPaths,
  loadPost,
  postPaths,
  seriesPosts,
  seriesTotal,
  tagPaths,
} from "@/features/blog/utils/posts";
import type { PublicLocale } from "@/types/site";

const BlogPostPage = async ({
  post,
  locale,
}: {
  post: BlogPost;
  locale: PublicLocale;
}) => {
  const loaded = await loadPost(post, locale);
  const { meta, Content, minutes, headings } = loaded;
  const copy = blogCopy[locale];
  const paths = postPaths(post.slug);
  const { previous, next } = adjacentPosts(post);
  // 시리즈 목차와 이전·다음 글에 쓸 제목을 현재 언어로 읽는다.
  const titleOf = async (item: BlogPost) =>
    (await loadPost(item, locale)).meta.title;
  const series = await Promise.all(
    seriesPosts(post).map(async (item) => ({
      post: item,
      title: await titleOf(item),
    })),
  );
  const titles = new Map(series.map((item) => [item.post.slug, item.title]));
  const pagerLink = async (item?: BlogPost) =>
    item && {
      href: postPaths(item.slug)[locale],
      title: titles.get(item.slug) ?? (await titleOf(item)),
    };
  const [previousLink, nextLink] = await Promise.all([
    pagerLink(previous),
    pagerLink(next),
  ]);

  return (
    <>
      <BackToTopButton label={copy.backToTop} />
      <PostStructuredData post={loaded} locale={locale} />
      <SiteHeader
        locale={locale}
        homeHref={homeLocalePaths[locale]}
        languagePaths={paths}
      />
      <main id={mainContentId} className="flex-1">
        {post.cover && (
          <PostHero cover={post.cover} alt={meta.coverAlt ?? meta.title} />
        )}
        <article
          className={`mx-auto max-w-page px-4 sm:px-8 ${post.cover ? "relative -mt-3" : "pt-12 sm:pt-20"}`}
        >
          <Button
            href={blogIndexPaths[locale]}
            variant="ghost"
            className="-ml-5"
          >
            <ArrowLeft aria-hidden="true" />
            {copy.back}
          </Button>
          <header
            className={`max-w-(--container-prose) ${post.cover ? "mt-4" : "mt-12"}`}
          >
            <Link
              href={categoryPaths(post.category)[locale]}
              className="-my-3 inline-flex min-h-11 items-center gap-1.5 rounded-xs font-mono text-caption text-muted-foreground transition-colors outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/60"
            >
              <FolderOpen aria-hidden="true" className="size-3.5 shrink-0" />
              {blogCategories[post.category][locale]}
            </Link>
            <div className="mt-3">
              <PostMeta
                post={post}
                minutes={minutes}
                locale={locale}
                showUpdated
              />
            </div>
            <h1 className="mt-5 font-display text-display-md font-extrabold tracking-[-0.04em] text-pretty">
              {meta.title}
            </h1>
            <p className="mt-6 text-body-lg text-pretty text-muted-foreground">
              {meta.description}
            </p>
            <ul className="mt-6 flex flex-wrap gap-2">
              {post.tags.map((tag) => (
                <li key={tag}>
                  <Link
                    href={tagPaths(tag)[locale]}
                    className="block rounded-full outline-none focus-visible:ring-3 focus-visible:ring-ring/60 [&:hover>span]:bg-primary/20 [&:hover>span]:text-foreground [&>span]:transition-colors"
                  >
                    <Badge lang="en">
                      <Hash
                        aria-hidden="true"
                        className="text-muted-foreground"
                      />
                      {tag}
                    </Badge>
                  </Link>
                </li>
              ))}
            </ul>
          </header>
          <div className="mt-16 grid grid-cols-1 gap-16 sm:mt-20 lg:grid-cols-[minmax(0,var(--container-prose))_minmax(0,1fr)]">
            {/* MDX 안에 직접 쓴 `<mark>`는 컴포넌트로 바뀌지 않아 여기서 칠한다. 강조색은 옅게만 깐다. */}
            <div className="text-body-lg text-pretty [&_mark]:rounded-xs [&_mark]:bg-primary/20 [&_mark]:box-decoration-clone [&_mark]:px-1 [&_mark]:py-0.5 [&_mark]:text-foreground [&>*:first-child]:mt-0">
              <Content
                components={postComponents(
                  {
                    locale: viewerLocale(locale),
                    copy: copy.copyCode,
                    copied: copy.copied,
                    imageCredit: copy.imageCredit,
                    publicDomain: copy.publicDomain,
                    copyLink: copy.copyLink,
                    linkCopied: copy.linkCopied,
                  },
                  headings,
                )}
              />
              <SeriesBox
                post={post}
                total={seriesTotal(post)}
                items={series}
                locale={locale}
              />
              <PostPager
                locale={locale}
                previous={previousLink}
                next={nextLink}
              />
              <div className="mt-16">
                <Button href={blogIndexPaths[locale]} variant="secondary">
                  <ArrowLeft aria-hidden="true" />
                  {copy.back}
                </Button>
              </div>
            </div>
            {headings.length > 1 ? (
              <aside className="hidden lg:block">
                <PostToc headings={headings} label={copy.contents} />
              </aside>
            ) : null}
          </div>
        </article>
      </main>
      <SiteFooter
        locale={locale}
        homeHref={homeLocalePaths[locale]}
        languagePaths={paths}
      />
    </>
  );
};

export default BlogPostPage;
