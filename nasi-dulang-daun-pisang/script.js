(() => {
  const C = {"name": "Nasi Dulang Daun Pisang", "wa": "60123230220", "hours": [[[630, 1380]], [[630, 1380]], [[630, 1380]], [[630, 1380]], [[630, 1380]], [[630, 1380]], [[630, 1380]]], "modes": [{"id": "group", "label": "Group booking", "needs": ["pax"], "button": "Prepare my booking", "opener": "I would like to book for a group.", "when": "Arriving"}, {"id": "takeaway", "label": "Takeaway", "needs": ["items"], "button": "Prepare my order", "opener": "I would like to order takeaway.", "when": "Pickup"}], "restP": 0.9};
  const root = document.documentElement;
  root.classList.remove('no-js');
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const hero = document.querySelector('.hero');

  // Read progress in the top bar, and the hero's scroll-driven picture
  let ticking = false;
  function onScroll() {
    ticking = false;
    const max = root.scrollHeight - innerHeight;
    root.style.setProperty('--read', max > 0 ? (scrollY / max).toFixed(4) : 0);
    if (hero && !reduce) {
      const p = Math.min(1, Math.max(0, scrollY / (hero.offsetHeight * 0.7)));
      hero.style.setProperty('--p', p.toFixed(4));
    }
  }
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  addEventListener('resize', onScroll, { passive: true });
  if (hero && reduce) hero.style.setProperty('--p', C.restP);
  onScroll();

  // Scroll reveals
  const els = document.querySelectorAll('.reveal');
  if (reduce || !('IntersectionObserver' in window)) {
    els.forEach(e => e.classList.add('in'));
  } else {
    const io = new IntersectionObserver(entries => entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    }), { rootMargin: '0px 0px -8% 0px' });
    els.forEach(e => io.observe(e));
  }

  // Time in Malaysia, whatever the visitor's own clock says
  const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  function nowKL() {
    const parts = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Kuala_Lumpur', year: 'numeric', month: '2-digit', day: '2-digit', weekday: 'long', hour: '2-digit', minute: '2-digit', hour12: false }).formatToParts(new Date());
    const g = t => (parts.find(p => p.type === t) || {}).value;
    return { d: DAYS.indexOf(g('weekday')), m: (Number(g('hour')) % 24) * 60 + Number(g('minute')), iso: `${g('year')}-${g('month')}-${g('day')}` };
  }
  function fmt(m) {
    if (m === 1440 || m === 0) return m === 0 ? '12am' : 'midnight';
    const h = Math.floor(m / 60), mm = m % 60, ap = h >= 12 ? 'pm' : 'am', h12 = ((h + 11) % 12) + 1;
    return h12 + (mm ? ':' + String(mm).padStart(2, '0') : '') + ap;
  }
  const now = nowKL();

  const row = document.querySelector(`.hours tr[data-day="${now.d}"]`);
  if (row) { row.classList.add('today'); row.cells[0].textContent += ' (today)'; }

  // Online ordering: a basket that becomes a WhatsApp order the visitor sends themselves.
  // price: a number in RM once the shop confirms it, null while unknown, 'size' for seafood priced by size.
  const SHOP = [
    { group: 'Dulang sets', note: 'More sets go here once the shop sends its menu.', items: [
      { id: 'dulang', name: 'Nasi dulang', desc: 'Rice on banana leaf with three sambals, masak lemak and ulam.', price: null },
      { id: 'dulang-sotong', name: 'Nasi dulang with sotong bakar', desc: 'Grilled squid, the standout in reviews.', price: 'size' }
    ] },
    { group: 'Also on the menu', note: 'More dishes and drinks go here too.', items: [
      { id: 'sotong-tepung', name: 'Sotong goreng tepung', desc: 'Battered fried squid.', price: 'size' },
      { id: 'tilapia', name: 'Ikan tilapia', desc: 'A favourite in the reviews.', price: 'size' },
      { id: 'ganja', name: 'Nasi ganja', desc: 'A rice dish many reviewers order.', price: null },
      { id: 'shake', name: 'Coconut shake', desc: 'The drink reviewers mention.', price: null }
    ] }
  ];
  const ITEMS = SHOP.flatMap(g => g.items);
  const qty = {};
  const rm = n => 'RM' + n.toFixed(2);
  const priceTag = it => it.price === 'size' ? 'Harga ikut saiz' : typeof it.price === 'number' ? rm(it.price) : 'RM ––';
  const shopMenu = document.getElementById('shop-menu');
  if (shopMenu) {
    shopMenu.innerHTML = SHOP.map(g => `<div class="shop-group"><h3>${g.group}</h3><ul>${g.items.map(it => `
      <li class="shop-item" data-id="${it.id}">
        <span class="si-text"><b>${it.name}</b><small>${it.desc}</small><span class="price${typeof it.price === 'number' ? ' known' : ''}${it.price === 'size' ? ' size' : ''}"${it.price === null ? ' title="Price to confirm with the owner"' : ''}>${priceTag(it)}</span></span>
        <span class="stepper" role="group" aria-label="${it.name}, how many">
          <button type="button" class="st-minus" aria-label="One less ${it.name}" disabled>−</button>
          <output aria-live="polite">0</output>
          <button type="button" class="st-plus" aria-label="One more ${it.name}">+</button>
        </span>
      </li>`).join('')}</ul><p class="note-ph">${g.note}</p></div>`).join('');

    const lines = document.getElementById('basket-lines');
    const empty = document.getElementById('basket-empty');
    const totalRow = document.getElementById('basket-total');
    const sum = document.getElementById('basket-sum');
    const help = document.getElementById('basket-help');
    const sform = document.getElementById('shop-form');
    const bar = document.getElementById('cart-bar');
    const count = document.getElementById('cart-count');
    const oResult = document.getElementById('o-result');
    const oPre = oResult.querySelector('pre');
    const oSend = oResult.querySelector('a[data-wa]');
    const ses = sform.elements;
    ses.odate.min = now.iso; ses.odate.value = now.iso;

    function totals() {
      const chosen = ITEMS.filter(it => qty[it.id] > 0);
      const known = chosen.filter(it => typeof it.price === 'number');
      const open = chosen.filter(it => typeof it.price !== 'number');
      return { chosen, n: chosen.reduce((a, it) => a + qty[it.id], 0), sum: known.reduce((a, it) => a + it.price * qty[it.id], 0), known: known.length, open: open.length, size: chosen.some(it => it.price === 'size') };
    }
    function render() {
      const t = totals();
      shopMenu.querySelectorAll('.shop-item').forEach(li => {
        const q = qty[li.dataset.id] || 0;
        li.querySelector('output').textContent = q;
        li.querySelector('.st-minus').disabled = q === 0;
        li.classList.toggle('picked', q > 0);
      });
      lines.innerHTML = t.chosen.map(it => `<li><span>${qty[it.id]} × ${it.name}</span><span>${typeof it.price === 'number' ? rm(it.price * qty[it.id]) : it.price === 'size' ? 'ikut saiz' : 'RM ––'}</span></li>`).join('');
      const has = t.n > 0;
      empty.hidden = has; totalRow.hidden = !has; help.hidden = !has; sform.hidden = !has;
      if (!has) oResult.classList.remove('show');
      if (t.open && t.known) sum.textContent = rm(t.sum) + ' + items the shop prices';
      else if (t.open) sum.textContent = 'Confirmed by the shop';
      else sum.textContent = rm(t.sum);
      help.textContent = t.size ? 'Seafood is priced by size, so the restaurant confirms the final price with you on WhatsApp.' : t.open ? 'The restaurant confirms the final price with you on WhatsApp.' : 'Pay in cash when you collect or eat.';
      count.textContent = t.n === 1 ? '1 item' : `${t.n} items`;
      bar.hidden = !has;
    }
    shopMenu.addEventListener('click', e => {
      const b = e.target.closest('button'); if (!b) return;
      const id = b.closest('.shop-item').dataset.id;
      qty[id] = Math.max(0, Math.min(30, (qty[id] || 0) + (b.classList.contains('st-plus') ? 1 : -1)));
      oResult.classList.remove('show');
      render();
    });
    // Hide the floating bar while the basket itself is on screen
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(es => es.forEach(e => document.body.classList.toggle('basket-in-view', e.isIntersecting)), { threshold: 0.15 }).observe(document.getElementById('basket'));
    }
    sform.querySelectorAll('input[name=how]').forEach(r => r.addEventListener('change', () => {
      document.getElementById('o-time-label').textContent = r.value === 'dinein' && r.checked ? 'Arrival time' : 'Pickup time';
      oResult.classList.remove('show');
    }));
    sform.addEventListener('input', e => { const box = document.getElementById(e.target.id + '-err'); if (box) { box.textContent = ''; e.target.removeAttribute('aria-invalid'); } });

    function oErr(input, msg) {
      const box = document.getElementById(input.id + '-err');
      box.textContent = msg || '';
      if (msg) input.setAttribute('aria-invalid', 'true'); else input.removeAttribute('aria-invalid');
    }
    sform.addEventListener('submit', e => {
      e.preventDefault();
      const t = totals();
      let first = null;
      const fail = (i, m) => { oErr(i, m); first = first || i; };
      if (!ses.oname.value.trim()) fail(ses.oname, 'Please add your name.'); else oErr(ses.oname, '');
      const day = ses.odate.value ? new Date(ses.odate.value + 'T12:00:00').getDay() : now.d;
      const slots = C.hours[day] || [];
      if (!ses.odate.value) fail(ses.odate, 'Please pick a day.');
      else if (ses.odate.value < now.iso) fail(ses.odate, 'Please pick today or a later day.');
      else if (!slots.length) fail(ses.odate, `We are closed on ${DAYS[day]}s. Please pick another day.`);
      else oErr(ses.odate, '');
      if (!ses.otime.value) fail(ses.otime, 'Please pick a time.');
      else {
        const [hh, mi] = ses.otime.value.split(':').map(Number), tm = hh * 60 + mi;
        if (ses.odate.value === now.iso && tm < now.m) fail(ses.otime, 'That time has already passed today.');
        else if (slots.length && !slots.some(([a, b]) => tm >= a && tm <= b - 15)) fail(ses.otime, `Please pick a time when we are open: ${slots.map(([a, b]) => fmt(a) + ' to ' + fmt(b)).join(' and ')}.`);
        else oErr(ses.otime, '');
      }
      if (first) { oResult.classList.remove('show'); first.focus(); return; }
      const how = (sform.querySelector('input[name=how]:checked') || {}).value;
      const nice = new Date(ses.odate.value + 'T12:00:00').toLocaleDateString('ms-MY', { weekday: 'long', day: 'numeric', month: 'long' });
      const [hh, mi] = ses.otime.value.split(':').map(Number);
      const msg = [
        `Assalamualaikum ${C.name}, saya nak buat pesanan.`, '',
        `Nama: ${ses.oname.value.trim()}`,
        `Cara: ${how === 'dinein' ? 'Makan di kedai' : 'Bungkus (ambil sendiri)'}`,
        `${how === 'dinein' ? 'Sampai' : 'Ambil'}: ${nice}, ${fmt(hh * 60 + mi)}`, '',
        'Pesanan:',
        ...t.chosen.map(it => `${qty[it.id]} x ${it.name}${it.price === 'size' ? ' (harga ikut saiz, mohon sahkan)' : typeof it.price === 'number' ? ' - ' + rm(it.price * qty[it.id]) : ''}`), '',
        `Jumlah: ${t.open ? (t.known ? rm(t.sum) + ' + harga yang kedai sahkan' : 'mohon kedai sahkan') : rm(t.sum)}`
      ];
      if (ses.onote.value.trim()) msg.push(`Nota: ${ses.onote.value.trim()}`);
      msg.push('', 'Bayar tunai di kedai.', 'Dihantar dari website');
      const text = msg.join('\n');
      oPre.textContent = text;
      oSend.href = `https://wa.me/${C.wa}?text=${encodeURIComponent(text)}`;
      oResult.classList.add('show');
      oResult.querySelector('h3').focus();
    });
    oResult.querySelector('.o-edit').addEventListener('click', () => { oResult.classList.remove('show'); document.getElementById('shop-menu').scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' }); });
    render();
  }

  // Order and booking form: builds a WhatsApp message the visitor sends themselves
  const form = document.getElementById('order-form');
  if (!form) return;
  const out = document.getElementById('result');
  const preview = out.querySelector('pre');
  const send = out.querySelector('a[data-wa]');
  const copy = out.querySelector('.copy');
  const date = form.elements.date;
  date.min = now.iso;
  if (!date.value) date.value = now.iso;

  function mode() { return (form.querySelector('input[name=mode]:checked') || {}).value; }
  function sync() {
    const m = C.modes.find(x => x.id === mode()) || C.modes[0];
    form.querySelectorAll('[data-for]').forEach(el => {
      const show = el.dataset.for.split(' ').includes(m.id);
      el.hidden = !show;
      el.querySelectorAll('input,textarea,select').forEach(i => { i.disabled = !show; });
    });
    form.querySelector('button[type=submit]').textContent = m.button;
  }
  form.querySelectorAll('input[name=mode]').forEach(r => r.addEventListener('change', sync));
  sync();

  function setErr(input, msg) {
    const box = document.getElementById(input.id + '-err');
    if (box) box.textContent = msg || '';
    if (msg) input.setAttribute('aria-invalid', 'true'); else input.removeAttribute('aria-invalid');
    return !msg;
  }
  form.addEventListener('input', e => { if (e.target.id) setErr(e.target, ''); });

  form.addEventListener('submit', e => {
    e.preventDefault();
    const m = C.modes.find(x => x.id === mode()) || C.modes[0];
    const f = form.elements;
    let ok = true, first = null;
    const fail = (input, msg) => { setErr(input, msg); ok = false; first = first || input; };
    if (!f.name.value.trim()) fail(f.name, 'Please add your name.'); else setErr(f.name, '');
    if (!f.date.value) fail(f.date, 'Please pick a day.');
    else if (f.date.value < now.iso) fail(f.date, 'Please pick today or a later day.');
    else setErr(f.date, '');
    const day = f.date.value ? new Date(f.date.value + 'T12:00:00').getDay() : now.d;
    const slots = C.hours[day] || [];
    if (!slots.length && f.date.value) fail(f.date, `We are closed on ${DAYS[day]}s. Please pick another day.`);
    if (!f.time.value) fail(f.time, 'Please pick a time.');
    else {
      const [hh, mi] = f.time.value.split(':').map(Number), t = hh * 60 + mi;
      const inside = slots.some(([a, b]) => t >= a && t <= b - 15);
      const sameDayPast = f.date.value === now.iso && t < now.m;
      if (sameDayPast) fail(f.time, 'That time has already passed today.');
      else if (slots.length && !inside) fail(f.time, `Please pick a time when we are open: ${slots.map(([a, b]) => fmt(a) + ' to ' + fmt(b)).join(' and ')}.`);
      else setErr(f.time, '');
    }
    if (m.needs.includes('pax')) {
      const n = Number(f.pax.value);
      if (!n || n < 1 || n > 60) fail(f.pax, 'Please enter how many people, from 1 to 60.'); else setErr(f.pax, '');
    }
    if (m.needs.includes('items')) {
      if (!f.items.value.trim()) fail(f.items, 'Please list what you would like to order.'); else setErr(f.items, '');
    }
    form.querySelectorAll('[data-extra][data-req] input').forEach(i => {
      if (!i.value.trim()) fail(i, `Please add the ${i.closest('[data-extra]').dataset.extra.toLowerCase()}.`); else setErr(i, '');
    });
    if (!ok) { out.classList.remove('show'); first.focus(); return; }

    const nice = new Date(f.date.value + 'T12:00:00').toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' });
    const [hh, mi] = f.time.value.split(':').map(Number);
    const lines = [`Hi ${C.name}, ${m.opener}`, '', `Name: ${f.name.value.trim()}`, `${m.when}: ${nice}, ${fmt(hh * 60 + mi)}`];
    if (m.needs.includes('pax')) lines.push(`People: ${f.pax.value}`);
    if (m.needs.includes('items')) lines.push(`Order:\n${f.items.value.trim()}`);
    form.querySelectorAll('[data-extra] input').forEach(i => { if (i.value.trim()) lines.push(`${i.closest('[data-extra]').dataset.extra}: ${i.value.trim()}`); });
    if (f.notes && !f.notes.disabled && f.notes.value.trim()) lines.push(`Notes: ${f.notes.value.trim()}`);
    lines.push('', 'Sent from your website');
    const text = lines.join('\n');
    preview.textContent = text;
    if (send) send.href = `https://wa.me/${C.wa}?text=${encodeURIComponent(text)}`;
    out.classList.add('show');
    out.querySelector('h3').focus();
  });
  if (copy) copy.addEventListener('click', () => {
    const done = () => { copy.textContent = 'Copied'; setTimeout(() => { copy.textContent = 'Copy message'; }, 2000); };
    if (navigator.clipboard) navigator.clipboard.writeText(preview.textContent).then(done, done); else done();
  });
  out.querySelector('.edit').addEventListener('click', () => { out.classList.remove('show'); form.elements.name.focus(); });
})();
