// общее для всех страниц: шапка подстраивается под фон, «пиксельный» текст на ссылках и кнопках, «наверх»
(() => {
  const st = document.createElement('style');
  st.textContent = `.top{transition:color .25s}.top.tn{mix-blend-mode:normal!important;color:#fff!important}
.top.tn .btn,.top.tn .btn:hover,.top.tn .mb{background:#fff!important;color:var(--tb,#111)!important}
.top.tn nav a:hover,.top.tn nav span:hover{color:#fff!important;opacity:.7}
.top:not(.tn) nav a:hover,.top:not(.tn) nav span:hover,.top:not(.tn) .back:hover{color:#d0c300!important}
.top nav a.on{color:inherit!important;text-decoration:none;position:relative}
.top nav a.on::before{content:"";position:absolute;left:0;right:0;top:-10px;height:4px;background:radial-gradient(circle,var(--dc,#d0c300) 1.3px,transparent 1.8px) 0 50%/7px 4px repeat-x}
.top.tn nav a.on::before{--dc:#fff}
::selection{background:#2f3cff;color:#fff}::-moz-selection{background:#2f3cff;color:#fff}
.sc-lock{display:inline-flex;justify-content:center;white-space:nowrap;overflow:hidden}`;
  document.head.append(st);
  // 1. шапка: над тёмным или синим фоном — белый текст без инверсии (никакого жёлтого)
  const top = document.querySelector('.top');
  if (top) {
    const Z = [['#hook,[data-tone=blue]', '#2f3cff'], ['.dark,#end,.end,.sfoot,[data-tone=dark]', '#111']];
    let tk = 0; const tone = () => { tk = 0; const r = top.getBoundingClientRect(), y = r.top + r.height / 2; let c = '';
      for (const [sel, col] of Z) for (const e of document.querySelectorAll(sel)) { const b = e.getBoundingClientRect(); if (b.height && b.top <= y && b.bottom >= y && getComputedStyle(e).visibility !== 'hidden') { c = col; break } }
      top.classList.toggle('tn', !!c); if (c) top.style.setProperty('--tb', c) };
    const q = () => { if (!tk) tk = requestAnimationFrame(tone) };
    addEventListener('scroll', q, { passive: true }); addEventListener('resize', q); addEventListener('load', q); setInterval(q, 600); q();
  }
  // 2. текст ссылок и кнопок перебирается пикселями, кнопка при этом не меняет размер
  const GL = '█▓▒░';
  const scr = el => {
    if (el._s || el.children.length) return; const t = el._t0 || (el._t0 = el.textContent); el._s = 1;
    const w = el.offsetWidth, isBtn = getComputedStyle(el).display.includes('flex') || el.classList.contains('btn');
    if (isBtn) { el.style.width = w + 'px'; el.classList.add('sc-lock') } else el.style.minWidth = w + 'px';
    let f = 0; (function s() { let o = ''; for (let i = 0; i < t.length; i++) o += t[i] === ' ' ? ' ' : (i < f - 3 ? t[i] : GL[(Math.random() * 4) | 0]); el.textContent = o; f++; if (f - 3 < t.length) setTimeout(s, 24); else { el.textContent = t; el._s = 0; if (isBtn) { el.style.width = ''; el.classList.remove('sc-lock') } } })();
  };
  const bind = () => document.querySelectorAll('.top nav a,.top nav span,.top .back,.foot a,.sfoot .ft a,#mm nav a').forEach(e => { if (e._sb || e.classList.contains('btn')) return; e._sb = 1; e.addEventListener('mouseenter', () => scr(e)) });
  bind(); addEventListener('load', bind);
  // 3. «наверх» работает всегда
  document.addEventListener('click', e => { const a = e.target.closest('.up,[data-up]'); if (!a) return; e.preventDefault(); scrollTo({ top: 0, behavior: 'smooth' }) });
  // 4. RU/EN — тоже через пиксельный переход
  document.addEventListener('click', e => {
    const a = e.target.closest('.lang a[href]'); if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey) return;
    e.preventDefault(); const h = a.getAttribute('href'), o = document.createElement('div'), n = 24 * (Math.ceil(innerHeight / (innerWidth / 24)) + 2);
    o.style.cssText = 'position:fixed;inset:0;z-index:2147483646;display:grid;grid-template-columns:repeat(24,1fr);grid-auto-rows:calc(100vw/24);align-content:start;overflow:hidden;pointer-events:none';
    o.innerHTML = '<i style="background:#2f3cff;opacity:0;transform:scale(1.06)"></i>'.repeat(n); document.body.append(o);
    [...o.children].sort(() => Math.random() - .5).forEach((x, i, A) => setTimeout(() => x.style.opacity = 1, i / A.length * 480)); setTimeout(() => location.href = h, 600);
  });
  // 5. плавная прокрутка колесом (только мышь/тачпад на компьютере)
  if (matchMedia('(pointer:fine)').matches && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    let tgt = scrollY, cur = scrollY, run = false, mine = false;
    const max = () => document.documentElement.scrollHeight - innerHeight;
    const step = () => { cur += (tgt - cur) * .075; if (Math.abs(tgt - cur) < .5) { cur = tgt; run = false } mine = true; scrollTo(0, cur); if (run) requestAnimationFrame(step) };
    addEventListener('wheel', e => {
      if (e.ctrlKey || e.defaultPrevented) return;
      for (let n = e.target; n && n !== document.body; n = n.parentElement) { if (n.nodeType !== 1) continue; const c = getComputedStyle(n); if (/(auto|scroll)/.test(c.overflowY) && n.scrollHeight > n.clientHeight + 1) return; if (n.matches('#mm,.drw')) return }
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
      e.preventDefault(); if (!run) { tgt = cur = scrollY } tgt = Math.max(0, Math.min(max(), tgt + e.deltaY * (e.deltaMode === 1 ? 40 : 1)));
      if (!run) { run = true; requestAnimationFrame(step) }
    }, { passive: false });
    addEventListener('scroll', () => { if (mine) { mine = false; return } if (!run) tgt = cur = scrollY }, { passive: true });
  }

  // 6. «Сайт за 2 дня»: попап с подробностями (в каталоге и блоге)
  const EN = document.documentElement.lang === 'en';
  const XP = EN ? `<span class="k">new · express website</span><h3>Website in&nbsp;2&nbsp;days</h3><p class="pr2">25,000 ₽</p><p>When you need a website right now: a launch, an event, testing an idea or a first page for a business. A unique design, not a template: part of the visuals is made with AI, so it’s fast and affordable.</p><div class="lb2">How the 2 days go</div><div class="dd"><b>Day 1</b><p>We discuss the task, I put together the structure and copy, we agree on the style.</p></div><div class="dd"><b>Day 2</b><p>I design and build the website, connect the domain and launch.</p></div><div class="lb2">What you get</div><ul><li>a one-page website with a unique design</li><li>a mobile version</li><li>contact buttons for Telegram or WhatsApp</li><li>a connected domain and basic SEO setup</li><li>a contract and a receipt</li></ul><div class="lb2">Not a fit if</div><p class="w">You need a catalog, a user account or CRM integrations — that’s a separate project, I’ll name the timeline after we talk.</p><a class="btn" data-tg>I want a website in 2 days →</a>`
    : `<span class="k">новое · экспресс-сайт</span><h3>Сайт за&nbsp;2&nbsp;дня</h3><p class="pr2">25 тыс. ₽</p><p>Когда сайт нужен уже сейчас: запуск, мероприятие, проверка идеи или первая страница для бизнеса. Уникальный дизайн, а&nbsp;не&nbsp;шаблон: часть визуала делаю с&nbsp;нейросетями, поэтому быстро и&nbsp;недорого.</p><div class="lb2">Как проходят 2 дня</div><div class="dd"><b>День 1</b><p>Обсуждаем задачу, собираю структуру и&nbsp;тексты, согласуем стиль.</p></div><div class="dd"><b>День 2</b><p>Делаю дизайн, собираю сайт, подключаю домен и&nbsp;запускаю.</p></div><div class="lb2">Что получите</div><ul><li>одностраничный сайт с&nbsp;уникальным дизайном</li><li>мобильную версию</li><li>кнопки связи в&nbsp;Telegram или WhatsApp</li><li>подключённый домен и&nbsp;базовую SEO-настройку</li><li>договор и&nbsp;чек как самозанятая</li></ul><div class="lb2">Кому не&nbsp;подойдёт</div><p class="w">Если нужен каталог, личный кабинет или интеграции с&nbsp;CRM — это отдельный проект, расскажу сроки после обсуждения.</p><a class="btn" data-tg>Хочу сайт за 2 дня →</a>`;
  const ps = document.createElement('style');
  ps.textContent = `.xpd{position:fixed;inset:0;z-index:9000;visibility:hidden}.xpd.on{visibility:visible}
.xpd .dim{position:absolute;inset:0;background:rgba(17,17,17,.45);opacity:0;transition:opacity .35s}.xpd.on .dim{opacity:1}
.xpd .pn{position:absolute;top:0;right:0;bottom:0;width:min(600px,100vw);overflow:auto;overscroll-behavior:contain;background:#fff;color:#111;padding:64px 44px 40px;visibility:hidden;font:400 14px/1.55 'IBM Plex Mono',monospace}.xpd.pv .pn{visibility:visible}
.xpd .x{position:absolute;top:0;right:min(600px,100vw);width:48px;height:48px;border:0;background:#2f3cff;color:#fff;font:300 26px/1 'Inter Tight';cursor:pointer;z-index:3;visibility:hidden}.xpd.pv .x{visibility:visible}.xpd .x:hover{background:#111}
.xpd .pg{position:absolute;top:0;right:0;bottom:0;width:min(600px,100vw);display:grid;grid-template-columns:repeat(10,1fr);align-content:start;overflow:hidden;pointer-events:none;z-index:2}.xpd .pg i{background:#2f3cff;opacity:0;aspect-ratio:1;transform:scale(1.04)}.xpd .pg i.on{opacity:1}
.xpd .k{font-size:11px;color:#2f3cff;text-transform:uppercase;letter-spacing:.04em}.xpd h3{font:500 34px/1.1 'Inter Tight';letter-spacing:-.03em;margin:14px 0 6px}.xpd .pr2{font:500 22px/1 'Inter Tight';color:#2f3cff;margin-bottom:18px}
.xpd .lb2{font:600 17px/1.2 'Inter Tight';margin:24px 0 8px}.xpd .dd{display:grid;grid-template-columns:70px 1fr;gap:10px;margin:6px 0}.xpd .dd b{font-weight:500;color:#2f3cff}.xpd ul{padding-left:18px}.xpd .w{color:#777}
.xpd .btn{display:inline-flex;margin-top:24px;padding:14px 22px;border-radius:999px;background:#111;color:#fff;font:500 15px/1 'Inter Tight';transition:background .25s}.xpd .btn:hover{background:#2f3cff}
@media (max-width:760px){.xpd .pn{top:auto;max-height:88vh;width:100vw;padding:56px 5vw 30px}.xpd .x{right:0}.xpd .pg{top:auto;width:100vw}}
.xtag{display:inline-block;margin-left:8px;padding:3px 7px;border-radius:999px;background:#2f3cff;color:#fff;font:500 10px/1 'IBM Plex Mono',monospace;vertical-align:middle}
.nfo2{display:inline-grid;place-items:center;width:18px;height:18px;margin-left:6px;border-radius:50%;background:#fff;color:#111;font:600 11px/1 'Inter Tight';vertical-align:middle}`;
  document.head.append(ps);
  let xd;
  const xpOpen = () => {
    if (!xd) { xd = document.createElement('div'); xd.className = 'xpd'; xd.innerHTML = `<div class="dim"></div><div class="pg"></div><button class="x" aria-label="${EN ? 'Close' : 'Закрыть'}">×</button><div class="pn">${XP}</div>`; document.body.append(xd); xd.querySelector('.dim').onclick = xd.querySelector('.x').onclick = xpClose }
    const pn = xd.querySelector('.pn'), g = xd.querySelector('.pg');
    xd.classList.add('on'); const h = pn.offsetHeight, w = pn.offsetWidth; g.style.top = (innerHeight - h) + 'px'; xd.querySelector('.x').style.top = innerWidth < 761 ? (innerHeight - h) + 'px' : '0';
    g.innerHTML = '<i></i>'.repeat(10 * Math.ceil(h / (w / 10))); const cs = [...g.children].sort(() => Math.random() - .5);
    cs.forEach((x, i) => setTimeout(() => x.classList.add('on'), i / cs.length * 260)); setTimeout(() => xd.classList.add('pv'), 300); cs.forEach((x, i) => setTimeout(() => x.classList.remove('on'), 340 + i / cs.length * 360));
  };
  const xpClose = () => { const cs = [...xd.querySelectorAll('.pg i')].sort(() => Math.random() - .5); cs.forEach((x, i) => setTimeout(() => x.classList.add('on'), i / cs.length * 220)); setTimeout(() => xd.classList.remove('pv', 'on'), 260); setTimeout(() => cs.forEach(x => x.classList.remove('on')), 300) };
  document.addEventListener('click', e => { if (e.target.closest('[data-xp]')) { e.preventDefault(); xpOpen() } });
  addEventListener('keydown', e => { if (e.key === 'Escape' && xd && xd.classList.contains('on')) xpClose() });
})();

