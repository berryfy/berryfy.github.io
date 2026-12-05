import { siteFontVariables } from "@/app/fonts";
import LottocatPrivacyPage from "@/features/legal/components/LottocatPrivacyPage";
import {
  lottocatPrivacyLanguageAlternates,
  lottocatPrivacyLocalePaths,
  lottocatPrivacyPolicies,
} from "@/features/legal/constants/lottocat-privacy-copy";
import { createPrivacyMetadata } from "@/features/legal/utils/metadata";

export const metadata = createPrivacyMetadata({
  locale: "en",
  policies: lottocatPrivacyPolicies,
  localePaths: lottocatPrivacyLocalePaths,
  languageAlternates: lottocatPrivacyLanguageAlternates,
});

export default function Page() {
  return (
    <LottocatPrivacyPage locale="en" fontClassName={siteFontVariables.en} />
  );
}
