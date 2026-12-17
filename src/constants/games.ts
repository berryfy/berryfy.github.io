import { otterApp, zombieApp } from "./apps";
import type { PublicLocale } from "@/types/site";
import { gameLocalePaths, localizedRoutes } from "@/constants/site";

export const lulu = {
  id: "lulus-potion-shop",
  iconPath: "/images/apps/potion-sort-quest.webp",
  trailerId: "GxLWM68EXWQ",
  paths: gameLocalePaths,
  name: "Lulu’s Potion Shop",
  image: () => "/images/games/lulus_potion_shop.webp",
  prefix: "lulu",
  width: 1795,
  height: 876,
  storeUrl:
    "https://play.google.com/store/apps/details?id=com.berryfy.potion_sort_quest",
  copy: {
    "zh-TW": {
      category: "療癒系顏色分類遊戲 · Android",
      tagline: "歡迎光臨露露的藥水店！",
      description:
        "把同色的藥水倒進同一個瓶子，完成客人的訂單。忙完了，別忘了和熟客聊聊天。",
      imageAlt: "露露和朋友們在藥水店裡和貓咪麻糬一起度過午後時光",
    },
    id: {
      category: "Puzzle santai · Android",
      tagline: "Selamat datang di toko ramuan Lulu!",
      description:
        "Tuang ramuan yang warnanya sama ke dalam satu botol. Setelah pesanan siap, yuk, ngobrol dengan pelanggan tetap Lulu!",
      imageAlt: "Lulu, teman-temannya, dan Mochi si kucing di toko ramuan",
    },

    en: {
      category: "Cozy puzzle · Android",
      tagline: "Sort potions. Make friends.",
      description:
        "Help Lulu, a witch in training, fill orders and get to know the regulars at her potion shop.",
      imageAlt:
        "Lulu, her friends and Mochi the cat sharing a lively afternoon in the potion shop",
    },
    ko: {
      category: "포션 색깔 맞추기 퍼즐 · Android",
      tagline: "어서 오세요, 루루의 포션 가게예요.",
      description:
        "같은 색 포션을 한 병에 담아 손님에게 건네주세요. 손님들과 수다도 떨고, 작은 가게도 조금씩 키워 보세요.",
      imageAlt:
        "포션 가게에서 루루와 친구들, 고양이 모치가 함께 보내는 활기찬 오후",
    },
    ja: {
      category: "色分けパズル · Android",
      tagline: "ルルのポーション屋さんへようこそ。",
      description:
        "ポーションを色ごとに分けて、注文に応えよう。常連さんとおしゃべりしながら、お店を少しずつ大きくしていこう。",
      imageAlt:
        "ポーション屋さんでルルと仲間たち、猫のモチが過ごすにぎやかな午後",
    },
  },
} as const;

export const queen = {
  id: "my-demon-queen",
  iconPath: "/images/apps/my-demon-queen.webp",
  paths: localizedRoutes.myDemonQueen.paths,
  name: "My Demon Queen",
  prefix: "queen",
  image: (locale: PublicLocale) =>
    `/images/games/queen-feature-${locale.toLowerCase()}.webp`,
  width: 1024,
  height: 500,
  storeUrl: null,
  trailerId: null,
  copy: {
    "zh-TW": {
      category: "放置點擊遊戲 · Android",
      tagline: "魔王大人搬來我家了！",
      description:
        "點一下螢幕就能累積魔力。組成一支寵物大軍，再幫魔王大人挑套新衣服吧！",
      imageAlt: "魔王大人和紫色史萊姆、小龍站在月光下的陽台上",
    },
    id: {
      category: "Idle clicker · Android",
      tagline: "Ratu Iblis pindah ke rumahku!",
      description:
        "Ketuk layar untuk mengumpulkan mana, latih pet kecilmu, lalu pilih kostum untuk sang Ratu.",
      imageAlt:
        "Ratu Iblis bersama Slime ungu dan bayi naga di balkon bermandikan cahaya bulan",
    },

    en: {
      category: "Idle clicker · Android",
      tagline: "The Demon Queen has moved in.",
      description:
        "Tap for mana, raise a tiny army of pets and help the queen pick out an outfit for the day.",
      imageAlt:
        "The Demon Queen with a purple slime and a baby dragon on a moonlit balcony",
    },
    ko: {
      category: "방치형 클리커 · Android",
      tagline: "우리 집에 마왕님이 이사 왔어요.",
      description:
        "톡톡 눌러 마력을 모으고, 꼬마 펫들을 키워 보세요. 오늘 마왕님이 입을 옷도 골라 주세요.",
      imageAlt:
        "달빛이 비치는 발코니에서 보라색 슬라임, 아기 용과 함께 있는 마왕님",
    },
    ja: {
      category: "放置系クリッカー · Android",
      tagline: "うちに魔王様がやってきた。",
      description:
        "タップで魔力を集めて、小さなペットたちを育てよう。魔王様の今日のコーデも決めてあげてね。",
      imageAlt:
        "月明かりのバルコニーで紫のスライムと小さなドラゴンに囲まれた魔王様",
    },
  },
} as const;

