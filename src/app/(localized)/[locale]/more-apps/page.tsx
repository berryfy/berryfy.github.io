import { notFound } from "next/navigation";

import { siteFontVariables } from "@/app/fonts";

import MoreAppsPage from "@/features/more-apps/components/more-apps-page";
import { createMoreAppsMetadata } from "@/features/more-apps/utils/metadata";
import { publicLocaleFromSlug, publicLocaleParams } from "@/lib/locale";

export const dynamicParams = false;

export function generateStaticParams() {
  return publicLocaleParams(true);
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const locale = publicLocaleFromSlug((await params).locale);

  if (!locale) {
    notFound();
  }

  return createMoreAppsMetadata(locale);
}

export default async function Page({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const locale = publicLocaleFromSlug((await params).locale);

  if (!locale) {
    notFound();
  }

  return (
    <MoreAppsPage locale={locale} fontClassName={siteFontVariables[locale]} />
  );
}
