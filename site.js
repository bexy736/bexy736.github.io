// общее для всех страниц: лампа и тема, курсор, кнопки-магниты, появление блоков
{
const root = document.documentElement;
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
const FINE = matchMedia('(hover: hover) and (pointer: fine)').matches;

// лампа: светлая и тёмная тема
const lamp = document.getElementById('lamp');
const setLamp = () => { const on = root.dataset.theme === 'light';
  lamp.setAttribute('aria-label', on ? 'Выключить свет' : 'Включить свет'); lamp.setAttribute('aria-pressed', on);
  document.querySelector('meta[name=theme-color]').content = on ? '#f7f0e9' : '#120708'; };
setLamp();
// лампа качается: пружина, толчок от клика и от прокрутки
let ang = 0, vel = 0, run = false, lastY = scrollY;
const tick = () => { vel += -ang*0.035; vel *= 0.94; ang += vel;
  lamp.style.transform = `rotate(${ang.toFixed(2)}deg)`;
  if (Math.abs(ang) < .05 && Math.abs(vel) < .05) { ang = vel = 0; lamp.style.transform = ''; run = false; return; }
  requestAnimationFrame(tick); };
const kick = v => { if (RM) return; vel += v; if (!run) { run = true; requestAnimationFrame(tick); } };
addEventListener('scroll', () => { const dy = scrollY - lastY; lastY = scrollY; kick(Math.max(-1.5, Math.min(1.5, dy*0.02))); }, {passive:true});
lamp.addEventListener('click', () => {
  const on = root.dataset.theme !== 'light';
  const flip = () => { if (on) root.dataset.theme = 'light'; else delete root.dataset.theme;
    try { localStorage.theme = on ? 'light' : 'dark'; } catch(e){} setLamp(); };
  kick(9);
  if (!document.startViewTransition || RM) return flip();
  const b = lamp.querySelector('svg').getBoundingClientRect(), x = b.left + b.width/2, y = b.top + b.height*.6;
  const R = Math.hypot(Math.max(x, innerWidth-x), Math.max(y, innerHeight-y));
  document.startViewTransition(flip).ready.then(() => {
    root.animate({clipPath:[`circle(0 at ${x}px ${y}px)`,`circle(${R}px at ${x}px ${y}px)`]},
      {duration:700, easing:'cubic-bezier(.4,0,.2,1)', pseudoElement:'::view-transition-new(root)'});
  });
});

// появление блоков: страница вызывает S.mark(селектор, шаг)
const S = window.S = { RM, FINE, onIn: [] , mark(){} };
if (!RM) {
  root.classList.add('anim');
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.classList.add('in'); io.unobserve(e.target);
    S.onIn.forEach(f => f(e.target));
  }), {threshold:.15, rootMargin:'0px 0px -8% 0px'});
  S.mark = (sel, step, cls='rv', scope=document) => scope.querySelectorAll(sel).forEach((el,i) => {
    el.classList.add(cls); if (step) el.style.setProperty('--d', (i%5)*step + 's'); io.observe(el); });

  if (FINE) {
    // свой курсор
    const cur = document.createElement('div'); cur.id = 'cur'; document.body.appendChild(cur);
    let cx = -100, cy = -100, tx = -100, ty = -100;
    addEventListener('mousemove', e => { tx = e.clientX; ty = e.clientY; cur.classList.toggle('big', !!e.target.closest('a,button,.media,video')); }, {passive:true});
    document.addEventListener('mouseleave', () => { tx = ty = -100; });
    // фонарик: в тёмной теме вокруг курсора чуть светлее
    const torch = document.createElement('div'); torch.id = 'torch'; document.body.appendChild(torch);
    let lx = -999, ly = -999;
    (function loop(){ cx += (tx-cx)*.2; cy += (ty-cy)*.2; cur.style.transform = `translate(${cx}px,${cy}px)`;
      lx += (tx-lx)*.09; ly += (ty-ly)*.09; torch.style.transform = `translate(${lx}px,${ly}px)`;
      torch.classList.toggle('on', tx > -50);
      requestAnimationFrame(loop); })();

    // кнопки-магниты
    document.querySelectorAll('.btn').forEach(b => {
      b.addEventListener('mousemove', e => { const r = b.getBoundingClientRect(); b.style.transform = `translate(${(e.clientX-r.left-r.width/2)*.3}px,${(e.clientY-r.top-r.height/2)*.4}px)`; });
      b.addEventListener('mouseleave', () => b.style.transform = '');
    });
  }
}
}
