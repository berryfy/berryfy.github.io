import { siteFontVariables } from "@/app/fonts";
import PrivacyPolicyPage from "@/features/legal/components/privacy-policy-page";
import {
  eyeconsPrivacyLanguageAlternates,
  eyeconsPrivacyLocalePaths,
  eyeconsPrivacyPolicies,
} from "@/features/legal/constants/eyecons-privacy-copy";
import { createPrivacyMetadata } from "@/features/legal/utils/metadata";
import { siteLocaleRoute } from "@/lib/locale-route";

const route = siteLocaleRoute({
  metadata: (locale) =>
    createPrivacyMetadata({
      locale,
      policies: eyeconsPrivacyPolicies,
      localePaths: eyeconsPrivacyLocalePaths,
      languageAlternates: eyeconsPrivacyLanguageAlternates,
    }),
  page: (locale) => (
    <PrivacyPolicyPage
      locale={locale}
      fontClassName={siteFontVariables[locale]}
      policies={eyeconsPrivacyPolicies}
      localePaths={eyeconsPrivacyLocalePaths}
    />
  ),
});

export const dynamicParams = false;
export const generateStaticParams = route.generateStaticParams;
export const generateMetadata = route.generateMetadata;
export default route.Page;
