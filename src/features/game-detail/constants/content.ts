import { rushCopy } from "./girls-rush";
import { zombieCopy } from "./zombie";
import { museCopy } from "./musepiece";
import { otterCopy } from "./otter";
import { vtuberCopy } from "./vtuber";
import type { FeaturedGame } from "@/constants/games";
import type { PublicLocale } from "@/types/site";
export const backLabels = {
  "zh-TW": "瀏覽其他應用程式與遊戲",
  id: "Lihat semua aplikasi dan game",
  en: "All apps and games",
  ko: "앱과 게임 둘러보기",
  ja: "アプリとゲームを見る",
};
const gameDetailCopy = {
  "zh-TW": {
    trailer: {
      title: "先到店裡逛一圈吧！",
      playerTitle: "露露的藥水店遊戲介紹",
      watch: "在 YouTube 上觀看",
    },
    download: "到 Google Play 下載 Lulu’s Potion Shop",
    eyebrow: "幫小魔女把藥水按顏色分好",
    title: "歡迎光臨露露的藥水店！",
    intro:
      "見習魔女露露第一次代替師父顧店，還有點手忙腳亂。幸好有貓咪麻糬陪著她。分裝藥水、招呼客人，聊著聊著，一天就過去了。",
    galleryTitle: "今天又有誰會上門呢？",
    screenNote: "以下為英文版遊戲畫面。遊戲支援英文、韓文和日文。",
    features: [
      {
        image: "puzzle",
        title: "每張訂單都是一道謎題",
        description:
          "五顏六色的藥水按顏色分裝好，客人的訂單就完成了。碰上封印的瓶子或看不見顏色的藥水，熟悉的配方也有新挑戰。",
        alt: "將不同顏色的藥水分裝到瓶子裡",
      },
      {
        image: "story",
        title: "來店裡坐坐的老朋友",
        description:
          "有抵擋不了蛋糕誘惑的騎士瑟拉、精打細算的狐狸商人可可，還有連做便當都傷透腦筋的莉莉絲。和他們一起度過 30 天，邊接單邊聊天，慢慢就成了朋友。",
        alt: "露露在櫃檯和客人聊天",
      },
      {
        image: "workshop",
        title: "和露露一起成長的小店",
        description:
          "店裡的設備越來越齊全，露露的手藝也越來越好。除了收集配方和服裝，還能在相簿裡重溫和熟客一起度過的時光。",
        alt: "在工作坊升級設備和技能",
      },
    ],
    closing: "下一位客人來囉！",
    closingText: "今天就和露露、麻糬一起顧店吧。",
  },
  id: {
    trailer: {
      title: "Yuk, intip toko Lulu!",
      playerTitle: "Cuplikan game Lulu’s Potion Shop",
      watch: "Tonton di YouTube",
    },
    download: "Unduh Lulu’s Potion Shop di Google Play",
    eyebrow: "Puzzle santai menyortir ramuan",
    title: "Selamat datang di toko ramuan Lulu!",
    intro:
      "Lulu masih belajar jadi penyihir, tapi gurunya sudah memercayakan toko kepadanya. Untung ada Mochi si kucing yang menemani. Saking asyiknya menyiapkan pesanan dan mengobrol dengan pelanggan, tak terasa hari sudah sore.",
    galleryTitle: "Siapa yang mampir hari ini?",
    screenNote:
      "Gambar di bawah ini diambil dari versi bahasa Inggris. Game tersedia dalam bahasa Inggris, Korea, dan Jepang.",
    features: [
      {
        image: "puzzle",
        title: "Satu pesanan, satu teka-teki",
        description:
          "Lulu harus memisahkan ramuan berdasarkan warna untuk memenuhi pesanan. Botol yang tersegel dan warna yang tersembunyi membuat resep yang sudah dikenal pun terasa menantang.",
        alt: "Memilah ramuan berdasarkan warna",
      },
      {
        image: "story",
        title: "Kenalan dengan para pelanggan",
        description:
          "Ada Sera, kesatria yang tak bisa menolak kue, Koko si rubah yang jago berdagang, dan Lilith yang selalu kerepotan membuat bekal. Selama 30 hari di dalam game, kamu akan makin akrab dengan mereka.",
        alt: "Lulu mengobrol dengan pelanggan di toko",
      },
      {
        image: "workshop",
        title: "Toko kecil penuh kenangan",
        description:
          "Seiring bertambahnya keterampilan Lulu, koleksi resep dan kostumnya pun makin beragam. Momen spesial bersama pelanggan tetap tersimpan dalam album ilustrasi.",
        alt: "Peralatan dan keterampilan Lulu di ruang kerja",
      },
    ],
    closing: "Ada pelanggan baru di depan pintu!",
    closingText: "Temani Lulu dan Mochi menjaga toko hari ini.",
  },
  en: {
    trailer: {
      title: "Take a look inside the shop.",
      playerTitle: "Lulu’s Potion Shop trailer",
      watch: "Watch on YouTube",
    },
    download: "Get Lulu’s Potion Shop on Google Play",
    eyebrow: "A cozy potion-sorting puzzle",
    title: "Welcome to Lulu’s potion shop.",
    intro:
      "Lulu is an apprentice witch with a shop to run and plenty to learn. Help her fill potion orders, chat with customers and make the shop a neighborhood favorite.",
    galleryTitle: "There’s more to the shop than potions.",
    features: [
      {
        title: "A puzzle in every order",
        description:
          "Each order is a color puzzle that falls into place as the potions flow from bottle to bottle. A sealed bottle or a hidden color can turn a familiar recipe into a very different puzzle.",
        image: "puzzle",
        alt: "Potion-sorting puzzle gameplay",
      },
      {
        title: "Meet your regulars",
        description:
          "Sera is a knight who can’t resist cake. Koko is a traveling fox merchant, and Lilith is a demon who needs a little help packing lunch. Their stories unfold over 30 in-game days, with plenty of comments from Mochi the cat.",
        image: "story",
        alt: "Lulu talking with a customer",
      },
      {
        title: "A little shop with a lot of memories",
        description:
          "As Lulu’s skills grow, so do her collection of recipes and her wardrobe. The moments she shares with her regulars become illustrations in an album you can revisit anytime.",
        image: "workshop",
        alt: "Upgrading equipment and skills in Lulu’s workshop",
      },
    ],
    closing: "Your next customer is waiting.",
    closingText: "Join Lulu and Mochi for a day at the shop.",
  },
  ko: {
    trailer: {
      title: "영상으로 먼저 만나 보세요.",
      playerTitle: "루루의 포션 가게 소개 영상",
      watch: "YouTube에서 보기",
    },
    download: "Google Play에서 Lulu’s Potion Shop 받기",
    eyebrow: "견습 마녀와 함께하는 색깔 맞추기 퍼즐",
    title: "루루의 포션 가게에 어서 오세요.",
    intro:
      "스승님 대신 가게를 맡게 된 견습 마녀 루루. 아직 서툴지만 고양이 모치가 있으니 든든해요. 포션을 만들고 손님들과 수다를 떨다 보면 어느새 하루가 지나가요.",
    galleryTitle: "오늘도 가게 문을 열어 볼까요?",
    features: [
      {
        title: "주문마다 새로운 색깔 퍼즐",
        description:
          "알록달록 섞인 포션을 색깔별로 나누면 손님이 주문한 포션이 완성돼요. 봉인된 병이나 색이 가려진 포션이 나오면 익숙한 주문도 다시 머리를 굴려야 해요.",
        image: "puzzle",
        alt: "같은 색 포션을 한 병에 모으는 퍼즐 화면",
      },
      {
        title: "다시 만나고 싶은 단골들",
        description:
          "케이크라면 사족을 못 쓰는 기사 세라, 흥정에 능숙한 여우 상인 코코, 도시락 하나 만들기도 버거운 마족 릴리스. 게임 속 30일 동안 주문을 받고 이야기를 나누며 조금씩 친해져요.",
        image: "story",
        alt: "루루와 손님이 이야기를 나누는 화면",
      },
      {
        title: "루루와 함께 자라는 가게",
        description:
          "공방에는 새 설비가 들어오고 포션 도감도 한 장씩 채워져요. 단골들과 가까워지며 쌓인 추억은 앨범에 그림으로 남아요.",
        image: "workshop",
        alt: "가게 설비와 루루의 기술을 업그레이드하는 공방 화면",
      },
    ],
    closing: "다음 손님이 기다리고 있어요.",
    closingText: "루루와 모치가 있는 작은 가게로 놀러 오세요.",
  },
  ja: {
    trailer: {
      title: "動画でお店をのぞいてみよう",
      playerTitle: "Lulu’s Potion Shop 紹介動画",
      watch: "YouTubeで見る",
    },
    download: "Google PlayでLulu’s Potion Shopを入手",
    eyebrow: "小さな魔女の色分けパズル",
    title: "ルルのポーション屋さんへようこそ。",
    intro:
      "師匠にお店を任された見習い魔女のルル。まだ慣れないことばかりですが、猫のモチがそばで支えてくれます。ポーションを作って、お客さんとおしゃべりして。今日もお店の一日が始まります。",
    galleryTitle: "今日はどんなお客さんが来るかな？",
    features: [
      {
        title: "注文ごとに楽しめる色分けパズル",
        description:
          "瓶に入ったポーションを色ごとに分けると、注文の品が完成。封印された瓶や色が隠れたポーションが登場すると、いつもの注文にもひと工夫が必要になります。",
        image: "puzzle",
        alt: "ポーションの色をそろえるパズルのプレイ画面",
      },
      {
        title: "また会いたくなる常連さん",
        description:
          "ケーキに目がない騎士のセラ、商売上手な狐の商人ココ、お弁当作りに苦戦する魔族のリリス。ゲーム内の30日間、注文を受けて会話を重ねるうちに、少しずつ仲よくなっていきます。",
        image: "story",
        alt: "ルルとお客さんの会話画面",
      },
      {
        title: "ルルと一緒に育つお店",
        description:
          "お店の設備が整い、ルルの腕が上がるにつれて、ポーション図鑑もにぎやかに。常連さんと過ごした大切なひとときは、アルバムのイラストで振り返れます。",
        image: "workshop",
        alt: "設備やスキルを強化する工房の画面",
      },
    ],
    closing: "次のお客さんが待っています。",
    closingText: "ルルとモチのいる、小さなお店に遊びに来ませんか。",
  },
} as const;

