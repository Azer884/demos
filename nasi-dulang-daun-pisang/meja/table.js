(() => {
  // Demo table ordering. Orders are kept in this browser's localStorage; nothing is sent anywhere.
  document.documentElement.classList.remove('no-js');
  const KEY = 'ndp-demo-orders';
  // price: number in RM once the shop confirms it, null while unknown, 'size' for seafood priced by size
  const MENU = [
    { group: 'Set dulang', items: [
      { id: 'dulang', name: 'Nasi dulang', desc: 'Nasi atas daun pisang dengan tiga sambal, masak lemak dan ulam.', price: null },
      { id: 'dulang-sotong', name: 'Nasi dulang sotong bakar', desc: 'Sotong bakar, paling banyak dipuji dalam review.', price: 'size' }
    ] },
    { group: 'Lauk dan minuman', items: [
      { id: 'sotong-tepung', name: 'Sotong goreng tepung', desc: 'Sotong goreng bersalut tepung.', price: 'size' },
      { id: 'tilapia', name: 'Ikan tilapia', desc: 'Antara kegemaran pelanggan.', price: 'size' },
      { id: 'ganja', name: 'Nasi ganja', desc: 'Hidangan nasi yang ramai pesan.', price: null },
      { id: 'shake', name: 'Coconut shake', desc: 'Minuman yang selalu disebut.', price: null }
    ] }
  ];
  const ITEMS = MENU.flatMap(g => g.items);
  const qty = {};
  const rm = n => 'RM' + n.toFixed(2);
  const $ = id => document.getElementById(id);
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const raw = new URLSearchParams(location.search).get('meja') || '';
  const table = /^[A-Za-z0-9-]{1,6}$/.test(raw) ? raw.toUpperCase() : 'Demo';
  $('table-tag').textContent = table === 'Demo' ? 'Meja demo' : 'Meja ' + table;
  $('table-num').textContent = table === 'Demo' ? '(demo)' : table;

  const tag = it => it.price === 'size' ? 'Harga ikut saiz' : typeof it.price === 'number' ? rm(it.price) : 'RM ––';
  $('t-menu').innerHTML = MENU.map(g => `<div class="shop-group"><h3>${g.group}</h3><ul>${g.items.map(it => `
    <li class="shop-item" data-id="${it.id}">
      <span class="si-text"><b>${it.name}</b><small>${it.desc}</small><span class="price${it.price === 'size' ? ' size' : ''}${typeof it.price === 'number' ? ' known' : ''}">${tag(it)}</span></span>
      <span class="stepper" role="group" aria-label="${it.name}, berapa">
        <button type="button" class="st-minus" aria-label="Kurang satu ${it.name}" disabled>−</button>
        <output aria-live="polite">0</output>
        <button type="button" class="st-plus" aria-label="Tambah satu ${it.name}">+</button>
      </span>
    </li>`).join('')}</ul></div>`).join('');

  function totals() {
    const chosen = ITEMS.filter(it => qty[it.id] > 0);
    const known = chosen.filter(it => typeof it.price === 'number');
    return { chosen, n: chosen.reduce((a, it) => a + qty[it.id], 0), sum: known.reduce((a, it) => a + it.price * qty[it.id], 0),
      open: chosen.length - known.length, known: known.length, size: chosen.some(it => it.price === 'size') };
  }
  const sumText = t => t.open ? (t.known ? rm(t.sum) + ' + harga disahkan' : 'RM –– (demo)') : rm(t.sum);

  function render() {
    const t = totals();
    document.querySelectorAll('.shop-item').forEach(li => {
      const q = qty[li.dataset.id] || 0;
      li.querySelector('output').textContent = q;
      li.querySelector('.st-minus').disabled = q === 0;
      li.classList.toggle('picked', q > 0);
    });
    $('t-lines').innerHTML = t.chosen.map(it => `<li><span>${qty[it.id]} × ${it.name}</span><span>${typeof it.price === 'number' ? rm(it.price * qty[it.id]) : it.price === 'size' ? 'ikut saiz' : 'RM ––'}</span></li>`).join('');
    $('t-sum').textContent = $('p-sum').textContent = sumText(t);
    $('t-help').textContent = t.size ? 'Sotong dan ikan ikut saiz: staf datang ke meja untuk sahkan saiz dan harga sebelum dimasak.' : 'Bayar sekarang, dan pesanan terus masuk ke dapur.';
    $('t-count').textContent = t.n + ' item';
    $('t-bar').hidden = !(t.n > 0 && current === 'menu');
  }
  $('t-menu').addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    const id = b.closest('.shop-item').dataset.id;
    qty[id] = Math.max(0, Math.min(30, (qty[id] || 0) + (b.classList.contains('st-plus') ? 1 : -1)));
    render();
  });

  let current = 'menu';
  function go(v) {
    if ((v === 'cart' || v === 'pay') && totals().n === 0) v = 'menu';
    current = v;
    document.querySelectorAll('.view').forEach(s => { s.hidden = s.id !== 'v-' + v; });
    window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
    const h = document.querySelector('#v-' + v + ' h1'); if (h && v !== 'menu') h.focus({ preventScroll: true });
    render();
  }
  document.addEventListener('click', e => { const g = e.target.closest('[data-go]'); if (g) go(g.dataset.go); });
  $('t-bar').addEventListener('click', e => { e.preventDefault(); go('cart'); });

  document.querySelectorAll('input[name=pay]').forEach(r => r.addEventListener('change', () => {
    ['duitnow', 'fpx', 'card'].forEach(k => { $('pp-' + k).hidden = k !== r.value || !r.checked; });
  }));

  const load = () => { try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch { return []; } };
  const save = list => { try { localStorage.setItem(KEY, JSON.stringify(list)); } catch {} };
  let lastId = null;

  const payBtn = $('pay-btn');
  payBtn.addEventListener('click', () => {
    const t = totals(); if (!t.n) return go('menu');
    payBtn.disabled = true; payBtn.textContent = 'Memproses (demo)…';
    setTimeout(() => {
      const list = load();
      const id = 'A' + String(100 + (list.length % 900) + 1);
      const method = (document.querySelector('input[name=pay]:checked') || {}).value;
      list.push({ id, table, at: Date.now(), status: 'baru', method, note: $('t-note').value.trim(), total: sumText(t),
        items: t.chosen.map(it => ({ name: it.name, qty: qty[it.id], size: it.price === 'size' })) });
      save(list);
      lastId = id;
      $('d-id').textContent = '#' + id; $('d-table').textContent = table === 'Demo' ? 'demo' : table;
      payBtn.disabled = false; payBtn.textContent = 'Bayar (demo)';
      ITEMS.forEach(it => { qty[it.id] = 0; }); $('t-note').value = '';
      track(); go('done');
    }, reduce ? 200 : 1400);
  });

  const ORDER = ['baru', 'masak', 'siap'];
  function track() {
    const o = load().find(x => x.id === lastId); if (!o) return;
    const at = ORDER.indexOf(o.status);
    $('d-track').querySelectorAll('li').forEach((li, i) => { li.classList.toggle('done', i <= at); li.classList.toggle('now', i === at); });
  }
  addEventListener('storage', e => { if (e.key === KEY) track(); });
  setInterval(track, 2500);
  $('again').addEventListener('click', () => go('menu'));
  render();
})();
