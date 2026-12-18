import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";

import { siteLocales } from "@/constants/site";
import {
  isSiteLocale,
  publicLocaleFromSlug,
  publicLocaleParams,
} from "@/lib/locale";
import type { PublicLocale, SiteLocale } from "@/types/site";

interface LocaleRouteProps {
  params: Promise<{ locale: string }>;
}

interface LocaleRouteOptions<Locale> {
  metadata: (locale: Locale) => Metadata | Promise<Metadata>;
  page: (locale: Locale) => ReactNode;
}

// `[locale]` 동적 경로의 공통 뼈대. 페이지 파일에서는 아래처럼 다시 내보낸다.
//   const route = siteLocaleRoute({ metadata, page });
//   export const dynamicParams = false; // 세그먼트 설정은 페이지 파일에 글자 그대로 둔다.
//   export const generateStaticParams = route.generateStaticParams;
//   export const generateMetadata = route.generateMetadata;
//   export default route.Page;

// 영어·한국어·일본어(SiteLocale) 경로. 지원하지 않는 언어는 404.
export const siteLocaleRoute = ({
  metadata,
  page,
}: LocaleRouteOptions<SiteLocale>) => {
  const resolve = async ({ params }: LocaleRouteProps) => {
    const { locale } = await params;
    if (!isSiteLocale(locale)) notFound();
    return locale;
  };

  return {
    generateStaticParams: () => siteLocales.map((locale) => ({ locale })),
    generateMetadata: async (props: LocaleRouteProps) =>
      metadata(await resolve(props)),
    Page: async (props: LocaleRouteProps) => page(await resolve(props)),
  };
};

// 영어를 뺀 공개 언어(`/ko/`·`/ja/`·`/zh-tw/`·`/id/`) 경로. 영어 페이지는 접두사 없는 경로가 맡는다.
export const publicLocaleRoute = ({
  metadata,
  page,
}: LocaleRouteOptions<PublicLocale>) => {
  const resolve = async ({ params }: LocaleRouteProps) =>
    publicLocaleFromSlug((await params).locale);

  return {
    generateStaticParams: () => publicLocaleParams(),
    generateMetadata: async (props: LocaleRouteProps) => {
      const locale = await resolve(props);
      return locale ? metadata(locale) : {};
    },
    Page: async (props: LocaleRouteProps) => {
      const locale = await resolve(props);
      if (!locale || locale === "en") notFound();
      return page(locale);
    },
  };
};
