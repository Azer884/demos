(() => {
  // Demo kitchen screen. Reads orders from this browser's localStorage; the real version syncs across devices.
  // Flow: new -> preparing -> served -> staff weigh by-size items and enter prices -> bill ready -> paid at cashier.
  document.documentElement.classList.remove('no-js');
  const t = k => window.NDP.t(k);
  const KEY = 'ndp-demo-orders';
  const $ = id => document.getElementById(id);
  const NEXT = { baru: ['masak', 'kStart'], masak: ['siap', 'kServe'], bil: ['bayar', 'kPaidBtn'] };
  let filter = 'aktif';
  const load = () => { try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch { return []; } };
  const save = l => { try { localStorage.setItem(KEY, JSON.stringify(l)); } catch {} };
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const rm = n => 'RM' + Number(n).toFixed(2);
  const ago = at => { const m = Math.max(0, Math.round((Date.now() - at) / 60000)); return m < 1 ? t('kJust') : m + ' ' + t('kMinAgo'); };
  const status = s => t('s_' + (['baru', 'masak', 'siap', 'bil', 'bayar'].includes(s) ? s : 'baru'));

  function billForm(o) {
    return `<form class="k-bill" data-id="${esc(o.id)}" novalidate>
      <p class="k-bill-title">${t('kBillTitle')}</p>
      ${o.items.map((i, n) => `<label class="k-line"><span>${i.qty} × ${esc(i.name)}${i.size ? ` <em>${t('kWeigh')}</em>` : ''}</span>
        <span class="k-in"><span class="k-in-label">${i.size ? t('kWeighed') : t('kLinePrice')}</span><input type="number" inputmode="decimal" min="0" step="0.10" data-n="${n}" value="${typeof i.price === 'number' ? i.price.toFixed(2) : ''}"></span></label>`).join('')}
      <p class="k-bill-sum"><span>${t('estTotal')}</span><strong>RM0.00</strong></p>
      <p class="err" aria-live="polite"></p>
      <button class="btn btn-main" type="submit">${t('kBillReady')}</button>
    </form>`;
  }
  let last = '', lastAt = 0;
  function render(force) {
    const all = load();
    const sig = JSON.stringify(all) + filter + window.NDP.lang;
    // Redraw only when orders change (or once a minute for the times), so a tap or a typed price is never lost
    const typing = document.activeElement && document.activeElement.closest && document.activeElement.closest('.k-bill');
    if (!force && (typing || (sig === last && Date.now() - lastAt < 60000))) return;
    last = sig; lastAt = Date.now();
    const list = all.filter(o => filter === 'semua' || (filter === 'siap' ? o.status === 'bayar' : o.status !== 'bayar')).sort((a, b) => b.at - a.at);
    $('k-count').textContent = all.filter(o => o.status === 'baru').length + ' ' + t('kNew');
    $('k-empty').hidden = list.length > 0;
    $('k-list').innerHTML = list.map(o => `
      <article class="k-card s-${esc(o.status)}">
        <header><span class="k-table">${t('table')} ${esc(o.table)}</span><span class="k-id">#${esc(o.id)}</span><span class="k-status">${status(o.status)}</span></header>
        ${o.status === 'siap' ? billForm(o) : `<ul>${o.items.map(i => `<li><b>${i.qty} ×</b> ${esc(i.name)}${i.size && typeof i.price !== 'number' ? ` <em>${t('kSizeNote')}</em>` : ''}${typeof i.price === 'number' && typeof o.bill === 'number' ? ` <span class="k-amt">${rm(i.price)}</span>` : ''}</li>`).join('')}</ul>`}
        ${o.note ? `<p class="k-note">${t('kNote')}: ${esc(o.note)}</p>` : ''}
        ${typeof o.bill === 'number' ? `<p class="k-bill-sum"><span>${t('estTotal')}</span><strong>${rm(o.bill)}</strong></p>` : ''}
        <p class="k-meta">${ago(o.at)} · ${o.status === 'bayar' ? t('kPaid') : t('kUnpaid')}</p>
        ${NEXT[o.status] ? `<button class="btn btn-main" type="button" data-id="${esc(o.id)}">${t(NEXT[o.status][1])}</button>` : ''}
      </article>`).join('');
    document.querySelectorAll('.k-bill').forEach(sumForm);
  }
  function sumForm(f) {
    let total = 0;
    f.querySelectorAll('input').forEach(i => { const v = parseFloat(i.value); if (v > 0) total += v; });
    f.querySelector('.k-bill-sum strong').textContent = rm(total);
  }
  $('k-list').addEventListener('input', e => { const f = e.target.closest('.k-bill'); if (f) { sumForm(f); f.querySelector('.err').textContent = ''; e.target.removeAttribute('aria-invalid'); } });
  $('k-list').addEventListener('submit', e => {
    e.preventDefault();
    const f = e.target; const l = load(); const o = l.find(x => x.id === f.dataset.id); if (!o) return;
    let bad = null;
    f.querySelectorAll('input').forEach(i => { const v = parseFloat(i.value); if (!(v > 0)) { i.setAttribute('aria-invalid', 'true'); bad = bad || i; } });
    if (bad) { f.querySelector('.err').textContent = t('kBillErr'); bad.focus(); return; }
    f.querySelectorAll('input').forEach(i => { o.items[+i.dataset.n].price = Math.round(parseFloat(i.value) * 100) / 100; });
    o.bill = Math.round(o.items.reduce((a, i) => a + i.price, 0) * 100) / 100;
    o.status = 'bil'; save(l); render(true);
  });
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
    l.push({ id, table: String(1 + Math.floor(Math.random() * 12)), at: Date.now(), status: 'baru', note: '',
      items: [{ name: 'Nasi dulang', qty: 2, size: false, price: null }, { name: 'Sotong goreng tepung', qty: 1, size: true, price: null }, { name: 'Coconut shake', qty: 2, size: false, price: null }] });
    save(l); render(true);
  });
  $('k-clear').addEventListener('click', () => { save([]); render(true); });
  addEventListener('storage', e => { if (e.key === KEY) render(true); });
  document.addEventListener('langchange', () => render(true));
  setInterval(() => render(), 3000);
  render(true);
})();
