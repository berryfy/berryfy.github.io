import { siteFontVariables } from "@/app/fonts";
import PrivacyPolicyPage from "@/features/legal/components/privacy-policy-page";
import {
  divePrivacyLanguageAlternates,
  divePrivacyLocalePaths,
  divePrivacyPolicies,
} from "@/features/legal/constants/dive-privacy-copy";
import { createPrivacyMetadata } from "@/features/legal/utils/metadata";
import { siteLocaleRoute } from "@/lib/locale-route";

const route = siteLocaleRoute({
  metadata: (locale) =>
    createPrivacyMetadata({
      locale,
      policies: divePrivacyPolicies,
      localePaths: divePrivacyLocalePaths,
      languageAlternates: divePrivacyLanguageAlternates,
    }),
  page: (locale) => (
    <PrivacyPolicyPage
      locale={locale}
      fontClassName={siteFontVariables[locale]}
      policies={divePrivacyPolicies}
      localePaths={divePrivacyLocalePaths}
    />
  ),
});

export const dynamicParams = false;
export const generateStaticParams = route.generateStaticParams;
export const generateMetadata = route.generateMetadata;
export default route.Page;
