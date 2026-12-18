import { siteFontVariables } from "@/app/fonts";
import PrivacyPolicyPage from "@/features/legal/components/privacy-policy-page";
import {
  neverlandPrivacyLanguageAlternates,
  neverlandPrivacyLocalePaths,
  neverlandPrivacyPolicies,
} from "@/features/legal/constants/neverland-privacy-copy";
import { createPrivacyMetadata } from "@/features/legal/utils/metadata";
import { siteLocaleRoute } from "@/lib/locale-route";

const route = siteLocaleRoute({
  metadata: (locale) =>
    createPrivacyMetadata({
      locale,
      policies: neverlandPrivacyPolicies,
      localePaths: neverlandPrivacyLocalePaths,
      languageAlternates: neverlandPrivacyLanguageAlternates,
    }),
  page: (locale) => (
    <PrivacyPolicyPage
      locale={locale}
      fontClassName={siteFontVariables[locale]}
      policies={neverlandPrivacyPolicies}
      localePaths={neverlandPrivacyLocalePaths}
    />
  ),
});

export const dynamicParams = false;
export const generateStaticParams = route.generateStaticParams;
export const generateMetadata = route.generateMetadata;
export default route.Page;
