// фишки: живой статус, терминал с помощником L, пасхалка, звуки
{
const $ = (s, r=document) => r.querySelector(s);
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
const onWorks = location.pathname.endsWith('works.html');
// страница 404 открывается по любому адресу, поэтому ссылки там считаем от папки сайта
const on404 = document.documentElement.classList.contains('e404'), ROOT = on404 ? document.currentScript.src.replace(/[^/]*$/, '') : '';
const home = onWorks ? 'index.html' : on404 ? ROOT + 'index.html' : '', works = ROOT + 'works.html';

/* ---------- звуки: синтез в браузере, без файлов ---------- */
let ac = null, soundOn = true, gest = false;
['pointerdown','keydown'].forEach(t => addEventListener(t, () => { gest = true; }, {capture:true, passive:true}));
try { soundOn = localStorage.sound !== 'off'; } catch(e){}
const ctx = () => { if (!gest) return null; if (!ac) { const A = window.AudioContext || window.webkitAudioContext; if (A) ac = new A(); } if (ac && ac.state === 'suspended') ac.resume(); return ac; };
const tone = (f, d=.06, type='square', vol=.04, slide=0) => { if (!soundOn) return; const a = ctx(); if (!a) return;
  const o = a.createOscillator(), g = a.createGain(), t = a.currentTime;
  o.type = type; o.frequency.setValueAtTime(f, t); if (slide) o.frequency.exponentialRampToValueAtTime(Math.max(30, f+slide), t+d);
  g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.0001, t+d);
  o.connect(g).connect(a.destination); o.start(t); o.stop(t+d+.02); };
const noise = (d=.25, vol=.05) => { if (!soundOn) return; const a = ctx(); if (!a) return;
  const b = a.createBuffer(1, a.sampleRate*d, a.sampleRate), ch = b.getChannelData(0);
  for (let i=0;i<ch.length;i++) ch[i] = (Math.random()*2-1) * (1 - i/ch.length);
  const s = a.createBufferSource(), g = a.createGain(); g.gain.value = vol; s.buffer = b; s.connect(g).connect(a.destination); s.start(); };
const SND = window.SND = {
  click: () => tone(900, .03, 'square', .025),
  key: () => tone(1400 + Math.random()*500, .015, 'square', .012),
  lampOn: () => { tone(2200, .02, 'square', .05); setTimeout(() => tone(110, .35, 'sine', .03), 30); },
  lampOff: () => { tone(1600, .02, 'square', .05); tone(220, .2, 'sine', .02, -150); },
  ok: () => { tone(660, .07, 'sine', .05); setTimeout(() => tone(990, .1, 'sine', .05), 80); },
  err: () => tone(160, .18, 'sawtooth', .04, -60),
  glitch: () => { noise(.5, .07); tone(80, .4, 'sawtooth', .05, 400); },
  open: () => tone(300, .12, 'triangle', .05, 500),
};
document.addEventListener('click', e => {
  if (e.target.closest('#lamp')) { (document.documentElement.dataset.theme === 'light' ? SND.lampOff : SND.lampOn)(); return; }
  if (e.target.closest('a,button')) SND.click();
}, true);

/* ---------- шапка: статус, терминал, звук ---------- */
const nav = $('.nav'), links = $('.nav nav');
const tools = document.createElement('div'); tools.className = 'nav-tools';
tools.innerHTML = `<button type="button" class="st" id="st" title="Время в Алматы"><i></i><span class="st-t"></span><span class="st-m"></span></button>
<button type="button" class="ico" id="termBtn" aria-label="Открыть терминал" title="Терминал с помощником L (клавиша ~)">&gt;_</button>
<button type="button" class="ico" id="sndBtn" aria-label="Звук"></button>`;
nav.insertBefore(tools, links);
const sndBtn = $('#sndBtn');
const setSnd = () => { sndBtn.innerHTML = soundOn
  ? '<svg viewBox="0 0 24 24"><path d="M4 9h4l5-4v14l-5-4H4z"/><path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" fill="none"/></svg>'
  : '<svg viewBox="0 0 24 24"><path d="M4 9h4l5-4v14l-5-4H4z"/><path d="M16.5 9.5l5 5M21.5 9.5l-5 5" fill="none"/></svg>';
  sndBtn.setAttribute('aria-pressed', soundOn); sndBtn.title = soundOn ? 'Выключить звук' : 'Включить звук'; };
setSnd();
sndBtn.addEventListener('click', () => { soundOn = !soundOn; try { localStorage.sound = soundOn ? 'on' : 'off'; } catch(e){} setSnd(); if (soundOn) SND.ok(); });

// живой статус по часам Алматы
const almaty = () => { const p = new Intl.DateTimeFormat('ru-RU', {timeZone:'Asia/Almaty', hour:'2-digit', minute:'2-digit', hour12:false}).formatToParts(new Date());
  const h = +p.find(x => x.type==='hour').value % 24, m = p.find(x => x.type==='minute').value; return {h, m, s: `${String(h).padStart(2,'0')}:${m}`}; };
const doing = h => h < 7 ? ['сплю, отвечу утром', 0] : h < 9 ? ['просыпаюсь, кофе', 1] : h < 13 ? ['монтирую ролики', 1] :
  h < 14 ? ['обедаю', 1] : h < 19 ? ['вайбкожу с ИИ', 1] : h < 22 ? ['гуляю или доделываю проект', 1] : h < 23 ? ['ещё не сплю, пишите', 1] : ['возвращаю видеокассеты', 1];
const stT = $('.st-t'), stM = $('.st-m'), st = $('#st');
const tickSt = () => { const t = almaty(), [txt, on] = doing(t.h); stT.textContent = t.s; stM.textContent = txt; st.classList.toggle('off', !on); };
tickSt(); setInterval(tickSt, 20000);

/* ---------- пасхалка 0xBEK: сайт ломается, у каждого дизайна по-своему ---------- */
// сам прикол лежит в папке bek и грузится, только когда его нашли
const BEK = window.BEK = {SND, tone, noise, RM, ROOT, order: () => openT().then(() => go('заявка'))}, bekGot = {};
const bekLoad = k => bekGot[k] ||= new Promise((ok, no) => { const s = document.createElement('script'); s.src = ROOT + 'bek/' + k + '.js?v=1'; s.onload = ok; s.onerror = no; document.head.append(s); });
const bekKey = () => document.documentElement.dataset.skin || 'noir';
const glitch = o => { const k = bekKey(); bekLoad(k).then(() => BEK[k] && BEK[k].start(undefined, o), () => { delete bekGot[k]; }); };
window.glitch = glitch;
const name = $('.name');
// каждый щелчок расшатывает букву под мышкой, на пятом всё падает
if (name) { let n = 0, t; name.addEventListener('click', e => { n++; SND.key(); clearTimeout(t); t = setTimeout(() => n = 0, 1200); if (n === 2) bekLoad(bekKey()).catch(() => {}); if (n >= 5) { n = 0; return glitch(); }
  const c = e.target.closest('.ch') || name; if (!RM && c.animate) c.animate([{rotate: '0deg'}, {rotate: -3 - n + 'deg'}, {rotate: 2 + n + 'deg'}, {rotate: -1.5 - n * .6 + 'deg'}, {rotate: '0deg'}], {duration: 320 + n * 60, easing: 'ease-out', composite: 'add'}); if (n > 2) noise(.05, .03); }); name.style.cursor = 'pointer'; }
const KON = ['ArrowUp','ArrowUp','ArrowDown','ArrowDown','ArrowLeft','ArrowRight','ArrowLeft','ArrowRight','b','a']; let kp = 0;
addEventListener('keydown', e => { kp = (e.key.toLowerCase?.() === KON[kp].toLowerCase()) ? kp+1 : (e.key === KON[0] ? 1 : 0); if (kp === KON.length) { kp = 0; glitch(); } });

