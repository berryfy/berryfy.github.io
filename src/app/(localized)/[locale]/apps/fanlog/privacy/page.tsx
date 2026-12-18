import { siteFontVariables } from "@/app/fonts";
import FanlogPrivacyPage from "@/features/legal/components/FanlogPrivacyPage";
import {
  fanlogPrivacyLanguageAlternates,
  fanlogPrivacyLocalePaths,
  fanlogPrivacyPolicies,
} from "@/features/legal/constants/fanlog-privacy-copy";
import { createPrivacyMetadata } from "@/features/legal/utils/metadata";
import { siteLocaleRoute } from "@/lib/locale-route";

const route = siteLocaleRoute({
  metadata: (locale) =>
    createPrivacyMetadata({
      locale,
      policies: fanlogPrivacyPolicies,
      localePaths: fanlogPrivacyLocalePaths,
      languageAlternates: fanlogPrivacyLanguageAlternates,
    }),
  page: (locale) => (
    <FanlogPrivacyPage
      locale={locale}
      fontClassName={siteFontVariables[locale]}
    />
  ),
});

export const dynamicParams = false;
export const generateStaticParams = route.generateStaticParams;
export const generateMetadata = route.generateMetadata;
export default route.Page;
