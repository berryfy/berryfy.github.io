import { siteFontVariables } from "@/app/fonts";
import PrivacyPolicyPage from "@/features/legal/components/privacy-policy-page";
import {
  ouriiPrivacyLanguageAlternates,
  ouriiPrivacyLocalePaths,
  ouriiPrivacyPolicies,
} from "@/features/legal/constants/ourii-privacy-copy";
import { createPrivacyMetadata } from "@/features/legal/utils/metadata";
import { siteLocaleRoute } from "@/lib/locale-route";

const route = siteLocaleRoute({
  metadata: (locale) =>
    createPrivacyMetadata({
      locale,
      policies: ouriiPrivacyPolicies,
      localePaths: ouriiPrivacyLocalePaths,
      languageAlternates: ouriiPrivacyLanguageAlternates,
    }),
  page: (locale) => (
    <PrivacyPolicyPage
      locale={locale}
      fontClassName={siteFontVariables[locale]}
      policies={ouriiPrivacyPolicies}
      localePaths={ouriiPrivacyLocalePaths}
    />
  ),
});

export const dynamicParams = false;
export const generateStaticParams = route.generateStaticParams;
export const generateMetadata = route.generateMetadata;
export default route.Page;
