import { siteFontVariables } from "@/app/fonts";
import PrivacyPolicyPage from "@/features/legal/components/privacy-policy-page";
import {
  pawmpawmPrivacyLanguageAlternates,
  pawmpawmPrivacyLocalePaths,
  pawmpawmPrivacyPolicies,
} from "@/features/legal/constants/pawmpawm-privacy-copy";
import { createPrivacyMetadata } from "@/features/legal/utils/metadata";
import { siteLocaleRoute } from "@/lib/locale-route";

const route = siteLocaleRoute({
  metadata: (locale) =>
    createPrivacyMetadata({
      locale,
      policies: pawmpawmPrivacyPolicies,
      localePaths: pawmpawmPrivacyLocalePaths,
      languageAlternates: pawmpawmPrivacyLanguageAlternates,
    }),
  page: (locale) => (
    <PrivacyPolicyPage
      locale={locale}
      fontClassName={siteFontVariables[locale]}
      policies={pawmpawmPrivacyPolicies}
      localePaths={pawmpawmPrivacyLocalePaths}
    />
  ),
});

export const dynamicParams = false;
export const generateStaticParams = route.generateStaticParams;
export const generateMetadata = route.generateMetadata;
export default route.Page;
