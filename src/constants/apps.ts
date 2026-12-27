import type { PublishedApp } from "@/types/app";

const fanTranslations = (name: string, artist: string) => ({
  en: {
    name,
    category: "K-pop fandom",
    description: `Browse ${artist} photos and videos and save your favorites in one place.`,
  },
  ko: {
    name,
    category: "K-POP 팬덤",
    description: `${artist} 사진과 영상 중 다시 보고 싶은 것만 골라 모아 보세요.`,
  },
  ja: {
    name,
    category: "K-POP・推し活",
    description: `${artist}の写真や動画をお気に入りに登録して、いつでも見返せます。`,
  },
  "zh-TW": {
    name,
    category: "K-POP 追星",
    description: `收藏喜歡的 ${artist} 照片和影片，想看時隨時重溫。`,
  },
  id: {
    name,
    category: "Fandom K-pop",
    description: `Lihat foto dan video ${artist}, lalu simpan momen favoritmu.`,
  },
});

const googlePlayBaseUrl = "https://play.google.com/store/apps/details?id=";

export const berryfyGooglePlayUrl =
  "https://play.google.com/store/apps/developer?id=berryfy";

export const zombieApp = {
  packageName: "com.berryfy.zombiecare",
  group: "game",
  iconPath: "/images/apps/zombiecare.webp",
  storeUrl: `${googlePlayBaseUrl}com.berryfy.zombiecare`,
  copy: {
    en: {
      name: "Get Well Soon, Zombies!",
      category: "Tower defense",
      description:
        "Pick three saints and place them on a 4×4 board to cure the waves of zombies heading for your village.",
    },
    ko: {
      name: "좀비님 치료받으세요",
      category: "전략 디펜스",
      description:
        "성녀 세 명을 골라 4×4 전투판에 배치하고, 마을로 몰려오는 좀비를 정화하세요.",
    },
    ja: {
      name: "ゾンビさん、お大事に！",
      category: "戦略ディフェンス",
      description:
        "聖女3人でチームを組み、4×4マスの盤面に配置して、村に押し寄せるゾンビたちを浄化しよう！",
    },
    "zh-TW": {
      name: "Get Well Soon, Zombies!",
      category: "策略塔防",
      description:
        "選出三位聖女，在 4×4 的棋盤上安排站位，淨化一波波湧向村莊的殭屍。",
    },
    id: {
      name: "Get Well Soon, Zombies!",
      category: "Strategi pertahanan",
      description:
        "Pilih tiga santa dan atur posisi mereka di papan 4×4 untuk menyembuhkan zombi yang berdatangan ke desa.",
    },
  },
} as const satisfies PublishedApp;

export const vtuberApp = {
  packageName: "com.berryfy.vtuberidol",
  group: "game",
  iconPath: "/images/apps/vtuber-idol.webp",
  storeUrl: `${googlePlayBaseUrl}com.berryfy.vtuberidol`,
  copy: {
    ko: {
      name: "VTuber Idol: Idle Clicker",
      category: "버튜버 키우기",
      description:
        "루나에게 응원의 하트를 보내고 방송 수익으로 다락방을 꾸며 보세요.",
    },
    en: {
      name: "VTuber Idol: Idle Clicker",
      category: "Idle clicker",
      description:
        "Send hearts to cheer Luna on and use her streaming earnings to decorate the attic.",
    },
    ja: {
      name: "VTuber Idol: Idle Clicker",
      category: "VTuber育成ゲーム",
      description:
        "ハートを送ってルナを応援し、配信の収益で屋根裏部屋を飾ろう。",
    },
    "zh-TW": {
      name: "VTuber Idol: Idle Clicker",
      category: "VTuber 養成遊戲",
      description: "送出愛心為露娜加油，用直播收入布置小閣樓。",
    },
    id: {
      name: "VTuber Idol: Idle Clicker",
      category: "Simulasi VTuber",
      description:
        "Kirim hati untuk menyemangati Luna dan gunakan penghasilan dari siaran untuk menghias lotengnya.",
    },
  },
} as const;

