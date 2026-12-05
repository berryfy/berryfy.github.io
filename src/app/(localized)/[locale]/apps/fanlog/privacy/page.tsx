import { notFound } from "next/navigation";

import { siteFontVariables } from "@/app/fonts";
import { siteLocales } from "@/constants/site";
import FanlogPrivacyPage from "@/features/legal/components/FanlogPrivacyPage";
import {
  fanlogPrivacyLanguageAlternates,
  fanlogPrivacyLocalePaths,
  fanlogPrivacyPolicies,
} from "@/features/legal/constants/fanlog-privacy-copy";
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
    policies: fanlogPrivacyPolicies,
    localePaths: fanlogPrivacyLocalePaths,
    languageAlternates: fanlogPrivacyLanguageAlternates,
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
    <FanlogPrivacyPage
      locale={locale}
      fontClassName={siteFontVariables[locale]}
    />
  );
}
