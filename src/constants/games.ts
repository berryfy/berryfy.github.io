import { museApp, queenApp, otterApp, zombieApp } from "./apps";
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
      tagline: "今天的客人想要什麼藥水？",
      description:
        "師父把藥水店交給了見習魔女露露。把混在一起的藥水按顏色分好，訂單就完成了！愛吃蛋糕的騎士、精打細算的狐狸商人⋯⋯今天上門的熟客，又會帶來什麼故事？",
      imageAlt: "露露和朋友們在藥水店裡和貓咪麻糬一起度過午後時光",
    },
    id: {
      category: "Puzzle santai · Android",
      tagline: "Hari ini pelanggan pesan ramuan apa?",
      description:
        "Lulu si penyihir magang baru dipercaya menjaga toko ramuan gurunya. Pisahkan ramuan sesuai warna untuk menyelesaikan pesanan. Kesatria penggemar kue dan rubah pedagang yang pandai menawar sudah menunggu. Cerita apa yang mereka bawa hari ini?",
      imageAlt: "Lulu, teman-temannya, dan Mochi si kucing di toko ramuan",
    },

    en: {
      category: "Cozy puzzle · Android",
      tagline: "Sort potions. Make friends.",
      description:
        "Lulu’s teacher has left her in charge of the potion shop. Sort each tangle of colors into the right bottles to fill an order, then stay for the gossip from a cake-loving knight and a fox merchant who drives a hard bargain.",
      imageAlt:
        "Lulu, her friends and Mochi the cat sharing a lively afternoon in the potion shop",
    },
    ko: {
      category: "포션 색깔 맞추기 퍼즐 · Android",
      tagline: "오늘 손님은 무슨 포션을 찾을까요?",
      description:
        "스승님 대신 가게를 맡은 견습 마녀 루루. 뒤섞인 포션을 색깔별로 나누면 주문 완성이에요. 케이크라면 사족을 못 쓰는 기사, 흥정에 능숙한 여우 상인까지. 단골들은 오늘 또 무슨 이야기를 들고 올까요?",
      imageAlt:
        "포션 가게에서 루루와 친구들, 고양이 모치가 함께 보내는 활기찬 오후",
    },
    ja: {
      category: "色分けパズル · Android",
      tagline: "今日のお客さんは、どんなポーションをご注文？",
      description:
        "師匠にお店を任された見習い魔女のルル。ポーションを色ごとに分ければ、注文の品が完成です。ケーキに目がない騎士に、商売上手な狐の商人。常連さんたちは今日、どんな話を持ってくるかな？",
      imageAlt:
        "ポーション屋さんでルルと仲間たち、猫のモチが過ごすにぎやかな午後",
    },
  },
} as const;

