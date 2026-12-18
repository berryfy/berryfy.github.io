import { siteFontVariables } from "@/app/fonts";
import LottocatPrivacyPage from "@/features/legal/components/LottocatPrivacyPage";
import {
  lottocatPrivacyLanguageAlternates,
  lottocatPrivacyLocalePaths,
  lottocatPrivacyPolicies,
} from "@/features/legal/constants/lottocat-privacy-copy";
import { createPrivacyMetadata } from "@/features/legal/utils/metadata";
import { siteLocaleRoute } from "@/lib/locale-route";

const route = siteLocaleRoute({
  metadata: (locale) =>
    createPrivacyMetadata({
      locale,
      policies: lottocatPrivacyPolicies,
      localePaths: lottocatPrivacyLocalePaths,
      languageAlternates: lottocatPrivacyLanguageAlternates,
    }),
  page: (locale) => (
    <LottocatPrivacyPage
      locale={locale}
      fontClassName={siteFontVariables[locale]}
    />
  ),
});

export const dynamicParams = false;
export const generateStaticParams = route.generateStaticParams;
export const generateMetadata = route.generateMetadata;
export default route.Page;
