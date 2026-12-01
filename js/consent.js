/* ═══════════════════════════════════════════════════════════════════════
   ПЛАШКА ПРО COOKIE И ЯНДЕКС МЕТРИКА — для index.html и privacy.html.

   Плашка (#cookie) в разметке стоит с hidden: без JS её нет, вернувшийся
   посетитель не видит мигания. Показываем, пока не нажали «Принять»
   (метка в localStorage). Пока видна — странице отступ снизу её высоты,
   чтобы плашка не закрывала конец страницы и элемент в фокусе (WCAG 2.4.11).

   Метрика подключается, только если в SITE.metrika (панель → «Номер
   счётчика Яндекс Метрики») стоят цифры. Нажатие на кнопку оформления —
   цель offer_click с параметрами: компания и раздел.
   ═══════════════════════════════════════════════════════════════════════ */
(function () {
  'use strict';

  var KEY = 'finlight_cookie_ok';
  var site = typeof SITE !== 'undefined' ? SITE : {};

  /* ── плашка ─────────────────────────────────────────────────────────── */

  var box = document.getElementById('cookie');
  var ok = box && box.querySelector('.cookie__ok');
  var root = document.documentElement;

  function accepted() { try { return localStorage.getItem(KEY) === '1'; } catch (e) { return false; } }
  function remember() { try { localStorage.setItem(KEY, '1'); } catch (e) { /* приватный режим — просто прячем */ } }

  function pad() {
    /* при зуме 400% плашка стоит в потоке (CSS), отступ не нужен */
    var fixed = !box.hidden && getComputedStyle(box).position === 'fixed';
    var h = fixed ? Math.ceil(window.innerHeight - box.querySelector('.cookie__in').getBoundingClientRect().top) + 8 : 0;
    document.body.style.paddingBottom = h ? h + 'px' : '';
    root.style.scrollPaddingBottom = h ? h + 'px' : '';
  }

  if (box && ok && !accepted()) {
    box.hidden = false;
    pad();
    var ro = 'ResizeObserver' in window ? new ResizeObserver(pad) : null;
    if (ro) ro.observe(box); else window.addEventListener('resize', pad);

    ok.addEventListener('click', function () {
      var hadFocus = box.contains(document.activeElement);
      remember();
      box.hidden = true;
      if (ro) ro.disconnect(); else window.removeEventListener('resize', pad);
      pad();
      /* кнопка исчезла — фокус на следующий элемент страницы, ссылку-логотип */
      if (hadFocus) {
        var next = document.querySelector('.hdr a.brand') || document.querySelector('main');
        if (next) {
          if (!next.matches('a, button, [tabindex]')) next.setAttribute('tabindex', '-1');
          next.focus();
        }
      }
    });
  }

  /* ── Яндекс Метрика ─────────────────────────────────────────────────── */

  var id = String(site.metrika || '').replace(/\D/g, '');
  if (!/^\d{5,12}$/.test(id)) return;

  (function (m, e, t, r, i, k, a) {
    m[i] = m[i] || function () { (m[i].a = m[i].a || []).push(arguments); };
    m[i].l = 1 * new Date();
    for (var j = 0; j < e.scripts.length; j++) { if (e.scripts[j].src === r) return; }
    k = e.createElement(t); a = e.getElementsByTagName(t)[0]; k.async = 1; k.src = r; a.parentNode.insertBefore(k, a);
  })(window, document, 'script', 'https://mc.yandex.ru/metrika/tag.js', 'ym');

  window.ym(+id, 'init', { clickmap: true, trackLinks: true, accurateTrackBounce: true });

  /* цель: нажали «Оформить …» (ссылка ведёт к банку или МФО) */
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[data-goal]');
    if (!a || !window.ym) return;
    var card = a.closest('[data-cat]');
    window.ym(+id, 'reachGoal', 'offer_click', { partner: a.getAttribute('data-goal'), cat: card ? card.getAttribute('data-cat') : '' });
  });
})();
