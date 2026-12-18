import LegacyRedirectPage from "@/features/legacy-redirect/components/LegacyRedirectPage";
import { legacyPrivacyTargets } from "@/features/legacy-redirect/constants/targets";
import { createLegacyRedirectMetadata } from "@/features/legacy-redirect/utils/metadata";
import { siteLocaleRoute } from "@/lib/locale-route";

const route = siteLocaleRoute({
  metadata: (locale) =>
    createLegacyRedirectMetadata(
      legacyPrivacyTargets["neverland-stan"][locale],
      locale,
    ),
  page: (locale) => (
    <LegacyRedirectPage
      target={legacyPrivacyTargets["neverland-stan"][locale]}
      locale={locale}
    />
  ),
});

export const dynamicParams = false;
export const generateStaticParams = route.generateStaticParams;
export const generateMetadata = route.generateMetadata;
export default route.Page;
