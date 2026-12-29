(() => {
  // Same track as the reference invitation, streamed from its host.
  // To self-host: put your file in this folder and change this path.
  const MUSIC = 'https://media.wedence.in/event-images/d7c386f8-fd23-4619-85cd-b838f1c24cd7/audio/dad3fa6e-27bb-4670-86da-f6165d465a0f-nad2.m4a';
  const START = new Date('2027-01-24T17:00:00+05:30').getTime();
  const $ = (s) => document.querySelector(s);
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- music ---------- */
  const music = $('#music'), audioBtn = $('#audio');
  let wanted = true;
  music.src = MUSIC;
  const label = () => {
    const on = !music.paused;
    audioBtn.textContent = on ? 'Music on' : 'Music off';
    audioBtn.setAttribute('aria-pressed', on);
  };
  const play = () => music.play().catch(label);
  ['play', 'pause', 'error'].forEach((e) => music.addEventListener(e, label));
  audioBtn.onclick = () => { wanted = music.paused; wanted ? play() : music.pause(); };
  document.addEventListener('visibilitychange', () => {
    if (audioBtn.hidden) return;
    if (document.hidden) music.pause(); else if (wanted) play();
  });

  /* ---------- gate ---------- */
  history.scrollRestoration = 'manual';
  scrollTo(0, 0);
  $('#open').onclick = () => {
    const hero = $('#hero'), h1 = hero.querySelector('h1');
    $('#open').remove();
    hero.querySelector('.cover-names').remove();
    h1.hidden = false;
    hero.querySelector('.cue').hidden = false;
    hero.offsetWidth; // commit the start state before animating
    hero.classList.add('opened');
    h1.classList.add('in');
    document.body.classList.remove('locked');
    audioBtn.hidden = false;
    play();
    setTimeout(() => hero.classList.add('gone'), 1800);
  };

  /* ---------- scroll reveals ---------- */
  const io = new IntersectionObserver((es) => es.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  }), { threshold: 0.12 });
  document.querySelectorAll('.reveal').forEach((el) => io.observe(el));

  /* ---------- date reveal + countdown ---------- */
  $('#dateValue').innerHTML = '<em aria-hidden="true">A date written in gold</em>';
  const tick = () => {
    let s = Math.max(0, Math.floor((START - Date.now()) / 1000));
    const v = { d: Math.floor(s / 86400), h: Math.floor(s / 3600) % 24, m: Math.floor(s / 60) % 60, s: s % 60 };
    for (const k in v) $(`[data-u=${k}]`).textContent = String(v[k]).padStart(2, '0');
  };
  $('#seal').onclick = () => {
    const stage = $('#stage');
    $('#seal').disabled = true;
    $('#dateValue').innerHTML = '<strong>24</strong><span>January</span><i>2027</i>';
    for (let i = 0; i < 14; i++) {
      const p = document.createElement('i');
      p.className = 'petal';
      p.style.cssText = `--i:${i};--a:${i * 25.7}deg`;
      p.addEventListener('animationend', () => p.remove());
      stage.append(p);
    }
    stage.classList.add('revealed');
    $('#after').hidden = false;
    $('#cardDate').textContent = '24 January 2027, 5 PM to 8 PM';
    tick();
    setInterval(tick, 1000);
  };

  /* ---------- falling petals on the cover ---------- */
  for (let i = 0; i < 12; i++) {
    const p = document.createElement('i');
    p.style.cssText = `left:${(i * 37) % 100}%;--t:${9 + (i * 5) % 7}s;--d:${-i * 1.9}s;--s:${0.6 + (i % 4) * 0.16};--x:${(i % 2 ? -1 : 1) * (24 + i * 4)}px`;
    $('#petals').append(p);
  }

  /* ---------- floating lanterns ---------- */
  document.querySelectorAll('.stars').forEach((box) => {
    for (let i = 0; i < 7; i++) {
      const l = document.createElement('i');
      l.className = 'lantern';
      l.style.cssText = `left:${6 + i * 14}%;--t:${15 + (i * 5) % 11}s;--d:${-i * 3.7}s;--s:${0.5 + (i % 3) * 0.25};--x:${(i % 2 ? -1 : 1) * 40}px`;
      box.append(l);
    }
  });

  /* ---------- RSVP ---------- */
  const form = $('#form');
  const data = { response: '', event: false, guests: 2, name: '', phone: '', message: '' };
  let at = 0, busy = false;
  const flow = () => (data.response === 'no'
    ? ['response', 'details', 'blessing']
    : ['response', 'events', 'guests', 'details', 'blessing']);
  const esc = (s) => s.replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`);
  const opt = (v, on, a, b, c) => `<button type="button" class="opt" data-v="${v}" aria-pressed="${on}"><b>${a}</b><strong>${b}</strong>${c}</button>`;
  const views = {
    response: () => `<p class="q">How would you like to RSVP?</p><div class="opts three">
      ${opt('yes', data.response === 'yes', 'Yes', 'Joyfully', 'We will be there')}
      ${opt('maybe', data.response === 'maybe', 'Maybe', 'Not sure yet', 'Still confirming')}
      ${opt('no', data.response === 'no', 'No', 'Regretfully decline', 'Sending love')}</div>`,
    events: () => `<p class="q">Which celebration will you join?</p><div class="opts">
      ${opt('event', data.event, data.event ? 'Selected' : 'Tap for yes', 'Wedding Reception', 'Sunday 24 January, 5 PM to 8 PM')}</div>`,
    guests: () => `<p class="q">How many guests, including you?</p><div class="stepper">
      <button type="button" data-g="-1" aria-label="Fewer guests">−</button><output aria-live="polite">${data.guests}</output>
      <button type="button" data-g="1" aria-label="More guests">+</button></div>`,
    details: () => `<p class="q">Tell us who you are</p>
      <label>Your name<input name="name" autocomplete="name" maxlength="80" value="${esc(data.name)}"></label>
      <label>Phone number<input name="phone" type="tel" autocomplete="tel" maxlength="20" value="${esc(data.phone)}"></label>`,
    blessing: () => `<p class="q">Leave a blessing for the couple</p>
      <label>Your message (optional)<textarea name="message" maxlength="500">${esc(data.message)}</textarea></label>`,
  };
  const valid = () => ({
    response: !!data.response,
    events: data.event,
    guests: true,
    details: !!data.name.trim() && /^[+\d][\d\s-]{6,}$/.test(data.phone.trim()),
    blessing: true,
  })[flow()[at]];
  const sync = () => { form.querySelector('.next').disabled = busy || !valid(); };
  const render = (animate) => {
    const steps = flow(), last = at === steps.length - 1;
    $('#steps').innerHTML = steps.map((_, i) => `<span class="${i === at ? 'on' : i < at ? 'done' : ''}">${i + 1}</span>`).join('');
    form.innerHTML = `<div class="${animate ? 'swap' : ''}">${views[steps[at]]()}</div>
      <p class="err" role="alert"></p>
      <div class="nav">${at ? '<button type="button" class="btn back">Back</button>' : '<span></span>'}
      <button type="submit" class="btn next">${last ? 'Send RSVP' : 'Continue'}</button></div>`;
    sync();
  };
  const burst = () => {
    if (calm) return;
    const shell = form.closest('.form-shell'), c = document.createElement('canvas');
    c.className = 'burst';
    const w = c.width = shell.clientWidth, h = c.height = shell.clientHeight, g = c.getContext('2d');
    shell.append(c);
    const ps = Array.from({ length: 46 }, () => ({
      x: w / 2, y: h * 0.62, vx: (Math.random() - 0.5) * 11, vy: -Math.random() * 11 - 3, r: Math.random() * 6,
      k: ['#e97b67', '#f3cf74', '#1f7a56', '#f6b3a5'][Math.floor(Math.random() * 4)],
    }));
    const t0 = performance.now();
    (function draw(t) {
      const life = (t - t0) / 1700;
      if (life >= 1) return c.remove();
      g.clearRect(0, 0, w, h);
      g.globalAlpha = Math.min(1, Math.max(0, 1 - life));
      ps.forEach((p) => {
        p.x += p.vx; p.y += p.vy; p.vy += 0.24; p.vx *= 0.99; p.r += 0.09;
        g.save(); g.translate(p.x, p.y); g.rotate(p.r); g.fillStyle = p.k;
        g.beginPath(); g.ellipse(0, 0, 4, 8, 0, 0, 7); g.fill(); g.restore();
      });
      requestAnimationFrame(draw);
    })(t0);
  };
  form.addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (!b || busy) return;
    if (b.dataset.v) {
      if (b.dataset.v === 'event') data.event = !data.event; else data.response = b.dataset.v;
      const v = b.dataset.v;
      render(false);
      form.querySelector(`[data-v=${v}]`).focus({ preventScroll: true });
    } else if (b.dataset.g) {
      data.guests = Math.min(20, Math.max(1, data.guests + Number(b.dataset.g)));
      form.querySelector('output').textContent = data.guests;
    } else if (b.classList.contains('back')) { at--; render(true); }
  });
  form.addEventListener('input', (e) => { data[e.target.name] = e.target.value; sync(); });
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (busy || !valid()) return;
    if (at < flow().length - 1) { at++; render(true); burst(); return; }
    busy = true; sync();
    form.querySelector('.next').textContent = 'Sending…';
    try {
      const r = await fetch('/api/rsvp', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) });
      if (!r.ok) throw new Error(r.status);
      $('#steps').innerHTML = '';
      const thanks = data.response === 'no' ? 'You will be missed. Thank you for your love.' : 'Thank you! We look forward to seeing you.';
      form.innerHTML = `<div class="swap" role="status"><p class="q">${thanks}</p><p>Your RSVP has been received.</p></div>`;
      burst();
    } catch {
      busy = false;
      render(false);
      form.querySelector('.err').textContent = 'Your RSVP was not sent. Please try again.';
    }
  });
  render(false);
})();
