import { zombie } from "@/constants/games";
import GameDetailPage from "@/features/game-detail/components/GameDetailPage";
import { createGameMetadata } from "@/features/game-detail/utils/metadata";
export const metadata = createGameMetadata(zombie, "en");
export default function Page() {
  return <GameDetailPage game={zombie} locale="en" />;
}
