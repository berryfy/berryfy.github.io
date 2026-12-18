import { siteFontVariables } from "@/app/fonts";
import GirlsRushPrivacyPage from "@/features/legal/components/GirlsRushPrivacyPage";
import {
  girlsRushPrivacyLocalePaths,
  girlsRushPrivacyPolicies,
} from "@/features/legal/constants/girls-rush-privacy-copy";
import { girlsRushAllAlternates } from "@/features/legal/constants/girls-rush-privacy-locales";
import { createPrivacyMetadata } from "@/features/legal/utils/metadata";
import { siteLocaleRoute } from "@/lib/locale-route";

const route = siteLocaleRoute({
  metadata: (locale) =>
    createPrivacyMetadata({
      locale,
      policies: girlsRushPrivacyPolicies,
      localePaths: girlsRushPrivacyLocalePaths,
      languageAlternates: girlsRushAllAlternates,
    }),
  page: (locale) => (
    <GirlsRushPrivacyPage
      locale={locale}
      fontClassName={siteFontVariables[locale]}
    />
  ),
});

export const dynamicParams = false;
export const generateStaticParams = route.generateStaticParams;
export const generateMetadata = route.generateMetadata;
export default route.Page;
