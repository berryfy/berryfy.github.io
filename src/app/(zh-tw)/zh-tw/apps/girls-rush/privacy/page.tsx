import { traditionalChineseFontVariable } from "@/app/fonts";
import GirlsRushPrivacyPage from "@/features/legal/components/GirlsRushPrivacyPage";
import { createGirlsRushExtraMetadata } from "@/features/legal/constants/girls-rush-privacy-locales";

export const metadata = createGirlsRushExtraMetadata("zh-TW");

export default function Page() {
  return (
    <GirlsRushPrivacyPage
      locale="zh-TW"
      fontClassName={traditionalChineseFontVariable}
    />
  );
}
