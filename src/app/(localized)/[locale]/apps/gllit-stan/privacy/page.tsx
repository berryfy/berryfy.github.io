import { siteFontVariables } from "@/app/fonts";
import PrivacyPolicyPage from "@/features/legal/components/privacy-policy-page";
import {
  gllitPrivacyLanguageAlternates,
  gllitPrivacyLocalePaths,
  gllitPrivacyPolicies,
} from "@/features/legal/constants/gllit-privacy-copy";
import { createPrivacyMetadata } from "@/features/legal/utils/metadata";
import { siteLocaleRoute } from "@/lib/locale-route";

const route = siteLocaleRoute({
  metadata: (locale) =>
    createPrivacyMetadata({
      locale,
      policies: gllitPrivacyPolicies,
      localePaths: gllitPrivacyLocalePaths,
      languageAlternates: gllitPrivacyLanguageAlternates,
    }),
  page: (locale) => (
    <PrivacyPolicyPage
      locale={locale}
      fontClassName={siteFontVariables[locale]}
      policies={gllitPrivacyPolicies}
      localePaths={gllitPrivacyLocalePaths}
    />
  ),
});

export const dynamicParams = false;
export const generateStaticParams = route.generateStaticParams;
export const generateMetadata = route.generateMetadata;
export default route.Page;
