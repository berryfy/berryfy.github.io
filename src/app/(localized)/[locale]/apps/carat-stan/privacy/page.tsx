import { siteFontVariables } from "@/app/fonts";
import PrivacyPolicyPage from "@/features/legal/components/privacy-policy-page";
import {
  caratPrivacyLanguageAlternates,
  caratPrivacyLocalePaths,
  caratPrivacyPolicies,
} from "@/features/legal/constants/carat-privacy-copy";
import { createPrivacyMetadata } from "@/features/legal/utils/metadata";
import { siteLocaleRoute } from "@/lib/locale-route";

const route = siteLocaleRoute({
  metadata: (locale) =>
    createPrivacyMetadata({
      locale,
      policies: caratPrivacyPolicies,
      localePaths: caratPrivacyLocalePaths,
      languageAlternates: caratPrivacyLanguageAlternates,
    }),
  page: (locale) => (
    <PrivacyPolicyPage
      locale={locale}
      fontClassName={siteFontVariables[locale]}
      policies={caratPrivacyPolicies}
      localePaths={caratPrivacyLocalePaths}
    />
  ),
});

export const dynamicParams = false;
export const generateStaticParams = route.generateStaticParams;
export const generateMetadata = route.generateMetadata;
export default route.Page;
