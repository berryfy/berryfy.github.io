import { notFound } from "next/navigation";

import { siteFontVariables } from "@/app/fonts";
import { siteLocales } from "@/constants/site";
import LottocatPrivacyPage from "@/features/legal/components/LottocatPrivacyPage";
import {
  lottocatPrivacyLanguageAlternates,
  lottocatPrivacyLocalePaths,
  lottocatPrivacyPolicies,
} from "@/features/legal/constants/lottocat-privacy-copy";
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
    policies: lottocatPrivacyPolicies,
    localePaths: lottocatPrivacyLocalePaths,
    languageAlternates: lottocatPrivacyLanguageAlternates,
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
    <LottocatPrivacyPage
      locale={locale}
      fontClassName={siteFontVariables[locale]}
    />
  );
}
