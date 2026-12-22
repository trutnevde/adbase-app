'use strict';

const services = ['AdBase', 'Origami', 'К50', 'Marilyn', 'Alytics', 'Андата'];
const features = [
  {
    label: 'Клиенты и команда',
    rows: [
      ['Свой Telegram-бот агентства для отчётов', '+-----'],
      ['Сообщения клиентов без ответа', '+-----'],
      ['Контроль сдачи недельных отчётов', '+-----'],
      ['Удаление отчёта из чата при ошибке', '+-----'],
      ['Свои пояснения к метрикам для клиента', '+--~--'],
    ]
  },
  {
    label: 'Реклама и отчёты',
    rows: [
      ['Управление ставками', '++++++'],
      ['Чистка площадок РСЯ', '++++++'],
      ['Автоматические правила', '++++++'],
      ['Контроль рекламного бюджета', '++++~+'],
      ['Автоматическая отчётность', '+++++~'],
      ['Отчёты и сводки в Telegram', '+++-~-'],
    ]
  },
  {
    label: 'Аналитика',
    rows: [
      ['Выгрузка в Google Таблицы', '++~~--'],
      ['Учёт рабочего времени и маржинальности', '-+----'],
      ['Сквозная аналитика до продажи', '-+~~++'],
      ['ИИ-оптимизация и прогнозирование', '-+~--+'],
      ['Несколько рекламных систем', '-++++~'],
    ]
  }
];
const statusNames = {'+':'Есть', '~':'Частично', '-':'Нет данных'};
const sources = [
  ['Origami', 'https://www.origami.ru/', 'Сводки, выгрузки, учёт времени и маржинальности'],
  ['К50', 'https://yandex.ru/support/k50/ru/optimisator/best-practices/disable-rsya', 'Отключение площадок РСЯ по правилам'],
  ['К50', 'https://yandex.ru/support/k50/ru/optimisator/rules/actions', 'Отправка отчётов в Telegram'],
  ['Marilyn', 'https://mymarilyn.ru/', 'Управление рекламой и бюджетом'],
  ['Marilyn', 'https://mymarilyn.ru/tools/otchety/', 'Настройка отчётов'],
  ['Alytics', 'https://alytics.ru/services/automation', 'Ставки и чистка площадок РСЯ'],
  ['Alytics', 'https://alytics.ru/services', 'Сквозная аналитика и уведомления в Telegram'],
  ['Андата', 'https://andata.ru/direct/', 'Управление кампаниями и связь с продажами'],
  ['Андата', 'https://andata.ru/optimizer/', 'Оптимизация бюджета с помощью ИИ']
];

function symbol(code) {
  return `<span class="availability" data-value="${code}" role="img" aria-label="${statusNames[code]}" title="${statusNames[code]}"></span>`;
}

function comparisonSlide() {
  const key = Object.entries(statusNames).map(([code, name]) =>
    `<span>${symbol(code)} ${name}</span>`).join('');
  const groups = features.map(g => `<tbody>${g.rows.map(([name, codes], i) =>
    `<tr>${i === 0 ? `<th class="groupName" scope="rowgroup" rowspan="${g.rows.length}">${g.label}</th>` : ''}
      <th scope="row">${name}</th>
      ${[...codes].map(code => `<td>${symbol(code)}</td>`).join('')}</tr>`
  ).join('')}</tbody>`).join('');
  return `<section class="compareBody">
    <div class="compareTop">
      <h1>AdBase и ещё 5 сервисов</h1>
      <div class="matrixKey">${key}</div>
      ${btn('data-info="compare"','Выводы и источники')}
    </div>
    <div class="matrixScroll" tabindex="0" role="region" aria-label="Сравнение сервисов по 16 функциям">
      <table class="matrix">
        <colgroup><col class="categoryCol"><col class="featureCol"><col span="6"></colgroup>
        <thead><tr><th class="groupName" scope="col">Раздел</th><th scope="col">Возможности <span class="scrollCue" aria-hidden="true">→</span></th>
          ${services.map(s => `<th scope="col">${s}</th>`).join('')}</tr></thead>
        ${groups}
      </table>
    </div>
  </section>`;
}
function comparisonDetails() {
  return ['Выводы и источники', `<div class="comparisonNotes">
    <h3>Чем отличаются сервисы</h3>
    <p><b>Работа с клиентами.</b> В AdBase руководитель видит вопросы без ответа и просроченные отчёты. Клиент получает сводку от бота агентства. Если специалист ошибся, он может удалить отправленный отчёт из чата.</p>
    <p><b>Реклама и отчёты.</b> Все шесть сервисов работают со ставками и площадками РСЯ. В AdBase, Origami и К50 можно настроить отправку отчётов в Telegram. В Marilyn есть автоматическая отчётность и управление бюджетами нескольких рекламных систем.</p>
    <p><b>Аналитика.</b> Для учёта трудозатрат и маржинальности проектов стоит рассмотреть Origami. Чтобы связать расходы на рекламу с продажами, подойдут Origami, Alytics и Андата. AdBase показывает результаты кампаний в Директе по целям Метрики.</p>
    <h3>Как читать таблицу</h3>
    <p>Оценка на 22 декабря 2026 года по сравнительной таблице агентства и открытым описаниям продуктов. «Частично» означает, что сервис решает часть задачи или требует дополнительной настройки. «Нет данных» означает, что функция не подтверждена в изученных материалах.</p>
    <p>Например, К50 отключает площадки РСЯ по правилам. Alytics позволяет исключать площадки и присылает в Telegram уведомления об изменениях показателей. Отправку полного отчёта клиенту через Telegram в Alytics подтвердить не удалось.</p>
    <h3>Где посмотреть функции AdBase</h3>
    ${flow(btn('data-to="3"','Чаты'),btn('data-to="5"','Отчётность'),btn('data-to="7"','Кабинет руководителя'))}
    <h3>Материалы разработчиков</h3>
    ${sources.map(([s,url,t]) => `<a href="${url}" target="_blank" rel="noopener noreferrer">${s} · ${t} ↗</a>`).join('')}
  </div>`];
}

