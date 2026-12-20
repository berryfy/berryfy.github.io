import { museApp, otterApp, zombieApp } from "./apps";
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
        "和見習魔女露露、貓咪麻糬一起顧店。每張訂單都是一道藥水分類謎題，每位熟客也都有自己的故事。",
      imageAlt: "露露和朋友們在藥水店裡和貓咪麻糬一起度過午後時光",
    },
    id: {
      category: "Puzzle santai · Android",
      tagline: "Selamat datang di toko ramuan Lulu!",
      description:
        "Temani Lulu si penyihir magang dan Mochi si kucing mengurus toko ramuan. Setiap pesanan punya teka-teki warna, dan setiap pelanggan punya cerita.",
      imageAlt: "Lulu, teman-temannya, dan Mochi si kucing di toko ramuan",
    },

    en: {
      category: "Cozy puzzle · Android",
      tagline: "Sort potions. Make friends.",
      description:
        "Run a cozy potion shop with Lulu the apprentice witch and Mochi the cat. Each order is a color-sorting puzzle, and every regular has a story.",
      imageAlt:
        "Lulu, her friends and Mochi the cat sharing a lively afternoon in the potion shop",
    },
    ko: {
      category: "포션 색깔 맞추기 퍼즐 · Android",
      tagline: "어서 오세요, 루루의 포션 가게예요.",
      description:
        "견습 마녀 루루와 고양이 모치가 작은 포션 가게를 맡았어요. 색깔 퍼즐로 주문을 완성하고 단골들과 이야기를 나누며 가게를 키워 가요.",
      imageAlt:
        "포션 가게에서 루루와 친구들, 고양이 모치가 함께 보내는 활기찬 오후",
    },
    ja: {
      category: "色分けパズル · Android",
      tagline: "ルルのポーション屋さんへようこそ。",
      description:
        "見習い魔女のルルと猫のモチが、小さなお店を任されました。色分けパズルで注文のポーションを作りながら、常連さんとの物語を楽しめます。",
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
        "說好要征服世界的魔王大人，先占領了我家的沙發！這款放置點擊遊戲讓你陪她壯大寵物軍團，也能享受每天換裝的樂趣。",
      imageAlt: "魔王大人在金色魔法陣前施展紫色魔法，身旁有一隻史萊姆",
    },
    id: {
      category: "Idle clicker · Android",
      tagline: "Ratu Iblis pindah ke rumahku!",
      description:
        "Ratu Iblis datang untuk menaklukkan dunia, tapi malah menguasai sofamu. Di game idle clicker ini, kamu bisa membesarkan pasukan pet dan mendandani sang Ratu.",
      imageAlt:
        "Ratu Iblis merapal sihir ungu di depan lingkaran emas ditemani slime",
    },

    en: {
      category: "Idle clicker · Android",
      tagline: "The Demon Queen has moved in.",
      description:
        "The Demon Queen came to conquer the world and claimed your couch instead. Raise her tiny army of pets and dress her for the occasion in this idle clicker.",
      imageAlt:
        "The Demon Queen casting purple magic in front of a golden circle with a slime by her side",
    },
    ko: {
      category: "방치형 클리커 · Android",
      tagline: "우리 집에 마왕님이 이사 왔어요.",
      description:
        "세계를 정복하러 왔다가 우리 집 소파에 눌러앉은 마왕님. 꼬마 슬라임과 함께 마왕군을 키우고 마왕님의 일상을 꾸미는 방치형 클리커예요.",
      imageAlt:
        "금빛 마법진 앞에서 보라색 마법을 펼치는 마왕님과 곁에 있는 슬라임",
    },
    ja: {
      category: "放置系クリッカー · Android",
      tagline: "うちに魔王様がやってきた。",
      description:
        "世界征服の前に、わが家のソファを占領した魔王様。小さなペットたちと魔王軍を育てながら、着せ替えも楽しめる放置系クリッカーです。",
      imageAlt: "金色の魔法陣の前で紫の魔法を放つ魔王様と隣のスライム",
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
        "다락방에서 첫 방송을 시작한 버튜버 루나의 팬이 되어 주세요. 채팅창에 응원이 쌓이고 작은 방이 무대로 변해 가는 방치형 클리커예요.",
      imageAlt: "화려한 조명 아래 손하트를 보내는 루나",
    },
    en: {
      category: "Idle clicker · Android",
      tagline: "Join Luna for her debut stream!",
      description:
        "Be there for Luna’s first stream. In this idle clicker, a quiet chat fills with hearts and a tiny attic grows into a studio of her own.",
      imageAlt: "Luna making a finger heart under the stage lights",
    },
    ja: {
      category: "VTuber育成ゲーム · Android",
      tagline: "ルナの初配信へようこそ！",
      description:
        "屋根裏部屋から初配信に挑む新人VTuberのルナ。いちばん最初のファンになって、ルナの成長を見守る放置系クリッカーです。",
      imageAlt: "ステージの照明を浴びて指ハートを作るルナ",
    },
    "zh-TW": {
      category: "VTuber 養成遊戲 · Android",
      tagline: "快來看露娜的初配信！",
      description:
        "新人 VTuber 露娜在小閣樓開台了！在這款放置點擊遊戲裡，陪她從第一次直播開始，把小房間變成專屬舞台。",
      imageAlt: "露娜在舞台燈光下比出指尖愛心",
    },
    id: {
      category: "Simulasi VTuber · Android",
      tagline: "Yuk, nonton debut Luna!",
      description:
        "Jadilah penggemar pertama Luna dalam game idle clicker ini. Temani debutnya sebagai VTuber dan lihat loteng mungilnya berubah menjadi studio.",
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
    `/images/games/otter-feature-${locale === "id" ? "en" : locale.toLowerCase()}.webp`,
  copy: {
    ko: {
      category: "논리 퍼즐 · Android",
      tagline: "수달은 어느 연잎에 앉을까요?",
      description:
        "숫자가 적힌 돌과 연잎이 가득한 연못에서 수달의 자리를 찾는 논리 퍼즐이에요. 인터넷 없이도 100개 스테이지를 즐길 수 있어요.",
      imageAlt: "숫자 1이 적힌 돌을 안고 수련 사이에서 웃는 새싹 수달",
    },
    en: {
      category: "Logic puzzle · Android",
      tagline: "Where should the next otter sit?",
      description:
        "Find a lily pad for each otter in 100 offline logic puzzles. Every numbered stone is a clue, and sometimes one otter is the key to two clues at once.",
      imageAlt:
        "A smiling otter with a sprout on its head holding a stone marked 1 among water lilies",
    },
    ja: {
      category: "ロジックパズル · Android",
      tagline: "カワウソをどの葉っぱに座らせる？",
      description:
        "数字の石を手がかりに、カワウソの座る場所を探すロジックパズル。全100問、オフラインで遊べます。",
      imageAlt: "頭に芽をのせたカワウソがスイレンの間で「1」の石を抱えて笑う姿",
    },
    "zh-TW": {
      category: "邏輯解謎 · Android",
      tagline: "小水獺該坐在哪片葉子上？",
      description:
        "池塘裡的石頭藏著數字線索，等你幫小水獺找到合適的座位。100 關邏輯解謎，離線也能玩。",
      imageAlt: "頭上長著嫩芽的小水獺在睡蓮間笑著抱住寫有數字 1 的石頭",
    },
    id: {
      category: "Teka-teki logika · Android",
      tagline: "Si berang-berang duduk di mana, ya?",
      description:
        "Temukan tempat duduk berang-berang di antara daun teratai dengan petunjuk angka pada batu. Ada 100 teka-teki logika yang bisa dimainkan tanpa internet.",
      imageAlt:
        "Berang-berang kecil bertunas di kepala tersenyum sambil memeluk batu bernomor 1 di antara bunga teratai",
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
        "아바돈의 저주로 마을 사람들이 좀비가 됐어요. 성녀 세 명과 함께 좀비를 정화하고 마을을 지키는 전략 디펜스 게임이에요.",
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
export const muse = {
  id: "musepiece",
  paths: localizedRoutes.musePiece.paths,
  name: museApp.copy.en.name,
  iconPath: museApp.iconPath,
  storeUrl: museApp.storeUrl,
  trailerId: null,
  prefix: "muse",
  width: 1024,
  height: 500,
  image: (locale: PublicLocale) =>
    `/images/games/muse-feature-${locale === "ko" || locale === "ja" ? locale : "en"}.webp`,
  copy: {
    ko: {
      category: "직소 퍼즐",
      tagline: "어느 그림부터 맞춰 볼까요?",
      description:
        "머리카락 한 올, 옷깃의 작은 무늬가 다음 조각을 찾는 단서예요. 애니메이션풍 일러스트 49점 중 마음에 드는 그림을 골라 보세요.",
      imageAlt: "손끝에 금빛이 반짝이는 주황색 머리의 소녀",
    },
    en: {
      category: "Jigsaw puzzle",
      tagline: "Which picture will you piece together first?",
      description:
        "A strand of hair or a pattern on a collar might give away the next piece. Pick a favorite from 49 anime illustrations and see where the details lead you.",
      imageAlt: "An orange-haired girl with golden sparks at her fingertips",
    },
    ja: {
      category: "ジグソーパズル",
      tagline: "どの絵から始める？",
      description:
        "髪の流れや襟元の小さな模様が、次のピースを探す手がかりに。アニメ風のイラスト49枚から、お気に入りの一枚を見つけてください。",
      imageAlt: "指先に金色の光がきらめくオレンジ色の髪の少女",
    },
    "zh-TW": {
      category: "拼圖遊戲",
      tagline: "想先拼哪一幅？",
      description:
        "髮絲的走向、衣領上的花紋，都可能是下一片拼圖的線索。從 49 幅動漫風插畫中挑一幅喜歡的開始吧！",
      imageAlt: "指尖閃著金光的橘髮少女",
    },
    id: {
      category: "Puzzle gambar",
      tagline: "Mau mulai dari gambar yang mana?",
      description:
        "Sehelai rambut atau motif kecil di kerah baju bisa jadi petunjuk untuk menemukan kepingan berikutnya. Pilih favoritmu dari 49 ilustrasi bergaya anime.",
      imageAlt: "Gadis berambut jingga dengan kilau emas di ujung jari",
    },
  },
} as const;
const rushNames = {
  ko: "걸즈러시",
  en: "Girls Rush",
  ja: "ガールズラッシュ",
  "zh-TW": "少女衝鋒",
  id: "Girls Rush",
} as const;
export const girlsRush = {
  id: "girls-rush",
  paths: localizedRoutes.girlsRush.paths,
  name: rushNames.en,
  iconPath: "/images/apps/girls-rush.webp",
  storeUrl: null,
  trailerId: null,
  prefix: "rush",
  width: 1024,
  height: 500,
  image: (locale: PublicLocale) =>
    `/images/games/rush-feature-${locale.toLowerCase()}.webp`,
  copy: {
    ko: {
      category: "러닝 슈팅",
      tagline: "10명 더, 아니면 두 배?",
      description:
        "게이트를 여덟 번 고르면 보스가 기다려요. 달리는 부대를 좌우로 이끌어 한 명이라도 더 데려가 보세요.",
      imageAlt: "벚꽃길을 달리는 아카리와 대원들",
    },
    en: {
      category: "Runner shooter",
      tagline: "Add ten or double your squad?",
      description:
        "Eight gates stand between you and the boss. Steer your squad left and right and see how many runners you can bring to the final fight.",
      imageAlt: "Akari and her squad racing past cherry blossoms",
    },
    ja: {
      category: "ランシューティング",
      tagline: "10人増やす？ それとも2倍？",
      description:
        "ボスまでの分かれ道は全部で8か所。左右に部隊を動かして、一人でも多くの仲間とボス戦に挑もう。",
      imageAlt: "桜並木を駆けるアカリと仲間たち",
    },
    "zh-TW": {
      category: "跑酷射擊",
      tagline: "多 10 人，還是人數加倍？",
      description:
        "通過八道閘門，頭目就在前方。左右移動隊伍，看看能帶多少人一起迎戰！",
      imageAlt: "Akari 和隊員奔馳在櫻花大道上",
    },
    id: {
      category: "Game lari dan tembak",
      tagline: "Tambah 10 atau lipat dua?",
      description:
        "Ada delapan gerbang sebelum kamu bertemu bos. Geser regu ke kiri atau kanan dan bawa sebanyak mungkin anggota ke pertarungan terakhir.",
      imageAlt: "Akari dan regunya berlari di bawah bunga sakura",
    },
  },
} as const;
export const gameName = (game: FeaturedGame, locale: PublicLocale) =>
  game.id === girlsRush.id
    ? rushNames[locale]
    : game.id === muse.id
      ? museApp.copy[locale].name
      : game.id === otter.id
        ? otterApp.copy[locale].name
        : game.id === zombie.id
          ? zombieApp.copy[locale].name
          : game.name;
// 출시작을 먼저, 출시 예정작은 출시가 가까운 순서로 둔다.
export const featuredGames = [
  lulu,
  zombie,
  muse,
  otter,
  girlsRush,
  queen,
  vtuber,
] as const;
export type FeaturedGame = (typeof featuredGames)[number];
export const comingSoon = {
  "zh-TW": "即將在 Google Play 上架",
  id: "Segera hadir di Google Play",
  en: "Coming soon to Google Play",
  ko: "Google Play 출시 예정",
  ja: "Google Play で近日公開",
};
