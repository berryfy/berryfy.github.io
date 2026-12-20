import { featuredGames } from "@/constants/games";
import FeaturedGameCard from "@/features/home/components/FeaturedGameCard";
import FeaturedGamesGrid from "@/features/home/components/FeaturedGamesGrid";
import { featuredGamesCopy } from "@/features/home/constants/featured-games";
import type { PublicLocale } from "@/types/site";

// 처음에는 두 줄(넓은 화면 3열 기준)만 보이고 나머지는 '더 보기'로 펼친다.
const visibleCount = 6;

const FeaturedGamesSection = ({ locale }: { locale: PublicLocale }) => {
  const copy = featuredGamesCopy[locale];

  return (
    <section
      id="games"
      aria-labelledby="featured-games-title"
      className="scroll-mt-24 pb-12 sm:pb-20"
    >
      <div className="mx-auto max-w-page px-4 sm:px-8">
        <p className="font-mono text-caption text-muted-foreground">
          {copy.label}
        </p>
        <h2
          id="featured-games-title"
          className="mt-3 max-w-prose font-display text-display-md font-extrabold tracking-[-0.04em] text-pretty"
        >
          {copy.title}
        </h2>
        <FeaturedGamesGrid
          moreLabel={copy.more}
          more={featuredGames.slice(visibleCount).map((game) => (
            <FeaturedGameCard key={game.id} game={game} locale={locale} />
          ))}
        >
          {featuredGames.slice(0, visibleCount).map((game) => (
            <FeaturedGameCard key={game.id} game={game} locale={locale} />
          ))}
        </FeaturedGamesGrid>
      </div>
    </section>
  );
};

export default FeaturedGamesSection;
