import type { Metadata } from "next";
import { gameName, type FeaturedGame } from "@/constants/games";
import { siteConfig } from "@/constants/site";
import { getGameCopy } from "@/features/game-detail/constants/content";
import { createSocialMetadata } from "@/lib/social-metadata";
import type { PublicLocale } from "@/types/site";
export const createGameMetadata = (
  game: FeaturedGame,
  locale: PublicLocale,
): Metadata => {
  const title = `${gameName(game, locale)} | ${siteConfig.name}`;
  const description = getGameCopy(game, locale).intro;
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
