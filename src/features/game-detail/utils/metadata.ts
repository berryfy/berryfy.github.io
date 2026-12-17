import type { Metadata } from "next";
import { gameName, type FeaturedGame } from "@/constants/games";
import { siteConfig } from "@/constants/site";

import { createSocialMetadata } from "@/lib/social-metadata";
import type { PublicLocale } from "@/types/site";
const localTitles: Partial<
  Record<FeaturedGame["id"], Partial<Record<PublicLocale, string>>>
> = {
  "lulus-potion-shop": {
    ko: "루루의 포션 가게",
    ja: "ルルのポーション屋さん",
    "zh-TW": "露露的藥水店",
    id: "Toko Ramuan Lulu",
  },
  "my-demon-queen": {
    ko: "우리 집 마왕님",
    ja: "うちの魔王様",
    "zh-TW": "我家的魔王大人",
    id: "Ratu Iblisku",
  },
};
export function gameSearchInfo(game: FeaturedGame, locale: PublicLocale) {
  const name = localTitles[game.id]?.[locale] ?? gameName(game, locale);
  const genre = game.copy[locale].category.split(" · ")[0];
  const title = `${name} – ${genre} | ${siteConfig.name}`;
  return { name, genre, title, description: game.copy[locale].description };
}
export const createGameMetadata = (
  game: FeaturedGame,
  locale: PublicLocale,
): Metadata => {
  const { title, description } = gameSearchInfo(game, locale);
  return {
    metadataBase: new URL(siteConfig.url),
    title: { absolute: title },
    description,
    alternates: {
      canonical: game.paths[locale],
      languages: { ...game.paths, "x-default": game.paths.en },
    },
    ...createSocialMetadata({
      locale,
      path: game.paths[locale],
      title,
      description,
      image: {
        url: game.image(locale),
        width: game.width,
        height: game.height,
        alt: game.copy[locale].imageAlt,
      },
    }),
  };
};