/* типограф: без висящих предлогов, союзов, чисел и тире */
(() => {
  const W = 'в|во|без|до|из|к|ко|на|над|о|об|обо|от|по|под|при|про|с|со|у|за|для|и|а|но|да|не|ни|или|же|ли|бы|что|как|из-за|a|an|the|of|to|in|on|at|by|for|and|or|is|i';
  const re1 = new RegExp('(^|[\\s\\u00a0(«"])(' + W + ') ', 'giu');
  const fix = t => t
    .replace(re1, '$1$2\u00a0').replace(re1, '$1$2\u00a0')
    .replace(/(\d[\d+%–-]*) (?=[^\s\d])/g, '$1\u00a0')
    .replace(/ ([—–])/g, '\u00a0$1');
  const SKIP = /^(SCRIPT|STYLE|TEXTAREA|INPUT|CODE|PRE|SVG)$/;
  const run = root => {
    const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, { acceptNode: n => n.parentNode && !SKIP.test(n.parentNode.nodeName) && /\S \S/.test(n.data) ? 1 : 2 });
    let n; while ((n = w.nextNode())) { const v = fix(n.data); if (v !== n.data) n.data = v; }
  };
  const go = () => run(document.body);
  document.readyState === 'loading' ? addEventListener('DOMContentLoaded', go) : go();
  addEventListener('load', go);
  const P = new Set(); new MutationObserver(ms => { const was = P.size; ms.forEach(m => m.addedNodes.forEach(x => { const e = x.nodeType === 1 ? x : x.parentNode; if (e) P.add(e) })); if (!was && P.size) requestAnimationFrame(() => { P.forEach(e => e.isConnected && run(e)); P.clear() }) }).observe(document.documentElement, { childList: true, subtree: true });
})();

