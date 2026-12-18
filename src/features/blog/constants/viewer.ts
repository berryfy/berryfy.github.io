// 본문 이미지 뷰어 문구. MDX에서 직접 쓰는 컴포넌트도 쓸 수 있게 글 파일 언어 코드(소문자)로 둔다.
export const viewerLabels = {
  en: { open: "View larger image", close: "Close" },
  ko: { open: "이미지 크게 보기", close: "닫기" },
  ja: { open: "画像を拡大", close: "閉じる" },
  "zh-tw": { open: "放大圖片", close: "關閉" },
  id: { open: "Perbesar gambar", close: "Tutup" },
} as const;

export type ViewerLocale = keyof typeof viewerLabels;

export const viewerLocale = (locale: string): ViewerLocale =>
  (locale.toLowerCase() as ViewerLocale) in viewerLabels
    ? (locale.toLowerCase() as ViewerLocale)
    : "en";
