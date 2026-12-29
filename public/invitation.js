(() => {
  // Same track as the reference invitation, streamed from its host.
  // To self-host: put your file in this folder and change this path.
  const MUSIC = 'https://media.wedence.in/event-images/d7c386f8-fd23-4619-85cd-b838f1c24cd7/audio/dad3fa6e-27bb-4670-86da-f6165d465a0f-nad2.m4a';
  const START = new Date('2027-01-24T17:00:00+05:30').getTime();
  const $ = (s) => document.querySelector(s);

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
})();
