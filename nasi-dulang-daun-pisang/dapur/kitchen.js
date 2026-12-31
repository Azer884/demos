(() => {
  // Demo kitchen screen. Only paid orders appear here: paid on the customer's phone or at the counter.
  // Flow here: new (paid) -> preparing -> served. Kept in this browser's localStorage; the real version syncs across devices.
  document.documentElement.classList.remove('no-js');
  const t = k => window.NDP.t(k);
  const KEY = 'ndp-demo-orders-v3';
  const $ = id => document.getElementById(id);
  const NEXT = { baru: ['masak', 'kStart'], masak: ['siap', 'kServe'] };
  const PAID = ['baru', 'masak', 'siap'];
  let filter = 'aktif';
  const load = () => { try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch { return []; } };
  const save = l => { try { localStorage.setItem(KEY, JSON.stringify(l)); } catch {} };
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const ago = at => { const m = Math.max(0, Math.round((Date.now() - at) / 60000)); return m < 1 ? t('kJust') : m + ' ' + t('kMinAgo'); };

  let last = '', lastAt = 0;
  function render(force) {
    const all = load().filter(o => PAID.includes(o.status));
    const sig = JSON.stringify(all) + filter + window.NDP.lang;
    if (!force && sig === last && Date.now() - lastAt < 60000) return;
    last = sig; lastAt = Date.now();
    const list = all.filter(o => filter === 'semua' || (filter === 'siap' ? o.status === 'siap' : o.status !== 'siap'))
      .sort((a, b) => (a.status === 'siap') - (b.status === 'siap') || (a.paidAt || a.at) - (b.paidAt || b.at));
    $('k-count').textContent = all.filter(o => o.status === 'baru').length + ' ' + t('kNew');
    $('k-empty').hidden = list.length > 0;
    $('k-list').innerHTML = list.map(o => `
      <article class="k-card s-${esc(o.status)}">
        <header><span class="k-table">${t('table')} ${esc(o.table)}</span><span class="k-id">#${esc(o.id)}</span><span class="k-status">${t('k_' + o.status)}</span></header>
        <ul>${o.items.map(i => `<li><b>${i.qty} ×</b> ${esc(i.name)}</li>`).join('')}</ul>
        ${o.note ? `<p class="k-note">${t('kNote')}: ${esc(o.note)}</p>` : ''}
        <p class="k-meta">${ago(o.paidAt || o.at)} · ${t(o.paidBy === 'phone' ? 'byPhone' : 'byCounter')}</p>
        ${NEXT[o.status] ? `<button class="btn btn-main" type="button" data-id="${esc(o.id)}">${t(NEXT[o.status][1])}</button>` : ''}
      </article>`).join('');
  }
  $('k-list').addEventListener('click', e => {
    const b = e.target.closest('button[data-id]'); if (!b) return;
    const l = load(); const o = l.find(x => x.id === b.dataset.id);
    if (o && NEXT[o.status]) { o.status = NEXT[o.status][0]; save(l); }
    render(true);
  });
  document.querySelector('.k-filter').addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    filter = b.dataset.f;
    document.querySelectorAll('.k-filter button').forEach(x => x.classList.toggle('on', x === b));
    render(true);
  });
  $('k-sample').addEventListener('click', () => {
    const l = load();
    const id = 'A' + String(101 + l.reduce((m, o) => Math.max(m, parseInt(String(o.id).slice(1), 10) - 100 || 0), 0));
    l.push({ id, table: String(1 + Math.floor(Math.random() * 12)), at: Date.now(), paidAt: Date.now(), status: 'baru', note: '', paidBy: 'counter', bill: null,
      items: [{ name: 'Nasi dulang', qty: 2, size: false, price: null }, { name: 'Sotong goreng tepung', qty: 1, size: true, price: null }, { name: 'Coconut shake', qty: 2, size: false, price: null }] });
    save(l); render(true);
  });
  $('k-clear').addEventListener('click', () => { save(load().filter(o => !PAID.includes(o.status))); render(true); });
  addEventListener('storage', e => { if (e.key === KEY) render(true); });
  document.addEventListener('langchange', () => render(true));
  setInterval(() => render(), 3000);
  render(true);
})();
