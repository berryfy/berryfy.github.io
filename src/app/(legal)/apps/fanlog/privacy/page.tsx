import { siteFontVariables } from "@/app/fonts";
import FanlogPrivacyPage from "@/features/legal/components/FanlogPrivacyPage";
import {
  fanlogPrivacyLanguageAlternates,
  fanlogPrivacyLocalePaths,
  fanlogPrivacyPolicies,
} from "@/features/legal/constants/fanlog-privacy-copy";
import { createPrivacyMetadata } from "@/features/legal/utils/metadata";

export const metadata = createPrivacyMetadata({
  locale: "en",
  policies: fanlogPrivacyPolicies,
  localePaths: fanlogPrivacyLocalePaths,
  languageAlternates: fanlogPrivacyLanguageAlternates,
});

export default function Page() {
  return <FanlogPrivacyPage locale="en" fontClassName={siteFontVariables.en} />;
}
