/* Linh vật chó xoáy Phú Quốc (ảnh 3D do AI tạo): chào ở trang chủ và nút gợi ý nổi. */
(function () {
'use strict';
var TX = {
  vi: { hi: 'Gâu! Mình dẫn bạn đi Phú Quốc nhé. Bạn đang cần gì?', food: 'Tìm quán ăn', beach: 'Bãi biển đẹp', join: 'Đưa quán lên app', hide: 'Ẩn trợ lý', open: 'Mở trợ lý', alt: 'Chó xoáy Phú Quốc đội nón lá' },
  en: { hi: 'Woof! I will show you around Phu Quoc. What do you need?', food: 'Find food', beach: 'Nice beaches', join: 'List your business', hide: 'Hide helper', open: 'Open helper', alt: 'Phu Quoc ridgeback puppy in a conical hat' },
  ru: { hi: 'Гав! Покажу вам Фукуок. Что ищем?', food: 'Где поесть', beach: 'Красивые пляжи', join: 'Добавить свой бизнес', hide: 'Скрыть помощника', open: 'Открыть помощника', alt: 'Щенок фукуокского риджбека в шляпе' },
  ko: { hi: '멍! 푸꾸옥을 안내할게요. 무엇이 필요하세요?', food: '맛집 찾기', beach: '예쁜 해변', join: '내 업체 등록', hide: '도우미 숨기기', open: '도우미 열기', alt: '삿갓을 쓴 푸꾸옥 리지백 강아지' }
};
var KEY = 'pq_mascot_off';
function tx() { return TX[window.I18N.lang] || TX.en; }
function off() { try { return localStorage.getItem(KEY) === '1'; } catch (e) { return false; } }
function el(tag, cls, html) { var e = document.createElement(tag); e.className = cls; if (html) e.innerHTML = html; return e; }
var app = document.getElementById('app'), home = document.getElementById('v-home'), hbody = document.getElementById('hbody');
var fab = null, bubble = null;

/* ---------- chào ở đầu trang chủ ---------- */
function hero() {
  var h = hbody.querySelector('.hero'); if (!h || h.querySelector('.msc-hero')) return;
  var b = el('button', 'msc-hero', '<img src="img/mascot/wave.webp" alt="" width="140" height="171" draggable="false">');
  b.type = 'button'; b.setAttribute('aria-label', tx().open);
  var timer;
  b.onclick = function (e) {
    e.stopPropagation();
    var img = b.firstChild; img.src = 'img/mascot/jump.webp'; b.classList.add('hop');
    clearTimeout(timer); timer = setTimeout(function () { img.src = 'img/mascot/wave.webp'; b.classList.remove('hop'); }, 1100);
    open();
  };
  h.appendChild(b);
}

/* ---------- nút nổi + bong bóng gợi ý ---------- */
function close() { if (bubble) { bubble.remove(); bubble = null; } }
function open() {
  if (bubble) return close();
  var t = tx();
  bubble = el('div', 'msc-bubble', '<img src="img/mascot/map.webp" alt="' + t.alt + '" width="78" height="92"><div><p>' + t.hi + '</p>' +
    '<button type="button" data-m="food">' + t.food + '</button><button type="button" data-m="beach">' + t.beach + '</button><button type="button" data-join>' + t.join + '</button>' +
    '<button type="button" class="msc-hide" data-m="hide">' + t.hide + '</button></div>');
  bubble.setAttribute('role', 'dialog'); bubble.setAttribute('aria-label', t.open);
  bubble.onclick = function (e) {
    var b = e.target.closest('button'); if (!b) return;
    var m = b.dataset.m; setTimeout(close, 0);
    if (m === 'food' || m === 'beach') window.PQ.openCat(m);
    if (m === 'hide') { try { localStorage.setItem(KEY, '1'); } catch (err) {} update(); }
  };
  app.appendChild(bubble);
}
function update() {
  var h = location.hash, hidden = off() || /^#\/(map|place|join|jobs)/.test(h) || (!home.hidden && home.scrollTop < 340);
  if (!fab) {
    fab = el('button', 'msc-fab', '<img src="img/mascot/head.webp" alt="" width="56" height="57" draggable="false">');
    fab.type = 'button'; fab.onclick = open; app.appendChild(fab);
  }
  fab.setAttribute('aria-label', tx().open);
  fab.hidden = hidden;
}
document.addEventListener('pointerdown', function (e) { if (bubble && !e.target.closest('.msc-bubble, .msc-fab, .msc-hero')) close(); }, true);
document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
addEventListener('hashchange', function () { close(); setTimeout(update, 0); });
home.addEventListener('scroll', update, { passive: true });
new MutationObserver(function () { close(); hero(); update(); }).observe(hbody, { childList: true });
hero(); update();
})();
