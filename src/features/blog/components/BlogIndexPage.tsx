import SiteFooter from "@/components/widgets/SiteFooter";
import SiteHeader from "@/components/widgets/SiteHeader";
import {
  homeLocalePaths,
  mainContentId,
  siteNavigation,
  siteNavigationLabels,
} from "@/constants/site";
import CategoryNav from "@/features/blog/components/CategoryNav";
import PostCard from "@/features/blog/components/PostCard";
import { blogCopy, blogEyebrow } from "@/features/blog/constants/copy";
import { blogCategories } from "@/features/blog/constants/taxonomy";
import type { CategoryId } from "@/features/blog/types/blog";
import Pagination from "@/features/blog/components/Pagination";
import {
  filterPosts,
  listPaths,
  loadPost,
  pageCount,
  postsPerPage,
} from "@/features/blog/utils/posts";
import type { PublicLocale } from "@/types/site";

// 블로그 첫 화면, 카테고리 목록, 태그 목록 화면이 함께 쓴다.
const BlogIndexPage = async ({
  locale,
  category,
  tag,
  page = 1,
}: {
  locale: PublicLocale;
  category?: CategoryId;
  tag?: string;
  page?: number;
}) => {
  const copy = blogCopy[locale];
  const filter = { category, tag };
  const paths = listPaths(filter, page);
  const matched = filterPosts(filter);
  const posts = await Promise.all(
    matched
      .slice((page - 1) * postsPerPage, page * postsPerPage)
      .map((post) => loadPost(post, locale)),
  );

  return (
    <>
      <SiteHeader
        locale={locale}
        homeHref={homeLocalePaths[locale]}
        languagePaths={paths}
        navigation={siteNavigation(locale)}
        navigationLabel={siteNavigationLabels[locale]}
      />
      <main id={mainContentId} className="flex-1">
        <section className="mx-auto max-w-page px-4 pt-16 pb-10 sm:px-8 sm:pt-24 sm:pb-12">
          <p lang="en" className="font-mono text-caption text-muted-foreground">
            {blogEyebrow}
          </p>
          <h1 className="mt-5 max-w-prose font-display text-display-lg font-extrabold tracking-[-0.04em] text-pretty">
            {tag ? (
              <span lang="en">#{tag}</span>
            ) : category ? (
              blogCategories[category][locale]
            ) : (
              copy.title
            )}
          </h1>
          <p className="mt-6 max-w-prose text-body-lg text-pretty text-muted-foreground">
            {tag ? copy.tagDescription(matched.length) : copy.description}
          </p>
          {/* 태그 목록에서는 카테고리 탭의 '전체'가 선택된 것처럼 보이지 않게 숨긴다. */}
          {tag ? null : (
            <div className="mt-8">
              <CategoryNav locale={locale} current={category} />
            </div>
          )}
        </section>
        <section className="mx-auto max-w-page px-4 sm:px-8">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {posts.map((post) => (
              <PostCard key={post.slug} post={post} locale={locale} />
            ))}
          </div>
          <Pagination
            locale={locale}
            page={page}
            total={pageCount(filter)}
            href={(item) => listPaths(filter, item)[locale]}
          />
        </section>
      </main>
      <SiteFooter
        locale={locale}
        homeHref={homeLocalePaths[locale]}
        languagePaths={paths}
      />
    </>
  );
};

export default BlogIndexPage;
