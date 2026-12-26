(() => {
  // Demo kitchen screen. Reads orders from this browser's localStorage; the real version syncs across devices.
  document.documentElement.classList.remove('no-js');
  const KEY = 'ndp-demo-orders';
  const $ = id => document.getElementById(id);
  const LABEL = { baru: 'Baru', masak: 'Sedang disediakan', siap: 'Sudah dihidang' };
  const NEXT = { baru: ['masak', 'Mula sediakan'], masak: ['siap', 'Tanda sudah dihidang'] };
  const PAY = { duitnow: 'DuitNow QR', fpx: 'FPX', card: 'Kad' };
  let filter = 'aktif';
  const load = () => { try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch { return []; } };
  const save = l => { try { localStorage.setItem(KEY, JSON.stringify(l)); } catch {} };
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const ago = t => { const m = Math.max(0, Math.round((Date.now() - t) / 60000)); return m < 1 ? 'baru tadi' : m + ' min lalu'; };

  let last = '', lastAt = 0;
  function render(force) {
    const all = load();
    const sig = JSON.stringify(all) + filter;
    // Redraw only when orders change (or once a minute for the times), so a tap is never lost mid-redraw
    if (!force && sig === last && Date.now() - lastAt < 60000) return;
    last = sig; lastAt = Date.now();
    const list = all.filter(o => filter === 'semua' || (filter === 'siap' ? o.status === 'siap' : o.status !== 'siap')).sort((a, b) => b.at - a.at);
    $('k-count').textContent = all.filter(o => o.status === 'baru').length + ' baru';
    $('k-empty').hidden = list.length > 0;
    $('k-list').innerHTML = list.map(o => `
      <article class="k-card s-${o.status}">
        <header><span class="k-table">Meja ${esc(o.table)}</span><span class="k-id">#${esc(o.id)}</span><span class="k-status">${LABEL[o.status]}</span></header>
        <ul>${o.items.map(i => `<li><b>${i.qty} ×</b> ${esc(i.name)}${i.size ? ' <em>ikut saiz, sahkan di meja</em>' : ''}</li>`).join('')}</ul>
        ${o.note ? `<p class="k-note">Nota: ${esc(o.note)}</p>` : ''}
        <p class="k-meta">${ago(o.at)} · ${PAY[o.method] || 'Demo'} · dibayar (demo) · ${esc(o.total)}</p>
        ${NEXT[o.status] ? `<button class="btn btn-main" type="button" data-id="${esc(o.id)}">${NEXT[o.status][1]}</button>` : ''}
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
    l.push({ id: 'A' + String(100 + (l.length % 900) + 1), table: String(1 + Math.floor(Math.random() * 12)), at: Date.now(), status: 'baru', method: 'duitnow', note: '', total: 'RM –– (demo)',
      items: [{ name: 'Nasi dulang', qty: 2, size: false }, { name: 'Sotong goreng tepung', qty: 1, size: true }, { name: 'Coconut shake', qty: 2, size: false }] });
    save(l); render(true);
  });
  $('k-clear').addEventListener('click', () => { save([]); render(true); });
  addEventListener('storage', e => { if (e.key === KEY) render(true); });
  setInterval(() => render(), 3000);
  render(true);
})();
