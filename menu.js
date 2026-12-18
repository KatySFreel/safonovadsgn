// мобильное меню: три точки → экран собирается из синих пикселей, пункты проявляются
(() => {
  const top = document.querySelector('.top'), nav = top && top.querySelector('nav'); if (!nav) return;
  const EN = document.documentElement.lang === 'en';
  const st = document.createElement('style');
  st.textContent = `.mb,#mm{display:none!important}
@media (max-width:760px){#mm{display:block!important}.top .lang{display:none!important}.top .tr{gap:6px!important}.top .tr .btn{height:38px;padding:0 14px!important;font-size:12px!important;display:inline-flex;align-items:center}.mb{display:grid!important;place-items:center;width:38px;height:38px;border:0;border-radius:50%;background:#fff;color:#111;cursor:pointer;margin-left:0;position:relative;z-index:2}
.mb i{display:flex;gap:3px}.mb i b{width:4px;height:4px;border-radius:50%;background:currentColor}
.top .tr,.top>.btn{display:flex;align-items:center}
#mm{position:fixed;inset:0;z-index:9500;pointer-events:none}
#mm .dim{position:absolute;inset:0;background:rgba(17,17,17,.45);opacity:0;transition:opacity .35s}#mm.on .dim{opacity:1}
#mm.on{pointer-events:auto}
#mm .pn{position:absolute;left:0;right:0;top:0;max-height:92vh;overflow:auto;overscroll-behavior:contain;background:#fff;color:#111;padding:0 6vw 4vh;visibility:hidden}#mm.pv .pn{visibility:visible}
#mm .hd{display:flex;justify-content:space-between;align-items:center;height:48px;margin:0 -6vw 2vh;padding-left:6vw}
#mm .hd b{font:600 16px/1 'Inter Tight',sans-serif;letter-spacing:-.03em;margin-right:auto}#mm .hd .lg{margin-right:16px;font:400 13px/1 'IBM Plex Mono',monospace;color:#999}#mm .hd .lg b,#mm .hd .lg span{font:inherit;margin:0;color:#111}#mm .hd .lg a{color:#999}
#mm .cl{width:48px;height:48px;border:0;background:#2f3cff;color:#fff;font:300 26px/1 'Inter Tight';cursor:pointer}
#mm nav{display:flex;flex-direction:column;gap:2px}
#mm nav a{display:flex;align-items:baseline;gap:12px;padding:7px 0;font:500 28px/1.05 'Inter Tight',sans-serif;letter-spacing:-.04em;color:#111}
#mm nav a small{font:400 11px/1 'IBM Plex Mono',monospace;letter-spacing:0;color:#2f3cff;width:20px}
#mm nav.sub{margin-top:0}
#mm .ft{padding-top:3.2vh;display:grid;grid-template-columns:repeat(3,1fr);gap:8px}
#mm .ft a{display:flex;align-items:center;justify-content:center;height:38px;color:#111;border:1.5px solid #111;border-radius:999px;font:500 13px/1 'Inter Tight',sans-serif;white-space:nowrap}#mm .ft a.f{background:#2f3cff;border-color:#2f3cff;color:#fff}
#mm .nt{margin-top:12px;font:400 9.5px/1.4 'IBM Plex Mono',monospace;color:#888}
#mm .mpg{position:fixed;left:0;right:0;top:0;overflow:hidden;display:grid;grid-template-columns:repeat(8,12.5vw);grid-auto-rows:12.5vw;align-content:start;pointer-events:none;z-index:2}#mm .mpg i{background:#2f3cff;opacity:0;transform:scale(1.03)}#mm .mpg i.on{opacity:1}}`;
  document.head.append(st);
  const b = document.createElement('button'); b.className = 'mb'; b.setAttribute('aria-label', EN ? 'Menu' : 'Меню'); b.innerHTML = '<i><b></b><b></b><b></b></i>';
  (top.querySelector('.tr') || top).append(b);
  const m = document.createElement('div'); m.id = 'mm';
  const items = [...nav.children];
  const R = Math.ceil(innerHeight / (innerWidth / 8)) + 1;
  m.innerHTML = `<div class="dim"></div><div class="mpg"></div><div class="pn"><div class="hd"><b>safonovadsgn</b>${(() => { const l = top.querySelector('.lang a'); if (!l) return ''; const h = l.getAttribute('href'); return EN ? `<span class="lg"><a href="${h}">RU</a> / <span>EN</span></span>` : `<span class="lg"><span>RU</span> / <a href="${h}">EN</a></span>` })()}<button class="cl" aria-label="${EN ? 'Close' : 'Закрыть'}">×</button></div><nav>${items.map((x, i) => `<a href="${x.getAttribute('href') || '#'}" data-i="${i}"><small>0${i + 1}</small>${x.textContent}</a>`).join('')}</nav>
  <nav class="sub">${(() => { const pre = /(^|\/)en[-.]/.test(location.pathname) || EN ? 'en-' : ''; return [[pre + 'projects.html', EN ? 'All projects' : 'Все проекты'], [pre + 'blog.html', EN ? 'Blog' : 'Блог']].map(([h, t], i) => `<a href="${h}"><small>0${items.length + i + 1}</small>${t}</a>`).join('') })()}</nav>
  <div class="ft"><a class="f" data-tg>Telegram →</a><a href="https://wa.me/79992209371" target="_blank" rel="noopener">WhatsApp*</a><a href="https://www.behance.net/bcc4d681" target="_blank" rel="noopener">Behance</a><a href="https://ru.pinterest.com/Safonovadsgn/" target="_blank" rel="noopener">Pinterest</a><a href="https://www.instagram.com/safonovadsgn" target="_blank" rel="noopener">Instagram*</a><a href="https://www.threads.net/@safonovadsgn" target="_blank" rel="noopener">Threads*</a></div>
  <p class="nt">${EN ? '*WhatsApp, Instagram and Threads belong to Meta, recognized as extremist and banned in Russia.' : '*WhatsApp, Instagram и Threads принадлежат компании Meta, признанной экстремистской организацией и запрещённой в России.'}</p></div>`;
  document.body.append(m);
  let cs = [], on = false, tm = [];
  const pn = m.querySelector('.pn'), g = m.querySelector('.mpg');
  const fill = () => { const c = innerWidth / 8, h = pn.offsetHeight, n = 8 * Math.ceil(h / c); g.style.height = h + 'px'; if (g.children.length !== n) g.innerHTML = '<i></i>'.repeat(n); cs = [...g.children].sort(() => Math.random() - .5) };
  const T = (f, d) => tm.push(setTimeout(f, d)), clr = () => { tm.forEach(clearTimeout); tm = [] };
  const wave = (add, d0, dur) => cs.forEach((x, i) => T(() => x.classList.toggle('on', add), d0 + i / cs.length * dur));
  const open = () => { clr(); on = true; m.classList.add('on'); fill(); wave(true, 0, 260); T(() => m.classList.add('pv'), 300); wave(false, 340, 320) };
  const close = (fn) => { clr(); on = false; fill(); wave(true, 0, 220); T(() => { m.classList.remove('pv'); m.classList.remove('on') }, 250); wave(false, 270, 260); if (fn) T(fn, 260) };
  m.querySelector('.dim').addEventListener('click', () => close());
  b.addEventListener('click', () => on ? close() : open());
  m.querySelector('.cl').addEventListener('click', () => close());
  m.querySelectorAll('nav:not(.sub) a').forEach(a => a.addEventListener('click', e => {
    const src = items[+a.dataset.i];
    if (src.tagName !== 'A') { e.preventDefault(); close(() => src.click()) }
    else if (src.getAttribute('href').includes('#') && src.getAttribute('href').split('#')[0] === '') { e.preventDefault(); close(() => src.click()) }
    else close();
  }));
})();
