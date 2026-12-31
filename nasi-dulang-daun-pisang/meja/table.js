(() => {
  // Demo table ordering: order, pay (on the phone or at the counter), and only then does the kitchen get it.
  // Orders are kept in this browser's localStorage; nothing is sent anywhere and no payment is taken.
  // Status: harga (counter prices the by-weight items) -> bil (bill ready, waiting for payment) -> baru (paid, new in the kitchen) -> masak -> siap
  document.documentElement.classList.remove('no-js');
  const t = k => window.NDP.t(k);
  const KEY = 'ndp-demo-orders-v3';
  // price: number in RM once the shop confirms it, null while unknown, 'size' for seafood priced by weight
  const MENU = [
    { group: 'groupSets', items: [
      { id: 'dulang', name: 'Nasi dulang', desc: 'd_dulang', price: null },
      { id: 'dulang-sotong', name: 'Nasi dulang sotong bakar', desc: 'd_sotong', price: 'size' }
    ] },
    { group: 'groupMore', items: [
      { id: 'sotong-tepung', name: 'Sotong goreng tepung', desc: 'd_tepung', price: 'size' },
      { id: 'tilapia', name: 'Ikan tilapia', desc: 'd_tilapia', price: 'size' },
      { id: 'ganja', name: 'Nasi ganja', desc: 'd_ganja', price: null },
      { id: 'shake', name: 'Coconut shake', desc: 'd_shake', price: null }
    ] }
  ];
  const ITEMS = MENU.flatMap(g => g.items);
  const qty = {};
  const rm = n => 'RM' + Number(n).toFixed(2);
  const $ = id => document.getElementById(id);
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const raw = new URLSearchParams(location.search).get('meja') || '';
  const table = /^[A-Za-z0-9-]{1,6}$/.test(raw) ? raw.toUpperCase() : null;
  let current = 'menu', lastId = null;
  // Remember this table's latest order, so a reload or a trip to another page comes back to it until it is served
  const LAST = 'ndp-demo-last-' + (table || 'Demo');

  function drawMenu() {
    const tag = it => it.price === 'size' ? t('bySize') : typeof it.price === 'number' ? rm(it.price) : 'RM ––';
    $('t-menu').innerHTML = MENU.map(g => `<div class="shop-group"><h3>${t(g.group)}</h3><ul>${g.items.map(it => `
      <li class="shop-item" data-id="${it.id}">
        <span class="si-text"><b>${it.name}</b><small>${t(it.desc)}</small><span class="price${it.price === 'size' ? ' size' : ''}${typeof it.price === 'number' ? ' known' : ''}">${tag(it)}</span></span>
        <span class="stepper" role="group" aria-label="${it.name}, ${t('howMany')}">
          <button type="button" class="st-minus" aria-label="${t('oneLess')} ${it.name}" disabled>−</button>
          <output aria-live="polite">0</output>
          <button type="button" class="st-plus" aria-label="${t('oneMore')} ${it.name}">+</button>
        </span>
      </li>`).join('')}</ul></div>`).join('');
  }
  function labels() {
    $('table-tag').textContent = table ? t('table') + ' ' + table : t('tableDemo');
    $('table-num').textContent = table || '(' + t('demoWord') + ')';
  }
  function totals() {
    const chosen = ITEMS.filter(it => qty[it.id] > 0);
    const known = chosen.filter(it => typeof it.price === 'number');
    return { chosen, n: chosen.reduce((a, it) => a + qty[it.id], 0), sum: known.reduce((a, it) => a + it.price * qty[it.id], 0),
      open: chosen.length - known.length, known: known.length, size: chosen.some(it => it.price === 'size') };
  }
  const sumText = tt => tt.open ? (tt.known ? rm(tt.sum) + ' ' + t('priceConfirmed') : 'RM –– (' + t('demoWord') + ')') : rm(tt.sum);

  function render() {
    const tt = totals();
    document.querySelectorAll('.shop-item').forEach(li => {
      const q = qty[li.dataset.id] || 0;
      li.querySelector('output').textContent = q;
      li.querySelector('.st-minus').disabled = q === 0;
      li.classList.toggle('picked', q > 0);
    });
    $('t-lines').innerHTML = tt.chosen.map(it => `<li><span>${qty[it.id]} × ${it.name}</span><span>${typeof it.price === 'number' ? rm(it.price * qty[it.id]) : it.price === 'size' ? t('bySizeShort') : 'RM ––'}</span></li>`).join('');
    $('t-sum').textContent = sumText(tt);
    $('t-help').textContent = tt.size ? t('helpSize') : t('helpPay');
    $('t-count').textContent = tt.n + ' ' + (tt.n === 1 ? t('item') : t('items'));
    $('t-bar').hidden = !(tt.n > 0 && current === 'menu');
  }
  $('t-menu').addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    const id = b.closest('.shop-item').dataset.id;
    qty[id] = Math.max(0, Math.min(30, (qty[id] || 0) + (b.classList.contains('st-plus') ? 1 : -1)));
    render();
  });

  function go(v) {
    if (v === 'cart' && totals().n === 0) v = 'menu';
    current = v;
    document.querySelectorAll('.view').forEach(s => { s.hidden = s.id !== 'v-' + v; });
    window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
    const h = document.querySelector('#v-' + v + ' h1'); if (h && v !== 'menu') h.focus({ preventScroll: true });
    render();
  }
  document.addEventListener('click', e => { const g = e.target.closest('[data-go]'); if (g) go(g.dataset.go); });
  $('t-bar').addEventListener('click', e => { e.preventDefault(); go('cart'); });

  const load = () => { try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch { return []; } };
  const save = list => { try { localStorage.setItem(KEY, JSON.stringify(list)); } catch {} };
  const nextId = list => 'A' + String(101 + list.reduce((m, o) => Math.max(m, parseInt(String(o.id).slice(1), 10) - 100 || 0), 0));

  const sendBtn = $('send-btn');
  sendBtn.addEventListener('click', () => {
    const tt = totals(); if (!tt.n) return go('menu');
    sendBtn.disabled = true; sendBtn.textContent = t('paying');
    setTimeout(() => {
      const list = load();
      const id = nextId(list);
      const items = tt.chosen.map(it => ({ name: it.name, qty: qty[it.id], size: it.price === 'size', price: typeof it.price === 'number' ? it.price * qty[it.id] : null }));
      // Every price known: the bill is ready at once. Otherwise the counter weighs and prices it first.
      const allKnown = items.every(i => typeof i.price === 'number');
      list.push({ id, table: table || 'Demo', at: Date.now(), status: allKnown ? 'bil' : 'harga', note: $('t-note').value.trim(), items,
        bill: allKnown ? Math.round(items.reduce((a, i) => a + i.price, 0) * 100) / 100 : null, paidBy: null });
      save(list);
      lastId = id; try { localStorage.setItem(LAST, id); } catch {}
      sendBtn.disabled = false; sendBtn.textContent = t('toPay');
      ITEMS.forEach(it => { qty[it.id] = 0; }); $('t-note').value = '';
      track(true); go('done');
    }, reduce ? 200 : 900);
  });

  // Done view: waiting for the bill, then pay, then follow the kitchen
  const ORDER = ['harga', 'bil', 'baru', 'masak', 'siap'];
  let lastSig = '';
  function panel() {
    const m = (document.querySelector('input[name="pm"]:checked') || {}).value;
    $('d-panel').textContent = t(m === 'fpx' ? 'fpxPanel' : m === 'card' ? 'cardPanel' : 'dnPanel');
  }
  function track(force) {
    const o = load().find(x => x.id === lastId); if (!o) return;
    const sig = JSON.stringify(o) + window.NDP.lang;
    if (!force && sig === lastSig) return;
    lastSig = sig;
    $('d-intro').innerHTML = t('doneIntro').replace('{id}', '#' + esc(o.id)).replace('{table}', esc(o.table === 'Demo' ? t('demoWord') : o.table));
    const at = Math.max(0, ORDER.indexOf(o.status));
    $('d-track').querySelectorAll('li').forEach((li, i) => { li.classList.toggle('done', i <= at); li.classList.toggle('now', i === at); });
    $('d-wait').hidden = o.status !== 'harga';
    $('d-wait').innerHTML = t(o.items.some(i => i.size) ? 'waitBill' : 'waitBillPlain');
    $('d-pay').hidden = o.status !== 'bil';
    $('d-paid').hidden = at < 2;
    if (o.status === 'bil') {
      $('d-bill-sum').textContent = rm(o.bill);
      $('d-lines').innerHTML = o.items.map(i => `<li><span>${i.qty} × ${esc(i.name)}</span><span>${rm(i.price)}</span></li>`).join('');
      $('pay-btn').textContent = t('payBtn').replace('{sum}', rm(o.bill));
      $('d-counter').innerHTML = t('orCounter').replace('{id}', '#' + esc(o.id));
      panel();
    }
    if (at >= 2) $('d-paid').innerHTML = t(o.paidBy === 'phone' ? 'paidPhone' : 'paidCounter');
  }
  document.querySelector('.pay-opts').addEventListener('change', panel);
  const payBtn = $('pay-btn');
  payBtn.addEventListener('click', () => {
    const list = load(); const o = list.find(x => x.id === lastId);
    if (!o || o.status !== 'bil') return track(true);
    payBtn.disabled = true; payBtn.textContent = t('payWait');
    setTimeout(() => {
      const l = load(); const x = l.find(y => y.id === lastId);
      if (x && x.status === 'bil') { x.status = 'baru'; x.paidBy = 'phone'; x.paidAt = Date.now(); save(l); }
      payBtn.disabled = false;
      track(true);
      $('done-title').focus({ preventScroll: true });
    }, reduce ? 200 : 1200);
  });
  addEventListener('storage', e => { if (e.key === KEY) track(); });
  setInterval(() => track(), 2500);
  $('again').addEventListener('click', () => go('menu'));
  document.addEventListener('langchange', () => { drawMenu(); labels(); track(true); render(); });
  drawMenu(); labels(); render();
  try {
    const keep = localStorage.getItem(LAST);
    const o = keep && load().find(x => x.id === keep);
    if (o && o.status !== 'siap') { lastId = keep; track(true); go('done'); }
  } catch {}
})();
