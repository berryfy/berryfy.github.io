import { siteFontVariables } from "@/app/fonts";
import PrivacyPolicyPage from "@/features/legal/components/privacy-policy-page";
import {
  fearnotPrivacyLanguageAlternates,
  fearnotPrivacyLocalePaths,
  fearnotPrivacyPolicies,
} from "@/features/legal/constants/fearnot-privacy-copy";
import { createPrivacyMetadata } from "@/features/legal/utils/metadata";
import { siteLocaleRoute } from "@/lib/locale-route";

const route = siteLocaleRoute({
  metadata: (locale) =>
    createPrivacyMetadata({
      locale,
      policies: fearnotPrivacyPolicies,
      localePaths: fearnotPrivacyLocalePaths,
      languageAlternates: fearnotPrivacyLanguageAlternates,
    }),
  page: (locale) => (
    <PrivacyPolicyPage
      locale={locale}
      fontClassName={siteFontVariables[locale]}
      policies={fearnotPrivacyPolicies}
      localePaths={fearnotPrivacyLocalePaths}
    />
  ),
});

export const dynamicParams = false;
export const generateStaticParams = route.generateStaticParams;
export const generateMetadata = route.generateMetadata;
export default route.Page;
