import { publishedApps } from "@/constants/apps";
import { gameName, comingSoon, featuredGames } from "@/constants/games";
import { googlePlayUrlForLocale } from "@/lib/google-play-url";
import type { AppGroup } from "@/types/app";
import type { PublicLocale } from "@/types/site";

// A featured title can have a page before its store listing goes live.
const otherApps = publishedApps.filter(
  (app) => !featuredGames.some((game) => game.storeUrl === app.storeUrl),
);

export const catalogIcons = [
  ...featuredGames.map((game) => game.iconPath),
  ...otherApps.map((app) => app.iconPath),
];

export interface Product {
  name: string;
  category: string;
  iconPath: string;
  href?: string;
  external?: boolean;
}

export function productsFor(group: AppGroup, locale: PublicLocale): Product[] {
  const apps = otherApps
    .filter((app) => app.group === group)
    .map((app) => ({
      ...app.copy[locale],
      iconPath: app.iconPath,
      ...(group === "game"
        ? { href: googlePlayUrlForLocale(app.storeUrl, locale), external: true }
        : {}),
    }));
  if (group !== "game") return apps;
  return [
    ...featuredGames.map((game) => ({
      name: gameName(game, locale),
      iconPath: game.iconPath,
      category: game.storeUrl ? game.copy[locale].category : comingSoon[locale],
      href: game.paths[locale],
    })),
    ...apps,
  ];
}
