/* ═════════════════════════════════════════════════════════════════════════
   КАТАЛОГ «ФИНЛАЙТ» — единственный файл с предложениями.
   Собран вручную 29.11.2026 по списку клиента (файл «лед.txt», 25.11.2026):
   ссылки вставлены дословно, порядок внутри разделов — как у клиента.

   Правится через panel.html. Руками тоже можно, но при следующем
   сохранении из панели правки будут перезаписаны.

   cat        — раздел: debit | credit | mfo | other (или новый, заведённый в панели).
   url        — ссылка на оформление. Пусто — кнопка ведёт к владельцу (контакты в SITE).
   advertiser — рекламодатель для строки «Реклама»: юрлицо и ИНН.
   logo       — файл логотипа. Пусто — плашка с инициалами.
   tone       — цвет «пластика» в карточке и в первом экране (bg) и подписи на нём (ink).
   headline   — крупная строка выгоды, note — подпись под ней.
   specs      — пары «условие: значение».

   ВАЖНО ПРО ЦИФРЫ: ставки, лимиты, кешбэк и сроки ставьте только те,
   что подтверждены банком. У кредитных карт любая цифра про стоимость
   (ставка, «120 дней без процентов») по закону о рекламе требует рядом
   полной стоимости кредита — без неё цифру лучше не писать вовсе.
   ═════════════════════════════════════════════════════════════════════════ */

const SITE = {
  "brand": "Финлайт",
  "lead": "Дебетовые и кредитные карты, займы, вклады и подработка в одном месте. Сравните условия и оформите онлайн на сайте партнёра.",
  "owner": "",
  "telegram": "",
  "vk": "",
  "whatsapp": "",
  "email": "",
  "metrika": "",
  "updated": "01.12.2026"
};

/* label + accent — заголовок раздела из двух частей; cta — надпись на кнопках;
   warning — предупреждение на каждой карточке раздела (для кредитов обязательно). */
const CATEGORIES = [
  {
    "id": "debit",
    "label": "Дебетовые карты",
    "accent": "",
    "lead": "Для покупок, переводов и зарплаты. Есть карты для иностранных граждан, исламская карта и платёжный стикер.",
    "cta": "Оформить карту",
    "warning": ""
  },
  {
    "id": "credit",
    "label": "Кредитные карты",
    "accent": "",
    "lead": "Деньги банка на покупки. Лимит, ставку и полную стоимость кредита банк называет после заявки.",
    "cta": "Оформить карту",
    "warning": "Изучите все условия кредита (займа) на сайте кредитора. Оценивайте свои финансовые возможности и риски."
  },
  {
    "id": "mfo",
    "label": "Займы",
    "accent": "в МФО",
    "lead": "Небольшая сумма на короткий срок: заявка онлайн, деньги на банковскую карту. Сумму, срок и полную стоимость займа МФО называет до подписания договора.",
    "cta": "Оформить заём",
    "warning": "Изучите все условия кредита (займа) на сайте кредитора. Оценивайте свои финансовые возможности и риски."
  },
  {
    "id": "other",
    "label": "Вклады и другое",
    "accent": "",
    "lead": "Вклад в банке, SIM-карта и подработка курьером.",
    "cta": "Подробнее",
    "warning": ""
  }
];