export const rushApp = {
  packageName: "com.berryfy.girlsrush",
  group: "game",
  iconPath: "/images/apps/girls-rush.webp",
  storeUrl: `${googlePlayBaseUrl}com.berryfy.girlsrush`,
  copy: {
    ko: {
      name: "걸즈러시",
      category: "러닝 슈팅",
      description:
        "게이트를 골라 대원을 늘리고 몰려오는 적을 뚫고 보스에 도전하세요.",
    },
    en: {
      name: "Girls Rush",
      category: "Runner shooter",
      description:
        "Pick gates to grow your squad and shoot your way through waves of enemies to reach the boss.",
    },
    ja: {
      name: "ガールズラッシュ",
      category: "ランシューティング",
      description:
        "ゲートを選んで仲間を増やし、押し寄せる敵を撃ち抜いてボスに挑もう。",
    },
    "zh-TW": {
      name: "少女衝鋒",
      category: "跑酷射擊",
      description: "選擇閘門壯大隊伍，擊退一波波敵人，挑戰頭目。",
    },
    id: {
      name: "Girls Rush",
      category: "Game lari dan tembak",
      description:
        "Pilih gerbang untuk menambah anggota regu, tembak musuh yang berdatangan, lalu hadapi bos.",
    },
  },
} as const;

export const queenApp = {
  packageName: "com.berryfy.mydemonqueen",
  group: "game",
  iconPath: "/images/apps/my-demon-queen.webp",
  storeUrl: `${googlePlayBaseUrl}com.berryfy.mydemonqueen`,
  copy: {
    "zh-TW": {
      name: "我家的魔王大人－放置點擊養成",
      category: "放置點擊",
      description: "點擊魔王大人收集魔力，培育寵物軍團，和牠們一起打倒敵人。",
    },
    id: {
      name: "Ratu Iblisku - Idle Clicker",
      category: "Idle clicker",
      description:
        "Ketuk Ratu Iblis untuk mengumpulkan mana, latih pasukan peliharaanmu, lalu lawan musuh bersama mereka.",
    },
    en: {
      name: "My Demon Queen: Idle Clicker",
      category: "Idle clicker",
      description:
        "Tap the Demon Queen to gather mana, raise a team of pets and fight alongside them.",
    },
    ko: {
      name: "우리 집 마왕님 - 방치형 클리커",
      category: "방치형 클리커",
      description:
        "마왕님을 탭해 모은 마력으로 펫을 키우고 함께 적을 물리쳐요.",
    },
    ja: {
      name: "うちの魔王様 放置クリッカー",
      category: "放置クリッカー",
      description:
        "魔王様をタップして魔力を集め、育てたペットと一緒に敵を倒そう。",
    },
  },
} as const;

export const museApp = {
  packageName: "com.berryfy.musepiece",
  group: "game",
  iconPath: "/images/apps/musepiece.webp",
  storeUrl: `${googlePlayBaseUrl}com.berryfy.musepiece`,
  copy: {
    "zh-TW": {
      name: "MusePiece: Anime Jigsaw",
      category: "拼圖遊戲",
      description: "離線也能玩動漫拼圖，把拼好的作品一張張收進藝廊。",
    },
    id: {
      name: "MusePiece: Anime Jigsaw",
      category: "Teka-teki",
      description:
        "Susun puzzle gambar anime tanpa koneksi internet dan kumpulkan hasilnya di galeri.",
    },
    en: {
      name: "MusePiece: Anime Jigsaw",
      category: "Puzzle",
      description:
        "Solve anime jigsaw puzzles offline and keep the finished pictures in your gallery.",
    },
    ko: {
      name: "MusePiece 애니 직소 퍼즐",
      category: "퍼즐",
      description:
        "오프라인에서도 애니메이션풍 직소 퍼즐을 즐기고, 완성한 그림을 소장품에 모아 보세요.",
    },
    ja: {
      name: "MusePiece アニメジグソーパズル",
      category: "パズル",
      description:
        "オフラインで遊べるアニメのジグソーパズル。完成した絵をギャラリーに集めよう。",
    },
  },
} as const;
export const otterApp = {
  packageName: "com.berryfy.otterlogic",
  group: "game",
  iconPath: "/images/apps/otter-logic-pond.webp",
  storeUrl: `${googlePlayBaseUrl}com.berryfy.otterlogic`,
  copy: {
    en: {
      name: "Otter Logic",
      category: "Logic puzzle",
      description:
        "Find a lily pad for each otter in 100 logic puzzles you can play offline.",
    },
    ko: {
      name: "수달 자리 퍼즐",
      category: "논리 퍼즐",
      description:
        "돌에 적힌 숫자를 보고 수달이 앉을 연잎을 찾아보세요. 100개 스테이지를 오프라인에서도 즐길 수 있어요.",
    },
    ja: {
      name: "カワウソロジック",
      category: "ロジックパズル",
      description:
        "石に書かれた数字をヒントに、カワウソの居場所を見つけよう。オフラインで遊べる全100問のロジックパズル。",
    },
    "zh-TW": {
      name: "Otter Logic",
      category: "邏輯解謎",
      description:
        "看石頭上的數字，幫每隻小水獺找個位子。共 100 關，離線也能玩！",
    },
    id: {
      name: "Otter Logic",
      category: "Teka-teki logika",
      description:
        "Cari tempat duduk tiap berang-berang dengan mengikuti petunjuk angka pada batu. Mainkan 100 level tanpa internet.",
    },
  },
} as const satisfies PublishedApp;

