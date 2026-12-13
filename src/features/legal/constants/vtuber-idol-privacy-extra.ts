import { privacyLinks } from "@/features/legal/constants/privacy-links";

// VTuber Idol은 게임이 지원하는 대만 번체와 인도네시아어 방침도 제공한다.
// 사이트 공통 언어(en·ko·ja)는 바꾸지 않고 이 방침에만 추가한다.
export const vtuberIdolExtraLocales = ["zh-TW", "id"] as const;
export type VtuberIdolExtraLocale = (typeof vtuberIdolExtraLocales)[number];

export const vtuberIdolExtraPaths = {
  "zh-TW": "/zh-tw/apps/vtuber-idol/privacy/",
  id: "/id/apps/vtuber-idol/privacy/",
} as const satisfies Record<VtuberIdolExtraLocale, string>;

export const vtuberIdolExtraPageCopy = {
  "zh-TW": {
    pageTitle: "隱私權政策",
    description:
      "說明 VTuber Idol: Idle Clicker 處理的個人資料、外部服務、保存期間與使用者權利。",
    openGraphLocale: "zh_TW",
    labels: {
      app: "應用程式",
      business: "營運者",
      effectiveDate: "生效日期",
      contents: "目錄",
      category: "類別",
      dataItem: "處理的資料",
      purpose: "目的",
      retention: "保存期間",
      providerPolicy: "提供者政策",
      relationship: "處理關係",
      transferBasis: "境外處理依據",
      location: "國家或地區",
      timingAndMethod: "時間與方式",
      refusalAndEffect: "拒絕方式與影響",
    },
    contactEmail: "電子郵件",
  },
  id: {
    pageTitle: "Kebijakan Privasi",
    description:
      "Menjelaskan data pribadi yang diproses VTuber Idol: Idle Clicker, layanan eksternal, masa penyimpanan, dan hak pengguna.",
    openGraphLocale: "id_ID",
    labels: {
      app: "Aplikasi",
      business: "Pengelola",
      effectiveDate: "Tanggal berlaku",
      contents: "Daftar isi",
      category: "Kategori",
      dataItem: "Data yang diproses",
      purpose: "Tujuan",
      retention: "Masa penyimpanan",
      providerPolicy: "Kebijakan penyedia",
      relationship: "Hubungan pemrosesan",
      transferBasis: "Dasar pemrosesan di luar negeri",
      location: "Negara atau wilayah",
      timingAndMethod: "Waktu dan cara",
      refusalAndEffect: "Cara menolak dan dampaknya",
    },
    contactEmail: "Email",
  },
} as const;

