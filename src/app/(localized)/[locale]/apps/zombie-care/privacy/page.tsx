import { siteFontVariables } from "@/app/fonts";
import ZombieCarePrivacyPage from "@/features/legal/components/ZombieCarePrivacyPage";
import {
  zombieCarePrivacyLanguageAlternates,
  zombieCarePrivacyLocalePaths,
  zombieCarePrivacyPolicies,
} from "@/features/legal/constants/zombie-care-privacy-copy";
import { createPrivacyMetadata } from "@/features/legal/utils/metadata";
import { siteLocaleRoute } from "@/lib/locale-route";

const route = siteLocaleRoute({
  metadata: (locale) =>
    createPrivacyMetadata({
      locale,
      policies: zombieCarePrivacyPolicies,
      localePaths: zombieCarePrivacyLocalePaths,
      languageAlternates: zombieCarePrivacyLanguageAlternates,
    }),
  page: (locale) => (
    <ZombieCarePrivacyPage
      locale={locale}
      fontClassName={siteFontVariables[locale]}
    />
  ),
});

export const dynamicParams = false;
export const generateStaticParams = route.generateStaticParams;
export const generateMetadata = route.generateMetadata;
export default route.Page;
