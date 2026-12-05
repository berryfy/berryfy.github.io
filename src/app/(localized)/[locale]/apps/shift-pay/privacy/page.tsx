import { notFound } from "next/navigation";

import { siteFontVariables } from "@/app/fonts";
import { siteLocales } from "@/constants/site";
import ShiftPayPrivacyPage from "@/features/legal/components/ShiftPayPrivacyPage";
import {
  shiftPayPrivacyLanguageAlternates,
  shiftPayPrivacyLocalePaths,
  shiftPayPrivacyPolicies,
} from "@/features/legal/constants/shift-pay-privacy-copy";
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
    policies: shiftPayPrivacyPolicies,
    localePaths: shiftPayPrivacyLocalePaths,
    languageAlternates: shiftPayPrivacyLanguageAlternates,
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
    <ShiftPayPrivacyPage
      locale={locale}
      fontClassName={siteFontVariables[locale]}
    />
  );
}
