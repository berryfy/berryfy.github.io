import { siteFontVariables } from "@/app/fonts";
import ShiftPayPrivacyPage from "@/features/legal/components/ShiftPayPrivacyPage";
import {
  shiftPayPrivacyLanguageAlternates,
  shiftPayPrivacyLocalePaths,
  shiftPayPrivacyPolicies,
} from "@/features/legal/constants/shift-pay-privacy-copy";
import { createPrivacyMetadata } from "@/features/legal/utils/metadata";
import { siteLocaleRoute } from "@/lib/locale-route";

const route = siteLocaleRoute({
  metadata: (locale) =>
    createPrivacyMetadata({
      locale,
      policies: shiftPayPrivacyPolicies,
      localePaths: shiftPayPrivacyLocalePaths,
      languageAlternates: shiftPayPrivacyLanguageAlternates,
    }),
  page: (locale) => (
    <ShiftPayPrivacyPage
      locale={locale}
      fontClassName={siteFontVariables[locale]}
    />
  ),
});

export const dynamicParams = false;
export const generateStaticParams = route.generateStaticParams;
export const generateMetadata = route.generateMetadata;
export default route.Page;
