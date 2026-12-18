import { featuredGames } from "@/constants/games";
import { publicLocales, siteConfig } from "@/constants/site";
import type { PostCover } from "@/features/blog/types/blog";
import linkCards from "@/content/link-cards.json";
import { blogEyebrow } from "@/features/blog/constants/copy";
import { gameSearchInfo } from "@/features/game-detail/utils/metadata";
import {
  blogIndexPaths,
  findPost,
  loadPost,
} from "@/features/blog/utils/posts";

export interface LinkPreview {
  title: string;
  description: string;
  siteName: string;
  image: PostCover | null;
  /** 우리 사이트 안의 주소면 true. 같은 탭에서 연다. */
  internal: boolean;
}

const externalCards: Record<string, Omit<LinkPreview, "internal"> | undefined> =
  linkCards;

const withSlash = (path: string) => (path.endsWith("/") ? path : `${path}/`);

// 우리 게임 소개 페이지 주소면 그 언어의 게임 이름·소개·공유 이미지로 카드를 만든다.
const gamePreview = (path: string): LinkPreview | null => {
  for (const game of featuredGames) {
    for (const locale of publicLocales) {
      if (withSlash(game.paths[locale]) !== withSlash(path)) continue;
      const { name, description } = gameSearchInfo(game, locale);
      return {
        title: name,
        description,
        siteName: siteConfig.name,
        image: {
          src: game.image(locale),
          width: game.width,
          height: game.height,
        },
        internal: true,
      };
    }
  }
  return null;
};

// 링크 주소로 카드 정보를 찾는다. 우리 블로그 글은 글의 제목·요약·표지를 그대로 쓰고,
// 우리 게임 소개 페이지는 게임 정보를, 외부 주소는 `pnpm blog:link-cards`로 저장해 둔 OG 정보를 쓴다. 없으면 null이다.
// 아직 발행되지 않은 글은 404가 되지 않도록 null로 돌려준다.
export const resolveLinkPreview = async (
  href: string,
): Promise<LinkPreview | null> => {
  if (/^https?:\/\//.test(href)) {
    const card = externalCards[href];
    return card ? { ...card, internal: false } : null;
  }
  const path = href.split("#")[0];
  const game = gamePreview(path);
  if (game) return game;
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
    image: post.cover ?? null,
    internal: true,
  };
};
