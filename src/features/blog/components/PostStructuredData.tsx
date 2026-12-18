import { businessInfo } from "@/constants/business";
import { homeLocalePaths, siteConfig } from "@/constants/site";
import { blogEyebrow } from "@/features/blog/constants/copy";
import { blogCategories, blogSeries } from "@/features/blog/constants/taxonomy";
import type { LoadedPost } from "@/features/blog/types/blog";
import { blogIndexPaths, postPaths } from "@/features/blog/utils/posts";
import type { PublicLocale } from "@/types/site";

// 검색엔진용 구조화 데이터(JSON-LD). 글(BlogPosting)과 이동 경로(BreadcrumbList)를 알린다.
const PostStructuredData = ({
  post,
  locale,
}: {
  post: LoadedPost;
  locale: PublicLocale;
}) => {
  const absolute = (path: string) => new URL(path, siteConfig.url).href;
  const url = absolute(postPaths(post.slug)[locale]);
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        headline: post.meta.title,
        description: post.meta.description,
        inLanguage: locale,
        datePublished: post.publishedAt,
        dateModified: post.updatedAt ?? post.publishedAt,
        articleSection: blogCategories[post.category][locale],
        isPartOf: post.series
          ? {
              "@type": "CreativeWorkSeries",
              name: blogSeries[post.series.id][locale],
            }
          : undefined,
        url,
        mainEntityOfPage: url,
        keywords: post.tags.join(", "),
        image: post.cover ? absolute(post.cover.src) : undefined,
        author: {
          "@id": `${siteConfig.url}/#organization`,
          "@type": "Organization",
          name: businessInfo.name,
        },
        publisher: {
          "@id": `${siteConfig.url}/#organization`,
          "@type": "Organization",
          name: businessInfo.name,
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: siteConfig.name,
            item: absolute(homeLocalePaths[locale]),
          },
          {
            "@type": "ListItem",
            position: 2,
            name: blogEyebrow,
            item: absolute(blogIndexPaths[locale]),
          },
          {
            "@type": "ListItem",
            position: 3,
            name: post.meta.title,
            item: url,
          },
        ],
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
};

export default PostStructuredData;