/* ---------- терминал: разговор с L ---------- */
const term = document.createElement('div'); term.className = 'term'; term.hidden = true; term.tabIndex = -1;
term.setAttribute('role','dialog'); term.setAttribute('aria-label','Помощник L');
term.innerHTML = `<div class="term-bar"><span class="dots"><i></i><i></i><i></i></span><span>L · помощник Бекдияра</span><button type="button" class="term-x" aria-label="Закрыть">×</button></div>
<div class="term-out" id="tout" role="log" aria-live="polite"></div>
<form class="term-in" id="tform" autocomplete="off"><label for="tin"><span>guest@bekdiyar:</span>~$</label><input id="tin" aria-label="Сообщение для L" placeholder="Напишите вопрос" spellcheck="false" autocapitalize="off" enterkeyhint="send"><button type="submit" class="term-go" aria-label="Отправить"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 5v8H6m5-5-5 5 5 5"/></svg></button></form>`;
document.body.appendChild(term);
const out = $('#tout'), tin = $('#tin'), FINE = matchMedia('(pointer: fine)').matches;
// на телефоне поле само не выбираем: клавиатура закрыла бы полразговора
const foc = () => { if (FINE) tin.focus({preventScroll: true}); else if (!term.contains(document.activeElement)) term.focus({preventScroll: true}); };
const esc = s => s.replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const plainOf = html => { const d = document.createElement('div'); d.innerHTML = html; return d.textContent; };
const print = (html, cls='') => { const d = document.createElement('div'); d.className = 'tl ' + cls; d.innerHTML = html; out.appendChild(d); out.scrollTop = out.scrollHeight; return d; };
const wait = ms => new Promise(r => setTimeout(r, ms));
// печатаем по часам, а не по буквам: длинный ответ не дольше двух секунд
const typeLine = async (txt, cls='', speed=14) => { const d = print('', cls); if (RM) { d.innerHTML = txt; return d; }
  const plain = plainOf(txt), dur = Math.min(2000, plain.length * speed), t0 = performance.now(); let last = 0; d.setAttribute('aria-hidden', 'true');
  for (let i = 0; i < plain.length;) { i = Math.min(plain.length, Math.max(i + 1, Math.ceil(plain.length * (performance.now() - t0) / dur))); d.textContent = plain.slice(0, i); if (i - last > 3) { last = i; SND.key(); } out.scrollTop = out.scrollHeight; await wait(12); }
  d.innerHTML = txt; d.removeAttribute('aria-hidden'); out.scrollTop = out.scrollHeight; return d; };
const say = html => typeLine('<b class="tw">L&gt;</b> ' + html, '', 9);
const L = (href, t) => `<a href="${href}"${/^https?:\/\/(t\.me|wa\.me|inst)/.test(href) ? ' target="_blank" rel="noopener"' : ''}>${t}</a>`;
const TG = 'https://t.me/knsbai', WA = 'https://wa.me/77019414252', IG = 'https://instagram.com/knsbai.b';
const PAGES = {reels:'Ролики', cases:'Кейсы', covers:'Обложки', sites:'Сайты'};
// разговор переезжает со страницы на страницу, поэтому адреса внутри него полные
const at = p => new URL(p, on404 ? ROOT : location.href).href;
const chips = list => print(list.map(([t, r]) => `<button type="button" class="chip" data-run="${esc(r || t)}">${esc(t)}</button>`).join(''), 'chips');

/* ---------- L показывает работы прямо в разговоре ---------- */
// файл: название, подпись, размеры; последняя единица значит «картинка»
const WORK = {
  ring: ['Кто главный на кольце', '899 тыс. просмотров'], dalniy: ['Тебе моргнули дальним', '791 тыс. просмотров'], kolco: ['Кольцо, часть 2', '162 тыс. просмотров'],
  alihan: ['Алихан учится водить', 'Сериал, серия 2'], obgon: ['Можно обгонять?', 'Квиз от первого лица'], shtrafy: ['Штрафы 2027', 'Новые суммы с 1 января'], znaki: ['Запрещающие знаки РК', 'Знаки в 3D-городе'],
  gta_mission: ['Новая миссия: получить права', 'Реклама в стиле игры'], gta_chit: ['Потрачено', 'Реклама для Талдыкоргана'], parkovka: ['Парковка на крыше', 'Великан в Нью-Йорке, нейросети'], vanish: ['Исчез', 'Эффект: остаётся одежда'],
  perebivki: ['Пробки в Алматы', 'Монтаж с перебивками'], sdali: ['Сдали', '35 переписок из рекламы'], offer: ['Старт 9 и 10 декабря', 'Оффер с инструктором'], kordai: ['Кордайский перевал', 'Хоррор-история'], styles10: ['Десять стилей', 'Один сюжет, десять вариантов'],
  lesson: ['Видеоурок курса ПДД', 'Один из 44 уроков в 3D', 960, 540], slide_0: ['Слайд к уроку 6', 'Курс ПДД', 1200, 676, 1],
  bot: ['Бот согласует посты', 'Ок, поправить, убрать', 440, 720, 1], reply: ['Автоответ о цене', 'Приходит сразу', 440, 720, 1], ads_grid: ['Рекламные макеты', 'Декабрьский набор', 892, 1112, 1],
  covers_grid: ['Сетка обложек', '23 обложки в одной системе', 900, 1194, 1], site_kurs: ['Методичка курса ПДД', 'Уроки, сценарии, тесты', 1200, 750, 1], site_offer: ['Предложение по автоматизации', 'Страница для клиента', 1200, 750, 1] };
const SETS = {works: ['ring', 'gta_mission', 'lesson', 'covers_grid', 'site_kurs'], reels: ['ring', 'dalniy', 'gta_mission', 'alihan', 'znaki'], cases: ['lesson', 'bot', 'sdali', 'reply'], covers: ['covers_grid', 'ads_grid'], sites: ['site_kurs', 'site_offer']};
const ALL = {works: ['Все работы →', 'reels'], reels: ['Все ролики →', 'reels'], cases: ['Кейсы целиком →', 'cases'], covers: ['Все обложки →', 'covers'], sites: ['Все сайты →', 'sites']};
const cards = keys => { const d = print(keys.map(k => { const [t, n, w = 540, h = 960, pic] = WORK[k], im = `<img src="${at(`v/${k}.webp`)}" alt="" width="${w}" height="${h}" loading="lazy">`;
  return `<figure class="wk" style="--r:${(w / h).toFixed(4)}"><button type="button" data-${pic ? 'big' : 'play'}="${k}" aria-label="${pic ? 'Увеличить' : 'Смотреть'}: ${esc(t)}">${im}${pic ? '' : '<span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg></span>'}</button><figcaption><b>${esc(t)}</b>${esc(n)}</figcaption></figure>`; }).join(''), 'wks'); d.tabIndex = 0; d.setAttribute('role', 'group'); d.setAttribute('aria-label', 'Работы Бекдияра'); return d; };
const inView = f => { const a = out.getBoundingClientRect(), b = f.getBoundingClientRect(), row = f.parentElement.getBoundingClientRect(); if (b.bottom > a.bottom || b.top < a.top) out.scrollTop += Math.min(b.bottom - a.bottom + 8, b.top - a.top - 8); f.parentElement.scrollLeft += b.left - row.left - (row.width - b.width) / 2; };
const mute = () => out.querySelectorAll('video').forEach(v => { const f = v.parentElement; v.pause(); v.remove(); f.classList.remove('on'); f.querySelector('[data-play]').hidden = false; });
const show = b => { const f = b.parentElement, k = b.dataset.play; if (!k) { f.classList.toggle('on'); return setTimeout(inView, 0, f); }
  mute(); const v = document.createElement('video'); Object.assign(v, {src: at(`v/${k}.mp4`), poster: at(`v/${k}.webp`), controls: true, playsInline: true, autoplay: true}); v.setAttribute('aria-label', WORK[k][0]); b.hidden = true; f.classList.add('on'); f.prepend(v); v.focus({preventScroll: true}); const p = v.play(); p && p.catch(() => {}); setTimeout(inView, 0, f); };

