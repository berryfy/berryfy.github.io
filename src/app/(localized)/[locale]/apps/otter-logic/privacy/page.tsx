import { siteFontVariables } from "@/app/fonts";
import OtterLogicPrivacyPage from "@/features/legal/components/OtterLogicPrivacyPage";
import {
  otterLogicPrivacyLanguageAlternates,
  otterLogicPrivacyLocalePaths,
  otterLogicPrivacyPolicies,
} from "@/features/legal/constants/otter-logic-privacy-copy";
import { createPrivacyMetadata } from "@/features/legal/utils/metadata";
import { siteLocaleRoute } from "@/lib/locale-route";

const route = siteLocaleRoute({
  metadata: (locale) =>
    createPrivacyMetadata({
      locale,
      policies: otterLogicPrivacyPolicies,
      localePaths: otterLogicPrivacyLocalePaths,
      languageAlternates: otterLogicPrivacyLanguageAlternates,
    }),
  page: (locale) => (
    <OtterLogicPrivacyPage
      locale={locale}
      fontClassName={siteFontVariables[locale]}
    />
  ),
});

export const dynamicParams = false;
export const generateStaticParams = route.generateStaticParams;
export const generateMetadata = route.generateMetadata;
export default route.Page;
