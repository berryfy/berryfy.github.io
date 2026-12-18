import { publicLocales, siteConfig } from "@/constants/site";
import linkCards from "@/content/link-cards.json";
import { blogEyebrow } from "@/features/blog/constants/copy";
import {
  blogIndexPaths,
  findPost,
  loadPost,
} from "@/features/blog/utils/posts";

export interface LinkPreview {
  title: string;
  description: string;
  siteName: string;
  image: { src: string; width: number; height: number } | null;
  /** 우리 사이트 안의 주소면 true. 같은 탭에서 연다. */
  internal: boolean;
}

const externalCards: Record<string, Omit<LinkPreview, "internal"> | undefined> =
  linkCards;

// 링크 주소로 카드 정보를 찾는다. 우리 블로그 글은 글의 제목·요약·표지를 그대로 쓰고,
// 외부 주소는 `pnpm blog:link-cards`로 저장해 둔 OG 정보를 쓴다. 없으면 null이다.
// 아직 발행되지 않은 글은 404가 되지 않도록 null로 돌려준다.
export const resolveLinkPreview = async (
  href: string,
): Promise<LinkPreview | null> => {
  if (/^https?:\/\//.test(href)) {
    const card = externalCards[href];
    return card ? { ...card, internal: false } : null;
  }
  const path = href.split("#")[0];
  const locale = [...publicLocales]
    .sort((a, b) => blogIndexPaths[b].length - blogIndexPaths[a].length)
    .find((code) => path.startsWith(blogIndexPaths[code]));
  if (!locale) return null;
  const slug = path.slice(blogIndexPaths[locale].length).replace(/\/$/, "");
  const post = /^[a-z0-9-]+$/.test(slug) ? findPost(slug) : undefined;
  if (!post) return null;
  const { meta } = await loadPost(post, locale);
  return {
    title: meta.title,
    description: meta.description,
    siteName: `${siteConfig.name} ${blogEyebrow}`,
    image: post.cover
      ? {
          src: post.cover.src,
          width: post.cover.width,
          height: post.cover.height,
        }
      : null,
    internal: true,
  };
};
