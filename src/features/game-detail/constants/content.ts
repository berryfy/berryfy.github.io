import { zombieCopy } from "./zombie";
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
        title: "把同色的藥水裝在一起",
        description:
          "把藥水從一個瓶子倒進另一個瓶子，按顏色分好就能交貨了。碰上被封印的瓶子或看不見顏色的藥水，先倒哪一瓶可就有學問了。",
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
        title: "打造自己的藥水店",
        description:
          "用賺來的金幣添購設備、提升露露的技能，收集配方和服裝。和熟客一起度過的難忘時刻，也能在相簿裡重溫。",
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
        title: "Satu botol, satu warna",
        description:
          "Tuang ramuan dari botol ke botol sampai setiap warna terkumpul di botolnya sendiri. Kalau ada botol tersegel atau warna yang tersembunyi, mana yang kamu tuang dulu?",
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
        title: "Kembangkan toko sesukamu",
        description:
          "Gunakan koin untuk meningkatkan peralatan dan mengasah kemampuan Lulu. Kumpulkan resep dan kostum, lalu buka album untuk mengenang momen bersama para pelanggan.",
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
        title: "Sort potions, fill orders",
        description:
          "Pour potions from one bottle to another until each bottle holds just one color. Sealed bottles, hidden colors and curses add a new twist as you meet new customers.",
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
        title: "Make the shop your own",
        description:
          "Improve your equipment and Lulu’s skills, collect potion recipes and outfits, and unlock illustrated memories to revisit in the album.",
        image: "workshop",
        alt: "Upgrading equipment and skills in Lulu’s workshop",
      },
    ],
    closing: "Your next customer is waiting.",
    closingText: "Join Lulu and Mochi for a day at the shop.",
  },
  ko: {
    trailer: {
      title: "영상으로 먼저 만나보세요.",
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
        title: "같은 색끼리 모으면 주문 완성",
        description:
          "병마다 한 가지 색만 남도록 포션을 옮겨 담아 보세요. 손님이 늘어나면 봉인된 병이나 안에 든 포션의 색이 보이지 않는 병도 등장해요. 어떤 병부터 비울지 생각하는 재미가 있죠.",
        image: "puzzle",
        alt: "같은 색 포션을 한 병에 모으는 퍼즐 화면",
      },
      {
        title: "다시 만나고 싶은 단골들",
        description:
          "케이크라면 사족을 못 쓰는 기사 세라, 흥정에 능숙한 여우 상인 코코, 도시락 하나 만들기도 버거운 마족 릴리스. 게임 속 30일 동안 주문을 받고 이야기를 나누며 조금씩 친해져요.",
        image: "story",
        alt: "루루와 손님이 이야기를 나누는 실제 게임 화면",
      },
      {
        title: "내 손으로 키우는 가게",
        description:
          "포션을 팔아 모은 골드로 설비를 바꾸고 루루의 실력을 키워 주세요. 새 포션으로 도감을 채우고 의상도 모아 보세요. 손님과 친해지면 열리는 추억 그림은 앨범에 차곡차곡 쌓여요.",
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
        title: "色をそろえて注文に応えよう",
        description:
          "ポーションを別の瓶に移して、色ごとに分けましょう。お客さんが増えると、封印された瓶や中身の色が見えない瓶、呪いの瓶も登場します。",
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
        title: "自分だけのお店を育てよう",
        description:
          "稼いだゴールドで設備を整え、ルルの腕も磨きましょう。ポーション図鑑を埋めたり、衣装を集めたりする楽しみも。常連さんと仲よくなると、思い出のイラストがアルバムに増えていきます。",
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
    galleryTitle: "魔王大人今天在忙什麼？",
    features: [
      {
        image: "04",
        title: "輕輕點一下魔王大人",
        description:
          "她有時會逗你幾句，有時還會對你比愛心。集滿能量進入狂熱模式後，每次點擊獲得的魔力都會加倍！",
        alt: "穿著甜點師服裝的魔王大人對你比愛心",
      },
      {
        image: "06",
        title: "史萊姆也是魔王軍的一員",
        description:
          "打倒第 10 關的頭目，小惡魔就會加入隊伍。從史萊姆到月亮貓，共有 15 種寵物。就算你離線了，牠們也會繼續對付眼前的敵人。",
        alt: "寵物們正在挑戰第 500 關的頭目",
      },
      {
        image: "08",
        title: "今天就穿咖啡廳女僕裝吧！",
        description:
          "通過第 30 關，就能拿到布丁咖啡廳的女僕裝。40 套服裝、20 種背景任你搭配。今晚要穿哪一套到陽台賞月呢？",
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
    galleryTitle: "Hari ini sang Ratu lagi apa?",
    features: [
      {
        image: "04",
        title: "Coba ketuk sang Ratu",
        description:
          "Kadang dia menggodamu, kadang dia bikin pose hati dengan kedua tangan. Saat mode Fever aktif, tiap ketukan menghasilkan mana dua kali lipat.",
        alt: "Ratu Iblis berkostum koki pastri membentuk tanda hati",
      },
      {
        image: "06",
        title: "Dari satu Slime jadi satu pasukan",
        description:
          "Kalahkan bos di stage 10 agar Imp bergabung. Ada 15 pet yang bisa kamu rekrut, termasuk Kucing Bulan. Meski kamu keluar dari game, mereka tetap bertarung melawan musuh yang sama.",
        alt: "Pasukan pet melawan bos di stage 500",
      },
      {
        image: "08",
        title: "Hari ini jadi pelayan kafe",
        description:
          "Selesaikan stage 30 untuk mendapatkan kostum Pelayan Kafe Puding. Pilih dari 40 kostum dan 20 latar, lalu padukan sesukamu. Kostum mana yang cocok buat melihat bulan dari balkon?",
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
    galleryTitle: "오늘 마왕님은 뭘 하고 있을까요?",
    features: [
      {
        image: "04",
        title: "마왕님을 톡 건드려 보세요",
        description:
          "장난을 치다가도 불쑥 손하트를 날려 줘요. 톡톡 두드려 피버 게이지를 채우면 한 번 누를 때마다 마력을 두 배로 얻어요.",
        alt: "마력을 모으는 동안 손하트를 보내는 딸기 파티시에 차림의 마왕님",
      },
      {
        image: "06",
        title: "슬라임도 어엿한 마왕군의 일원",
        description:
          "10단계 보스를 쓰러뜨리면 슬라임에게도 동료가 생겨요. 임프부터 달고양이까지 펫은 모두 15종이에요. 잠시 자리를 비워도 펫들이 전투를 이어 가요.",
        alt: "500단계 보스를 상대로 자동 전투 중인 펫들",
      },
      {
        image: "08",
        title: "오늘은 푸딩 카페 메이드",
        description:
          "30단계를 깨면 메이드복을 받아요. 의상 40벌과 배경 20종을 마음대로 조합해 보세요. 달빛 발코니엔 어떤 옷이 어울릴까요?",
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
    galleryTitle: "A day with the Demon Queen",
    features: [
      {
        image: "04",
        title: "Tap for a little magic",
        description:
          "Tap the queen to collect mana. The queen might tease you or send a heart your way. Fill the Fever gauge to earn twice as much mana per tap.",
        alt: "The queen in her pastry chef outfit making a heart as you collect mana",
      },
      {
        image: "06",
        title: "Even a slime can be a hero",
        description:
          "Your slime gets its first teammate when you beat the boss on stage 10. Recruit all 15 pets and let them keep fighting while you’re away.",
        alt: "Pets battling the boss on stage 500",
      },
      {
        image: "08",
        title: "Next stop, the pudding café",
        description:
          "Clear stage 30 to earn the Pudding Café Maid outfit. With 40 outfits and 20 backgrounds to mix and match, what will the queen wear for a night on the balcony?",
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
      "「今日はソファで会議だよ！」世界征服に来たはずの魔王様、すっかりくつろいでいるみたい。まずはスライムを一匹連れて、最初のボスに挑もう！",
    galleryTitle: "魔王様の一日をのぞいてみよう！",
    features: [
      {
        image: "04",
        title: "魔王様をタップ！",
        description:
          "魔王様をタップすると、いたずらっぽく笑ったり、手でハートを作ってくれたり。フィーバー中はタップで手に入る魔力が2倍に！",
        alt: "魔力を集めるとハートを作ってくれるパティシエ姿の魔王様",
      },
      {
        image: "06",
        title: "スライムだって魔王軍の一員",
        description:
          "ステージ10のボスを倒すと、インプが仲間に。ペットは全部で15種類。ゲームを閉じている間も、目の前の敵と戦い続けてくれるよ。",
        alt: "ステージ500のボスに挑むペットたち",
      },
      {
        image: "08",
        title: "今日はプリンカフェのメイドさん",
        description:
          "ステージ30をクリアすると、プリンカフェのメイド服が手に入るよ。衣装は40着、背景は20種類。月夜のバルコニーには何が似合うかな？",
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
  "my-demon-queen": queenCopy,
  "lulus-potion-shop": gameDetailCopy,
  "vtuber-idol": vtuberCopy,
  "otter-logic": otterCopy,
  "zombie-care": zombieCopy,
} as const;
export const getGameCopy = (game: FeaturedGame, locale: PublicLocale) =>
  details[game.id][locale];
