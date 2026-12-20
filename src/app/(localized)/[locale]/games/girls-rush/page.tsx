import { girlsRush } from "@/constants/games";
import GameDetailPage from "@/features/game-detail/components/GameDetailPage";
import { createGameMetadata } from "@/features/game-detail/utils/metadata";
import { publicLocaleRoute } from "@/lib/locale-route";

const route = publicLocaleRoute({
  metadata: (locale) => createGameMetadata(girlsRush, locale),
  page: (locale) => <GameDetailPage game={girlsRush} locale={locale} />,
});

export const dynamicParams = false;
export const generateStaticParams = route.generateStaticParams;
export const generateMetadata = route.generateMetadata;
export default route.Page;