/* ---------- что L отвечает сам, без нейросети ---------- */
// слово ищем с начала: «ии» не должно найтись внутри «компании»
const wd = s => new RegExp('(?:^|[^а-яёa-z0-9])(?:' + s + ')', 'i'), NYEAR = document.documentElement.hasAttribute('data-ny');
const HI = 'Здравствуйте! Я L, ИИ-помощник Бекдияра. Покажу его работы прямо здесь, отвечу на вопросы и соберу заявку.';
const TWIN = [
  [wd('что (это )?за сайт|что это|куда я (попал|зашел|зашёл)'), 'Это портфолио Бекдияра: его работы, кейсы с цифрами и контакты. Заказать можно ролики, сайты, ботов, автоматизацию и рекламу.'],
  [wd('что (он |бекдияр )?(умеет|делает|может)|чем (он )?занима|какие услуги'), 'Бекдияр делает анимированные ролики для Reels и TikTok, монтирует ваши съёмки, собирает сайты, ботов и автопостинг, настраивает рекламу с автоответами. Вот самое заметное:', 'works'],
  [wd('как (проходит|идёт|идет|строится|начать|заказать|работает|работаете)'), 'Вы рассказываете, чем занимаетесь и что нужно. Бекдияр показывает стиль и пример, вы договариваетесь о сроке. Потом он присылает работу на проверку, вносит правки и отдаёт готовое.', 'lead'],
  [wd('сколько (это )?(стоит|стоят|будет)|цен|стоимост|прайс|бюджет|оплат|расценк'), 'Цена зависит от задачи и объёма. Расскажите, что нужно, я соберу заявку, и Бекдияр ответит с ценой и сроком.', 'lead'],
  [wd('срок|быстро|долго|дедлайн|когда будет'), 'Срок Бекдияр называет, когда поймёт задачу и объём. Напишите в заявке, к какой дате нужно, и он ответит, успеет ли.', 'lead'],
  [wd('новогод|нов(ый|ым|ого) год|ёлк|елк|открытк|подар|предсказ|полноч|гирлянд|празд'), NYEAR ? 'Сайт наряжен до 14 января. Под ёлкой на главной три подарка: открытка другу, предсказание на год и полночь прямо сейчас. А если нажимать на лампочки гирлянды, зазвучит мелодия.' : 'К Новому году сайт наряжается сам: с 15 декабря по 14 января здесь ёлка, подарки и гирлянда с мелодией.'],
  [wd('404'), 'На этом сайте даже страница 404 с сюрпризом, в каждом дизайне свой. Наберите после knsbai.com/ любое слово и посмотрите.'],
  [wd('пасхал|секрет|сломать|сломай'), 'Секретов тут несколько. Один подскажу: имя Бекдияра на главной не любит, когда по нему часто стучат.'],
  [wd('курс|урок|методич|учител|обучен|пдд'), 'Он собрал курс ПДД под ключ: 15 уроков, 44 видеоурока в 3D, сценарий для учителя и тест, который проходят с телефона прямо на уроке.', 'show:lesson'],
  [wd('реклам|таргет|лид'), 'Он делает рекламу в Instagram и Facebook: ролики, тексты, настройку и автоответы. У автошколы вышло 35 переписок за первые дни при расходе $78, все из этого ролика.', 'show:sdali'],
  [wd('бот|автомат|автопост|автоответ|рутин|скрипт'), 'Он пишет программы под задачу: автопостинг с согласованием в Telegram, автоответы на «сколько стоит», боты с напоминаниями.', 'show:bot,reply'],
  [wd('сайт|лендинг|страниц'), 'Он собирает сайты под задачу: методичку курса ПДД, страницу-предложение для клиента. Этот сайт с тремя дизайнами тоже его.', 'sites'],
  [wd('обложк|оформлен|профил'), 'Он сделал систему обложек для двух аккаунтов автошколы: 23 обложки и конструктор, чтобы новые школа делала сама.', 'covers'],
  [wd('ролик|видео|анимац|reels|рилс|тикток|tiktok|монтаж|съём|съем'), 'Он делает анимированные ролики для Reels и TikTok: сценарий, анимация, озвучка и субтитры. И монтирует то, что вы сняли на телефон. Самый популярный ролик набрал 899 тыс. просмотров.', 'reels'],
  [wd('голос|озвуч|elevenlabs'), 'Он клонировал голос лица автошколы в ElevenLabs: новый текст звучит этим голосом через несколько минут.'],
  [wd('кибер|безопас|взлом|хак'), 'Бекдияр несколько лет изучает кибербезопасность, поэтому следит, чтобы всё работало надёжно. А этот сайт взламывать не надо, он и так открытый.'],
  [wd('кто ты|ты кто|ты бот|ты робот|вы бот|вы кто|кто вы|ты человек'), 'Я L, ИИ-помощник Бекдияра. Рассказываю про его работы и помогаю оставить заявку.'],
  [wd('контакт|связ|написать|телег|ватсап|whatsapp|номер|звон|инст'), 'Пишите: ' + L(TG,'Telegram @knsbai') + ', ' + L(WA,'WhatsApp +7 701 941 42 52') + ' или ' + L(IG,'Instagram @knsbai.b') + '.'],
  [wd('где|город|алмат|страна|онлайн|удал'), 'Он живёт в Алматы. Работать можно онлайн, из любого города.'],
  [wd('клиент|опыт|работал|портфол|пример'), 'Сейчас он ведёт контент автошколы ZARUL AUTO: ролики, обложки, курс ПДД, автоматизацию и рекламу.', 'cases'],
  [wd('инструмент|чем дела|програм|стек'), 'Claude, Remotion, ElevenLabs, DaVinci Resolve, CapCut, Figma, Python.'],
  [wd('ии(?![а-яё])|ai(?![a-z])|нейро|вайбкод'), 'Вайбкодинг: человек ставит задачу и проверяет результат, а ИИ помогает писать код и берёт рутину на себя.'],
  [wd('о себе|расскажи|кто такой|бекдияр'), 'Бекдияр, вайбкодер из Алматы. Делает ролики, сайты, ботов и автоматизацию вместе с ИИ.'],
  [wd('спасиб|рахмет|круто|класс(?![а-яё])|супер|топ(?![а-яё])'), 'Спасибо! Будет задача, нажмите «оставить заявку», я всё передам.'],
  [wd('привет|салам|салем|сәлем|здравств|добр(ый|ое|ого)|хай|hello|hi(?![a-z])'), HI],
];
// эти вопросы стоят на кнопках, ответ на них всегда один: нейросеть не тревожим
const SAME = /^(что это за сайт|что (он |бекдияр )?умеет( бекдияр)?|как проходит работа|сколько (это )?стоит|что тут новогоднего|привет|здравствуйте|салам|добрый (день|вечер)|спасибо)[\s?!.)]*$/i;
const localTwin = q => { const h = TWIN.find(([r]) => r.test(q)); return h ? [h[1], h[2]] : ['Тут не уверен, что отвечу правильно. Лучше спросите самого Бекдияра: ' + L(TG,'Telegram') + '.', null]; };

const TWIN_URL = 'https://bek-twin.bek-twin.workers.dev';
let thist = [], used = new Set(), told = false;
const remember = (q, a) => { thist.push({role: 'user', content: q.slice(0, 400)}, {role: 'assistant', content: a.slice(0, 600)}); thist = thist.slice(-12); };
const linkify = t => esc(t).replace(/(https?:\/\/[^\s<]+[^\s<.,!?)])/g, '\u0002$1\u0003').replace(/@knsbai\.b/g, '\u0001').replace(/@knsbai(?![\w.])/g, L(TG,'@knsbai')).replace(/\u0001/g, L(IG,'@knsbai.b')).replace(/\+?[78][\s\u00a0-]?\(?701\)?[\s\u00a0-]?941[\s\u00a0-]?42[\s\u00a0-]?52/g, L(WA, '+7 701 941 42 52')).replace(/\u0002([^\u0003]+)\u0003/g, (m, u) => `<a href="${u}" target="_blank" rel="noopener">${u}</a>`);
const post = async (path, body, ms) => { const ctl = new AbortController(), to = setTimeout(() => ctl.abort(), ms); try { const r = await fetch(TWIN_URL + path, {method: 'POST', headers: {'Content-Type': 'application/json'}, body: JSON.stringify(body), signal: ctl.signal}); return {ok: r.ok, st: r.status, d: await r.json().catch(() => ({}))}; } catch (e) { return {ok: false, st: 0, d: {}}; } finally { clearTimeout(to); } };
const WANT = wd('покаж|посмотр|глян|пример|увидеть|скинь|скиньте');
const twin = async q => {
  const typing = print('L печатает…', 'dim typing'), r = SAME.test(q.trim()) ? null : await post('', {q, history: thist.slice(-10)}, 25000);
  let a, act = null;
  if (r && r.ok && r.d.a) { a = linkify(r.d.a); act = r.d.act || null; remember(q, r.d.a); }
  else { [a, act] = localTwin(q); if (r && r.d.error === 'slow down' && !TWIN.some(([p]) => p.test(q))) a = 'Вопросы летят быстрее, чем я печатаю. Повторите через минуту, отвечу.'; remember(q, plainOf(a)); if (!r) await wait(RM ? 0 : 350); else if (r.d.error === 'day' && !told) { told = true; print('На сегодня вопросы к нейросети закончились, отвечаю по памяти.', 'dim'); } }
  // просили показать, а метки в ответе нет: находим работы по теме вопроса
  if (!act && WANT.test(q)) { const t = localTwin(q)[1]; if (t && t !== 'lead') act = t; }
  if (/^show:/.test(act || '') && used.has('show ' + act.slice(5)) && !WANT.test(q)) act = null;
  typing.remove(); await say(a);
  if (lead) return; if (act) doAct(act); else tips(q, plainOf(a)); };

/* ---------- L: кнопки, подсказки, действия на сайте ---------- */
const TIPS = [
  [wd('ролик|видео|анимац|рилс|reels|монтаж|съём|съем'), [['показать ролики', 'ролики'], ['как проходит работа?'], ['хочу ролик', 'заявка']]],
  [wd('сайт|лендинг|страниц'), [['показать сайты', 'сайты'], ['как проходит работа?'], ['хочу сайт', 'заявка']]],
  [wd('бот|автомат|автопост|автоответ'), [['показать бота', 'show bot,reply'], ['как проходит работа?'], ['хочу бота', 'заявка']]],
  [wd('реклам|таргет'), [['показать рекламу', 'show sdali,ads_grid'], ['сколько это стоит?'], ['хочу рекламу', 'заявка']]],
  [wd('курс|урок|пдд'), [['показать урок', 'show lesson,slide_0'], ['хочу курс', 'заявка']]],
  [wd('цен|стоит|бюджет|срок|стоимост'), [['оставить заявку', 'заявка'], ['как проходит работа?'], ['показать работы', 'работы']]],
  [/./, [['показать работы', 'работы'], ['сколько это стоит?'], ['как проходит работа?']]]];
