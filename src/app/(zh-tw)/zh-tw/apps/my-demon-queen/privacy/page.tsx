import { traditionalChineseFontVariable } from "@/app/fonts";
import MyDemonQueenPrivacyPage from "@/features/legal/components/MyDemonQueenPrivacyPage";
import { createMyDemonQueenExtraMetadata } from "@/features/legal/constants/my-demon-queen-privacy-locales";

export const metadata = createMyDemonQueenExtraMetadata("zh-TW");

export default function Page() {
  return (
    <MyDemonQueenPrivacyPage
      locale="zh-TW"
      fontClassName={traditionalChineseFontVariable}
    />
  );
}
