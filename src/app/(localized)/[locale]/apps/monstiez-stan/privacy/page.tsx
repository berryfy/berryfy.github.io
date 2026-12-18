import { siteFontVariables } from "@/app/fonts";
import PrivacyPolicyPage from "@/features/legal/components/privacy-policy-page";
import {
  monstiezPrivacyLanguageAlternates,
  monstiezPrivacyLocalePaths,
  monstiezPrivacyPolicies,
} from "@/features/legal/constants/monstiez-privacy-copy";
import { createPrivacyMetadata } from "@/features/legal/utils/metadata";
import { siteLocaleRoute } from "@/lib/locale-route";

const route = siteLocaleRoute({
  metadata: (locale) =>
    createPrivacyMetadata({
      locale,
      policies: monstiezPrivacyPolicies,
      localePaths: monstiezPrivacyLocalePaths,
      languageAlternates: monstiezPrivacyLanguageAlternates,
    }),
  page: (locale) => (
    <PrivacyPolicyPage
      locale={locale}
      fontClassName={siteFontVariables[locale]}
      policies={monstiezPrivacyPolicies}
      localePaths={monstiezPrivacyLocalePaths}
    />
  ),
});

export const dynamicParams = false;
export const generateStaticParams = route.generateStaticParams;
export const generateMetadata = route.generateMetadata;
export default route.Page;
