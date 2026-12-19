// общее для внутренних страниц: футер как на главной, сетка по Cmd/Ctrl+G, кнопки в Telegram, пиксельная иллюстрация
(() => {
  const A = 'assets/', EN = document.documentElement.lang === 'en', P = EN ? 'en-' : '';
  const SHOTS = ['pj2/udachniy.webp', 'pin/w21.webp', 'pj2/acqcover.webp', 'pin/w2.webp', 'pj2/morn.webp', 'pin/w26.webp', 'pj2/alekhins.webp', 'pin/w9.webp', 'pj2/claypaky.webp', 'pin/w11.webp', 'pj2/woodslab.webp', 'pin/w27.webp', 'pj2/catalyst.webp', 'pin/w46.webp', 'pj2/sovere.webp', 'pin/w31.webp', 'mc/b8.webp', 'pin/w13.webp', 'pj2/tdgromko.webp', 'pin/w29.webp', 'pin/w43.webp', 'pin/w3.webp', 'pin/w1.webp', 'pin/w14.webp'];
  document.head.insertAdjacentHTML('beforeend', `<style>
.sfoot{position:relative;height:100vh;margin:16vh calc(50% - 50vw) -8vh;background:#111;color:#fff;overflow:hidden;display:flex;flex-direction:column;justify-content:center;text-align:center;padding:0 2vw}
.sfoot::after{content:"";position:absolute;inset:0;pointer-events:none;background:radial-gradient(circle,rgba(255,255,255,.2) 1px,transparent 1.5px) calc(100vw/-28) calc(100vh/-24)/calc(100vw/14) calc(100vh/12)}
.sfoot .bg{font:800 25vw/.8 'Inter Tight';letter-spacing:-.065em;color:#fff;filter:url(#sfmelt) blur(9px);opacity:.92;}html.sf .sfoot .bg{filter:blur(9px);}.sfoot .bg{margin:0 -2vw;position:relative;z-index:1;pointer-events:none;user-select:none}
.sfoot .fc{position:absolute;z-index:3;width:7vw;display:block;left:0!important;will-change:transform}.sfoot .fc span{display:block;aspect-ratio:1.6;overflow:hidden;background:#222}.sfoot .fc img{width:100%;height:100%;object-fit:cover;object-position:top;transition:opacity .38s,transform .5s}.sfoot .fc:hover img{transform:scale(1.06)}
.sfoot .ln{position:relative;z-index:6;display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin:5vh 0}
.sfoot .ln a{display:inline-flex;padding:14px 22px;border-radius:999px;box-shadow:inset 0 0 0 1.5px #fff;font:500 15px/1 'Inter Tight';transition:background .25s,box-shadow .25s}.sfoot .ln a:first-child{background:#fff;color:#111}.sfoot .ln a:hover{background:#2f3cff;color:#fff;box-shadow:none}
.sfoot .ft{position:absolute;left:2vw;right:2vw;bottom:4vh;z-index:6;display:flex;flex-wrap:wrap;justify-content:space-between;gap:10px 20px;font-size:12px;color:#888}.sfoot .ft a:hover{color:#fff}.sfoot .ft .n{flex-basis:100%;font-size:10px;color:#666}
#gridov{position:fixed;inset:0;z-index:9990;pointer-events:none;padding:0 var(--m,2vw);display:none;grid-template-columns:repeat(14,1fr);column-gap:var(--gut,20px)}#gridov.on{display:grid}#gridov i{background:rgba(255,0,0,.08);box-shadow:inset 1px 0 rgba(255,0,0,.55),inset -1px 0 rgba(255,0,0,.55)}
@media (max-width:760px){.sfoot .fc{width:22vw}.sfoot .bg{filter:blur(2.5px)}}
</style>`);
  // футер
  const f = document.createElement('footer'); f.className = 'sfoot';
  f.innerHTML = `<svg width="0" height="0" style="position:absolute"><filter id="sfmelt" x="-20%" y="-60%" width="140%" height="220%"><feGaussianBlur stdDeviation="9"/><feColorMatrix values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 7 -2.6"/></filter></svg>`
    + SHOTS.slice(0, 10).map(n => `<a class="fc" href="${P}projects.html"><span><img src="${A + n}" alt="" loading="lazy"></span></a>`).join('')
    + `<div class="bg" aria-hidden="true">safonova</div>
<div class="ln"><a data-tg>Telegram →</a><a href="https://wa.me/79992209371" target="_blank" rel="noopener">WhatsApp*</a><a href="https://www.behance.net/bcc4d681" target="_blank" rel="noopener">Behance</a><a href="https://ru.pinterest.com/Safonovadsgn/" target="_blank" rel="noopener">Pinterest</a><a href="https://www.instagram.com/safonovadsgn" target="_blank" rel="noopener">Instagram*</a><a href="https://www.threads.net/@safonovadsgn" target="_blank" rel="noopener">Threads*</a><a href="${P}blog.html">${EN?'Blog':'Блог'}</a></div>
<div class="ft"><span>© 2026 safonovadsgn</span><a href="${EN?'en.html':'index.html'}">${EN?'home':'главная'}</a><a href="${P}projects.html">${EN?'all projects':'все проекты'}</a><a href="${P}blog.html">${EN?'blog':'блог'}</a><a href="privacy.html">${EN?'privacy policy':'политика конфиденциальности'}</a><a href="#" class="up">${EN?'back to top ↑':'наверх ↑'}</a><span class="n">${EN?'*WhatsApp, Instagram and Threads belong to Meta, which is recognized as an extremist organization and banned in Russia.':'*WhatsApp, Instagram и Threads принадлежат компании Meta, признанной экстремистской организацией и запрещённой в России.'}</span></div>`;
  (document.querySelector('.foot') || document.body.lastElementChild).before(f);
  document.querySelector('body > .foot')?.remove();
  // карточки плывут рядами и меняются
  const fc = [...f.querySelectorAll('.fc')], rows = innerWidth < 761 ? [11, 23, 66] : [10, 22, 37, 52, 72];
  const it = fc.map((x, i) => { const r = i % rows.length; x.style.top = rows[r] + '%'; return { x, img: x.querySelector('img'), p: (i * 37) % 116 - 12, v: (.02 + r * .005) * (r % 2 ? 1 : -1) } });
  { const rl = () => { if (innerWidth > 760) return; const e = f.getBoundingClientRect(), Y = el => el ? el.getBoundingClientRect() : null, bg = Y(f.querySelector('.bg')), ln = Y(f.querySelector('.ln')), ft = Y(f.querySelector('.ft')); if (!bg || !ln || !ft) return; const h = innerWidth * .22 / 1.6, ys = []; [[70, bg.top - e.top - 8], [ln.bottom - e.top + 18, ft.top - e.top - 14]].forEach(([p, q]) => { const n = Math.max(0, Math.min(2, Math.floor((q - p) / (h + 14)))); for (let r = 0; r < n; r++) ys.push(p + r * (h + 14) + (q - p - n * (h + 14)) / 2) }); const R = ys.length, per = Math.min(4, Math.ceil(it.length / Math.max(1, R))); it.forEach((o, i) => { const r = i % Math.max(1, R), j = Math.floor(i / Math.max(1, R)); const show = R && j < per; o.x.style.display = show ? '' : 'none'; if (!show) { o.v = 0; return } o.x.style.top = ys[r] + 'px'; o.p = -12 + j * 116 / per + r * 9; o.v = (.03 + r * .006) * (r % 2 ? 1 : -1) }) }; rl(); addEventListener('load', rl); addEventListener('resize', rl) }
  const swap = c => { const used = new Set(it.map(o => o.img.getAttribute('src'))); const free = SHOTS.map(n => A + n).filter(p => !used.has(p)); if (!free.length) return; c.img.style.opacity = 0; setTimeout(() => { c.img.src = free[Math.random() * free.length | 0]; c.img.onload = () => c.img.style.opacity = 1 }, 380) };
  (function loop() { const r = f.getBoundingClientRect(); if (r.top < innerHeight && r.bottom > 0) it.forEach(c => { c.p += c.v; if (c.p < -12) { c.p = 104; swap(c) } if (c.p > 104) { c.p = -12; swap(c) } c.x.style.transform = 'translate3d(' + c.p.toFixed(2) + 'vw,0,0)' }); requestAnimationFrame(loop) })();
  // кнопки → Telegram
  document.querySelectorAll('[data-tg]').forEach(a => { a.href = 'https://t.me/safonovadsgn'; a.target = '_blank'; a.rel = 'noopener' });
  // сетка: Cmd/Ctrl+G
  const g = document.createElement('div'); g.id = 'gridov'; g.innerHTML = '<i></i>'.repeat(14); document.body.append(g);
  addEventListener('keydown', e => { if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'g') { e.preventDefault(); g.classList.toggle('on') } });
})();

