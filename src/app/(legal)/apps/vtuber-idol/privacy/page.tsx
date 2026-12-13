import { siteFontVariables } from "@/app/fonts";
import VtuberIdolPrivacyPage from "@/features/legal/components/VtuberIdolPrivacyPage";
import {
  vtuberIdolPrivacyLanguageAlternates,
  vtuberIdolPrivacyLocalePaths,
  vtuberIdolPrivacyPolicies,
} from "@/features/legal/constants/vtuber-idol-privacy-copy";
import { createPrivacyMetadata } from "@/features/legal/utils/metadata";

export const metadata = createPrivacyMetadata({
  locale: "en",
  policies: vtuberIdolPrivacyPolicies,
  localePaths: vtuberIdolPrivacyLocalePaths,
  languageAlternates: vtuberIdolPrivacyLanguageAlternates,
});

export default function Page() {
  return (
    <VtuberIdolPrivacyPage locale="en" fontClassName={siteFontVariables.en} />
  );
}
