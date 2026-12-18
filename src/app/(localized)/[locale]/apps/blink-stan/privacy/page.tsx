import { siteFontVariables } from "@/app/fonts";
import PrivacyPolicyPage from "@/features/legal/components/privacy-policy-page";
import {
  blinkPrivacyLanguageAlternates,
  blinkPrivacyLocalePaths,
  blinkPrivacyPolicies,
} from "@/features/legal/constants/blink-privacy-copy";
import { createPrivacyMetadata } from "@/features/legal/utils/metadata";
import { siteLocaleRoute } from "@/lib/locale-route";

const route = siteLocaleRoute({
  metadata: (locale) =>
    createPrivacyMetadata({
      locale,
      policies: blinkPrivacyPolicies,
      localePaths: blinkPrivacyLocalePaths,
      languageAlternates: blinkPrivacyLanguageAlternates,
    }),
  page: (locale) => (
    <PrivacyPolicyPage
      locale={locale}
      fontClassName={siteFontVariables[locale]}
      policies={blinkPrivacyPolicies}
      localePaths={blinkPrivacyLocalePaths}
    />
  ),
});

export const dynamicParams = false;
export const generateStaticParams = route.generateStaticParams;
export const generateMetadata = route.generateMetadata;
export default route.Page;
