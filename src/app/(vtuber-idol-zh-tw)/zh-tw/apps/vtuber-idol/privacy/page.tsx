import { traditionalChineseFontVariable } from "@/app/fonts";
import VtuberIdolPrivacyPage from "@/features/legal/components/VtuberIdolPrivacyPage";
import { createVtuberIdolExtraMetadata } from "@/features/legal/constants/vtuber-idol-privacy-locales";

export const metadata = createVtuberIdolExtraMetadata("zh-TW");

export default function Page() {
  return (
    <VtuberIdolPrivacyPage
      locale="zh-TW"
      fontClassName={traditionalChineseFontVariable}
    />
  );
}
