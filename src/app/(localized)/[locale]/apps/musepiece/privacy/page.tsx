import { notFound } from "next/navigation";

import { siteFontVariables } from "@/app/fonts";
import { siteLocales } from "@/constants/site";
import MusePiecePrivacyPage from "@/features/legal/components/MusePiecePrivacyPage";
import {
  musePiecePrivacyLanguageAlternates,
  musePiecePrivacyLocalePaths,
  musePiecePrivacyPolicies,
} from "@/features/legal/constants/musepiece-privacy-copy";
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
    policies: musePiecePrivacyPolicies,
    localePaths: musePiecePrivacyLocalePaths,
    languageAlternates: musePiecePrivacyLanguageAlternates,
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
    <MusePiecePrivacyPage
      locale={locale}
      fontClassName={siteFontVariables[locale]}
    />
  );
}
