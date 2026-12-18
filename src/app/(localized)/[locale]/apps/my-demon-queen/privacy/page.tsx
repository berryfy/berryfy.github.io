import { siteFontVariables } from "@/app/fonts";
import MyDemonQueenPrivacyPage from "@/features/legal/components/MyDemonQueenPrivacyPage";
import {
  myDemonQueenPrivacyLocalePaths,
  myDemonQueenPrivacyPolicies,
} from "@/features/legal/constants/my-demon-queen-privacy-copy";
import { myDemonQueenAllAlternates } from "@/features/legal/constants/my-demon-queen-privacy-locales";
import { createPrivacyMetadata } from "@/features/legal/utils/metadata";
import { siteLocaleRoute } from "@/lib/locale-route";

const route = siteLocaleRoute({
  metadata: (locale) =>
    createPrivacyMetadata({
      locale,
      policies: myDemonQueenPrivacyPolicies,
      localePaths: myDemonQueenPrivacyLocalePaths,
      languageAlternates: myDemonQueenAllAlternates,
    }),
  page: (locale) => (
    <MyDemonQueenPrivacyPage
      locale={locale}
      fontClassName={siteFontVariables[locale]}
    />
  ),
});

export const dynamicParams = false;
export const generateStaticParams = route.generateStaticParams;
export const generateMetadata = route.generateMetadata;
export default route.Page;
