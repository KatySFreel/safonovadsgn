// Яндекс Метрика — только после согласия. Баннер прибит к углу, края пиксельные, можно выбрать, что собирать.
(() => {
  const DEV = /^(localhost|127\.0\.0\.1)$/.test(location.hostname), ID = 115194422, K = 'ck2', EN = document.documentElement.lang === 'en';
  const L = EN
    ? { t: 'I use cookies to see how the site works. Choose what you allow — details in the <a href="privacy.html">privacy policy</a>.', all: 'Accept all', set: 'Settings', save: 'Save choice', no: 'Decline',
        o: [['n', 'Necessary', 'keep the site working, always on'], ['a', 'Analytics', 'Yandex Metrica: visits, pages, traffic sources'], ['w', 'Session replay and click map', 'Yandex Metrica Webvisor: clicks and scrolling, anonymous']] }
    : { t: 'Использую cookie, чтобы понимать, как работает сайт. Выберите, что разрешаете, — подробнее в&nbsp;<a href="privacy.html">политике конфиденциальности</a>.', all: 'Принять все', set: 'Настроить', save: 'Сохранить выбор', no: 'Отказаться',
        o: [['n', 'Необходимые', 'чтобы сайт работал, всегда включены'], ['a', 'Аналитика', 'Яндекс Метрика: посещения, страницы, источники'], ['w', 'Вебвизор и карта кликов', 'клики и прокрутка, обезличенно']] };
  const load = c => {
    if (DEV || !c.a || window.ym) return; // локально Метрику не грузим, чтобы не портить статистику
    (function(m,e,t,r,i,k,a){m[i]=m[i]||function(){(m[i].a=m[i].a||[]).push(arguments)};m[i].l=1*new Date();for(var j=0;j<document.scripts.length;j++){if(document.scripts[j].src===r)return}k=e.createElement(t),a=e.getElementsByTagName(t)[0],k.async=1,k.src=r,a.parentNode.insertBefore(k,a)})(window,document,'script','https://mc.yandex.ru/metrika/tag.js?id='+ID,'ym');
    ym(ID, 'init', { ssr: true, webvisor: !!c.w, clickmap: !!c.w, ecommerce: 'dataLayer', referrer: document.referrer, url: location.href, accurateTrackBounce: true, trackLinks: true });
  };
  let c = null; try { c = JSON.parse(localStorage.getItem(K)) } catch (e) {}
  if (c) load(c);
  if (/^(127\.0\.0\.1|localhost|\[::1\])$/.test(location.hostname)) return; // локально баннер и метрика не нужны

  const st = document.createElement('style');
  st.textContent = `#ckb{--p:14px;position:fixed;right:0;bottom:0;z-index:9400;width:min(460px,100vw);color:#fff;font:13px/1.5 'IBM Plex Mono',monospace}
#ckb .in{position:relative;z-index:1;padding:22px 24px 24px;opacity:0;transition:opacity .3s}#ckb.on .in{opacity:1}
#ckb .bg{position:absolute;inset:0;display:grid;grid-template-columns:repeat(var(--c),1fr);grid-auto-rows:var(--cs);align-content:end;overflow:hidden}
#ckb .bg i,#ckb .pe i{background:#111;opacity:0;transform:scale(1.04)}#ckb i.v{opacity:1}
#ckb .pe{position:absolute;display:grid;pointer-events:none}#ckb .pe.t{right:0;bottom:100%;grid-auto-flow:column;grid-auto-columns:var(--p);grid-template-rows:var(--p)}#ckb .pe.r{right:100%;bottom:0;grid-template-columns:var(--p);grid-auto-rows:var(--p)}
#ckb .pe i.o{visibility:hidden}
#ckb a{color:#aab0ff;text-decoration:underline}#ckb a:hover{color:#fff}
#ckb .bt{display:flex;gap:8px;flex-wrap:wrap;margin-top:16px}
#ckb button.b{font:500 14px/1 'Inter Tight',sans-serif;padding:11px 18px;border-radius:999px;border:1.5px solid #fff;background:none;color:#fff;cursor:pointer;transition:background .2s,border-color .2s,color .2s}#ckb button.b.f{background:#fff;color:#111}#ckb button.b:hover{background:#2f3cff;border-color:#2f3cff;color:#fff}
#ckb .op{display:none;margin-top:16px;border-top:1px dashed #444}#ckb.ex .op{display:block}#ckb.ex .b.s{display:none}
#ckb label{display:grid;grid-template-columns:26px 1fr;gap:12px;padding:12px 0;border-bottom:1px dashed #444;cursor:pointer;align-items:start}#ckb label b{display:block;font:500 15px/1.2 'Inter Tight',sans-serif}#ckb label small{color:#999;font-size:11px}
#ckb input{position:absolute;opacity:0;width:1px;height:1px}
#ckb .ck{width:26px;height:24px;margin-top:-3px}#ckb .ck svg{width:100%;height:100%;overflow:visible;fill:none;stroke-linecap:round;stroke-linejoin:round}
#ckb .ck .bx{stroke:#bdbdbd;stroke-width:1.5}#ckb .ck .m{stroke:#fff;stroke-width:2.6;stroke-dasharray:1;stroke-dashoffset:1;transition:stroke-dashoffset .35s cubic-bezier(.4,.1,.3,1)}
#ckb input:checked+.ck .m{stroke-dashoffset:0}#ckb input:disabled+.ck{opacity:.35}#ckb input[data-k=n]+.ck{opacity:.6}#ckb input:focus-visible+.ck .bx{stroke:#aab0ff}#ckb label:hover .bx{stroke:#fff}
@media (max-width:760px){#ckb{width:100vw}#ckb .in{padding:20px 4vw 22px}#ckb .pe.r{display:none}}`;
  document.head.append(st);
  const CK = '<span class="ck"><svg viewBox="0 0 26 24"><path class="bx" d="M3 5.2C8.5 4.4 14.8 4.5 20.4 4.9 20.7 10 20.5 15.3 20.2 20.6 14.3 21 8.6 20.8 3.6 20.4 3.3 15 3.2 9.8 3 5.2Z"/><path class="m" pathLength="1" d="M6 12.6C7.8 14 9.2 16 10.4 18.6 12.8 12.2 17.4 6.4 24.5 1.6"/></svg></span>';
  const R = a => a.sort(() => Math.random() - .5);
  const show = () => {
    document.getElementById('ckb')?.remove();
    const cur = c || { a: 1, w: 1 };
    const b = document.createElement('div'); b.id = 'ckb'; b.setAttribute('role', 'dialog'); b.setAttribute('aria-label', 'Cookie');
    b.innerHTML = `<div class="bg"></div><div class="pe t"></div><div class="pe r"></div><div class="in"><p>${L.t}</p>
<div class="op">${L.o.map(([k, n, d]) => `<label><input type="checkbox" data-k="${k}"${k === 'n' ? ' checked disabled' : (cur[k] ? ' checked' : '')}>${CK}<span><b>${n}</b><small>${d}</small></span></label>`).join('')}</div>
<div class="bt"><button class="b f" data-a="all">${L.all}</button><button class="b s" data-a="set">${L.set}</button><button class="b v" data-a="save" hidden>${L.save}</button><button class="b" data-a="no">${L.no}</button></div></div>`;
    document.body.append(b);
    const P = () => parseFloat(getComputedStyle(b).getPropertyValue('--p')) || 14;
    // фон из пикселей + немного выпавших пикселей по верхнему и правому краю
    const grid = on => { const p = P(), cN = Math.ceil(b.offsetWidth / p), rN = Math.ceil(b.offsetHeight / p), g = b.querySelector('.bg');
      b.style.setProperty('--c', cN); b.style.setProperty('--r', rN); b.style.setProperty('--cs', (b.offsetWidth / cN) + 'px'); g.innerHTML = `<i${on ? ' class="v"' : ''}></i>`.repeat(cN * (rN + 2));
      b.querySelector('.pe.t').innerHTML = Array.from({ length: cN }, () => `<i class="${Math.random() < .2 ? '' : 'o'}${on ? ' v' : ''}"></i>`).join('');
      b.querySelector('.pe.r').innerHTML = Array.from({ length: rN }, () => `<i class="${Math.random() < .2 ? '' : 'o'}${on ? ' v' : ''}"></i>`).join('') };
    const cells = () => R([...b.querySelectorAll('.bg i,.pe i')]);
    grid(false);
    const appear = () => { const cs = cells(); cs.forEach((x, i) => setTimeout(() => x.classList.add('v'), i / cs.length * 420)); setTimeout(() => b.classList.add('on'), 380) };
    const vanish = () => { b.classList.remove('on'); const cs = cells(); cs.forEach((x, i) => setTimeout(() => x.classList.remove('v'), 160 + i / cs.length * 420)); setTimeout(() => b.remove(), 650) };
    const done = v => { c = v; try { localStorage.setItem(K, JSON.stringify(v)) } catch (e) {} vanish(); load(v) };
    const sw = b.querySelector('[data-a=save]');
    b.querySelectorAll('button').forEach(x => x.onclick = () => {
      const a = x.dataset.a;
      if (a === 'all') done({ a: 1, w: 1 });
      else if (a === 'no') done({ a: 0, w: 0 });
      else if (a === 'set') { b.classList.add('ex'); sw.hidden = false; grid(true) }
      else { const g = k => b.querySelector(`input[data-k=${k}]`).checked ? 1 : 0; const v = { a: g('a'), w: g('w') }; if (!v.a) v.w = 0; done(v) }
    });
    // Вебвизор работает только вместе с Метрикой: без аналитики он неактивен, при возврате — восстанавливается прежний выбор
    const ia = b.querySelector('input[data-k=a]'), iw = b.querySelector('input[data-k=w]');
    const sync = () => { iw.disabled = !ia.checked; if (!ia.checked) iw.checked = false };
    ia.addEventListener('change', sync); sync();
    requestAnimationFrame(appear);
  };
  window.cookieSettings = show;
  if (!c || DEV) setTimeout(show, 2600); // локально баннер показывается всегда, для проверки
})();
