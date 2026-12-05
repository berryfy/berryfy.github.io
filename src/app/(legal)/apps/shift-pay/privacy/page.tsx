import { siteFontVariables } from "@/app/fonts";
import ShiftPayPrivacyPage from "@/features/legal/components/ShiftPayPrivacyPage";
import {
  shiftPayPrivacyLanguageAlternates,
  shiftPayPrivacyLocalePaths,
  shiftPayPrivacyPolicies,
} from "@/features/legal/constants/shift-pay-privacy-copy";
import { createPrivacyMetadata } from "@/features/legal/utils/metadata";

export const metadata = createPrivacyMetadata({
  locale: "en",
  policies: shiftPayPrivacyPolicies,
  localePaths: shiftPayPrivacyLocalePaths,
  languageAlternates: shiftPayPrivacyLanguageAlternates,
});

export default function Page() {
  return (
    <ShiftPayPrivacyPage locale="en" fontClassName={siteFontVariables.en} />
  );
}
