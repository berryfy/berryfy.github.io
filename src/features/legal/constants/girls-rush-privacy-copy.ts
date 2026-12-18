import { localizedRoutes } from "@/constants/site";
import { privacyLinks } from "@/features/legal/constants/privacy-links";
import {
  girlsRushPrivacy,
  girlsRushPrivacyJa,
  girlsRushPrivacyKo,
} from "@/features/legal/constants/girls-rush-privacy";

export const girlsRushPrivacyLocalePaths =
  localizedRoutes.girlsRushPrivacy.paths;

export const girlsRushPrivacyLanguageAlternates = {
  ...girlsRushPrivacyLocalePaths,
  "x-default": girlsRushPrivacyLocalePaths.en,
} as const;

export const girlsRushPrivacyPolicies = {
  en: girlsRushPrivacy,
  ko: girlsRushPrivacyKo,
  ja: girlsRushPrivacyJa,
} as const;

export const girlsRushPrivacyCopy = {
  ko: {
    intro: "이 방침은 걸즈러시 게임과 게임 관련 이메일 문의에 적용됩니다.",
    summary: [
      "회원가입이나 로그인 없이 플레이합니다. 게임 진행과 설정은 기기에만 저장됩니다.",
      "게임 개선과 오류 대응을 위해 Google Firebase로 플레이 통계와 오류 위치 정보를 받습니다.",
      "배너·전면·선택형 보상 광고에 Google AdMob을 사용하며, 광고 개인정보 선택은 Google UMP로 관리합니다.",
      "Google Play에서 골드, 보석, 광고 제거를 구매할 수 있습니다.",
    ],
    purposes: [
      "전투, 리더 영입과 강화, 의상·배경, 출석·미션, 선택한 알림과 구매 보상 제공",
      "플레이 통계 분석을 통한 게임 밸런스와 기능 개선",
      "게임 오류 원인 파악과 안정성 확보",
      "광고 제공과 광고 보상 지급, 광고 성과 측정, 부정행위 방지",
      "이메일 문의 답변과 개인정보 관련 요청 처리",
    ],
    local:
      "스테이지 진행, 골드와 보석, 리더와 강화 상태, 의상과 배경, 출석·미션 기록, 언어·소리·진동 설정, 출석 알림 설정과 발송 기록은 기기에 저장합니다. 운영자 서버에 저장 파일을 올리지 않습니다.",
    localDeletion:
      "앱 데이터를 지우거나 앱을 삭제하면 진행 기록과 재화 잔액을 잃을 수 있습니다. 운영자는 기록을 복구할 수 없습니다.",
    data: [
      {
        category: "플레이 통계 (Firebase Analytics)",
        data: "앱 인스턴스 ID, 스테이지와 리더 번호, 게이트 선택과 부대 규모, 전투 시간·처치 수·보스 체력·결과, 강화·영입·의상·배경, 출석·미션·광고 보상, 상품 번호와 구매 요청·지급, 알림 설정·열기와 미션 창 표시, 저장 오류, 기기 모델과 OS·앱 버전, IP로 추정한 지역, 허용된 경우 광고 ID",
        purpose: "이용 현황과 게임 밸런스 분석, 게임 개선",
        retention:
          "Google Analytics 데이터 보존 설정에 따라 최대 14개월 보관 후 삭제",
      },
      {
        category: "오류 보고 (Firebase Crashlytics)",
        data: "오류 스택 추적, 저장 실패 여부, 최근 이벤트 이름, 스테이지·리더·게이트 번호, 기기 모델과 OS·앱 버전, 메모리와 저장 공간 상태, Crashlytics 설치 UUID",
        purpose: "오류 원인 파악과 수정",
        retention: "수집일로부터 90일 보관 후 삭제",
      },
      {
        category: "이메일 문의",
        data: "발신 이메일 주소, 문의 내용, 이용자가 보낸 첨부 자료",
        purpose: "문의 확인과 답변, 개인정보 관련 요청 처리",
        retention:
          "문의 처리 목적 달성 시까지. 법령상 보존 의무가 있는 경우 해당 법정 기간.",
      },
    ],
    permissions:
      "앱은 광고와 분석, 오류 보고에 인터넷 및 네트워크 상태 확인 권한을, 결제에 Google Play 결제 권한을 사용합니다. 광고 SDK는 Android 광고 ID 권한을 함께 선언합니다. 연락처, 위치, 카메라, 마이크, 사진 권한은 요청하지 않습니다.",
    thirdParty:
      "운영자는 보유한 개인정보를 판매하지 않으며, 이용자의 동의 없이 제3자에게 제공하지 않습니다. 다만 법령에 근거한 요청이 있는 경우 필요한 범위에서 제공할 수 있습니다. Google이 처리하는 정보는 아래 처리위탁 및 국외 이전 항목에서 안내합니다.",
    reminders:
      "출석 알림은 게임 설정에서 켜거나 끌 수 있습니다. Android 13 이상에서는 알림 권한을 요청합니다. 거부해도 게임을 이용할 수 있습니다. 기기가 직접 알림을 예약하며 재부팅 뒤 다시 예약합니다. 푸시 토큰을 사용하지 않습니다. 진동 설정에 따라 기기가 진동합니다.",
    purchases:
      "Google Play가 결제를 처리하며 게임은 카드 번호를 받지 않습니다. 구매를 확인하고 중복 지급을 막기 위해 구매 토큰의 해시값과 지급 기록을 기기에 저장합니다. 같은 Google Play 계정에서 광고 제거는 복원할 수 있지만 사용한 재화는 복원할 수 없습니다.",
    externalIntro:
      "앱은 아래 Google 서비스를 사용하며, 정보는 암호화된 네트워크 연결로 전송되어 미국 등 Google 서버가 있는 국가에서 처리될 수 있습니다. 개인정보 보호법 등 관계 법령에 따라 처리방침에 공개하는 방식으로 국외 이전을 안내합니다.",
    providerControl:
      "Google이 독립적으로 처리하는 정보에는 Google의 정책과 설정이 적용됩니다. 운영자는 Firebase 콘솔 등 직접 관리할 수 있는 범위에서 요청을 처리합니다.",
    services: [
      {
        provider: "Google LLC",
        service: "Firebase Analytics · Crashlytics",
        relationship: "처리위탁 (운영자를 대신한 처리)",
        transferBasis:
          "처리방침 공개를 통한 국외 처리위탁 고지. 연락처: Firebase 지원 페이지",
        data: "위 표의 플레이 통계와 오류 보고 항목",
        purpose: "플레이 통계 분석, 오류 보고",
        location: "미국 등 Google 데이터 센터 소재 국가",
        timingAndMethod:
          "게임 이용 중 또는 오류 발생 후 다음 실행 시, 암호화된 네트워크로 전송",
        retention: "플레이 통계 최대 14개월, 오류 보고 90일",
        refusalAndEffect:
          "앱 안에서 수집을 끄는 설정은 제공하지 않습니다. 원하지 않으면 게임 이용을 중단하거나 앱을 삭제할 수 있습니다.",
        policyUrl: privacyLinks.firebasePrivacy,
      },
      {
        provider: "Google LLC",
        service: "AdMob · User Messaging Platform",
        relationship: "광고 서비스 제공자의 독립 처리",
        transferBasis:
          "처리방침 공개를 통한 국외 이전 고지, 법령상 필요한 지역에서는 UMP를 통한 동의",
        data: "IP 주소(대략적 위치 포함), 광고 ID·앱 세트 ID, 광고 노출·클릭·시청 등 상호작용, 기기·성능·진단 정보",
        purpose:
          "광고 제공·측정, 보상 지급 확인, 부정행위 방지, 광고 개인정보 선택 관리",
        location: "미국 등 Google 데이터 센터 소재 국가",
        timingAndMethod:
          "광고 SDK 초기화, 개인정보 선택 확인, 광고 요청·노출 시 암호화된 네트워크로 전송",
        retention: "Google 정책에 따라 정보 종류와 목적별로 다름",
        refusalAndEffect:
          "보상형 광고는 선택 사항입니다. 필요한 지역에서는 Google UMP로 동의를 요청합니다. Android 설정에서 광고 ID를 재설정하거나 삭제할 수 있습니다. 맞춤 광고를 거부해도 일반 광고는 표시될 수 있습니다.",
        policyUrl: privacyLinks.googleMobileAdsData,
      },
    ],
    automatic:
      "앱 자체는 쿠키를 사용하지 않습니다. Firebase와 AdMob SDK는 게임 실행 중 위 정보를 자동으로 수집하며, 맞춤 광고는 광고 ID와 앱 이용 정보 등 행태정보를 활용할 수 있습니다. 광고 ID 삭제나 맞춤 광고 거부 후에도 광고 제공, 측정, 부정행위 방지에 필요한 정보는 처리될 수 있습니다. 법령상 별도 동의가 필요한 처리에는 해당 동의를 받습니다.",
    deletion:
      "기기에 저장된 기록은 이용자가 앱 또는 앱 데이터를 삭제해 직접 파기합니다. Firebase 정보는 위 보유기간이 지나면 자동으로 삭제됩니다. 문의 메일과 첨부 자료는 처리 목적을 달성하면 메일함에서 삭제하고, 법령상 보존해야 하는 자료는 접근을 제한해 법정 기간 동안 보관한 뒤 삭제합니다.",
    rights:
      "이용자와 법정대리인은 아래 이메일로 운영자가 보유한 개인정보의 열람, 정정, 삭제, 처리정지 또는 동의 철회를 요청할 수 있습니다. 운영자는 필요한 범위에서 본인 또는 대리 권한을 확인하며, 법령이 허용하는 범위에서 요청을 처리합니다. 본인 확인이 되지 않거나 다른 사람의 권리를 침해할 우려가 있는 경우 등 법령이 정한 사유가 있으면 요청을 제한하거나 거절할 수 있습니다. 운영자는 기기에만 저장된 기록이나 Firebase 정보로 이용자를 식별하지 않으므로, 이에 관한 요청에는 앱 데이터 삭제 방법을 안내할 수 있습니다.",
    security:
      "저장 파일은 오류 보고에 포함하지 않습니다. Firebase 콘솔과 문의 메일은 업무에 필요한 경우에만 접근하며 Google SDK가 전송하는 정보는 전송 중 암호화됩니다.",
    children:
      "이 게임은 아동을 대상으로 하지 않으며, 아동의 개인정보를 알면서 수집하지 않습니다. 아동의 정보가 운영자에게 전달된 사실을 알게 되면 지체 없이 삭제합니다.",
    changes:
      "처리 내용이 달라지면 이 페이지에 변경 내용과 적용일을 공개합니다. 별도 고지나 동의가 필요한 경우에는 관계 법령에 따릅니다.",
  },
  en: {
    intro:
      "This policy applies to the Girls Rush game and support emails about it.",
    summary: [
      "You can play without an account or sign-in. Game progress and settings are stored only on your device.",
      "We use Google Firebase to receive play statistics and error locations to improve the game and fix problems.",
      "We use Google AdMob for banner, interstitial and optional rewarded ads, and Google UMP to manage ad privacy choices.",
      "Google Play offers gold, gems and ad removal.",
    ],
    purposes: [
      "Provide battles, recruitment, upgrades, outfits, backgrounds, daily rewards, missions, optional reminders and purchased items",
      "Analyze play statistics to improve game balance and features",
      "Find the causes of errors and keep the game stable",
      "Deliver ads, grant ad rewards, measure ad performance and prevent fraud",
      "Answer support emails and handle privacy requests",
    ],
    local:
      "Your device stores stage progress, gold, gems, leaders, upgrades, outfits, backgrounds, daily and mission records, language, sound, vibration, and reminder preferences and delivery history. We do not upload save files to our own servers.",
    localDeletion:
      "Clearing app data or uninstalling can erase progress and currency balances. We cannot recover them.",
    data: [
      {
        category: "Play statistics (Firebase Analytics)",
        data: "App instance ID, stage and leader IDs, gate choices, squad size, battle duration, kills, boss health, results, upgrades, recruitment, outfits and backgrounds, daily, mission and ad rewards, product IDs and purchase requests and grants, reminder settings, opens and mission views, save errors, device model, OS and app versions, approximate region from IP and advertising ID where allowed",
        purpose: "Analyze usage and game balance and improve the game",
        retention:
          "Deleted after up to 14 months under the Google Analytics data retention setting",
      },
      {
        category: "Crash reports (Firebase Crashlytics)",
        data: "Stack traces, save failures, recent event names, stage, leader and gate IDs, device model, OS and app versions, memory and storage status and Crashlytics installation UUID",
        purpose: "Find and fix the causes of errors",
        retention: "Deleted 90 days after collection",
      },
      {
        category: "Email support",
        data: "Sender email address, inquiry contents, and attachments you send",
        purpose: "Review and answer inquiries and handle privacy requests",
        retention:
          "Until the inquiry has been handled, or for the statutory period if retention is required by law.",
      },
    ],
    permissions:
      "The app uses internet and network state permissions for ads, analytics and crash reports, and Google Play billing permission for purchases. The ad SDK also declares the Android advertising ID permission. The app does not request contacts, location, camera, microphone or photo access.",
    thirdParty:
      "We do not sell personal information we hold and do not disclose it to third parties without your consent, except to the extent necessary when required by law. Information processed by Google is described under processors and international transfers below.",
    reminders:
      "Turn daily reminders on or off in game settings. Android 13 and later ask for notification permission. You can play without it. Your device schedules reminders locally and reschedules them after a restart without a push token. Vibration follows your settings.",
    purchases:
      "Google Play processes payments. The game receives no card number. We store purchase token hashes and grant records on your device to verify purchases and prevent duplicate grants. You can restore ad removal with the same Google Play account. Spent currency cannot be restored.",
    externalIntro:
      "The app uses the Google services below. Information is sent over encrypted connections and may be processed in the United States and other countries where Google has servers. We disclose these international transfers in this policy as required by applicable law, including Korea’s Personal Information Protection Act.",
    providerControl:
      "Information Google processes independently is subject to Google’s policies and settings. We handle requests to the extent we can manage directly, such as in the Firebase console.",
    services: [
      {
        provider: "Google LLC",
        service: "Firebase Analytics · Crashlytics",
        relationship: "Processor acting on our behalf",
        transferBasis:
          "Disclosure of international processing in this policy. Contact: Firebase support page",
        data: "Play statistics and crash report items in the table above",
        purpose: "Play statistics analysis and crash reporting",
        location: "United States and other countries with Google data centers",
        timingAndMethod:
          "Sent over an encrypted network while you play, or at the next launch after an error",
        retention: "Play statistics up to 14 months, crash reports 90 days",
        refusalAndEffect:
          "The app has no setting to turn off collection. If you do not want it, you can stop playing or uninstall the app.",
        policyUrl: privacyLinks.firebasePrivacy,
      },
      {
        provider: "Google LLC",
        service: "AdMob · User Messaging Platform",
        relationship: "Independent processing by the ad service provider",
        transferBasis:
          "Disclosure of international transfers in this policy, and consent through UMP where required by law",
        data: "IP address (including approximate location), advertising ID and app set ID, ad interactions such as views, clicks and watches, and device, performance and diagnostic information",
        purpose:
          "Ad delivery and measurement, reward verification, fraud prevention, and ad privacy choice management",
        location: "United States and other countries with Google data centers",
        timingAndMethod:
          "Sent over an encrypted network when the ad SDK starts, when privacy choices are checked, and when ads are requested or shown",
        retention:
          "Varies by information type and purpose under Google’s policies",
        refusalAndEffect:
          "Rewarded ads are optional. Google UMP requests consent where required. You can reset or delete your advertising ID in Android settings. You may still see non-personalized ads.",
        policyUrl: privacyLinks.googleMobileAdsData,
      },
    ],
    automatic:
      "The app itself does not use cookies. The Firebase and AdMob SDKs automatically collect the information above while the game is running, and personalized ads may use activity data such as your advertising ID and app usage. Information needed to deliver and measure ads and prevent fraud may still be processed after you delete your advertising ID or opt out of personalized ads. We obtain separate consent where required by applicable law.",
    deletion:
      "You delete records stored on your device yourself by uninstalling the app or clearing its data. Firebase information is deleted automatically when the retention periods above end. We delete support emails and attachments from the mailbox once the inquiry has been handled, and keep records that must be retained by law with restricted access for the statutory period before deleting them.",
    rights:
      "You or your legal representative can use the email address below to request access to, correction or deletion of, or restriction of processing of personal information we hold, or to withdraw consent. We verify identity or authority as needed and handle requests as allowed by law. We may limit or refuse a request on grounds set by law, such as when identity cannot be verified or the request could infringe another person’s rights. Because we do not identify players from records stored only on their devices or from Firebase information, we may respond to such requests by explaining how to clear the app’s data.",
    security:
      "Crash reports exclude save files. We restrict access to the Firebase console and support inbox to those who need it. Google SDKs encrypt data in transit.",
    children:
      "This game is not directed at children, and we do not knowingly collect children’s personal information. If we learn that a child’s information has been sent to us, we delete it without delay.",
    changes:
      "If our data practices change, we publish the changes and the effective date here. We follow applicable law when separate notice or consent is required.",
  },
  ja: {
    intro:
      "本方針は、ガールズラッシュのゲームと、ゲームに関するメールでのお問い合わせに適用されます。",
    summary: [
      "アカウント登録やログインなしで遊べます。ゲームの進行と設定は端末にのみ保存されます。",
      "ゲームの改善と不具合対応のため、Google Firebaseでプレイ統計とエラーの発生箇所を受け取ります。",
      "バナー広告、インタースティシャル広告、任意のリワード広告にGoogle AdMobを使用し、広告のプライバシー設定はGoogle UMPで管理します。",
      "Google Playでゴールド、ジェム、広告削除を購入できます。",
    ],
    purposes: [
      "バトル、リーダーの加入と強化、衣装・背景、ログイン報酬、ミッション、任意の通知、購入商品の付与",
      "プレイ統計の分析によるゲームバランスと機能の改善",
      "エラーの原因把握と安定性の確保",
      "広告の配信と広告報酬の付与、広告効果の測定、不正防止",
      "メールでのお問い合わせへの回答と個人情報に関する請求への対応",
    ],
    local:
      "ステージの進行状況、ゴールドとジェム、リーダーと強化状況、衣装・背景、ログイン報酬とミッションの記録、言語・音声・振動の設定、通知の設定と送信履歴を端末に保存します。セーブファイルは運営者のサーバーに送信しません。",
    localDeletion:
      "アプリやアプリデータを削除すると進行状況やゲーム内通貨の残高が失われることがあります。運営者は復元できません。",
    data: [
      {
        category: "プレイ統計（Firebase Analytics）",
        data: "アプリインスタンスID、ステージとリーダーの番号、ゲートの選択、部隊人数、戦闘時間、撃破数、ボスの残り体力、勝敗、強化・加入・衣装・背景、ログイン・ミッション・広告報酬、商品番号と購入リクエスト・付与、通知設定・開封とミッション画面の表示、保存エラー、端末機種、OS・アプリのバージョン、IPから推定した地域、許可された場合の広告ID",
        purpose: "利用状況とゲームバランスの分析、ゲームの改善",
        retention:
          "Google Analyticsのデータ保持設定により、最長14か月保存した後に削除",
      },
      {
        category: "クラッシュレポート（Firebase Crashlytics）",
        data: "スタックトレース、保存失敗、直近のイベント名、ステージ・リーダー・ゲートの番号、端末機種、OS・アプリのバージョン、メモリ・ストレージの状態、CrashlyticsインストールUUID",
        purpose: "エラーの原因把握と修正",
        retention: "収集日から90日保存した後に削除",
      },
      {
        category: "メールでのお問い合わせ",
        data: "送信元メールアドレス、お問い合わせ内容、利用者が送信した添付資料",
        purpose: "お問い合わせの確認・回答および個人情報に関する請求への対応",
        retention: "対応目的の達成まで。法令で保存が必要な場合はその法定期間。",
      },
    ],
    permissions:
      "広告、分析、エラー報告にはインターネットとネットワーク状態の確認権限を、購入にはGoogle Playの課金権限を使用します。広告SDKはAndroidの広告IDの権限もあわせて宣言します。連絡先、位置情報、カメラ、マイク、写真へのアクセスは求めません。",
    thirdParty:
      "運営者は保有する個人情報を販売せず、利用者の同意なく第三者に提供しません。ただし、法令に基づく要請がある場合は必要な範囲で提供することがあります。Googleが取り扱う情報は、以下の委託と国外移転の項目で説明します。",
    reminders:
      "ログイン報酬の通知はゲーム設定で切り替えられます。Android 13以降は通知の許可を求めますが、拒否しても遊べます。端末内で通知を予約し、再起動後に再設定します。プッシュトークンは使いません。振動は設定に従います。",
    purchases:
      "決済はGoogle Playが行い、ゲームはカード番号を取得しません。購入確認と二重付与防止のため、購入トークンのハッシュ値と付与履歴を端末に保存します。同じGoogle Playアカウントで広告削除は復元できますが、使用済みの通貨は復元できません。",
    externalIntro:
      "アプリは以下のGoogleサービスを使用します。情報は暗号化された通信で送信され、米国などGoogleのサーバーがある国で処理される場合があります。韓国の個人情報保護法などの関係法令に従い、本方針で国外移転を公表しています。",
    providerControl:
      "Googleが独自に取り扱う情報には、Googleのポリシーと設定が適用されます。運営者はFirebaseコンソールなど、直接管理できる範囲で請求に対応します。",
    services: [
      {
        provider: "Google LLC",
        service: "Firebase Analytics · Crashlytics",
        relationship: "委託（運営者に代わる取り扱い）",
        transferBasis:
          "本方針での国外委託の公表。問い合わせ先：Firebaseサポートページ",
        data: "上記の表のプレイ統計とクラッシュレポートの項目",
        purpose: "プレイ統計の分析、クラッシュレポート",
        location: "米国など、Googleのデータセンターがある国",
        timingAndMethod:
          "プレイ中、またはエラー発生後の次回起動時に暗号化された通信で送信",
        retention: "プレイ統計は最長14か月、クラッシュレポートは90日",
        refusalAndEffect:
          "アプリ内に収集をオフにする設定はありません。望まない場合は、プレイを中止するかアプリを削除できます。",
        policyUrl: privacyLinks.firebasePrivacy,
      },
      {
        provider: "Google LLC",
        service: "AdMob · User Messaging Platform",
        relationship: "広告サービス提供者による独自の取り扱い",
        transferBasis:
          "本方針での国外移転の公表、法令で必要な地域ではUMPによる同意",
        data: "IPアドレス（おおよその位置を含む）、広告ID・アプリセットID、広告の表示・クリック・視聴などの操作、端末・パフォーマンス・診断情報",
        purpose:
          "広告の配信・測定、報酬付与の確認、不正防止、広告のプライバシー設定の管理",
        location: "米国など、Googleのデータセンターがある国",
        timingAndMethod:
          "広告SDKの初期化、プライバシー設定の確認、広告のリクエスト・表示時に暗号化された通信で送信",
        retention: "Googleのポリシーに基づき、情報の種類と目的により異なる",
        refusalAndEffect:
          "リワード広告の視聴は任意です。必要な地域ではGoogle UMPで同意を求めます。Android設定で広告IDをリセットまたは削除できます。拒否後もパーソナライズされていない広告が表示されることがあります。",
        policyUrl: privacyLinks.googleMobileAdsData,
      },
    ],
    automatic:
      "アプリ自体はCookieを使用しません。FirebaseとAdMobのSDKはゲームの実行中に上記の情報を自動で収集し、パーソナライズ広告には広告IDやアプリの利用状況などの行動データが使われる場合があります。広告IDを削除したり、パーソナライズ広告を無効にしたりした場合でも、広告の配信・測定や不正防止に必要な情報が処理されることがあります。法令で個別の同意が必要な場合は、その同意を取得します。",
    deletion:
      "端末に保存した記録は、利用者がアプリを削除するかアプリのデータを消去して削除します。Firebaseの情報は上記の保存期間が過ぎると自動で削除されます。お問い合わせのメールと添付資料は対応が終わり次第メールボックスから削除し、法令で保存が必要な資料はアクセスを制限して法定期間保存した後に削除します。",
    rights:
      "利用者または法定代理人は、以下のメールアドレスから、運営者が保有する個人情報の開示、訂正、削除、処理の停止、同意の撤回を請求できます。必要に応じて本人確認または代理権の確認を行い、法令で認められる範囲で対応します。本人確認ができない場合や他人の権利を侵害するおそれがある場合など、法令で定める理由があるときは、請求を制限または拒否することがあります。運営者は端末にのみ保存された記録やFirebaseの情報で利用者を特定しないため、これらに関する請求にはアプリのデータの消去方法をご案内する場合があります。",
    security:
      "クラッシュレポートにセーブファイルは含めません。Firebaseコンソールと問い合わせメールへのアクセスは業務上必要な範囲に限り、Google SDKは通信を暗号化します。",
    children:
      "本ゲームは子どもを対象としておらず、子どもの個人情報を故意に収集しません。子どもの情報が運営者に送られたことを知った場合は、速やかに削除します。",
    changes:
      "個人情報の取り扱いを変更する場合は、変更内容と適用日を本ページで公表します。個別の通知や同意が必要な場合は、関係法令に従います。",
  },
} as const;