export const vtuberIdolExtraCopy = {
  "zh-TW": {
    intro:
      "本政策適用於 VTuber Idol: Idle Clicker 遊戲，以及與遊戲相關的電子郵件詢問。",
    summary: [
      "無需註冊或登入即可遊玩。遊戲進度與設定只儲存在您的裝置上。",
      "為改善遊戲與處理錯誤，我們透過 Google Firebase 接收遊玩統計與錯誤發生位置。",
      "橫幅廣告、插頁式廣告與自選獎勵廣告使用 Google AdMob，廣告隱私選擇由 Google UMP 管理。",
      "遊戲中的直播與聊天室是在裝置內產生的演出，不是真實直播，也不會與其他使用者連線。",
    ],
    purposes: [
      "提供直播、應援、房間佈置、服裝收集、任務、回歸獎勵等遊戲功能",
      "分析遊玩統計，改善遊戲平衡與功能",
      "找出錯誤原因並維持穩定性",
      "提供廣告與發放廣告獎勵、評估廣告成效、防止詐欺",
      "回覆電子郵件詢問並處理個人資料相關請求",
    ],
    local:
      "持有金幣、家具與技能等級、持有與穿著中的服裝、訂閱者與觀眾人數、斗內與禮物、任務進度、Fever・連擊・自動應援狀態、累計直播時間、回歸獎勵資訊，以及語言・震動・音量設定，只保存在裝置的應用程式儲存空間中。應用程式不會將這些紀錄傳送到營運者的伺服器，營運者也無法查看或復原這些紀錄。",
    localDeletion:
      "刪除應用程式或清除應用程式資料後，裝置上保存的進度將被刪除。為更換裝置所做的備份依您開啟的 Android 備份功能進行，並由您的 Google 帳戶依 Google 政策處理。",
    chat: "直播聊天室的暱稱與訊息是遊戲內建的文字，在裝置內產生。使用者不會輸入聊天內容，也沒有實際的直播傳送或與其他使用者的通訊。",
    data: [
      {
        category: "遊玩統計（Firebase Analytics）",
        data: "應用程式執行個體 ID、遊戲事件（首次應援、應援次數摘要、Fever 開始、達成訂閱者目標、以遊戲金幣購買的服裝・家具・技能編號與等級、廣告請求・完成・取消、自動應援開始、回歸獎勵加倍）、遊戲語言、累計遊玩時間、裝置型號、作業系統與應用程式版本、依 IP 位址推定的國家與地區、廣告 ID（在裝置設定中允許時）",
        purpose: "分析使用情況與遊戲平衡，改善遊戲",
        retention: "依 Google Analytics 資料保留設定，最長保存 14 個月後刪除",
      },
      {
        category: "當機報告（Firebase Crashlytics）",
        data: "應用程式異常結束與原生錯誤的堆疊追蹤、遊戲腳本錯誤發生的檔案與行數（不傳送錯誤訊息與遊戲內容）、裝置型號、作業系統與應用程式版本、記憶體與儲存空間狀態等裝置資訊、Crashlytics 安裝 UUID",
        purpose: "找出並修正錯誤原因",
        retention: "自收集日起保存 90 天後刪除",
      },
      {
        category: "電子郵件詢問",
        data: "寄件者電子郵件地址、詢問內容、使用者寄送的附件",
        purpose: "確認並回覆詢問，處理個人資料相關請求",
        retention: "至詢問處理完畢為止。法令要求保存時，依法定期間保存。",
      },
    ],
    permissions:
      "應用程式只使用網路與震動權限。網路用於廣告、統計與當機報告，震動用於應援、強化與 Fever 時的震動效果。震動可在遊戲設定中關閉。應用程式不會要求存取聯絡人、位置、相機、麥克風或相片。",
    thirdParty:
      "營運者不會出售所持有的個人資料，未經您同意也不會提供給第三方。但依法令要求時，可能在必要範圍內提供。Google 處理的資訊請見下方委託處理與境外傳輸項目。",
    review:
      "遊玩一段時間後，可能會顯示 Google Play 的應用程式內評價視窗。評價撰寫與帳戶資訊由 Google Play 處理，營運者不會收到您是否撰寫評價或您的帳戶資訊。",
    purchases:
      "目前版本沒有付費商品，遊戲內的購買全部使用遊戲金幣。日後新增付費商品時，將使用 Google Play 結帳，並先修訂本政策。",
    externalIntro:
      "應用程式使用下列 Google 服務。資訊透過加密連線傳送，並可能在美國等 Google 設有伺服器的國家處理。我們依韓國《個人資料保護法》等相關法令，在本政策中公開境外傳輸事項。",
    providerControl:
      "Google 獨立處理的資訊適用 Google 的政策與設定。營運者在 Firebase 主控台等可直接管理的範圍內處理請求。",
    services: [
      {
        provider: "Google LLC",
        service: "Firebase Analytics · Crashlytics",
        relationship: "委託處理（代表營運者處理）",
        transferBasis: "於本政策公開境外委託處理。聯絡方式：Firebase 支援頁面",
        data: "上表中的遊玩統計與當機報告項目",
        purpose: "遊玩統計分析、當機報告",
        location: "美國等設有 Google 資料中心的國家",
        timingAndMethod: "遊玩期間，或錯誤發生後的下次啟動時，透過加密網路傳送",
        retention: "遊玩統計最長 14 個月，當機報告 90 天",
        refusalAndEffect:
          "應用程式內沒有關閉收集的設定。若不希望被收集，可停止遊玩或刪除應用程式。",
        policyUrl: privacyLinks.firebasePrivacy,
      },
      {
        provider: "Google LLC",
        service: "AdMob · User Messaging Platform",
        relationship: "廣告服務提供者的獨立處理",
        transferBasis:
          "於本政策公開境外傳輸；在法令要求的地區，透過 UMP 取得同意",
        data: "IP 位址（含大略位置）、廣告 ID 與應用程式集 ID、廣告的顯示・點擊・觀看等互動、裝置・效能・診斷資訊",
        purpose: "廣告提供與成效評估、獎勵發放確認、防止詐欺、管理廣告隱私選擇",
        location: "美國等設有 Google 資料中心的國家",
        timingAndMethod:
          "廣告 SDK 初始化、確認隱私選擇、請求或顯示廣告時，透過加密網路傳送",
        retention: "依 Google 政策，因資訊種類與目的而異",
        refusalAndEffect:
          "觀看獎勵廣告為自選，不觀看也能繼續遊戲。在會顯示廣告隱私選項的地區，可在遊戲設定的「隱私權設定」中變更選擇。可在 Android 設定中重設或刪除廣告 ID。拒絕後仍可能顯示非個人化廣告。",
        policyUrl: privacyLinks.googleMobileAdsData,
      },
    ],
    automatic:
      "應用程式本身不使用 Cookie。Firebase 與 AdMob SDK 會在遊戲執行時自動收集上述資訊，個人化廣告可能使用廣告 ID 與應用程式使用情況等行為資料。即使刪除廣告 ID 或拒絕個人化廣告，提供與評估廣告、防止詐欺所需的資訊仍可能被處理。法令要求個別同意時，我們會取得該同意。",
    deletion:
      "裝置上保存的紀錄由使用者刪除應用程式或清除應用程式資料自行刪除。Firebase 資訊在上述保存期間屆滿後自動刪除。詢問郵件與附件在處理完畢後從信箱刪除；依法須保存的資料會限制存取並保存至法定期間後刪除。",
    rights:
      "使用者或法定代理人可透過下方電子郵件，請求查閱、更正、刪除、停止處理營運者所持有的個人資料，或撤回同意。營運者會在必要範圍內確認本人或代理權限，並在法令允許的範圍內處理請求。無法確認身分，或可能侵害他人權利等法令規定的情形，可能限制或拒絕請求。營運者不會以僅保存在裝置上的紀錄或 Firebase 資訊識別使用者，因此對於相關請求，可能會說明清除應用程式資料的方法。",
    security:
      "營運者不在伺服器保存遊戲進度紀錄，以將外洩範圍降到最低。當機報告只傳送錯誤發生位置，不包含遊戲內容。Firebase 主控台與詢問郵件僅在業務必要範圍內存取，Google SDK 的資料傳輸在傳輸過程中加密。",
    children:
      "本遊戲並非以兒童為對象，也不會故意收集兒童的個人資料。若得知兒童的資訊已傳送給營運者，將立即刪除。",
    changes:
      "處理方式有所變更時，我們會在本頁公布變更內容與生效日期。需要個別通知或同意時，依相關法令辦理。",
  },
  id: {
    intro:
      "Kebijakan ini berlaku untuk game VTuber Idol: Idle Clicker dan pertanyaan melalui email terkait game ini.",
    summary: [
      "Kamu bisa bermain tanpa akun atau login. Progres game dan pengaturan hanya disimpan di perangkatmu.",
      "Kami menggunakan Google Firebase untuk menerima statistik permainan dan lokasi error guna memperbaiki game dan mengatasi masalah.",
      "Kami menggunakan Google AdMob untuk iklan banner, interstisial, dan iklan reward opsional, serta Google UMP untuk mengelola pilihan privasi iklan.",
      "Siaran dan chat di dalam game dibuat di perangkatmu. Ini bukan siaran sungguhan dan tidak menghubungkanmu dengan pengguna lain.",
    ],
    purposes: [
      "Menyediakan fitur game seperti siaran, dukungan, dekorasi kamar, koleksi kostum, misi, dan hadiah kembali bermain",
      "Menganalisis statistik permainan untuk memperbaiki keseimbangan dan fitur game",
      "Menemukan penyebab error dan menjaga stabilitas game",
      "Menayangkan iklan, memberikan hadiah iklan, mengukur performa iklan, dan mencegah penipuan",
      "Menjawab pertanyaan melalui email dan menangani permintaan terkait privasi",
    ],
    local:
      "Koin, level furnitur dan skill, kostum yang dimiliki dan dipakai, jumlah subscriber dan penonton, donasi dan hadiah, progres misi, status fever, kombo dan dukungan otomatis, total waktu siaran, informasi hadiah kembali bermain, serta pengaturan bahasa, getaran, dan volume hanya disimpan di penyimpanan aplikasi pada perangkatmu. Aplikasi tidak mengirim catatan ini ke server kami, dan kami tidak dapat melihat atau memulihkannya.",
    localDeletion:
      "Menghapus aplikasi atau menghapus data aplikasi akan menghapus progres yang tersimpan di perangkatmu. Cadangan untuk pindah ke perangkat baru mengikuti fitur cadangan Android yang kamu aktifkan, dan diproses di Akun Google-mu sesuai kebijakan Google.",
    chat: "Nama panggilan dan pesan di chat siaran sudah ada di dalam game dan dibuat di perangkatmu. Kamu tidak mengetik pesan chat, dan tidak ada siaran sungguhan atau komunikasi dengan pengguna lain.",
    data: [
      {
        category: "Statistik permainan (Firebase Analytics)",
        data: "ID instance aplikasi, event game (dukungan pertama, ringkasan jumlah dukungan, mulai fever, pencapaian target subscriber, nomor dan level kostum, furnitur, dan skill yang dibeli dengan koin game, permintaan, penyelesaian, dan pembatalan iklan, mulai dukungan otomatis, hadiah kembali bermain ganda), bahasa game, total waktu bermain, model perangkat, versi OS dan aplikasi, negara dan wilayah yang diperkirakan dari alamat IP, serta ID iklan (jika diizinkan di pengaturan perangkat)",
        purpose:
          "Menganalisis penggunaan dan keseimbangan game serta memperbaiki game",
        retention:
          "Dihapus setelah paling lama 14 bulan sesuai pengaturan retensi data Google Analytics",
      },
      {
        category: "Laporan error (Firebase Crashlytics)",
        data: "Stack trace dari crash dan error native, file dan baris tempat error skrip game terjadi (teks error dan isi game tidak dikirim), model perangkat, versi OS dan aplikasi, status perangkat seperti memori dan penyimpanan, serta UUID instalasi Crashlytics",
        purpose: "Menemukan dan memperbaiki penyebab error",
        retention: "Dihapus 90 hari setelah dikumpulkan",
      },
      {
        category: "Dukungan email",
        data: "Alamat email pengirim, isi pertanyaan, dan lampiran yang kamu kirim",
        purpose:
          "Memeriksa dan menjawab pertanyaan serta menangani permintaan privasi",
        retention:
          "Sampai pertanyaan selesai ditangani, atau selama jangka waktu yang diwajibkan hukum jika harus disimpan.",
      },
    ],
    permissions:
      "Aplikasi hanya menggunakan izin internet dan getaran. Internet digunakan untuk iklan, statistik, dan laporan error, sedangkan getaran untuk efek getar saat memberi dukungan, upgrade, atau masuk fever. Getaran dapat dimatikan di pengaturan game. Aplikasi tidak meminta akses ke kontak, lokasi, kamera, mikrofon, atau foto.",
    thirdParty:
      "Kami tidak menjual data pribadi yang kami simpan dan tidak memberikannya kepada pihak ketiga tanpa persetujuanmu, kecuali sejauh diperlukan jika diwajibkan oleh hukum. Informasi yang diproses Google dijelaskan pada bagian pemroses dan transfer internasional di bawah.",
    review:
      "Setelah bermain beberapa waktu, jendela ulasan dalam aplikasi Google Play dapat muncul. Ulasan dan informasi akun ditangani oleh Google Play, dan kami tidak menerima informasi apakah kamu menulis ulasan atau detail akunmu.",
    purchases:
      "Versi saat ini tidak memiliki item berbayar. Semua pembelian di dalam game menggunakan koin game. Jika kami menambahkan item berbayar, kami akan menggunakan Google Play Billing dan memperbarui kebijakan ini terlebih dahulu.",
    externalIntro:
      "Aplikasi menggunakan layanan Google di bawah ini. Informasi dikirim melalui koneksi terenkripsi dan dapat diproses di Amerika Serikat dan negara lain tempat Google memiliki server. Kami mengungkapkan transfer internasional ini dalam kebijakan ini sesuai hukum yang berlaku, termasuk Undang-Undang Perlindungan Informasi Pribadi Korea.",
    providerControl:
      "Informasi yang diproses Google secara independen tunduk pada kebijakan dan pengaturan Google. Kami menangani permintaan sejauh yang dapat kami kelola langsung, misalnya di konsol Firebase.",
    services: [
      {
        provider: "Google LLC",
        service: "Firebase Analytics · Crashlytics",
        relationship: "Pemroses yang bertindak atas nama kami",
        transferBasis:
          "Pengungkapan pemrosesan di luar negeri dalam kebijakan ini. Kontak: halaman dukungan Firebase",
        data: "Item statistik permainan dan laporan error pada tabel di atas",
        purpose: "Analisis statistik permainan dan pelaporan error",
        location:
          "Amerika Serikat dan negara lain yang memiliki pusat data Google",
        timingAndMethod:
          "Dikirim melalui jaringan terenkripsi saat bermain, atau saat aplikasi dibuka berikutnya setelah terjadi error",
        retention:
          "Statistik permainan paling lama 14 bulan, laporan error 90 hari",
        refusalAndEffect:
          "Aplikasi tidak memiliki pengaturan untuk mematikan pengumpulan. Jika tidak menginginkannya, kamu dapat berhenti bermain atau menghapus aplikasi.",
        policyUrl: privacyLinks.firebasePrivacy,
      },
      {
        provider: "Google LLC",
        service: "AdMob · User Messaging Platform",
        relationship: "Pemrosesan independen oleh penyedia layanan iklan",
        transferBasis:
          "Pengungkapan transfer internasional dalam kebijakan ini, dan persetujuan melalui UMP jika diwajibkan hukum",
        data: "Alamat IP (termasuk perkiraan lokasi), ID iklan dan ID set aplikasi, interaksi iklan seperti tayangan, klik, dan tontonan, serta informasi perangkat, performa, dan diagnostik",
        purpose:
          "Penayangan dan pengukuran iklan, verifikasi hadiah, pencegahan penipuan, dan pengelolaan pilihan privasi iklan",
        location:
          "Amerika Serikat dan negara lain yang memiliki pusat data Google",
        timingAndMethod:
          "Dikirim melalui jaringan terenkripsi saat SDK iklan dimulai, saat pilihan privasi diperiksa, dan saat iklan diminta atau ditampilkan",
        retention:
          "Berbeda menurut jenis informasi dan tujuan sesuai kebijakan Google",
        refusalAndEffect:
          "Menonton iklan reward bersifat opsional dan kamu tetap bisa bermain tanpanya. Jika opsi privasi iklan ditampilkan, kamu dapat mengubah pilihan di “Opsi privasi” pada pengaturan game. Kamu dapat mereset atau menghapus ID iklan di Pengaturan Android. Iklan non-personalisasi mungkin tetap ditampilkan jika kamu menolak.",
        policyUrl: privacyLinks.googleMobileAdsData,
      },
    ],
    automatic:
      "Aplikasi sendiri tidak menggunakan cookie. SDK Firebase dan AdMob secara otomatis mengumpulkan informasi di atas saat game berjalan, dan iklan yang dipersonalisasi dapat menggunakan data aktivitas seperti ID iklan dan penggunaan aplikasi. Informasi yang diperlukan untuk menayangkan dan mengukur iklan serta mencegah penipuan mungkin tetap diproses setelah kamu menghapus ID iklan atau menolak iklan yang dipersonalisasi. Kami meminta persetujuan terpisah jika diwajibkan oleh hukum yang berlaku.",
    deletion:
      "Kamu menghapus sendiri catatan yang tersimpan di perangkat dengan menghapus aplikasi atau data aplikasi. Informasi Firebase dihapus otomatis setelah masa penyimpanan di atas berakhir. Email dukungan dan lampiran dihapus dari kotak surat setelah pertanyaan selesai ditangani, dan catatan yang wajib disimpan menurut hukum disimpan dengan akses terbatas selama jangka waktu yang ditentukan sebelum dihapus.",
    rights:
      "Kamu atau wakil sahmu dapat menggunakan alamat email di bawah untuk meminta akses, koreksi, penghapusan, atau pembatasan pemrosesan data pribadi yang kami simpan, atau untuk menarik persetujuan. Kami memverifikasi identitas atau kewenangan bila perlu dan menangani permintaan sejauh diizinkan hukum. Kami dapat membatasi atau menolak permintaan berdasarkan alasan yang ditetapkan hukum, misalnya jika identitas tidak dapat diverifikasi atau permintaan dapat melanggar hak orang lain. Karena kami tidak mengidentifikasi pemain dari catatan yang hanya tersimpan di perangkat atau dari informasi Firebase, kami dapat menanggapi permintaan tersebut dengan menjelaskan cara menghapus data aplikasi.",
    security:
      "Kami tidak menyimpan progres game di server untuk membatasi risiko kebocoran. Laporan error hanya mengirim lokasi error sehingga isi game tidak ikut terkirim. Akses ke konsol Firebase dan email dukungan dibatasi sesuai kebutuhan, dan SDK Google mengenkripsi data selama pengiriman.",
    children:
      "Game ini tidak ditujukan untuk anak-anak, dan kami tidak dengan sengaja mengumpulkan data pribadi anak. Jika kami mengetahui bahwa informasi anak telah dikirim kepada kami, kami akan segera menghapusnya.",
    changes:
      "Jika cara kami memproses data berubah, kami akan memublikasikan perubahan dan tanggal berlakunya di halaman ini. Kami mengikuti hukum yang berlaku jika pemberitahuan atau persetujuan terpisah diperlukan.",
  },
} as const;

