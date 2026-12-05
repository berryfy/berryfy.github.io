import { localizedRoutes } from "@/constants/site";
import {
  lottocatPrivacy,
  lottocatPrivacyEn,
} from "@/features/legal/constants/lottocat-privacy";
import { privacyLinks } from "@/features/legal/constants/privacy-links";

export const lottocatPrivacyLocalePaths = localizedRoutes.lottocatPrivacy.paths;

export const lottocatPrivacyLanguageAlternates = {
  ...lottocatPrivacyLocalePaths,
  "x-default": lottocatPrivacyLocalePaths.en,
} as const;

export const lottocatPrivacyPolicies = {
  en: lottocatPrivacyEn,
  ko: lottocatPrivacy,
  ja: lottocatPrivacyEn,
} as const;

export const lottocatPrivacyCopy = {
  ko: {
    intro:
      "이 방침은 로또켓645 앱과 앱 관련 이메일 문의에 적용됩니다. 로또켓645는 대한민국에서 Android 버전으로 제공됩니다.",
    summary: [
      "회원가입이나 로그인 없이 사용합니다. 번호, 메모, 구매 표시는 기기에만 저장되며 운영자 서버로 전송되지 않습니다.",
      "앱 개선과 오류 대응을 위해 Google Firebase로 번호·메모가 없는 이용 통계와 오류 보고를 받습니다.",
      "배너·전면·보상형 광고에 Google AdMob을 사용하며, 광고 개인정보 선택은 Google UMP로 관리합니다.",
      "새 당첨번호는 동행복권 공개 웹 주소에서 받아 오며, 이 요청에는 이용자 기록이 들어가지 않습니다.",
    ],
    purposes: [
      "당첨번호 조회, 번호 추천·보관·구매 표시, 구매 회차 당첨 판정, QR 당첨 확인, 통계 분석, 세금 계산, 로컬 알림 등 앱 기능 제공",
      "화면·기능 이용 통계 분석을 통한 앱 개선",
      "앱 오류 원인 파악과 안정성 확보",
      "광고 제공과 광고 성과 측정, 부정 클릭 방지",
      "이메일 문의 답변과 개인정보 관련 요청 처리",
    ],
    local:
      "추천받거나 직접 입력한 번호, 생성 방식과 시각, 저장 여부, 메모, 추천 회차와 구매 회차, 결과 확인 여부, QR로 확인한 복권의 회차와 번호, 번호 추천 조건, 화면·알림 설정, 내려받은 당첨번호는 기기의 앱 저장 공간에만 보관합니다. 앱은 이 기록을 운영자나 Firebase·AdMob에 보내지 않으며, 운영자는 이 기록을 열람하거나 복구할 수 없습니다.",
    localDeletion:
      "앱에서 번호를 삭제하거나 앱 또는 앱 데이터를 삭제하면 기기에 저장된 기록이 지워집니다. 기기 변경이나 분실에 대비한 백업은 이용자가 켠 Android 백업 기능에 따르며, 이 백업은 이용자의 Google 계정에서 Google 정책에 따라 처리됩니다.",
    legacy:
      "이전 버전에서 저장한 번호 기록과 화면 모드 설정은 업데이트 후 같은 기기 안에서 새 저장 공간으로 옮겨지며, 이 과정에서도 기기 밖으로 전송되지 않습니다.",
    data: [
      {
        category: "이용 통계 (Firebase Analytics)",
        data: "앱 인스턴스 ID, 화면 이동 기록, 기능 이용 이벤트(예: 번호 추천 방식과 게임 수, QR 확인 여부, 상세 분석 열람 여부. 번호·메모·회차는 포함하지 않음), 기기 모델, OS·앱 버전, 언어, IP 주소로 추정한 국가·지역, 광고 ID(기기 설정에서 허용된 경우)",
        purpose: "이용 현황 분석과 앱 개선",
        retention:
          "Google Analytics 데이터 보존 설정에 따라 최대 14개월 보관 후 삭제",
      },
      {
        category: "오류 보고 (Firebase Crashlytics)",
        data: "오류 종류와 발생 시점의 스택 트레이스(오류 메시지 본문은 보내지 않음), 기기 모델, OS·앱 버전, 메모리·저장 공간 상태 등 기기 상태 정보, Crashlytics 설치 UUID",
        purpose: "오류 원인 파악과 수정",
        retention: "수집일로부터 90일 보관 후 삭제",
      },
      {
        category: "당첨번호 갱신 요청",
        data: "요청한 회차 번호, 통신 과정에서 동행복권 서버에 전달되는 IP 주소 등 접속 정보",
        purpose: "새 회차 당첨번호 수신",
        retention: "운영자는 보관하지 않으며, 접속 정보는 동행복권 정책에 따름",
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
      "앱은 연락처, 문자, 통화 기록, 위치 권한을 요청하지 않습니다. 카메라 권한은 복권 용지의 QR 코드를 읽는 데만 쓰며 화면과 이미지는 저장·전송하지 않습니다. 저장된 QR 사진은 시스템 사진 선택 화면에서 이용자가 고른 사진만 기기 안에서 읽습니다. 알림 권한은 평일 번호 추천 알림과 토요일 결과 확인 알림에, 부팅 완료 수신 권한은 기기 재시작 후 예약 알림 유지에 씁니다. 카메라와 알림을 허용하지 않아도 다른 기능은 이용할 수 있습니다.",
    thirdParty:
      "운영자는 보유한 개인정보를 판매하지 않으며, 이용자의 동의 없이 제3자에게 제공하지 않습니다. 다만 법령에 근거한 요청이 있는 경우 필요한 범위에서 제공할 수 있습니다. Google이 처리하는 정보는 아래 처리위탁 및 국외 이전 항목에서 안내합니다.",
    sharing:
      "공유 기능을 직접 실행하면 앱 이름, 회차, 번호가 텍스트나 이미지로 만들어져 이용자가 고른 앱으로 전달됩니다. 메모, 구매 표시, 당첨 결과는 포함하지 않으며, 전달된 내용은 받는 앱과 상대방의 정책에 따라 처리됩니다.",
    qrPage:
      "QR 확인 시 동행복권 공식 페이지(HTTPS)만 앱 안에서 열고 다른 주소로의 이동은 차단합니다. 이 페이지에서 처리되는 정보와 쿠키에는 동행복권의 정책이 적용됩니다.",
    review:
      "번호를 저장한 뒤 Google Play의 인앱 평가 창이 표시될 수 있습니다. 평가 작성과 계정 정보 처리는 Google Play가 담당하며, 운영자는 작성 여부나 계정 정보를 전달받지 않습니다.",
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
        data: "위 표의 이용 통계와 오류 보고 항목",
        purpose: "이용 통계 분석, 오류 보고",
        location: "미국 등 Google 데이터 센터 소재 국가",
        timingAndMethod:
          "앱 이용 중 또는 오류 발생 후 다음 실행 시, 암호화된 네트워크로 전송",
        retention: "이용 통계 최대 14개월, 오류 보고 90일",
        refusalAndEffect:
          "앱 안에서 수집을 끄는 설정은 제공하지 않습니다. 원하지 않으면 앱 이용을 중단하거나 앱을 삭제할 수 있으며, 번호 추천·보관 기능에는 영향이 없습니다.",
        policyUrl: privacyLinks.firebasePrivacy,
      },
      {
        provider: "Google LLC",
        service: "AdMob · User Messaging Platform",
        relationship: "광고 서비스 제공자의 독립 처리",
        transferBasis:
          "처리방침 공개를 통한 국외 이전 고지, 법령상 필요한 지역에서는 UMP를 통한 동의",
        data: "IP 주소(대략적 위치 포함), 광고 ID·앱 세트 ID, 광고 노출·클릭 등 상호작용, 기기·성능·진단 정보",
        purpose: "광고 제공·측정, 부정행위 방지, 광고 개인정보 선택 관리",
        location: "미국 등 Google 데이터 센터 소재 국가",
        timingAndMethod:
          "광고 SDK 초기화, 개인정보 선택 확인, 광고 요청·노출 시 암호화된 네트워크로 전송",
        retention: "Google 정책에 따라 정보 종류와 목적별로 다름",
        refusalAndEffect:
          "광고 개인정보 옵션이 표시되는 지역에서는 설정의 ‘광고 개인정보 설정’에서 선택을 바꿀 수 있습니다. Android 설정에서 광고 ID를 재설정·삭제할 수 있습니다. 거부해도 비맞춤 광고가 표시될 수 있습니다.",
        policyUrl: privacyLinks.googleMobileAdsData,
      },
    ],
    automatic:
      "앱 자체는 쿠키를 사용하지 않습니다. Firebase와 AdMob SDK는 앱 실행 중 위 정보를 자동으로 수집하며, 맞춤 광고는 광고 ID와 앱 이용 정보 등 행태정보를 활용할 수 있습니다. 광고 ID 삭제나 맞춤 광고 거부 후에도 광고 제공, 측정, 부정행위 방지에 필요한 정보는 처리될 수 있습니다. 법령상 별도 동의가 필요한 처리에는 해당 동의를 받습니다.",
    deletion:
      "기기에 저장된 기록은 이용자가 앱에서 삭제하거나 앱 또는 앱 데이터를 삭제해 직접 파기합니다. Firebase 정보는 위 보유기간이 지나면 자동으로 삭제됩니다. 문의 메일과 첨부 자료는 처리 목적을 달성하면 메일함에서 삭제하고, 법령상 보존해야 하는 자료는 접근을 제한해 법정 기간 동안 보관한 뒤 삭제합니다.",
    rights:
      "이용자와 법정대리인은 아래 이메일로 운영자가 보유한 개인정보의 열람, 정정, 삭제, 처리정지 또는 동의 철회를 요청할 수 있습니다. 운영자는 필요한 범위에서 본인 또는 대리 권한을 확인하며, 법령이 허용하는 범위에서 요청을 처리합니다. 본인 확인이 되지 않거나 다른 사람의 권리를 침해할 우려가 있는 경우 등 법령이 정한 사유가 있으면 요청을 제한하거나 거절할 수 있습니다. 운영자는 기기에만 저장된 기록이나 Firebase 정보로 이용자를 식별하지 않으므로, 이에 관한 요청에는 앱 안의 삭제 기능이나 앱 데이터 삭제 방법을 안내할 수 있습니다.",
    security:
      "운영자는 번호와 메모 등 이용자 기록을 서버에 보관하지 않아 유출 범위를 최소화합니다. 오류 보고에는 오류 종류만 보내 기록 내용이 섞이지 않게 합니다. Firebase 콘솔과 문의 메일에는 업무에 필요한 범위에서만 접근하며, Google SDK의 데이터 전송에는 전송 구간 암호화가 적용됩니다. 기기 분실이나 기기 보안 설정으로 인한 기록 노출은 이용자의 기기 관리 범위에 속합니다.",
    children:
      "로또 복권은 만 19세 미만에게 판매할 수 없습니다. 로또켓645는 만 19세 미만을 대상으로 하지 않으며 아동의 개인정보를 알면서 수집하지 않습니다. 아동의 정보가 운영자에게 전달된 사실을 알게 되면 지체 없이 삭제합니다.",
    notice: [
      "로또켓645는 동행복권 및 관계사와 제휴·후원 관계가 없는 비공식 정보 제공 앱입니다.",
      "당첨번호는 동행복권이 공개한 자료를 바탕으로 하며, 공식 발표와 지연·오차가 있으면 동행복권의 공식 발표를 기준으로 합니다.",
      "앱의 당첨 판정과 세금 계산은 참고용입니다. 번호 추천과 통계는 당첨 가능성을 높이거나 보장하지 않으며, 구매는 이용자 본인의 판단과 책임입니다.",
    ],
    changes:
      "처리 내용이 달라지면 이 페이지에 변경 내용과 시행일을 공개합니다. 관계 법령상 별도 고지나 동의가 필요한 경우에는 그에 따릅니다. 이전 방침은 2025년 9월 9일부터 bluemiv.github.io에서 공개했으며, 이 방침으로 대체합니다.",
  },
  en: {
    intro:
      "This policy applies to the Lottocat645 app and support emails about it. Lottocat645 is available for Android in South Korea.",
    summary: [
      "No account or sign-in is needed. Your numbers, memos and purchase marks stay on your device and are never sent to our servers.",
      "We use Google Firebase to receive usage statistics and crash reports that do not include your numbers or memos.",
      "We use Google AdMob for banner, interstitial and rewarded ads, and Google UMP to manage ad privacy choices.",
      "New draw results are fetched from dhlottery’s public web address; these requests carry no user records.",
    ],
    purposes: [
      "Provide app features: draw results, number suggestions, keeping and marking purchased numbers, judging results for the purchase round, QR result checks, statistics, tax estimates and local reminders",
      "Analyze screen and feature usage to improve the app",
      "Diagnose crashes and keep the app stable",
      "Deliver and measure ads and prevent click fraud",
      "Answer support emails and handle privacy requests",
    ],
    local:
      "Numbers you get or enter, how and when they were made, saved status, memos, the round they were made for and the round you bought, whether you have seen results, the round and numbers of tickets checked by QR, suggestion settings, display and reminder settings, and downloaded draw results are kept only in the app’s storage on your device. The app does not send these records to us, Firebase or AdMob, and we cannot view or recover them.",
    localDeletion:
      "Deleting numbers in the app, uninstalling the app or clearing its data in Android Settings deletes the records on your device. Backups for switching or losing devices depend on the Android backup feature you turn on, and that backup is handled in your Google Account under Google’s policies.",
    legacy:
      "Number records and the display mode saved by earlier versions are moved to the new storage on the same device after the update, without leaving the device.",
    data: [
      {
        category: "Usage statistics (Firebase Analytics)",
        data: "App instance ID, screen views, feature-use events (for example, suggestion method and number of games, whether a QR check was opened or detailed analysis unlocked; never numbers, memos or rounds), device model, OS and app version, language, country or region inferred from IP address, and advertising ID where allowed by your device settings",
        purpose: "Analyze usage and improve the app",
        retention:
          "Deleted after up to 14 months, according to the Google Analytics data retention setting",
      },
      {
        category: "Crash reports (Firebase Crashlytics)",
        data: "Error type and stack trace at the time of the crash (error message text is not sent), device model, OS and app version, device state such as memory and storage, and Crashlytics installation UUID",
        purpose: "Find and fix the causes of crashes",
        retention: "Deleted 90 days after collection",
      },
      {
        category: "Draw result requests",
        data: "The round number requested, and connection data such as IP address that reaches dhlottery’s servers in transit",
        purpose: "Receive new draw results",
        retention:
          "Not kept by us; connection data is subject to dhlottery’s policies",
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
      "The app does not request access to contacts, messages, call logs or location. The camera is used only to read the QR code on a ticket; the preview and images are neither stored nor sent. Saved QR photos are read on the device only when you choose them in the system photo picker. The notification permission is used for weekday suggestion and Saturday result reminders, and the boot-completed permission keeps scheduled reminders after a restart. Other features work without camera or notification access.",
    thirdParty:
      "We do not sell personal information or disclose it to third parties without your consent, except to the extent necessary when required by law. Information processed by Google is described under processors and international transfers below.",
    sharing:
      "When you share, the app creates text or an image with the app name, round and numbers, and passes it to the app you pick. Memos, purchase marks and results are not included; the shared content is handled under the policies of the receiving app and recipient.",
    qrPage:
      "QR checks open only official dhlottery pages over HTTPS inside the app, and navigation to other addresses is blocked. Information and cookies on those pages are subject to dhlottery’s policies.",
    review:
      "After you save numbers, Google Play’s in-app review prompt may appear. Google Play handles the review and your account information; we do not receive whether you wrote a review or your account details.",
    externalIntro:
      "The app uses the Google services below. Information is sent over an encrypted connection and may be processed in the United States and other countries where Google has servers. We disclose these international transfers in this policy as required by applicable law, including South Korea’s Personal Information Protection Act.",
    providerControl:
      "Information that Google processes independently is subject to Google’s policies and settings. We handle requests within what we can manage directly, such as the Firebase console.",
    services: [
      {
        provider: "Google LLC",
        service: "Firebase Analytics · Crashlytics",
        relationship: "Processor acting on our behalf",
        transferBasis:
          "Disclosure of outsourced international processing in this policy. Contact: Firebase support page",
        data: "Usage statistics and crash report items listed above",
        purpose: "Usage analytics and crash reporting",
        location: "United States and other countries with Google data centers",
        timingAndMethod:
          "While you use the app, or on the next launch after a crash, over an encrypted connection",
        retention: "Usage statistics up to 14 months; crash reports 90 days",
        refusalAndEffect:
          "The app does not offer an in-app setting to turn off collection. If you do not want it, you can stop using or uninstall the app. This does not affect suggesting or keeping numbers.",
        policyUrl: privacyLinks.firebasePrivacy,
      },
      {
        provider: "Google LLC",
        service: "AdMob · User Messaging Platform",
        relationship: "Independent processing by the ad service provider",
        transferBasis:
          "Disclosure in this policy, and consent through UMP in regions where the law requires it",
        data: "IP address (including approximate location), advertising ID and app set ID, ad interactions such as impressions and clicks, and device, performance and diagnostic data",
        purpose:
          "Ad delivery and measurement, fraud prevention, and managing ad privacy choices",
        location: "United States and other countries with Google data centers",
        timingAndMethod:
          "During ad SDK initialization, privacy-choice checks, ad requests and impressions, over an encrypted connection",
        retention:
          "Varies by type of information and purpose, under Google’s policies",
        refusalAndEffect:
          "Where ad privacy options are shown, you can change your choices under “Ad privacy options” in Settings. You can reset or delete your advertising ID in Android Settings. Non-personalized ads may still be shown.",
        policyUrl: privacyLinks.googleMobileAdsData,
      },
    ],
    automatic:
      "The app itself does not use cookies. The Firebase and AdMob SDKs automatically collect the information above while the app runs, and personalized ads may use activity data such as your advertising ID and app usage. Information needed to deliver and measure ads and prevent fraud may still be processed after you delete your advertising ID or opt out of personalized ads. We obtain separate consent where required by applicable law.",
    deletion:
      "You delete records stored on your device by deleting them in the app, uninstalling the app or clearing its data. Firebase data is deleted automatically after the retention periods above. We delete support emails and attachments from the mailbox once they are no longer needed, and restrict access to records that must be kept by law until the statutory period ends.",
    rights:
      "You or your legal representative can use the email address below to request access to, correction or deletion of, or restriction of processing of your personal information held by us, or to withdraw consent. We verify identity or authority as needed and handle requests as allowed by law. We may limit or decline a request on grounds permitted by law, such as when identity cannot be verified or the request could infringe on others’ rights. Because we do not identify users from records stored only on devices or from Firebase data, we may respond to such requests by explaining how to delete records in the app or clear its data.",
    security:
      "We keep no user records such as numbers or memos on servers, which limits the scope of any breach. Crash reports carry only the error type so records do not leak into them. Access to the Firebase console and support emails is limited to what is needed, and data sent by Google’s SDKs is encrypted in transit. Exposure of records through a lost device or device security settings is within the user’s control of their device.",
    children:
      "Lotto tickets cannot be sold to people under 19 in South Korea. Lottocat645 is not directed at people under 19, and we do not knowingly collect personal information from children. If we learn that a child’s information has been sent to us, we delete it without delay.",
    notice: [
      "Lottocat645 is an unofficial information app with no affiliation with or sponsorship by dhlottery or its partners.",
      "Draw results are based on data published by dhlottery. If there is a delay or difference, dhlottery’s official announcement prevails.",
      "Result judgments and tax estimates in the app are for reference. Number suggestions and statistics do not raise or guarantee the chance of winning; buying tickets is your own decision and responsibility.",
    ],
    changes:
      "If our data practices change, we publish the changes and the effective date on this page. We follow applicable law when separate notice or consent is required. This policy replaces the earlier one published on bluemiv.github.io from September 9, 2025.",
  },
  ja: {
    intro:
      "本方針は、Lottocat645アプリとアプリに関するメールでのお問い合わせに適用されます。Lottocat645は韓国でAndroid版を提供しています。",
    summary: [
      "アカウント登録やログインなしで使えます。番号、メモ、購入の記録は端末にのみ保存され、運営者のサーバーには送信されません。",
      "アプリの改善と不具合対応のため、Google Firebaseで番号やメモを含まない利用統計とクラッシュレポートを受け取ります。",
      "バナー・インタースティシャル・リワード広告にGoogle AdMobを、広告のプライバシー設定の管理にGoogle UMPを使用します。",
      "新しい当選番号は東行宝くじ（dhlottery）の公開アドレスから取得し、このリクエストに利用者の記録は含まれません。",
    ],
    purposes: [
      "当選番号の確認、番号の提案・保存・購入記録、購入回の当選判定、QRでの当選確認、統計分析、税金計算、ローカル通知などのアプリ機能の提供",
      "画面・機能の利用統計の分析によるアプリの改善",
      "クラッシュの原因把握と安定性の確保",
      "広告の配信と効果測定、不正クリックの防止",
      "メールでのお問い合わせへの回答と個人情報に関する請求への対応",
    ],
    local:
      "提案を受けた番号や入力した番号、作成方法と日時、保存の有無、メモ、提案対象の回と購入した回、結果確認の有無、QRで確認した宝くじの回と番号、提案条件、表示・通知の設定、取得した当選番号は、端末のアプリ用ストレージにのみ保存します。アプリはこれらの記録を運営者、Firebase、AdMobに送信せず、運営者が閲覧・復元することはできません。",
    localDeletion:
      "アプリで番号を削除するか、アプリを削除するか、Androidの設定でアプリのデータを削除すると、端末に保存した記録は消去されます。機種変更や紛失に備えたバックアップは利用者が有効にしたAndroidのバックアップ機能によるもので、利用者のGoogleアカウントでGoogleのポリシーに従って取り扱われます。",
    legacy:
      "以前のバージョンで保存した番号の記録と表示モードの設定は、アップデート後に同じ端末内で新しい保存領域へ移され、端末の外には送信されません。",
    data: [
      {
        category: "利用統計（Firebase Analytics）",
        data: "アプリインスタンスID、画面の閲覧履歴、機能の利用イベント（例：提案方法とゲーム数、QR確認や詳細分析の利用の有無。番号・メモ・回は含みません）、端末モデル、OS・アプリのバージョン、言語、IPアドレスから推定した国・地域、広告ID（端末の設定で許可されている場合）",
        purpose: "利用状況の分析とアプリの改善",
        retention: "Google Analyticsのデータ保持設定に従い、最長14か月で削除",
      },
      {
        category: "クラッシュレポート（Firebase Crashlytics）",
        data: "エラーの種類とクラッシュ時のスタックトレース（エラーメッセージの本文は送信しません）、端末モデル、OS・アプリのバージョン、メモリ・ストレージなどの端末の状態、CrashlyticsインストールUUID",
        purpose: "クラッシュの原因の特定と修正",
        retention: "収集から90日で削除",
      },
      {
        category: "当選番号の取得リクエスト",
        data: "リクエストした回の番号、通信の過程でdhlotteryのサーバーに伝わるIPアドレスなどの接続情報",
        purpose: "新しい回の当選番号の取得",
        retention:
          "運営者は保存しません。接続情報はdhlotteryのポリシーに従います",
      },
      {
        category: "メールでのお問い合わせ",
        data: "送信元メールアドレス、お問い合わせ内容、利用者が送信した添付資料",
        purpose: "お問い合わせの確認・回答および個人情報に関する請求への対応",
        retention: "対応目的の達成まで。法令で保存が必要な場合はその法定期間。",
      },
    ],
    permissions:
      "アプリは連絡先、SMS、通話履歴、位置情報へのアクセスを求めません。カメラは宝くじのQRコードを読み取るためだけに使い、映像や画像は保存・送信しません。保存済みのQR写真は、システムの写真選択画面で利用者が選んだものだけを端末内で読み取ります。通知の権限は平日の番号提案と土曜日の結果確認のリマインダーに、起動完了の受信権限は再起動後も予約した通知を維持するために使います。カメラや通知を許可しなくても他の機能は使えます。",
    thirdParty:
      "運営者は、保有する個人情報を販売せず、利用者の同意なく第三者に提供しません。ただし、法令に基づく場合は必要な範囲で提供することがあります。Googleが取り扱う情報は、以下の委託と国外移転の項目をご覧ください。",
    sharing:
      "共有機能を利用者自身が実行すると、アプリ名、回、番号をテキストまたは画像にし、利用者が選んだアプリに渡します。メモ、購入記録、当選結果は含まず、共有した内容は受け取るアプリと相手のポリシーに従って取り扱われます。",
    qrPage:
      "QR確認では、dhlotteryの公式ページ（HTTPS）だけをアプリ内で開き、他のアドレスへの移動はブロックします。これらのページで扱われる情報とCookieには、dhlotteryのポリシーが適用されます。",
    review:
      "番号を保存した後、Google Playのアプリ内レビュー画面が表示される場合があります。レビューの投稿とアカウント情報の取り扱いはGoogle Playが行い、運営者は投稿の有無やアカウント情報を受け取りません。",
    externalIntro:
      "アプリは以下のGoogleのサービスを使用し、情報は暗号化された通信で送信され、米国などGoogleのサーバーがある国で処理される場合があります。韓国の個人情報保護法など関係法令に従い、本方針で国外移転について公表します。",
    providerControl:
      "Googleが独自に取り扱う情報には、Googleのポリシーと設定が適用されます。運営者は、Firebaseコンソールなど直接管理できる範囲で請求に対応します。",
    services: [
      {
        provider: "Google LLC",
        service: "Firebase Analytics · Crashlytics",
        relationship: "委託（運営者に代わって処理）",
        transferBasis:
          "本方針での国外委託の公表。連絡先：Firebaseサポートページ",
        data: "上の表の利用統計とクラッシュレポートの項目",
        purpose: "利用統計の分析、クラッシュレポート",
        location: "米国などGoogleのデータセンターがある国",
        timingAndMethod:
          "アプリの利用中、またはクラッシュ後の次回起動時に、暗号化された通信で送信",
        retention: "利用統計は最長14か月、クラッシュレポートは90日",
        refusalAndEffect:
          "アプリ内で収集を無効にする設定はありません。望まない場合はアプリの利用を中止するか削除できます。番号の提案・保存には影響しません。",
        policyUrl: privacyLinks.firebasePrivacy,
      },
      {
        provider: "Google LLC",
        service: "AdMob · User Messaging Platform",
        relationship: "広告サービス提供者による独自の取り扱い",
        transferBasis:
          "本方針での公表、および法令で必要な地域ではUMPによる同意",
        data: "IPアドレス（おおよその位置を含む）、広告ID・アプリセットID、広告の表示・クリックなどの操作、端末・パフォーマンス・診断情報",
        purpose: "広告の配信・測定、不正防止、広告のプライバシー設定の管理",
        location: "米国などGoogleのデータセンターがある国",
        timingAndMethod:
          "広告SDKの初期化、プライバシー設定の確認、広告のリクエスト・表示時に、暗号化された通信で送信",
        retention: "Googleのポリシーにより、情報の種類と目的ごとに異なる",
        refusalAndEffect:
          "広告のプライバシー設定が表示される地域では、設定の「広告のプライバシー設定」で選択を変更できます。Androidの設定で広告IDをリセット・削除できます。拒否してもパーソナライズされていない広告が表示される場合があります。",
        policyUrl: privacyLinks.googleMobileAdsData,
      },
    ],
    automatic:
      "アプリ自体はCookieを使用しません。FirebaseとAdMobのSDKは、アプリの実行中に上記の情報を自動で収集し、パーソナライズ広告には広告IDやアプリの利用情報などの行動データが使われる場合があります。広告IDを削除したり、パーソナライズ広告を無効にしたりした場合でも、広告の配信・測定や不正防止に必要な情報が処理されることがあります。法令で個別の同意が必要な場合は、その同意を取得します。",
    deletion:
      "端末に保存した記録は、利用者がアプリで削除するか、アプリまたはアプリのデータを削除することで消去します。Firebaseの情報は上記の保存期間が過ぎると自動で削除されます。お問い合わせのメールと添付資料は対応に不要となった時点でメールボックスから削除し、法令で保存が必要な資料はアクセスを制限して法定期間保管した後に削除します。",
    rights:
      "利用者または法定代理人は、以下のメールアドレスから、運営者が保有する個人情報の開示、訂正、削除、処理の停止、同意の撤回を請求できます。必要に応じて本人確認または代理権の確認を行い、法令で認められる範囲で対応します。本人確認ができない場合や他人の権利を侵害するおそれがある場合など、法令で定める理由があるときは、請求を制限または拒否することがあります。運営者は端末にのみ保存された記録やFirebaseの情報から利用者を特定しないため、これらに関する請求にはアプリ内の削除機能やアプリのデータ削除方法をご案内する場合があります。",
    security:
      "運営者は番号やメモなどの記録をサーバーに保存しないため、漏えいの範囲を最小限に抑えています。クラッシュレポートにはエラーの種類だけを送り、記録の内容が混ざらないようにしています。Firebaseコンソールとお問い合わせメールへのアクセスは業務に必要な範囲に限り、GoogleのSDKによるデータ送信は通信経路で暗号化されます。端末の紛失や端末のセキュリティ設定による記録の露出は、利用者による端末管理の範囲に含まれます。",
    children:
      "韓国では19歳未満の者にロトを販売できません。Lottocat645は19歳未満を対象としておらず、子どもの個人情報を故意に収集しません。子どもの情報が運営者に送られたことが判明した場合は、速やかに削除します。",
    notice: [
      "Lottocat645は、dhlotteryおよび関係会社と提携・後援関係のない非公式の情報提供アプリです。",
      "当選番号はdhlotteryが公開した資料に基づきます。遅延や相違がある場合は、dhlotteryの公式発表が優先されます。",
      "アプリの当選判定と税金計算は参考用です。番号の提案と統計は当選の可能性を高めたり保証したりするものではなく、購入は利用者ご自身の判断と責任で行ってください。",
    ],
    changes:
      "個人情報の取り扱いを変更する場合は、変更内容と施行日を本ページで公表します。個別の通知や同意が法令で必要な場合は、それに従います。本方針は、2025年9月9日からbluemiv.github.ioで公開していた以前の方針に代わるものです。",
  },
} as const;

export const lottocatPolicySections = {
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
    children: "아동·청소년의 개인정보",
    contact: "개인정보 보호 및 열람청구 담당 창구",
    remedies: "정보주체의 권익침해에 대한 구제방법",
    notice: "데이터 출처 및 고지",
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
    notice: "Data source and notices",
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
    notice: "データの出典と注意事項",
    changes: "本方針の変更",
    googlePrivacy: "Google プライバシー ポリシー",
    androidBackup: "Android端末のバックアップについて",
    complaint: "個人情報侵害申告センター（韓国内から118）",
    dispute: "個人情報紛争調停委員会",
  },
} as const;
