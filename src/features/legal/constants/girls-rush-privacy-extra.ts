import { privacyLinks } from "@/features/legal/constants/privacy-links";

export const girlsRushExtraLocales = ["zh-TW", "id"] as const;
export type GirlsRushExtraLocale = (typeof girlsRushExtraLocales)[number];

export const girlsRushExtraPaths = {
  "zh-TW": "/zh-tw/apps/girls-rush/privacy/",
  id: "/id/apps/girls-rush/privacy/",
} as const satisfies Record<GirlsRushExtraLocale, string>;

export const girlsRushExtraPageCopy = {
  "zh-TW": {
    appName: "Girls Rush",
    pageTitle: "隱私權政策",
    description:
      "說明《Girls Rush》處理的個人資料、外部服務、保存期間與使用者權利。",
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
    appName: "Girls Rush",
    pageTitle: "Kebijakan Privasi",
    description:
      "Menjelaskan data pribadi yang diproses Girls Rush, layanan eksternal, masa penyimpanan, dan hak pengguna.",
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

export const girlsRushExtraCopy = {
  "zh-TW": {
    intro: "本政策適用於《Girls Rush》遊戲，以及與遊戲相關的電子郵件詢問。",
    summary: [
      "無需註冊或登入即可遊玩。遊戲進度與設定只儲存在您的裝置上。",
      "為改善遊戲與處理錯誤，我們透過 Google Firebase 接收遊玩統計與錯誤發生位置。",
      "橫幅廣告、插頁式廣告與自選獎勵廣告使用 Google AdMob，廣告隱私選擇由 Google UMP 管理。",
      "可透過 Google Play 購買金幣、寶石和移除廣告功能。",
    ],
    purposes: [
      "提供戰鬥、招募與強化隊長、服裝與背景、簽到與任務、自選提醒和購買的商品",
      "分析遊玩統計，改善遊戲平衡與功能",
      "找出錯誤原因並維持穩定性",
      "提供廣告與發放廣告獎勵、評估廣告成效、防止詐欺",
      "回覆電子郵件詢問並處理個人資料相關請求",
    ],
    local:
      "關卡進度、金幣、寶石、隊長與強化狀態、服裝、背景、簽到和任務紀錄、語言、音效、震動設定、提醒設定與發送紀錄儲存在裝置上。存檔不會上傳至營運者的伺服器。",
    localDeletion:
      "清除應用程式資料或解除安裝可能會失去進度與遊戲幣餘額，營運者無法復原。",
    data: [
      {
        category: "遊玩統計（Firebase Analytics）",
        data: "應用程式執行個體 ID、關卡和隊長編號、閘門選擇、隊伍人數、戰鬥時間、擊敗數、頭目血量、勝負、強化、招募、服裝和背景、簽到、任務和廣告獎勵、商品編號與購買請求和發放、提醒設定和開啟、任務畫面顯示、存檔錯誤、裝置型號、系統和應用程式版本、依 IP 推估的地區及獲准使用的廣告 ID",
        purpose: "分析使用情況與遊戲平衡，改善遊戲",
        retention: "依 Google Analytics 資料保留設定，最長保存 14 個月後刪除",
      },
      {
        category: "當機報告（Firebase Crashlytics）",
        data: "堆疊追蹤、存檔失敗、近期事件名稱、關卡、隊長和閘門編號、裝置型號、系統和應用程式版本、記憶體和儲存空間狀態、Crashlytics 安裝 UUID",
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
      "廣告、統計和當機回報需要網路與網路狀態權限，購買商品需要 Google Play 結帳權限。廣告 SDK 另外宣告 Android 廣告 ID 權限。應用程式不會要求存取聯絡人、位置、相機、麥克風或相片。",
    thirdParty:
      "營運者不會出售所持有的個人資料，未經您同意也不會提供給第三方。但依法令要求時，可能在必要範圍內提供。Google 處理的資訊請見下方委託處理與境外傳輸項目。",
    reminders:
      "可在遊戲設定開關簽到提醒。Android 13 以上會要求通知權限，拒絕後仍可遊玩。裝置會在本機排程提醒並在重開機後重新排程，不使用推播權杖。震動依設定啟用。",
    purchases:
      "Google Play 處理付款，遊戲不會取得卡號。為確認購買並防止重複發放，裝置會儲存購買權杖的雜湊值與發放紀錄。使用相同 Google Play 帳戶可還原移除廣告功能，但無法還原已使用的遊戲幣。",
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
          "可自行選擇是否觀看獎勵廣告。在需要的地區會透過 Google UMP 徵求同意。可在 Android 設定重設或刪除廣告 ID，拒絕後仍可能看到非個人化廣告。",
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
      "當機報告不含存檔。我們依業務需要限制 Firebase 控制台和客服信箱的存取權限。Google SDK 會加密傳輸資料。",
    children:
      "本遊戲並非以兒童為對象，也不會故意收集兒童的個人資料。若得知兒童的資訊已傳送給營運者，將立即刪除。",
    changes:
      "處理方式有所變更時，我們會在本頁公布變更內容與生效日期。需要個別通知或同意時，依相關法令辦理。",
  },
  id: {
    intro:
      "Kebijakan ini berlaku untuk game Girls Rush dan pertanyaan melalui email terkait game ini.",
    summary: [
      "Kamu bisa bermain tanpa akun atau login. Progres game dan pengaturan hanya disimpan di perangkatmu.",
      "Kami menggunakan Google Firebase untuk menerima statistik permainan dan lokasi error guna memperbaiki game dan mengatasi masalah.",
      "Kami menggunakan Google AdMob untuk iklan banner, interstisial, dan iklan reward opsional, serta Google UMP untuk mengelola pilihan privasi iklan.",
      "Kamu bisa membeli emas, permata, dan fitur hapus iklan melalui Google Play.",
    ],
    purposes: [
      "Menyediakan pertempuran, perekrutan dan peningkatan pemimpin, kostum, latar, hadiah harian, misi, pengingat opsional, serta item yang dibeli",
      "Menganalisis statistik permainan untuk memperbaiki keseimbangan dan fitur game",
      "Menemukan penyebab error dan menjaga stabilitas game",
      "Menayangkan iklan, memberikan hadiah iklan, mengukur performa iklan, dan mencegah penipuan",
      "Menjawab pertanyaan melalui email dan menangani permintaan terkait privasi",
    ],
    local:
      "Perangkat menyimpan progres level, emas, permata, pemimpin, peningkatan, kostum, latar, riwayat hadiah harian dan misi, pengaturan bahasa, suara, getaran, serta pengaturan dan riwayat pengingat. Berkas progres tidak diunggah ke server kami.",
    localDeletion:
      "Menghapus data aplikasi atau mencopot aplikasi dapat menghapus progres dan saldo mata uang game. Kami tidak dapat memulihkannya.",
    data: [
      {
        category: "Statistik permainan (Firebase Analytics)",
        data: "ID instance aplikasi, nomor level dan pemimpin, pilihan gerbang, jumlah anggota regu, durasi dan hasil pertempuran, jumlah musuh yang dikalahkan, sisa HP bos, peningkatan, perekrutan, kostum dan latar, hadiah harian, misi dan iklan, ID produk, permintaan pembelian dan pemberian item, pengaturan dan pembukaan pengingat, tampilan misi, kesalahan penyimpanan, model perangkat, versi OS dan aplikasi, perkiraan wilayah dari IP, serta ID iklan jika diizinkan",
        purpose:
          "Menganalisis penggunaan dan keseimbangan game serta memperbaiki game",
        retention:
          "Dihapus setelah paling lama 14 bulan sesuai pengaturan retensi data Google Analytics",
      },
      {
        category: "Laporan error (Firebase Crashlytics)",
        data: "Stack trace, kegagalan penyimpanan, nama peristiwa terbaru, nomor level, pemimpin dan gerbang, model perangkat, versi OS dan aplikasi, status memori dan penyimpanan, serta UUID penginstalan Crashlytics",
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
      "Aplikasi menggunakan izin internet dan status jaringan untuk iklan, analisis dan laporan error, serta izin penagihan Google Play untuk pembelian. SDK iklan juga mendeklarasikan izin ID iklan Android. Aplikasi tidak meminta akses ke kontak, lokasi, kamera, mikrofon, atau foto.",
    thirdParty:
      "Kami tidak menjual data pribadi yang kami simpan dan tidak memberikannya kepada pihak ketiga tanpa persetujuanmu, kecuali sejauh diperlukan jika diwajibkan oleh hukum. Informasi yang diproses Google dijelaskan pada bagian pemroses dan transfer internasional di bawah.",
    reminders:
      "Pengingat harian bisa diatur dalam game. Android 13 ke atas meminta izin notifikasi. Kamu tetap bisa bermain jika menolaknya. Perangkat menjadwalkan pengingat secara lokal dan menjadwalkannya ulang setelah dimulai ulang tanpa token push. Getaran mengikuti pengaturanmu.",
    purchases:
      "Google Play memproses pembayaran. Game tidak menerima nomor kartu. Nilai hash token pembelian dan riwayat pemberian item disimpan di perangkat untuk memverifikasi transaksi dan mencegah pemberian ganda. Fitur hapus iklan bisa dipulihkan dengan akun Google Play yang sama. Mata uang yang sudah dipakai tidak bisa dipulihkan.",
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
          "Iklan berhadiah bersifat opsional. Google UMP meminta persetujuan jika diwajibkan. Kamu bisa menyetel ulang atau menghapus ID iklan melalui pengaturan Android. Iklan tanpa personalisasi masih bisa muncul.",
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
      "Laporan error tidak menyertakan berkas progres. Akses ke konsol Firebase dan email dukungan dibatasi sesuai kebutuhan kerja. Google SDK mengenkripsi data saat dikirim.",
    children:
      "Game ini tidak ditujukan untuk anak-anak, dan kami tidak dengan sengaja mengumpulkan data pribadi anak. Jika kami mengetahui bahwa informasi anak telah dikirim kepada kami, kami akan segera menghapusnya.",
    changes:
      "Jika cara kami memproses data berubah, kami akan memublikasikan perubahan dan tanggal berlakunya di halaman ini. Kami mengikuti hukum yang berlaku jika pemberitahuan atau persetujuan terpisah diperlukan.",
  },
} as const;

export const girlsRushExtraSections = {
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
