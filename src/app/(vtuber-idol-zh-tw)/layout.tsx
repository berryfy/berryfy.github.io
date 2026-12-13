import {
  displayFontVariable,
  monoFontVariable,
  traditionalChineseFontVariable,
} from "@/app/fonts";
import SiteDocument from "@/components/widgets/SiteDocument";
import "../globals.css";

export default function VtuberIdolPolicyLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <SiteDocument
      lang="zh-TW"
      fontClassName={`${traditionalChineseFontVariable} ${monoFontVariable} ${displayFontVariable}`}
      bodyClassName="flex min-h-full flex-col"
    >
      {children}
    </SiteDocument>
  );
}
