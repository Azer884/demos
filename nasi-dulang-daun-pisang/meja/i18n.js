(() => {
  // English by default; the language button switches every text to Bahasa Melayu and back, and remembers the choice.
  const KEY = 'ndp-lang';
  const D = {
    // table page
    demoStrip: ['<b>Demo:</b> no real payment, and no order is sent to the shop.', '<b>Demo:</b> tiada bayaran sebenar, dan tiada pesanan dihantar ke kedai.'],
    kicker: ['Scan, order, pay, then the kitchen cooks', 'Imbas, pesan, bayar, baru dapur masak'],
    orderFrom: ['Order from table', 'Pesan dari meja'],
    menuIntro: ['Pick your dulang sets and dishes and place the order. Once it is paid, on your phone or at the counter, it goes to the kitchen.', 'Pilih set dulang dan lauk, kemudian buat pesanan. Bila sudah dibayar, di telefon atau di kaunter, pesanan terus masuk ke dapur.'],
    menuNote: ['Prices show RM –– until the shop sends its menu. Squid and fish are priced by weight: the counter weighs them and adds the price to your bill before you pay.', 'Harga RM –– akan diisi bila kedai hantar menu. Sotong dan ikan ikut berat: kaunter timbang dan masukkan harga ke dalam bil sebelum anda bayar.'],
    needJs: ['This page needs JavaScript.', 'Halaman ini perlukan JavaScript.'],
    groupSets: ['Dulang sets', 'Set dulang'],
    groupMore: ['Dishes and drinks', 'Lauk dan minuman'],
    d_dulang: ['Rice on banana leaf with three sambals, masak lemak and ulam.', 'Nasi atas daun pisang dengan tiga sambal, masak lemak dan ulam.'],
    d_sotong: ['Grilled squid, the standout in reviews.', 'Sotong bakar, paling banyak dipuji dalam review.'],
    d_tepung: ['Battered fried squid.', 'Sotong goreng bersalut tepung.'],
    d_tilapia: ['A favourite in the reviews.', 'Antara kegemaran pelanggan.'],
    d_ganja: ['A rice dish many reviewers order.', 'Hidangan nasi yang ramai pesan.'],
    d_shake: ['The drink reviewers mention.', 'Minuman yang selalu disebut.'],
    bySize: ['Price by weight', 'Harga ikut berat'],
    bySizeShort: ['by weight', 'ikut berat'],
    howMany: ['how many', 'berapa'],
    oneLess: ['One less', 'Kurang satu'],
    oneMore: ['One more', 'Tambah satu'],
    items: ['items', 'item'],
    item: ['item', 'item'],
    viewOrder: ['View order', 'Lihat pesanan'],
    addMore: ['← Add more', '← Tambah lagi'],
    yourOrder: ['Your order', 'Pesanan anda'],
    total: ['Total', 'Jumlah'],
    helpSize: ['Squid and fish are priced by weight. The counter weighs them and adds the price to your bill, then you pay. The kitchen starts once it is paid.', 'Sotong dan ikan ikut berat. Kaunter timbang dan masukkan harga ke dalam bil, kemudian anda bayar. Dapur mula masak bila sudah dibayar.'],
    helpPay: ['Next you pay, on your phone or at the counter. The kitchen starts once it is paid.', 'Lepas ini anda bayar, di telefon atau di kaunter. Dapur mula masak bila sudah dibayar.'],
    noteLabel: ['Note for the kitchen, if any', 'Nota untuk dapur (jika ada)'],
    notePh: ['Less spicy, extra ulam', 'Kurang pedas, tambah ulam'],
    toPay: ['Place order', 'Buat pesanan'],
    paying: ['Sending…', 'Menghantar…'],
    received: ['Order placed', 'Pesanan dibuat'],
    doneIntro: ['Order <b>{id}</b> for table <b>{table}</b>. The kitchen starts cooking once it is paid.', 'Pesanan <b>{id}</b> untuk meja <b>{table}</b>. Dapur mula masak bila sudah dibayar.'],
    waitBill: ['<b>Your bill is being prepared.</b> The counter is weighing the squid and fish and will send the bill to this page. Then you can pay.', '<b>Bil anda sedang disediakan.</b> Kaunter sedang timbang sotong dan ikan dan akan hantar bil ke halaman ini. Lepas itu anda boleh bayar.'],
    waitBillPlain: ['<b>Your bill is being prepared.</b> The counter will send it to this page in a moment. Then you can pay.', '<b>Bil anda sedang disediakan.</b> Kaunter akan hantar bil ke halaman ini sekejap lagi. Lepas itu anda boleh bayar.'],
    billTotal: ['Your bill', 'Bil anda'],
    payMethod: ['Pay on your phone', 'Bayar di telefon'],
    dnSub: ['Scan with any banking or e-wallet app', 'Imbas dengan mana-mana app bank atau e-dompet'],
    fpxSub: ['Online banking', 'Perbankan dalam talian'],
    card: ['Debit or credit card', 'Kad debit atau kredit'],
    cardSub: ['Visa or Mastercard', 'Visa atau Mastercard'],
    dnPanel: ['In the real version, a DuitNow QR for this amount appears here.', 'Dalam versi sebenar, QR DuitNow untuk jumlah ini muncul di sini.'],
    fpxPanel: ['In the real version, you pick your bank and sign in on your bank\'s own page.', 'Dalam versi sebenar, anda pilih bank dan log masuk di halaman bank sendiri.'],
    cardPanel: ['In the real version, card details are entered on the payment provider\'s secure page.', 'Dalam versi sebenar, butiran kad diisi di halaman selamat penyedia bayaran.'],
    payBtn: ['Pay {sum} (demo)', 'Bayar {sum} (demo)'],
    payWait: ['Paying…', 'Membayar…'],
    demoPay: ['<b>Demo: no real payment.</b> No money is taken and no card or bank details are asked for. The real version connects to the payment provider the shop chooses.', '<b>Demo: tiada bayaran sebenar.</b> Tiada wang ditolak dan tiada butiran kad atau bank diminta. Versi sebenar disambung ke penyedia bayaran yang kedai pilih.'],
    orCounter: ['Or pay at the counter: show order <b>{id}</b> and the staff mark it paid.', 'Atau bayar di kaunter: tunjuk pesanan <b>{id}</b> dan staf akan tanda sudah dibayar.'],
    paidPhone: ['<b>Paid on your phone.</b> Your order is now in the kitchen.', '<b>Sudah dibayar di telefon.</b> Pesanan anda sudah masuk ke dapur.'],
    paidCounter: ['<b>Paid at the counter.</b> Your order is now in the kitchen.', '<b>Sudah dibayar di kaunter.</b> Pesanan anda sudah masuk ke dapur.'],
    orderStatus: ['Order status', 'Status pesanan'],
    t_harga: ['Order placed', 'Pesanan dibuat'],
    t_bil: ['Bill ready', 'Bil siap'],
    t_baru: ['Paid, sent to the kitchen', 'Dibayar, masuk ke dapur'],
    t_masak: ['Being prepared', 'Sedang disediakan'],
    t_siap: ['Served', 'Sudah dihidang'],
    trackHelp: ['This page updates as staff move your order along on the <a href="../kaunter/">counter screen</a> and the <a href="../dapur/">kitchen screen</a>.', 'Halaman ini berubah bila staf kemas kini pesanan di <a href="../kaunter/">skrin kaunter</a> dan <a href="../dapur/">skrin dapur</a>.'],
    again: ['Order more', 'Pesan lagi'],
    table: ['Table', 'Meja'],
    tableDemo: ['Demo table', 'Meja demo'],
    demoWord: ['demo', 'demo'],
    priceConfirmed: ['+ prices to confirm', '+ harga disahkan'],
    home: ['Nasi Dulang Daun Pisang, home page', 'Nasi Dulang Daun Pisang, laman utama'],
    // shared by the counter and kitchen screens
    estTotal: ['Bill total', 'Jumlah bil'],
    kLinePrice: ['Price (RM)', 'Harga (RM)'],
    kWeighed: ['Weighed price (RM)', 'Harga selepas timbang (RM)'],
    kBillErr: ['Enter a price for every line.', 'Masukkan harga untuk setiap baris.'],
    kSizeNote: ['by weight', 'ikut berat'],
    kWeigh: ['by weight, weigh first', 'ikut berat, timbang dulu'],
    kNote: ['Note', 'Nota'],
    kJust: ['just now', 'baru tadi'],
    kMinAgo: ['min ago', 'min lalu'],
    fAll: ['All', 'Semua'],
    filter: ['Filter', 'Tapis'],
    kSample: ['Add a sample order', 'Tambah pesanan contoh'],
    kClear: ['Clear demo', 'Kosongkan demo'],
    byPhone: ['paid on phone', 'dibayar di telefon'],
    byCounter: ['paid at counter', 'dibayar di kaunter'],
    // counter
    counter: ['Counter screen', 'Skrin kaunter'],
    cStrip: ['<b>Demo:</b> orders are kept on this device only. The real version syncs to every phone and tablet in the shop. No payment is taken.', '<b>Demo:</b> pesanan disimpan dalam peranti ini sahaja. Versi sebenar disegerakkan ke semua telefon dan tablet kedai. Tiada bayaran diambil.'],
    cTitle: ['Orders to pay', 'Pesanan untuk dibayar'],
    cIntro: ['Orders from the tables land here first. Weigh the squid and fish, enter the prices and send the bill to the customer\'s phone. When they pay on their phone, or here at the counter, the order goes to the <a href="../dapur/">kitchen screen</a>. To try it, open <a href="../meja/?meja=5">the table 5 page</a> in another tab and place an order.', 'Pesanan dari meja masuk ke sini dulu. Timbang sotong dan ikan, masukkan harga dan hantar bil ke telefon pelanggan. Bila mereka bayar di telefon, atau di kaunter, pesanan terus masuk ke <a href="../dapur/">skrin dapur</a>. Untuk cuba, buka <a href="../meja/?meja=5">halaman meja 5</a> dalam tab lain dan buat pesanan.'],
    fToPay: ['To pay', 'Belum bayar'],
    fPaid: ['Paid', 'Dibayar'],
    cEmpty: ['No orders here yet. Orders from the table page appear here straight away.', 'Belum ada pesanan. Pesanan dari halaman meja muncul di sini serta-merta.'],
    cToPay: ['to pay', 'belum bayar'],
    c_harga: ['Needs prices', 'Perlu harga'],
    c_bil: ['Waiting for payment', 'Menunggu bayaran'],
    c_paid: ['Paid, in the kitchen', 'Dibayar, di dapur'],
    c_siap: ['Paid and served', 'Dibayar dan dihidang'],
    cBillTitle: ['Enter the bill', 'Masukkan bil'],
    cSendBill: ['Send bill to the table', 'Hantar bil ke meja'],
    cPaidBtn: ['Paid at counter', 'Dibayar di kaunter'],
    cWaitPhone: ['The customer can pay on their phone, or here.', 'Pelanggan boleh bayar di telefon, atau di sini.'],
    // kitchen
    kitchen: ['Kitchen screen', 'Skrin dapur'],
    kStrip: ['<b>Demo:</b> orders are kept on this device only. The real version syncs to every phone and tablet in the shop.', '<b>Demo:</b> pesanan disimpan dalam peranti ini sahaja. Versi sebenar disegerakkan ke semua telefon dan tablet kedai.'],
    kTitle: ['Paid orders to cook', 'Pesanan dibayar untuk dimasak'],
    kIntro: ['Only paid orders reach this screen, so the kitchen never cooks an unpaid order. Start preparing, then mark it served. Orders are priced and paid on the <a href="../kaunter/">counter screen</a> or on the customer\'s phone.', 'Hanya pesanan yang sudah dibayar masuk ke skrin ini, jadi dapur tak masak pesanan yang belum bayar. Mula sediakan, kemudian tanda sudah dihidang. Pesanan dikira dan dibayar di <a href="../kaunter/">skrin kaunter</a> atau di telefon pelanggan.'],
    fActive: ['To cook', 'Untuk dimasak'],
    fServed: ['Served', 'Dihidang'],
    kEmpty: ['No paid orders yet. An order appears here as soon as it is paid.', 'Belum ada pesanan dibayar. Pesanan muncul di sini sebaik sahaja dibayar.'],
    kNew: ['new', 'baru'],
    k_baru: ['New, paid', 'Baru, dibayar'],
    k_masak: ['Preparing', 'Sedang disediakan'],
    k_siap: ['Served', 'Sudah dihidang'],
    kStart: ['Start preparing', 'Mula sediakan'],
    kServe: ['Mark as served', 'Tanda sudah dihidang'],
    // QR cards
    qrTitle: ['Table QR cards', 'Kad QR untuk meja'],
    qrIntro: ['Sample cards for each table. Scan any code with a phone camera to order from that table, then follow the order on the <a href="../kaunter/">counter screen</a>, where it is weighed, billed and paid, and on the <a href="../dapur/">kitchen screen</a>, which only gets it once it is paid.', 'Contoh kad untuk setiap meja. Imbas mana-mana kod dengan kamera telefon untuk pesan dari meja itu, kemudian ikut pesanan di <a href="../kaunter/">skrin kaunter</a>, tempat ia ditimbang, dibilkan dan dibayar, dan di <a href="../dapur/">skrin dapur</a>, yang hanya terima pesanan bila sudah dibayar.'],
    qrPrint: ['Print cards', 'Cetak kad'],
    qrOpen1: ['Open table 1', 'Buka meja 1'],
    qrCta: ['Scan to order from your table', 'Imbas untuk pesan dari meja'],
    qrDemo: ['Demo · order, pay, then the kitchen cooks', 'Demo · pesan, bayar, baru dapur masak'],
    qrAria: ['QR code for table', 'Kod QR untuk meja']
  };
  let lang = 'en';
  try { lang = localStorage.getItem(KEY) === 'ms' ? 'ms' : 'en'; } catch {}
  const t = k => (D[k] ? D[k][lang === 'ms' ? 1 : 0] : k);
  function apply() {
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-i18n]').forEach(el => { el.innerHTML = t(el.dataset.i18n); });
    document.querySelectorAll('[data-i18n-ph]').forEach(el => { el.placeholder = t(el.dataset.i18nPh); });
    document.querySelectorAll('[data-i18n-aria]').forEach(el => { el.setAttribute('aria-label', (t(el.dataset.i18nAria) + ' ' + (el.dataset.i18nSuffix || '')).trim()); });
    document.querySelectorAll('.lang-btn').forEach(b => {
      b.textContent = lang === 'ms' ? 'English' : 'Bahasa Melayu';
      b.setAttribute('lang', lang === 'ms' ? 'en' : 'ms');
      b.setAttribute('aria-label', lang === 'ms' ? 'Switch to English' : 'Tukar ke Bahasa Melayu');
    });
  }
  function set(l) {
    lang = l === 'ms' ? 'ms' : 'en';
    try { localStorage.setItem(KEY, lang); } catch {}
    apply();
    document.dispatchEvent(new CustomEvent('langchange'));
  }
  window.NDP = { t, apply, set, get lang() { return lang; } };
  document.addEventListener('click', e => { if (e.target.closest('.lang-btn')) set(lang === 'ms' ? 'en' : 'ms'); });
  apply();
})();
