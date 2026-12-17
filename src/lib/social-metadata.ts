import type { Metadata } from "next";

import { siteAssets } from "@/constants/assets";
import { localeDetails, siteConfig } from "@/constants/site";
import type { PublicLocale } from "@/types/site";

interface SocialMetadataOptions {
  locale: PublicLocale;
  path: string;
  title: string;
  description: string;
  image?: { url: string; width: number; height: number; alt: string };
}

export function createSocialMetadata({
  locale,
  path,
  title,
  description,
  image,
}: SocialMetadataOptions): Pick<Metadata, "openGraph" | "twitter"> {
  return {
    openGraph: {
      type: "website",
      siteName: siteConfig.name,
      locale: localeDetails[locale].openGraphLocale,
      url: path,
      title,
      description,
      images: [
        image ?? {
          url: siteAssets.socialPreview,
          width: 1200,
          height: 630,
          alt: siteConfig.name,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image?.url ?? siteAssets.socialPreview],
    },
  };
}
