import { siteFontVariables } from "@/app/fonts";
import GirlsRushPrivacyPage from "@/features/legal/components/GirlsRushPrivacyPage";
import { createGirlsRushExtraMetadata } from "@/features/legal/constants/girls-rush-privacy-locales";

export const metadata = createGirlsRushExtraMetadata("id");

export default function Page() {
  return (
    <GirlsRushPrivacyPage locale="id" fontClassName={siteFontVariables.en} />
  );
}
