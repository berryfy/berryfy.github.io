import SiteFooter from "@/components/widgets/SiteFooter";
import SiteHeader from "@/components/widgets/SiteHeader";
import { featuredGames } from "@/constants/games";
import {
  homeLocalePaths,
  localizedRoutes,
  mainContentId,
  siteNavigation,
  siteNavigationLabels,
} from "@/constants/site";
import FeaturedGameCard from "@/features/home/components/FeaturedGameCard";
import { featuredGamesCopy } from "@/features/home/constants/featured-games";
import type { PublicLocale } from "@/types/site";

// 홈 '게임 더 보기'가 이어지는 전체 게임 목록.
const GamesPage = ({ locale }: { locale: PublicLocale }) => {
  const copy = featuredGamesCopy[locale];

  return (
    <>
      <SiteHeader
        locale={locale}
        homeHref={homeLocalePaths[locale]}
        languagePaths={localizedRoutes.games.paths}
        navigation={siteNavigation(locale)}
        navigationLabel={siteNavigationLabels[locale]}
      />
      <main id={mainContentId} className="flex-1">
        <section className="mx-auto max-w-page px-4 pt-16 pb-20 sm:px-8 sm:pt-24 sm:pb-28">
          <p className="font-mono text-caption text-muted-foreground">
            {copy.label}
          </p>
          <h1 className="mt-5 max-w-prose font-display text-display-lg font-extrabold tracking-[-0.04em] text-pretty">
            {copy.pageTitle}
          </h1>
          <p className="mt-5 max-w-prose text-body text-pretty text-muted-foreground">
            {copy.pageDescription}
          </p>
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {featuredGames.map((game) => (
              <FeaturedGameCard
                key={game.id}
                game={game}
                locale={locale}
                headingLevel="h2"
              />
            ))}
          </div>
        </section>
      </main>
      <SiteFooter
        locale={locale}
        homeHref={homeLocalePaths[locale]}
        languagePaths={localizedRoutes.games.paths}
      />
    </>
  );
};

export default GamesPage;
