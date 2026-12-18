// Яндекс Метрика — только после согласия. Баннер прибит к углу, края пиксельные, можно выбрать, что собирать.
(() => {
  const ID = 115194422, K = 'ck2', EN = document.documentElement.lang === 'en';
  const L = EN
    ? { t: 'I use cookies to see how the site works. Choose what you allow — details in the <a href="privacy.html">privacy policy</a>.', all: 'Accept all', set: 'Settings', save: 'Save choice', no: 'Decline',
        o: [['n', 'Necessary', 'keep the site working, always on'], ['a', 'Analytics', 'Yandex Metrica: visits, pages, traffic sources'], ['w', 'Session replay and click map', 'Yandex Metrica Webvisor: clicks and scrolling, anonymous']] }
    : { t: 'Использую cookie, чтобы понимать, как работает сайт. Выберите, что разрешаете, — подробнее в&nbsp;<a href="privacy.html">политике конфиденциальности</a>.', all: 'Принять все', set: 'Настроить', save: 'Сохранить выбор', no: 'Отказаться',
        o: [['n', 'Необходимые', 'чтобы сайт работал, всегда включены'], ['a', 'Аналитика', 'Яндекс Метрика: посещения, страницы, источники'], ['w', 'Вебвизор и карта кликов', 'клики и прокрутка, обезличенно']] };
  const load = c => {
    if (!c.a || window.ym) return;
    (function(m,e,t,r,i,k,a){m[i]=m[i]||function(){(m[i].a=m[i].a||[]).push(arguments)};m[i].l=1*new Date();for(var j=0;j<document.scripts.length;j++){if(document.scripts[j].src===r)return}k=e.createElement(t),a=e.getElementsByTagName(t)[0],k.async=1,k.src=r,a.parentNode.insertBefore(k,a)})(window,document,'script','https://mc.yandex.ru/metrika/tag.js?id='+ID,'ym');
    ym(ID, 'init', { ssr: true, webvisor: !!c.w, clickmap: !!c.w, ecommerce: 'dataLayer', referrer: document.referrer, url: location.href, accurateTrackBounce: true, trackLinks: true });
  };
  let c = null; try { c = JSON.parse(localStorage.getItem(K)) } catch (e) {}
  if (c) load(c);

  const st = document.createElement('style');
  st.textContent = `#ckb{--p:12px;position:fixed;left:0;bottom:0;z-index:9400;width:min(460px,100vw);background:#111;color:#fff;padding:22px 24px 24px;font:13px/1.5 'IBM Plex Mono',monospace;transform:translateY(calc(100% + 3*var(--p)));transition:transform .55s cubic-bezier(.2,.8,.2,1)}
#ckb.on{transform:none}#ckb a{color:#aab0ff;text-decoration:underline}#ckb a:hover{color:#fff}
#ckb .pe{position:absolute;display:grid;pointer-events:none}#ckb .pe.t{left:0;right:0;bottom:100%;grid-template-columns:repeat(auto-fill,var(--p));grid-template-rows:repeat(2,var(--p))}#ckb .pe.r{top:0;bottom:0;left:100%;grid-template-rows:repeat(auto-fill,var(--p));grid-template-columns:repeat(2,var(--p));grid-auto-flow:column}
#ckb .pe i{background:#111}#ckb .pe i.o{background:none}
#ckb .bt{display:flex;gap:8px;flex-wrap:wrap;margin-top:16px}
#ckb button.b{font:500 14px/1 'Inter Tight',sans-serif;padding:11px 18px;border-radius:999px;border:1.5px solid #fff;background:none;color:#fff;cursor:pointer;transition:background .2s,border-color .2s,color .2s}#ckb button.b.f{background:#fff;color:#111}#ckb button.b:hover{background:#2f3cff;border-color:#2f3cff;color:#fff}
#ckb .op{display:none;margin-top:16px;border-top:1px dashed #444}#ckb.ex .op{display:block}#ckb.ex .b.s{display:none}
#ckb label{display:grid;grid-template-columns:18px 1fr;gap:12px;padding:12px 0;border-bottom:1px dashed #444;cursor:pointer}#ckb label b{display:block;font:500 15px/1.2 'Inter Tight',sans-serif}#ckb label small{color:#999;font-size:11px}
#ckb input{appearance:none;-webkit-appearance:none;width:18px;height:18px;margin:2px 0 0;border:1.5px solid #fff;background:none;cursor:pointer;position:relative}
#ckb input:checked{background:#2f3cff;border-color:#2f3cff;box-shadow:inset 0 0 0 3px #111}#ckb input:disabled{opacity:.5;cursor:default}
@media (max-width:760px){#ckb{--p:10px;width:100vw;padding:20px 4vw 22px}#ckb .pe.r{display:none}}`;
  document.head.append(st);

  const show = () => {
    document.getElementById('ckb')?.remove();
    const cur = c || { a: 1, w: 1 };
    const b = document.createElement('div'); b.id = 'ckb'; b.setAttribute('role', 'dialog'); b.setAttribute('aria-label', 'Cookie');
    b.innerHTML = `<div class="pe t"></div><div class="pe r"></div><p>${L.t}</p>
<div class="op">${L.o.map(([k, n, d]) => `<label><input type="checkbox" data-k="${k}"${k === 'n' ? ' checked disabled' : (cur[k] ? ' checked' : '')}><span><b>${n}</b><small>${d}</small></span></label>`).join('')}</div>
<div class="bt"><button class="b f" data-a="all">${L.all}</button><button class="b s" data-a="set">${L.set}</button><button class="b v" data-a="save" hidden>${L.save}</button><button class="b" data-a="no">${L.no}</button></div>`;
    document.body.append(b);
    // пиксельные края: верхний и правый ряд квадратиков с «выпавшими» пикселями
    const px = () => { b.querySelectorAll('.pe').forEach(e => { const p = parseFloat(getComputedStyle(b).getPropertyValue('--p')) || 12, t = e.classList.contains('t'), n = Math.floor((t ? b.offsetWidth : b.offsetHeight) / p); e.innerHTML = Array.from({ length: 2 * n }, (_, i) => { const near = t ? i >= n : i < n; return `<i class="${Math.random() < (near ? .82 : .3) ? '' : 'o'}"></i>` }).join('') }) };
    px();
    const done = v => { c = v; try { localStorage.setItem(K, JSON.stringify(v)) } catch (e) {} b.classList.remove('on'); setTimeout(() => b.remove(), 550); load(v) };
    const sw = b.querySelector('[data-a=save]');
    b.querySelectorAll('button').forEach(x => x.onclick = () => {
      const a = x.dataset.a;
      if (a === 'all') done({ a: 1, w: 1 });
      else if (a === 'no') done({ a: 0, w: 0 });
      else if (a === 'set') { b.classList.add('ex'); sw.hidden = false; px() }
      else { const g = k => b.querySelector(`input[data-k=${k}]`).checked ? 1 : 0; const v = { a: g('a'), w: g('w') }; if (!v.a) v.w = 0; done(v) }
    });
    b.querySelector('input[data-k=w]').addEventListener('change', e => { if (e.target.checked) b.querySelector('input[data-k=a]').checked = true });
    b.querySelector('input[data-k=a]').addEventListener('change', e => { if (!e.target.checked) b.querySelector('input[data-k=w]').checked = false });
    requestAnimationFrame(() => requestAnimationFrame(() => b.classList.add('on')));
  };
  window.cookieSettings = show;
  if (!c) setTimeout(show, 2600);
})();
