import type { Metadata } from "next";

import { localizedRoutes, siteConfig } from "@/constants/site";
import { featuredGamesCopy } from "@/features/home/constants/featured-games";
import { createSocialMetadata } from "@/lib/social-metadata";
import type { PublicLocale } from "@/types/site";

export const createGamesMetadata = (locale: PublicLocale): Metadata => {
  const { pageTitle, pageDescription } = featuredGamesCopy[locale];
  const paths = localizedRoutes.games.paths;
  const title = `${pageTitle} | ${siteConfig.name}`;

  return {
    metadataBase: new URL(siteConfig.url),
    title: { absolute: title },
    description: pageDescription,
    alternates: {
      canonical: paths[locale],
      languages: { ...paths, "x-default": paths.en },
    },
    ...createSocialMetadata({
      locale,
      path: paths[locale],
      title,
      description: pageDescription,
    }),
  };
};