export const vtuberIdolExtraSections = {
  "zh-TW": {
    overview: "主要個人資料處理事項",
    purpose: "個人資料的處理目的",
    local: "只儲存在裝置上的資訊",
    data: "處理的個人資料項目與保存期間",
    permissions: "應用程式權限",
    thirdParties: "向第三方提供個人資料",
    transfer: "委託處理與境外傳輸",
    automatic: "自動收集、廣告行為資料的處理與拒絕方式",
    deletion: "個人資料的刪除程序與方法",
    rights: "當事人與法定代理人的權利及行使方式",
    security: "個人資料的安全維護措施",
    children: "兒童的個人資料",
    contact: "個人資料保護與查閱請求窗口",
    remedies: "權益受侵害時的救濟方式",
    changes: "隱私權政策的變更",
    googlePrivacy: "Google 隱私權政策",
    androidBackup: "Android 裝置備份說明",
    complaint: "韓國個人資料侵害申報中心（韓國境內撥打 118）",
    dispute: "韓國個人資料爭議調解委員會",
  },
  id: {
    overview: "Ringkasan privasi",
    purpose: "Tujuan pemrosesan",
    local: "Informasi yang hanya disimpan di perangkatmu",
    data: "Data pribadi yang diproses dan masa penyimpanan",
    permissions: "Izin aplikasi",
    thirdParties: "Pemberian data pribadi kepada pihak ketiga",
    transfer: "Pemroses dan transfer internasional",
    automatic: "Pengumpulan otomatis, data aktivitas iklan, dan pilihanmu",
    deletion: "Prosedur dan cara penghapusan",
    rights: "Hak pemilik data dan wakil sah",
    security: "Perlindungan data pribadi",
    children: "Privasi anak",
    contact: "Kontak privasi dan permintaan akses",
    remedies: "Upaya pemulihan atas keluhan privasi",
    changes: "Perubahan kebijakan privasi ini",
    googlePrivacy: "Kebijakan Privasi Google",
    androidBackup: "Bantuan cadangan perangkat Android",
    complaint:
      "Pusat Pelaporan Pelanggaran Informasi Pribadi Korea (118 di Korea Selatan)",
    dispute: "Komite Mediasi Sengketa Informasi Pribadi Korea",
  },
} as const;
