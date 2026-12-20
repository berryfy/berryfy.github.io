import GamesPage from "@/features/home/components/GamesPage";
import { createGamesMetadata } from "@/features/home/utils/games-metadata";
import { publicLocaleRoute } from "@/lib/locale-route";

const route = publicLocaleRoute({
  metadata: (locale) => createGamesMetadata(locale),
  page: (locale) => <GamesPage locale={locale} />,
});

export const dynamicParams = false;
export const generateStaticParams = route.generateStaticParams;
export const generateMetadata = route.generateMetadata;
export default route.Page;
