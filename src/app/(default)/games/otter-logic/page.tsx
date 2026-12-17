import { otter } from "@/constants/games";
import GameDetailPage from "@/features/game-detail/components/GameDetailPage";
import { createGameMetadata } from "@/features/game-detail/utils/metadata";
export const metadata = createGameMetadata(otter, "en");
export default function Page() {
  return <GameDetailPage game={otter} locale="en" />;
}
