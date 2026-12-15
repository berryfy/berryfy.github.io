import { notFound } from "next/navigation";

import { siteFontVariables } from "@/app/fonts";
import { siteLocales } from "@/constants/site";
import MyDemonQueenPrivacyPage from "@/features/legal/components/MyDemonQueenPrivacyPage";
import {
  myDemonQueenPrivacyLocalePaths,
  myDemonQueenPrivacyPolicies,
} from "@/features/legal/constants/my-demon-queen-privacy-copy";
import { myDemonQueenAllAlternates } from "@/features/legal/constants/my-demon-queen-privacy-locales";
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
    policies: myDemonQueenPrivacyPolicies,
    localePaths: myDemonQueenPrivacyLocalePaths,
    languageAlternates: myDemonQueenAllAlternates,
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
    <MyDemonQueenPrivacyPage
      locale={locale}
      fontClassName={siteFontVariables[locale]}
    />
  );
}