// Google Play에 공개된 berryfy 앱 목록. 홈·다른 앱 페이지가 함께 쓰는 단일 출처다.
export const publishedApps = [
  {
    packageName: "com.berryfy.ateez_stan",
    group: "fandom",
    iconPath: "/images/apps/atiny-stan.webp",
    storeUrl: `${googlePlayBaseUrl}com.berryfy.ateez_stan`,
    copy: fanTranslations("ATINY Stan", "ATEEZ"),
  },
  {
    packageName: "me.bluemib.qwer_hub",
    group: "fandom",
    iconPath: "/images/apps/bawige-stan.webp",
    storeUrl: `${googlePlayBaseUrl}me.bluemib.qwer_hub`,
    copy: fanTranslations("BAWIGE Stan", "QWER"),
  },
  {
    packageName: "me.bluemiv.blackpink_stan",
    group: "fandom",
    iconPath: "/images/apps/blink-stan.webp",
    storeUrl: `${googlePlayBaseUrl}me.bluemiv.blackpink_stan`,
    copy: fanTranslations("BLINK Stan", "BLACKPINK"),
  },
  {
    packageName: "com.berryfy.seventeen_stan",
    group: "fandom",
    iconPath: "/images/apps/carat-stan.webp",
    storeUrl: `${googlePlayBaseUrl}com.berryfy.seventeen_stan`,
    copy: fanTranslations("CARAT Stan", "SEVENTEEN"),
  },
  {
    packageName: "com.berryfy.enhypen_stan",
    group: "fandom",
    iconPath: "/images/apps/engene-stan.webp",
    storeUrl: `${googlePlayBaseUrl}com.berryfy.enhypen_stan`,
    copy: fanTranslations("ENGENE Stan", "ENHYPEN"),
  },
  {
    packageName: "me.bluemiv.katseye_stan",
    group: "fandom",
    iconPath: "/images/apps/eyecons-stan.webp",
    storeUrl: `${googlePlayBaseUrl}me.bluemiv.katseye_stan`,
    copy: fanTranslations("EYECONS Stan", "KATSEYE"),
  },
  {
    packageName: "com.bluemiv.le_sserafim_stan",
    group: "fandom",
    iconPath: "/images/apps/fearnot-stan.webp",
    storeUrl: `${googlePlayBaseUrl}com.bluemiv.le_sserafim_stan`,
    copy: fanTranslations("FEARNOT Stan", "LE SSERAFIM"),
  },
  {
    packageName: "com.berryfy.illit_tube",
    group: "fandom",
    iconPath: "/images/apps/gllit-stan.webp",
    storeUrl: `${googlePlayBaseUrl}com.berryfy.illit_tube`,
    copy: fanTranslations("GLLIT Stan", "ILLIT"),
  },
  {
    packageName: "com.berryfy.itzy_tube",
    group: "fandom",
    iconPath: "/images/apps/midzy-stan.webp",
    storeUrl: `${googlePlayBaseUrl}com.berryfy.itzy_tube`,
    copy: fanTranslations("MIDZY Stan", "ITZY"),
  },
  {
    packageName: "me.bluemiv.txt_stan",
    group: "fandom",
    iconPath: "/images/apps/moa-stan.webp",
    storeUrl: `${googlePlayBaseUrl}me.bluemiv.txt_stan`,
    copy: fanTranslations("MOA Stan", "TXT"),
  },
  {
    packageName: "me.bluemiv.babymonster_stan",
    group: "fandom",
    iconPath: "/images/apps/monstiez-stan.webp",
    storeUrl: `${googlePlayBaseUrl}me.bluemiv.babymonster_stan`,
    copy: fanTranslations("MONSTIEZ Stan", "BABYMONSTER"),
  },
  {
    packageName: "com.berryfy.aespa_stan",
    group: "fandom",
    iconPath: "/images/apps/my-stan.webp",
    storeUrl: `${googlePlayBaseUrl}com.berryfy.aespa_stan`,
    copy: fanTranslations("MY Stan", "aespa"),
  },
  {
    packageName: "com.berryfy.gidle_stan",
    group: "fandom",
    iconPath: "/images/apps/neverland-stan.webp",
    storeUrl: `${googlePlayBaseUrl}com.berryfy.gidle_stan`,
    copy: fanTranslations("NEVERLAND Stan", "i-dle"),
  },
  {
    packageName: "com.berryfy.nmixx_tube",
    group: "fandom",
    iconPath: "/images/apps/nswer-stan.webp",
    storeUrl: `${googlePlayBaseUrl}com.berryfy.nmixx_tube`,
    copy: fanTranslations("NSWER Stan", "NMIXX"),
  },
  {
    packageName: "com.bluemiv.flutter_twice_stan",
    group: "fandom",
    iconPath: "/images/apps/once-stan.webp",
    storeUrl: `${googlePlayBaseUrl}com.bluemiv.flutter_twice_stan`,
    copy: fanTranslations("ONCE Stan", "TWICE"),
  },
  {
    packageName: "com.berryfy.artms_stan",
    group: "fandom",
    iconPath: "/images/apps/ourii-stan.webp",
    storeUrl: `${googlePlayBaseUrl}com.berryfy.artms_stan`,
    copy: fanTranslations("OURII Stan", "ARTMS"),
  },
  {
    packageName: "com.berryfy.hearts2hearts_stan",
    group: "fandom",
    iconPath: "/images/apps/s2u-stan.webp",
    storeUrl: `${googlePlayBaseUrl}com.berryfy.hearts2hearts_stan`,
    copy: fanTranslations("S2U Stan", "Hearts2Hearts"),
  },
  {
    packageName: "com.berryfy.stray_kids_stan",
    group: "fandom",
    iconPath: "/images/apps/stay-stan.webp",
    storeUrl: `${googlePlayBaseUrl}com.berryfy.stray_kids_stan`,
    copy: fanTranslations("STAY Stan", "Stray Kids"),
  },
  {
    packageName: "com.bluemiv.stayc_stan",
    group: "fandom",
    iconPath: "/images/apps/swith-stan.webp",
    storeUrl: `${googlePlayBaseUrl}com.bluemiv.stayc_stan`,
    copy: fanTranslations("SWITH Stan", "STAYC"),
  },
  {
    packageName: "com.berryfy.pomodoro_flow",
    group: "tool",
    iconPath: "/images/apps/pomodoro-flow.webp",
    storeUrl: `${googlePlayBaseUrl}com.berryfy.pomodoro_flow`,
    copy: {
      "zh-TW": {
        name: "Pomodoro Flow",
        category: "生產力",
        description: "設定專注和休息時間，查看每天累積的專注時數。",
      },
      id: {
        name: "Pomodoro Flow",
        category: "Produktivitas",
        description:
          "Atur durasi fokus dan istirahat, lalu lihat berapa lama kamu fokus setiap hari.",
      },
      en: {
        name: "Pomodoro Flow",
        category: "Productivity",
        description:
          "Set a timer for work and breaks, then see how much time you spent focusing.",
      },
      ko: {
        name: "Pomodoro Flow",
        category: "생산성",
        description:
          "집중할 시간과 쉴 시간을 정하고, 하루에 얼마나 집중했는지 확인해 보세요.",
      },
      ja: {
        name: "Pomodoro Flow",
        category: "生産性",
        description:
          "集中する時間と休憩時間を設定して、毎日の集中時間を振り返れます。",
      },
    },
  },
  {
    packageName: "com.berryfy.lottocat645",
    group: "tool",
    iconPath: "/images/apps/lottocat645.webp",
    storeUrl: `${googlePlayBaseUrl}com.berryfy.lottocat645`,
    copy: {
      "zh-TW": {
        name: "Lottocat645",
        category: "樂透工具",
        description: "產生樂透號碼、掃描 QR Code 對獎，還能查看歷期開獎統計。",
      },
      id: {
        name: "Lottocat645",
        category: "Alat bantu lotre",
        description:
          "Buat kombinasi angka, pindai kode QR untuk mengecek hasil, dan lihat statistik undian.",
      },
      en: {
        name: "Lottocat645",
        category: "Lottery utility",
        description:
          "Pick lottery numbers, scan your ticket’s QR code to check for a win, and review past draws.",
      },
      ko: {
        name: "로또켓645",
        category: "로또 도구",
        description:
          "로또 번호를 뽑고 QR 코드로 당첨 여부를 확인해 보세요. 회차별 통계도 볼 수 있어요.",
      },
      ja: {
        name: "Lottocat645",
        category: "ロト",
        description:
          "ロトの番号選びからQRコードでの当せん確認まで。過去の抽せん結果もチェックできます。",
      },
    },
  },
  {
    packageName: "com.berryfy.potion_sort_quest",
    group: "game",
    iconPath: "/images/apps/potion-sort-quest.webp",
    storeUrl: `${googlePlayBaseUrl}com.berryfy.potion_sort_quest`,
    copy: {
      "zh-TW": {
        name: "Lulu’s Potion Shop",
        category: "益智遊戲",
        description: "把藥水按顏色分好，完成訂單，和露露店裡的熟客聊聊天。",
      },
      id: {
        name: "Lulu’s Potion Shop",
        category: "Teka-teki",
        description:
          "Kelompokkan ramuan berdasarkan warna, penuhi pesanan, dan kenali pelanggan tetap di toko Lulu.",
      },
      en: {
        name: "Lulu’s Potion Shop",
        category: "Puzzle",
        description:
          "Sort colorful potions and get to know the regulars at Lulu’s little shop.",
      },
      ko: {
        name: "Lulu’s Potion Shop",
        category: "퍼즐",
        description:
          "포션의 색을 맞춰 주문을 완성하고, 루루의 가게를 찾는 단골들과 이야기를 나눠요.",
      },
      ja: {
        name: "Lulu’s Potion Shop",
        category: "パズル",
        description:
          "ポーションを色ごとに分けて、お客さんの注文に応えよう。ルルのお店で常連さんとのおしゃべりも楽しめます。",
      },
    },
  },
  {
    packageName: "com.berryfy.pixel_blur",
    group: "tool",
    iconPath: "/images/apps/pixel-blur.webp",
    storeUrl: `${googlePlayBaseUrl}com.berryfy.pixel_blur`,
    copy: {
      "zh-TW": {
        name: "Pixel Blur",
        category: "相片編輯",
        description:
          "用馬賽克或模糊效果遮住人臉、車牌和私人資訊，離線也能編輯。",
      },
      id: {
        name: "Pixel Blur",
        category: "Edit foto",
        description:
          "Samarkan wajah, pelat nomor, dan data pribadi dengan efek mosaik atau blur, bahkan saat offline.",
      },
      en: {
        name: "Pixel Blur",
        category: "Photo editing",
        description:
          "Blur or pixelate faces, license plates, and other personal details, even offline.",
      },
      ko: {
        name: "Pixel Blur",
        category: "사진 편집",
        description:
          "인터넷 연결 없이도 얼굴이나 차량 번호판을 모자이크로 가리거나 흐리게 처리할 수 있어요.",
      },
      ja: {
        name: "Pixel Blur",
        category: "写真編集",
        description:
          "オフラインでも、顔やナンバープレートにモザイクやぼかしをかけられます。",
      },
    },
  },
  museApp,
  queenApp,
  rushApp,
  vtuberApp,
  {
    packageName: "com.berryfy.easy_dots",
    group: "tool",
    iconPath: "/images/apps/easy-dots.webp",
    storeUrl: `${googlePlayBaseUrl}com.berryfy.easy_dots`,
    copy: {
      "zh-TW": {
        name: "Easy Dots",
        category: "藝術與設計",
        description: "用圖層、自訂色盤和簡單的繪圖工具，畫出自己的像素作品。",
      },
      id: {
        name: "Easy Dots",
        category: "Seni dan desain",
        description:
          "Gambar pixel art dengan fitur layer dan palet warna buatanmu sendiri.",
      },
      en: {
        name: "Easy Dots",
        category: "Art & design",
        description:
          "Create pixel art with intuitive drawing tools, layers, and custom palettes.",
      },
      ko: {
        name: "Easy Dots",
        category: "아트·디자인",
        description:
          "간편한 그리기 도구와 레이어, 팔레트로 픽셀 아트를 만들어보세요.",
      },
      ja: {
        name: "Easy Dots",
        category: "アート・デザイン",
        description:
          "使いやすい描画ツール、レイヤー、パレットでドット絵を作成できます。",
      },
    },
  },
  otterApp,
  zombieApp,
] as const satisfies readonly PublishedApp[];