const tips = (q, a) => { const users = thist.filter(m => m.role === 'user').length, ask = /\?\s*$/.test(a); let t = ask ? (users > 1 ? [['оставить заявку', 'заявка']] : []) : TIPS.find(([r]) => r.test(q))[1]; t = t.filter(([x, r]) => !used.has(r || x)).slice(0, 2); if (!t.length) return; t.forEach(([x, r]) => used.add(r || x)); chips(t); };
const SECT = {ai:'ИИ', services:'Что делаю', about:'Обо мне', contact:'Контакты'};
const isLight = () => document.documentElement.dataset.theme === 'light';
const doAct = k => {
  if (SETS[k]) { cards(SETS[k]); return chips([[ALL[k][0], 'open ' + ALL[k][1]], ['хочу похожее', 'заявка']]); }
  if (/^show:/.test(k)) { const w = k.slice(5).split(',').filter(x => WORK[x]).slice(0, 4); if (w.length) { cards(w); used.add('show ' + w.join(',')); tips('show', '.'); } return; }
  if (SECT[k]) return chips([[`Показать: ${SECT[k]} →`, 'go ' + k]]);
  if (k === 'light') { if (!isLight()) lampToggle(); return; }
  if (k === 'dark') { if (isLight()) lampToggle(); return; }
  if (k === 'sound') { if (!soundOn) sndBtn.click(); return; }
  if (k === 'skin') { close(); return setTimeout(() => window.SKIN && SKIN.open(), 300); }
  if (k === 'lead') return chips([['оставить заявку', 'заявка']]);
  if (k === 'tour') return chips([['показать, что тут есть', 'тур']]);
};

/* ---------- заявка: L собирает её из разговора и спрашивает только то, чего не знает ---------- */
const ASK = {what: 'Что нужно сделать? Ролики, сайт, бот, реклама или что-то своё.', biz: 'Для какого бизнеса или проекта?', when: 'Когда нужно? Можно примерно.', contact: 'Как с вами связаться? Ник в Telegram или Instagram либо номер WhatsApp.'};
const NAME = {what: 'Задача', biz: 'Проект', when: 'Срок', contact: 'Контакт'}, FLD = Object.keys(ASK);
const NONE = /^(пока )?(не знаю|нет|никакого|неважно|не важно|пропустить|-)[.!]*$/i, REACH = /@?[a-z0-9_.]{4,}|(\d[\s()+-]*){7,}/i;
let lead = null;
const leadText = () => FLD.map(k => `${NAME[k]}: ${esc(lead.f[k] || 'не указано')}`).join('\n');
const leadShow = async () => { lead.q = 'ok'; print('<b>Заявка</b>\n' + leadText(), 'pre'); await say('Всё верно?'); chips([['Отправить Бекдияру', 'отправить'], ['Исправить', 'исправить'], ['Отмена', 'отмена']]).firstChild.classList.add('go'); print('Заявку увидит только Бекдияр, хранится она полгода.', 'dim'); };
const leadNext = async () => { const k = FLD.find(k => lead.f[k] === null); if (!k) return leadShow(); lead.q = k; await say(ASK[k]); if (k === 'biz' || k === 'when') chips([['пока не знаю', 'не знаю']]); };
const leadStart = async () => { if (!lead) { lead = {f: {what: null, biz: null, when: null, contact: null}, q: ''};
    if (thist.filter(m => m.role === 'user').map(m => m.content).join(' ').length > 14) { const w = print('L перечитывает разговор…', 'dim typing'), r = await post('/draft', {history: thist.slice(-10)}, 15000); w.remove(); if (r.ok) FLD.forEach(k => { const v = typeof r.d[k] === 'string' ? r.d[k].trim() : ''; if (v.length > 1 && (k !== 'contact' || REACH.test(v))) lead.f[k] = v.slice(0, k === 'contact' ? 120 : 300); }); }
    const got = FLD.filter(k => lead.f[k]); if (got.length === FLD.length) { await say('Собрал заявку из нашего разговора.'); return leadShow(); }
    if (got.length) { await say('Вот что я понял из разговора:'); print(got.map(k => `${NAME[k]}: ${esc(lead.f[k])}`).join('\n'), 'pre'); }
    else await say('Задам четыре коротких вопроса и передам заявку Бекдияру. Передумаете, напишите <span class="c">отмена</span>.'); }
  return lead.q === 'ok' ? leadShow() : leadNext(); };
// кнопки этого шага больше не нужны: второй раз заявку не отправить
const drop = () => out.querySelectorAll('.chips').forEach(c => { if (c.querySelector('[data-run="отправить"],[data-run="не знаю"],[data-run="' + NAME.what + '"]')) c.remove(); });
const leadStep = async line => { const low = line.toLowerCase().replace(/[.!]+$/, ''); drop();
  if (/^(отмена|отменить|cancel|exit|стоп|передумал|передумала)$/.test(low)) { lead = null; return print('Хорошо, заявку не отправляю.', 'dim'); }
  if (/^(заявка|lead|order)$/.test(low)) return leadStart();
  if (lead.q === 'ok') { if (/^(отправить|отправляй(те)?|да|верно|вс[её] верно|ок|ok)$/.test(low)) return leadSend(); lead.q = 'fix'; await say('Что исправить?'); return chips(FLD.map(k => [NAME[k], NAME[k]])); }
  if (lead.q === 'fix') { const k = FLD.find(k => low.startsWith(NAME[k].toLowerCase())); if (!k) return leadShow(); lead.f[k] = null; return leadNext(); }
  const k = lead.q; if (!k) return leadNext();
  // вместо ответа спросили сами: отвечаем и возвращаемся к заявке
  if (/\?\s*$/.test(line) && line.split(/\s+/).length > 2) { await twin(line); return leadNext(); }
  if (k === 'contact' && !REACH.test(line)) return print('Нужен ник или номер, иначе Бекдияр не сможет ответить.', 'err');
  if (k === 'what' && NONE.test(low)) return print('Напишите хотя бы пару слов: что хочется получить?', 'err');
  lead.f[k] = NONE.test(low) ? '' : line.slice(0, k === 'contact' ? 120 : 300); return leadNext(); };
const leadSend = async () => { const {what, biz, when, contact} = lead.f; lead = null;
  const q = encodeURIComponent(`Здравствуйте! Заявка с сайта knsbai.com\nЗадача: ${what}\nПроект: ${biz || 'не указан'}\nСрок: ${when || 'не указан'}`);
  const self = `<a class="chip" href="${TG}?text=${q}" target="_blank" rel="noopener">Написать в Telegram</a><a class="chip" href="${WA}?text=${q}" target="_blank" rel="noopener">Написать в WhatsApp</a>`;
  const sending = print('Передаю Бекдияру…', 'dim typing'), r = await post('/lead', {what, biz, when, contact}, 15000); sending.remove();
  if (r.ok && r.d.delivered) { SND.ok(); thist.push({role: 'assistant', content: 'Заявка передана Бекдияру.'}); print('Заявка у Бекдияра. Он напишет вам сам, цену и срок назовёт в ответе.', 'ok');
    print('Не хотите ждать? Напишите ему сами, текст заявки уже подставлен:', 'dim'); print(self, 'chips'); }
  else { SND.err(); print('Сама заявка не ушла. Отправьте её одной кнопкой, текст уже подставлен:', 'err'); print(self.replace('class="chip"', 'class="chip go"'), 'chips'); } };

/* ---------- разговор не стирается при переходе на другую страницу ---------- */
const KEEP = 'lchat'; let booted = false, busy = false;
const mark = on => $('#termBtn').classList.toggle('has', on);
const keep = () => { if (!booted) return; mark(thist.length > 0); try { if (!out.children.length) return sessionStorage.removeItem(KEEP); const c = out.cloneNode(true); c.querySelectorAll('.typing,video').forEach(e => e.remove()); c.querySelectorAll('.wk').forEach(f => { f.classList.remove('on'); f.querySelector('button').hidden = false; }); while (c.children.length > 70) c.firstChild.remove(); sessionStorage.setItem(KEEP, JSON.stringify({h: c.innerHTML, t: thist, l: lead, u: [...used], d: told})); } catch (e) {} };
const back = () => { let s = null; try { s = JSON.parse(sessionStorage.getItem(KEEP)); } catch (e) {} if (!s || !s.h) return false; out.innerHTML = s.h; thist = s.t || []; lead = s.l || null; used = new Set(s.u || []); told = !!s.d; booted = true; requestAnimationFrame(() => { out.scrollTop = out.scrollHeight; }); return true; };
try { mark(!!JSON.parse(sessionStorage.getItem(KEEP)).t.length); } catch (e) {}
addEventListener('pagehide', keep); addEventListener('pageshow', e => { if (e.persisted && !busy) back(); });

