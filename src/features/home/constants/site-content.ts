import type { SiteCopy } from "@/features/home/types/home";
import type { PublicLocale } from "@/types/site";

// 홈 화면 문구. 영어 제목·슬로건은 번역하지 않고 설명만 각 언어로 쓴다.
export const siteCopy: Record<PublicLocale, SiteCopy> = {
  "zh-TW": {
    products: {
      title: "應用程式與遊戲",
      game: "休息一下，來玩個小遊戲吧！",
      tool: "日常小事，交給順手的小工具。",
      fandom: "每個團都有自己的追星小天地。",
      viewAll: "查看所有應用程式",
    },
    hero: { description: "我們不斷推出新作，也持續改進你常用的 App。" },
    about: { description: "從一個小點子開始，慢慢把它做得更好。" },
    navigationLabel: "主選單",
    navigation: {
      products: "作品",
      about: "關於我們",
      blog: "部落格",
      contact: "聯絡我們",
    },
    description:
      "berryfy 是個開發遊戲、生活小工具和追星 App 的工作室。我們常推出新作品，也持續改進大家正在用的 App。",
  },
  id: {
    products: {
      title: "Aplikasi dan game",
      game: "Game ringan buat mengisi waktu senggang.",
      tool: "Alat praktis untuk keperluan sehari-hari.",
      fandom:
        "Satu aplikasi untuk tiap fandom. Foto dan video idolamu ada di sini.",
      viewAll: "Lihat semua aplikasi",
    },
    hero: {
      description:
        "Kami terus membuat aplikasi baru dan menyempurnakan yang sudah ada.",
    },
    about: {
      description:
        "Kami mulai dari ide sederhana, lalu menyempurnakannya sedikit demi sedikit.",
    },
    navigationLabel: "Menu utama",
    navigation: {
      products: "Karya kami",
      about: "Tentang kami",
      blog: "Blog",
      contact: "Kontak",
    },
    description:
      "berryfy adalah studio yang membuat game, aplikasi untuk kebutuhan sehari-hari, dan aplikasi penggemar K-pop. Kami rutin merilis karya baru dan terus memperbarui aplikasi yang kamu pakai.",
  },
  en: {
    products: {
      title: "Apps and games",
      game: "Quick games for your coffee break.",
      tool: "Simple tools for everyday tasks.",
      fandom:
        "Photos and videos of your favorite artists, with an app for each fandom.",
      viewAll: "See all apps",
    },
    hero: {
      description: "Something new today. Something better tomorrow.",
    },
    about: {
      description:
        "We start with a small idea and refine it with every update.",
    },
    navigationLabel: "Main menu",
    navigation: {
      products: "Products",
      about: "About",
      blog: "Blog",
      contact: "Contact",
    },
    description:
      "berryfy is a studio making games, everyday tools and fan apps. We release new apps often and keep improving the ones we've made.",
  },
  ko: {
    products: {
      title: "앱과 게임",
      game: "잠깐 쉬면서 가볍게 즐기는 게임.",
      tool: "일상에서 자주 쓰는 간편한 도구.",
      fandom: "좋아하는 그룹의 사진과 영상을 모아 보는 팬 앱.",
      viewAll: "모든 앱 보기",
    },
    hero: {
      description: "새로운 앱을 만들고, 쓰던 앱은 더 편하게 다듬어요.",
    },
    about: {
      description: "작은 아이디어 하나에서 시작해 조금씩 다듬어 가요.",
    },
    navigationLabel: "주요 메뉴",
    navigation: {
      products: "앱과 게임",
      about: "소개",
      blog: "블로그",
      contact: "문의",
    },
    description:
      "berryfy는 게임과 생활에 유용한 앱, K팝 팬을 위한 앱을 만드는 스튜디오예요.",
  },
  ja: {
    products: {
      title: "アプリとゲーム",
      game: "ひと息つきたいときに、気軽に遊べるゲーム。",
      tool: "毎日の暮らしに役立つ便利なツール。",
      fandom: "推しの写真や動画を楽しめる、グループ別の推し活アプリ。",
      viewAll: "すべてのアプリを見る",
    },
    hero: {
      description: "新しいものを、次々と。今あるものを、もっとよく。",
    },
    about: {
      description: "小さなアイデアを形にして、少しずつ育てていきます。",
    },
    navigationLabel: "メインメニュー",
    navigation: {
      products: "アプリとゲーム",
      about: "私たちについて",
      blog: "ブログ",
      contact: "お問い合わせ",
    },
    description:
      "berryfyは、ゲームや暮らしに役立つツール、ファンアプリをつくるスタジオです。新作をお届けしながら、これまでのアプリも改良を重ねています。",
  },
};