const rubles = n => String(n).replace(/\B(?=(\d{3})+(?!\d))/g,'\u00a0');
function subscriptionCost(n) {
  const regular = Math.max(0, Math.min(50,n) - 5);
  const extra = Math.max(0,n - 50);
  return {regular, extra, total:3900 + regular * 400 + extra * 200};
}
function pricingSlide() {
  return `<section class="priceBody"><div class="priceIntro">
    <h1>Подписка<br>на AdBase</h1>
    <p>Стоимость зависит от числа компаний, которые ведёт агентство.</p>
    <dl class="tariff">
      <div><dt>Первые 5 компаний</dt><dd>3 900 ₽ в месяц</dd></div>
      <div><dt>С 6-й по 50-ю</dt><dd>+400 ₽ за каждую</dd></div>
      <div><dt>С 51-й компании</dt><dd>+200 ₽ за каждую</dd></div>
    </dl>
    ${btn('data-showsteps','Как подключить агентство','textlink','target')}
  </div>
  <div class="calculator">
    <div class="clientCount"><label for="clients">Количество<br>компаний</label>
      <input id="clients" type="number" min="1" step="1" inputmode="numeric" value="100" required></div>
    <div class="presets" role="group" aria-label="Примеры расчёта">${[5,10,30,50,100].map(n=>`<button data-qty="${n}">${n}</button>`).join('')}</div>
    <div class="quote" aria-live="polite" aria-atomic="true"></div>
  </div></section>`;
}
function setupPricing(container) {
  const count = container.querySelector('#clients');
  const presets = container.querySelectorAll('[data-qty]');
  const quote = container.querySelector('.quote');
  function update() {
    const n = count.valueAsNumber;
    presets.forEach(b => b.setAttribute('aria-pressed',Number(b.dataset.qty) === n));
    const valid = count.validity.valid && Number.isSafeInteger(n * 400);
    count.setAttribute('aria-invalid',!valid);
    if (!valid) {
      quote.textContent = 'Введите целое число компаний от 1.';
      return;
    }
    const {regular,extra,total} = subscriptionCost(n);
    const parts = ['3 900', regular && rubles(regular)+' × 400', extra && rubles(extra)+' × 200'].filter(Boolean);
    quote.innerHTML = `<div class="formula">${parts.join(' + ')} ₽</div>
      <div class="monthPrice" style="--digits:${String(total).length}"><strong>${rubles(total)} ₽</strong> / мес.</div>
      <p>${n <= 5 ? 'Все компании входят в базовую стоимость.' : 'В среднем '+rubles(Math.round(total/n))+' ₽ за компанию в месяц'}</p>`;
  }
  presets.forEach(b => b.onclick = () => { count.value = b.dataset.qty; update(); });
  count.oninput = update;
  count.onkeydown = e => { if (e.key === 'Enter') count.blur(); };
  update();
}