const queenCopy = {
  "zh-TW": {
    eyebrow: "和寵物一起冒險的放置點擊遊戲",
    title: "魔王大人搬來我家了！",
    intro:
      "「本王宣布，今天在沙發上開會！」說好要征服世界的魔王大人，倒是先占了我家的沙發。至於魔王軍嘛⋯⋯目前只有一隻小史萊姆。",
    galleryTitle: "從沙發開始征服世界",
    features: [
      {
        image: "04",
        title: "愛捉弄人的魔王大人",
        description:
          "點一下就能收集魔力，至於魔王大人會有什麼反應可就難說了。有時她會逗你幾句，有時又冷不防對你比個愛心。",
        alt: "穿著甜點師服裝的魔王大人對你比愛心",
      },
      {
        image: "06",
        title: "魔王軍從一隻小史萊姆起家",
        description:
          "小惡魔、月亮貓陸續加入，孤單的小史萊姆也有了戰友。15 種寵物各有拿手絕活，還會自動迎戰頭目。",
        alt: "寵物們正在挑戰第 500 關的頭目",
      },
      {
        image: "08",
        title: "魔王大人的衣櫃",
        description:
          "今天是布丁咖啡廳的女僕，明天又會以什麼造型出現在月光下的陽台呢？40 套服裝和 20 種背景，隨你搭配。",
        alt: "在衣櫃裡挑選魔王大人的服裝",
      },
    ],
    download: "到 Google Play 下載我家的魔王大人",
    closing: "準備好和魔王大人一起生活了嗎？",
    closingText:
      "《我家的魔王大人》可在 Android 裝置上免費遊玩，內含廣告並提供應用程式內購買。",
    wardrobe: "今天穿什麼？",
    hint: "挑套衣服，看看魔王大人怎麼說。",
    tryOn: "幫魔王大人換裝",
  },
  id: {
    eyebrow: "Game idle clicker bareng pet mungil",
    title: "Ratu Iblis pindah ke rumahku!",
    intro:
      "“Hari ini rapatnya di sofa!” Katanya mau menaklukkan dunia, tapi sang Ratu malah betah di sofa. Pasukannya? Baru satu Slime kecil.",
    galleryTitle: "Menaklukkan dunia dari sofa",
    features: [
      {
        image: "04",
        title: "Sang Ratu yang suka usil",
        description:
          "Saat kamu mengetuk layar untuk mengumpulkan mana, sang Ratu kadang menggodamu. Di lain waktu, dia malah membentuk tanda hati dengan kedua tangannya.",
        alt: "Ratu Iblis berkostum koki pastri membentuk tanda hati",
      },
      {
        image: "06",
        title: "Pasukan yang berawal dari satu Slime",
        description:
          "Slime kecil kini punya teman, dari Imp sampai Kucing Bulan. Ada 15 pet dengan keahlian masing-masing yang bisa bertarung otomatis melawan bos.",
        alt: "Pasukan pet melawan bos di stage 500",
      },
      {
        image: "08",
        title: "Koleksi busana sang Ratu",
        description:
          "Hari ini sang Ratu mengenakan seragam pelayan kafe puding. Besok, apa yang cocok untuk bersantai di balkon bermandikan cahaya bulan? Ada 40 kostum dan 20 latar yang bisa kamu padukan.",
        alt: "Memilih kostum untuk sang Ratu di lemari pakaian",
      },
    ],
    download: "Unduh Ratu Iblisku di Google Play",
    closing: "Siap tinggal serumah dengan Ratu Iblis?",
    closingText:
      "Ratu Iblisku bisa dimainkan gratis di Android. Game ini berisi iklan dan menawarkan pembelian dalam aplikasi.",
    wardrobe: "Pakai apa hari ini?",
    hint: "Pilih kostum dan lihat komentar sang Ratu.",
    tryOn: "Coba kostum",
  },
  ko: {
    eyebrow: "펫과 함께하는 방치형 클리커",
    title: "우리 집에 마왕님이 이사 왔어요.",
    intro:
      "“오늘 회의는 소파에서 한다!” 세상을 정복하겠다던 마왕님이 우리 집 소파부터 차지했어요. 그런데 마왕군이라곤 꼬마 슬라임 한 마리가 전부래요.",
    galleryTitle: "소파에서 시작하는 세계 정복",
    features: [
      {
        image: "04",
        title: "장난기 가득한 마왕님",
        description:
          "마력을 모으려고 마왕님을 톡 건드리면 짓궂은 농담이 돌아와요. 가끔은 아무렇지도 않은 척 손하트를 보내기도 해요.",
        alt: "딸기 파티시에 옷을 입고 손하트를 보내는 마왕님",
      },
      {
        image: "06",
        title: "슬라임 한 마리로 시작한 마왕군",
        description:
          "꼬마 슬라임에 임프와 달고양이까지 합류하면 제법 든든한 마왕군이 돼요. 펫 15종이 저마다 특기를 살려 알아서 보스와 싸워요.",
        alt: "500단계 보스를 상대로 자동 전투 중인 펫들",
      },
      {
        image: "08",
        title: "마왕님의 옷장",
        description:
          "오늘은 푸딩 카페의 메이드, 내일은 달빛 발코니의 주인공. 의상 40벌과 배경 20종을 이리저리 맞춰 보면 날마다 다른 마왕님을 만날 수 있어요.",
        alt: "보유한 의상을 골라 입을 수 있는 옷장 화면",
      },
    ],
    download: "Google Play에서 우리 집 마왕님 받기",
    closing: "마왕님과 한집에서 살아 볼까요?",
    closingText:
      "안드로이드에서 무료로 플레이할 수 있어요. 게임 내 광고와 유료 아이템이 있어요.",
    wardrobe: "오늘은 뭘 입을까?",
    hint: "옷을 골라 보세요. 마왕님이 뭐라고 할까요?",
    tryOn: "의상 입혀 보기",
  },
  en: {
    eyebrow: "An idle clicker with a tiny army of pets",
    title: "The Demon Queen has moved in.",
    intro:
      "“We’re holding court on the couch today!” She came to conquer the world, but she’s already made herself at home. Her army? One little slime. That’s where you come in.",
    galleryTitle: "World domination starts on the couch",
    features: [
      {
        image: "04",
        title: "A queen with a playful streak",
        description:
          "A tap earns you mana and sometimes a little more. The queen might tease you, flash you a grin or surprise you with a heart.",
        alt: "The queen in her pastry chef outfit making a heart as you collect mana",
      },
      {
        image: "06",
        title: "An army of one little slime",
        description:
          "That lone slime soon has company. From a mischievous imp to Luna the cat, 15 pets fight bosses for you, each with a special ability.",
        alt: "Pets battling the boss on stage 500",
      },
      {
        image: "08",
        title: "A wardrobe fit for a queen",
        description:
          "One day she’s dressed for a shift at the pudding café. The next she’s posing on a moonlit balcony. Mix and match 40 outfits and 20 backgrounds to find your favorite side of the queen.",
        alt: "Choosing an outfit in the queen’s wardrobe",
      },
    ],
    download: "Get My Demon Queen on Google Play",
    closing: "Ready to meet your new roommate?",
    closingText:
      "My Demon Queen is free to play on Android with ads and optional in-app purchases.",
    wardrobe: "What should I wear today?",
    hint: "Pick an outfit and see what the queen has to say.",
    tryOn: "Try on an outfit",
  },
  ja: {
    eyebrow: "ペットを育てる放置系クリッカー",
    title: "うちに魔王様がやってきた。",
    intro:
      "「今日はソファで会議だよ！」世界征服にやってきた魔王様は、すっかりわが家でくつろいでいるみたい。ところで、魔王軍ってこのスライム1匹だけ？",
    galleryTitle: "世界征服はソファから",
    features: [
      {
        image: "04",
        title: "おちゃめな魔王様",
        description:
          "タップで魔力を集めていると、いたずらっぽく笑ったり、ふいに手でハートを作ってくれたり。今日はどんな顔を見せてくれるかな？",
        alt: "魔力を集めるとハートを作ってくれるパティシエ姿の魔王様",
      },
      {
        image: "06",
        title: "スライム1匹から始まる魔王軍",
        description:
          "インプや月ネコなど、仲間になるペットは全15種類。それぞれの得意技を生かして、自動でボスと戦ってくれるよ。",
        alt: "ステージ500のボスに挑むペットたち",
      },
      {
        image: "08",
        title: "魔王様のクローゼット",
        description:
          "今日はプリンカフェのメイドさん、明日は月夜のバルコニーでおめかし。40着の衣装と20種類の背景で、魔王様のいろんな一面が楽しめるよ。",
        alt: "クローゼットで魔王様の衣装を選ぶ画面",
      },
    ],
    download: "Google Playで『うちの魔王様』をダウンロード",
    closing: "魔王様との暮らし、始めてみる？",
    closingText:
      "『うちの魔王様』はAndroidで基本プレイ無料。広告の表示とアプリ内課金があります。",
    wardrobe: "今日は何を着ようかな？",
    hint: "衣装を選ぶと、魔王様のひとことが変わるよ。",
    tryOn: "着せ替えてみる",
  },
} as const;
const details = {
  "girls-rush": rushCopy,
  "my-demon-queen": queenCopy,
  "lulus-potion-shop": gameDetailCopy,
  "vtuber-idol": vtuberCopy,
  musepiece: museCopy,
  "otter-logic": otterCopy,
  "zombie-care": zombieCopy,
} as const;
export const getGameCopy = (game: FeaturedGame, locale: PublicLocale) =>
  game.id === "girls-rush"
    ? {
        ...rushCopy[locale],
        eyebrow: game.copy[locale].category,
        title: game.copy[locale].tagline,
        intro: game.copy[locale].description,
      }
    : details[game.id][locale];
