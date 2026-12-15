import { siteFontVariables } from "@/app/fonts";
import MyDemonQueenPrivacyPage from "@/features/legal/components/MyDemonQueenPrivacyPage";
import { createMyDemonQueenExtraMetadata } from "@/features/legal/constants/my-demon-queen-privacy-locales";

export const metadata = createMyDemonQueenExtraMetadata("id");

export default function Page() {
  return (
    <MyDemonQueenPrivacyPage locale="id" fontClassName={siteFontVariables.en} />
  );
}
