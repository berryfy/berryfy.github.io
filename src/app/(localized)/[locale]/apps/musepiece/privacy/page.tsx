import { siteFontVariables } from "@/app/fonts";
import MusePiecePrivacyPage from "@/features/legal/components/MusePiecePrivacyPage";
import {
  musePiecePrivacyLanguageAlternates,
  musePiecePrivacyLocalePaths,
  musePiecePrivacyPolicies,
} from "@/features/legal/constants/musepiece-privacy-copy";
import { createPrivacyMetadata } from "@/features/legal/utils/metadata";
import { siteLocaleRoute } from "@/lib/locale-route";

const route = siteLocaleRoute({
  metadata: (locale) =>
    createPrivacyMetadata({
      locale,
      policies: musePiecePrivacyPolicies,
      localePaths: musePiecePrivacyLocalePaths,
      languageAlternates: musePiecePrivacyLanguageAlternates,
    }),
  page: (locale) => (
    <MusePiecePrivacyPage
      locale={locale}
      fontClassName={siteFontVariables[locale]}
    />
  ),
});

export const dynamicParams = false;
export const generateStaticParams = route.generateStaticParams;
export const generateMetadata = route.generateMetadata;
export default route.Page;
