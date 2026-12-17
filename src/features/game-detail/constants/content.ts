import type { FeaturedGame } from "@/constants/games";
import type { SiteLocale } from "@/types/site";
export const backLabels = {
  en: "All apps and games",
  ko: "앱과 게임 둘러보기",
  ja: "アプリとゲームを見る",
};
const gameDetailCopy = {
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
      "Lulu is an apprentice witch with a shop to run and plenty to learn. Help her fill potion orders, chat with customers and turn a little shop into a favorite local stop.",
    galleryTitle: "There’s more to the shop than potions.",
    features: [
      {
        title: "Sort potions, fill orders",
        description:
          "Pour potions between bottles and bring matching colors together. Sealed bottles, hidden colors and curses add a new twist as you meet new customers.",
        image: "puzzle",
        alt: "Potion-sorting puzzle gameplay",
      },
      {
        title: "Meet your regulars",
        description:
          "Get to know Sera, a knight with a weakness for cake; Koko, a traveling fox merchant; and Lilith, a demon who struggles with the simplest chores. Their stories unfold over 30 in-game days, with plenty of comments from Mochi the cat.",
        image: "story",
        alt: "Lulu talking with a customer",
      },
      {
        title: "Make the shop your own",
        description:
          "Improve your equipment and Lulu’s skills, collect potion recipes and outfits, and unlock illustrated memories to revisit in the album.",
        image: "workshop",
        alt: "Shop upgrades and progression",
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
    eyebrow: "작은 마녀의 포션 정렬 퍼즐",
    title: "루루의 포션 가게에 어서 오세요.",
    intro:
      "스승님 대신 가게를 맡게 된 견습 마녀 루루. 아직 서툴지만 고양이 모치가 있으니 든든해요. 포션을 만들고 손님들과 수다를 떨다 보면 어느새 하루가 지나가요.",
    galleryTitle: "오늘도 가게 문을 열어 볼까요?",
    features: [
      {
        title: "같은 색끼리 모으면 주문 완성",
        description:
          "포션을 다른 병에 옮겨 담아 같은 색으로 채워 주세요. 손님이 늘어나면 봉인된 병이나 색이 숨겨진 병도 등장해요. 어떤 병부터 비울지 생각하는 재미가 있죠.",
        image: "puzzle",
        alt: "포션의 색을 정렬하는 실제 퍼즐 화면",
      },
      {
        title: "다시 만나고 싶은 단골들",
        description:
          "케이크 앞에서 약해지는 기사 세라, 흥정에 능숙한 여우 상인 코코, 도시락 하나 만들기도 버거운 마족 릴리스. 게임 속 30일 동안 주문을 받고 이야기를 나누며 조금씩 친해져요.",
        image: "story",
        alt: "루루와 손님이 이야기를 나누는 실제 게임 화면",
      },
      {
        title: "내 손으로 키우는 가게",
        description:
          "주문으로 번 골드로 설비를 바꾸고 루루의 실력을 키워 주세요. 새 포션으로 도감을 채우고 의상도 모아 보세요. 손님과 친해지면 열리는 추억 그림은 앨범에 차곡차곡 쌓여요.",
        image: "workshop",
        alt: "가게 설비와 능력을 키우는 실제 공방 화면",
      },
    ],
    closing: "다음 손님이 기다리고 있어요.",
    closingText: "루루와 모치가 있는 작은 가게로 놀러 오세요.",
  },
  ja: {
    trailer: {
      title: "まずは動画で、お店の様子を。",
      playerTitle: "Lulu’s Potion Shop 紹介動画",
      watch: "YouTubeで見る",
    },
    download: "Google PlayでLulu’s Potion Shopを入手",
    eyebrow: "小さな魔女の色分けパズル",
    title: "ルルのポーション屋さんへようこそ。",
    intro:
      "師匠に代わってお店を任された見習い魔女のルル。まだ慣れないことばかりですが、猫のモチがそばで支えてくれます。ポーションを作って、お客さんとおしゃべりして。今日もお店の一日が始まります。",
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
        alt: "設備と能力を育てる工房画面",
      },
    ],
    closing: "次のお客さんが待っています。",
    closingText: "ルルとモチのいる、小さなお店に遊びに来ませんか。",
  },
} as const;

const queenCopy = {
  ko: {
    eyebrow: "펫과 함께하는 방치형 클리커",
    title: "우리 집에 마왕님이 이사 왔어요.",
    intro:
      "“오늘 회의는 소파에서 한다!” 세상을 정복하겠다던 마왕님은 벌써 우리 집이 편한가 봐요. 세계 정복은 잠깐 미뤄 두고, 꼬마 슬라임부터 키워 볼까요?",
    galleryTitle: "마왕님은 오늘 뭐 하세요?",
    features: [
      {
        image: "04",
        title: "마왕님을 톡 건드려 보세요",
        description:
          "장난을 치다가도 불쑥 손하트를 날려 줘요. 톡톡 두드려 피버 게이지를 채우면 한 번에 마력이 두 배씩 쌓여요.",
        alt: "마력을 모으는 동안 손하트를 보내는 딸기 파티시에 차림의 마왕님",
      },
      {
        image: "06",
        title: "슬라임도 어엿한 마왕군",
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
    closing: "마왕님과 함께할 준비 되셨나요?",
    closingText:
      "안드로이드에서 무료로 만나요. 게임에 광고가 나오며, 원하는 경우 아이템을 구매할 수 있어요.",
    wardrobe: "오늘은 뭘 입을까?",
    hint: "옷을 골라 보세요. 마왕님이 뭐라고 할까요?",
    tryOn: "의상 입혀 보기",
  },
  en: {
    eyebrow: "An idle clicker with a tiny army of pets",
    title: "The Demon Queen has moved in.",
    intro:
      "“Court’s on the couch today.” She came to conquer the world, but she’s already made herself at home. Her army? One little slime. That’s where you come in.",
    galleryTitle: "A day with the Demon Queen",
    features: [
      {
        image: "04",
        title: "Tap for a little magic",
        description:
          "Each tap gathers mana. The queen might tease you or send a heart your way. Fill the Fever gauge to earn twice as much mana per tap.",
        alt: "The queen in her pastry chef outfit making a heart as you collect mana",
      },
      {
        image: "06",
        title: "Even a slime can be a hero",
        description:
          "Your slime gets its first teammate when you beat the boss on stage 10. Recruit all 15 pets and let them finish the fight while you’re away.",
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
    galleryTitle: "魔王様の一日をのぞいてみよう。",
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
        title: "最初のごほうびはメイド服",
        description:
          "ステージ30をクリアすると、プリンカフェのメイド服が手に入るよ。衣装は40着、背景は20種類。月夜のバルコニーには何が似合うかな？",
        alt: "クローゼットで魔王様の衣装を選ぶ画面",
      },
    ],
    download: "Google Play でうちの魔王様をダウンロード",
    closing: "魔王様との暮らし、始めてみる？",
    closingText:
      "うちの魔王様はAndroidで基本プレイ無料。広告と任意のアプリ内購入があります。",
    wardrobe: "今日は何を着ようかな？",
    hint: "衣装を選ぶと、魔王様のひとことが変わるよ。",
    tryOn: "着せ替えてみる",
  },
} as const;
export const getGameCopy = (game: FeaturedGame, locale: SiteLocale) =>
  game.id === "my-demon-queen" ? queenCopy[locale] : gameDetailCopy[locale];