/* ---------- счётчик гостей, вкладка, привет в консоли ---------- */
let guestN = 0;
(async () => { try {
  const day = new Date().toISOString().slice(0,10); let seen = false;
  try { seen = localStorage.hitDay === day; } catch(e){}
  const r = await fetch(TWIN_URL + (seen ? '/count' : '/hit')); if (!r.ok) return;
  guestN = (await r.json()).n || 0; try { localStorage.hitDay = day; } catch(e){}
  const f = $('footer'); if (f && guestN > 0) { const v = document.createElement('span'); v.className = 'vis'; v.textContent = `гостей на сайте: ${guestN.toLocaleString('ru-RU')}`; f.appendChild(v); }
} catch(e){} })();
const ttl = document.title; let ttlT = 0;
document.addEventListener('visibilitychange', () => { clearTimeout(ttlT);
  if (document.hidden) ttlT = setTimeout(() => { document.title = 'Лучше звоните Бекдияру!'; }, 4000); else document.title = ttl; });
console.log('%cБЕКДИЯР', 'font:700 42px Oswald,Impact,sans-serif;color:#ff3b2f');
console.log('%cСмотрите код? Свой человек. На сайте есть терминал: нажмите ~ и наберите help.\nЕсть задача: https://t.me/knsbai', 'font:13px monospace;color:#b8a7a1');

const lampToggle = () => $('#lamp').click();
let sudoWait = false;
const CMDS = {
  help: () => print(`<b>Команды</b>
<span class="c">whoami</span>   кто вы и кто я
<span class="c">about</span>    коротко обо мне
<span class="c">ls</span>       мои работы
<span class="c">show</span>     показать работу здесь: show ring
<span class="c">open</span>     открыть раздел: open cases
<span class="c">ask</span>      спросить L: ask сколько стоит ролик?
<span class="c">заявка</span>   оставить заявку Бекдияру
<span class="c">тур</span>      показать, что есть на сайте
<span class="c">status</span>   что я сейчас делаю
<span class="c">contact</span>  как связаться
<span class="c">light</span> / <span class="c">dark</span>  тема
<span class="c">sound</span>    звук вкл/выкл
<span class="c">clear</span>    очистить экран
<span class="c">exit</span>     закрыть
<span class="dim">Можно просто написать вопрос, ответит L. Есть и секретные команды: <span class="c">secrets</span></span>`, 'pre'),
  whoami: () => print('Вы: <b>guest</b>' + (guestN ? ' №' + guestN : '') + ', гость сайта.\nЯ: <b>Бекдияр</b>, вайбкодер из Алматы. Ролики, сайты, боты и автоматизация с ИИ.', 'pre'),
  about: () => print('Год вайбкожу, то есть создаю вещи вместе с ИИ. Несколько лет изучаю кибербезопасность.\nСейчас веду контент автошколы ZARUL AUTO. Самый популярный ролик набрал 899 тыс. просмотров.', 'pre'),
  ls: () => { print(Object.entries(PAGES).map(([k,v]) => `drwxr-xr-x  <a href="${at('works.html#' + k)}">${k}/</a>  <span class="dim">${v}</span>`).join('\n'), 'pre'); chips([['показать самое заметное', 'работы']]); },
  show: a => { const k = (a[0] || '').toLowerCase(); if (SETS[k]) return doAct(k); if (k.split(',').some(x => WORK[x])) return doAct('show:' + k); print('Что показать? ' + Object.keys(WORK).join(', '), 'dim'); },
  'работы': () => doAct('works'), works: () => doAct('works'), 'ролики': () => doAct('reels'), 'видео': () => doAct('reels'), 'кейсы': () => doAct('cases'), 'обложки': () => doAct('covers'), 'сайты': () => doAct('sites'), 'контакты': () => CMDS.contact(),
  open: a => { const k = (a[0]||'').replace(/\/$/,''); if (!PAGES[k]) return print('Какой раздел? ' + Object.keys(PAGES).join(', '), 'err');
    print('Открываю ' + PAGES[k] + '…', 'ok'); setTimeout(() => { location.href = onWorks ? '#'+k : works+'#'+k; if (onWorks) close(); }, 400); },
  cd: a => CMDS.open(a),
  go: a => { const k = a[0]; if (!SECT[k]) return print('Какой блок? ' + Object.keys(SECT).join(', '), 'err');
    print('Показываю: ' + SECT[k] + '…', 'ok'); setTimeout(() => { close(); if (onWorks || on404) location.href = home + '#' + k; else document.getElementById(k)?.scrollIntoView({behavior: RM ? 'auto' : 'smooth'}); }, 350); },
  'заявка': () => leadStart(), lead: () => leadStart(), order: () => leadStart(),
  'тур': () => { close(); setTimeout(() => window.LTOUR ? LTOUR.start() : (location.href = 'index.html#tour'), 300); }, tour: () => CMDS['тур'](),
  skin: () => doAct('skin'), 'дизайн': () => doAct('skin'),
  ask: a => a.length ? twin(a.join(' ')) : print('Спросите что-нибудь: ask сколько стоит сайт?', 'dim'),
  status: () => { const t = almaty(); print(`В Алматы ${t.s}. Сейчас: ${doing(t.h)[0]}.`); },
  date: () => CMDS.status(), time: () => CMDS.status(),
  contact: () => print(`Telegram   ${L(TG,'@knsbai')}\nWhatsApp   ${L(WA,'+7 701 941 42 52')}\nInstagram  ${L(IG,'@knsbai.b')}`, 'pre'),
  light: () => { if (document.documentElement.dataset.theme !== 'light') lampToggle(); print('Свет включён.', 'ok'); },
  dark: () => { if (document.documentElement.dataset.theme === 'light') lampToggle(); print('Свет выключен.', 'ok'); },
  theme: () => { lampToggle(); print('Щёлк.', 'ok'); },
  sound: () => { sndBtn.click(); print(soundOn ? 'Звук включён.' : 'Звук выключен.', 'ok'); },
  clear: () => { mute(); out.innerHTML = ''; thist = []; lead = null; used = new Set(); },
  exit: () => close(), quit: () => close(),
  echo: a => print(esc(a.join(' '))),
  pwd: () => print('/home/guest/bekdiyar'),
  saul: () => print('<b class="saulline">Лучше звоните Бекдияру!</b>\n' + L(TG,'Telegram') + ' · ' + L(WA,'WhatsApp'), 'pre'),
  hack: async () => { for (const s of ['обход файрвола', 'подбор пароля', 'доступ к базе']) { await typeLine(`[${'#'.repeat(3)}${'.'.repeat(7)}] ${s}…`, 'dim', 8); await wait(250); }
    await typeLine('Ладно, взламывать нечего: сайт открытый и без базы. Лучше напишите мне: ' + L(TG,'Telegram'), 'ok'); },
  matrix: () => { print('Следуй за белым кроликом…', 'ok'); close(); setTimeout(glitch, 300); },
  // кино: Бейл и Тарантино
  card: () => print(`<span class="bcard"><b>БЕКДИЯР</b>
вайбкодер

Алматы · t.me/knsbai</span>
Цвет «кость». Шрифт Oswald. Посмотрите на эту тонкую работу.
<span class="dim">Боже, у него даже терминал есть.</span>`, 'pre'),
  bateman: async () => { await typeLine('У меня встреча. И ещё нужно вернуть видеокассеты.', '', 18); print('Пока не ушёл, гляньте визитку: <span class="c">card</span>', 'dim'); },
  bale: () => CMDS.bateman(), psycho: () => CMDS.bateman(),
  batman: async () => { if (document.documentElement.dataset.theme === 'light') lampToggle(); await typeLine('Я Бекдияр.', 'ok', 60); await typeLine('Важно не то, что я говорю о себе, а то, что я делаю:', '', 14); CMDS.ls(); },
  prestige: async () => { await typeLine('Вы смотрите внимательно?', '', 30); await wait(500);
    await typeLine('Наживка: обычная лампочка.', 'dim', 20); await wait(400); lampToggle();
    await typeLine('Превращение: свет меняет весь сайт.', 'dim', 20); await wait(900); lampToggle();
    await typeLine('Престиж: всё вернулось, а вы всё ещё здесь.', 'ok', 20); },
  pulp: async () => { await typeLine('Открываю чемодан…', 'dim', 30); term.classList.add('gold'); SND.ok(); await wait(700);
    await typeLine('Мы счастливы?', 'gold', 40); await typeLine('Да. Мы счастливы.', 'gold', 40); setTimeout(() => term.classList.remove('gold'), 2500); },
  briefcase: () => CMDS.pulp(), tarantino: () => CMDS.pulp(),
  royale: () => print('Знаешь, как в Алматы называют сайт-визитку с терминалом?\n— Портфолио с сыром.', 'pre'),
  django: () => print('Бекдияр. Буква «ъ» не произносится. Её там и нет.'),
  sigma: () => print('Буквально я.', 'ok'),
  secrets: () => print('Секретных команд больше десяти. Подсказка: хозяин сайта любит Кристиана Бейла и Тарантино.\nПопробуйте имена, фильмы и то, что лежит в чемодане.', 'pre dim'),
  coffee: () => print('  ( (\n   ) )\n ........\n |      |]\n \\      /\n  `----\'\nКофе готов. Теперь можно и поработать.', 'pre'),
};
const SECRET_HINT = ['sudo hire bekdiyar', 'hack', 'saul', 'coffee', 'matrix', 'rm -rf /'];
const hist = []; let hi = 0;
const run = async raw => {
  const line = raw.trim(); print(`<span class="pr"><i>guest@bekdiyar:</i>~$</span> ${sudoWait ? '•'.repeat(line.length) : esc(line)}`, 'cmd');
  if (!line && !sudoWait) return;
  if (!sudoWait) { hist.push(line); hi = hist.length; }
  if (sudoWait) { sudoWait = false; SND.ok(); const w = open(TG, '_blank'); await typeLine('Доступ разрешён. Бекдияр нанят. ' + (w ? 'Telegram открыт в новой вкладке.' : 'Жмите: ' + L(TG,'Telegram @knsbai')), 'ok'); return; }
  const low = line.toLowerCase();
  if (lead) return leadStep(line);
  if (/^sudo\s+hire(\s+bek|\s*$)/.test(low)) { sudoWait = true; print('[sudo] пароль для guest: <span class="dim">(любой подойдёт)</span>'); tin.type = 'password'; return; }
  if (low.startsWith('sudo') && !/^sudo\s+rm\s+-rf/.test(low)) { SND.err(); return print('guest нет в списке sudoers. Об этом будет доложено. Шучу. Попробуйте: sudo hire bekdiyar', 'err'); }
  if (/^(sudo\s+)?rm\s+-rf/.test(low)) { print('Удаляю всё…', 'err'); close(); setTimeout(glitch, 250); return; }
  const [c, ...a] = line.split(/\s+/); const f = CMDS[c.toLowerCase()];
  if (f) return f(a);
  if (line.split(/\s+/).length >= 2 || /[?а-яё]/i.test(line)) return twin(line);
  SND.err(); print(`${esc(c)}: команда не найдена. ${['Напишите help','Это не баг, это фича. Напишите help','Хорошая попытка. Напишите help'][Math.floor(Math.random()*3)]}`, 'err');
};
// пока L отвечает, новое сообщение ждёт в поле
const go = async v => { if (busy) return; busy = true; mute(); term.classList.add('busy'); try { await run(v); } finally { busy = false; term.classList.remove('busy'); keep(); } };
$('#tform').addEventListener('submit', e => { e.preventDefault(); if (busy) return; const v = tin.value; tin.value = ''; tin.type = 'text'; go(v); });
tin.addEventListener('keydown', e => {
  if (e.key === 'ArrowUp') { e.preventDefault(); if (hi > 0) tin.value = hist[--hi]; }
  else if (e.key === 'ArrowDown') { e.preventDefault(); hi = Math.min(hist.length, hi+1); tin.value = hist[hi] || ''; }
  // Tab дописывает команду, а из пустого поля уводит дальше, как везде
  else if (e.key === 'Tab' && !e.shiftKey && tin.value) { const m = Object.keys(CMDS).filter(k => k.startsWith(tin.value)); if (!m.length || m[0] + ' ' === tin.value) return; e.preventDefault(); if (m.length === 1) tin.value = m[0] + ' '; else print(m.join('  '), 'dim'); }
  else if (e.key.length === 1) SND.key();
});
let lastFocus = null, hideT = 0;
const openT = async () => { clearTimeout(hideT); if (!term.hidden && term.classList.contains('on')) return; lastFocus = document.activeElement; term.hidden = false; requestAnimationFrame(() => term.classList.add('on')); SND.open(); foc();
  if (booted || back()) return; booted = busy = true;
  try { await typeLine('Подключаюсь к bekdiyar… L на связи', 'dim', 8); await say(HI);
    print('Вопросы без имён и контактов раз в неделю читает Бекдияр. Команды: <span class="c">help</span>', 'dim');
    chips([['показать работы', 'работы'], ['что умеет Бекдияр?'], ['сколько это стоит?'], ['оставить заявку', 'заявка'], NYEAR ? ['что тут новогоднего?'] : ['что тут можно нажать?', 'тур']]); } finally { busy = false; keep(); } };
