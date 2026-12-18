import SiteFooter from "@/components/widgets/SiteFooter";
import SiteHeader from "@/components/widgets/SiteHeader";
import {
  homeLocalePaths,
  localeDetails,
  localizedRoutes,
  mainContentId,
} from "@/constants/site";
import AboutSection from "@/features/home/components/AboutSection";
import FeaturedGamesSection from "@/features/home/components/FeaturedGamesSection";
import HeroSection from "@/features/home/components/HeroSection";
import LatestPostsSection from "@/features/home/components/LatestPostsSection";
import ProductsSection from "@/features/home/components/ProductsSection";
import StructuredData from "@/features/home/components/StructuredData";
import { homeSections } from "@/features/home/constants/sections";
import type { SiteCopy } from "@/features/home/types/home";
import type { PublicLocale } from "@/types/site";

interface HomePageProps {
  locale: PublicLocale;
  copy: SiteCopy;
}

// 섹션은 디자인 시스템 기준으로 하나씩 새로 만든다. 첫 화면·추천 게임·제품·블로그 새 글·소개 순서다.
const HomePage = ({ locale, copy }: HomePageProps) => {
  const navigation = [
    { label: copy.navigation.products, href: `#${homeSections.products}` },
    { label: copy.navigation.about, href: `#${homeSections.about}` },
    { label: copy.navigation.blog, href: localizedRoutes.blog.paths[locale] },
    { label: copy.navigation.contact, href: `#${homeSections.contact}` },
  ];

  return (
    <>
      <StructuredData locale={locale} description={copy.description} />
      <SiteHeader
        homeHref={localeDetails[locale].path}
        locale={locale}
        languagePaths={homeLocalePaths}
        navigation={navigation}
        navigationLabel={copy.navigationLabel}
      />
      <main id={mainContentId} className="min-h-screen">
        <HeroSection description={copy.hero.description} />
        <FeaturedGamesSection locale={locale} />
        <ProductsSection
          locale={locale}
          label={copy.navigation.products}
          copy={copy.products}
        />
        <LatestPostsSection locale={locale} />
        <AboutSection
          label={copy.navigation.about}
          description={copy.about.description}
        />
      </main>
      <SiteFooter
        locale={locale}
        homeHref={localeDetails[locale].path}
        languagePaths={homeLocalePaths}
      />
    </>
  );
};

export default HomePage;
