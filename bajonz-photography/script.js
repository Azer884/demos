(() => {
  const C = {"name": "Bajonz Photography", "wa": "60163603644", "email": null, "check": false, "hours": [null, [[540, 1080]], [[540, 1080]], [[540, 1080]], [[540, 1080]], [[540, 1080]], [[540, 1080]]], "modes": [{"id": "wedding", "label": "Wedding", "needs": ["items"], "button": "Prepare my enquiry", "opener": "I would like to check a date for a wedding shoot.", "when": "Event date"}, {"id": "school", "label": "School", "needs": ["pax", "items"], "button": "Prepare my enquiry", "opener": "I would like a quote for school photos.", "when": "Shoot date"}, {"id": "event", "label": "Other event", "needs": ["items"], "button": "Prepare my enquiry", "opener": "I would like to check a date for an event shoot.", "when": "Event date"}], "restP": 0.5, "labels": {"pax": "Pupils", "paxErr": "Please enter how many pupils, from 1 to 2000.", "paxMax": 2000, "itemsErr": "Please add the package or a few details.", "itemsWord": "Details"}};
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

  // Order and booking form: builds a WhatsApp message the visitor sends themselves
  const form = document.getElementById('order-form');
  if (!form) return;
  const out = document.getElementById('result');
  const preview = out.querySelector('pre');
  const send = out.querySelector('a[data-wa]');
  const mail = out.querySelector('a[data-mail]');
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
    const known = C.check && Array.isArray(C.hours[day]);
    const slots = known ? C.hours[day] : [];
    if (known && !slots.length && f.date.value) fail(f.date, `We are closed on ${DAYS[day]}s. Please pick another day.`);
    if (!f.time.value) fail(f.time, 'Please pick a time.');
    else {
      const [hh, mi] = f.time.value.split(':').map(Number), t = hh * 60 + mi;
      const inside = slots.some(([a, b]) => t >= a && t <= b - 15);
      const sameDayPast = f.date.value === now.iso && t < now.m;
      if (sameDayPast) fail(f.time, 'That time has already passed today.');
      else if (known && slots.length && !inside) fail(f.time, `Please pick a time when we are open: ${slots.map(([a, b]) => fmt(a) + ' to ' + fmt(b)).join(' and ')}.`);
      else setErr(f.time, '');
    }
    if (m.needs.includes('pax')) {
      const n = Number(f.pax.value);
      if (!n || n < 1 || n > C.labels.paxMax) fail(f.pax, C.labels.paxErr); else setErr(f.pax, '');
    }
    if (m.needs.includes('items')) {
      if (!f.items.value.trim()) fail(f.items, C.labels.itemsErr); else setErr(f.items, '');
    }
    form.querySelectorAll('[data-extra][data-req] input').forEach(i => {
      if (!i.value.trim()) fail(i, `Please add the ${i.closest('[data-extra]').dataset.extra.toLowerCase()}.`); else setErr(i, '');
    });
    if (!ok) { out.classList.remove('show'); first.focus(); return; }

    const nice = new Date(f.date.value + 'T12:00:00').toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' });
    const [hh, mi] = f.time.value.split(':').map(Number);
    const lines = [`Hi ${C.name}, ${m.opener}`, '', `Name: ${f.name.value.trim()}`, `${m.when}: ${nice}, ${fmt(hh * 60 + mi)}`];
    if (m.needs.includes('pax')) lines.push(`${C.labels.pax}: ${f.pax.value}`);
    if (m.needs.includes('items')) lines.push(`${C.labels.itemsWord}:\n${f.items.value.trim()}`);
    form.querySelectorAll('[data-extra] input').forEach(i => { if (i.value.trim()) lines.push(`${i.closest('[data-extra]').dataset.extra}: ${i.value.trim()}`); });
    if (f.notes && !f.notes.disabled && f.notes.value.trim()) lines.push(`Notes: ${f.notes.value.trim()}`);
    lines.push('', 'Sent from your website');
    const text = lines.join('\n');
    preview.textContent = text;
    if (send) send.href = `https://wa.me/${C.wa}?text=${encodeURIComponent(text)}`;
    if (mail) mail.href = `mailto:${C.email}?subject=${encodeURIComponent(m.subject || 'Enquiry from your website')}&body=${encodeURIComponent(text)}`;
    out.classList.add('show');
    out.querySelector('h3').focus();
  });
  if (copy) copy.addEventListener('click', () => {
    const done = () => { copy.textContent = 'Copied'; setTimeout(() => { copy.textContent = 'Copy message'; }, 2000); };
    if (navigator.clipboard) navigator.clipboard.writeText(preview.textContent).then(done, done); else done();
  });
  out.querySelector('.edit').addEventListener('click', () => { out.classList.remove('show'); form.elements.name.focus(); });
})();