// пиксельная иллюстрация: окно браузера, в которое прилетают синие пиксели
function pixArt(el, seed = 1) {
  const cv = document.createElement('canvas'); el.append(cv); const ctx = cv.getContext('2d');
  let rnd = seed; const R = () => (rnd = (rnd * 16807) % 2147483647) / 2147483647;
  const N = 40, M = 24, cells = [];
  for (let y = 0; y < M; y++) for (let x = 0; x < N; x++) {
    const inWin = x > 5 && x < 34 && y > 3 && y < 21, hdr = inWin && y < 6, block = inWin && ((y > 7 && y < 12 && x > 7 && x < 21) || (y > 13 && y < 19 && (x > 7 && x < 13 || x > 14 && x < 20 || x > 21 && x < 27)) || (y > 7 && y < 12 && x > 23 && x < 32));
    if (hdr || block || (!inWin && R() < .035)) cells.push({ x, y, d: R() * 1.6, s: (R() - .5) * 30, t: R() < .25 });
  }
  let vis = true, raf = 0; new IntersectionObserver(es => { vis = es[0].isIntersecting; if (vis && !raf) raf = requestAnimationFrame(draw) }).observe(el);
  const draw = now => {
    raf = 0; if (!vis) return;
    const W2 = el.clientWidth * devicePixelRatio, H2 = el.clientHeight * devicePixelRatio; if (cv.width !== W2) cv.width = W2; if (cv.height !== H2) cv.height = H2;
    const w = W2, h = H2, c = Math.min(w / N, h / M), ox = (w - c * N) / 2, oy = (h - c * M) / 2, t = now / 1000;
    ctx.clearRect(0, 0, w, h); ctx.strokeStyle = '#111'; ctx.lineWidth = Math.max(1, devicePixelRatio); ctx.strokeRect(ox + 6 * c, oy + 4 * c, 28 * c, 17 * c);
    cells.forEach(p => { const k = Math.min(1, Math.max(0, (t * .8 - p.d))), e = 1 - Math.pow(1 - k, 3), fl = p.t ? Math.sin(t * 1.3 + p.d * 6) * c * .25 : 0;
      ctx.fillStyle = p.t ? 'rgba(47,60,255,.35)' : '#2f3cff'; ctx.globalAlpha = .15 + e * .85;
      ctx.fillRect(ox + (p.x + p.s * (1 - e)) * c + 1, oy + p.y * c + fl + 1, c - 2, c - 2) });
    ctx.globalAlpha = 1; raf = requestAnimationFrame(draw)
  };
  raf = requestAnimationFrame(draw);
}

