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
#mm .mpg{position:absolute;inset:0;display:grid;grid-template-columns:repeat(8,1fr);grid-auto-rows:12.5vw}#mm .mpg i{background:#2f3cff;opacity:0;transition:opacity .1s;transform:scale(1.04)}#mm .mpg i.on{opacity:1}
#mm nav{position:absolute;left:6vw;right:6vw;top:16vh;display:flex;flex-direction:column;gap:2vh}
#mm nav a{font:500 11vw/1 'Inter Tight',sans-serif;letter-spacing:-.05em;color:#fff;opacity:0;transform:translateY(14px);transition:opacity .35s,transform .35s}
#mm.on{pointer-events:auto}#mm.on nav a{opacity:1;transform:none}
#mm .cl{position:absolute;right:4vw;top:2.4vh;width:44px;height:44px;border:0;background:#fff;color:#2f3cff;font:300 28px/1 'Inter Tight';opacity:0;transition:opacity .3s}#mm.on .cl{opacity:1}
#mm .ft{position:absolute;left:6vw;right:6vw;bottom:5vh;display:flex;gap:10px;flex-wrap:wrap;opacity:0;transition:opacity .4s}#mm.on .ft{opacity:1}
#mm .ft a{color:#fff;border:1.5px solid #fff;border-radius:999px;padding:10px 16px;font:500 14px 'Inter Tight',sans-serif}}`;
  document.head.append(st);
  const b = document.createElement('button'); b.className = 'mb'; b.setAttribute('aria-label', EN ? 'Menu' : 'Меню'); b.innerHTML = '<i><b></b><b></b><b></b></i>';
  (top.querySelector('.tr') || top).append(b);
  const m = document.createElement('div'); m.id = 'mm';
  const items = [...nav.children];
  const R = Math.ceil(innerHeight / (innerWidth / 8)) + 1;
  m.innerHTML = `<div class="mpg">${'<i></i>'.repeat(8 * R)}</div><button class="cl" aria-label="${EN ? 'Close' : 'Закрыть'}">×</button><nav>${items.map((x, i) => `<a href="${x.getAttribute('href') || '#'}" data-i="${i}" style="transition-delay:${.05 * i}s">${x.textContent}</a>`).join('')}</nav>
  <div class="ft"><a data-tg>Telegram →</a><a href="https://wa.me/79992209371" target="_blank" rel="noopener">WhatsApp*</a>${(() => { const l = top.querySelector('.lang a'); return l ? `<a href="${l.getAttribute('href')}">${l.textContent}</a>` : '' })()}</div>`;
  document.body.append(m);
  let cs = [];
  const fill = () => { const g = m.querySelector('.mpg'), n = 8 * (Math.ceil(innerHeight / (innerWidth / 8)) + 1); if (g.children.length !== n) g.innerHTML = '<i></i>'.repeat(n); cs = [...g.children].sort(() => Math.random() - .5) };
  let on = false;
  const open = () => { on = true; fill(); cs.forEach((x, i) => setTimeout(() => x.classList.add('on'), i / cs.length * 380)); setTimeout(() => m.classList.add('on'), 360) };
  const close = (fn) => { on = false; m.classList.remove('on'); cs.forEach((x, i) => setTimeout(() => x.classList.remove('on'), 120 + i / cs.length * 380)); if (fn) setTimeout(fn, 200) };
  b.addEventListener('click', () => on ? close() : open());
  m.querySelector('.cl').addEventListener('click', () => close());
  m.querySelectorAll('nav a').forEach(a => a.addEventListener('click', e => {
    const src = items[+a.dataset.i];
    if (src.tagName !== 'A') { e.preventDefault(); close(() => src.click()) }
    else if (src.getAttribute('href').includes('#') && src.getAttribute('href').split('#')[0] === '') { e.preventDefault(); close(() => src.click()) }
    else close();
  }));
})();
