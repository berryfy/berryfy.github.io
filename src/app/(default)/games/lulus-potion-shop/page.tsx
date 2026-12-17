import { lulu } from "@/constants/games";
import GameDetailPage from "@/features/game-detail/components/GameDetailPage";
import { createGameMetadata } from "@/features/game-detail/utils/metadata";
export const metadata = createGameMetadata(lulu, "en");
export default function Page() {
  return <GameDetailPage game={lulu} locale="en" />;
}