const close = () => { mute(); term.classList.remove('on'); clearTimeout(hideT); hideT = setTimeout(() => { term.hidden = true; }, RM ? 0 : 250); lastFocus?.focus?.({preventScroll:true}); };
term.addEventListener('keydown', e => { if (e.key === 'Escape') { e.stopPropagation(); close(); } });
const isOpen = () => !term.hidden && term.classList.contains('on');
$('#termBtn').addEventListener('click', () => isOpen() ? close() : openT());
st.addEventListener('click', () => { openT().then(() => go('status')); });
$('.term-x').addEventListener('click', close);
addEventListener('keydown', e => { if ((e.key === '`' || e.key === '~' || e.key === 'ё' || e.key === 'Ё') && !/INPUT|TEXTAREA/.test(document.activeElement.tagName)) { e.preventDefault(); isOpen() ? close() : openT(); } });
out.addEventListener('click', e => { const c = e.target.closest('[data-run]'), k = e.target.closest('.wk:not(.on)'), w = k && k.querySelector('[data-play],[data-big]'); if (w) return show(w); if (c) { go(c.dataset.run); return; } if (FINE && !e.target.closest('a,video,.wks') && !getSelection().toString()) foc(); });
/* ---------- оценка сайта под контактами ---------- */
{ const f = $('#rate');
  if (f) { f.hidden = false;
    const NAMES = ['Плохо', 'Так себе', 'Нормально', 'Хорошо', 'Отлично'];
    const stars = [...f.querySelectorAll('[data-s]')], more = $('.rate-more', f), nm = $('.rate-n', f), msg = $('.rate-m', f), sub = $('button[type=submit]', f);
    let val = 0, busy = false;
    const done = t => { f.innerHTML = `<p class="rate-q">${t}</p>`; };
    let was = false; try { was = !!localStorage.rated; } catch (e) {}
    if (was) done('Спасибо, ваша оценка уже у Бекдияра.');
    else {
      const badL = $('.rate-bl', f), enough = t => t.length >= 6 && new Set(t.toLowerCase().replace(/[^a-zа-яёәіңғүұқөһ]/g, '')).size >= 3;
      const need = () => { const low = val <= 2; badL.textContent = low ? 'Что не понравилось, пару слов. Без этого низкая оценка не засчитается' : 'Что не понравилось'; f.bad.placeholder = low ? 'Например: долго грузится, мелкий текст' : 'Можно не заполнять'; f.bad.required = low; if (!low) { f.bad.removeAttribute('aria-invalid'); msg.textContent = ''; } };
      const paint = n => stars.forEach((b, i) => b.classList.toggle('on', i < n));
      const pick = n => { val = n; paint(n); stars.forEach((b, i) => { b.setAttribute('aria-checked', i + 1 === n); b.tabIndex = i + 1 === n ? 0 : -1; }); nm.textContent = `${n} из 5. ${NAMES[n - 1]}`; more.hidden = false; need(); };
      stars.forEach((b, i) => { b.tabIndex = i ? -1 : 0;
        b.addEventListener('click', () => pick(i + 1));
        b.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') paint(i + 1); });
        b.addEventListener('keydown', e => { const d = e.key === 'ArrowRight' || e.key === 'ArrowUp' ? 1 : e.key === 'ArrowLeft' || e.key === 'ArrowDown' ? -1 : 0; if (!d) return; e.preventDefault(); const n = Math.min(5, Math.max(1, (val || i + 1) + d)); pick(n); stars[n - 1].focus(); }); });
      $('.rate-s', f).addEventListener('pointerleave', () => paint(val));
      f.addEventListener('submit', async e => { e.preventDefault(); if (busy || !val) return;
        if (val <= 2 && !enough(f.bad.value.trim())) { SND.err(); f.bad.setAttribute('aria-invalid', 'true'); msg.textContent = 'Напишите пару слов, что не понравилось. Без этого низкая оценка не засчитается.'; f.bad.focus(); return; }
        f.bad.removeAttribute('aria-invalid'); busy = true; sub.disabled = true; msg.textContent = 'Отправляю…';
        let ok = false;
        try { const ctl = new AbortController(), to = setTimeout(() => ctl.abort(), 15000);
          const r = await fetch(TWIN_URL + '/rate', {method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({stars: val, good: f.good.value.trim(), bad: f.bad.value.trim()}), signal: ctl.signal});
          clearTimeout(to); ok = r.ok; } catch (e) {}
        if (ok) { SND.ok(); try { localStorage.rated = '1'; } catch (e) {} done('Спасибо! Оценка у Бекдияра.'); }
        else { SND.err(); busy = false; sub.disabled = false; msg.textContent = 'Не отправилось. Попробуйте ещё раз чуть позже.'; } });
    } } }

