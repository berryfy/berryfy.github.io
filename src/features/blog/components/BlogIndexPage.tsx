import SiteFooter from "@/components/widgets/SiteFooter";
import SiteHeader from "@/components/widgets/SiteHeader";
import { homeLocalePaths, mainContentId } from "@/constants/site";
import CategoryNav from "@/features/blog/components/CategoryNav";
import PostCard from "@/features/blog/components/PostCard";
import { blogCopy, blogEyebrow } from "@/features/blog/constants/copy";
import { blogCategories } from "@/features/blog/constants/taxonomy";
import type { CategoryId } from "@/features/blog/types/blog";
import {
  blogIndexPaths,
  categoryPaths,
  loadPost,
  publishedPosts,
} from "@/features/blog/utils/posts";
import type { PublicLocale } from "@/types/site";

// 블로그 첫 화면과 카테고리 목록 화면이 함께 쓴다.
const BlogIndexPage = async ({
  locale,
  category,
}: {
  locale: PublicLocale;
  category?: CategoryId;
}) => {
  const copy = blogCopy[locale];
  const paths = category ? categoryPaths(category) : blogIndexPaths;
  const posts = await Promise.all(
    publishedPosts
      .filter((post) => !category || post.category === category)
      .map((post) => loadPost(post, locale)),
  );

  return (
    <>
      <SiteHeader
        locale={locale}
        homeHref={homeLocalePaths[locale]}
        languagePaths={paths}
      />
      <main id={mainContentId} className="flex-1">
        <section className="mx-auto max-w-page px-4 pt-16 pb-10 sm:px-8 sm:pt-24 sm:pb-12">
          <p lang="en" className="font-mono text-caption text-muted-foreground">
            {blogEyebrow}
          </p>
          <h1 className="mt-5 max-w-prose font-display text-display-lg font-extrabold tracking-[-0.04em] text-pretty">
            {category ? blogCategories[category][locale] : copy.title}
          </h1>
          <p className="mt-6 max-w-prose text-body-lg text-pretty text-muted-foreground">
            {copy.description}
          </p>
          <div className="mt-8">
            <CategoryNav locale={locale} current={category} />
          </div>
        </section>
        <section className="mx-auto max-w-page px-4 sm:px-8">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {posts.map((post) => (
              <PostCard key={post.slug} post={post} locale={locale} />
            ))}
          </div>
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
