import { ArrowRight } from "lucide-react";

import Button from "@/components/atoms/Button";
import { featuredGames } from "@/constants/games";
import { localizedRoutes } from "@/constants/site";
import FeaturedGameCard from "@/features/home/components/FeaturedGameCard";
import { featuredGamesCopy } from "@/features/home/constants/featured-games";
import type { PublicLocale } from "@/types/site";

// 홈에는 두 줄(넓은 화면 3열 기준)만 보이고 전체 목록은 게임 페이지에서 본다.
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
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featuredGames.slice(0, visibleCount).map((game) => (
            <FeaturedGameCard key={game.id} game={game} locale={locale} />
          ))}
        </div>
        <div className="mt-8 flex justify-center">
          <Button href={localizedRoutes.games.paths[locale]} variant="outline">
            {copy.more}
            <ArrowRight aria-hidden="true" />
          </Button>
        </div>
      </div>
    </section>
  );
};

export default FeaturedGamesSection;
