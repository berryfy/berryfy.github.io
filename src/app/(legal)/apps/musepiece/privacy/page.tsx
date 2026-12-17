import { siteFontVariables } from "@/app/fonts";
import MusePiecePrivacyPage from "@/features/legal/components/MusePiecePrivacyPage";
import {
  musePiecePrivacyLanguageAlternates,
  musePiecePrivacyLocalePaths,
  musePiecePrivacyPolicies,
} from "@/features/legal/constants/musepiece-privacy-copy";
import { createPrivacyMetadata } from "@/features/legal/utils/metadata";

export const metadata = createPrivacyMetadata({
  locale: "en",
  policies: musePiecePrivacyPolicies,
  localePaths: musePiecePrivacyLocalePaths,
  languageAlternates: musePiecePrivacyLanguageAlternates,
});

export default function Page() {
  return (
    <MusePiecePrivacyPage locale="en" fontClassName={siteFontVariables.en} />
  );
}
