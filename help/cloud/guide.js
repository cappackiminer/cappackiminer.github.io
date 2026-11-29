(() => {
  'use strict';

  const copy = document.querySelectorAll('[data-copy]');
  const illustrations = document.querySelectorAll('[data-alt]');
  const checkoutLinks = document.querySelectorAll('[data-checkout]');
  const languagePicker = document.getElementById('guide-language');
  const languageKey = 'cappa-hub-language';
  const translations = {
    tr: Object.fromEntries([
      ...Array.from(copy, element => [element.dataset.copy, element.textContent]),
      ...Array.from(illustrations, element => [element.dataset.alt, element.alt]),
    ]),
    en: {
      back: 'Back to CAPPA', language: 'Language',
      title: 'Connect your wallet to Cloud Mining',
      intro: 'Check your wallet name in the CAPPA Cloud Mining checkout, approve mining permission in AN Wallet, and track your order.',
      start: 'Open Cloud Mining checkout', beforeTitle: 'Before you start',
      before: 'If the wallet you want to move is mining in your local CAPPA Flash app, stop that wallet in Flash before approving the new permission in AN Wallet.',
      checkTitle: 'Check your wallet',
      check: 'Enter your wallet name for a single order. For a bulk order, enter up to 5 wallet names. Select the service term and currency, then choose “Check wallet” or “Check wallets”.',
      choose: 'After the check, choose “Prepare AN Wallet link” for a single order or “Create bulk order” for a bulk order. Follow the desktop or phone instructions below.',
      checkAlt: 'Example Cloud Mining form showing wallet names and the Check wallets button.',
      example: 'Example screen in Turkish',
      desktopTitle: 'On a computer, scan the QR code',
      desktop: 'Open the wallet’s QR code on the order screen. For bulk orders, choose “Prepare QR code”. Scan it with AN Wallet on your phone and approve mining permission.',
      desktopCheck: 'Return to the order screen and choose “Check wallet permission”. With a bulk order, use each wallet’s own code.',
      desktopAlt: 'Desktop order screen showing where the QR code appears. The sample code cannot be scanned.',
      qrExample: 'Example screen in Turkish. The sample QR code cannot be scanned.',
      mobileTitle: 'On a phone, open the AN Wallet link',
      mobile: 'Tap “Open in AN Wallet” from your order. Select the correct wallet and approve mining permission.',
      mobileCheck: 'Return to the browser and choose “Check wallet permission”. With a bulk order, approve each wallet separately.',
      mobileAlt: 'Phone order screen showing the Open in AN Wallet button.',
      afterTitle: 'After permission is verified',
      after: 'One Cloud Mining invoice appears once permission is verified for every wallet. Use the invoice recipient, amount, currency, and payment deadline. Your order is queued to start after the chain confirms the payment.',
      tracking: 'Save your private tracking link. Use it in “Track an order” to see your order status.',
      track: 'Open order tracking',
    },
    ru: {
      back: 'Вернуться на сайт CAPPA', language: 'Язык',
      title: 'Подключите кошелёк к Cloud Mining',
      intro: 'Проверьте имя кошелька при оформлении заказа CAPPA Cloud Mining, разрешите майнинг в AN Wallet и отслеживайте заказ.',
      start: 'Открыть оформление заказа', beforeTitle: 'Перед началом',
      before: 'Если кошелёк уже участвует в майнинге в локальном CAPPA Flash, остановите его в Flash перед подтверждением нового разрешения в AN Wallet.',
      checkTitle: 'Проверьте кошелёк',
      check: 'Для одиночного заказа введите имя кошелька. Для группового заказа введите до 5 имён. Выберите срок и валюту, затем нажмите «Проверить кошелёк» или «Проверить кошельки».',
      choose: 'После проверки подготовьте ссылку AN Wallet для одиночного заказа или создайте групповой заказ. Дальше следуйте инструкции для компьютера или телефона.',
      checkAlt: 'Пример формы Cloud Mining с именами кошельков и кнопкой их проверки.',
      example: 'Пример экрана на турецком',
      desktopTitle: 'На компьютере отсканируйте QR-код',
      desktop: 'Откройте QR-код кошелька на экране заказа. В групповом заказе нажмите «Подготовить QR-код». Отсканируйте код в AN Wallet на телефоне и разрешите майнинг.',
      desktopCheck: 'Вернитесь к заказу и нажмите «Проверить разрешение кошелька». В групповом заказе используйте отдельный код для каждого кошелька.',
      desktopAlt: 'Пример расположения QR-кода на странице заказа. Код на иллюстрации не сканируется.',
      qrExample: 'Пример экрана на турецком. QR-код на иллюстрации не сканируется.',
      mobileTitle: 'На телефоне откройте ссылку AN Wallet',
      mobile: 'В заказе нажмите «Открыть в AN Wallet». Выберите нужный кошелёк и разрешите майнинг.',
      mobileCheck: 'Вернитесь в браузер и нажмите «Проверить разрешение кошелька». В групповом заказе подтвердите разрешение для каждого кошелька отдельно.',
      mobileAlt: 'Экран заказа на телефоне с кнопкой открытия AN Wallet.',
      afterTitle: 'После проверки разрешений',
      after: 'После проверки разрешений всех кошельков появится один счёт Cloud Mining. Используйте указанные в счёте данные получателя, сумму, валюту и срок оплаты. После подтверждения платежа в блокчейне заказ поступит в очередь на запуск.',
      tracking: 'Сохраните закрытую ссылку для отслеживания. По ней можно проверить статус заказа.',
      track: 'Открыть отслеживание заказа',
    },
    ar: {
      back: 'العودة إلى موقع CAPPA', language: 'اللغة',
      title: 'اربط محفظتك بخدمة Cloud Mining',
      intro: 'تحقّق من اسم محفظتك عند طلب خدمة CAPPA Cloud Mining، ثم وافق على إذن التعدين في AN Wallet وتابع طلبك.',
      start: 'افتح صفحة طلب Cloud Mining', beforeTitle: 'قبل أن تبدأ',
      before: 'إذا كانت محفظتك تعمل في تطبيق CAPPA Flash المحلي، فأوقف تعدينها في Flash قبل الموافقة على الإذن الجديد في AN Wallet.',
      checkTitle: 'تحقّق من محفظتك',
      check: 'أدخل اسم محفظتك للطلب الفردي، أو أسماء ما يصل إلى 5 محافظ للطلب الجماعي. اختر مدة الخدمة والعملة، ثم اضغط زر التحقّق من المحفظة أو المحافظ.',
      choose: 'بعد التحقّق، جهّز رابط AN Wallet للطلب الفردي أو أنشئ الطلب الجماعي. اتبع الخطوات التالية للكمبيوتر أو الهاتف.',
      checkAlt: 'نموذج توضيحي يعرض أسماء المحافظ وزر التحقّق منها في صفحة Cloud Mining.',
      example: 'مثال للشاشة باللغة التركية',
      desktopTitle: 'امسح رمز QR عند استخدام الكمبيوتر',
      desktop: 'اعرض رمز QR الخاص بالمحفظة في صفحة الطلب. في الطلب الجماعي اضغط «جهّز رمز QR». امسح الرمز بتطبيق AN Wallet على هاتفك ثم وافق على إذن التعدين.',
      desktopCheck: 'عُد إلى صفحة الطلب واضغط «تحقّق من إذن المحفظة». استخدم رمز كل محفظة على حدة في الطلب الجماعي.',
      desktopAlt: 'شاشة الطلب على الكمبيوتر وتوضح مكان رمز QR. رمز المثال غير قابل للمسح.',
      qrExample: 'مثال للشاشة باللغة التركية. رمز QR التوضيحي غير قابل للمسح.',
      mobileTitle: 'افتح رابط AN Wallet على الهاتف',
      mobile: 'اضغط «افتح في AN Wallet» من صفحة الطلب. اختر المحفظة الصحيحة ووافق على إذن التعدين.',
      mobileCheck: 'عُد إلى المتصفح واضغط «تحقّق من إذن المحفظة». وافق على إذن كل محفظة بشكل منفصل في الطلب الجماعي.',
      mobileAlt: 'شاشة الطلب على الهاتف وتوضح مكان زر فتح AN Wallet.',
      afterTitle: 'بعد التحقّق من الأذونات',
      after: 'تظهر فاتورة واحدة لخدمة Cloud Mining بعد التحقّق من إذن كل محفظة. راجع المستلم والمبلغ والعملة والموعد النهائي للدفع في الفاتورة. يُدرج الطلب في قائمة بدء التشغيل بعد تأكيد الدفع على السلسلة.',
      tracking: 'احفظ رابط التتبّع الخاص بك واستخدمه في صفحة تتبّع الطلب لعرض حالته.',
      track: 'افتح صفحة تتبّع الطلب',
    },
    zh: {
      back: '返回 CAPPA 网站', language: '语言',
      title: '将钱包连接到 Cloud Mining',
      intro: '在 CAPPA Cloud Mining 订单中查询钱包名称，在 AN Wallet 中确认挖矿授权，然后跟踪订单。',
      start: '打开 Cloud Mining 下单页面', beforeTitle: '开始前',
      before: '如果该钱包正在本地 CAPPA Flash 中挖矿，请先在 Flash 中停止该钱包，再在 AN Wallet 中批准新的授权。',
      checkTitle: '查询钱包',
      check: '单笔订单请输入一个钱包名称。批量订单最多可输入 5 个钱包名称。选择服务时长和币种后，点击查询钱包按钮。',
      choose: '查询后，单笔订单请选择生成 AN Wallet 链接，批量订单请选择创建批量订单。接下来根据所用设备选择电脑或手机步骤。',
      checkAlt: 'Cloud Mining 示例表单，显示钱包名称及查询钱包按钮。',
      example: '土耳其语示例页面',
      desktopTitle: '在电脑上下单时扫描二维码',
      desktop: '在订单页面显示钱包二维码。批量订单请点击「准备二维码」。使用手机上的 AN Wallet 扫码并批准挖矿授权。',
      desktopCheck: '返回订单页面并点击「检查钱包授权」。批量订单中每个钱包使用自己的二维码。',
      desktopAlt: '电脑订单页面显示二维码的位置。示例二维码无法扫描。',
      qrExample: '土耳其语示例页面。示例二维码无法扫描。',
      mobileTitle: '在手机上打开 AN Wallet 链接',
      mobile: '在订单页面点击「在 AN Wallet 中打开」。选择正确的钱包并批准挖矿授权。',
      mobileCheck: '返回浏览器并点击「检查钱包授权」。批量订单中的各个钱包需要分别授权。',
      mobileAlt: '手机订单页面显示「在 AN Wallet 中打开」按钮的位置。',
      afterTitle: '授权验证后',
      after: '所有钱包的授权通过验证后，系统会生成一张 Cloud Mining 账单。请按账单中的收款方、金额、币种及截止时间付款。链上确认付款后，订单进入启动队列。',
      tracking: '请保存专属跟踪链接，并在订单跟踪页面用它查询订单状态。',
      track: '打开订单跟踪',
    },
    id: {
      back: 'Kembali ke situs CAPPA', language: 'Bahasa',
      title: 'Hubungkan dompet ke Cloud Mining',
      intro: 'Periksa nama dompet saat memesan CAPPA Cloud Mining, setujui izin penambangan di AN Wallet, lalu lacak pesananmu.',
      start: 'Buka halaman pemesanan', beforeTitle: 'Sebelum memulai',
      before: 'Jika dompet yang ingin dipindahkan sedang menambang di CAPPA Flash lokal, hentikan dompet itu di Flash sebelum menyetujui izin baru di AN Wallet.',
      checkTitle: 'Periksa dompet',
      check: 'Masukkan nama dompet untuk pesanan tunggal atau hingga 5 nama dompet untuk pesanan massal. Pilih durasi layanan dan mata uang, lalu pilih tombol periksa dompet.',
      choose: 'Setelah pemeriksaan, siapkan tautan AN Wallet untuk pesanan tunggal atau buat pesanan massal. Ikuti petunjuk komputer atau ponsel di bawah ini.',
      checkAlt: 'Contoh formulir Cloud Mining dengan nama dompet dan tombol periksa dompet.',
      example: 'Contoh layar dalam bahasa Turki',
      desktopTitle: 'Pindai kode QR saat memesan di komputer',
      desktop: 'Tampilkan kode QR dompet di halaman pesanan. Untuk pesanan massal, pilih “Siapkan kode QR”. Pindai dengan AN Wallet di ponsel, lalu setujui izin penambangan.',
      desktopCheck: 'Kembali ke halaman pesanan dan pilih “Periksa izin dompet”. Untuk pesanan massal, gunakan kode masing-masing dompet.',
      desktopAlt: 'Layar pesanan di komputer yang menunjukkan lokasi kode QR. Kode contoh tidak dapat dipindai.',
      qrExample: 'Contoh layar dalam bahasa Turki. Kode QR contoh tidak dapat dipindai.',
      mobileTitle: 'Buka tautan AN Wallet di ponsel',
      mobile: 'Pilih “Buka di AN Wallet” di halaman pesanan. Pilih dompet yang tepat dan setujui izin penambangan.',
      mobileCheck: 'Kembali ke browser dan pilih “Periksa izin dompet”. Untuk pesanan massal, setujui izin setiap dompet secara terpisah.',
      mobileAlt: 'Layar pesanan di ponsel yang menunjukkan lokasi tombol Buka di AN Wallet.',
      afterTitle: 'Setelah izin diverifikasi',
      after: 'Satu tagihan Cloud Mining muncul setelah izin semua dompet diverifikasi. Gunakan penerima, jumlah, mata uang, dan batas waktu pembayaran pada tagihan. Pesanan masuk antrean setelah pembayaran dikonfirmasi di blockchain.',
      tracking: 'Simpan tautan pelacakan pribadimu. Gunakan tautan tersebut di halaman pelacakan untuk melihat status pesanan.',
      track: 'Buka pelacakan pesanan',
    },
  };

  function selectLanguage() {
    const languageFromUrl = location.hash.slice(1);
    let savedLanguage;
    try { savedLanguage = localStorage.getItem(languageKey); } catch {}
    const language = [languageFromUrl, savedLanguage].find(code => Object.hasOwn(translations, code)) || 'tr';
    const text = translations[language];

    document.documentElement.lang = language;
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
    document.title = `${text.title} | CAPPA`;
    languagePicker.value = language;
    copy.forEach(element => { element.textContent = text[element.dataset.copy]; });
    illustrations.forEach(element => { element.alt = text[element.dataset.alt]; });
    checkoutLinks.forEach(link => {
      const url = new URL('https://cappa-cloud-mining.pages.dev/');
      url.searchParams.set('lang', language);
      if (link.dataset.checkout === 'tracking') url.hash = 'takip';
      link.href = url.href;
    });
  }

  languagePicker.addEventListener('change', () => {
    const language = languagePicker.value;
    try { localStorage.setItem(languageKey, language); } catch {}
    history.replaceState(null, '', `#${language}`);
    selectLanguage();
  });
  window.addEventListener('hashchange', selectLanguage);
  selectLanguage();
})();
