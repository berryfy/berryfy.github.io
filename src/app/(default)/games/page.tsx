import GamesPage from "@/features/home/components/GamesPage";
import { createGamesMetadata } from "@/features/home/utils/games-metadata";

export const metadata = createGamesMetadata("en");

export default function Page() {
  return <GamesPage locale="en" />;
}
