import type { PublishedApp } from "@/types/app";

const fanTranslations = (name: string, artist: string) => ({
  "zh-TW": {
    name,
    category: "K-POP 追星",
    description: `看 ${artist} 的影片和照片，把最愛的片段收藏起來，隨時重溫。`,
  },
  id: {
    name,
    category: "Fandom K-pop",
    description: `Nikmati video dan foto ${artist}, lalu simpan momen favoritmu agar mudah ditemukan lagi.`,
  },
});

const googlePlayBaseUrl = "https://play.google.com/store/apps/details?id=";

export const berryfyGooglePlayUrl =
  "https://play.google.com/store/apps/developer?id=berryfy";

// Google Play에 공개된 berryfy 앱 목록. 홈·다른 앱 페이지가 함께 쓰는 단일 출처다.
export const publishedApps = [
  {
    packageName: "com.berryfy.ateez_stan",
    group: "fandom",
    iconPath: "/images/apps/atiny-stan.webp",
    storeUrl: `${googlePlayBaseUrl}com.berryfy.ateez_stan`,
    copy: {
      ...fanTranslations("ATINY Stan", "ATEEZ"),
      en: {
        name: "ATINY Stan",
        category: "K-POP fandom",
        description:
          "Enjoy ATEEZ videos and images and keep your favorite moments in one place.",
      },
      ko: {
        name: "ATINY Stan",
        category: "K-POP 팬덤",
        description:
          "ATEEZ 영상과 이미지를 감상하고 좋아하는 순간을 한곳에 모아보세요.",
      },
      ja: {
        name: "ATINY Stan",
        category: "K-POPファンダム",
        description:
          "ATEEZの動画や画像を楽しみ、お気に入りの瞬間をひとつにまとめられます。",
      },
    },
  },
  {
    packageName: "me.bluemib.qwer_hub",
    group: "fandom",
    iconPath: "/images/apps/bawige-stan.webp",
    storeUrl: `${googlePlayBaseUrl}me.bluemib.qwer_hub`,
    copy: {
      ...fanTranslations("BAWIGE Stan", "QWER"),
      en: {
        name: "BAWIGE Stan",
        category: "K-POP fandom",
        description:
          "Enjoy QWER videos and images and keep your favorite moments in one place.",
      },
      ko: {
        name: "BAWIGE Stan",
        category: "K-POP 팬덤",
        description:
          "QWER 영상과 이미지를 감상하고 좋아하는 순간을 한곳에 모아보세요.",
      },
      ja: {
        name: "BAWIGE Stan",
        category: "K-POPファンダム",
        description:
          "QWERの動画や画像を楽しみ、お気に入りの瞬間をひとつにまとめられます。",
      },
    },
  },
  {
    packageName: "me.bluemiv.blackpink_stan",
    group: "fandom",
    iconPath: "/images/apps/blink-stan.webp",
    storeUrl: `${googlePlayBaseUrl}me.bluemiv.blackpink_stan`,
    copy: {
      ...fanTranslations("BLINK Stan", "BLACKPINK"),
      en: {
        name: "BLINK Stan",
        category: "K-POP fandom",
        description:
          "Enjoy BLACKPINK videos and images, then keep your favorites close at hand.",
      },
      ko: {
        name: "BLINK Stan",
        category: "K-POP 팬덤",
        description:
          "BLACKPINK 영상과 이미지를 감상하고 좋아하는 콘텐츠를 모아보세요.",
      },
      ja: {
        name: "BLINK Stan",
        category: "K-POPファンダム",
        description:
          "BLACKPINKの動画や画像を楽しみ、お気に入りのコンテンツをまとめられます。",
      },
    },
  },
  {
    packageName: "com.berryfy.seventeen_stan",
    group: "fandom",
    iconPath: "/images/apps/carat-stan.webp",
    storeUrl: `${googlePlayBaseUrl}com.berryfy.seventeen_stan`,
    copy: {
      ...fanTranslations("CARAT Stan", "SEVENTEEN"),
      en: {
        name: "CARAT Stan",
        category: "K-POP fandom",
        description:
          "Enjoy SEVENTEEN videos and images and keep your favorite moments in one place.",
      },
      ko: {
        name: "CARAT Stan",
        category: "K-POP 팬덤",
        description:
          "SEVENTEEN 영상과 이미지를 감상하고 좋아하는 순간을 한곳에 모아보세요.",
      },
      ja: {
        name: "CARAT Stan",
        category: "K-POPファンダム",
        description:
          "SEVENTEENの動画や画像を楽しみ、お気に入りの瞬間をひとつにまとめられます。",
      },
    },
  },
  {
    packageName: "com.berryfy.enhypen_stan",
    group: "fandom",
    iconPath: "/images/apps/engene-stan.webp",
    storeUrl: `${googlePlayBaseUrl}com.berryfy.enhypen_stan`,
    copy: {
      ...fanTranslations("ENGENE Stan", "ENHYPEN"),
      en: {
        name: "ENGENE Stan",
        category: "K-POP fandom",
        description:
          "Enjoy ENHYPEN videos and images and keep your favorite moments in one place.",
      },
      ko: {
        name: "ENGENE Stan",
        category: "K-POP 팬덤",
        description:
          "ENHYPEN 영상과 이미지를 감상하고 좋아하는 순간을 한곳에 모아보세요.",
      },
      ja: {
        name: "ENGENE Stan",
        category: "K-POPファンダム",
        description:
          "ENHYPENの動画や画像を楽しみ、お気に入りの瞬間をひとつにまとめられます。",
      },
    },
  },
  {
    packageName: "me.bluemiv.katseye_stan",
    group: "fandom",
    iconPath: "/images/apps/eyecons-stan.webp",
    storeUrl: `${googlePlayBaseUrl}me.bluemiv.katseye_stan`,
    copy: {
      ...fanTranslations("EYECONS Stan", "KATSEYE"),
      en: {
        name: "EYECONS Stan",
        category: "K-POP fandom",
        description:
          "Discover KATSEYE videos and images and revisit your favorite moments anytime.",
      },
      ko: {
        name: "EYECONS Stan",
        category: "K-POP 팬덤",
        description:
          "KATSEYE 영상과 이미지를 둘러보고 좋아하는 순간을 간편하게 모아보세요.",
      },
      ja: {
        name: "EYECONS Stan",
        category: "K-POPファンダム",
        description:
          "KATSEYEの動画や画像を見つけ、お気に入りの瞬間をいつでも楽しめます。",
      },
    },
  },
  {
    packageName: "com.bluemiv.le_sserafim_stan",
    group: "fandom",
    iconPath: "/images/apps/fearnot-stan.webp",
    storeUrl: `${googlePlayBaseUrl}com.bluemiv.le_sserafim_stan`,
    copy: {
      ...fanTranslations("FEARNOT Stan", "LE SSERAFIM"),
      en: {
        name: "FEARNOT Stan",
        category: "K-POP fandom",
        description:
          "Enjoy LE SSERAFIM videos and images and keep your favorite moments in one place.",
      },
      ko: {
        name: "FEARNOT Stan",
        category: "K-POP 팬덤",
        description:
          "LE SSERAFIM 영상과 이미지를 감상하고 좋아하는 순간을 한곳에 모아보세요.",
      },
      ja: {
        name: "FEARNOT Stan",
        category: "K-POPファンダム",
        description:
          "LE SSERAFIMの動画や画像を楽しみ、お気に入りの瞬間をひとつにまとめられます。",
      },
    },
  },
  {
    packageName: "com.berryfy.illit_tube",
    group: "fandom",
    iconPath: "/images/apps/gllit-stan.webp",
    storeUrl: `${googlePlayBaseUrl}com.berryfy.illit_tube`,
    copy: {
      ...fanTranslations("GLLIT Stan", "ILLIT"),
      en: {
        name: "GLLIT Stan",
        category: "K-POP fandom",
        description:
          "Explore ILLIT videos and images and keep your favorite moments together.",
      },
      ko: {
        name: "GLLIT Stan",
        category: "K-POP 팬덤",
        description:
          "ILLIT 영상과 이미지를 둘러보고 좋아하는 순간을 한곳에 모아보세요.",
      },
      ja: {
        name: "GLLIT Stan",
        category: "K-POPファンダム",
        description:
          "ILLITの動画や画像を楽しみ、お気に入りの瞬間をひとつにまとめられます。",
      },
    },
  },
  {
    packageName: "com.berryfy.itzy_tube",
    group: "fandom",
    iconPath: "/images/apps/midzy-stan.webp",
    storeUrl: `${googlePlayBaseUrl}com.berryfy.itzy_tube`,
    copy: {
      ...fanTranslations("MIDZY Stan", "ITZY"),
      en: {
        name: "MIDZY Stan",
        category: "K-POP fandom",
        description:
          "Enjoy ITZY videos and images and keep your favorite moments in one place.",
      },
      ko: {
        name: "MIDZY Stan",
        category: "K-POP 팬덤",
        description:
          "ITZY 영상과 이미지를 감상하고 좋아하는 순간을 한곳에 모아보세요.",
      },
      ja: {
        name: "MIDZY Stan",
        category: "K-POPファンダム",
        description:
          "ITZYの動画や画像を楽しみ、お気に入りの瞬間をひとつにまとめられます。",
      },
    },
  },
  {
    packageName: "me.bluemiv.txt_stan",
    group: "fandom",
    iconPath: "/images/apps/moa-stan.webp",
    storeUrl: `${googlePlayBaseUrl}me.bluemiv.txt_stan`,
    copy: {
      ...fanTranslations("MOA Stan", "TXT"),
      en: {
        name: "MOA Stan",
        category: "K-POP fandom",
        description:
          "Enjoy TXT videos and images and keep your favorite moments in one place.",
      },
      ko: {
        name: "MOA Stan",
        category: "K-POP 팬덤",
        description:
          "TXT 영상과 이미지를 감상하고 좋아하는 순간을 한곳에 모아보세요.",
      },
      ja: {
        name: "MOA Stan",
        category: "K-POPファンダム",
        description:
          "TXTの動画や画像を楽しみ、お気に入りの瞬間をひとつにまとめられます。",
      },
    },
  },
  {
    packageName: "me.bluemiv.babymonster_stan",
    group: "fandom",
    iconPath: "/images/apps/monstiez-stan.webp",
    storeUrl: `${googlePlayBaseUrl}me.bluemiv.babymonster_stan`,
    copy: {
      ...fanTranslations("MONSTIEZ Stan", "BABYMONSTER"),
      en: {
        name: "MONSTIEZ Stan",
        category: "K-POP fandom",
        description:
          "Enjoy BABYMONSTER videos and images and keep your favorite moments in one place.",
      },
      ko: {
        name: "MONSTIEZ Stan",
        category: "K-POP 팬덤",
        description:
          "BABYMONSTER 영상과 이미지를 감상하고 좋아하는 순간을 한곳에 모아보세요.",
      },
      ja: {
        name: "MONSTIEZ Stan",
        category: "K-POPファンダム",
        description:
          "BABYMONSTERの動画や画像を楽しみ、お気に入りの瞬間をひとつにまとめられます。",
      },
    },
  },
  {
    packageName: "com.berryfy.aespa_stan",
    group: "fandom",
    iconPath: "/images/apps/my-stan.webp",
    storeUrl: `${googlePlayBaseUrl}com.berryfy.aespa_stan`,
    copy: {
      ...fanTranslations("MY Stan", "aespa"),
      en: {
        name: "MY Stan",
        category: "K-POP fandom",
        description:
          "Enjoy aespa videos and images and keep your favorite moments in one place.",
      },
      ko: {
        name: "MY Stan",
        category: "K-POP 팬덤",
        description:
          "aespa 영상과 이미지를 감상하고 좋아하는 순간을 한곳에 모아보세요.",
      },
      ja: {
        name: "MY Stan",
        category: "K-POPファンダム",
        description:
          "aespaの動画や画像を楽しみ、お気に入りの瞬間をひとつにまとめられます。",
      },
    },
  },
  {
    packageName: "com.berryfy.gidle_stan",
    group: "fandom",
    iconPath: "/images/apps/neverland-stan.webp",
    storeUrl: `${googlePlayBaseUrl}com.berryfy.gidle_stan`,
    copy: {
      ...fanTranslations("NEVERLAND Stan", "i-dle"),
      en: {
        name: "NEVERLAND Stan",
        category: "K-POP fandom",
        description:
          "Enjoy i-dle videos and images and keep your favorite moments in one place.",
      },
      ko: {
        name: "NEVERLAND Stan",
        category: "K-POP 팬덤",
        description:
          "i-dle 영상과 이미지를 감상하고 좋아하는 순간을 한곳에 모아보세요.",
      },
      ja: {
        name: "NEVERLAND Stan",
        category: "K-POPファンダム",
        description:
          "i-dleの動画や画像を楽しみ、お気に入りの瞬間をひとつにまとめられます。",
      },
    },
  },
  {
    packageName: "com.berryfy.nmixx_tube",
    group: "fandom",
    iconPath: "/images/apps/nswer-stan.webp",
    storeUrl: `${googlePlayBaseUrl}com.berryfy.nmixx_tube`,
    copy: {
      ...fanTranslations("NSWER Stan", "NMIXX"),
      en: {
        name: "NSWER Stan",
        category: "K-POP fandom",
        description:
          "Enjoy NMIXX videos and images and keep your favorite moments in one place.",
      },
      ko: {
        name: "NSWER Stan",
        category: "K-POP 팬덤",
        description:
          "NMIXX 영상과 이미지를 감상하고 좋아하는 순간을 한곳에 모아보세요.",
      },
      ja: {
        name: "NSWER Stan",
        category: "K-POPファンダム",
        description:
          "NMIXXの動画や画像を楽しみ、お気に入りの瞬間をひとつにまとめられます。",
      },
    },
  },
  {
    packageName: "com.bluemiv.flutter_twice_stan",
    group: "fandom",
    iconPath: "/images/apps/once-stan.webp",
    storeUrl: `${googlePlayBaseUrl}com.bluemiv.flutter_twice_stan`,
    copy: {
      ...fanTranslations("ONCE Stan", "TWICE"),
      en: {
        name: "ONCE Stan",
        category: "K-POP fandom",
        description:
          "Enjoy TWICE videos and images and keep your favorite moments in one place.",
      },
      ko: {
        name: "ONCE Stan",
        category: "K-POP 팬덤",
        description:
          "TWICE 영상과 이미지를 감상하고 좋아하는 순간을 한곳에 모아보세요.",
      },
      ja: {
        name: "ONCE Stan",
        category: "K-POPファンダム",
        description:
          "TWICEの動画や画像を楽しみ、お気に入りの瞬間をひとつにまとめられます。",
      },
    },
  },
  {
    packageName: "com.berryfy.artms_stan",
    group: "fandom",
    iconPath: "/images/apps/ourii-stan.webp",
    storeUrl: `${googlePlayBaseUrl}com.berryfy.artms_stan`,
    copy: {
      ...fanTranslations("OURII Stan", "ARTMS"),
      en: {
        name: "OURII Stan",
        category: "K-POP fandom",
        description:
          "Enjoy ARTMS videos and images and keep your favorite moments in one place.",
      },
      ko: {
        name: "OURII Stan",
        category: "K-POP 팬덤",
        description:
          "ARTMS 영상과 이미지를 감상하고 좋아하는 순간을 한곳에 모아보세요.",
      },
      ja: {
        name: "OURII Stan",
        category: "K-POPファンダム",
        description:
          "ARTMSの動画や画像を楽しみ、お気に入りの瞬間をひとつにまとめられます。",
      },
    },
  },
  {
    packageName: "com.berryfy.hearts2hearts_stan",
    group: "fandom",
    iconPath: "/images/apps/s2u-stan.webp",
    storeUrl: `${googlePlayBaseUrl}com.berryfy.hearts2hearts_stan`,
    copy: {
      ...fanTranslations("S2U Stan", "Hearts2Hearts"),
      en: {
        name: "S2U Stan",
        category: "K-POP fandom",
        description:
          "Enjoy Hearts2Hearts videos and images and keep your favorite moments in one place.",
      },
      ko: {
        name: "S2U Stan",
        category: "K-POP 팬덤",
        description:
          "Hearts2Hearts 영상과 이미지를 감상하고 좋아하는 순간을 한곳에 모아보세요.",
      },
      ja: {
        name: "S2U Stan",
        category: "K-POPファンダム",
        description:
          "Hearts2Heartsの動画や画像を楽しみ、お気に入りの瞬間をひとつにまとめられます。",
      },
    },
  },
  {
    packageName: "com.berryfy.stray_kids_stan",
    group: "fandom",
    iconPath: "/images/apps/stay-stan.webp",
    storeUrl: `${googlePlayBaseUrl}com.berryfy.stray_kids_stan`,
    copy: {
      ...fanTranslations("STAY Stan", "Stray Kids"),
      en: {
        name: "STAY Stan",
        category: "K-POP fandom",
        description:
          "Explore Stray Kids videos and images and save every favorite in one place.",
      },
      ko: {
        name: "STAY Stan",
        category: "K-POP 팬덤",
        description:
          "Stray Kids 영상과 이미지를 둘러보고 좋아하는 콘텐츠를 한곳에 모아보세요.",
      },
      ja: {
        name: "STAY Stan",
        category: "K-POPファンダム",
        description:
          "Stray Kidsの動画や画像を楽しみ、お気に入りをひとつにまとめられます。",
      },
    },
  },
  {
    packageName: "com.bluemiv.stayc_stan",
    group: "fandom",
    iconPath: "/images/apps/swith-stan.webp",
    storeUrl: `${googlePlayBaseUrl}com.bluemiv.stayc_stan`,
    copy: {
      ...fanTranslations("SWITH Stan", "STAYC"),
      en: {
        name: "SWITH Stan",
        category: "K-POP fandom",
        description:
          "Enjoy STAYC videos and images and keep your favorite moments in one place.",
      },
      ko: {
        name: "SWITH Stan",
        category: "K-POP 팬덤",
        description:
          "STAYC 영상과 이미지를 감상하고 좋아하는 순간을 한곳에 모아보세요.",
      },
      ja: {
        name: "SWITH Stan",
        category: "K-POPファンダム",
        description:
          "STAYCの動画や画像を楽しみ、お気に入りの瞬間をひとつにまとめられます。",
      },
    },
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
        description: "安排專注和休息時間，看看自己每天專心了多久。",
      },
      id: {
        name: "Pomodoro Flow",
        category: "Produktivitas",
        description:
          "Atur waktu fokus dan istirahat, lalu pantau perkembanganmu lewat statistik.",
      },
      en: {
        name: "Pomodoro Flow",
        category: "Productivity",
        description:
          "A minimal focus timer with flexible sessions and clear progress statistics.",
      },
      ko: {
        name: "Pomodoro Flow",
        category: "생산성",
        description:
          "집중 시간과 휴식을 설정하고 진행 기록을 확인하는 미니멀 타이머입니다.",
      },
      ja: {
        name: "Pomodoro Flow",
        category: "生産性",
        description:
          "集中時間と休憩を設定し、進捗を確認できるシンプルなタイマーです。",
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
          "Generate number sets, scan result QR codes, and explore draw statistics.",
      },
      ko: {
        name: "로또켓645",
        category: "로또 도구",
        description:
          "번호 조합 생성부터 QR 당첨 확인과 회차 통계까지 한곳에서 제공합니다.",
      },
      ja: {
        name: "Lottocat645",
        category: "ロト支援",
        description:
          "番号の生成、QRでの当選確認、抽選データの分析をまとめて提供します。",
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
          "ポーションの色をそろえて注文を完成。ルルのお店で常連さんとのおしゃべりも楽しめます。",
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
          "Samarkan wajah, pelat nomor, dan informasi pribadi dengan efek mosaik atau buram tanpa koneksi internet.",
      },
      en: {
        name: "Pixel Blur",
        category: "Photo editing",
        description:
          "Hide faces, plates, and private details with offline mosaic and blur tools.",
      },
      ko: {
        name: "Pixel Blur",
        category: "사진 편집",
        description:
          "얼굴과 번호판 등 민감한 부분을 모자이크와 블러로 기기에서 가립니다.",
      },
      ja: {
        name: "Pixel Blur",
        category: "写真編集",
        description:
          "顔やナンバープレートなどを、端末内でモザイクやぼかし加工できます。",
      },
    },
  },
  {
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
          "Complete offline anime jigsaws and collect every finished artwork.",
      },
      ko: {
        name: "MusePiece: Anime Jigsaw",
        category: "퍼즐",
        description:
          "오프라인 애니메이션 직소 퍼즐을 완성하고 작품을 갤러리에 모아보세요.",
      },
      ja: {
        name: "MusePiece: Anime Jigsaw",
        category: "パズル",
        description:
          "オフラインのアニメジグソーを完成させ、作品をギャラリーに集められます。",
      },
    },
  },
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
          "Buat karya seni piksel dengan alat gambar yang mudah dipakai, lapisan, dan palet warna buatanmu sendiri.",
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
] as const satisfies readonly PublishedApp[];
