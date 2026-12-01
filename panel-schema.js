/* ==========================================================================
   СХЕМА ПРОЕКТА «ФИНЛАЙТ» ДЛЯ ЯДРА ПАНЕЛИ (panel-core.js).

   Ядро одинаковое во всех витринах и про формат data.js ничего не знает.
   Здесь сказано только: какие у карточки поля и как разложить общий вид
   обратно в файл, который читает сайт: SITE / CATEGORIES / OFFERS.

   Порядок полей карточки = порядок полей в форме панели.
   ========================================================================== */

window.ADMIN = {
  brand: 'Финлайт',
  dataFile: 'data.js',
  draftKey: 'finlight_admin_draft',
  preview: 'index.html?draft=1',

  /* erid печатаем, только если он реально есть в ссылке: у коротких ссылок
     его в адресе может не быть, и запрещать сохранение из-за этого нельзя. */
  requireErid: false,

  /* У карточки без ссылки кнопка ведёт к владельцу сайта (Telegram, ВКонтакте,
     WhatsApp или почта из настроек) — панель пишет об этом в списке карточек.
     Контактов нет вовсе — на карточке вместо кнопки стоит «Скоро». */
  flagNoUrl: true,

  /* Блок «Логотип»: либо готовый файл, либо цветная плашка с инициалами.
     Цвет плашки сайт при необходимости затемняет сам. */
  logo: true,

  /* Карточка на сайте белая — от неё ядро считает контраст плашки. */
  surface: '#FFFFFF',
  defaultTone: { bg: '#23262D', ink: '#FFFFFF' },

  /* Готовые логотипы из img/logos. Своя картинка грузится кнопкой
     «Выбрать файл…» в карточке. */
  presets: [
    { label: 'Банки', items: [
      { name: 'Альфа-Банк', value: 'img/logos/alfabank.png' },
      { name: 'Ак Барс Банк', value: 'img/logos/akbars.png' },
      { name: 'Банк Зенит', value: 'img/logos/zenit.png' },
      { name: 'ВТБ', value: 'img/logos/vtb.png' },
      { name: 'Кредит Европа Банк', value: 'img/logos/crediteurope.svg' },
      { name: 'Ozon Банк', value: 'img/logos/ozon.png' },
      { name: 'ОТП Банк', value: 'img/logos/otp.png' },
      { name: 'ПСБ', value: 'img/logos/psb.png' },
      { name: 'Совкомбанк', value: 'img/logos/sovcombank.png' },
      { name: 'Т-Банк / Т-Мобайл', value: 'img/logos/tbank.png' },
      { name: 'УБРиР', value: 'img/logos/ubrir.png' },
      { name: 'Уралсиб', value: 'img/logos/uralsib.png' },
      { name: 'Фора-Банк', value: 'img/logos/forabank.svg' },
      { name: 'Яндекс', value: 'img/logos/yandex.png' }
    ] },
    { label: 'МФО и займы', items: [
      { name: 'А Деньги', value: 'img/logos/adengi.png' },
      { name: 'Быстроденьги', value: 'img/logos/bistrodengi.png' },
      { name: 'Деньги на дом', value: 'img/logos/denginadom.png' },
      { name: 'Деньги Сразу', value: 'img/logos/dengisrazu.png' },
      { name: 'Рокетмэн', value: 'img/logos/rocketman.png' },
      { name: 'Свои Люди', value: 'img/logos/svoiludi.png' },
      { name: 'Срочно Деньги', value: 'img/logos/srochnodengi.png' },
      { name: 'Турбозайм', value: 'img/logos/turbozaim.svg' },
      { name: 'Умные Наличные', value: 'img/logos/umnye-nalichnye.png' },
      { name: 'Центрофинанс', value: 'img/logos/centrofinans.png' },
      { name: 'Lime', value: 'img/logos/limezaim.png' },
      { name: 'Max.Credit', value: 'img/logos/maxcredit.png' },
      { name: 'MoneyMan', value: 'img/logos/moneyman.png' },
      { name: 'OneClickMoney', value: 'img/logos/oneclickmoney.png' },
      { name: 'PLATIZA', value: 'img/logos/platiza.png' },
      { name: 'Zaymigo', value: 'img/logos/zaymigo.png' }
    ] },
    { label: 'Другое', items: [
      { name: 'Яндекс Еда и Лавка', value: 'img/logos/yandexeda.png' }
    ] }
  ],

  /* Только то, что сайт действительно показывает. */
  site: [
    { key: 'brand',   label: 'Название сайта', required: true,
      hint: 'Стоит в шапке, в подвале и в заголовке вкладки браузера.' },
    { key: 'lead',    label: 'Абзац под заголовком', type: 'textarea',
      hint: 'Два-три предложения о том, что человек найдёт на сайте.' },
    { key: 'owner',    label: 'Владелец сайта',
      hint: 'Стоит в подвале и в конце «Политики обработки данных» как оператор данных. ФИО или ИП и ИНН, например: ИП Иванов Иван Иванович, ИНН 123456789012. Пусто — строки не будет.' },
    { key: 'telegram', label: 'Telegram для связи',
      hint: 'Ник без @, например finlight_help. Стоит ссылкой в подвале сайта, и сюда же ведёт кнопка у карточек без ссылки на оформление. Пусто — кнопка поведёт в ВКонтакте, WhatsApp или на почту.' },
    { key: 'vk',       label: 'ВКонтакте для связи',
      hint: 'Адрес страницы, например vk.com/finlight_help. Стоит ссылкой в подвале сайта. Если Telegram пуст, сюда ведёт кнопка у карточек без ссылки на оформление. Пусто — не показываем.' },
    { key: 'whatsapp', label: 'WhatsApp для связи',
      hint: 'Номер с кодом страны, например +7 900 123-45-67. Номер будет виден всем на сайте. Если Telegram и ВКонтакте пусты, сюда ведёт кнопка у карточек без ссылки на оформление. Пусто — не показываем.' },
    { key: 'email',    label: 'Почта для связи',
      hint: 'Например name@gmail.com. Стоит в подвале ссылкой на письмо. Если мессенджеров нет, сюда ведёт кнопка у карточек без ссылки на оформление. Пусто — ссылки не будет.' },
    { key: 'metrika', label: 'Номер счётчика Яндекс Метрики',
      hint: 'Только цифры из metrika.yandex.ru, например 98765432. Нажатия на кнопки «Оформить» Метрика получает как цель offer_click — заведите в Метрике цель «JavaScript-событие» с этим идентификатором. Пусто — Метрика не подключается.' },
    { key: 'updated', label: 'Дата обновления условий',
      hint: 'Печатается в первом экране и в подвале: «Условия проверены 10.11.2026».' }
  ],

  groups: [
    { key: 'title',  label: 'Название раздела', required: true,
      hint: 'Чёрная часть заголовка и пункт меню: «Дебетовые карты».' },
    { key: 'accent', label: 'Серая часть заголовка',
      hint: 'Продолжение заголовка серым цветом: «на каждый день». Можно оставить пустым.' },
    { key: 'lead',   label: 'Подпись под заголовком', type: 'textarea',
      hint: 'Одно предложение о разделе.' },
    { key: 'cta',    label: 'Надпись на кнопках', required: true,
      hint: 'Одна на все карточки раздела: «Оформить карту», «Получить деньги».' },
    { key: 'warning', label: 'Предупреждение на карточках', type: 'textarea',
      hint: 'Печатается на каждой карточке раздела. Для кредитных карт и займов закон о рекламе требует фразы: «Изучите все условия кредита (займа) на сайте кредитора. Оценивайте свои финансовые возможности и риски.» Для дебетовых карт оставьте пустым.' }
  ],

  card: [
    { key: 'partner',  label: 'Банк', required: true,
      hint: 'Название банка, как его знают люди: «ВТБ», «Ozon Банк». Оно же написано на «пластике» в карточке.' },
    { key: 'tag',      label: 'Тип продукта',
      hint: 'Мелкая подпись под названием: «дебетовая карта», «займ онлайн».' },
    { key: 'title',    label: 'Название продукта', required: true,
      hint: 'Крупное название в карточке: «Ozon Карта», «Всё включено».' },
    { key: 'headline', label: 'Крупная строка выгоды', required: true,
      hint: 'Главное преимущество: «Кэшбэк за покупки», «Льготный период на покупки». Цифры ставьте только подтверждённые банком; у кредитных карт цифра про стоимость требует рядом полной стоимости кредита.' },
    { key: 'note',     label: 'Подпись под крупной строкой',
      hint: 'Например «категории выбираете сами».' },
    { key: 'specs',    label: 'Условия', type: 'pairs',
      hint: 'По строке на условие, через двоеточие: «Выпуск: бесплатно». Сайт показывает первые три.' },
    { key: 'url',      label: 'Ссылка на оформление', type: 'url',
      hint: 'Вставьте ссылку целиком, вместе с erid и метками. Пока пусто — кнопка ведёт к вам (Telegram или другой контакт из настроек сайта); контактов нет — на карточке «Скоро».' },
    { key: 'advertiser', label: 'Рекламодатель',
      hint: 'Юрлицо банка и ИНН для строки «Реклама» под кнопкой: «Банк ВТБ (ПАО), ИНН 7702070139». Пусто — в строке будет просто название банка.' }
  ],

  /* ---------------------------------------------- чтение --------------- */

  load: function () {
    var groups = CATEGORIES.map(function (c) {
      return { key: c.id, title: c.label, accent: c.accent || '', lead: c.lead || '', cta: c.cta, warning: c.warning || '' };
    });

    var seen = {};
    var cards = OFFERS.map(function (o, i) {
      /* Устойчивый ключ: в файле его нет, а ядру он нужен, чтобы не путать
         карточки при перестановке. Считаем от компании и продукта. */
      var base = ((o.partner || '') + '-' + (o.title || '')).toLowerCase()
        .replace(/[^a-zа-я0-9]+/gi, '-').replace(/^-|-$/g, '').slice(0, 40) || ('c' + i);
      var uid = base, n = 2;
      while (seen[uid]) uid = base + '-' + (n++);
      seen[uid] = true;

      return {
        uid: uid,
        group: o.cat,
        hidden: !!o.hidden,
        partner: o.partner || '',
        tag: o.tag || '',
        title: o.title || '',
        headline: o.headline || '',
        note: o.note || '',
        specs: (o.specs || []).map(function (p) { return [p[0], p[1]]; }),
        url: o.url || '',
        advertiser: o.advertiser || '',
        logo: o.logo || '',
        /* Цвета плашки читаем всегда: даже у карточки с логотипом они
           переживают круговорот, иначе следующее сохранение затрёт выбор. */
        tone: { bg: (o.tone && o.tone.bg) || '#23262D', ink: (o.tone && o.tone.ink) || '#FFFFFF' }
      };
    });

    return {
      SITE: JSON.parse(JSON.stringify(SITE)),
      GROUPS: groups,
      CARDS: cards
    };
  },

  /* ---------------------------------------------- сборка файла --------- */

  build: function (m) {
    /* «<?» в любом поле api.php принял бы за PHP и отклонил сохранение, не
       назвав поле, — прячем знак вопроса в \u003F: сайт читает его как обычно. */
    function js(v) { return JSON.stringify(v, null, 2).replace(/<\?/g, '<\\u003F'); }
    function t(v) { return String(v == null ? '' : v).trim(); }
    /* Название сайта попадает в комментарий-шапку: «*\/» в нём закрыл бы
       комментарий раньше времени и сломал весь файл каталога. */
    function plain(v) { return t(v).replace(/\*\//g, '* /').replace(/<\?/g, '< ?').replace(/[\r\n\u2028\u2029]+/g, ' '); }

    var categories = m.GROUPS.map(function (g) {
      return { id: g.key, label: t(g.title), accent: t(g.accent), lead: t(g.lead), cta: t(g.cta) || 'Оформить', warning: t(g.warning) };
    });

    var offers = m.CARDS.map(function (c) {
      var o = {
        cat: c.group,
        partner: t(c.partner),
        tag: t(c.tag),
        title: t(c.title),
        logo: t(c.logo),
        tone: { bg: t(c.tone && c.tone.bg) || '#23262D', ink: t(c.tone && c.tone.ink) || '#FFFFFF' },
        headline: t(c.headline),
        note: t(c.note),
        specs: (c.specs || []).map(function (p) { return [t(p[0]), t(p[1])]; })
          .filter(function (p) { return p[0] || p[1]; }),
        url: t(c.url),
        advertiser: t(c.advertiser)
      };
      if (c.hidden) o.hidden = true;
      return o;
    });

    return [
      '/* ═════════════════════════════════════════════════════════════════════════',
      '   КАТАЛОГ «' + (plain(m.SITE.brand) || 'ФИНЛАЙТ').toUpperCase() + '» — единственный файл с предложениями.',
      '   Собран панелью ' + new Date().toLocaleString('ru-RU') + '.',
      '',
      '   Правится через panel.html. Руками тоже можно, но при следующем',
      '   сохранении из панели правки будут перезаписаны.',
      '',
      '   cat        — раздел: debit | credit | mfo | other (или новый, заведённый в панели).',
      '   url        — ссылка на оформление. Пусто — кнопка ведёт к владельцу (контакты в SITE).',
      '   advertiser — рекламодатель для строки «Реклама»: юрлицо и ИНН банка.',
      '   logo       — файл логотипа. Пусто — плашка с инициалами.',
      '   tone       — цвет «пластика» (bg) и подписи на нём (ink).',
      '   headline   — крупная строка выгоды, note — подпись под ней.',
      '   specs      — пары «условие: значение».',
      '',
      '   ВАЖНО ПРО ЦИФРЫ: ставки, лимиты, кэшбэк и сроки ставьте только те,',
      '   что подтверждены банком. У кредитных карт любая цифра про стоимость',
      '   по закону о рекламе требует рядом полной стоимости кредита.',
      '   ═════════════════════════════════════════════════════════════════════════ */',
      '',
      'const SITE = ' + js(m.SITE) + ';',
      '',
      '/* label + accent — заголовок раздела из двух частей; cta — надпись на кнопках;',
      '   warning — предупреждение на каждой карточке раздела (для кредитов обязательно). */',
      'const CATEGORIES = ' + js(categories) + ';',
      '',
      'const OFFERS = ' + js(offers) + ';',
      ''
    ].join('\n');
  }
};
