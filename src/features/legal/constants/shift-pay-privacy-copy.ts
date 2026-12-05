import { localizedRoutes } from "@/constants/site";
import { privacyLinks } from "@/features/legal/constants/privacy-links";
import { shiftPayPrivacy } from "@/features/legal/constants/shift-pay-privacy";

export const shiftPayPrivacyLocalePaths = localizedRoutes.shiftPayPrivacy.paths;

export const shiftPayPrivacyLanguageAlternates = {
  ...shiftPayPrivacyLocalePaths,
  "x-default": shiftPayPrivacyLocalePaths.en,
} as const;

export const shiftPayPrivacyPolicies = {
  en: shiftPayPrivacy,
  ko: shiftPayPrivacy,
  ja: shiftPayPrivacy,
} as const;

export const shiftPayPrivacyCopy = {
  ko: {
    intro:
      "이 방침은 Shift Pay 앱과 앱 관련 이메일 문의에 적용됩니다. 현재 Shift Pay는 Android 버전으로 제공됩니다.",
    summary: [
      "회원가입이나 로그인 없이 사용합니다. 근무 일정, 시급, 급여 계산 기록은 기기에만 저장되며 운영자 서버로 전송되지 않습니다.",
      "은행·급여 계좌나 근무처 시스템과 연동하지 않습니다. 급여 금액은 이용자가 입력한 값으로 기기에서 계산합니다.",
      "앱 개선과 오류 대응을 위해 Google Firebase로 근무·급여 내용이 없는 이용 통계와 오류 보고를 받습니다.",
      "급여 화면 하단 배너 광고에 Google AdMob을 사용하며, 광고 개인정보 선택은 Google UMP로 관리합니다.",
    ],
    purposes: [
      "근무 일정과 예상 급여를 기기에 저장하고 계산해 보여 주는 앱 기능 제공",
      "화면·기능 이용 통계 분석을 통한 앱 개선",
      "앱 오류 원인 파악과 안정성 확보",
      "광고 제공과 광고 성과 측정",
      "이메일 문의 답변과 개인정보 관련 요청 처리",
    ],
    local:
      "이용자가 입력한 근무처 이름, 근무 날짜와 출근·퇴근 시각(예정·실제), 무급 휴게시간, 시급과 시급 변경 이력, 통화, 추가 수당, 급여 기간·지급일 설정, 수입 목표, 화면·언어 설정은 기기의 앱 저장 공간에만 보관합니다. 앱은 이 기록을 운영자나 Firebase·AdMob에 보내지 않으며, 운영자는 이 기록을 열람하거나 복구할 수 없습니다.",
    localDeletion:
      "앱을 삭제하거나 Android 설정에서 앱 데이터를 삭제하면 기기에 저장된 기록이 지워집니다. 기기 변경이나 분실에 대비한 백업은 이용자가 켠 Android 백업 기능에 따르며, 이 백업은 이용자의 Google 계정에서 Google 정책에 따라 처리됩니다.",
    userContent:
      "근무처 이름 등 입력 항목에는 이용자 본인이나 다른 사람을 알아볼 수 있는 정보가 들어갈 수 있습니다. 앱은 이 정보를 기기 밖으로 전송하지 않지만, 이용자는 필요 이상의 타인 정보나 민감한 정보를 입력하지 않아야 합니다.",
    data: [
      {
        category: "이용 통계 (Firebase Analytics)",
        data: "앱 인스턴스 ID, 화면 이동 기록(오늘·근무표·급여 화면), 기능 이용 이벤트(예: 수입 목표 설정 여부. 금액·근무처·근무 시각은 포함하지 않음), 기기 모델, OS·앱 버전, 언어, IP 주소로 추정한 국가·지역, 광고 ID(기기 설정에서 허용된 경우)",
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
        category: "이메일 문의",
        data: "발신 이메일 주소, 문의 내용, 이용자가 보낸 첨부 자료",
        purpose: "문의 확인과 답변, 개인정보 관련 요청 처리",
        retention:
          "문의 처리 목적 달성 시까지. 법령상 보존 의무가 있는 경우 해당 법정 기간.",
      },
    ],
    permissions:
      "앱은 연락처, 문자, 통화 기록, 위치, 사진, 카메라, 알림 권한을 요청하지 않습니다. Firebase와 광고 통신을 위한 인터넷 권한과, 기기 설정에서 허용된 경우 광고 ID를 읽기 위한 광고 ID 권한만 사용합니다.",
    thirdParty:
      "운영자는 보유한 개인정보를 이용자의 동의 없이 제3자에게 제공하지 않습니다. 다만 법령에 근거한 요청이 있는 경우 필요한 범위에서 제공할 수 있습니다. Google이 처리하는 정보는 아래 처리위탁 및 국외 이전 항목에서 안내합니다.",
    sharing:
      "근무표 공유 기능을 쓰면 이용자가 고른 기간의 근무 날짜와, 선택한 경우 근무 시각이 텍스트로 만들어져 Android 공유 화면에서 이용자가 고른 앱으로 전달됩니다. 급여 금액은 포함하지 않습니다. 공유는 이용자가 직접 실행하며, 전달된 내용은 받는 앱과 상대방의 정책에 따라 처리되고 운영자에게는 전송되지 않습니다.",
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
          "앱 안에서 수집을 끄는 설정은 제공하지 않습니다. 원하지 않으면 앱 이용을 중단하거나 앱을 삭제할 수 있으며, 근무·급여 기록 기능에는 영향이 없습니다.",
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
          "법령상 동의가 필요한 지역에서는 Google UMP 동의 화면에서 선택할 수 있습니다. Android 설정에서 광고 ID를 재설정·삭제할 수 있습니다. 거부해도 비맞춤 광고가 표시될 수 있습니다.",
        policyUrl: privacyLinks.googleMobileAdsData,
      },
    ],
    automatic:
      "Firebase와 AdMob SDK는 앱 실행 중 위 정보를 자동으로 수집합니다. 맞춤 광고는 광고 ID와 앱 이용 정보 등 행태정보를 활용할 수 있습니다. 광고 ID 삭제나 맞춤 광고 거부 후에도 광고 제공, 측정, 부정행위 방지에 필요한 정보는 처리될 수 있습니다. 법령상 별도 동의가 필요한 처리에는 해당 동의를 받습니다.",
    deletion:
      "기기에 저장된 기록은 이용자가 앱 삭제나 앱 데이터 삭제로 직접 파기합니다. Firebase 정보는 위 보유기간이 지나면 자동으로 삭제됩니다. 문의 메일과 첨부 자료는 처리 목적을 달성하면 메일함에서 삭제하고, 법령상 보존해야 하는 자료는 접근을 제한해 법정 기간 동안 보관한 뒤 삭제합니다.",
    rights:
      "이용자와 법정대리인은 아래 이메일로 운영자가 보유한 개인정보의 열람, 정정, 삭제, 처리정지 또는 동의 철회를 요청할 수 있습니다. 운영자는 필요한 범위에서 본인 또는 대리 권한을 확인하며, 법령이 허용하는 범위에서 요청을 처리합니다. 본인 확인이 되지 않거나 다른 사람의 권리를 침해할 우려가 있는 경우 등 법령이 정한 사유가 있으면 요청을 제한하거나 거절할 수 있습니다. 운영자는 기기에만 저장된 기록이나 Firebase 정보로 이용자를 식별하지 않으므로, 이에 관한 요청에는 앱 데이터 삭제 방법을 안내할 수 있습니다.",
    security:
      "운영자는 근무·급여 기록을 서버에 보관하지 않아 유출 범위를 최소화합니다. Firebase 콘솔과 문의 메일에는 업무에 필요한 범위에서만 접근하며, Google SDK의 데이터 전송에는 전송 구간 암호화가 적용됩니다. 기기 분실이나 기기 보안 설정으로 인한 기록 노출은 이용자의 기기 관리 범위에 속합니다.",
    children:
      "Shift Pay는 만 13세 미만 아동을 대상으로 하지 않으며 아동의 개인정보를 알면서 수집하지 않습니다. 아동의 정보가 운영자에게 전달된 사실을 알게 되면 지체 없이 삭제합니다.",
    changes:
      "처리 내용이 달라지면 이 페이지에 변경 내용과 시행일을 공개합니다. 관계 법령상 별도 고지나 동의가 필요한 경우에는 그에 따릅니다.",
  },
  en: {
    intro:
      "This policy applies to the Shift Pay app and support emails about it. Shift Pay is currently available for Android.",
    summary: [
      "No account or sign-in is needed. Your shift schedule, hourly wages and pay calculations stay on your device and are never sent to our servers.",
      "The app does not connect to bank or payroll accounts or to your employer’s systems. Pay is calculated on your device from the values you enter.",
      "We use Google Firebase to receive usage statistics and crash reports that do not include your shifts or pay.",
      "We use Google AdMob for a banner ad at the bottom of the pay screen, and Google UMP to manage ad privacy choices.",
    ],
    purposes: [
      "Provide app features that store your shifts on your device and calculate and show estimated pay",
      "Analyze screen and feature usage to improve the app",
      "Diagnose crashes and keep the app stable",
      "Deliver and measure ads",
      "Answer support emails and handle privacy requests",
    ],
    local:
      "The workplace names, shift dates and start and end times (planned and actual), unpaid breaks, hourly wages and wage change history, currency, extra pay, pay period and payday settings, income goals, and display and language settings you enter are kept only in the app’s storage on your device. The app does not send these records to us, Firebase or AdMob, and we cannot view or recover them.",
    localDeletion:
      "Uninstalling the app or clearing its data in Android Settings deletes the records on your device. Backups for switching or losing devices depend on the Android backup feature you turn on, and that backup is handled in your Google Account under Google’s policies.",
    userContent:
      "Fields such as workplace names may contain information that identifies you or others. The app does not send it off your device, but please avoid entering more information about others, or more sensitive information, than you need.",
    data: [
      {
        category: "Usage statistics (Firebase Analytics)",
        data: "App instance ID, screen views (Today, Schedule and Pay screens), feature-use events (for example, whether you set an income goal; never amounts, workplaces or shift times), device model, OS and app version, language, country or region inferred from IP address, and advertising ID where allowed by your device settings",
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
        category: "Email support",
        data: "Sender email address, inquiry contents, and attachments you send",
        purpose: "Review and answer inquiries and handle privacy requests",
        retention:
          "Until the inquiry has been handled, or for the statutory period if retention is required by law.",
      },
    ],
    permissions:
      "The app does not request access to contacts, messages, call logs, location, photos, the camera or notifications. It uses only the internet permission for Firebase and ads, and the advertising ID permission to read your advertising ID where your device settings allow it.",
    thirdParty:
      "We do not disclose personal information we hold to third parties without your consent, except to the extent necessary when required by law. Information processed by Google is described under processors and international transfers below.",
    sharing:
      "When you share your schedule, the app creates text with the shift dates in the period you choose and, if you choose, shift times, and passes it to the app you pick in the Android share sheet. Pay amounts are not included. You start each share yourself; the shared text is handled under the policies of the receiving app and recipient, and is not sent to us.",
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
          "The app does not offer an in-app setting to turn off collection. If you do not want it, you can stop using or uninstall the app. This does not affect shift and pay records.",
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
          "In regions where the law requires consent, you can make your choices in the Google UMP consent form. You can reset or delete your advertising ID in Android Settings. Non-personalized ads may still be shown.",
        policyUrl: privacyLinks.googleMobileAdsData,
      },
    ],
    automatic:
      "The Firebase and AdMob SDKs automatically collect the information above while the app runs. Personalized ads may use activity data such as your advertising ID and app usage. Information needed to deliver and measure ads and prevent fraud may still be processed after you delete your advertising ID or opt out of personalized ads. We obtain separate consent where required by applicable law.",
    deletion:
      "You delete records stored on your device by uninstalling the app or clearing its data. Firebase data is deleted automatically after the retention periods above. We delete support emails and attachments from the mailbox once they are no longer needed, and restrict access to records that must be kept by law until the statutory period ends.",
    rights:
      "You or your legal representative can use the email address below to request access to, correction or deletion of, or restriction of processing of your personal information held by us, or to withdraw consent. We verify identity or authority as needed and handle requests as allowed by law. We may limit or decline a request on grounds permitted by law, such as when identity cannot be verified or the request could infringe on others’ rights. Because we do not identify users from records stored only on devices or from Firebase data, we may respond to such requests by explaining how to clear the app’s data.",
    security:
      "We keep no shift or pay records on servers, which limits the scope of any breach. Access to the Firebase console and support emails is limited to what is needed, and data sent by Google’s SDKs is encrypted in transit. Exposure of records through a lost device or device security settings is within the user’s control of their device.",
    children:
      "Shift Pay is not directed at children under 13, and we do not knowingly collect personal information from children. If we learn that a child’s information has been sent to us, we delete it without delay.",
    changes:
      "If our data practices change, we publish the changes and the effective date on this page. We follow applicable law when separate notice or consent is required.",
  },
  ja: {
    intro:
      "本方針は、Shift Payアプリとアプリに関するメールでのお問い合わせに適用されます。Shift Payは現在Android版を提供しています。",
    summary: [
      "アカウント登録やログインなしで使えます。シフト、時給、給料計算の記録は端末にのみ保存され、運営者のサーバーには送信されません。",
      "銀行・給与口座や勤務先のシステムとは連携しません。給料は利用者が入力した値をもとに端末内で計算します。",
      "アプリの改善と不具合対応のため、Google Firebaseでシフトや給料の内容を含まない利用統計とクラッシュレポートを受け取ります。",
      "給料画面下部のバナー広告にGoogle AdMobを、広告のプライバシー設定の管理にGoogle UMPを使用します。",
    ],
    purposes: [
      "シフトを端末に保存し、見込み給料を計算して表示するアプリ機能の提供",
      "画面・機能の利用統計の分析によるアプリの改善",
      "クラッシュの原因把握と安定性の確保",
      "広告の配信と効果測定",
      "メールでのお問い合わせへの回答と個人情報に関する請求への対応",
    ],
    local:
      "利用者が入力した勤務先名、勤務日と出勤・退勤時刻（予定・実績）、無給休憩、時給と時給変更の履歴、通貨、手当、給料の締め日・支給日の設定、収入目標、表示・言語の設定は、端末のアプリ用ストレージにのみ保存します。アプリはこれらの記録を運営者、Firebase、AdMobに送信せず、運営者が閲覧・復元することはできません。",
    localDeletion:
      "アプリを削除するか、Androidの設定でアプリのデータを削除すると、端末に保存した記録は消去されます。機種変更や紛失に備えたバックアップは利用者が有効にしたAndroidのバックアップ機能によるもので、利用者のGoogleアカウントでGoogleのポリシーに従って取り扱われます。",
    userContent:
      "勤務先名などの入力項目には、利用者本人や他人を識別できる情報が含まれる場合があります。アプリはこれらを端末の外に送信しませんが、必要以上の他人の情報や機微な情報は入力しないでください。",
    data: [
      {
        category: "利用統計（Firebase Analytics）",
        data: "アプリインスタンスID、画面の閲覧履歴（今日・シフト表・給料画面）、機能の利用イベント（例：収入目標の設定の有無。金額・勤務先・勤務時刻は含みません）、端末モデル、OS・アプリのバージョン、言語、IPアドレスから推定した国・地域、広告ID（端末の設定で許可されている場合）",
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
        category: "メールでのお問い合わせ",
        data: "送信元メールアドレス、お問い合わせ内容、利用者が送信した添付資料",
        purpose: "お問い合わせの確認・回答および個人情報に関する請求への対応",
        retention: "対応目的の達成まで。法令で保存が必要な場合はその法定期間。",
      },
    ],
    permissions:
      "アプリは連絡先、SMS、通話履歴、位置情報、写真、カメラ、通知へのアクセスを求めません。Firebaseと広告の通信のためのインターネットの権限と、端末の設定で許可されている場合に広告IDを読み取るための広告IDの権限のみを使用します。",
    thirdParty:
      "運営者は、保有する個人情報を利用者の同意なく第三者に提供しません。ただし、法令に基づく場合は必要な範囲で提供することがあります。Googleが取り扱う情報は、以下の委託と国外移転の項目をご覧ください。",
    sharing:
      "シフト表の共有機能を使うと、利用者が選んだ期間の勤務日と、選択した場合は勤務時刻をテキストにし、Androidの共有画面で利用者が選んだアプリに渡します。給料の金額は含みません。共有は利用者自身が行い、共有した内容は受け取るアプリと相手のポリシーに従って取り扱われ、運営者には送信されません。",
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
          "アプリ内で収集を無効にする設定はありません。望まない場合はアプリの利用を中止するか削除できます。シフトと給料の記録機能には影響しません。",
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
          "法令で同意が必要な地域では、Google UMPの同意画面で選択できます。Androidの設定で広告IDをリセット・削除できます。拒否してもパーソナライズされていない広告が表示される場合があります。",
        policyUrl: privacyLinks.googleMobileAdsData,
      },
    ],
    automatic:
      "FirebaseとAdMobのSDKは、アプリの実行中に上記の情報を自動で収集します。パーソナライズ広告には、広告IDやアプリの利用情報などの行動データが使われる場合があります。広告IDを削除したり、パーソナライズ広告を無効にしたりした場合でも、広告の配信・測定や不正防止に必要な情報が処理されることがあります。法令で個別の同意が必要な場合は、その同意を取得します。",
    deletion:
      "端末に保存した記録は、利用者がアプリの削除またはアプリのデータ削除によって消去します。Firebaseの情報は上記の保存期間が過ぎると自動で削除されます。お問い合わせのメールと添付資料は対応に不要となった時点でメールボックスから削除し、法令で保存が必要な資料はアクセスを制限して法定期間保管した後に削除します。",
    rights:
      "利用者または法定代理人は、以下のメールアドレスから、運営者が保有する個人情報の開示、訂正、削除、処理の停止、同意の撤回を請求できます。必要に応じて本人確認または代理権の確認を行い、法令で認められる範囲で対応します。本人確認ができない場合や他人の権利を侵害するおそれがある場合など、法令で定める理由があるときは、請求を制限または拒否することがあります。運営者は端末にのみ保存された記録やFirebaseの情報から利用者を特定しないため、これらに関する請求にはアプリのデータ削除方法をご案内する場合があります。",
    security:
      "運営者はシフトや給料の記録をサーバーに保存しないため、漏えいの範囲を最小限に抑えています。Firebaseコンソールとお問い合わせメールへのアクセスは業務に必要な範囲に限り、GoogleのSDKによるデータ送信は通信経路で暗号化されます。端末の紛失や端末のセキュリティ設定による記録の露出は、利用者による端末管理の範囲に含まれます。",
    children:
      "Shift Payは13歳未満の子どもを対象としておらず、子どもの個人情報を故意に収集しません。子どもの情報が運営者に送られたことが判明した場合は、速やかに削除します。",
    changes:
      "個人情報の取り扱いを変更する場合は、変更内容と施行日を本ページで公表します。個別の通知や同意が法令で必要な場合は、それに従います。",
  },
} as const;

export const shiftPayPolicySections = {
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
