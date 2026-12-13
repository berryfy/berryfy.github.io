export type SiteLocale = "en" | "ko" | "ja";

// 사이트 공통 언어 밖의 언어까지 고르게 하는 페이지용 언어 선택 항목.
export interface LanguageOption {
  code: string;
  label: string;
  shortLabel: string;
  path: string;
}
