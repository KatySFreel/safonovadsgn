// общее для всех страниц: шапка подстраивается под фон, «пиксельный» текст на ссылках и кнопках, «наверх»
(() => {
  const st = document.createElement('style');
  st.textContent = `.top{transition:color .25s}.top.tn{mix-blend-mode:normal!important;color:#fff!important}
.top.tn .btn,.top.tn .btn:hover,.top.tn .mb{background:#fff!important;color:var(--tb,#111)!important}
.top.tn nav a:hover,.top.tn nav span:hover{color:#fff!important;opacity:.7}
.top:not(.tn) nav a:hover,.top:not(.tn) nav span:hover,.top:not(.tn) .back:hover{color:#d0c300!important}.top.sc:not(.tn) nav a:hover,.top.sc:not(.tn) nav span:hover,.top.sc:not(.tn) .back:hover{color:#2f3cff!important}html.sf .top{mix-blend-mode:normal!important}html.sf .top:not(.tn){color:#111!important}html.sf .top:not(.tn) .btn,html.sf .top:not(.tn) .mb{background:#111!important;color:#fff!important}html.sf .top:not(.tn) .btn:hover{background:#2f3cff!important}html.sf .top:not(.tn) nav a:hover,html.sf .top:not(.tn) nav span:hover,html.sf .top:not(.tn) .back:hover{color:#2f3cff!important}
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
      const K = innerWidth * 5 / 36;
      for (const [sel, col] of Z) for (const e of document.querySelectorAll(sel)) { const b = e.getBoundingClientRect(), px = e.classList.contains('pxs'), kt = 0, kb = px && !e.classList.contains('nob') ? K : 0; if (b.height && b.top + kt <= y && b.bottom - kb >= y && getComputedStyle(e).visibility !== 'hidden') { c = col; break } }
      top.classList.toggle('tn', !!c); if (c) top.style.setProperty('--tb', c); window._hbs && _hbs() };
    const q = () => { if (!tk) tk = requestAnimationFrame(tone) };
    addEventListener('scroll', q, { passive: true }); addEventListener('resize', q); addEventListener('load', q); setInterval(q, 600); q();
    // при скролле: шапка поджимается к верху, под ней подложка цвета фона с размытием, которая мягко рассеивается книзу
    const hb = document.createElement('div'); hb.id = 'hblur'; document.body.append(hb);
    const st = document.createElement('style'); st.textContent = 'html{scrollbar-gutter:stable}.top{transition:top .3s,color .45s}.top .btn,.top .mb{transition:background-color .45s,color .45s}.top.sc{top:12px!important;mix-blend-mode:normal!important}.top.sc:not(.tn){color:#111!important}.top.sc:not(.tn) .btn,.top.sc:not(.tn) .mb{background:#111!important;color:#fff!important}.top.sc:not(.tn) .btn:hover{background:#2f3cff!important;color:#fff!important}#hblur{position:fixed;left:0;right:0;top:0;height:calc(var(--hbh,66px) + 26px);z-index:39;pointer-events:none;background-color:rgba(255,255,255,.97);-webkit-mask:linear-gradient(#000 0,#000 calc(100% - 30px),rgba(0,0,0,.45) calc(100% - 14px),transparent);mask:linear-gradient(#000 0,#000 calc(100% - 30px),rgba(0,0,0,.45) calc(100% - 14px),transparent);opacity:0;transition:opacity .45s,background-color .45s}#hblur.on{opacity:1}';
    document.head.append(st);
    const hbs = () => { if (document.querySelector('.drw.on') || document.documentElement.classList.contains('xlock')) return; const on = scrollY > 10; top.classList.toggle('sc', on); hb.classList.toggle('on', on);
      const tn = top.classList.contains('tn'), c = tn ? (top.style.getPropertyValue('--tb').trim() || '#111') : '';
      hb.style.backgroundColor = !tn ? 'rgba(255,255,255,.97)' : c === '#2f3cff' ? 'rgba(47,60,255,.97)' : 'rgba(17,17,17,.97)';
      let hh = 12 + top.offsetHeight + 4;
      // если под шапкой закреплена полоса во всю ширину (фильтры в каталоге и т.п.) — подложка тянется под неё и рассеивается уже ниже
      for (const e of SK) { const r = e.getBoundingClientRect(); if (r.width > innerWidth * .7 && r.height < 200 && r.bottom > 0 && r.top <= (parseFloat(getComputedStyle(e).top) || 0) + 1 && r.top < 160) hh = Math.max(hh, r.bottom + 4) }
      hb.style.setProperty('--hbh', Math.round(hh) + 'px') };
    let SK = []; const skScan = () => { SK = [...document.querySelectorAll('body *')].filter(e => getComputedStyle(e).position === 'sticky' && !e.closest('.top')) }; skScan(); addEventListener('load', () => { skScan(); hbs() }); addEventListener('resize', skScan);
    window._hbs = hbs; addEventListener('resize', hbs); hbs();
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
  document.addEventListener('click', e => { const a = e.target.closest('a.up,[data-up]'); if (!a) return; e.preventDefault(); if (window.smoothTo) return smoothTo(0); const y0 = scrollY, t0 = performance.now(), D = Math.min(1100, 450 + y0 / 20); (function f(t) { const k = Math.min(1, (t - t0) / D); scrollTo(0, Math.round(y0 * Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(f) })(t0) });
  // 4. RU/EN — тоже через пиксельный переход
  document.addEventListener('click', e => {
    const a = e.target.closest('.lang a[href]'); if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey) return;
    e.preventDefault(); const h = a.getAttribute('href'), o = document.createElement('div'), n = 24 * (Math.ceil(innerHeight / (innerWidth / 24)) + 2);
    o.style.cssText = 'position:fixed;inset:0;z-index:2147483646;display:grid;grid-template-columns:repeat(24,1fr);grid-auto-rows:calc(100vw/24);align-content:start;overflow:hidden;pointer-events:none';
    o.innerHTML = '<i style="background:#2f3cff;opacity:0;transform:scale(1.06)"></i>'.repeat(n); document.body.append(o);
    [...o.children].sort(() => Math.random() - .5).forEach((x, i, A) => setTimeout(() => x.style.opacity = 1, i / A.length * 480)); setTimeout(() => location.href = h, 600);
  });

  // 6. «Сайт за 2 дня»: попап с подробностями (в каталоге и блоге)
  const EN = document.documentElement.lang === 'en';
  const XP = EN ? `<span class="k">new · express website</span><div class="hd"><h3>Website in&nbsp;2&nbsp;days</h3><p class="pr2">$310</p></div><p>When you need a website right now: a launch, an event, testing an idea or a first page for a business. A unique design, not a template: part of the visuals is made with AI, so it’s fast and affordable.</p><div class="lb2">How the 2 days go</div><div class="dd"><b>Day 1</b><p>We discuss the task, I put together the structure and copy, we agree on the style.</p></div><div class="dd"><b>Day 2</b><p>I design and build the website, connect the domain and launch.</p></div><div class="lb2">What you get</div><ul><li>a one-page website with a unique design</li><li>a mobile version</li><li>contact buttons for Telegram or WhatsApp</li><li>a connected domain and basic SEO setup</li><li>a contract and a receipt</li></ul><div class="lb2">Examples</div><p class="ex">this website, if it were a landing page&nbsp;:)</p><div class="lb2">Not a fit if</div><p class="w">You need a catalog, a user account or CRM integrations — that’s a separate project, I’ll name the timeline after we talk.</p><a class="btn" data-tg>I want a website in 2 days →</a>`
    : `<span class="k">новое · экспресс-сайт</span><div class="hd"><h3>Сайт за&nbsp;2&nbsp;дня</h3><p class="pr2">25 тыс. ₽</p></div><p>Когда сайт нужен уже сейчас: запуск, мероприятие, проверка идеи или первая страница для бизнеса. Уникальный дизайн, а&nbsp;не&nbsp;шаблон: часть визуала делаю с&nbsp;нейросетями, поэтому быстро и&nbsp;недорого.</p><div class="lb2">Как проходят 2 дня</div><div class="dd"><b>День 1</b><p>Обсуждаем задачу, собираю структуру и&nbsp;тексты, согласуем стиль.</p></div><div class="dd"><b>День 2</b><p>Делаю дизайн, собираю сайт, подключаю домен и&nbsp;запускаю.</p></div><div class="lb2">Что получите</div><ul><li>одностраничный сайт с&nbsp;уникальным дизайном</li><li>мобильную версию</li><li>кнопки связи в&nbsp;Telegram или WhatsApp</li><li>подключённый домен и&nbsp;базовую SEO-настройку</li><li>договор и&nbsp;чек как самозанятая</li></ul><div class="lb2">Примеры</div><p class="ex">этот сайт, если бы он был лендингом&nbsp;:)</p><div class="lb2">Кому не&nbsp;подойдёт</div><p class="w">Если нужен каталог, личный кабинет или интеграции с&nbsp;CRM — это отдельный проект, расскажу сроки после обсуждения.</p><a class="btn" data-tg>Хочу сайт за 2 дня →</a>`;
  // один попап на весь сайт — тот же, что на главной: выезжает справа и собирается из пикселей
  const ps = document.createElement('style');
  ps.textContent = `