/* частые вопросы в статьях — как переписка на главной */
(() => {
  const go = () => {
    const qs = [...document.querySelectorAll('details.fq')]; if (!qs.length) return;
    const EN = document.documentElement.lang === 'en';
    const st = document.createElement('style');
    st.textContent = `.fqchat{--qb:#2f3cff;display:flex;flex-direction:column;gap:14px;margin-top:18px}
.fqchat .msgs{min-height:220px;display:flex;flex-direction:column;gap:10px;justify-content:flex-end}
.fqchat .crow{display:flex;align-items:flex-end;gap:8px}.fqchat .crow.me{justify-content:flex-end}
.fqchat .mq2{position:relative;max-width:78%;padding:9px 14px 20px;border-radius:18px;font:400 15px/1.45 'Inter Tight',sans-serif;letter-spacing:-.01em;animation:fqpop .45s cubic-bezier(.2,.7,.2,1)}
.fqchat .mq2.me{background:var(--qb);color:#fff;border-bottom-right-radius:4px}
.fqchat .mq2.her,.fqchat .mq2.typing{background:#f1f1f1;border-bottom-left-radius:4px}
.fqchat .mq2 .tm{position:absolute;right:12px;bottom:5px;font:400 10px/1 'IBM Plex Mono',monospace;opacity:.6}
.fqchat .typing{display:flex;gap:5px;padding:12px 16px}.fqchat .typing i{width:7px;height:7px;border-radius:50%;background:#111;opacity:.35;animation:fqtp 1s infinite}
.fqchat .typing i:nth-child(2){animation-delay:.15s}.fqchat .typing i:nth-child(3){animation-delay:.3s}
.fqchat .av{flex:none;width:34px;height:34px;border-radius:50%;object-fit:cover;object-position:50% 30%}
.fqchat .av.cl{display:grid;place-items:center;background:#ececec}.fqchat .av.cl svg{width:18px;height:18px;fill:#2f3cff;shape-rendering:crispEdges}
.fqchat .chips{display:flex;flex-wrap:wrap;gap:8px}
.fqchat .chips button{font:400 13px/1.3 'IBM Plex Mono',monospace;padding:9px 14px;border-radius:999px;border:1px solid #111;background:transparent;color:inherit;cursor:pointer;text-align:left;transition:background .25s,color .25s,border-color .25s}
.fqchat .chips button:hover,.fqchat .chips button.on{background:var(--qb);border-color:var(--qb);color:#fff}
@keyframes fqpop{from{opacity:0;transform:translateY(12px) scale(.97)}}@keyframes fqtp{50%{opacity:1}}
@media (max-width:760px){.fqchat .mq2{max-width:84%;font-size:14px}}`;
    document.head.append(st);
    const data = qs.map(d => [d.querySelector('summary').textContent, d.querySelector('p') ? d.querySelector('p').innerHTML : '']);
    const box = document.createElement('div'); box.className = 'fqchat';
    box.innerHTML = '<div class="msgs"></div><div class="chips"></div>';
    qs[0].before(box); qs.forEach(d => d.remove());
    const m = box.querySelector('.msgs'), ch = box.querySelector('.chips'); let tm;
    const AV = '<img class="av" src="assets/kate-photo.webp" alt="">',
      CL = '<span class="av cl"><svg viewBox="0 0 8 8"><path d="M3 1h2v1h1v2H5v1H3V4H2V2h1zM1 6h6v2H1z"/></svg></span>';
    const row = (who, h) => '<div class="crow ' + who + '">' + (who === 'her' ? AV : '') + h + (who === 'me' ? CL : '') + '</div>';
    const show = i => {
      clearTimeout(tm); [...ch.children].forEach((b, j) => b.classList.toggle('on', j === i));
      const d = new Date(), T = String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0');
      m.innerHTML = row('me', '<div class="mq2 me">' + data[i][0] + '<span class="tm">' + T + ' ✓✓</span></div>') + row('her', '<div class="mq2 typing"><i></i><i></i><i></i></div>');
      tm = setTimeout(() => { m.lastChild.querySelector('.mq2').outerHTML = '<div class="mq2 her">' + data[i][1] + '<span class="tm">' + T + '</span></div>' }, 900);
    };
    data.forEach(([q], i) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = q; b.onclick = () => show(i); ch.append(b) });
    show(0);
  };
  document.readyState === 'loading' ? addEventListener('DOMContentLoaded', go) : go();
})();

/* шапка на телефоне: логотип слева, кнопки прижаты вправо */
(() => { const st = document.createElement('style'); st.textContent = '@media (max-width:760px){.top{display:flex!important;justify-content:space-between;gap:8px}.top .tr{margin-left:auto;display:flex;align-items:center;gap:8px}.top .logo{flex:none}}@media (max-width:380px){.top .logo{font-size:14px}.top .tr .btn{padding-left:14px;padding-right:14px}}'; document.head.append(st) })();
