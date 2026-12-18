import { siteFontVariables } from "@/app/fonts";
import PrivacyPolicyPage from "@/features/legal/components/privacy-policy-page";
import {
  potionPrivacyLanguageAlternates,
  potionPrivacyLocalePaths,
  potionPrivacyPageCopy,
} from "@/features/legal/constants/potion-privacy-copy";
import { potionPrivacyPolicies } from "@/features/legal/constants/potion-privacy";
import { createPrivacyMetadata } from "@/features/legal/utils/metadata";
import { siteLocaleRoute } from "@/lib/locale-route";

const route = siteLocaleRoute({
  metadata: (locale) =>
    createPrivacyMetadata({
      locale,
      policies: potionPrivacyPolicies,
      localePaths: potionPrivacyLocalePaths,
      languageAlternates: potionPrivacyLanguageAlternates,
    }),
  page: (locale) => (
    <PrivacyPolicyPage
      locale={locale}
      fontClassName={siteFontVariables[locale]}
      policies={potionPrivacyPolicies}
      localePaths={potionPrivacyLocalePaths}
      pageCopy={potionPrivacyPageCopy[locale]}
    />
  ),
});

export const dynamicParams = false;
export const generateStaticParams = route.generateStaticParams;
export const generateMetadata = route.generateMetadata;
export default route.Page;