export const queen = {
  id: "my-demon-queen",
  iconPath: queenApp.iconPath,
  paths: localizedRoutes.myDemonQueen.paths,
  name: "My Demon Queen",
  prefix: "queen",
  image: (locale: PublicLocale) =>
    `/images/games/queen-feature-${locale.toLowerCase()}.webp`,
  width: 1024,
  height: 500,
  storeUrl: queenApp.storeUrl,
  trailerId: null,
  copy: {
    "zh-TW": {
      category: "放置點擊遊戲 · Android",
      tagline: "魔王大人搬來我家了！",
      description:
        "說好要征服世界，魔王大人卻先占了我家的沙發。至於魔王軍？目前只有一隻小史萊姆。點一點收集魔力、壯大寵物軍團，再幫她挑件今天要穿的衣服吧！",
      imageAlt: "魔王大人在金色魔法陣前施展紫色魔法，身旁有一隻史萊姆",
    },
    id: {
      category: "Idle clicker · Android",
      tagline: "Ratu Iblis pindah ke rumahku!",
      description:
        "Katanya mau menaklukkan dunia, tapi sang Ratu malah menguasai sofamu duluan. Pasukannya? Baru satu Slime kecil. Ketuk layar untuk mengumpulkan mana, perbesar pasukan pet, lalu pilihkan kostum untuknya hari ini.",
      imageAlt:
        "Ratu Iblis merapal sihir ungu di depan lingkaran emas ditemani slime",
    },

    en: {
      category: "Idle clicker · Android",
      tagline: "The Demon Queen has moved in.",
      description:
        "She came to conquer the world and started with your couch. Her army? One little slime. Tap to gather mana, build her a squad of pets and pick out today’s outfit. She’ll have something to say about it.",
      imageAlt:
        "The Demon Queen casting purple magic in front of a golden circle with a slime by her side",
    },
    ko: {
      category: "방치형 클리커 · Android",
      tagline: "우리 집에 마왕님이 이사 왔어요.",
      description:
        "세계를 정복하겠다더니 우리 집 소파부터 차지한 마왕님. 그런데 마왕군이라곤 꼬마 슬라임 한 마리뿐이래요. 톡톡 두드려 마력을 모으고 펫 군단을 키워 주세요. 오늘은 마왕님께 어떤 옷을 입혀 볼까요?",
      imageAlt:
        "금빛 마법진 앞에서 보라색 마법을 펼치는 마왕님과 곁에 있는 슬라임",
    },
    ja: {
      category: "放置系クリッカー · Android",
      tagline: "うちに魔王様がやってきた。",
      description:
        "世界征服にやってきたのに、まずはわが家のソファを占領した魔王様。なのに魔王軍はスライム1匹だけ？ タップで魔力を集めてペット軍団を育てたら、今日の衣装も選んであげましょう。",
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
      tagline: "아직 조용한 채팅창, 첫 하트를 보내 주세요",
      description:
        "다락방에서 첫 방송을 켠 신인 버튜버 루나. 화면을 두드릴 때마다 응원이 전해지고, 작은 다락방이 조금씩 무대로 바뀌어 가요. 루나는 어디까지 인기 스타가 될 수 있을까요?",
      imageAlt: "화려한 조명 아래 손하트를 보내는 루나",
    },
    en: {
      category: "Idle clicker · Android",
      tagline: "Be the first heart in Luna’s chat.",
      description:
        "Luna is going live for the first time from her tiny attic, and the chat is still quiet. Every tap sends a cheer. Keep them coming and watch the attic turn into a real stage. How big can her show get?",
      imageAlt: "Luna making a finger heart under the stage lights",
    },
    ja: {
      category: "VTuber育成ゲーム · Android",
      tagline: "ルナの初配信、最初のハートを送ろう",
      description:
        "屋根裏部屋から初配信を始めた新人VTuberのルナ。コメント欄はまだ静かです。タップするたびに応援が届き、小さな部屋が少しずつステージに変わっていきます。ルナはどこまで人気者になれるかな？",
      imageAlt: "ステージの照明を浴びて指ハートを作るルナ",
    },
    "zh-TW": {
      category: "VTuber 養成遊戲 · Android",
      tagline: "露娜的初配信，送出第一顆愛心吧！",
      description:
        "新人 VTuber 露娜在小閣樓第一次開台，聊天室還靜悄悄的。每點一下就是一份應援，小閣樓也會一點一點變成舞台。露娜能紅到什麼程度呢？",
      imageAlt: "露娜在舞台燈光下比出指尖愛心",
    },
    id: {
      category: "Simulasi VTuber · Android",
      tagline: "Kirim hati pertama di live Luna!",
      description:
        "Luna baru pertama kali live dari loteng kecilnya, dan kolom chat masih sepi. Setiap ketukan mengirim dukungan, dan sedikit demi sedikit loteng itu berubah jadi panggung. Seberapa jauh Luna bisa melangkah?",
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
        "돌에 적힌 숫자는 그 옆에 앉을 수달의 수예요. 한 마리 자리를 찾으면 다음 자리가 보이기 시작하죠. 쉬워 보이는데 자꾸 고민하게 되는 논리 퍼즐 100개, 인터넷 없이도 풀 수 있어요.",
      imageAlt: "숫자 1이 적힌 돌을 안고 수련 사이에서 웃는 새싹 수달",
    },
    en: {
      category: "Logic puzzle · Android",
      tagline: "Where should the next otter sit?",
      description:
        "The number on each stone tells you how many otters sit beside it. Place one otter and the next spot starts to show itself. That’s 100 logic puzzles that look easy until they don’t, all playable offline.",
      imageAlt:
        "A smiling otter with a sprout on its head holding a stone marked 1 among water lilies",
    },
    ja: {
      category: "ロジックパズル · Android",
      tagline: "カワウソをどの葉っぱに座らせる？",
      description:
        "石の数字は、隣に座るカワウソの数。1匹の居場所が決まると、次の居場所が見えてきます。簡単そうで、つい考え込んでしまうロジックパズルが全100問。オフラインでも遊べます。",
      imageAlt: "頭に芽をのせたカワウソがスイレンの間で「1」の石を抱えて笑う姿",
    },
    "zh-TW": {
      category: "邏輯解謎 · Android",
      tagline: "小水獺該坐在哪片葉子上？",
      description:
        "石頭上的數字，代表旁邊要坐幾隻水獺。找到一隻的位置，下一隻的位置也就慢慢浮現。看似簡單、卻讓人忍不住多想一下的 100 道邏輯謎題，離線也能玩。",
      imageAlt: "頭上長著嫩芽的小水獺在睡蓮間笑著抱住寫有數字 1 的石頭",
    },
    id: {
      category: "Teka-teki logika · Android",
      tagline: "Si berang-berang duduk di mana, ya?",
      description:
        "Angka pada batu menunjukkan berapa berang-berang yang duduk di sebelahnya. Begitu satu menemukan tempatnya, posisi berikutnya mulai terlihat. Ada 100 teka-teki logika yang kelihatannya gampang tapi bikin mikir, dan semuanya bisa dimainkan tanpa internet.",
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
      tagline: "몰려오는 좀비, 알고 보니 우리 이웃?",
      description:
        "좀비 떼 사이로 낯익은 얼굴이 보여요. 아바돈의 저주에 걸린 이웃들이에요! 쓰러뜨리는 대신 치료해야 하는 디펜스 게임이에요. 성녀 세 명을 열여섯 칸 중 어디에 세울지 고민해 보세요.",
      imageAlt: "마을로 몰려오는 좀비에게 정화 마법을 쓰는 두 성녀",
    },
    en: {
      category: "Tower defense · Android",
      tagline: "The zombies are your neighbors.",
      description:
        "Lumi recognizes the faces in the horde. Abaddon’s curse has turned her neighbors into zombies, so this time you cure them instead of fighting them off. Pick three saints and find the best spots for them on a board of just sixteen squares.",
      imageAlt:
        "Two saints casting a spell on zombies at the edge of the village",
    },
    ja: {
      category: "タワーディフェンス · Android",
      tagline: "ゾンビの正体は、村のみんな？",
      description:
        "村に押し寄せるゾンビの中に、見覚えのある顔が。魔王アバドンの呪いにかかった村人たちです。倒すのではなく、浄化して救うタワーディフェンス。聖女3人を、たった16マスのどこに置く？",
      imageAlt: "村に迫るゾンビに浄化の魔法をかける2人の聖女",
    },
    "zh-TW": {
      category: "策略塔防 · Android",
      tagline: "變成殭屍的，竟然是熟悉的鄰居！",
      description:
        "湧向村子的殭屍裡，竟然有熟悉的面孔，原來是中了魔王詛咒的鄰居們！這次不是打倒他們，而是要淨化救回。三位聖女、十六個格子，你會怎麼安排站位？",
      imageAlt: "兩位聖女施展魔法，淨化逼近村莊的殭屍",
    },
    id: {
      category: "Strategi pertahanan · Android",
      tagline: "Para zombi itu ternyata tetanggamu!",
      description:
        "Lumi mengenali wajah-wajah di antara gerombolan zombi. Mereka tetangganya sendiri yang terkena kutukan Abaddon! Kali ini zombi harus disembuhkan, bukan dikalahkan. Di mana kamu akan menempatkan tiga santa di papan yang hanya punya 16 petak?",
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
        "보스까지 남은 갈림길은 여덟 번. 어느 게이트로 들어가느냐에 따라 부대 인원이 확 달라져요. 마지막 보스전에 몇 명이나 데려갈 수 있을까요?",
      imageAlt: "벚꽃길을 달리는 아카리와 대원들",
    },
    en: {
      category: "Runner shooter",
      tagline: "Add ten or double your squad?",
      description:
        "Eight gates stand between you and the boss, and every one you pick changes the size of your squad. How many runners can you bring to the final fight?",
      imageAlt: "Akari and her squad racing past cherry blossoms",
    },
    ja: {
      category: "ランシューティング",
      tagline: "10人増やす？ それとも2倍？",
      description:
        "ボスまでの分かれ道は全部で8か所。どのゲートを選ぶかで、部隊の人数がガラッと変わります。最後のボス戦に、何人連れていける？",
      imageAlt: "桜並木を駆けるアカリと仲間たち",
    },
    "zh-TW": {
      category: "跑酷射擊",
      tagline: "多 10 人，還是人數加倍？",
      description:
        "頭目前方共有八道閘門，每次選擇都會讓隊伍人數大不同。最後能帶多少人迎戰頭目？",
      imageAlt: "Akari 和隊員奔馳在櫻花大道上",
    },
    id: {
      category: "Game lari dan tembak",
      tagline: "Tambah 10 atau lipat dua?",
      description:
        "Ada delapan gerbang sebelum bertemu bos, dan setiap pilihan mengubah jumlah regumu. Berapa banyak anggota yang bisa kamu bawa ke pertarungan terakhir?",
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
  queen,
  girlsRush,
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
