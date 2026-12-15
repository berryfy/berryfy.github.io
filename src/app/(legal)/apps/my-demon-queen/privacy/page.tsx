import { siteFontVariables } from "@/app/fonts";
import MyDemonQueenPrivacyPage from "@/features/legal/components/MyDemonQueenPrivacyPage";
import {
  myDemonQueenPrivacyLocalePaths,
  myDemonQueenPrivacyPolicies,
} from "@/features/legal/constants/my-demon-queen-privacy-copy";
import { myDemonQueenAllAlternates } from "@/features/legal/constants/my-demon-queen-privacy-locales";
import { createPrivacyMetadata } from "@/features/legal/utils/metadata";

export const metadata = createPrivacyMetadata({
  locale: "en",
  policies: myDemonQueenPrivacyPolicies,
  localePaths: myDemonQueenPrivacyLocalePaths,
  languageAlternates: myDemonQueenAllAlternates,
});

export default function Page() {
  return (
    <MyDemonQueenPrivacyPage locale="en" fontClassName={siteFontVariables.en} />
  );
}
