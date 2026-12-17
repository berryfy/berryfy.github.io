import type { MetadataRoute } from "next";
import { localizedRoutes, siteConfig } from "@/constants/site";

export const dynamic = "force-static";
const absolute = (path: string) => `${siteConfig.url}${path}`;

export default function sitemap(): MetadataRoute.Sitemap {
  return Object.values(localizedRoutes)
    .filter((route) => route.indexable)
    .flatMap(({ paths }) => {
      const languages = Object.fromEntries(
        Object.entries(paths).map(([code, path]) => [code, absolute(path)]),
      );
      return Object.values(languages).map((url) => ({
        url,
        alternates: { languages },
      }));
    });
}