/* ---------- тур по сайту и приветствие от L ---------- */
const noirNow = () => !document.documentElement.dataset.skin;
const STEPS = [
  ['#termBtn', 'Терминал', 'Здесь живу я, L, ИИ-помощник Бекдияра. Покажу его работы, отвечу на вопросы и соберу заявку.'],
  ['#sndBtn', 'Звук', 'Включает и выключает звуки сайта: щелчки, лампочку, терминал.'],
  ['[aria-label="Сменить дизайн"]', 'Дизайн', 'У сайта три вида: Нуар, Мемы и Windows 98. Переключаются здесь.'],
  ['#lamp', 'Лампочка', 'Нажмите на неё, и сайт станет светлым. Ещё раз, и снова тёмным.'],
  ['.nav nav a.go', 'Написать', 'Кнопка ведёт к контактам: Telegram, WhatsApp и Instagram. Ниже на странице работы и кейсы с цифрами.'],
];
let tourEl = null, tourI = 0, tourSteps = [];
const tourPlace = () => { if (!tourEl) return; const [sel] = tourSteps[tourI], t = $(sel); if (!t) return;
  const z = +getComputedStyle(document.body).zoom || 1, r = t.getBoundingClientRect(), pad = 6, ring = tourEl.firstChild, card = tourEl.lastChild;
  const x = (r.left - pad) / z, y = (r.top - pad) / z, w = (r.width + pad * 2) / z, h = Math.min(r.height + pad * 2, 150) / z, vw = innerWidth / z;
  Object.assign(ring.style, {left: x + 'px', top: y + 'px', width: w + 'px', height: h + 'px'});
  const cw = Math.min(320, vw - 24); card.style.width = cw + 'px';
  card.style.left = Math.max(12, Math.min(vw - cw - 12, x + w / 2 - cw / 2)) + 'px'; card.style.top = (y + h + 14) + 'px'; };
const tourShow = () => { const [, ttl2, txt] = tourSteps[tourI], card = tourEl.lastChild, last = tourI === tourSteps.length - 1;
  card.innerHTML = `<p class="lt-h"><b>L</b><span>${esc(ttl2)}</span><i>${tourI + 1}/${tourSteps.length}</i></p><p class="lt-t">${esc(txt)}</p><div class="lt-b"><button type="button" data-t="skip">${last ? 'Спросить L' : 'Пропустить'}</button><button type="button" class="go" data-t="next">${last ? 'Понятно' : 'Дальше'}</button></div>`;
  tourPlace(); card.querySelector('.go').focus({preventScroll: true}); };
const tourEnd = () => { if (!tourEl) return; tourEl.remove(); tourEl = null; removeEventListener('resize', tourPlace); try { localStorage.lhi = '1'; } catch (e) {} };
const tourStart = () => { if (tourEl || !noirNow()) return; hiEnd(); if (isOpen()) close(); $('.skinp')?.classList.remove('on');
  tourSteps = STEPS.filter(([sel]) => { const t = $(sel); return t && t.getBoundingClientRect().width > 0; }); if (!tourSteps.length) return;
  scrollTo({top: 0, behavior: 'auto'}); tourI = 0;
  tourEl = document.createElement('div'); tourEl.className = 'ltour'; tourEl.setAttribute('role', 'dialog'); tourEl.setAttribute('aria-label', 'Тур по сайту');
  tourEl.innerHTML = '<i class="lt-ring"></i><div class="lt-card"></div>'; document.body.append(tourEl);
  tourEl.addEventListener('click', e => { const b = e.target.closest('[data-t]'); if (!b) return;
    if (b.dataset.t === 'next' && tourI < tourSteps.length - 1) { tourI++; return tourShow(); }
    const ask = b.dataset.t === 'skip' && tourI === tourSteps.length - 1; tourEnd(); if (ask) openT(); });
  addEventListener('resize', tourPlace); tourShow(); };
addEventListener('keydown', e => { if (e.key === 'Escape') tourEnd(); });
window.LTOUR = {start: tourStart};
let hiEl = null;
const hiEnd = () => { if (!hiEl) return; hiEl.remove(); hiEl = null; try { localStorage.lhi = '1'; } catch (e) {} };
const hiShow = () => { if (hiEl || tourEl || !noirNow() || isOpen()) return;
  hiEl = document.createElement('div'); hiEl.className = 'lhi'; hiEl.setAttribute('role', 'dialog'); hiEl.setAttribute('aria-label', 'Приветствие от L');
  hiEl.innerHTML = '<button type="button" class="lhi-x" data-h="x" aria-label="Закрыть">×</button><p class="lhi-h"><b>L</b><span>ИИ-помощник Бекдияра</span></p><p class="lhi-t">Это портфолио Бекдияра. Он делает ролики, сайты и ботов на заказ, здесь его работы и контакты. Показать, что тут есть?</p><div class="lt-b"><button type="button" data-h="ask">Спросить L</button><button type="button" class="go" data-h="tour">Показать</button></div>';
  document.body.append(hiEl); requestAnimationFrame(() => hiEl && hiEl.classList.add('on'));
  hiEl.addEventListener('click', e => { const b = e.target.closest('[data-h]'); if (!b) return; const k = b.dataset.h; hiEnd(); if (k === 'tour') tourStart(); else if (k === 'ask') openT(); }); };
if (!onWorks && !on404) { let seen = false; try { seen = !!localStorage.lhi; } catch (e) {}
  if (location.hash === '#tour') setTimeout(tourStart, 1200); else if (!seen) {
    // на низких экранах карточка закрыла бы кнопки первого экрана: ждём, пока человек начнёт листать
    if (innerHeight < 620) addEventListener('scroll', () => setTimeout(hiShow, 500), {once: true, passive: true});
    else setTimeout(hiShow, RM ? 1200 : innerWidth <= 700 ? 2600 : 6500); } }

}

/* стопка полароидов в «Обо мне»: клик листает мемы */
(() => {
  const ph = document.querySelector('.pstack .photo'); if (!ph) return;
  const img = ph.querySelector('img'), cap = ph.querySelector('.ph-n');
  const L = [
    ['v/me.webp', '1/1', img.alt],
    ['v/m1.webp', '1/1', 'Мем: селфи снизу, подпись «Заработало с первого раза»'],
    ['v/m2.webp', '4/3', 'Мем: лежу на ковре, подпись «А давайте вернём первый вариант»'],
    ['v/m3.webp', '4/3', 'Мем: в большом пиджаке у телевизора с графиком, подпись «Вайбы растут»'],
    ['v/m4.webp', '4/3', 'Мем: сижу в ванне и говорю с собакой, подпись «Вот такая фигня, собачка»'],
    ['v/m5.webp', '4/3', 'Мем: кот сидит на ноутбуке, подпись «Код-ревью. Старший разработчик недоволен»'],
    ['v/m6.webp', '4/3', 'Мем: во дворе дымит мусорный бак, подпись «Кто трогал сервер? Не я»'],
    ['v/m7.webp', '4/3', 'Мем: пью чай на кухне в дыму, подпись «Прод упал. Всё нормально»'],
  ];
  let i = 0, busy = false;
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const pre = n => { const im = new Image(); im.src = L[n % L.length][0]; return im; };
  const show = () => { const [src, ar, alt] = L[i]; img.src = src; img.alt = alt; img.style.setProperty('--ar', ar); cap.textContent = `${i + 1}/${L.length}`; pre(i + 1); };
  const next = () => {
    if (busy) return; busy = true; i = (i + 1) % L.length;
    const im = pre(i), swap = () => { show(); ph.classList.remove('fly'); setTimeout(() => busy = false, still ? 0 : 320); };
    if (still) return swap();
    ph.classList.add('fly');
    const ready = im.decode ? im.decode().catch(() => {}) : Promise.resolve();
    Promise.all([ready, new Promise(r => setTimeout(r, 300))]).then(swap);
  };
  ph.addEventListener('click', next);
  ph.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); next(); } });
  ph.addEventListener('pointerenter', () => pre(1), {once: true});
})();

