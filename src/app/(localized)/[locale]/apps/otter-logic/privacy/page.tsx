import { notFound } from "next/navigation";

import { siteFontVariables } from "@/app/fonts";
import { siteLocales } from "@/constants/site";
import OtterLogicPrivacyPage from "@/features/legal/components/OtterLogicPrivacyPage";
import {
  otterLogicPrivacyLanguageAlternates,
  otterLogicPrivacyLocalePaths,
  otterLogicPrivacyPolicies,
} from "@/features/legal/constants/otter-logic-privacy-copy";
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
    policies: otterLogicPrivacyPolicies,
    localePaths: otterLogicPrivacyLocalePaths,
    languageAlternates: otterLogicPrivacyLanguageAlternates,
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
    <OtterLogicPrivacyPage
      locale={locale}
      fontClassName={siteFontVariables[locale]}
    />
  );
}
