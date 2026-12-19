// «safonova» с глазами: поверх размытого чёрного имени лежит чёткое фото в режиме lighten.
// Фото видно только там, где чёрные буквы, поэтому края букв остаются размытыми, а само фото — чётким.
// Слипание букв (.fu) работает как раньше — фото просто заполняет слипшуюся форму.
function eyeName(nm, host, opt = {}) {
  const ov = document.createElement('div'); ov.className = 'eyes'; ov.setAttribute('aria-hidden', 'true');
  const ph = document.createElement('i'); ov.append(ph); host.append(ov);
  let fu = nm.querySelector('.fu');
  if (opt.fuse && !fu) { fu = document.createElement('i'); fu.className = 'fu'; fu.textContent = nm.textContent.trim(); fu.setAttribute('aria-hidden', 'true'); nm.append(fu) }
  let x = 0, y = 0, r = 0, tx = innerWidth / 2, ty = innerHeight / 3, tr = 0, last = -1e9, on = false;
  let mx = -1e4, my = -1e4;
  addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY });
  const vis = el => { let o = 1; for (let n = el; n && n !== host; n = n.parentElement) o *= +getComputedStyle(n).opacity; return o };
  // лёгкий цикл: работает, только пока первый экран виден; пишет в стили только то, что изменилось
  let run = false, raf = 0, fr = 0, vo = 1, phKey = '', vk = '', fk = '';
  const SF = document.documentElement.classList.contains('sf');
  const io = new IntersectionObserver(es => { run = es[0].isIntersecting; if (run && !raf) raf = requestAnimationFrame(f) }); io.observe(host);
  function f(now) {
    raf = 0; if (!run) return;
    const b = nm.getBoundingClientRect(), h = host.getBoundingClientRect();
    if (fr++ % 12 === 0) vo = vis(nm);
    on = scrollY < innerHeight * .25 && mx > b.left - 40 && mx < b.right + 40 && my > b.top - 40 && my < b.bottom + 40 && vo > .5;
    if (on) { tx = mx; ty = my; last = now }
    const idle = now - last > 2500 && scrollY < innerHeight * .25;
    if (on) tr = Math.max(b.height * 1.15, innerWidth * .15);
    else if (idle) { const t = SF ? .6 : now / 2600; tx = b.left + b.width * (.5 + .34 * Math.sin(t)); ty = b.top + b.height * (.5 + .12 * Math.sin(t * 1.7)); tr = b.height * .95 }
    else tr = 0;
    if (!x) { x = tx; y = ty }
    x += (tx - x) * .1; y += (ty - y) * .1; r += (tr - r) * .08; if (tr === 0 && r < .3) r = 0;
    const px = b.width * .04, py = b.height * .3, W = b.width + 2 * px, H = b.height * 3.4, iH = W / 3.05, iT = py + b.height * .5 - iH * .55, iB = iT + iH;
    const k1 = [b.left - h.left - px, b.top - h.top - py, W, H].map(v => v.toFixed(1)).join(',');
    if (k1 !== phKey) { phKey = k1;
      // фото по ширине имени, ниже него — тон кожи, который мягко стекает на заголовок и тает
      Object.assign(ph.style, { left: b.left - h.left - px + 'px', top: b.top - h.top - py + 'px', width: W + 'px', height: H + 'px',
        background: `linear-gradient(transparent ${iB - iH * .3}px, #dba996 ${iB}px), url(assets/eyes2.webp) 0 ${iT}px/100% auto no-repeat, #dba996` }) }
    const k2 = (x - h.left).toFixed(0) + ',' + (y - h.top).toFixed(0) + ',' + r.toFixed(0);
    if (k2 !== vk) { vk = k2; ov.style.setProperty('--x', x - h.left + 'px'); ov.style.setProperty('--y', y - h.top + 'px'); ov.style.setProperty('--r', r + 'px') }
    if (opt.fuse && fu && !SF) {
      const k = b.width / nm.offsetWidth || 1, k3 = ((x - b.left) / k).toFixed(0) + ',' + ((y - b.top) / k).toFixed(0) + ',' + (r / k * .8).toFixed(0);
      if (k3 !== fk) { fk = k3; fu.style.setProperty('--x', (x - b.left) / k + 'px'); fu.style.setProperty('--y', (y - b.top) / k + 'px'); fu.style.setProperty('--fr', r / k * .8 + 'px') }
      fu.classList.toggle('on', r > 20);
    }
    raf = requestAnimationFrame(f)
  }
}
