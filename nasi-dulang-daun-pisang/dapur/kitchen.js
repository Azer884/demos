(() => {
  // Demo kitchen screen. Reads orders from this browser's localStorage; the real version syncs across devices.
  document.documentElement.classList.remove('no-js');
  const t = k => window.NDP.t(k);
  const KEY = 'ndp-demo-orders';
  const $ = id => document.getElementById(id);
  const NEXT = { baru: ['masak', 'kStart'], masak: ['siap', 'kServe'] };
  const PAY = { duitnow: () => 'DuitNow QR', fpx: () => 'FPX', card: () => t('kCard') };
  let filter = 'aktif';
  const load = () => { try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch { return []; } };
  const save = l => { try { localStorage.setItem(KEY, JSON.stringify(l)); } catch {} };
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const ago = at => { const m = Math.max(0, Math.round((Date.now() - at) / 60000)); return m < 1 ? t('kJust') : m + ' ' + t('kMinAgo'); };
  const total = o => typeof o.sum !== 'number' ? 'RM –– (' + t('demoWord') + ')' : o.open ? (o.known ? 'RM' + o.sum.toFixed(2) + ' ' + t('priceConfirmed') : 'RM –– (' + t('demoWord') + ')') : 'RM' + o.sum.toFixed(2);

  let last = '', lastAt = 0;
  function render(force) {
    const all = load();
    const sig = JSON.stringify(all) + filter + window.NDP.lang;
    // Redraw only when orders change (or once a minute for the times), so a tap is never lost mid-redraw
    if (!force && sig === last && Date.now() - lastAt < 60000) return;
    last = sig; lastAt = Date.now();
    const list = all.filter(o => filter === 'semua' || (filter === 'siap' ? o.status === 'siap' : o.status !== 'siap')).sort((a, b) => b.at - a.at);
    $('k-count').textContent = all.filter(o => o.status === 'baru').length + ' ' + t('kNew');
    $('k-empty').hidden = list.length > 0;
    $('k-list').innerHTML = list.map(o => `
      <article class="k-card s-${esc(o.status)}">
        <header><span class="k-table">${t('table')} ${esc(o.table)}</span><span class="k-id">#${esc(o.id)}</span><span class="k-status">${t('s_' + o.status)}</span></header>
        <ul>${o.items.map(i => `<li><b>${i.qty} ×</b> ${esc(i.name)}${i.size ? ` <em>${t('kSizeNote')}</em>` : ''}</li>`).join('')}</ul>
        ${o.note ? `<p class="k-note">${t('kNote')}: ${esc(o.note)}</p>` : ''}
        <p class="k-meta">${ago(o.at)} · ${PAY[o.method] ? PAY[o.method]() : 'Demo'} · ${t('kPaid')} · ${total(o)}</p>
        ${NEXT[o.status] ? `<button class="btn btn-main" type="button" data-id="${esc(o.id)}">${t(NEXT[o.status][1])}</button>` : ''}
      </article>`).join('');
  }
  $('k-list').addEventListener('click', e => {
    const b = e.target.closest('button[data-id]'); if (!b) return;
    const l = load(); const o = l.find(x => x.id === b.dataset.id);
    if (o && NEXT[o.status]) { o.status = NEXT[o.status][0]; save(l); render(true); }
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
    l.push({ id, table: String(1 + Math.floor(Math.random() * 12)), at: Date.now(), status: 'baru', method: 'duitnow', note: '', sum: 0, known: 0, open: 3,
      items: [{ name: 'Nasi dulang', qty: 2, size: false }, { name: 'Sotong goreng tepung', qty: 1, size: true }, { name: 'Coconut shake', qty: 2, size: false }] });
    save(l); render(true);
  });
  $('k-clear').addEventListener('click', () => { save([]); render(true); });
  addEventListener('storage', e => { if (e.key === KEY) render(true); });
  document.addEventListener('langchange', () => render(true));
  setInterval(() => render(), 3000);
  render(true);
})();
