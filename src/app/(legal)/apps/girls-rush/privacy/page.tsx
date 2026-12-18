import { siteFontVariables } from "@/app/fonts";
import GirlsRushPrivacyPage from "@/features/legal/components/GirlsRushPrivacyPage";
import {
  girlsRushPrivacyLocalePaths,
  girlsRushPrivacyPolicies,
} from "@/features/legal/constants/girls-rush-privacy-copy";
import { girlsRushAllAlternates } from "@/features/legal/constants/girls-rush-privacy-locales";
import { createPrivacyMetadata } from "@/features/legal/utils/metadata";

export const metadata = createPrivacyMetadata({
  locale: "en",
  policies: girlsRushPrivacyPolicies,
  localePaths: girlsRushPrivacyLocalePaths,
  languageAlternates: girlsRushAllAlternates,
});

export default function Page() {
  return (
    <GirlsRushPrivacyPage locale="en" fontClassName={siteFontVariables.en} />
  );
}