/* терминал на телефоне: поднимаем над клавиатурой */
(() => {
  const t = document.querySelector('.term'), vv = window.visualViewport; if (!t || !vv) return;
  const fit = () => {
    const kb = Math.max(0, document.documentElement.clientHeight - vv.height - vv.offsetTop);
    if (kb > 80) { t.style.top = (vv.offsetTop + 6) + 'px'; t.style.bottom = 'auto'; t.style.height = Math.max(180, vv.height - 12) + 'px'; const o = t.querySelector('.term-out'); if (o) o.scrollTop = o.scrollHeight; }
    else { t.style.top = ''; t.style.bottom = ''; t.style.height = ''; }
  };
  vv.addEventListener('resize', fit); vv.addEventListener('scroll', fit);
})();

/* выбор дизайна: плашка при первом заходе и кнопка в шапке */
(() => {
  const SK = [['noir', 'Нуар'], ['mem', 'Мемы'], ['w98', 'Windows 98']], V = 13, root = document.documentElement, ROOT = root.classList.contains('e404') ? document.currentScript.src.replace(/[^/]*$/, '') : '';
  // цифры первого экрана запоминаем до того, как страница начнёт их отсчитывать с нуля
  window.W98LOG = [...document.querySelectorAll('.log li')].map(li => [li.querySelector('b').textContent.trim(), li.querySelector('span').textContent.trim()]);
  const w98 = on => { if (window.W98) return W98.toggle(on); if (!on) return;
    const sc = document.createElement('script'); sc.src = ROOT + 'skins/w98.js?v=' + V; sc.onerror = () => apply('noir'); document.head.append(sc); };
  let saved = null; try { saved = localStorage.skin || null; } catch (e) {}
  const cur = () => root.dataset.skin || 'noir';
  const apply = k => {
    let l = document.getElementById('skin-css');
    if (k === 'noir') { l && l.remove(); delete root.dataset.skin; }
    else { if (!l) { l = document.createElement('link'); l.rel = 'stylesheet'; l.id = 'skin-css'; document.head.append(l); }
      l.href = ROOT + 'skins/' + k + '.css?v=' + V; root.dataset.skin = k; }
    try { localStorage.skin = k; } catch (e) {}
    p.querySelectorAll('[data-k]').forEach(b => b.setAttribute('aria-pressed', b.dataset.k === k));
    w98(k === 'w98');
    dispatchEvent(new Event('resize'));
  };
  const p = document.createElement('div'); p.className = 'skinp'; p.setAttribute('role', 'dialog'); p.setAttribute('aria-label', 'Выбор дизайна');
  p.innerHTML = '<div class="skinp-h"><b>Выберите дизайн</b><button type="button" aria-label="Закрыть">×</button></div><div class="skinp-g">' +
    SK.map(([k, n]) => `<button type="button" data-k="${k}"${k === 'soon' ? ' disabled' : ''} aria-pressed="${k === cur()}"><i class="sk-${k}"></i>${n}</button>`).join('') + '</div>';
  document.body.append(p);
  const open = () => p.classList.add('on'); window.SKIN = {open}; const close = () => { p.classList.remove('on'); try { localStorage.skin = cur(); } catch (e) {} };
  p.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; b.dataset.k ? apply(b.dataset.k) : close(); });
  addEventListener('keydown', e => { if (e.key === 'Escape') p.classList.remove('on'); });
  const tools = document.querySelector('.nav-tools');
  if (tools) { const b = document.createElement('button'); b.type = 'button'; b.className = 'ico'; b.setAttribute('aria-label', 'Сменить дизайн'); b.title = 'Дизайн';
    b.innerHTML = '<svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="6.5" fill="none" stroke="currentColor" stroke-width="1.4"/><path d="M8 1.5a6.5 6.5 0 0 1 0 13z" fill="currentColor"/></svg>';
    b.addEventListener('click', () => p.classList.contains('on') ? p.classList.remove('on') : open()); tools.append(b); }
  if (cur() === 'w98') w98(true);
})();

/* мемы для дизайна «Мемы»: подпись вшита в саму картинку (v/mc*.jpg, исходники без текста v/mm*.jpg). В остальных дизайнах скрыты */
(() => {
  const M = [
    ['.hero .name', 'after', 8, 'Я, когда спрашивают, кто делал этот сайт', 'Бекдияр в тёмных очках стоит под струями воды с каменным лицом'],
    ['.sl[data-i="0"]', 'in', 3, 'Клиент открыл статистику ролика', 'Бекдияр смотрит вверх со слезами на глазах'],
    ['.sl[data-i="1"]', 'in', 7, 'Смотрю отчёт по рекламе:\n35 переписок за $78', 'Бекдияр в зале одобрительно поджал губы'],
    ['.sl[data-i="2"]', 'in', 9, 'Я после 44 видеоуроков по ПДД', 'Нарисованный солдат с лицом Бекдияра смотрит в пустоту'],
    ['.sl[data-i="3"]', 'in', 10, 'Клиент читает пост, который пришёл на согласование', 'Бекдияр щурится в телефон, прижав кулак ко рту'],
    ['#works .tiles', 'before', 6, 'Мы с клиентом за минуту до публикации ролика', 'Два Бекдияра молятся с закрытыми глазами'],
    ['.ai-intro', 'in', 12, 'Я, пока ИИ делает рутину', 'Бекдияр лежит на траве, закинув ноги за спину'],
    ['.svc > div:nth-child(2)', 'in', 5, 'Текст в ролике уехал под кнопки Instagram', 'Бекдияр в костюме устало держится за переносицу'],
    ['.svc > div:nth-child(4)', 'in', 1, 'Прощаюсь с таблицей, по которой посты выкладывали вручную', 'Бекдияр радостно смотрит, как горит лист бумаги'],
    ['.svc > div:nth-child(6)', 'in', 11, '— Можно спросить цену?\n— Вам уже ответили', 'Бекдияр смотрит в телефон и останавливает собеседницу ладонью'],
    ['.price', 'in', 4, 'Я, когда спрашивают цену, а задачу ещё не описали', 'Бекдияр с раздутыми щеками молчит'],
    ['.contact .bb', 'before', 2, 'Давайте сюда вашу задачу', 'Бекдияр в кожаной куртке протягивает руку ладонью вверх']
  ];
  M.forEach(([sel, how, n, cap, alt]) => {
    const t = document.querySelector(sel); if (!t) return;
    const f = document.createElement('figure'); f.className = 'mm';
    const i = document.createElement('img'); i.src = 'v/mc' + n + '.jpg' + (n === 9 ? '?v=2' : ''); i.alt = alt + '. Подпись: «' + cap.replace('\n', ' ') + '»'; i.loading = 'lazy'; i.decoding = 'async';
    f.append(i);
    how === 'in' ? t.append(f) : how === 'after' ? t.after(f) : t.before(f);
  });
  // заголовок контактов вместо билборда (билборд остаётся только в «Нуаре»)
  const bb = document.querySelector('.contact .bb');
  if (bb) { const h = document.createElement('h2'); h.className = 'mm-h'; h.textContent = 'Есть задача? Пишите'; document.querySelector('.contact .mm').before(h); }
  // фото в «Обо мне» вместо полароида
  const ps = document.querySelector('.about .pstack');
  if (ps) { const f = document.createElement('figure'); f.className = 'mm mm-ph'; const i = new Image(); i.src = 'v/m3.webp'; i.loading = 'lazy'; i.decoding = 'async';
    i.alt = 'Бекдияр в большом пиджаке у телевизора с графиком, подпись «Вайбы растут»'; f.append(i); ps.after(f); }
  // как в чате: блоки приходят сообщениями, заголовки и подписи печатаются по буквам
  const root = document.documentElement;
  if (window.S && !S.RM && window.IntersectionObserver) {
    [['.mm'], ['.sl-text > *', .07], ['.sl-media'], ['#works .head']].forEach(([sel, step]) => S.mark(sel, step, 'mrv'));
    const T = [...document.querySelectorAll('main h2:not(.bb-h)')].map(el => {
      const tn = [...el.childNodes].filter(n => n.nodeType === 3 && n.textContent.trim()).pop(); return tn && {el, tn, txt: tn.textContent}; }).filter(Boolean);
    const type = ({el, tn, txt}) => { el.style.minHeight = el.offsetHeight + 'px'; tn.textContent = ''; el.classList.add('typing'); let i = 0;
      const id = setInterval(() => { i++; tn.textContent = txt.slice(0, i);
        if (i >= txt.length) { clearInterval(id); el.classList.remove('typing'); el.style.minHeight = ''; } }, 26); };
    const tio = new IntersectionObserver(es => es.forEach(e => { if (!e.isIntersecting) return; tio.unobserve(e.target);
      if (root.dataset.skin === 'mem') type(T.find(x => x.el === e.target)); }), {threshold: .6});
    T.forEach(t => tio.observe(t.el));
  }
})();
