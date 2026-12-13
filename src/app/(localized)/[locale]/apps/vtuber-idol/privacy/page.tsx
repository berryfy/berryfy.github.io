import { notFound } from "next/navigation";

import { siteFontVariables } from "@/app/fonts";
import { siteLocales } from "@/constants/site";
import VtuberIdolPrivacyPage from "@/features/legal/components/VtuberIdolPrivacyPage";
import {
  vtuberIdolPrivacyLocalePaths,
  vtuberIdolPrivacyPolicies,
} from "@/features/legal/constants/vtuber-idol-privacy-copy";
import { vtuberIdolAllAlternates } from "@/features/legal/constants/vtuber-idol-privacy-locales";
import { createPrivacyMetadata } from "@/features/legal/utils/metadata";
import { isSiteLocale } from "@/lib/locale";

export const dynamicParams = false;

export function generateStaticParams() {
  return siteLocales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!isSiteLocale(locale)) {
    notFound();
  }

  return createPrivacyMetadata({
    locale,
    policies: vtuberIdolPrivacyPolicies,
    localePaths: vtuberIdolPrivacyLocalePaths,
    languageAlternates: vtuberIdolAllAlternates,
  });
}

export default async function Page({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!isSiteLocale(locale)) {
    notFound();
  }

  return (
    <VtuberIdolPrivacyPage
      locale={locale}
      fontClassName={siteFontVariables[locale]}
    />
  );
}
