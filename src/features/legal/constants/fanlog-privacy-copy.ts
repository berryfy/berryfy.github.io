import { localizedRoutes } from "@/constants/site";
import { fanlogPrivacy } from "@/features/legal/constants/fanlog-privacy";
import { privacyLinks } from "@/features/legal/constants/privacy-links";

export const fanlogPrivacyLocalePaths = localizedRoutes.fanlogPrivacy.paths;

export const fanlogPrivacyLanguageAlternates = {
  ...fanlogPrivacyLocalePaths,
  "x-default": fanlogPrivacyLocalePaths.en,
} as const;

export const fanlogPrivacyPolicies = {
  en: fanlogPrivacy,
  ko: fanlogPrivacy,
  ja: fanlogPrivacy,
} as const;

export const fanlogPrivacyCopy = {
  ko: {
    intro:
      "이 방침은 Fanlog 앱과 앱 관련 이메일 문의에 적용됩니다. 현재 Fanlog는 Android 버전으로 제공됩니다.",
    summary: [
      "회원가입이나 로그인 없이 사용합니다. 최애·이벤트·지출·사진·링크 기록은 기기에만 저장되며 운영자 서버로 전송되지 않습니다.",
      "앱 개선과 오류 대응을 위해 Google Firebase로 기록 내용이 없는 이용 통계와 오류 보고를 받습니다.",
      "화면 하단 배너 광고에 Google AdMob을 사용하며, 광고 개인정보 선택은 Google UMP로 관리합니다.",
    ],
    purposes: [
      "기록 내용을 기기에 저장하고 위젯·알림으로 보여 주는 앱 기능 제공",
      "화면·기능 이용 통계 분석을 통한 앱 개선",
      "앱 오류 원인 파악과 안정성 확보",
      "광고 제공과 광고 성과 측정",
      "이메일 문의 답변과 개인정보 관련 요청 처리",
    ],
    local:
      "이용자가 입력한 최애 정보(이름, 그룹, 컬러, 응원 시작일, 생일, 데뷔일), 이벤트, 지출 기록, 사진, 링크, 알림·화면 설정은 기기의 앱 저장 공간에만 보관합니다. 사진은 이용자가 카메라나 시스템 사진 선택 화면에서 직접 고른 것만 앱 저장 공간에 복사합니다. 앱은 이 기록을 운영자나 Firebase·AdMob에 보내지 않으며, 운영자는 이 기록을 열람하거나 복구할 수 없습니다.",
    localDeletion:
      "앱을 삭제하거나 Android 설정에서 앱 데이터를 삭제하면 기기에 저장된 기록이 지워집니다. 기기 변경이나 분실에 대비한 백업은 이용자가 켠 Android 백업 기능에 따르며, 이 백업은 이용자의 Google 계정에서 Google 정책에 따라 처리됩니다. 사진 내보내기 기능을 사용하면 이용자가 고른 위치에 사진이 저장됩니다.",
    userContent:
      "기록에는 이용자 본인 또는 응원하는 인물에 관한 정보가 들어갈 수 있습니다. 앱은 이 정보를 기기 밖으로 전송하지 않지만, 이용자는 필요 이상의 타인 정보나 민감한 정보를 입력하지 않아야 합니다.",
    data: [
      {
        category: "이용 통계 (Firebase Analytics)",
        data: "앱 인스턴스 ID, 화면 이동 기록, 기능 이용 이벤트(예: 기록 추가 시작·저장 여부. 기록 내용은 포함하지 않음), 기기 모델, OS·앱 버전, 언어, IP 주소로 추정한 국가·지역, 광고 ID(기기 설정에서 허용된 경우)",
        purpose: "이용 현황 분석과 앱 개선",
        retention:
          "Google Analytics 데이터 보존 설정에 따라 최대 14개월 보관 후 삭제",
      },
      {
        category: "오류 보고 (Firebase Crashlytics)",
        data: "오류 발생 시점의 스택 트레이스, 기기 모델, OS·앱 버전, 메모리·저장 공간 상태 등 기기 상태 정보, Crashlytics 설치 UUID",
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
      "앱은 연락처, 문자, 통화 기록, 위치 권한을 요청하지 않습니다. 주간 응원 일수 알림을 위해 알림 권한을, 기기 재시작 후 예약 알림을 유지하기 위해 부팅 완료 수신 권한을 사용합니다. 사진은 시스템 선택 화면을 거치므로 사진 전체에 대한 접근 권한을 요청하지 않습니다.",
    thirdParty:
      "운영자는 보유한 개인정보를 이용자의 동의 없이 제3자에게 제공하지 않습니다. 다만 법령에 근거한 요청이 있는 경우 필요한 범위에서 제공할 수 있습니다. Google이 처리하는 정보는 아래 처리위탁 및 국외 이전 항목에서 안내합니다.",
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
          "앱 안에서 수집을 끄는 설정은 제공하지 않습니다. 원하지 않으면 앱 이용을 중단하거나 앱을 삭제할 수 있으며, 앱 기록 기능에는 영향이 없습니다.",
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
    review:
      "일정 횟수 이상 기록을 저장하면 Google Play의 인앱 리뷰 창이 표시될 수 있습니다. 리뷰 작성과 계정 정보 처리는 Google Play가 담당하며, 운영자는 작성 여부나 계정 정보를 전달받지 않습니다.",
    automatic:
      "Firebase와 AdMob SDK는 앱 실행 중 위 정보를 자동으로 수집합니다. 맞춤 광고는 광고 ID와 앱 이용 정보 등 행태정보를 활용할 수 있습니다. 광고 ID 삭제나 맞춤 광고 거부 후에도 광고 제공, 측정, 부정행위 방지에 필요한 정보는 처리될 수 있습니다. 법령상 별도 동의가 필요한 처리에는 해당 동의를 받습니다.",
    deletion:
      "기기에 저장된 기록은 이용자가 앱 삭제나 앱 데이터 삭제로 직접 파기합니다. Firebase 정보는 위 보유기간이 지나면 자동으로 삭제됩니다. 문의 메일과 첨부 자료는 처리 목적을 달성하면 메일함에서 삭제하고, 법령상 보존해야 하는 자료는 접근을 제한해 법정 기간 동안 보관한 뒤 삭제합니다.",
    rights:
      "이용자와 법정대리인은 아래 이메일로 운영자가 보유한 개인정보의 열람, 정정, 삭제, 처리정지 또는 동의 철회를 요청할 수 있습니다. 운영자는 필요한 범위에서 본인 또는 대리 권한을 확인하며, 법령이 허용하는 범위에서 요청을 처리합니다. 본인 확인이 되지 않거나 다른 사람의 권리를 침해할 우려가 있는 경우 등 법령이 정한 사유가 있으면 요청을 제한하거나 거절할 수 있습니다. 운영자는 기기에만 저장된 기록이나 Firebase 정보로 이용자를 식별하지 않으므로, 이에 관한 요청에는 앱 데이터 삭제 방법을 안내할 수 있습니다.",
    security:
      "운영자는 기록 내용을 서버에 보관하지 않아 유출 범위를 최소화합니다. Firebase 콘솔과 문의 메일에는 업무에 필요한 범위에서만 접근하며, Google SDK의 데이터 전송에는 전송 구간 암호화가 적용됩니다. 기기 분실이나 기기 보안 설정으로 인한 기록 노출은 이용자의 기기 관리 범위에 속합니다.",
    children:
      "Fanlog는 만 13세 미만 아동을 대상으로 하지 않으며 아동의 개인정보를 알면서 수집하지 않습니다. 아동의 정보가 운영자에게 전달된 사실을 알게 되면 지체 없이 삭제합니다.",
    changes:
      "처리 내용이 달라지면 이 페이지에 변경 내용과 시행일을 공개합니다. 관계 법령상 별도 고지나 동의가 필요한 경우에는 그에 따릅니다.",
  },
  en: {
    intro:
      "This policy applies to the Fanlog app and support emails about it. Fanlog is currently available for Android.",
    summary: [
      "No account or sign-in is needed. Your favorites, events, spending, photos and links stay on your device and are never sent to our servers.",
      "We use Google Firebase to receive usage statistics and crash reports that do not include what you record.",
      "We use Google AdMob for banner ads, and Google UMP to manage ad privacy choices.",
    ],
    purposes: [
      "Provide app features that store your records on your device and show them in widgets and notifications",
      "Analyze screen and feature usage to improve the app",
      "Diagnose crashes and keep the app stable",
      "Deliver and measure ads",
      "Answer support emails and handle privacy requests",
    ],
    local:
      "The information you enter about your favorites (name, group, color, start date, birthday, debut date), events, spending records, photos, links, and notification and display settings is kept only in the app’s storage on your device. Photos are copied into the app’s storage only when you choose them with the camera or the system photo picker. The app does not send these records to us, Firebase or AdMob, and we cannot view or recover them.",
    localDeletion:
      "Uninstalling the app or clearing its data in Android Settings deletes the records on your device. Backups for switching or losing devices depend on the Android backup feature you turn on, and that backup is handled in your Google Account under Google’s policies. When you export a photo, it is saved to the location you choose.",
    userContent:
      "Your records may include information about you or the people you support. The app does not send it off your device, but please avoid entering more information about others, or more sensitive information, than you need.",
    data: [
      {
        category: "Usage statistics (Firebase Analytics)",
        data: "App instance ID, screen views, feature-use events (for example, whether you started or saved a record; never its contents), device model, OS and app version, language, country or region inferred from IP address, and advertising ID where allowed by your device settings",
        purpose: "Analyze usage and improve the app",
        retention:
          "Deleted after up to 14 months, according to the Google Analytics data retention setting",
      },
      {
        category: "Crash reports (Firebase Crashlytics)",
        data: "Stack trace at the time of the crash, device model, OS and app version, device state such as memory and storage, and Crashlytics installation UUID",
        purpose: "Find and fix the causes of crashes",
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
      "The app does not request access to contacts, messages, call logs or location. It uses the notification permission for weekly reminders and the boot-completed permission to keep scheduled reminders after a restart. Photos are chosen through the system picker, so the app does not request access to all your photos.",
    thirdParty:
      "We do not disclose personal information we hold to third parties without your consent, except to the extent necessary when required by law. Information processed by Google is described under processors and international transfers below.",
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
          "The app does not offer an in-app setting to turn off collection. If you do not want it, you can stop using or uninstall the app. This does not affect the app’s recording features.",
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
    review:
      "After you save a certain number of records, Google Play’s in-app review prompt may appear. Google Play handles the review and your account information; we do not receive whether you wrote a review or your account details.",
    automatic:
      "The Firebase and AdMob SDKs automatically collect the information above while the app runs. Personalized ads may use activity data such as your advertising ID and app usage. Information needed to deliver and measure ads and prevent fraud may still be processed after you delete your advertising ID or opt out of personalized ads. We obtain separate consent where required by applicable law.",
    deletion:
      "You delete records stored on your device by uninstalling the app or clearing its data. Firebase data is deleted automatically after the retention periods above. We delete support emails and attachments from the mailbox once they are no longer needed, and restrict access to records that must be kept by law until the statutory period ends.",
    rights:
      "You or your legal representative can use the email address below to request access to, correction or deletion of, or restriction of processing of your personal information held by us, or to withdraw consent. We verify identity or authority as needed and handle requests as allowed by law. We may limit or decline a request on grounds permitted by law, such as when identity cannot be verified or the request could infringe on others’ rights. Because we do not identify users from records stored only on devices or from Firebase data, we may respond to such requests by explaining how to clear the app’s data.",
    security:
      "We keep no record contents on servers, which limits the scope of any breach. Access to the Firebase console and support emails is limited to what is needed, and data sent by Google’s SDKs is encrypted in transit. Exposure of records through a lost device or device security settings is within the user’s control of their device.",
    children:
      "Fanlog is not directed at children under 13, and we do not knowingly collect personal information from children. If we learn that a child’s information has been sent to us, we delete it without delay.",
    changes:
      "If our data practices change, we publish the changes and the effective date on this page. We follow applicable law when separate notice or consent is required.",
  },
  ja: {
    intro:
      "本方針は、Fanlogアプリとアプリに関するメールでのお問い合わせに適用されます。Fanlogは現在Android版を提供しています。",
    summary: [
      "アカウント登録やログインなしで使えます。推し・イベント・支出・写真・リンクの記録は端末にのみ保存され、運営者のサーバーには送信されません。",
      "アプリの改善と不具合対応のため、Google Firebaseで記録内容を含まない利用統計とクラッシュレポートを受け取ります。",
      "画面下部のバナー広告にGoogle AdMobを、広告のプライバシー設定の管理にGoogle UMPを使用します。",
    ],
    purposes: [
      "記録を端末に保存し、ウィジェットや通知で表示するアプリ機能の提供",
      "画面・機能の利用統計の分析によるアプリの改善",
      "クラッシュの原因把握と安定性の確保",
      "広告の配信と効果測定",
      "メールでのお問い合わせへの回答と個人情報に関する請求への対応",
    ],
    local:
      "利用者が入力した推しの情報（名前、グループ、カラー、推し始めた日、誕生日、デビュー日）、イベント、支出の記録、写真、リンク、通知・表示の設定は、端末のアプリ用ストレージにのみ保存します。写真は、利用者がカメラまたはシステムの写真選択画面で選んだものだけをアプリ用ストレージにコピーします。アプリはこれらの記録を運営者、Firebase、AdMobに送信せず、運営者が閲覧・復元することはできません。",
    localDeletion:
      "アプリを削除するか、Androidの設定でアプリのデータを削除すると、端末に保存した記録は消去されます。機種変更や紛失に備えたバックアップは利用者が有効にしたAndroidのバックアップ機能によるもので、利用者のGoogleアカウントでGoogleのポリシーに従って取り扱われます。写真の書き出し機能を使うと、利用者が選んだ場所に写真が保存されます。",
    userContent:
      "記録には、利用者本人や応援している人物に関する情報が含まれる場合があります。アプリはこれらを端末の外に送信しませんが、必要以上の他人の情報や機微な情報は入力しないでください。",
    data: [
      {
        category: "利用統計（Firebase Analytics）",
        data: "アプリインスタンスID、画面の閲覧履歴、機能の利用イベント（例：記録の追加開始・保存の有無。記録の内容は含みません）、端末モデル、OS・アプリのバージョン、言語、IPアドレスから推定した国・地域、広告ID（端末の設定で許可されている場合）",
        purpose: "利用状況の分析とアプリの改善",
        retention: "Google Analyticsのデータ保持設定に従い、最長14か月で削除",
      },
      {
        category: "クラッシュレポート（Firebase Crashlytics）",
        data: "クラッシュ時のスタックトレース、端末モデル、OS・アプリのバージョン、メモリ・ストレージなどの端末の状態、CrashlyticsインストールUUID",
        purpose: "クラッシュの原因の特定と修正",
        retention: "収集から90日で削除",
      },
      {
        category: "メールでのお問い合わせ",
        data: "送信元メールアドレス、お問い合わせ内容、利用者が送信した添付資料",
        purpose: "お問い合わせの確認・回答および個人情報に関する請求への対応",
        retention: "対応目的の達成まで。法令で保存が必要な場合はその法定期間。",
      },
    ],
    permissions:
      "アプリは連絡先、SMS、通話履歴、位置情報へのアクセスを求めません。毎週のリマインダーのために通知の権限を、再起動後も予約した通知を維持するために起動完了の受信権限を使用します。写真はシステムの選択画面から選ぶため、すべての写真へのアクセス権限は求めません。",
    thirdParty:
      "運営者は、保有する個人情報を利用者の同意なく第三者に提供しません。ただし、法令に基づく場合は必要な範囲で提供することがあります。Googleが取り扱う情報は、以下の委託と国外移転の項目をご覧ください。",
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
          "アプリ内で収集を無効にする設定はありません。望まない場合はアプリの利用を中止するか削除できます。記録機能には影響しません。",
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
    review:
      "一定数の記録を保存すると、Google Playのアプリ内レビュー画面が表示される場合があります。レビューの投稿とアカウント情報の取り扱いはGoogle Playが行い、運営者は投稿の有無やアカウント情報を受け取りません。",
    automatic:
      "FirebaseとAdMobのSDKは、アプリの実行中に上記の情報を自動で収集します。パーソナライズ広告には、広告IDやアプリの利用情報などの行動データが使われる場合があります。広告IDを削除したり、パーソナライズ広告を無効にしたりした場合でも、広告の配信・測定や不正防止に必要な情報が処理されることがあります。法令で個別の同意が必要な場合は、その同意を取得します。",
    deletion:
      "端末に保存した記録は、利用者がアプリの削除またはアプリのデータ削除によって消去します。Firebaseの情報は上記の保存期間が過ぎると自動で削除されます。お問い合わせのメールと添付資料は対応に不要となった時点でメールボックスから削除し、法令で保存が必要な資料はアクセスを制限して法定期間保管した後に削除します。",
    rights:
      "利用者または法定代理人は、以下のメールアドレスから、運営者が保有する個人情報の開示、訂正、削除、処理の停止、同意の撤回を請求できます。必要に応じて本人確認または代理権の確認を行い、法令で認められる範囲で対応します。本人確認ができない場合や他人の権利を侵害するおそれがある場合など、法令で定める理由があるときは、請求を制限または拒否することがあります。運営者は端末にのみ保存された記録やFirebaseの情報から利用者を特定しないため、これらに関する請求にはアプリのデータ削除方法をご案内する場合があります。",
    security:
      "運営者は記録の内容をサーバーに保存しないため、漏えいの範囲を最小限に抑えています。Firebaseコンソールとお問い合わせメールへのアクセスは業務に必要な範囲に限り、GoogleのSDKによるデータ送信は通信経路で暗号化されます。端末の紛失や端末のセキュリティ設定による記録の露出は、利用者による端末管理の範囲に含まれます。",
    children:
      "Fanlogは13歳未満の子どもを対象としておらず、子どもの個人情報を故意に収集しません。子どもの情報が運営者に送られたことが判明した場合は、速やかに削除します。",
    changes:
      "個人情報の取り扱いを変更する場合は、変更内容と施行日を本ページで公表します。個別の通知や同意が法令で必要な場合は、それに従います。",
  },
} as const;

export const fanlogPolicySections = {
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