export const girlsRushPolicySections = {
  ko: {
    overview: "주요 개인정보 처리 사항",
    purpose: "개인정보의 처리 목적",
    local: "기기에만 저장하는 정보",
    data: "처리하는 개인정보 항목과 보유·이용 기간",
    permissions: "앱 권한",
    thirdParties: "개인정보의 제3자 제공에 관한 사항",
    transfer: "개인정보 처리위탁 및 국외 이전에 관한 사항",
    automatic: "자동 수집 및 광고 행태정보 처리와 거부 방법",
    deletion: "개인정보의 파기 절차 및 방법",
    rights: "정보주체와 법정대리인의 권리 및 행사 방법",
    security: "개인정보의 안전성 확보조치",
    children: "아동의 개인정보",
    contact: "개인정보 보호 및 열람청구 담당 창구",
    remedies: "정보주체의 권익침해에 대한 구제방법",
    changes: "개인정보 처리방침의 변경",
    googlePrivacy: "Google 개인정보처리방침",
    androidBackup: "Android 기기 백업 안내",
    complaint: "개인정보침해 신고센터(국번 없이 118)",
    dispute: "개인정보분쟁조정위원회",
  },
  en: {
    overview: "Privacy at a glance",
    purpose: "Purposes of processing",
    local: "Information stored only on your device",
    data: "Personal information processed and retention periods",
    permissions: "App permissions",
    thirdParties: "Disclosure of personal information to third parties",
    transfer: "Processors and international transfers",
    automatic:
      "Automatic collection, advertising activity data, and your choices",
    deletion: "Procedures and methods for deletion",
    rights: "Rights of individuals and legal representatives",
    security: "Safeguards for personal information",
    children: "Children’s privacy",
    contact: "Privacy and access request contact",
    remedies: "Remedies for privacy complaints",
    changes: "Changes to this privacy policy",
    googlePrivacy: "Google Privacy Policy",
    androidBackup: "Android device backup help",
    complaint:
      "Personal Information Infringement Report Center (118 in South Korea)",
    dispute: "Personal Information Dispute Mediation Committee",
  },
  ja: {
    overview: "個人情報の取り扱いの概要",
    purpose: "個人情報の利用目的",
    local: "端末にのみ保存する情報",
    data: "取り扱う個人情報の項目と保存期間",
    permissions: "アプリの権限",
    thirdParties: "個人情報の第三者提供",
    transfer: "個人情報の取り扱いの委託と国外移転",
    automatic: "自動収集、広告の行動データの取り扱いと拒否方法",
    deletion: "個人情報の削除手順と方法",
    rights: "本人および法定代理人の権利と行使方法",
    security: "個人情報の安全管理措置",
    children: "子どもの個人情報",
    contact: "個人情報保護・開示請求窓口",
    remedies: "個人情報に関する苦情と救済窓口",
    changes: "本方針の変更",
    googlePrivacy: "Google プライバシー ポリシー",
    androidBackup: "Android端末のバックアップについて",
    complaint: "個人情報侵害申告センター（韓国内から118）",
    dispute: "個人情報紛争調停委員会",
  },
} as const;
