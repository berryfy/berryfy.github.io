import type { PublicLocale } from "@/types/site";

interface BlogCopy {
  title: string;
  description: string;
  back: string;
  contents: string;
  copyCode: string;
  copied: string;
  imageCredit: string;
  publicDomain: string;
  copyLink: string;
  linkCopied: string;
  backToTop: string;
  readingTime: (minutes: number) => string;
  tagDescription: (count: number) => string;
  pagination: string;
  pageLabel: (page: number) => string;
  previousPage: string;
  nextPage: string;
  published: string;
  updated: string;
  all: string;
  categories: string;
  seriesPart: (order: number, total: number) => string;
  previous: string;
  next: string;
}

// 블로그 이름("Blog")은 모든 언어에서 영어 그대로 쓴다.
export const blogEyebrow = "Blog";

export const blogCopy = {
  en: {
    title: "Notes from making small games and apps",
    description:
      "What we learn while building, polishing and shipping our games and apps.",
    back: "All posts",
    contents: "On this page",
    copyCode: "Copy code",
    copied: "Copied",
    imageCredit: "Image credit",
    publicDomain: "Public domain",
    copyLink: "Copy link to this section",
    linkCopied: "Link copied",
    backToTop: "Back to top",
    readingTime: (minutes) => `${minutes} min read`,
    tagDescription: (count) =>
      `${count} ${count === 1 ? "post" : "posts"} with this tag`,
    pagination: "Pages",
    pageLabel: (page) => `Page ${page}`,
    previousPage: "Previous page",
    nextPage: "Next page",
    published: "Published",
    updated: "Updated",
    all: "All",
    categories: "Categories",
    seriesPart: (o, t) => `Part ${o} of ${t}`,
    previous: "Previous",
    next: "Next",
  },
  ko: {
    title: "작은 게임과 앱을 만들며 적는 노트",
    description: "게임과 앱을 만들고 다듬고 출시하면서 배운 것들을 기록합니다.",
    back: "모든 글",
    contents: "목차",
    copyCode: "코드 복사",
    copied: "복사했습니다",
    imageCredit: "이미지 출처",
    publicDomain: "퍼블릭 도메인",
    copyLink: "이 부분 링크 복사",
    linkCopied: "링크를 복사했습니다",
    backToTop: "맨 위로",
    readingTime: (minutes) => `읽는 데 ${minutes}분`,
    tagDescription: (count) => `이 태그가 붙은 글 ${count}편`,
    pagination: "페이지",
    pageLabel: (page) => `${page}페이지`,
    previousPage: "이전 페이지",
    nextPage: "다음 페이지",
    published: "작성",
    updated: "수정",
    all: "전체",
    categories: "카테고리",
    seriesPart: (o, t) => `${t}편 중 ${o}편`,
    previous: "이전 글",
    next: "다음 글",
  },
  ja: {
    title: "小さなゲームとアプリをつくりながら",
    description:
      "ゲームとアプリをつくり、磨き、リリースするなかで学んだことを書いています。",
    back: "記事一覧",
    contents: "目次",
    copyCode: "コードをコピー",
    copied: "コピーしました",
    imageCredit: "画像の出典",
    publicDomain: "パブリックドメイン",
    copyLink: "この見出しへのリンクをコピー",
    linkCopied: "リンクをコピーしました",
    backToTop: "ページの先頭へ",
    readingTime: (minutes) => `${minutes}分で読めます`,
    tagDescription: (count) => `このタグが付いた記事（${count}件）`,
    pagination: "ページ",
    pageLabel: (page) => `${page}ページ目`,
    previousPage: "前のページ",
    nextPage: "次のページ",
    published: "公開",
    updated: "更新",
    all: "すべて",
    categories: "カテゴリー",
    seriesPart: (o, t) => `全${t}回中 第${o}回`,
    previous: "前の記事",
    next: "次の記事",
  },
  "zh-TW": {
    title: "製作小遊戲與小 App 的筆記",
    description: "記錄我們在開發、打磨與上架遊戲和 App 的過程中學到的事。",
    back: "所有文章",
    contents: "目錄",
    copyCode: "複製程式碼",
    copied: "已複製",
    imageCredit: "圖片來源",
    publicDomain: "公有領域",
    copyLink: "複製本段連結",
    linkCopied: "已複製連結",
    backToTop: "回到頂端",
    readingTime: (minutes) => `閱讀時間約 ${minutes} 分鐘`,
    tagDescription: (count) => `含有這個標籤的文章共 ${count} 篇`,
    pagination: "分頁",
    pageLabel: (page) => `第 ${page} 頁`,
    previousPage: "上一頁",
    nextPage: "下一頁",
    published: "發布",
    updated: "更新",
    all: "全部",
    categories: "分類",
    seriesPart: (o, t) => `第 ${o} 篇，共 ${t} 篇`,
    previous: "上一篇",
    next: "下一篇",
  },
  id: {
    title: "Catatan dari membuat game dan aplikasi kecil",
    description:
      "Hal-hal yang kami pelajari saat membuat, menyempurnakan, dan merilis game serta aplikasi kami.",
    back: "Semua artikel",
    contents: "Daftar isi",
    copyCode: "Salin kode",
    copied: "Disalin",
    imageCredit: "Sumber gambar",
    publicDomain: "Domain publik",
    copyLink: "Salin tautan bagian ini",
    linkCopied: "Tautan disalin",
    backToTop: "Kembali ke atas",
    readingTime: (minutes) => `Waktu baca ${minutes} menit`,
    tagDescription: (count) => `${count} tulisan dengan tag ini`,
    pagination: "Halaman",
    pageLabel: (page) => `Halaman ${page}`,
    previousPage: "Halaman sebelumnya",
    nextPage: "Halaman berikutnya",
    published: "Terbit",
    updated: "Diperbarui",
    all: "Semua",
    categories: "Kategori",
    seriesPart: (o, t) => `Bagian ${o} dari ${t}`,
    previous: "Sebelumnya",
    next: "Berikutnya",
  },
} as const satisfies Record<PublicLocale, BlogCopy>;