.drw{position:fixed;inset:0;z-index:9000;pointer-events:none}
.drw.on{pointer-events:auto}
.drw .dim{position:absolute;inset:0;background:rgba(17,17,17,.45);opacity:0;transition:opacity .4s}
.drw.on .dim{opacity:1}
.drw .pn{position:absolute;top:0;right:0;bottom:0;width:min(620px,100vw);background:#fff;overflow:auto;padding:38px 44px 34px;transform:translateX(102%);transition:transform .55s cubic-bezier(.2,.8,.2,1)}
.drw.on .pn{transform:none}
.drw.nt .pn,.drw.nt .x{transition:none}
.drw.on .x{opacity:1}
.drw .pn{overscroll-behavior:contain}
@media (max-width:700px){.drw .x{right:0}.drw .pn{padding-top:64px}}
.drw .pg{position:fixed;top:0;right:0;bottom:0;width:min(620px,100vw);display:grid;grid-template-columns:repeat(10,1fr);pointer-events:none;z-index:2}
.drw .pg i{background:#2f3cff;opacity:0}
.drw .pg i.on{opacity:1}
.drw .x{position:absolute;top:0;right:min(620px,100vw);z-index:3;opacity:0;transition:opacity .3s .35s,background .25s,transform .25s;width:48px;height:48px;border:0;background:#2f3cff;color:#fff;font:300 26px/1 'Inter Tight';cursor:pointer;transition:background .25s,transform .25s}
.drw .x:hover{background:#111}
.drw .k{font-size:11px;color:#2f3cff;text-transform:uppercase;letter-spacing:.04em}
.drw .t{font:500 24px/1.3 'Inter Tight';letter-spacing:-.02em;margin:14px 0 18px}
.drw .w{color:#777;font-size:13px}
.drw .w b{color:#111;font-weight:500}
.drw .sh{margin-top:26px;display:grid;gap:12px}
.drw .sh img{width:100%;display:block;border:1px solid #eee}
.drw .sh small{color:#999;font-size:11px}
.drw h3{font:600 40px/.95 'Inter Tight';letter-spacing:-.05em;margin:10px 0 8px}
.drw .pr2{font:500 26px/1 'Inter Tight';color:#2f3cff;margin-bottom:16px}
.drw .dd{display:grid;grid-template-columns:72px 1fr;gap:6px 14px;padding:11px 0;border-top:1px solid #eee}
.drw .dd b{font:600 15px/1.2 'Inter Tight'}
.drw .dd p{color:#444;font-size:13px}
.drw ul{list-style:none;margin:4px 0 10px}
.drw li{padding:5px 0 5px 22px;position:relative;font-size:13px;color:#333;border-bottom:1px dashed #e6e6e6}
.drw li::before{content:'';position:absolute;left:2px;top:11px;width:8px;height:8px;background:#2f3cff}
.drw .lb2{font:600 17px/1.2 'Inter Tight';margin:18px 0 4px}
.drw .btn{margin-top:22px}
@media (max-width:760px){.drw .x{right:10px!important;top:10px!important;z-index:6;width:40px;height:40px}}
.drw .pn{transform:none!important;transition:none!important;visibility:hidden}
.drw.on .pn{visibility:visible}
@media (max-width:760px){.drw .pn{width:100vw;transform:translateY(102%);padding:26px 22px 30px!important;border-radius:0}.drw.on .pn{transform:none}.drw .pg{width:100vw}.drw .dim{background:rgba(17,17,17,.75)}.drw .pn{top:auto!important;bottom:0;max-height:86vh;max-height:86dvh;padding-bottom:calc(26px + env(safe-area-inset-bottom))!important;-webkit-overflow-scrolling:touch}.drw{height:100vh;height:100dvh}.drw .dim{touch-action:none}.drw .pg{overflow:hidden}.drw .x{right:0!important;width:48px!important;height:48px!important}}
.drw .pn{font:400 14px/1.4 'IBM Plex Mono',monospace;color:#111;text-align:left}.drw .pn p{margin:0 0 10px}.drw .ex{font:500 18px/1.3 'Inter Tight',sans-serif;color:#2f3cff}.drw .hd{display:flex;justify-content:space-between;align-items:baseline;gap:16px;margin:12px 0 22px}.drw .hd h3{margin:0}.drw .hd .pr2{margin:0;white-space:nowrap}.drw .c>p{line-height:1.65;margin-bottom:6px}.drw .lb2{margin:34px 0 12px}.drw .dd{padding:15px 0;gap:6px 18px}.drw .dd p{line-height:1.6}.drw li{padding:10px 0 10px 24px}.drw li::before{top:16px}.drw .w{line-height:1.6}.drw .ex{margin-top:4px}.drw .btn{margin-top:32px}
#xdrw .bx{display:contents}@media (max-width:760px){#xdrw .bx{display:block;position:absolute;left:0;right:0;bottom:0;z-index:1}#xdrw .bx .pn{position:relative!important;top:auto!important;bottom:auto!important;right:auto!important;width:100%!important;max-height:86vh;max-height:86dvh}#xdrw .bx .x{position:absolute!important;top:-48px!important;right:0!important;width:48px!important;height:48px!important}#xdrw .bx .pg{position:absolute!important;top:0!important;left:0!important;right:0!important;bottom:0!important;width:auto!important;overflow:hidden}}
.xlock,.xlock body,html:has(.drw.on),html:has(.drw.on) body{overflow:hidden!important;overscroll-behavior:none}
.xtag{display:inline-block;margin-left:8px;padding:3px 7px;border-radius:999px;background:#2f3cff;color:#fff;font:500 10px/1 'IBM Plex Mono',monospace;vertical-align:middle}
.nfo2{display:inline-grid;place-items:center;flex:none;width:18px;height:18px;margin-left:6px;border-radius:50%;letter-spacing:0;font-style:normal;text-indent:0;background:#fff;color:#111;font:600 11px/1 'Inter Tight';vertical-align:middle}`;
  document.head.append(ps);
  let d;
  const xpOpen = () => {
    if (!d) {
      d = document.createElement('div'); d.id = 'xdrw'; d.className = 'drw'; d.setAttribute('role', 'dialog'); d.setAttribute('aria-modal', 'true');
      d.innerHTML = '<div class="dim"></div><div class="bx"><button class="x" aria-label="' + (EN ? 'Close' : 'Закрыть') + '">×</button><div class="pn"><div class="c"></div></div><div class="pg"></div></div>'; document.body.append(d);
      const close = () => { if (!d.classList.contains('on') || d._c) return; d._c = 1; const cs = [...d.querySelectorAll('.pg i')].sort(() => Math.random() - .5); cs.forEach((x, i) => setTimeout(() => x.classList.add('on'), i / cs.length * 320));
        setTimeout(() => { d.classList.add('nt'); d.classList.remove('on'); cs.forEach((x, i) => setTimeout(() => x.classList.remove('on'), 40 + i / cs.length * 420)); document.documentElement.classList.remove('xlock'); setTimeout(() => { d.classList.remove('nt'); d._c = 0 }, 520) }, 380) };
      d.querySelector('.dim').onclick = close; d.querySelector('.x').onclick = close; addEventListener('keydown', e => e.key === 'Escape' && close())
    }
    d.querySelector('.c').innerHTML = XP; d.querySelectorAll('[data-tg]').forEach(a => { a.href = 'https://t.me/safonovadsgn'; a.target = '_blank'; a.rel = 'noopener' }); d.querySelector('.pn').scrollTop = 0;
    document.documentElement.classList.add('xlock');
    const g = d.querySelector('.pg'), cw = g.offsetWidth / 10 || 62, n = 10 * Math.ceil(innerHeight / cw); g.style.gridAutoRows = cw + 'px'; g.innerHTML = '<i></i>'.repeat(n); const cs = [...g.children];
    cs.forEach(x => x.classList.add('on')); d.classList.add('on'); cs.sort(() => Math.random() - .5).forEach((x, i) => setTimeout(() => x.classList.remove('on'), 180 + i / cs.length * 520))
  };
  window.xpOpen = xpOpen;
  // пока попап открыт, палец листает только сам попап, а не страницу
  let ty = 0;
  addEventListener('touchstart', e => { ty = e.touches[0].clientY }, { passive: true });
  addEventListener('touchmove', e => {
    if (!document.querySelector('.drw.on')) return;
    const pn = e.target.closest && e.target.closest('.drw.on .pn');
    if (!pn) { e.preventDefault(); return }
    const dy = e.touches[0].clientY - ty, top = pn.scrollTop <= 0, end = pn.scrollTop + pn.clientHeight >= pn.scrollHeight - 1;
    if ((dy > 0 && top) || (dy < 0 && end)) e.preventDefault();
  }, { passive: false });
  document.addEventListener('click', e => { if (e.target.closest('[data-xp]')) { e.preventDefault(); xpOpen() } });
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

/* курсор: если окно переключили с тача обратно на мышь, а свой курсор не создан — перезапускаем страницу, чтобы курсор не пропадал */
(() => {
  const mq = matchMedia('(pointer:fine)');
  const chk = () => { if (mq.matches && !document.getElementById('cur') && getComputedStyle(document.body).cursor === 'none') location.reload() };
  mq.addEventListener ? mq.addEventListener('change', chk) : mq.addListener(chk);
})();

/* курсор-точка со следом — как на главной; на страницах, где своего нет */
(() => {
  const go = () => {
    if (document.getElementById('cur') || matchMedia('(pointer:coarse)').matches) return;
    const st = document.createElement('style');
    st.textContent = `@media (pointer:fine){html.cc,html.cc body,html.cc a,html.cc button,html.cc .btn,html.cc label,html.cc [data-case],html.cc [data-xp]{cursor:none!important}}
#cur{position:fixed;left:0;top:0;width:10px;height:10px;margin:-5px 0 0 -5px;border-radius:50%;background:#2f3cff;pointer-events:none;z-index:2147483647;transition:width .25s,height .25s,margin .25s,background .25s;opacity:0}
#cur.on{opacity:1}#cur.hov{width:38px;height:38px;margin:-19px 0 0 -19px;background:rgba(47,60,255,.22)}
#trail{position:fixed;inset:0;width:100vw;height:100vh;pointer-events:none;z-index:2147483646}
@media (pointer:coarse){#cur,#trail{display:none}}`;
    document.head.append(st);
    const d = document.createElement('i'); d.id = 'cur'; const cv = document.createElement('canvas'); cv.id = 'trail'; document.body.append(cv, d); document.documentElement.classList.add('cc');
    const c = cv.getContext('2d'), P = []; let mx = -99, my = -99;
    const rs = () => { cv.width = innerWidth * devicePixelRatio; cv.height = innerHeight * devicePixelRatio; c.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0) }; rs(); addEventListener('resize', rs);
    const mv = e => { mx = e.clientX; my = e.clientY; d.classList.add('on'); P.push([mx, my, performance.now()]); d.classList.toggle('hov', !!(e.target.closest && e.target.closest('a,button,.btn,label,[data-case],[data-xp],.chips button'))) };
    ['pointermove', 'pointerdown', 'mousemove'].forEach(t => addEventListener(t, mv, { capture: true, passive: true }));
    addEventListener('wheel', () => { if (mx > -99) d.classList.add('on') }, { capture: true, passive: true });
    document.documentElement.addEventListener('mouseleave', e => { if (!e.relatedTarget) d.classList.remove('on') }); addEventListener('blur', () => d.classList.remove('on'));
    (function f(now) {
      d.style.transform = `translate(${mx}px,${my}px)`; while (P.length && now - P[0][2] > 420) P.shift(); c.clearRect(0, 0, innerWidth, innerHeight);
      c.lineCap = 'round'; c.lineJoin = 'round';
      for (let i = 1; i < P.length; i++) { const a = 1 - (now - P[i][2]) / 420; c.strokeStyle = `rgba(47,60,255,${(a * .55).toFixed(3)})`; c.lineWidth = 1 + a * 2.2; c.beginPath(); c.moveTo(P[i - 1][0], P[i - 1][1]); c.lineTo(P[i][0], P[i][1]); c.stroke() }
      requestAnimationFrame(f)
    })(performance.now())
  };
  document.readyState === 'loading' ? addEventListener('DOMContentLoaded', () => setTimeout(go, 0)) : setTimeout(go, 0);
})();