export const vtuber = {
  id: "vtuber-idol",
  iconPath: "/images/apps/vtuber-idol.webp",
  paths: localizedRoutes.vtuberIdol.paths,
  name: "VTuber Idol",
  prefix: "vtuber",
  image: (locale: PublicLocale) =>
    `/images/games/vtuber-feature-${locale.toLowerCase()}.webp`,
  width: 1024,
  height: 500,
  storeUrl: null,
  trailerId: null,
  copy: {
    ko: {
      category: "버튜버 키우기 · Android",
      tagline: "루나의 첫 방송에 놀러 오세요!",
      description:
        "화면을 톡톡 눌러 신인 버튜버 루나를 응원해 주세요. 방송 수익으로 방을 꾸미고 루나에게 어울리는 의상도 골라 보세요.",
      imageAlt: "화려한 조명 아래 손하트를 보내는 루나",
    },
    en: {
      category: "Idle clicker · Android",
      tagline: "Join Luna for her debut stream!",
      description:
        "Tap to cheer on Luna, a rookie VTuber. Use the coins you earn to deck out her streaming setup and pick her next stage outfit.",
      imageAlt: "Luna making a finger heart under the stage lights",
    },
    ja: {
      category: "VTuber育成ゲーム · Android",
      tagline: "ルナの初配信へようこそ！",
      description:
        "タップで新人VTuberのルナを応援しよう！ 配信で稼いだコインで、お部屋の模様替えや着せ替えも楽しめるよ。",
      imageAlt: "ステージの照明を浴びて指ハートを作るルナ",
    },
    "zh-TW": {
      category: "VTuber 養成遊戲 · Android",
      tagline: "快來看露娜的初配信！",
      description:
        "輕點螢幕，幫新人 VTuber 露娜加油！用開台賺的金幣布置房間，再替她挑一套新衣服吧。",
      imageAlt: "露娜在舞台燈光下比出指尖愛心",
    },
    id: {
      category: "Simulasi VTuber · Android",
      tagline: "Yuk, nonton debut Luna!",
      description:
        "Ketuk layar untuk menyemangati Luna, VTuber pendatang baru. Pakai koin dari hasil streaming untuk menghias kamar dan memilih kostum panggungnya.",
      imageAlt: "Luna berpose finger heart di bawah lampu panggung",
    },
  },
} as const;
export const otter = {
  id: "otter-logic",
  paths: localizedRoutes.otterLogic.paths,
  name: otterApp.copy.en.name,
  iconPath: otterApp.iconPath,
  storeUrl: otterApp.storeUrl,
  trailerId: null,
  prefix: "otter",
  width: 1024,
  height: 500,
  image: (locale: PublicLocale) =>
    `/images/games/otter-feature-${locale === "ko" || locale === "ja" ? locale : "en"}.webp`,
  copy: {
    ko: {
      category: "논리 퍼즐 · Android",
      tagline: "수달은 어느 연잎에 앉을까요?",
      description:
        "돌에 적힌 숫자는 바로 옆에 앉을 수달의 수예요. 연잎을 톡 눌러 한 마리씩 앉혀 보세요.",
      imageAlt: "숫자 2가 적힌 돌을 안고 연꽃 사이에 떠 있는 수달",
    },
    en: {
      category: "Logic puzzle · Android",
      tagline: "Where should the next otter sit?",
      description:
        "The number on each stone tells you how many otters belong next to it. Tap a lily pad to give an otter a seat.",
      imageAlt: "An otter floating among water lilies with a stone marked 2",
    },
    ja: {
      category: "ロジックパズル · Android",
      tagline: "カワウソをどの葉っぱに座らせる？",
      description:
        "石の上下左右に、数字と同じ数のカワウソを置こう。葉っぱをタップすると、そこにカワウソがちょこんと座るよ。",
      imageAlt: "「2」と書かれた石を抱えて池に浮かぶカワウソ",
    },
    "zh-TW": {
      category: "邏輯解謎 · Android",
      tagline: "小水獺該坐在哪片葉子上？",
      description:
        "石頭上的數字告訴你，旁邊要坐幾隻水獺。點一下葉子，讓小水獺坐上去吧！",
      imageAlt: "小水獺抱著寫有數字 2 的石頭，漂在開滿睡蓮的池塘裡",
    },
    id: {
      category: "Teka-teki logika · Android",
      tagline: "Si berang-berang duduk di mana, ya?",
      description:
        "Angka pada batu menunjukkan berapa ekor berang-berang yang harus duduk di sekelilingnya. Ketuk daun teratai untuk memilih tempat duduk mereka.",
      imageAlt:
        "Seekor berang-berang mengapung di antara bunga teratai sambil memeluk batu bertuliskan angka 2",
    },
  },
} as const;
export const zombie = {
  id: "zombie-care",
  paths: localizedRoutes.zombieCare.paths,
  name: zombieApp.copy.en.name,
  iconPath: zombieApp.iconPath,
  storeUrl: zombieApp.storeUrl,
  trailerId: null,
  prefix: "zombie",
  width: 1024,
  height: 500,
  image: (locale: PublicLocale) =>
    `/images/games/zombie-feature-${locale === "ko" || locale === "ja" ? locale : "en"}.webp`,
  copy: {
    ko: {
      category: "전략 디펜스 · Android",
      tagline: "좀비가 된 이웃을 구해 주세요!",
      description:
        "아바돈의 저주로 마을 사람들이 좀비가 됐어요. 세 명의 성녀와 함께 좀비를 정화하고 마을을 지키는 전략 디펜스 게임이에요.",
      imageAlt: "마을로 몰려오는 좀비에게 정화 마법을 쓰는 두 성녀",
    },
    en: {
      category: "Tower defense · Android",
      tagline: "The zombies are your neighbors.",
      description:
        "A curse has turned the villagers into zombies. Lead a squad of three saints in a tower defense game where every zombie you cure is someone you came to save.",
      imageAlt:
        "Two saints casting a spell on zombies at the edge of the village",
    },
    ja: {
      category: "タワーディフェンス · Android",
      tagline: "ゾンビになった村人たちを救おう！",
      description:
        "魔王の呪いで、村のみんながゾンビに！ 聖女3人でチームを組み、4×4マスの盤面でゾンビを浄化するタワーディフェンスゲームです。",
      imageAlt: "村に迫るゾンビに浄化の魔法をかける2人の聖女",
    },
    "zh-TW": {
      category: "策略塔防 · Android",
      tagline: "變成殭屍的，竟然是熟悉的鄰居！",
      description:
        "村民中了詛咒，全都變成了殭屍。這是一款策略塔防遊戲，由你挑選三位聖女，在 4×4 的棋盤上施展淨化魔法，救回村民。",
      imageAlt: "兩位聖女施展魔法，淨化逼近村莊的殭屍",
    },
    id: {
      category: "Strategi pertahanan · Android",
      tagline: "Para zombi itu ternyata tetanggamu!",
      description:
        "Kutukan telah mengubah penduduk desa menjadi zombi. Pimpin tiga santa untuk menyembuhkan mereka dalam game tower defense dengan papan 4×4.",
      imageAlt:
        "Dua santa menggunakan sihir untuk menyembuhkan zombi di pinggir desa",
    },
  },
} as const;
export const gameName = (game: FeaturedGame, locale: PublicLocale) =>
  game.id === otter.id
    ? otterApp.copy[locale].name
    : game.id === zombie.id
      ? zombieApp.copy[locale].name
      : game.name;
export const featuredGames = [lulu, queen, vtuber, otter, zombie] as const;
export type FeaturedGame = (typeof featuredGames)[number];
export const comingSoon = {
  "zh-TW": "即將在 Google Play 上架",
  id: "Segera hadir di Google Play",
  en: "Coming soon to Google Play",
  ko: "Google Play 출시 예정",
  ja: "Google Play で近日公開",
};