const OFFERS = [
  {
    "cat": "debit",
    "partner": "Альфа-Банк",
    "tag": "дебетовая карта",
    "title": "Карта для иностранцев",
    "logo": "img/logos/alfabank.png",
    "tone": {
      "bg": "#D9261C",
      "ink": "#FFFFFF"
    },
    "headline": "Карта для иностранных граждан",
    "note": "для тех, кто живёт и работает в России",
    "specs": [
      [
        "Кому",
        "нерезидентам"
      ],
      [
        "Заявка",
        "онлайн"
      ]
    ],
    "url": "https://u-cpa.ru/offer/rs/39lhlshgqx22e/2s0u45b1ykvcy/?partner=259694&erid=2SDnjdxADm9&platform_id=75",
    "advertiser": "АО «АЛЬФА-БАНК», ИНН 7728168971"
  },
  {
    "cat": "debit",
    "partner": "Т-Банк",
    "tag": "дебетовая карта",
    "title": "Black для нерезидентов",
    "logo": "img/logos/tbank.png",
    "tone": {
      "bg": "#1C1C1E",
      "ink": "#FFFFFF"
    },
    "headline": "Black для иностранных граждан",
    "note": "дебетовая карта Т-Банка для нерезидентов",
    "specs": [
      [
        "Кому",
        "нерезидентам"
      ],
      [
        "Доставка",
        "представителем"
      ]
    ],
    "url": "https://trk.ppdu.ru/click?uid=371013&oid=2336&erid=Kra23tWRv",
    "advertiser": "АО «ТБанк», ИНН 7710140679"
  },
  {
    "cat": "debit",
    "partner": "Т-Банк",
    "tag": "дебетовая карта",
    "title": "Исламская карта",
    "logo": "img/logos/tbank.png",
    "tone": {
      "bg": "#FFDD2D",
      "ink": "#141414"
    },
    "headline": "Карта по принципам исламских финансов",
    "note": "для тех, кто соблюдает нормы шариата",
    "specs": [
      [
        "Формат",
        "исламский банкинг"
      ],
      [
        "Заявка",
        "онлайн"
      ]
    ],
    "url": "https://trk.ppdu.ru/click?uid=371013&oid=2494&erid=2SDnjd2ypU3",
    "advertiser": "АО «ТБанк», ИНН 7710140679"
  },
  {
    "cat": "debit",
    "partner": "Ozon Банк",
    "tag": "дебетовая карта «Мир»",
    "title": "Ozon Карта «Мир»",
    "logo": "img/logos/ozon.png",
    "tone": {
      "bg": "#005BFF",
      "ink": "#FFFFFF"
    },
    "headline": "Кешбэк баллами за покупки",
    "note": "покупки на Ozon выходят выгоднее",
    "specs": [
      [
        "Система",
        "«Мир»"
      ],
      [
        "Заявка",
        "в приложении Ozon"
      ]
    ],
    "url": "https://trk.ppdu.ru/click?uid=371013&oid=2622&erid=2SDnjezs4Pe",
    "advertiser": "ООО «ОЗОН Банк», ИНН 9703077050"
  },
  {
    "cat": "debit",
    "partner": "ВТБ",
    "tag": "дебетовая карта «Мир»",
    "title": "Дебетовая карта «Мир»",
    "logo": "img/logos/vtb.png",
    "tone": {
      "bg": "#0A2896",
      "ink": "#FFFFFF"
    },
    "headline": "Кешбэк за покупки",
    "note": "категории и условия — на сайте ВТБ",
    "specs": [
      [
        "Система",
        "«Мир»"
      ],
      [
        "Заявка",
        "онлайн"
      ]
    ],
    "url": "https://u-cpa.ru/offer/rs/2kktqbn0vhg02/38ynycdkfpvoc/?partner=259694&erid=Kra23hiMc&platform_id=75",
    "advertiser": "Банк ВТБ (ПАО), ИНН 7702070139"
  },
  {
    "cat": "debit",
    "partner": "ВТБ",
    "tag": "платёжный стикер",
    "title": "Платёжный стикер",
    "logo": "img/logos/vtb.png",
    "tone": {
      "bg": "#0A2896",
      "ink": "#FFFFFF"
    },
    "headline": "Оплата прикосновением стикера",
    "note": "наклейка на телефон или чехол вместо карты",
    "specs": [
      [
        "Формат",
        "наклейка на телефон"
      ],
      [
        "Заявка",
        "онлайн"
      ]
    ],
    "url": "https://u-cpa.ru/offer/rs/1w9vt9f97e7xu/3p647kndyc6mt/?partner=259694&erid=2SDnjdFmjkV&platform_id=75",
    "advertiser": "Банк ВТБ (ПАО), ИНН 7702070139"
  },
  {
    "cat": "debit",
    "partner": "ВТБ",
    "tag": "дебетовая карта",
    "title": "Карта для иностранцев",
    "logo": "img/logos/vtb.png",
    "tone": {
      "bg": "#0A2896",
      "ink": "#FFFFFF"
    },
    "headline": "Карта для иностранных граждан",
    "note": "для тех, кто живёт и работает в России",
    "specs": [
      [
        "Кому",
        "иностранцам"
      ],
      [
        "Заявка",
        "онлайн"
      ]
    ],
    "url": "https://u-cpa.ru/offer/rs/2ptuwh58ust4u/2yev3gdpoihyd/?partner=259694&erid=2SDnjcXM48e&platform_id=75",
    "advertiser": "Банк ВТБ (ПАО), ИНН 7702070139"
  },
  {
    "cat": "debit",
    "partner": "Совкомбанк",
    "tag": "дебетовая карта",
    "title": "Карта с кешбэком",
    "logo": "img/logos/sovcombank.png",
    "tone": {
      "bg": "#004B9F",
      "ink": "#FFFFFF"
    },
    "headline": "Кешбэк за покупки",
    "note": "условия начисления — на сайте банка",
    "specs": [
      [
        "Кешбэк",
        "за покупки"
      ],
      [
        "Заявка",
        "онлайн"
      ]
    ],
    "url": "https://trk.ppdu.ru/click?uid=371013&oid=1443&erid=2SDnjecqKHA",
    "advertiser": "ПАО «Совкомбанк», ИНН 4401116480"
  },
  {
    "cat": "debit",
    "partner": "ОТП Банк",
    "tag": "дебетовая карта",
    "title": "Дебетовая карта",
    "logo": "img/logos/otp.png",
    "tone": {
      "bg": "#52AE30",
      "ink": "#14171A"
    },
    "headline": "Карта на каждый день",
    "note": "для покупок, переводов и зарплаты",
    "specs": [
      [
        "Для чего",
        "покупки, переводы"
      ],
      [
        "Заявка",
        "онлайн"
      ]
    ],
    "url": "https://u-cpa.ru/offer/rs/2plega48prx85/12cnnijlxhhgt/?partner=259694&erid=2SDnjeP62ae&platform_id=75",
    "advertiser": "АО «ОТП Банк», ИНН 7708001614"
  },
  {
    "cat": "debit",
    "partner": "ПСБ",
    "tag": "дебетовая карта",
    "title": "«Твой Кешбэк»",
    "logo": "img/logos/psb.png",
    "tone": {
      "bg": "#EE7203",
      "ink": "#14171A"
    },
    "headline": "Кешбэк за покупки",
    "note": "категории — на сайте ПСБ",
    "specs": [
      [
        "Кешбэк",
        "за покупки"
      ],
      [
        "Заявка",
        "онлайн"
      ]
    ],
    "url": "https://t.fincpanetwork.ru/click/90845/639?erid=2W5zFFyDoLU",
    "advertiser": "ПАО «Банк ПСБ», ИНН 7744000912"
  },
  {
    "cat": "debit",
    "partner": "Ак Барс Банк",
    "tag": "дебетовая карта",
    "title": "«Ничего лишнего»",
    "logo": "img/logos/akbars.png",
    "tone": {
      "bg": "#00834A",
      "ink": "#FFFFFF"
    },
    "headline": "Простая карта на каждый день",
    "note": "без лишних опций",
    "specs": [
      [
        "Для чего",
        "покупки, переводы"
      ],
      [
        "Заявка",
        "онлайн"
      ]
    ],
    "url": "https://trk.ppdu.ru/click?uid=371013&oid=1513&erid=2SDnjdG7KhL",
    "advertiser": "ПАО «АК БАРС» БАНК, ИНН 1653001805"
  },
  {
    "cat": "debit",
    "partner": "Фора-Банк",
    "tag": "дебетовая карта",
    "title": "«Всё включено»",
    "logo": "img/logos/forabank.svg",
    "tone": {
      "bg": "#C8102E",
      "ink": "#FFFFFF"
    },
    "headline": "Кешбэк за покупки",
    "note": "условия — на сайте Фора-Банка",
    "specs": [
      [
        "Кешбэк",
        "за покупки"
      ],
      [
        "Заявка",
        "онлайн"
      ]
    ],
    "url": "https://trk.ppdu.ru/click?uid=371013&oid=1182&erid=2SDnjeLQiFt",
    "advertiser": "АКБ «ФОРА-БАНК» (АО), ИНН 7704113772"
  },
  {
    "cat": "debit",
    "partner": "УБРиР",
    "tag": "дебетовая карта",
    "title": "«Моя жизнь»",
    "logo": "img/logos/ubrir.png",
    "tone": {
      "bg": "#A8004E",
      "ink": "#FFFFFF"
    },
    "headline": "Карта на каждый день",
    "note": "для покупок и переводов",
    "specs": [
      [
        "Для чего",
        "покупки, переводы"
      ],
      [
        "Заявка",
        "онлайн"
      ]
    ],
    "url": "https://u-cpa.ru/offer/rs/1867bp9622pll/24fa4yrmk2mdi/?partner=259694&erid=2SDnjd7A3GN&platform_id=75",
    "advertiser": "ПАО КБ «УБРиР», ИНН 6608008004"
  },
  {
    "cat": "debit",
    "partner": "Фора-Банк",
    "tag": "дебетовая карта «Мир»",
    "title": "«Всё включено» «Мир»",
    "logo": "img/logos/forabank.svg",
    "tone": {
      "bg": "#C8102E",
      "ink": "#FFFFFF"
    },
    "headline": "Повышенный кешбэк",
    "note": "карта «Мир», условия — на сайте банка",
    "specs": [
      [
        "Система",
        "«Мир»"
      ],
      [
        "Кешбэк",
        "повышенный"
      ]
    ],
    "url": "https://u-cpa.ru/offer/rs/2zoh0gz4h9ujm/3ro9e7if6dkmy/?partner=259694&erid=Kra23zsWn&platform_id=75",
    "advertiser": "АКБ «ФОРА-БАНК» (АО), ИНН 7704113772"
  },
  {
    "cat": "credit",
    "partner": "Альфа-Банк",
    "tag": "кредитная карта",
    "title": "Кредитная карта",
    "logo": "img/logos/alfabank.png",
    "tone": {
      "bg": "#D9261C",
      "ink": "#FFFFFF"
    },
    "headline": "Льготный период на покупки",
    "note": "срок и условия — на сайте банка",
    "specs": [
      [
        "Заявка",
        "онлайн"
      ],
      [
        "Лимит и ПСК",
        "после заявки"
      ]
    ],
    "url": "https://t.fincpanetwork.ru/click/90845/339?erid=2W5zFJjJPEG",
    "advertiser": "АО «АЛЬФА-БАНК», ИНН 7728168971"
  },
  {
    "cat": "credit",
    "partner": "Уралсиб",
    "tag": "кредитная карта",
    "title": "Кредитная карта",
    "logo": "img/logos/uralsib.png",
    "tone": {
      "bg": "#5B2C83",
      "ink": "#FFFFFF"
    },
    "headline": "Льготный период на покупки",
    "note": "срок и условия — на сайте банка",
    "specs": [
      [
        "Заявка",
        "онлайн"
      ],
      [
        "Лимит и ПСК",
        "после заявки"
      ]
    ],
    "url": "https://t.fincpanetwork.ru/click/90845/407?erid=2W5zFH4Ww45",
    "advertiser": "ПАО «БАНК УРАЛСИБ», ИНН 0274062111"
  },
  {
    "cat": "credit",
    "partner": "ВТБ",
    "tag": "кредитная карта",
    "title": "Кредитная карта",
    "logo": "img/logos/vtb.png",
    "tone": {
      "bg": "#0A2896",
      "ink": "#FFFFFF"
    },
    "headline": "Льготный период на покупки",
    "note": "срок и условия — на сайте ВТБ",
    "specs": [
      [
        "Заявка",
        "онлайн"
      ],
      [
        "Лимит и ПСК",
        "после заявки"
      ]
    ],
    "url": "https://u-cpa.ru/offer/rs/2y3t5vlo0y7ze/3n91cojklf9oe/?partner=259694&erid=2SDnjeyZW6n&platform_id=75",
    "advertiser": "Банк ВТБ (ПАО), ИНН 7702070139"
  },
  {
    "cat": "credit",
    "partner": "Банк Зенит",
    "tag": "кредитная карта",
    "title": "Карта с кешбэком",
    "logo": "img/logos/zenit.png",
    "tone": {
      "bg": "#008C95",
      "ink": "#FFFFFF"
    },
    "headline": "Кешбэк за покупки",
    "note": "и льготный период — условия на сайте банка",
    "specs": [
      [
        "Заявка",
        "онлайн"
      ],
      [
        "Лимит и ПСК",
        "после заявки"
      ]
    ],
    "url": "https://trk.ppdu.ru/click?uid=371013&oid=1468&erid=2SDnjdGKRVJ",
    "advertiser": "ПАО Банк ЗЕНИТ, ИНН 7729405872"
  },
  {
    "cat": "credit",
    "partner": "Кредит Европа Банк",
    "tag": "кредитная карта",
    "title": "Кредитная карта",
    "logo": "img/logos/crediteurope.svg",
    "tone": {
      "bg": "#D7001B",
      "ink": "#FFFFFF"
    },
    "headline": "Льготный период на покупки",
    "note": "срок и условия — на сайте банка",
    "specs": [
      [
        "Заявка",
        "онлайн"
      ],
      [
        "Лимит и ПСК",
        "после заявки"
      ]
    ],
    "url": "https://trk.ppdu.ru/click?uid=371013&oid=1489&erid=2SDnjdLFXE2",
    "advertiser": "АО «Кредит Европа Банк (Россия)», ИНН 7705148464"
  },
  {
    "cat": "credit",
    "partner": "ОТП Банк",
    "tag": "кредитная карта",
    "title": "Кредитная карта",
    "logo": "img/logos/otp.png",
    "tone": {
      "bg": "#52AE30",
      "ink": "#14171A"
    },
    "headline": "Длинный льготный период",
    "note": "срок и условия — на сайте ОТП Банка",
    "specs": [
      [
        "Заявка",
        "онлайн"
      ],
      [
        "Лимит и ПСК",
        "после заявки"
      ]
    ],
    "url": "https://u-cpa.ru/offer/rs/3jrnst4ktohhh/3m2p2ipmrnr90/?partner=259694&erid=2SDnjdhSY8r&platform_id=75",
    "advertiser": "АО «ОТП Банк», ИНН 7708001614"
  },
  {
    "cat": "credit",
    "partner": "Ак Барс Банк",
    "tag": "кредитная карта",
    "title": "Кредитная карта",
    "logo": "img/logos/akbars.png",
    "tone": {
      "bg": "#00834A",
      "ink": "#FFFFFF"
    },
    "headline": "Длинный льготный период",
    "note": "срок и условия — на сайте банка",
    "specs": [
      [
        "Заявка",
        "онлайн"
      ],
      [
        "Лимит и ПСК",
        "после заявки"
      ]
    ],
    "url": "https://u-cpa.ru/offer/rs/mqpabflrqpka/1rfxmujzivrhu/?partner=259694&erid=2SDnjdpVB4Z&platform_id=75",
    "advertiser": "ПАО «АК БАРС» БАНК, ИНН 1653001805"
  },
  {
    "cat": "mfo",
    "partner": "MoneyMan",
    "tag": "заём онлайн",
    "title": "MoneyMan",
    "logo": "img/logos/moneyman.png",
    "tone": {
      "bg": "#6CC04A",
      "ink": "#0B0C0F"
    },
    "headline": "Заём онлайн на карту",
    "note": "решение после заявки",
    "specs": [
      [
        "Заявка",
        "онлайн"
      ],
      [
        "Деньги",
        "на карту"
      ]
    ],
    "url": "https://u-cpa.ru/offer/rs/2f7m19w2gnnli/11mb8h60kmi7v/?partner=259694&erid=2SDnjdpnedr&platform_id=75",
    "advertiser": "ООО МФК «Мани Мен», ИНН 7704784072"
  },
  {
    "cat": "mfo",
    "partner": "А Деньги",
    "tag": "заём онлайн",
    "title": "А Деньги",
    "logo": "img/logos/adengi.png",
    "tone": {
      "bg": "#D42B1E",
      "ink": "#FFFFFF"
    },
    "headline": "Заём онлайн на карту",
    "note": "решение после заявки",
    "specs": [
      [
        "Заявка",
        "онлайн"
      ],
      [
        "Деньги",
        "на карту"
      ]
    ],
    "url": "https://t.fincpanetwork.ru/click/90845/91?erid=2W5zFHUbgxG",
    "advertiser": "ООО МКК «А ДЕНЬГИ», ИНН 7708400979"
  },
  {
    "cat": "mfo",
    "partner": "Max.Credit",
    "tag": "заём онлайн",
    "title": "Max.Credit",
    "logo": "img/logos/maxcredit.png",
    "tone": {
      "bg": "#1F3C88",
      "ink": "#FFFFFF"
    },
    "headline": "Заём онлайн на карту",
    "note": "решение после заявки",
    "specs": [
      [
        "Заявка",
        "онлайн"
      ],
      [
        "Деньги",
        "на карту"
      ]
    ],
    "url": "https://u-cpa.ru/offer/rs/21yd3v7kmakrn/3djmgjlb309em/?partner=259694&erid=2SDnje5MAdY&platform_id=75",
    "advertiser": "ООО МКК «М-Деньги», ИНН 9703151232"
  },
  {
    "cat": "mfo",
    "partner": "Умные Наличные",
    "tag": "заём онлайн",
    "title": "Умные Наличные",
    "logo": "img/logos/umnye-nalichnye.png",
    "tone": {
      "bg": "#1F6F45",
      "ink": "#FFFFFF"
    },
    "headline": "Заём онлайн на карту",
    "note": "решение после заявки",
    "specs": [
      [
        "Заявка",
        "онлайн"
      ],
      [
        "Деньги",
        "на карту"
      ]
    ],
    "url": "https://u-cpa.ru/offer/rs/cw7ayux4qnjd/58scaykftfru/?partner=259694&erid=2SDnjePNNUs&platform_id=75",
    "advertiser": "ООО МКК «ПЭЙ ЛИНК», ИНН 7840120948"
  },
  {
    "cat": "mfo",
    "partner": "Свои Люди",
    "tag": "заём онлайн",
    "title": "Свои Люди",
    "logo": "img/logos/svoiludi.png",
    "tone": {
      "bg": "#F07C00",
      "ink": "#0B0B0C"
    },
    "headline": "Заём онлайн на карту",
    "note": "решение после заявки",
    "specs": [
      [
        "Заявка",
        "онлайн"
      ],
      [
        "Деньги",
        "на карту"
      ]
    ],
    "url": "https://trk.ppdu.ru/click?uid=371013&oid=2845&erid=2SDnjde2yPz",
    "advertiser": "ООО МКК «Свои Деньги», ИНН 9715488417"
  },
  {
    "cat": "mfo",
    "partner": "PLATIZA",
    "tag": "заём онлайн",
    "title": "PLATIZA",
    "logo": "img/logos/platiza.png",
    "tone": {
      "bg": "#3CA54B",
      "ink": "#0B0B0C"
    },
    "headline": "Заём онлайн на карту",
    "note": "решение после заявки",
    "specs": [
      [
        "Заявка",
        "онлайн"
      ],
      [
        "Деньги",
        "на карту"
      ]
    ],
    "url": "https://u-cpa.ru/offer/rs/393eei9i10zbi/31tn3t15ssz4r/?partner=259694&erid=2SDnje8UqRM&platform_id=75",
    "advertiser": "ООО МКК «МАНИ МЕН», ИНН 7705974076"
  },
  {
    "cat": "mfo",
    "partner": "Деньги Сразу",
    "tag": "заём онлайн",
    "title": "Деньги Сразу",
    "logo": "img/logos/dengisrazu.png",
    "tone": {
      "bg": "#E30613",
      "ink": "#FFFFFF"
    },
    "headline": "Заём онлайн на карту",
    "note": "решение после заявки",
    "specs": [
      [
        "Заявка",
        "онлайн"
      ],
      [
        "Деньги",
        "на карту"
      ]
    ],
    "url": "https://t.fincpanetwork.ru/click/90845/11?erid=2W5zFJg738c",
    "advertiser": "ООО «МКК НФ», ИНН 6162073437"
  },
  {
    "cat": "mfo",
    "partner": "Деньги на дом",
    "tag": "заём онлайн",
    "title": "Деньги на дом",
    "logo": "img/logos/denginadom.png",
    "tone": {
      "bg": "#FFC20E",
      "ink": "#0B0B0C"
    },
    "headline": "Заём онлайн на карту",
    "note": "решение после заявки",
    "specs": [
      [
        "Заявка",
        "онлайн"
      ],
      [
        "Деньги",
        "на карту"
      ]
    ],
    "url": "https://u-cpa.ru/offer/rs/2ainv19neaafo/b3bhb8kl1ocw/?partner=259694&erid=2SDnjdr8aMy&platform_id=75",
    "advertiser": "ООО МКК «СМСФИНАНС», ИНН 7724351447"
  },
  {
    "cat": "mfo",
    "partner": "Рокетмэн",
    "tag": "заём онлайн",
    "title": "Рокетмэн",
    "logo": "img/logos/rocketman.png",
    "tone": {
      "bg": "#12294D",
      "ink": "#FFFFFF"
    },
    "headline": "Заём онлайн на карту",
    "note": "решение после заявки",
    "specs": [
      [
        "Заявка",
        "онлайн"
      ],
      [
        "Деньги",
        "на карту"
      ]
    ],
    "url": "https://u-cpa.ru/offer/rs/180yhipldw724/2xsueyvpacmx4/?partner=259694&erid=2SDnjcw5tEG&platform_id=75",
    "advertiser": "ООО МКК «РОКЕТЛАЙН», ИНН 7716256567"
  },
  {
    "cat": "mfo",
    "partner": "Быстроденьги",
    "tag": "заём онлайн",
    "title": "Быстроденьги",
    "logo": "img/logos/bistrodengi.png",
    "tone": {
      "bg": "#F58220",
      "ink": "#14171A"
    },
    "headline": "Заём онлайн на карту",
    "note": "решение после заявки",
    "specs": [
      [
        "Заявка",
        "онлайн"
      ],
      [
        "Деньги",
        "на карту"
      ]
    ],
    "url": "https://u-cpa.ru/offer/rs/2b3lkyean1iop/3ojk5jvvzs96o/?partner=259694&erid=2SDnjefoJTK&platform_id=75",
    "advertiser": "МФК Быстроденьги (ООО), ИНН 7325081622"
  },
  {
    "cat": "mfo",
    "partner": "Срочно Деньги",
    "tag": "заём онлайн",
    "title": "Срочно Деньги",
    "logo": "img/logos/srochnodengi.png",
    "tone": {
      "bg": "#B8C600",
      "ink": "#0B0B0C"
    },
    "headline": "Заём онлайн на карту",
    "note": "решение после заявки",
    "specs": [
      [
        "Заявка",
        "онлайн"
      ],
      [
        "Деньги",
        "на карту"
      ]
    ],
    "url": "https://u-cpa.ru/offer/rs/3hqq25p83wdfr/bv78c91hwwto/?partner=259694&erid=Kra23XyPc&platform_id=75",
    "advertiser": "ООО МКК «Срочноденьги», ИНН 5260271530"
  },
  {
    "cat": "mfo",
    "partner": "Zaymigo",
    "tag": "заём онлайн",
    "title": "Zaymigo",
    "logo": "img/logos/zaymigo.png",
    "tone": {
      "bg": "#2E8B57",
      "ink": "#FFFFFF"
    },
    "headline": "Заём онлайн на карту",
    "note": "решение после заявки",
    "specs": [
      [
        "Заявка",
        "онлайн"
      ],
      [
        "Деньги",
        "на карту"
      ]
    ],
    "url": "https://t.fincpanetwork.ru/click/90845/30?erid=LjN8KF8rF",
    "advertiser": "ООО «Займиго МКК», ИНН 5260355389"
  },
  {
    "cat": "mfo",
    "partner": "Турбозайм",
    "tag": "заём онлайн",
    "title": "Турбозайм",
    "logo": "img/logos/turbozaim.svg",
    "tone": {
      "bg": "#E4002B",
      "ink": "#FFFFFF"
    },
    "headline": "Заём онлайн на карту",
    "note": "решение после заявки",
    "specs": [
      [
        "Заявка",
        "онлайн"
      ],
      [
        "Деньги",
        "на карту"
      ]
    ],
    "url": "https://u-cpa.ru/offer/rs/3id6cucfpph05/sexwzl0brtic/?partner=259694&erid=2SDnjdBm4Gu&platform_id=75",
    "advertiser": "ООО МКК Турбозайм, ИНН 7702820127"
  },
  {
    "cat": "mfo",
    "partner": "OneClickMoney",
    "tag": "заём онлайн",
    "title": "OneClickMoney",
    "logo": "img/logos/oneclickmoney.png",
    "tone": {
      "bg": "#FFC400",
      "ink": "#0B0B0C"
    },
    "headline": "Заём онлайн на карту",
    "note": "решение после заявки",
    "specs": [
      [
        "Заявка",
        "онлайн"
      ],
      [
        "Деньги",
        "на карту"
      ]
    ],
    "url": "https://u-cpa.ru/offer/rs/1s32qx70fnjqj/334xx058dtmoq/?partner=259694&erid=2SDnjcEyqXJ&platform_id=75",
    "advertiser": "АО «МКК УФ», ИНН 6162089317"
  },
  {
    "cat": "mfo",
    "partner": "Центрофинанс",
    "tag": "заём онлайн",
    "title": "Центрофинанс",
    "logo": "img/logos/centrofinans.png",
    "tone": {
      "bg": "#F04E23",
      "ink": "#0B0B0C"
    },
    "headline": "Заём онлайн на карту",
    "note": "решение после заявки",
    "specs": [
      [
        "Заявка",
        "онлайн"
      ],
      [
        "Деньги",
        "на карту"
      ]
    ],
    "url": "https://t.fincpanetwork.ru/click/90845/188?erid=2W5zFJBxEwS",
    "advertiser": "ООО МКК «ЦФГ», ИНН 2902076410"
  },
  {
    "cat": "other",
    "partner": "Яндекс Банк",
    "tag": "вклад",
    "title": "Вклады",
    "logo": "img/logos/yandex.png",
    "tone": {
      "bg": "#21201F",
      "ink": "#FFFFFF"
    },
    "headline": "Вклад в Яндекс Банке",
    "note": "открывается онлайн, в приложении",
    "specs": [
      [
        "Продукт",
        "вклад"
      ],
      [
        "Открытие",
        "онлайн"
      ]
    ],
    "url": "https://u-cpa.ru/offer/rs/2oy6ml10lrm5f/25n33j5js0bz0/?partner=259694&erid=2SDnjcYaJpA&platform_id=75",
    "advertiser": "АО «Яндекс Банк», ИНН 7750004168"
  },
  {
    "cat": "other",
    "partner": "Т-Мобайл",
    "tag": "мобильная связь",
    "title": "SIM-карта Т-Мобайл",
    "logo": "img/logos/tbank.png",
    "tone": {
      "bg": "#FFDD2D",
      "ink": "#141414"
    },
    "headline": "Мобильная связь от Т-Банка",
    "note": "SIM-карта от Т-Банка, заявка онлайн",
    "specs": [
      [
        "Продукт",
        "SIM-карта"
      ],
      [
        "Заявка",
        "онлайн"
      ]
    ],
    "url": "https://trk.ppdu.ru/click?uid=371013&oid=2395&erid=2SDnjeLJTiX",
    "advertiser": "ООО «Т-Моб», ИНН 7743200179"
  },
  {
    "cat": "other",
    "partner": "Яндекс Еда и Лавка",
    "tag": "работа",
    "title": "Курьер в Яндекс Еда / Лавка",
    "logo": "img/logos/yandexeda.png",
    "tone": {
      "bg": "#FFCC00",
      "ink": "#141414"
    },
    "headline": "Подработка курьером",
    "note": "пешком, на велосипеде или на авто",
    "specs": [
      [
        "Работа",
        "курьером"
      ],
      [
        "Заявка",
        "онлайн"
      ]
    ],
    "url": "https://trk.ppdu.ru/click?uid=371013&oid=2304&erid=CQH36pWzJqVGXC5oLP8WVVNCNqJmbhiUPijGiu4zpwPd7G",
    "advertiser": "Партнёр сервисов Яндекс Еда и Яндекс Лавка"
  }
];
