import { ArrowLeft } from "lucide-react";
import Image from "next/image";
import Button from "@/components/atoms/Button";
import GooglePlayBadge from "@/components/widgets/GooglePlayBadge";
import SiteHeader from "@/components/widgets/SiteHeader";
import SiteFooter from "@/components/widgets/SiteFooter";
import { gameName, comingSoon, type FeaturedGame } from "@/constants/games";
import { gameSearchInfo } from "@/features/game-detail/utils/metadata";
import {
  homeLocalePaths,
  mainContentId,
  siteConfig,
  siteNavigation,
  siteNavigationLabels,
} from "@/constants/site";
import GameTrailer from "@/features/game-detail/components/GameTrailer";
import GameImageMotion from "@/features/game-detail/components/GameImageMotion";
import QueenWardrobe from "@/features/game-detail/components/QueenWardrobe";
import {
  backLabels,
  getGameCopy,
} from "@/features/game-detail/constants/content";
import type { PublicLocale } from "@/types/site";

const GameDetailPage = ({
  game,
  locale,
}: {
  game: FeaturedGame;
  locale: PublicLocale;
}) => {
  const copy = getGameCopy(game, locale);
  const { name, description, genre } = gameSearchInfo(game, locale);
  const url = new URL(game.paths[locale], siteConfig.url).href;
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "VideoGame",
        name,
        alternateName: name !== game.name ? game.name : undefined,
        description,
        url,
        genre,
        gamePlatform: "Android",
        image: new URL(game.image(locale), siteConfig.url).href,
        publisher: {
          "@id": siteConfig.url + "/#organization",
          "@type": "Organization",
          name: siteConfig.name,
        },
        sameAs: game.storeUrl ?? undefined,
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: siteConfig.name,
            item: new URL(homeLocalePaths[locale], siteConfig.url).href,
          },
          { "@type": "ListItem", position: 2, name, item: url },
        ],
      },
    ],
  };
  const englishScreens =
    (game.id === "lulus-potion-shop" ||
      game.id === "musepiece" ||
      game.id === "otter-logic" ||
      game.id === "zombie-care") &&
    (locale === "zh-TW" || locale === "id");
  const screenshotLocale = englishScreens ? "en" : locale.toLowerCase();
  const action = game.storeUrl ? (
    <GooglePlayBadge
      href={game.storeUrl}
      locale={locale}
      label={copy.download}
    />
  ) : (
    <p className="text-body font-semibold">{comingSoon[locale]}</p>
  );
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(data).replace(/</g, "\\u003c"),
        }}
      />
      <SiteHeader
        locale={locale}
        homeHref={homeLocalePaths[locale]}
        languagePaths={game.paths}
        navigation={siteNavigation(locale)}
        navigationLabel={siteNavigationLabels[locale]}
      />
      <main id={mainContentId}>
        <section className="mx-auto max-w-page px-4 pt-12 pb-20 sm:px-8 sm:pt-20 sm:pb-28">
          <Button
            href={homeLocalePaths[locale] + "#games"}
            variant="ghost"
            className="-ml-5"
          >
            <ArrowLeft aria-hidden="true" />
            {backLabels[locale]}
          </Button>
          <p className="mt-12 font-mono text-caption text-muted-foreground">
            {copy.eyebrow}
          </p>
          <p
            lang={
              game.id === "girls-rush" ||
              game.id === "musepiece" ||
              game.id === "otter-logic" ||
              game.id === "zombie-care"
                ? locale
                : "en"
            }
            className="mt-4 font-display text-title-md font-extrabold"
          >
            {gameName(game, locale)}
          </p>
          <h1 className="mt-5 max-w-prose font-display text-display-lg font-extrabold tracking-[-0.04em] text-pretty">
            {copy.title}
          </h1>
          <p className="mt-6 max-w-prose text-body-lg text-pretty text-muted-foreground">
            {copy.intro}
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-4">
            {"tryOn" in copy && <Button href="#wardrobe">{copy.tryOn}</Button>}
            {action}
          </div>
          <GameImageMotion variant="hero">
            <Image
              src={game.image(locale)}
              alt={game.copy[locale].imageAlt}
              width={game.width}
              height={game.height}
              sizes="(min-width: 1200px) 1136px, 100vw"
              preload
              className="h-auto w-full rounded-xl"
            />
          </GameImageMotion>
        </section>
        {game.trailerId && "trailer" in copy && (
          <GameTrailer
            videoId={game.trailerId}
            locale={locale}
            copy={copy.trailer}
          />
        )}
        {"wardrobe" in copy && (
          <QueenWardrobe
            locale={locale}
            title={copy.wardrobe}
            hint={copy.hint}
          />
        )}
        <section
          className="mx-auto max-w-page px-4 py-12 sm:px-8 sm:py-20"
          aria-labelledby="game-features-title"
        >
          <h2
            id="game-features-title"
            className="max-w-prose font-display text-display-md font-extrabold tracking-[-0.04em] text-pretty"
          >
            {copy.galleryTitle}
          </h2>
          {"screenNote" in copy && (
            <p className="mt-4 text-small text-muted-foreground">
              {copy.screenNote}
            </p>
          )}
          <div
            className={
              copy.features.length === 8
                ? "mt-12 grid gap-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8"
                : "mt-12 grid gap-12 md:grid-cols-3 md:gap-8"
            }
          >
            {copy.features.map((feature, index) => (
              <article key={feature.image}>
                <GameImageMotion
                  variant="screenshot"
                  delay={Math.min(index, 2) * 100}
                >
                  <Image
                    src={`/images/games/${game.prefix}-${feature.image}-${screenshotLocale}.webp`}
                    width={640}
                    height={1138}
                    alt={feature.alt}
                    sizes="(min-width: 768px) 320px, 90vw"
                    className="h-auto w-full rounded-md"
                  />
                </GameImageMotion>
                <h3 className="mt-6 font-display text-title-md font-extrabold tracking-[-0.03em]">
                  {feature.title}
                </h3>
                <p className="mt-3 text-body text-pretty text-muted-foreground">
                  {feature.description}
                </p>
              </article>
            ))}
          </div>
        </section>
        <section className="mx-auto max-w-page px-4 py-20 sm:px-8 sm:py-28">
          <div className="rounded-xl bg-card p-8 sm:p-12">
            <h2 className="font-display text-display-md font-extrabold tracking-[-0.04em] text-pretty">
              {copy.closing}
            </h2>
            <p className="mt-4 text-body-lg text-muted-foreground">
              {copy.closingText}
            </p>
            <div className="mt-6">{action}</div>
          </div>
        </section>
      </main>
      <SiteFooter
        locale={locale}
        homeHref={homeLocalePaths[locale]}
        languagePaths={game.paths}
      />
    </>
  );
};
export default GameDetailPage;
