/* ═══════════════════════════════════════════════════════════════════════
   ВИТРИНА «ФИНЛАЙТ» — тексты из панели, табы с предложениями, плитки
   банков и МФО, колонки «Продукты и услуги» в подвале, веер карт.

   Каталог объявлен глобальными const в data.js (или data.php на хостинге
   с PHP). На адресе index.html?draft=1 вместо боевого файла подставляется
   черновик из панели управления.

   Адреса: #debit / #credit / #mfo / #other — открыть раздел (таб);
   #o12 — открыть раздел карточки и перейти к ней. Ссылки меню, подбора,
   плиток банков и подвала работают через одну функцию route().
   ═══════════════════════════════════════════════════════════════════════ */
(function () {
  'use strict';

  var site   = typeof SITE       !== 'undefined' ? SITE       : {};
  var cats   = typeof CATEGORIES !== 'undefined' ? CATEGORIES : [];
  var offers = typeof OFFERS     !== 'undefined' ? OFFERS     : [];

  if (/[?&]draft/.test(location.search)) {
    try {
      var draftFile = localStorage.getItem('finlight_admin_draft:file');
      if (draftFile) {
        var d = new Function(draftFile + '\n;return { SITE: SITE, CATEGORIES: CATEGORIES, OFFERS: OFFERS };')();
        site = d.SITE || site; cats = d.CATEGORIES || cats; offers = d.OFFERS || offers;
      }
    } catch (e) { /* битый черновик — показываем боевой каталог */ }
  }

  /* ── мелкие помощники ─────────────────────────────────────────────── */

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }
  function $all(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function initials(name) {
    return String(name || '?').trim().split(/[\s,.-]+/).filter(Boolean).slice(0, 2)
      .map(function (w) { return w.charAt(0); }).join('').toUpperCase();
  }
  function plural(n, one, few, many) {
    var m10 = n % 10, m100 = n % 100;
    if (m10 === 1 && m100 !== 11) return one;
    if (m10 >= 2 && m10 <= 4 && (m100 < 10 || m100 >= 20)) return few;
    return many;
  }
  function offersWord(n) { return plural(n, 'предложение', 'предложения', 'предложений'); }

  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Ссылка считается настоящей, только если это http(s) с доменом через точку. */
  function okLink(u) { return /^https?:\/\/[^\/\s?#]+\.[^\/\s?#]{2,}/i.test(String(u || '').trim()); }

  /* Маркировка: erid печатаем, только если он похож на номер. Заглушки
     вида erid=* или пустые хвосты пропускаем — выдумывать нельзя. */
  function eridOf(u) {
    var m = String(u || '').match(/[?&]erid=([A-Za-z0-9_-]{6,})/);
    return m ? m[1] : '';
  }

  /* Цвет «пластика» приходит из панели. Пара «фон — подпись» остаётся как
     есть, если читается (4.5:1); иначе подпись белая, а фон затемняется. */
  function lum(hex) {
    var h = String(hex || '').replace('#', '');
    if (h.length === 3) h = h.replace(/./g, '$&$&');
    if (!/^[0-9a-f]{6}$/i.test(h)) return null;
    return [0, 2, 4].map(function (i) {
      var c = parseInt(h.substr(i, 2), 16) / 255;
      return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
    }).reduce(function (s, c, i) { return s + c * [0.2126, 0.7152, 0.0722][i]; }, 0);
  }
  function contrast(a, b) {
    var la = lum(a), lb = lum(b);
    if (la == null || lb == null) return 0;
    return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05);
  }
  function safeTone(bg) {
    var h = String(bg || '').replace('#', '');
    if (h.length === 3) h = h.replace(/./g, '$&$&');
    if (lum(h) == null) return '#26354B';
    var rgb = [0, 2, 4].map(function (i) { return parseInt(h.substr(i, 2), 16); });
    for (var k = 0; k < 24; k++) {
      var hex = '#' + rgb.map(function (c) { return ('0' + Math.round(c).toString(16)).slice(-2); }).join('');
      if (contrast(hex, '#FFFFFF') >= 4.5) return hex;
      rgb = rgb.map(function (c) { return c * 0.88; });
    }
    return '#26354B';
  }
  function paint(tone) {
    if (tone && contrast(tone.bg, tone.ink) >= 4.5) return { bg: tone.bg, ink: tone.ink };
    return { bg: safeTone(tone && tone.bg), ink: '#FFFFFF' };
  }

  /* ── данные ───────────────────────────────────────────────────────── */

  var live = offers.map(function (o, i) {
    return {
      i: i,
      hidden: !!o.hidden,
      cat: o.cat,
      partner: String(o.partner || '').trim(),
      tag: String(o.tag || '').trim(),
      title: String(o.title || '').trim(),
      headline: String(o.headline || '').trim(),
      note: String(o.note || '').trim(),
      specs: (o.specs || []).filter(function (p) { return p && (p[0] || p[1]); }).slice(0, 3),
      url: okLink(o.url) ? String(o.url).trim() : '',
      advertiser: String(o.advertiser || '').trim(),
      logo: String(o.logo || '').trim(),
      paint: paint(o.tone)
    };
  }).filter(function (o) { return !o.hidden; });

  var byCat = {};
  live.forEach(function (o) { (byCat[o.cat] = byCat[o.cat] || []).push(o); });
  /* Пустой раздел не показываем вовсе: таб без карточек — тупик. */
  var shownCats = cats.filter(function (c) { return (byCat[c.id] || []).length; });
  var catById = {};
  shownCats.forEach(function (c) { catById[c.id] = c; });
  var shown = live.filter(function (o) { return catById[o.cat]; });
  var total = shown.length;

  /* Компании: по одной плитке на название из поля «Банк / МФО». */
  var firms = [], firmByKey = {};
  shown.forEach(function (o) {
    var k = o.partner.toLowerCase();
    if (!k) return;
    if (!firmByKey[k]) { firmByKey[k] = { name: o.partner, first: o, n: 0, cats: {} }; firms.push(firmByKey[k]); }
    firmByKey[k].n++;
    firmByKey[k].cats[o.cat] = 1;
  });

  /* ── тексты сайта из панели ───────────────────────────────────────── */

  var brand = String(site.brand || '').trim();
  if (brand) {
    $all('[data-brand]').forEach(function (n) { n.textContent = brand; });
    $all('a.brand').forEach(function (a) { a.setAttribute('aria-label', brand + ' — на главную'); });
    var dash = document.title.indexOf(' — ');
    document.title = brand + (dash > -1 ? document.title.slice(dash) : '');
  }
  var summary = document.querySelector('[data-summary]');
  if (summary && total) {
    /* Точное число, без «40+»: округление вверх было бы неправдой. */
    summary.textContent = total + ' ' + offersWord(total) + ' от банков и МФО';
  }
  var leadEl = document.querySelector('[data-lead]');
  if (leadEl && site.lead) leadEl.textContent = site.lead;
  $all('[data-updated]').forEach(function (n) { if (site.updated) n.textContent = site.updated; });

  /* ── контакты владельца (поля панели). Неверный ник, номер или адрес
     пропускаем, а не рисуем битую ссылку. ─────────────────────────────── */

  var nick = String(site.telegram || '').trim().replace(/^https?:\/\/t\.me\//i, '').replace(/^@/, '');
  var vk = String(site.vk || '').trim().replace(/^https?:\/\//i, '').replace(/^(m\.)?vk\.(com|ru|me)\//i, '').replace(/^@/, '').replace(/\/$/, '');
  var wa = String(site.whatsapp || '').replace(/\D/g, '').replace(/^8(\d{10})$/, '7$1');
  var mail = String(site.email || '').trim();
  var chats = [];
  if (/^[A-Za-z0-9_]{4,32}$/.test(nick)) chats.push({ href: 'https://t.me/' + nick, name: 'Telegram', shown: '@' + nick });
  if (/^[A-Za-z0-9_.]{2,32}$/.test(vk)) chats.push({ href: 'https://vk.com/' + vk, name: 'ВКонтакте', shown: 'vk.com/' + vk });
  if (/^\d{10,15}$/.test(wa)) chats.push({ href: 'https://wa.me/' + wa, name: 'WhatsApp', shown: '+' + wa });
  var mailOk = /^[^\s@<>"']+@[^\s@<>"']+\.[^\s@<>"']+$/.test(mail);
  var IN = { 'Telegram': 'в Telegram', 'ВКонтакте': 'во ВКонтакте', 'WhatsApp': 'в WhatsApp' };
  var admin = chats[0] ? { href: chats[0].href, tab: true,
      tail: ', через администратора ' + IN[chats[0].name] + ' (откроется в новой вкладке)',
      note: 'Для оформления обратитесь к администратору ' + IN[chats[0].name] + '.' }
    : mailOk ? { href: 'mailto:' + mail, tab: false,
      tail: ', написать администратору на почту (откроется почтовая программа)',
      note: 'Для оформления напишите администратору на почту.' } : null;

  var ownerBox = document.getElementById('owner');
  if (ownerBox) {
    var who = String(site.owner || '').trim();
    var contacts = chats.map(function (c) { return '<li><a href="' + esc(c.href) + '">' + c.name + ': ' + esc(c.shown) + '</a></li>'; });
    if (mailOk) contacts.push('<li><a href="mailto:' + esc(mail) + '">Почта: ' + esc(mail) + '</a></li>');
    ownerBox.innerHTML = (who ? '<p>Владелец сайта — ' + esc(who) + '</p>' : '') +
      (contacts.length ? '<ul class="foot__contacts" role="list">' + contacts.join('') + '</ul>' : '');
    ownerBox.hidden = !who && !contacts.length;
  }

  /* ── меню и подбор: пункты из тех же разделов, что и табы ─────────── */

  var navList = document.getElementById('nav-list');
  if (navList && shownCats.length) {
    var anchor = navList.querySelector('[data-nav-static]');
    $all('[data-nav-cat]', navList).forEach(function (li) { li.remove(); });
    shownCats.forEach(function (c) {
      var li = document.createElement('li');
      li.setAttribute('data-nav-cat', '');
      li.innerHTML = '<a href="#' + esc(c.id) + '">' + esc(c.label) + '</a>';
      navList.insertBefore(li, anchor);
    });
  }

  var need = document.getElementById('need');
  if (need && shownCats.length) {
    var known = { debit: 'Дебетовая карта', credit: 'Кредитная карта', mfo: 'Заём в МФО', other: 'Вклад, SIM-карта или подработка' };
    need.innerHTML = shownCats.map(function (c) {
      return '<option value="' + esc(c.id) + '">' + esc(known[c.id] || c.label) + '</option>';
    }).join('');
  }

  /* ── «пластик» ─────────────────────────────────────────────────────── */

  /* Логотип или плашка с инициалами в цвете бренда. Название компании всегда
     есть рядом текстом, поэтому картинка декоративная: alt="". */
  function logoHTML(o, size, cls) {
    cls = cls || 'pl__logo';
    return o.logo
      ? '<span class="' + cls + '"><img src="' + esc(o.logo) + '" alt="" width="' + size + '" height="' + size + '" decoding="async"></span>'
      : '<span class="' + cls + ' logo--text" style="--tone:' + esc(o.paint.bg) + ';--tone-ink:' + esc(o.paint.ink) + '">' + esc(initials(o.partner)) + '</span>';
  }

  /* Глянец пластика: градиент, блик и тень считаются здесь, а не в CSS, чтобы
     подпись на карте не теряла контраст (4.5:1 в любой точке рубашки):
     светлая подпись — рубашка только темнеет, блик не ярче допустимого;
     тёмная подпись — рубашка светлеет, темнеет только до допустимого. */
  function hex2rgb(h) { h = String(h).replace('#', ''); if (h.length === 3) h = h.replace(/./g, '$&$&'); return [0, 2, 4].map(function (i) { return parseInt(h.substr(i, 2), 16); }); }
  function rgb2hex(c) { return '#' + c.map(function (v) { return ('0' + Math.round(Math.max(0, Math.min(255, v))).toString(16)).slice(-2); }).join(''); }
  function mixHex(a, b, t) { var x = hex2rgb(a), y = hex2rgb(b); return rgb2hex(x.map(function (v, i) { return v + (y[i] - v) * t; })); }
  /* наибольшая доля цвета `to`, при которой подпись ink ещё читается на from */
  function budget(from, to, ink, max) {
    var lo = 0, hi = max;
    if (contrast(mixHex(from, to, max), ink) >= 4.5) return max;
    for (var k = 0; k < 14; k++) { var m = (lo + hi) / 2; if (contrast(mixHex(from, to, m), ink) >= 4.5) lo = m; else hi = m; }
    return lo;
  }
  /* фирменная рубашка Ozon — сине-фиолетово-малиновая, все точки ≥ 5.8:1 с белым */
  var OZON = ['#1F4FE6', '#5A2FE0', '#B0168F'];
  function gloss(o) {
    var p = o.paint, ink = p.ink, light = lum(ink) > 0.5, base = p.bg;
    var dark = lum(base) !== null && lum(base) < 0.03;
    var ozon = light && o.partner.toLowerCase() === 'ozon банк';
    if (light && !dark) for (var k = 0; k < 10 && contrast(base, ink) < 6; k++) base = mixHex(base, '#000000', 0.06);
    var g = { cls: dark ? 'is-dark' : ozon ? 'is-ozon' : '', base: base };
    if (light) {
      g.hi = base; g.lo = mixHex(base, '#000000', 0.34);
      g.sheen = budget(dark ? '#3D3D41' : ozon ? OZON[0] : base, '#FFFFFF', ink, 0.34);
    } else {
      g.hi = mixHex(base, '#FFFFFF', 0.3); g.lo = mixHex(base, '#000000', budget(base, '#000000', ink, 0.28));
      g.sheen = 0.34;
    }
    return g;
  }
  function skinOf(o) { return gloss(o).cls.replace('is-', ''); }
  function skinStyle(o) {
    var g = gloss(o);
    return '--tone:' + g.base + ';--tone-ink:' + esc(o.paint.ink) + ';--tone-hi:' + g.hi + ';--tone-lo:' + g.lo +
      ';--sheen:' + g.sheen.toFixed(3) + (g.cls === 'is-ozon' ? ';--skin:linear-gradient(135deg,' + OZON[0] + ' 0%,' + OZON[1] + ' 50%,' + OZON[2] + ' 100%)' : '');
  }

  /* Карты — с чипом и значком бесконтакта; займы и прочее — плоская плашка. */
  function plasticHTML(o, cls, size) {
    var card = o.cat === 'debit' || o.cat === 'credit';
    var skin = skinOf(o);
    return '<div class="pl ' + cls + (card ? '' : ' pl--flat') + (skin ? ' is-' + skin : '') + '" style="' + skinStyle(o) + '">' +
        '<span class="pl__top">' + logoHTML(o, size) + '<span class="pl__name">' + esc(o.partner) + '</span></span>' +
        (card
          ? '<span class="pl__chip"></span><svg class="pl__wave" focusable="false"><use href="#i-wave"/></svg>' +
            '<span class="pl__kind">' + (o.cat === 'credit' ? 'кредитная' : 'дебетовая') + '</span>'
          : '<span class="pl__kind">' + esc(o.tag) + '</span>') +
      '</div>';
  }

  /* Веер в первом экране: пять карт разных банков дугой, как карты в руке.
     Первая из списка — в центре и сверху, остальные по очереди слева и справа.
     У правых карт логотип справа: левую половину закрывает соседняя карта. */
  var fan = document.getElementById('fan');
  if (fan) {
    var prefer = ['т-банк', 'альфа-банк', 'ozon банк', 'отп банк', 'псб', 'втб', 'совкомбанк'];
    var cards = shown.filter(function (o) { return o.cat === 'debit' || o.cat === 'credit'; });
    var picked = [], seen = {};
    prefer.concat(cards.map(function (o) { return o.partner.toLowerCase(); })).forEach(function (k) {
      if (picked.length >= 5 || seen[k]) return;
      var hit = cards.filter(function (o) { return o.partner.toLowerCase() === k; })[0];
      if (hit) { seen[k] = 1; picked.push(hit); }
    });
    if (picked.length) {
      /* места: …, 3, 1, 0, 2, 4, … → смещение от центра */
      var slots = picked.map(function (o, n) { return { o: o, s: n === 0 ? 0 : (n % 2 ? -1 : 1) * Math.ceil(n / 2) }; });
      var nums = ['4417', '8804', '2096', '5531', '7350'];
      fan.innerHTML = '<div class="fan__deck">' + slots.map(function (x, n) {
        var o = x.o, skin = skinOf(o);
        var label = skin === 'dark' && /black/i.test(o.title) ? 'Black' : (o.cat === 'credit' ? 'Кредитная' : 'Дебетовая');
        return '<div class="fc' + (x.s > 0 ? ' fc--r' : '') + '" style="--s:' + x.s + ';--a:' + Math.abs(x.s) + ';--d:' + n + ';--z:' + (10 - Math.abs(x.s) * 3) + '">' +
            '<div class="fc__face' + (skin ? ' is-' + skin : '') + '" style="' + skinStyle(o) + '">' +
              '<span class="fc__top">' + logoHTML(o, 40, 'fc__logo') + '<span class="fc__name">' + esc(o.partner) + '</span>' +
                '<svg class="fc__wave" focusable="false"><use href="#i-wave"/></svg></span>' +
              '<span class="fc__chip"></span>' +
              '<span class="fc__num">•••• ' + nums[n % nums.length] + '</span>' +
              '<span class="fc__bottom"><span class="fc__kind">' + label + '</span><span class="fc__mir">МИР</span></span>' +
            '</div>' +
          '</div>';
      }).join('') + '</div>';
      /* Разлёт из стопки в веер — CSS-анимация «из» стопки: без движения
         (prefers-reduced-motion) карты сразу стоят веером. */
    } else {
      fan.hidden = true;
    }
  }

  /* ── карточка предложения ─────────────────────────────────────────── */

  function offerHTML(o, cat) {
    var cta = cat.cta || 'Оформить';
    var warn = String(cat.warning || '').trim();
    var id = 'o' + o.i;
    var title = o.title || o.partner;
    var hasBank = title.toLowerCase().indexOf(o.partner.toLowerCase()) !== -1;
    /* Тип продукта не повторяем, если он уже сказан в названии или выгоде. */
    var tagLow = o.tag.toLowerCase();
    var showTag = tagLow && (title + ' ' + o.headline).toLowerCase().indexOf(tagLow) === -1;

    var specs = o.specs.map(function (p) {
      return '<div><dt>' + esc(p[0]) + '</dt><dd>' + esc(p[1]) + '</dd></div>';
    }).join('');

    /* Без noreferrer: часть сетей считает переход по Referer. Видимая надпись
       стоит в начале имени дословно, хвост с названием — для списка ссылок. */
    var tail = title + (hasBank ? '' : ', ' + o.partner);
    var erid = eridOf(o.url);
    var act = o.url
      ? '<a class="btn offer__btn" href="' + esc(o.url) + '" target="_blank" rel="sponsored nofollow noopener" data-goal="' + esc(o.partner) + '"' +
            (warn ? ' aria-describedby="' + id + '-warn"' : '') + '>' +
            '<span>' + esc(cta) + '</span>' +
            '<span class="vh">: ' + esc(tail) + ' (откроется в новой вкладке)</span>' +
            '<svg class="ico" aria-hidden="true" focusable="false"><use href="#i-ext"/></svg>' +
          '</a>' +
          '<p class="offer__ad">Реклама. ' + esc(o.advertiser || o.partner) + (erid ? '. erid: ' + esc(erid) : '') + '</p>'
      : admin
      ? '<a class="btn offer__btn" href="' + esc(admin.href) + '"' + (admin.tab ? ' target="_blank" rel="noopener"' : '') +
            (warn ? ' aria-describedby="' + id + '-warn"' : '') + '>' +
            '<span>' + esc(cta) + '</span>' +
            '<span class="vh">: ' + esc(tail) + admin.tail + '</span>' +
            (admin.tab ? '<svg class="ico" aria-hidden="true" focusable="false"><use href="#i-ext"/></svg>' : '') +
          '</a>' +
          '<p class="offer__ad">' + admin.note + '</p>'
      : '<p class="offer__soon"><span class="offer__badge">Скоро</span> Ссылка на оформление появится позже.</p>';

    return '' +
      '<li class="grid__item"><article class="offer" id="' + id + '" data-cat="' + esc(o.cat) + '" aria-labelledby="' + id + '-name">' +
        '<div class="offer__head">' +
          logoHTML(o, 40, 'offer__logo') +
          '<h3 class="offer__name" id="' + id + '-name" tabindex="-1">' +
            '<span class="offer__title">' + esc(title) + '</span>' +
            (hasBank ? '' : ' <span class="offer__bank">' + esc(o.partner) + '</span>') +
          '</h3>' +
        '</div>' +
        (showTag ? '<p class="offer__tag">' + esc(o.tag) + '</p>' : '') +
        '<div class="offer__pl" aria-hidden="true">' + plasticHTML(o, 'pl--card', 30) + '</div>' +
        (o.headline ? '<p class="offer__headline">' + esc(o.headline) + '</p>' : '') +
        (o.note ? '<p class="offer__note">' + esc(o.note) + '</p>' : '') +
        (specs ? '<dl class="offer__specs">' + specs + '</dl>' : '') +
        '<div class="offer__act">' + act + '</div>' +
        (warn ? '<p class="offer__warn" id="' + id + '-warn">' + esc(warn) + '</p>' : '') +
      '</article></li>';
  }

  /* ── табы ─────────────────────────────────────────────────────────── */

  /* hidden="until-found": поиск по странице (Ctrl+F) находит карточку в
     скрытом табе, и браузер сам его открывает (событие beforematch).
     Где так не умеют — обычный hidden. */
  var untilFound = 'onbeforematch' in document.documentElement;
  function hidePanel(p, yes) {
    if (!yes) p.removeAttribute('hidden');
    else if (untilFound) p.setAttribute('hidden', 'until-found');
    else p.hidden = true;
  }

  var catalog = document.getElementById('catalog');
  var tabs = [], panels = {};
  if (catalog && shownCats.length) {
    catalog.innerHTML =
      '<div class="tabs" role="tablist" aria-labelledby="best-title">' + shownCats.map(function (c, n) {
        var k = byCat[c.id].length;
        return '<button class="tab" type="button" role="tab" id="tab-' + esc(c.id) + '" aria-controls="' + esc(c.id) + '"' +
          ' aria-selected="' + (n ? 'false' : 'true') + '" tabindex="' + (n ? '-1' : '0') + '">' +
          '<span class="tab__label">' + esc(c.label) + '</span> <span class="tab__n">' + k + '</span>' +
          '<span class="vh"> ' + offersWord(k) + '</span></button>';
      }).join('') + '</div>' +
      shownCats.map(function (c, n) {
        var list = byCat[c.id];
        return '<div class="panel" role="tabpanel" id="' + esc(c.id) + '" aria-labelledby="tab-' + esc(c.id) + '" tabindex="0"' + (n ? ' hidden' : '') + '>' +
            (c.lead ? '<p class="panel__lead">' + esc(c.lead) + '</p>' : '') +
            '<ul class="grid" role="list">' + list.map(function (o) { return offerHTML(o, c); }).join('') + '</ul>' +
          '</div>';
      }).join('');

    tabs = $all('[role="tab"]', catalog);
    $all('[role="tabpanel"]', catalog).forEach(function (p, n) {
      panels[p.id] = p;
      if (n) hidePanel(p, true);
      p.addEventListener('beforematch', function () { activate(p.id); });
      /* Панель выше экрана: при фокусе её начало (подпись раздела) не должно
         остаться под липкой шапкой. */
      p.addEventListener('focus', function () {
        var hdr = document.querySelector('.hdr');
        var hb = hdr && getComputedStyle(hdr).position === 'sticky' ? hdr.getBoundingClientRect().bottom : 0;
        if (p.getBoundingClientRect().top < hb) p.scrollIntoView({ block: 'start' });
      });
    });
  }

  function activate(id) {
    if (!panels[id]) return;
    tabs.forEach(function (t) {
      var on = t.getAttribute('aria-controls') === id;
      t.setAttribute('aria-selected', on ? 'true' : 'false');
      t.tabIndex = on ? 0 : -1;
    });
    Object.keys(panels).forEach(function (k) { hidePanel(panels[k], k !== id); });
    if (need && need.value !== id && $all('option', need).some(function (op) { return op.value === id; })) need.value = id;
  }

  tabs.forEach(function (t, n) {
    t.addEventListener('click', function () {
      var id = t.getAttribute('aria-controls');
      activate(id);
      history.replaceState(null, '', '#' + id);
    });
    t.addEventListener('keydown', function (e) {
      var to = null;
      if (e.key === 'ArrowRight') to = (n + 1) % tabs.length;
      else if (e.key === 'ArrowLeft') to = (n - 1 + tabs.length) % tabs.length;
      else if (e.key === 'Home') to = 0;
      else if (e.key === 'End') to = tabs.length - 1;
      if (to === null) return;
      e.preventDefault();
      tabs[to].focus();
      tabs[to].click();
    });
  });

  /* ── плитки компаний ──────────────────────────────────────────────── */

  var partnersBox = document.getElementById('partners');
  if (partnersBox && firms.length) {
    var groups = [
      { title: 'Банки', test: function (f) { return f.cats.debit || f.cats.credit || /банк/i.test(f.name); } },
      { title: 'Микрофинансовые организации', test: function (f) { return f.cats.mfo; } },
      { title: 'Связь и работа', test: function () { return true; } }
    ];
    var used = {};
    partnersBox.innerHTML = groups.map(function (g, gi) {
      var list = firms.filter(function (f) { if (used[f.name] || !g.test(f)) return false; used[f.name] = 1; return true; });
      if (!list.length) return '';
      return '<h3 class="partners__h">' + g.title + ' <span class="partners__n">' + list.length + '</span></h3>' +
        '<ul class="partners__grid" role="list">' + list.map(function (f) {
          return '<li><a class="firm" href="#o' + f.first.i + '">' +
              logoHTML(f.first, 40, 'firm__logo') +
              '<span class="firm__text"><span class="firm__name">' + esc(f.name) + '</span>' +
              '<span class="firm__n"><span class="vh">, </span>' + f.n + ' ' + offersWord(f.n) + '</span></span>' +
            '</a></li>';
        }).join('') + '</ul>';
    }).join('');
  }

  /* ── подвал: «Продукты и услуги» — все предложения по разделам ─────── */

  var prods = document.getElementById('prods');
  if (prods && shownCats.length) {
    prods.innerHTML = shownCats.map(function (c) {
      return '<div class="prods__col"><h3 class="prods__h"><a href="#' + esc(c.id) + '">' + esc(c.label) + '</a></h3>' +
        '<ul role="list">' + byCat[c.id].map(function (o) {
          var t = o.title || o.partner;
          var withBank = t.toLowerCase().indexOf(o.partner.toLowerCase()) === -1 ? ' — ' + o.partner : '';
          return '<li><a href="#o' + o.i + '">' + esc(t + withBank) + '</a></li>';
        }).join('') + '</ul></div>';
    }).join('');
  }

  /* ── переходы по адресам ──────────────────────────────────────────── */

  function idOf(hash) {
    try { return decodeURIComponent(String(hash || '').replace(/^#/, '')); } catch (e) { return ''; }
  }
  function ours(id) {
    if (panels[id]) return { cat: id, card: null };
    var card = /^o\d+$/.test(id) ? document.getElementById(id) : null;
    if (card && panels[card.getAttribute('data-cat')]) return { cat: card.getAttribute('data-cat'), card: card };
    return null;
  }
  function route(hash, focus) {
    var hit = ours(idOf(hash));
    if (!hit) return false;
    activate(hit.cat);
    var target = hit.card || document.getElementById('offers');
    target.scrollIntoView({ behavior: reduce || !focus ? 'auto' : 'smooth', block: 'start' });
    if (focus) {
      var f = hit.card ? hit.card.querySelector('.offer__name') : document.getElementById('tab-' + hit.cat);
      if (f) f.focus({ preventScroll: true });
    }
    return true;
  }

  document.addEventListener('click', function (e) {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    var a = e.target.closest && e.target.closest('a[href^="#"]');
    if (!a) return;
    var h = a.getAttribute('href');
    if (!ours(idOf(h))) return;
    e.preventDefault();
    if (location.hash !== h) history.pushState(null, '', h);
    closeMenu(false);
    route(h, true);
  });
  window.addEventListener('popstate', function () { route(location.hash, false); });
  window.addEventListener('hashchange', function () { route(location.hash, false); });

  var picker = document.getElementById('picker');
  if (picker && need) {
    picker.addEventListener('submit', function (e) {
      e.preventDefault();
      var h = '#' + need.value;
      if (location.hash !== h) history.pushState(null, '', h);
      route(h, true);
    });
  }

  /* Каталог нарисован позже, чем браузер попытался прыгнуть к якорю. */
  if (location.hash.length > 1) route(location.hash, false);

  /* ── мобильное меню: раскрывающийся список, не модальное окно ──────── */

  var burger = document.querySelector('.hdr__burger');
  var header = document.querySelector('.hdr');
  function closeMenu(back) {
    if (!burger || burger.getAttribute('aria-expanded') !== 'true') return;
    burger.setAttribute('aria-expanded', 'false');
    header.classList.remove('is-open');
    if (back) burger.focus();
  }
  if (burger && header) {
    burger.addEventListener('click', function () {
      var open = burger.getAttribute('aria-expanded') !== 'true';
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
      header.classList.toggle('is-open', open);
    });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeMenu(true); });
    document.addEventListener('click', function (e) { if (!header.contains(e.target)) closeMenu(false); });
  }

  /* Шапка получает тень, когда страница уехала из-под неё. */
  if (header) {
    var onScroll = function () { header.classList.toggle('is-stuck', window.scrollY > 8); };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }
})();
