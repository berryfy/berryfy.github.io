import { siteFontVariables } from "@/app/fonts";
import VtuberIdolPrivacyPage from "@/features/legal/components/VtuberIdolPrivacyPage";
import { createVtuberIdolExtraMetadata } from "@/features/legal/constants/vtuber-idol-privacy-locales";

export const metadata = createVtuberIdolExtraMetadata("id");

export default function Page() {
  return (
    <VtuberIdolPrivacyPage locale="id" fontClassName={siteFontVariables.en} />
  );
}