// переходы между страницами: экран из синих пикселей рассыпается при входе и собирается при уходе
(() => {
  if (document.getElementById('pxo')) return;
  const st = document.createElement('style');
  st.textContent = '#pxo{position:fixed;inset:0;z-index:300;display:grid;grid-template-columns:repeat(24,1fr);grid-auto-rows:calc(100vw/24);align-content:start;overflow:hidden;pointer-events:none}#pxo i{background:#2f3cff;transform:scale(1.06);transition:opacity .12s}#pxo i.off{opacity:0}';
  document.head.append(st);
  const o = document.createElement('div'); o.id = 'pxo';
  const R = Math.ceil(innerHeight / (innerWidth / 24)) + 2; o.innerHTML = '<i></i>'.repeat(24 * R); document.body.append(o);
  const cs = [...o.children].sort(() => Math.random() - .5);
  cs.forEach((x, i) => setTimeout(() => x.classList.add('off'), 80 + i / cs.length * 650));
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href]'); if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey || a.target === '_blank') return;
    const h = a.getAttribute('href'); if (!h || h.startsWith('#') || /^(https?:|mailto:|tel:)/.test(h) || !/\.html/.test(h)) return;
    e.preventDefault(); cs.forEach((x, i) => setTimeout(() => x.classList.remove('off'), i / cs.length * 480)); setTimeout(() => location.href = h, 600);
  });
  addEventListener('pageshow', e => { if (e.persisted) cs.forEach(x => x.classList.add('off')) });
})();
