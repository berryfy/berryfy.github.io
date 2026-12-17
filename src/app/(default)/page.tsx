import type { Metadata } from "next";

import { siteConfig } from "@/constants/site";
import HomePage from "@/features/home/components/HomePage";
import { siteCopy } from "@/features/home/constants/site-content";
import { createHomeMetadata } from "@/features/home/utils/metadata";

const defaultLocale = siteConfig.defaultLocale;

export const metadata: Metadata = {
  ...createHomeMetadata(defaultLocale, siteCopy[defaultLocale]),
  verification: {
    other: {
      "naver-site-verification": "16950b6b1aff24286381f4223349aa6d52d96386",
    },
  },
};

export default function EnglishHomePage() {
  return <HomePage locale={defaultLocale} copy={siteCopy[defaultLocale]} />;
}
