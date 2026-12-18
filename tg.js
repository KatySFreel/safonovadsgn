// кнопки связи: в Telegram и WhatsApp сразу подставляется сообщение — понятно, откуда и зачем написали
(() => {
  const EN = document.documentElement.lang === 'en';
  const name = document.title.split(' — ')[0].replace(/[«»"]/g, '');
  const page = location.pathname.includes('case-') ? (EN ? ` I’ve seen the “${name}” case.` : ` Посмотрел(а) кейс «${name}».`)
    : document.querySelector('article h1') ? (EN ? ` I’ve read the article “${document.querySelector('article h1').textContent.trim()}”.` : ` Прочитал(а) статью «${document.querySelector('article h1').textContent.trim()}».`) : '';
  const R = EN ? [
    [/design|layout/i, ' I have a design and need a website built. Link to the design: '],
    [/describe/i, ' I have a website and need some improvements: '],
    [/idea/i, ' I have an idea for a website and would like to discuss it: '],
    [/2 days/i, ' I’m interested in the 2-day website. The task: '],
    [/estimate/i, ' I’d like to estimate my project. The task: '],
    [/consultation/i, ' I’d like to book a free consultation. The task: '],
    [/.*/, ' I’d like to discuss a project: ']
  ] : [
    [/макет/i, ' У меня есть макет, нужно собрать сайт. Ссылка на макет: '],
    [/описать/i, ' У меня есть сайт, нужно доработать: '],
    [/иде/i, ' Есть идея сайта, хочу обсудить: '],
    [/2 дня/i, ' Интересует сайт за 2 дня. Задача: '],
    [/рассчитать/i, ' Хочу рассчитать стоимость проекта. Задача: '],
    [/консультац/i, ' Хочу записаться на бесплатную консультацию. Задача: '],
    [/.*/, ' Хочу обсудить задачу: ']
  ];
  const msg = a => {
    const t = a.textContent;
    return (EN ? 'Hi Katya! I’m writing from the safonovadsgn website.' : 'Здравствуйте, Катя! Пишу с сайта safonovadsgn.') + page + R.find(([re]) => re.test(t))[1];
  };
  const set = a => {
    if (a.matches('[data-tg]')) { a.href = 'https://t.me/safonovadsgn?text=' + encodeURIComponent(msg(a)); a.target = '_blank'; a.rel = 'noopener' }
    else if (a.href.startsWith('https://wa.me/')) a.href = a.href.split('?')[0] + '?text=' + encodeURIComponent(msg(a));
  };
  // ставим ссылку в момент клика — так работают и кнопки в попапах, которые появляются позже
  addEventListener('click', e => { const a = e.target.closest('[data-tg],a[href^="https://wa.me/"]'); if (a) set(a) }, true);
  addEventListener('DOMContentLoaded', () => document.querySelectorAll('[data-tg],a[href^="https://wa.me/"]').forEach(set));
})();
