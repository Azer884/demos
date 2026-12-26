(() => {
  // English by default; the language button switches every text to Bahasa Melayu and back, and remembers the choice.
  const KEY = 'ndp-lang';
  const D = {
    demoStrip: ['<b>Demo:</b> no real payment, and no order is sent to the shop.', '<b>Demo:</b> tiada bayaran sebenar dan tiada pesanan dihantar ke kedai.'],
    kicker: ['Scan, choose, pay at your table', 'Imbas, pilih, bayar di meja'],
    orderFrom: ['Order from table', 'Pesan dari meja'],
    menuIntro: ['Pick your dulang sets and dishes. Your order goes straight to the kitchen once you pay.', 'Pilih set dulang dan lauk. Pesanan terus masuk ke dapur selepas bayaran.'],
    menuNote: ['Prices show RM –– until the shop sends its menu. Squid and fish are priced by size: staff confirm the size and price at your table.', 'Harga RM –– akan diisi bila kedai hantar menu. Sotong dan ikan ikut saiz: staf sahkan saiz dan harga di meja.'],
    needJs: ['This page needs JavaScript.', 'Halaman ini perlukan JavaScript.'],
    groupSets: ['Dulang sets', 'Set dulang'],
    groupMore: ['Dishes and drinks', 'Lauk dan minuman'],
    d_dulang: ['Rice on banana leaf with three sambals, masak lemak and ulam.', 'Nasi atas daun pisang dengan tiga sambal, masak lemak dan ulam.'],
    d_sotong: ['Grilled squid, the standout in reviews.', 'Sotong bakar, paling banyak dipuji dalam review.'],
    d_tepung: ['Battered fried squid.', 'Sotong goreng bersalut tepung.'],
    d_tilapia: ['A favourite in the reviews.', 'Antara kegemaran pelanggan.'],
    d_ganja: ['A rice dish many reviewers order.', 'Hidangan nasi yang ramai pesan.'],
    d_shake: ['The drink reviewers mention.', 'Minuman yang selalu disebut.'],
    bySize: ['Price by size', 'Harga ikut saiz'],
    bySizeShort: ['by size', 'ikut saiz'],
    howMany: ['how many', 'berapa'],
    oneLess: ['One less', 'Kurang satu'],
    oneMore: ['One more', 'Tambah satu'],
    items: ['items', 'item'],
    item: ['item', 'item'],
    viewOrder: ['View order', 'Lihat pesanan'],
    addMore: ['← Add more', '← Tambah lagi'],
    yourOrder: ['Your order', 'Pesanan anda'],
    total: ['Total', 'Jumlah'],
    helpSize: ['Squid and fish are priced by size: staff come to your table to confirm the size and price before cooking.', 'Sotong dan ikan ikut saiz: staf datang ke meja untuk sahkan saiz dan harga sebelum dimasak.'],
    helpPay: ['Pay now, and your order goes straight to the kitchen.', 'Bayar sekarang, dan pesanan terus masuk ke dapur.'],
    noteLabel: ['Note for the kitchen, if any', 'Nota untuk dapur (jika ada)'],
    notePh: ['Less spicy, extra ulam', 'Kurang pedas, tambah ulam'],
    toPay: ['Continue to payment', 'Teruskan ke bayaran'],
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
    paying: ['Processing (demo)…', 'Memproses (demo)…'],
    received: ['Order received', 'Pesanan diterima'],
    doneIntro: ['Order <b>{id}</b> for table <b>{table}</b> is in the kitchen.', 'Pesanan <b>{id}</b> untuk meja <b>{table}</b> sudah masuk ke dapur.'],
    demoDone: ['<b>Demo: no real payment.</b> This is a sample of the screen after a successful payment.', '<b>Demo: tiada bayaran sebenar.</b> Ini skrin contoh selepas bayaran berjaya.'],
    orderStatus: ['Order status', 'Status pesanan'],
    s_baru: ['Received', 'Diterima'],
    s_masak: ['Being prepared', 'Sedang disediakan'],
    s_siap: ['Served', 'Sudah dihidang'],
    trackHelp: ['This status changes when the kitchen updates your order on the <a href="../dapur/">kitchen screen</a>.', 'Status di sini berubah bila dapur kemas kini pesanan di <a href="../dapur/">skrin dapur</a>.'],
    again: ['Order more', 'Pesan lagi'],
    table: ['Table', 'Meja'],
    tableDemo: ['Demo table', 'Meja demo'],
    demoWord: ['demo', 'demo'],
    priceConfirmed: ['+ prices to confirm', '+ harga disahkan'],
    home: ['Nasi Dulang Daun Pisang, home page', 'Nasi Dulang Daun Pisang, laman utama'],
    // kitchen
    kitchen: ['Kitchen screen', 'Skrin dapur'],
    kStrip: ['<b>Demo:</b> orders are kept on this device only. The real version syncs to every phone and tablet in the shop.', '<b>Demo:</b> pesanan disimpan dalam peranti ini sahaja. Versi sebenar disegerakkan ke semua telefon dan tablet kedai.'],
    kTitle: ['Incoming orders', 'Pesanan masuk'],
    kIntro: ['Tap the button on each order to change its status. Customers see the same status on their phone. To try it, open <a href="../meja/?meja=5">the table 5 page</a> in another tab and place an order.', 'Tekan butang pada setiap pesanan untuk tukar status. Pelanggan nampak status yang sama di telefon mereka. Untuk cuba, buka <a href="../meja/?meja=5">halaman meja 5</a> dalam tab lain dan buat pesanan.'],
    fActive: ['Active', 'Aktif'],
    fServed: ['Served', 'Sudah dihidang'],
    fAll: ['All', 'Semua'],
    filter: ['Filter', 'Tapis'],
    kEmpty: ['No orders yet. Orders from the table page appear here straight away.', 'Belum ada pesanan. Pesanan dari halaman meja muncul di sini serta-merta.'],
    kSample: ['Add a sample order', 'Tambah pesanan contoh'],
    kClear: ['Clear demo', 'Kosongkan demo'],
    kNew: ['new', 'baru'],
    kStart: ['Start preparing', 'Mula sediakan'],
    kServe: ['Mark as served', 'Tanda sudah dihidang'],
    kSizeNote: ['by size, confirm at the table', 'ikut saiz, sahkan di meja'],
    kNote: ['Note', 'Nota'],
    kPaid: ['paid (demo)', 'dibayar (demo)'],
    kJust: ['just now', 'baru tadi'],
    kMinAgo: ['min ago', 'min lalu'],
    kCard: ['Card', 'Kad'],
    // QR cards
    qrTitle: ['Table QR cards', 'Kad QR untuk meja'],
    qrIntro: ['Sample cards for each table. Scan any code with a phone camera to try ordering from that table, then watch the order arrive on the <a href="../dapur/">kitchen screen</a>.', 'Contoh kad yang diletak di setiap meja. Imbas mana-mana kod dengan kamera telefon untuk cuba pesan dari meja itu, kemudian lihat pesanan masuk di <a href="../dapur/">skrin dapur</a>.'],
    qrPrint: ['Print cards', 'Cetak kad'],
    qrOpen1: ['Open table 1', 'Buka meja 1'],
    qrCta: ['Scan to order and pay at your table', 'Imbas untuk pesan dan bayar di meja'],
    qrDemo: ['Demo: no real payment', 'Demo: tiada bayaran sebenar'],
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
