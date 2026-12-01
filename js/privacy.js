/* Политика: название сайта и оператор данных из настроек панели (SITE.brand,
   SITE.owner, SITE.email). Пока владелец не указан, раздел «Оператор данных»
   скрыт целиком, вместе с заголовком. */
(function () {
  'use strict';
  var site = typeof SITE !== 'undefined' ? SITE : {};
  function esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }

  var brand = String(site.brand || '').trim();
  if (brand) {
    Array.prototype.forEach.call(document.querySelectorAll('[data-brand]'), function (n) { n.textContent = brand; });
    Array.prototype.forEach.call(document.querySelectorAll('a.brand'), function (a) { a.setAttribute('aria-label', brand + ' — на главную'); });
    document.title = document.title.replace(/— .*$/, '— ' + brand);
  }

  var sec = document.getElementById('operator');
  var who = String(site.owner || '').trim();
  var mail = String(site.email || '').trim();
  var mailOk = /^[^\s@<>"']+@[^\s@<>"']+\.[^\s@<>"']+$/.test(mail);
  if (!sec || (!who && !mailOk)) return;
  var body = sec.querySelector('[data-operator]');
  body.innerHTML =
    (who ? '<p>Владелец сайта и оператор персональных данных — ' + esc(who) + '.</p>' : '') +
    (mailOk ? '<p>Вопросы о данных и об этой политике: <a class="tlink" href="mailto:' + esc(mail) + '">' + esc(mail) + '</a>.</p>' : '');
  sec.hidden = false;
})();
