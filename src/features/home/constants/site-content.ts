import type { SiteCopy } from "@/features/home/types/home";
import type { PublicLocale } from "@/types/site";

// 홈 화면 문구. 영어 제목·슬로건은 번역하지 않고 설명만 각 언어로 쓴다.
export const siteCopy: Record<PublicLocale, SiteCopy> = {
  "zh-TW": {
    products: {
      title: "應用程式與遊戲",
      game: "休息一下，玩場小遊戲。",
      tool: "日常小事，交給順手的小工具。",
      fandom: "每個粉絲圈，都有專屬的追星小天地。",
      viewAll: "查看所有應用程式",
    },
    hero: { description: "常常推出新作品，也讓舊作越來越好。" },
    about: { description: "從一個小點子開始，慢慢把它做得更好。" },
    navigationLabel: "主選單",
    navigation: { products: "作品", about: "關於我們", contact: "聯絡我們" },
    description:
      "berryfy 是個開發遊戲、生活小工具和追星 App 的工作室。我們常推出新作品，也持續改進大家正在用的 App。",
  },
  id: {
    products: {
      title: "Aplikasi dan game",
      game: "Game ringan buat mengisi waktu senggang.",
      tool: "Alat praktis untuk keperluan sehari-hari.",
      fandom:
        "Ruang khusus untuk setiap fandom, tempat kamu bisa mengikuti idola favoritmu.",
      viewAll: "Lihat semua aplikasi",
    },
    hero: {
      description: "Selalu ada yang baru. Yang sudah ada pun makin baik.",
    },
    about: {
      description:
        "Kami mulai dari ide sederhana, lalu menyempurnakannya sedikit demi sedikit.",
    },
    navigationLabel: "Menu utama",
    navigation: {
      products: "Karya kami",
      about: "Tentang kami",
      contact: "Kontak",
    },
    description:
      "berryfy adalah studio pembuat game, aplikasi sehari-hari, dan aplikasi untuk penggemar. Kami rutin merilis karya baru dan terus memperbarui aplikasi yang kamu pakai.",
  },
  en: {
    products: {
      title: "Apps and games",
      game: "Small games for a short break.",
      tool: "Simple tools for the little moments in your day.",
      fandom: "A place for the artists you love, one app for each fandom.",
      viewAll: "See all apps",
    },
    hero: {
      description: "Something new today. Something better tomorrow.",
    },
    about: {
      description:
        "Everything starts small, then keeps getting better, little by little.",
    },
    navigationLabel: "Main menu",
    navigation: {
      products: "Products",
      about: "About",
      contact: "Contact",
    },
    description:
      "berryfy is a studio making games, everyday tools and fan apps. We release new apps often and keep improving the ones we've made.",
  },
  ko: {
    products: {
      title: "앱과 게임",
      game: "잠깐 쉬어 갈 때 꺼내는 작은 게임.",
      tool: "일상에서 자주 쓰는 간편한 도구.",
      fandom: "좋아하는 아티스트를 위한 공간, 팬덤마다 하나씩.",
      viewAll: "모든 앱 보기",
    },
    hero: {
      description: "오늘도 새로운 걸 만들고, 어제 만든 건 조금 더 좋게.",
    },
    about: {
      description: "작은 아이디어 하나에서 시작해 조금씩 다듬어 가요.",
    },
    navigationLabel: "주요 메뉴",
    navigation: {
      products: "제품",
      about: "소개",
      contact: "문의",
    },
    description:
      "berryfy는 게임과 일상 도구, 팬 앱을 만드는 스튜디오예요. 새 앱을 자주 내고, 만든 앱은 계속 다듬어요.",
  },
  ja: {
    products: {
      title: "アプリとゲーム",
      game: "ひと息つきたいときの、小さなゲーム。",
      tool: "毎日のちょっとした場面で使える、シンプルな道具。",
      fandom: "推しのための場所を、ファンダムごとにひとつずつ。",
      viewAll: "すべてのアプリを見る",
    },
    hero: {
      description: "新しいものを、次々と。今あるものを、もっとよく。",
    },
    about: {
      description: "小さく始めて、長く、少しずつ良くしていく。",
    },
    navigationLabel: "メインメニュー",
    navigation: {
      products: "プロダクト",
      about: "私たちについて",
      contact: "お問い合わせ",
    },
    description:
      "berryfyは、ゲームや暮らしに役立つツール、ファンアプリをつくるスタジオです。新しいアプリをこまめに届け、つくったアプリは少しずつ良くしていきます。",
  },
};
