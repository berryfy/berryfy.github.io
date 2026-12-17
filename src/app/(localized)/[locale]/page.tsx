import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { siteConfig } from "@/constants/site";
import HomePage from "@/features/home/components/HomePage";
import { siteCopy } from "@/features/home/constants/site-content";
import { createHomeMetadata } from "@/features/home/utils/metadata";
import { publicLocaleFromSlug, publicLocaleParams } from "@/lib/locale";

interface LocalizedHomePageProps {
  params: Promise<{ locale: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return publicLocaleParams();
}

export async function generateMetadata({
  params,
}: LocalizedHomePageProps): Promise<Metadata> {
  const locale = publicLocaleFromSlug((await params).locale);

  if (!locale || locale === siteConfig.defaultLocale) {
    return {};
  }

  return createHomeMetadata(locale, siteCopy[locale]);
}

export default async function LocalizedHomePage({
  params,
}: LocalizedHomePageProps) {
  const locale = publicLocaleFromSlug((await params).locale);

  if (!locale || locale === siteConfig.defaultLocale) {
    notFound();
  }

  return <HomePage locale={locale} copy={siteCopy[locale]} />;
}
