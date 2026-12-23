'use strict';

const services = ['AdBase', 'Origami', 'К50', 'Marilyn', 'Alytics', 'Андата'];
const features = [
  {
    label: 'Клиенты и команда',
    rows: [
      ['Личный кабинет для показа отчёта заказчику', '+-~~~~'],
      ['Свой Telegram-бот агентства для отчётов', '+-----'],
      ['Сообщения клиентов без ответа', '+-----'],
      ['Контроль загрузки специалистов', '++----'],
      ['Контроль сдачи недельных отчётов', '+-----'],
      ['Свои пояснения к метрикам для клиента', '+--~--'],
    ]
  },
  {
    label: 'Яндекс Директ',
    rows: [
      ['Автоматический аудит рекламы по 10 проверкам', '+~---~'],
      ['Сравнение проектов с медианой агентства', '+-----'],
      ['Быстрое создание кампаний по шаблонам', '+~~~~-'],
      ['Несколько аккаунтов Яндекс Директа', '++++++'],
      ['Управление ставками', '++++++'],
      ['Чистка площадок РСЯ', '++++++'],
      ['Автоматические правила', '++++++'],
      ['Контроль рекламного бюджета', '++++~+'],
    ]
  },
  {
    label: 'Отчёты',
    rows: [
      ['Автоматическая отчётность', '+++++~'],
      ['Отчёты и сводки в Telegram', '+++-~-'],
      ['Выгрузка в Google Таблицы', '++~~--'],
    ]
  }
];
const featureCount = features.reduce((n, group) => n + group.rows.length, 0);
const statusNames = {'+':'Есть', '~':'Частично', '-':'Нет данных'};
const sources = [
  ['Origami', 'https://www.origami.ru/', 'Аудит, загрузка команды и отчёты'],
  ['Origami', 'https://www.origami.ru/generator/', 'Генерация объявлений по фиду'],
  ['Origami', 'https://start.origami.ru/', 'Аккаунты Яндекс Директа'],
  ['К50', 'https://yandex.ru/support/k50/ru/optimisator/connect/yandex-direct_multi', 'Подключение нескольких аккаунтов Директа'],
  ['К50', 'https://yandex.ru/support/k50/ru/optimisator/best-practices/disable-rsya', 'Отключение площадок РСЯ по правилам'],
  ['К50', 'https://yandex.ru/support/k50/ru/optimisator/rules/actions', 'Отправка отчётов в Telegram'],
  ['К50', 'https://yandex.ru/support/k50/ru/cabinet/access', 'Роль клиента и доступ к проекту'],
  ['К50', 'https://yandex.ru/support/k50/ru/generator/work/settings', 'Параметры кампаний в генераторе'],
  ['Marilyn', 'https://mymarilyn.ru/', 'Управление рекламой и бюджетом'],
  ['Marilyn', 'https://mymarilyn.ru/tools/otchety/', 'Настройка отчётов'],
  ['Marilyn', 'https://mymarilyn.ru/help/hidden/autopayer/', 'Работа с аккаунтами Директа'],
  ['Marilyn', 'https://mymarilyn.ru/help/reference/roles/', 'Клиентский доступ'],
  ['Marilyn', 'https://mymarilyn.ru/help/hidden/generation/', 'Генерация по фиду'],
  ['Alytics', 'https://alytics.ru/services/automation', 'Ставки и чистка площадок РСЯ'],
  ['Alytics', 'https://alytics.ru/services', 'Уведомления в Telegram'],
  ['Alytics', 'https://wiki.alytics.ru/nastrojki-proekta/yandeks-direkt', 'Аккаунты Директа в проекте'],
  ['Alytics', 'https://wiki.alytics.ru/vozmozhnosti/dopolnitelnye-vozmozhnosti', 'Гостевой доступ к проектам'],
  ['Alytics', 'https://alytics.ru/services/generatsiya', 'Генерация товарных кампаний'],
  ['Андата', 'https://andata.ru/wiki/', 'Права на просмотр аналитики'],
  ['Андата', 'https://andata.ru/direct/audit/', 'Аудит Яндекс Директа'],
  ['Андата', 'https://andata.ru/direct/', 'Контроль нескольких рекламных кабинетов'],
  ['Андата', 'https://andata.ru/direct/budget/', 'Контроль рекламного бюджета']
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
      <h1>${featureCount} функций AdBase</h1>
      <div class="matrixKey">${key}</div>
      ${btn('data-info="compare"','Выводы и источники')}
    </div>
    <div class="matrixScroll" tabindex="0" role="region" aria-label="Сравнение сервисов по функциям AdBase">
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
    <p><b>Личный кабинет заказчика.</b> На встрече специалист показывает заказчику тот же отчёт, который доступен ему по личному логину. Внутренние заметки и переписка агентства остаются скрытыми.</p>
    <p><b>Загрузка команды.</b> Руководитель видит число проектов у каждого специалиста, нагрузку на неделю и просроченные отчёты. Клиентов можно перераспределить между сотрудниками.</p>
    <p><b>Аудит рекламы.</b> AdBase автоматически проверяет расходы, простой рекламы, качество площадок и другие показатели. Одна из десяти проверок сравнивает цену клика и CTR проекта с медианой агентства за 30 дней.</p>
    <p><b>Кампании по шаблону.</b> Специалист переносит стратегию, минус-фразы, метки и корректировки из действующей кампании в новый проект. После подтверждения AdBase создаёт в Директе черновик без объявлений.</p>
    <p><b>Отчёты.</b> В AdBase, Origami и К50 можно настроить отправку отчётов в Telegram. В AdBase команда также может добавить пояснения к метрикам и выгрузить данные в Google Таблицы.</p>
    <h3>Как читать таблицу</h3>
    <p>Сравнили ${featureCount} функций AdBase по материалам агентства и открытым описаниям сервисов на 22 декабря 2026 года. «Частично» означает, что подтверждена часть сценария. «Нет данных» означает, что функцию не удалось подтвердить в изученных материалах.</p>
    <p>Для кабинета заказчика учитываем и личный вход, и возможность показать отчёт глазами клиента. Для шаблонов проверяем перенос настроек между проектами. Доступ на просмотр и генерацию из товарного фида отмечаем как частичное совпадение. У Origami и Андаты есть аудит, но совпадение всех десяти проверок не подтверждено.</p>
    <p>Например, К50 отключает площадки РСЯ по правилам. Alytics позволяет исключать площадки и присылает в Telegram уведомления об изменениях показателей. Отправку полного отчёта клиенту через Telegram в Alytics подтвердить не удалось.</p>
    <h3>Где посмотреть функции AdBase</h3>
    ${flow(btn('data-to="3"','Чаты'),btn('data-to="4"','Шаблоны кампаний'),btn('data-to="5"','Отчётность'),btn('data-to="6"','Кабинет клиента'),btn('data-to="7"','Кабинет руководителя'),btn('data-to="9"','Аудит рекламы'))}
    <h3>Материалы разработчиков</h3>
    ${sources.map(([s,url,t]) => `<a href="${url}" target="_blank" rel="noopener noreferrer">${s} · ${t} ↗</a>`).join('')}
  </div>`];
}

const rubles = n => String(n).replace(/\B(?=(\d{3})+(?!\d))/g,'\u00a0');
const plans = [
  {size:10, price:9900},
  {size:30, price:16900},
  {size:60, price:29900},
  {size:120, price:49900},
  {size:150, price:59900, from:true}
];
const planSize = plan => plan.size + (plan.from ? '+' : '');
const planPrice = (plan, amount=plan.price) => (plan.from ? 'от ' : '') + rubles(amount) + ' ₽';
function pricingSlide() {
  return `<section class="priceBody"><div class="priceIntro">
    <h1>Подписка на AdBase</h1>
    <table class="tariff" aria-label="Стоимость пакетов AdBase" aria-describedby="unitNote">
      <thead><tr><th scope="col">Аккаунтов</th><th scope="col">В месяц</th><th scope="col">За аккаунт*</th></tr></thead>
      <tbody>${plans.map(plan=>`<tr data-plan="${plan.size}"><th scope="row">${planSize(plan)}</th>
        <td>${planPrice(plan)}</td><td>${planPrice(plan,Math.round(plan.price/plan.size))}</td></tr>`).join('')}</tbody>
    </table>
    <p id="unitNote">* При полном заполнении пакета. Для 150+ расчёт приведён на 150 аккаунтов.</p>
    ${btn('data-showsteps','Как подключить агентство','textlink','target')}
  </div>
  <div class="calculator">
    <div class="accountCount"><label for="accounts">Количество<br>аккаунтов</label>
      <input id="accounts" type="number" min="1" step="1" inputmode="numeric" value="30" required></div>
    <div class="presets" role="group" aria-label="Пакеты аккаунтов">${plans.map(plan=>`<button data-qty="${plan.size}">${planSize(plan)}</button>`).join('')}</div>
    <div class="quote" aria-live="polite" aria-atomic="true"></div>
  </div>
  <address class="contactLinks" aria-label="Связаться с AdBase">
    <a class="contactTelegram" href="https://t.me/iig_dtrutnev" target="_blank" rel="noopener noreferrer">
      <svg viewBox="0 0 32 32" aria-hidden="true">
        <circle cx="16" cy="16" r="16" fill="white"/>
        <path fill="#087ac4" d="M7.1 15.1 23.2 8.8c1-.4 1.6.1 1.3 1.4l-2.8 13.1c-.2 1-.9 1.1-1.6.6l-6-4.4c-.7-.5-.8-.9-.1-1.6l6.3-5.7c.5-.5.2-.7-.4-.3l-8.3 5.2c-.5.3-1 .4-1.6.2l-3-.9c-1-.3-1-.9.1-1.3Z"/>
      </svg>
      <span><strong>Написать в Telegram</strong><span class="contactValue">@iig_dtrutnev</span></span>
      ${icon('up')}
    </a>
    <a class="contactMail" href="mailto:dtrutnev@iig.ru">
      <svg viewBox="0 0 32 32" aria-hidden="true">
        <circle cx="16" cy="16" r="16" fill="#5745c5"/>
        <g fill="none" stroke="#fff" stroke-width="1.7" stroke-linejoin="round"><rect x="7" y="9.5" width="18" height="13" rx="2.2"/><path d="m8 11 8 6 8-6"/></g>
      </svg>
      <span><strong>Написать на почту</strong><span class="contactValue">dtrutnev@iig.ru</span></span>
      ${icon('up')}
    </a>
  </address></section>`;
}
function setupPricing(container) {
  const count = container.querySelector('#accounts');
  const presets = container.querySelectorAll('[data-qty]');
  const rows = container.querySelectorAll('[data-plan]');
  const quote = container.querySelector('.quote');
  function update() {
    const n = count.valueAsNumber;
    const valid = count.validity.valid && Number.isSafeInteger(n);
    const plan = valid ? plans.find(p => p.from || n <= p.size) : null;
    presets.forEach(b => b.setAttribute('aria-pressed',Number(b.dataset.qty) === plan?.size));
    rows.forEach(row => row.classList.toggle('selected',Number(row.dataset.plan) === plan?.size));
    count.setAttribute('aria-invalid',!valid);
    if (!valid) {
      quote.textContent = 'Введите целое число аккаунтов от 1.';
      return;
    }
    const size = n > plan.size ? planSize(plan) : plan.size;
    const detail = !plan.from
      ? 'В среднем '+rubles(Math.round(plan.price/n))+' ₽ за аккаунт в месяц'
      : n > plan.size ? 'Напишите нам, чтобы уточнить стоимость для вашего агентства.'
      : planPrice(plan,Math.round(plan.price/plan.size))+' за аккаунт при заполнении пакета на 150 аккаунтов';
    quote.innerHTML = `<div class="packageSize">Пакет на ${size} аккаунтов</div>
      <div class="monthPrice${plan.from ? ' startingPrice' : ''}"><strong>${planPrice(plan)}</strong> / мес.</div>
      <p>${detail}</p>`;
  }
  presets.forEach(b => b.onclick = () => { count.value = b.dataset.qty; update(); });
  count.oninput = update;
  count.onkeydown = e => { if (e.key === 'Enter') count.blur(); };
  update();
}
