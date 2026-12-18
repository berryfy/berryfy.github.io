import { siteFontVariables } from "@/app/fonts";
import PrivacyPolicyPage from "@/features/legal/components/privacy-policy-page";
import {
  moaPrivacyLanguageAlternates,
  moaPrivacyLocalePaths,
  moaPrivacyPolicies,
} from "@/features/legal/constants/moa-privacy-copy";
import { createPrivacyMetadata } from "@/features/legal/utils/metadata";
import { siteLocaleRoute } from "@/lib/locale-route";

const route = siteLocaleRoute({
  metadata: (locale) =>
    createPrivacyMetadata({
      locale,
      policies: moaPrivacyPolicies,
      localePaths: moaPrivacyLocalePaths,
      languageAlternates: moaPrivacyLanguageAlternates,
    }),
  page: (locale) => (
    <PrivacyPolicyPage
      locale={locale}
      fontClassName={siteFontVariables[locale]}
      policies={moaPrivacyPolicies}
      localePaths={moaPrivacyLocalePaths}
    />
  ),
});

export const dynamicParams = false;
export const generateStaticParams = route.generateStaticParams;
export const generateMetadata = route.generateMetadata;
export default route.Page;
