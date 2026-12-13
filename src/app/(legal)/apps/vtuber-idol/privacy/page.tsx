import { siteFontVariables } from "@/app/fonts";
import VtuberIdolPrivacyPage from "@/features/legal/components/VtuberIdolPrivacyPage";
import {
  vtuberIdolPrivacyLocalePaths,
  vtuberIdolPrivacyPolicies,
} from "@/features/legal/constants/vtuber-idol-privacy-copy";
import { vtuberIdolAllAlternates } from "@/features/legal/constants/vtuber-idol-privacy-locales";
import { createPrivacyMetadata } from "@/features/legal/utils/metadata";

export const metadata = createPrivacyMetadata({
  locale: "en",
  policies: vtuberIdolPrivacyPolicies,
  localePaths: vtuberIdolPrivacyLocalePaths,
  languageAlternates: vtuberIdolAllAlternates,
});

export default function Page() {
  return (
    <VtuberIdolPrivacyPage locale="en" fontClassName={siteFontVariables.en} />
  );
}
