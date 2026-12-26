(() => {
  // English by default; the language button switches every text to Bahasa Melayu and back, and remembers the choice.
  const KEY = 'ndp-lang';
  const D = {
    demoStrip: ['<b>Demo:</b> no order is sent to the shop. You pay at the cashier after your meal.', '<b>Demo:</b> tiada pesanan dihantar ke kedai. Bayar di kaunter selepas makan.'],
    kicker: ['Scan, order, pay at the cashier', 'Imbas, pesan, bayar di kaunter'],
    orderFrom: ['Order from table', 'Pesan dari meja'],
    menuIntro: ['Pick your dulang sets and dishes, then send the order to the kitchen. You pay at the cashier after your meal.', 'Pilih set dulang dan lauk, kemudian hantar pesanan ke dapur. Bayar di kaunter selepas makan.'],
    menuNote: ['Prices show RM –– until the shop sends its menu. Squid and fish are priced by weight: the kitchen weighs them and adds the price to your bill.', 'Harga RM –– akan diisi bila kedai hantar menu. Sotong dan ikan ikut berat: dapur timbang dan masukkan harga ke dalam bil anda.'],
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
    helpSize: ['Squid and fish are priced by weight. The kitchen weighs them and adds the price to your bill.', 'Sotong dan ikan ikut berat. Dapur akan timbang dan masukkan harga ke dalam bil anda.'],
    helpPay: ['No payment now. You pay at the cashier after your meal.', 'Tiada bayaran sekarang. Bayar di kaunter selepas makan.'],
    noteLabel: ['Note for the kitchen, if any', 'Nota untuk dapur (jika ada)'],
    notePh: ['Less spicy, extra ulam', 'Kurang pedas, tambah ulam'],
    toPay: ['Send order to kitchen', 'Hantar pesanan ke dapur'],
    backOrder: ['← Your order', '← Pesanan'],
    pay: ['Pay', 'Bayar'],
    demoPay: ['<b>Demo: no real payment.</b> No money is taken. The real version connects to the payment provider the shop chooses.', '<b>Demo: tiada bayaran sebenar.</b> Tiada wang ditolak. Versi sebenar disambung ke penyedia bayaran yang kedai pilih.'],
    amountDue: ['Amount to pay', 'Jumlah perlu dibayar'],
    payMethod: ['Payment method', 'Cara bayaran'],
    dnSub: ['Scan with any banking or e-wallet app', 'Imbas dengan mana-mana app bank atau e-dompet'],
    fpxSub: ['Online banking', 'Perbankan dalam talian'],
    card: ['Debit or credit card', 'Kad debit atau kredit'],
    cardSub: ['Visa or Mastercard', 'Visa atau Mastercard'],
    dnPanel: ['In the real version, a DuitNow QR for this amount appears here. This is only a sample, not a real QR.', 'Dalam versi sebenar, QR DuitNow untuk jumlah ini muncul di sini. Ini contoh sahaja, bukan QR sebenar.'],
    fpxPanel: ['In the real version, you pick your bank and sign in on your bank\'s own page. This demo opens no bank.', 'Dalam versi sebenar, anda pilih bank dan log masuk di halaman bank sendiri. Demo ini tidak buka mana-mana bank.'],
    cardPanel: ['In the real version, card details are entered on the payment provider\'s secure page. This demo asks for no card details.', 'Dalam versi sebenar, butiran kad diisi di halaman selamat penyedia bayaran. Demo ini tidak minta butiran kad.'],
    payBtn: ['Pay (demo)', 'Bayar (demo)'],
    paying: ['Sending…', 'Menghantar…'],
    received: ['Order sent to the kitchen', 'Pesanan dihantar ke dapur'],
    doneIntro: ['Order <b>{id}</b> for table <b>{table}</b> is in the kitchen.', 'Pesanan <b>{id}</b> untuk meja <b>{table}</b> sudah masuk ke dapur.'],
    demoDone: ['<b>Demo: no real payment.</b> This is a sample of the screen after a successful payment.', '<b>Demo: tiada bayaran sebenar.</b> Ini skrin contoh selepas bayaran berjaya.'],
    orderStatus: ['Order status', 'Status pesanan'],
    s_baru: ['Received', 'Diterima'],
    s_masak: ['Being prepared', 'Sedang disediakan'],
    s_siap: ['Served', 'Sudah dihidang'],
    trackHelp: ['This status changes when staff update your order on the <a href="../dapur/">kitchen screen</a>.', 'Status di sini berubah bila staf kemas kini pesanan di <a href="../dapur/">skrin dapur</a>.'],
    again: ['Order more', 'Pesan lagi'],
    table: ['Table', 'Meja'],
    tableDemo: ['Demo table', 'Meja demo'],
    demoWord: ['demo', 'demo'],
    priceConfirmed: ['+ prices to confirm', '+ harga disahkan'],
    home: ['Nasi Dulang Daun Pisang, home page', 'Nasi Dulang Daun Pisang, laman utama'],
    payLater: ['<b>Pay at the cashier after your meal.</b> Squid and fish are weighed in the kitchen, so your bill is ready when you finish.', '<b>Bayar di kaunter selepas makan.</b> Sotong dan ikan ditimbang di dapur, jadi bil anda siap bila anda habis makan.'],
    s_bil: ['Bill ready', 'Bil siap'],
    s_bayar: ['Paid at cashier', 'Dibayar di kaunter'],
    billTotal: ['Your bill', 'Bil anda'],
    billAtCashier: ['Show order {id} at the cashier.', 'Tunjuk pesanan {id} di kaunter.'],
    estTotal: ['Bill total', 'Jumlah bil'],
    atCashier: ['Weighed and priced by the kitchen, paid at the cashier', 'Ditimbang dan dikira oleh dapur, dibayar di kaunter'],
    kBillTitle: ['Enter the bill', 'Masukkan bil'],
    kLinePrice: ['Price (RM)', 'Harga (RM)'],
    kWeighed: ['Weighed price (RM)', 'Harga selepas timbang (RM)'],
    kBillReady: ['Bill ready', 'Bil siap'],
    kPaidBtn: ['Paid at cashier', 'Dibayar di kaunter'],
    kBillErr: ['Enter a price for every line.', 'Masukkan harga untuk setiap baris.'],
    kUnpaid: ['not paid yet', 'belum dibayar'],
    // kitchen
    kitchen: ['Kitchen screen', 'Skrin dapur'],
    kStrip: ['<b>Demo:</b> orders are kept on this device only. The real version syncs to every phone and tablet in the shop. No payment is taken.', '<b>Demo:</b> pesanan disimpan dalam peranti ini sahaja. Versi sebenar disegerakkan ke semua telefon dan tablet kedai. Tiada bayaran diambil.'],
    kTitle: ['Incoming orders', 'Pesanan masuk'],
    kIntro: ['Move each order along: start preparing, mark served, weigh the squid and fish and enter the prices, then mark the bill ready and paid at the cashier. To try it, open <a href="../meja/?meja=5">the table 5 page</a> in another tab and place an order.', 'Gerakkan setiap pesanan: mula sediakan, tanda sudah dihidang, timbang sotong dan ikan dan masukkan harga, kemudian tanda bil siap dan dibayar di kaunter. Untuk cuba, buka <a href="../meja/?meja=5">halaman meja 5</a> dalam tab lain dan buat pesanan.'],
    fActive: ['Active', 'Aktif'],
    fServed: ['Paid', 'Dibayar'],
    fAll: ['All', 'Semua'],
    filter: ['Filter', 'Tapis'],
    kEmpty: ['No orders yet. Orders from the table page appear here straight away.', 'Belum ada pesanan. Pesanan dari halaman meja muncul di sini serta-merta.'],
    kSample: ['Add a sample order', 'Tambah pesanan contoh'],
    kClear: ['Clear demo', 'Kosongkan demo'],
    kNew: ['new', 'baru'],
    kStart: ['Start preparing', 'Mula sediakan'],
    kServe: ['Mark as served', 'Tanda sudah dihidang'],
    kSizeNote: ['by weight', 'ikut berat'],
    kWeigh: ['by weight, weigh first', 'ikut berat, timbang dulu'],
    kNote: ['Note', 'Nota'],
    kPaid: ['paid at cashier', 'dibayar di kaunter'],
    kJust: ['just now', 'baru tadi'],
    kMinAgo: ['min ago', 'min lalu'],
    kCard: ['Card', 'Kad'],
    // QR cards
    qrTitle: ['Table QR cards', 'Kad QR untuk meja'],
    qrIntro: ['Sample cards for each table. Scan any code with a phone camera to try ordering from that table, then follow the order on the <a href="../dapur/">kitchen screen</a> until it is weighed, billed and paid at the cashier.', 'Contoh kad untuk setiap meja. Imbas mana-mana kod dengan kamera telefon untuk cuba pesan dari meja itu, kemudian ikut pesanan di <a href="../dapur/">skrin dapur</a> sehingga ditimbang, dibilkan dan dibayar di kaunter.'],
    qrPrint: ['Print cards', 'Cetak kad'],
    qrOpen1: ['Open table 1', 'Buka meja 1'],
    qrCta: ['Scan to order from your table', 'Imbas untuk pesan dari meja'],
    qrDemo: ['Demo · pay at the cashier after your meal', 'Demo · bayar di kaunter selepas makan'],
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
