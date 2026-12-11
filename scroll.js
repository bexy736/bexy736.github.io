// ощущение скролла: инерция колеса, слои с разной скоростью, бегущие строки от прокрутки
{
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
const FINE = matchMedia('(hover: hover) and (pointer: fine)').matches;
if (!RM) {
  const root = document.documentElement;

  // 1. плавный скролл с инерцией (только мышь и тачпад, на телефоне родной)
  if (FINE) {
    let target = scrollY, cur = scrollY, active = false, set = scrollY;
    const max = () => root.scrollHeight - innerHeight;
    const loop = () => {
      // страницу подвинули не мы (якорь, клавиши, полоса прокрутки): отдаём управление
      if (Math.abs(scrollY - set) > 2) { active = false; target = cur = scrollY; return; }
      cur += (target - cur) * 0.085;
      if (Math.abs(target - cur) < 0.4) { cur = target; active = false; }
      scrollTo({top: cur, behavior: 'instant'}); set = scrollY;
      if (active) requestAnimationFrame(loop);
    };
    addEventListener('wheel', e => {
      if (e.ctrlKey || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
      if (e.target.closest('.term, [data-native]')) return;
      e.preventDefault();
      if (!active) target = cur = scrollY;
      const k = e.deltaMode === 1 ? 40 : e.deltaMode === 2 ? innerHeight : 1;
      target = Math.max(0, Math.min(max(), target + e.deltaY * k));
      if (!active) { active = true; set = scrollY; requestAnimationFrame(loop); }
    }, {passive: false});
    addEventListener('scroll', () => { if (!active) target = cur = scrollY; }, {passive: true});
  }

  // 2. слои и бегущие строки считаются от положения на экране
  const par = [...document.querySelectorAll('[data-speed]')];
  const bands = [...document.querySelectorAll('.sband')];
  const hero = document.querySelector('.hero .name');
  let ticking = false;
  const frame = () => {
    ticking = false;
    const vh = innerHeight;
    par.forEach(el => { const r = el.getBoundingClientRect(); if (r.bottom < -200 || r.top > vh + 200) return;
      const off = (r.top + r.height/2 - vh/2) * parseFloat(el.dataset.speed);
      el.style.translate = `0 ${off.toFixed(1)}px`; });
    bands.forEach(b => { const r = b.getBoundingClientRect(); if (r.bottom < 0 || r.top > vh) return;
      const p = (vh - r.top) / (vh + r.height); // 0..1 пока полоса проходит экран
      b.querySelectorAll('.sband-row').forEach((row, i) => {
        const dir = i % 2 ? 1 : -1;
        row.style.transform = `translate3d(${(dir * (p * 30) - (dir > 0 ? 30 : 0)).toFixed(2)}%,0,0)`; }); });
    doShow(vh); doStack(vh);
    if (hero) { const y = scrollY, k = Math.min(1, y / (vh * .9));
      hero.style.translate = `0 ${(y * .28).toFixed(1)}px`; hero.style.opacity = (1 - k * .85).toFixed(3); }
  };
  // витрина кейсов
  const PHONE = matchMedia('(max-width: 700px)').matches;
  const show = PHONE ? null : document.querySelector('.show'), slides = show ? [...show.querySelectorAll('.sl')] : [], bars = show ? [...show.querySelectorAll('.show-prog b')] : [];
  if (show) { show.classList.add('pin'); slides[0].classList.add('on'); }
  let cur = 0;
  const doShow = vh => { if (!show) return; const r = show.getBoundingClientRect(), n = slides.length;
    const p = Math.max(0, Math.min(1, -r.top / (r.height - vh)));
    const i = Math.min(n - 1, Math.floor(p * n * 0.999));
    bars.forEach((b, j) => b.style.transform = `scaleX(${Math.max(0, Math.min(1, p * n - j)).toFixed(3)})`);
    if (i !== cur) { slides[cur].classList.remove('on'); slides[i].classList.add('on'); cur = i; window.SND && SND.key(); } };
  // стопка
  const cards = [...document.querySelectorAll('.card-s')];
  const navh = () => document.querySelector('.nav').offsetHeight;
  const layout = () => { const nh = navh(), vh = innerHeight; root.style.setProperty('--navh', nh + 'px');
    cards.forEach(c => { c.style.top = Math.min(nh, vh - c.offsetHeight) + 'px'; }); };
  const doStack = vh => { cards.forEach((c, i) => { const nx = cards[i+1]; if (!nx) return;
    const p = Math.max(0, Math.min(1, (vh - nx.getBoundingClientRect().top) / vh));
    c.style.setProperty('--p', p.toFixed(3)); }); };
  layout(); addEventListener('resize', layout); addEventListener('load', layout);
  if (window.ResizeObserver) { const ro = new ResizeObserver(() => { layout(); req(); }); cards.forEach(c => ro.observe(c)); }
  const req = () => { if (!ticking) { ticking = true; requestAnimationFrame(frame); } };
  addEventListener('scroll', req, {passive: true}); addEventListener('resize', req); frame();
}
}
