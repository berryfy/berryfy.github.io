import { siteFontVariables } from "@/app/fonts";
import OtterLogicPrivacyPage from "@/features/legal/components/OtterLogicPrivacyPage";
import {
  otterLogicPrivacyLanguageAlternates,
  otterLogicPrivacyLocalePaths,
  otterLogicPrivacyPolicies,
} from "@/features/legal/constants/otter-logic-privacy-copy";
import { createPrivacyMetadata } from "@/features/legal/utils/metadata";

export const metadata = createPrivacyMetadata({
  locale: "en",
  policies: otterLogicPrivacyPolicies,
  localePaths: otterLogicPrivacyLocalePaths,
  languageAlternates: otterLogicPrivacyLanguageAlternates,
});

export default function Page() {
  return (
    <OtterLogicPrivacyPage locale="en" fontClassName={siteFontVariables.en} />
  );
}
