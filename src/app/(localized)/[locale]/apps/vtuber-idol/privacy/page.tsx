import { siteFontVariables } from "@/app/fonts";
import VtuberIdolPrivacyPage from "@/features/legal/components/VtuberIdolPrivacyPage";
import {
  vtuberIdolPrivacyLocalePaths,
  vtuberIdolPrivacyPolicies,
} from "@/features/legal/constants/vtuber-idol-privacy-copy";
import { vtuberIdolAllAlternates } from "@/features/legal/constants/vtuber-idol-privacy-locales";
import { createPrivacyMetadata } from "@/features/legal/utils/metadata";
import { siteLocaleRoute } from "@/lib/locale-route";

const route = siteLocaleRoute({
  metadata: (locale) =>
    createPrivacyMetadata({
      locale,
      policies: vtuberIdolPrivacyPolicies,
      localePaths: vtuberIdolPrivacyLocalePaths,
      languageAlternates: vtuberIdolAllAlternates,
    }),
  page: (locale) => (
    <VtuberIdolPrivacyPage
      locale={locale}
      fontClassName={siteFontVariables[locale]}
    />
  ),
});

export const dynamicParams = false;
export const generateStaticParams = route.generateStaticParams;
export const generateMetadata = route.generateMetadata;
export default route.Page;
