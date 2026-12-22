/* Google Analytics 4. Dán mã đo lường (Measurement ID) vào GA_ID để bật; để trống = tắt hoàn toàn.
   - Chỉ tải gtag sau khi người dùng bấm đồng ý (lựa chọn lưu ở localStorage 'pq_consent').
   - Không gửi số điện thoại; từ khoá tìm kiếm trông giống số điện thoại/email bị bỏ. */
(function () {
'use strict';
var GA_ID = 'G-SN41GZJBKH';
var KEY = 'pq_consent', loaded = false, last = '', pending = null;
var $ = function (id) { return document.getElementById(id); };
function consent() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
function on() { return !!GA_ID && consent() === 'granted'; }
function gtag() { window.dataLayer.push(arguments); }
function load() {
  if (!on()) return;
  window['ga-disable-' + GA_ID] = false;
  if (loaded) return;
  loaded = true;
  window.dataLayer = window.dataLayer || [];
  gtag('js', new Date());
  gtag('config', GA_ID, { send_page_view: false, allow_google_signals: false, allow_ad_personalization_signals: false });
  var s = document.createElement('script'); s.async = true; s.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(GA_ID);
  document.head.appendChild(s);
}
function dropCookies() {
  var host = location.hostname.split('.');
  document.cookie.split(';').forEach(function (c) {
    var n = c.split('=')[0].trim(); if (n.indexOf('_ga') !== 0) return;
    var dead = n + '=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/';
    document.cookie = dead;
    for (var i = 0; i < host.length - 1; i++) document.cookie = dead + ';domain=.' + host.slice(i).join('.');
  });
}
function send(name, params) { if (!on()) return; load(); var p = params || {}; p.ui_language = document.documentElement.lang; gtag('event', name, p); }
function sendPage() {
  if (!pending || !on() || pending.path === last) return;
  load(); last = pending.path;
  var url = location.origin + location.pathname.replace(/\/?(index\.html)?$/, '/') + pending.path;
  gtag('set', { page_location: url, page_title: pending.title });
  send('page_view', { page_location: url, page_title: pending.title });
}
function ui() {
  var c = consent();
  if ($('gabar')) $('gabar').hidden = !GA_ID || !!c;
  if ($('gabox')) $('gabox').hidden = !GA_ID;
  if ($('gachk')) $('gachk').checked = c === 'granted';
}
function choose(v) {
  try { localStorage.setItem(KEY, v); } catch (e) {}
  if (v === 'granted') { load(); last = ''; sendPage(); }
  else { if (GA_ID) window['ga-disable-' + GA_ID] = true; dropCookies(); }
  ui();
}
document.addEventListener('click', function (e) {
  if (e.target.closest('#gayes')) return choose('granted');
  if (e.target.closest('#gano')) return choose('denied');
  var a = e.target.closest('a[href*="google.com/maps/dir"]');
  if (a) send('get_directions', { place_path: last });
});
document.addEventListener('change', function (e) { if (e.target.id === 'gachk') choose(e.target.checked ? 'granted' : 'denied'); });
var qt = null;
window.PQStats = {
  page: function (path, title) { pending = { path: path, title: title }; sendPage(); },
  event: send,
  search: function (q) {
    clearTimeout(qt); q = String(q || '').trim();
    if (q.length < 2 || q.length > 60 || /@|(\d[\s.\-]?){6,}/.test(q)) return;
    qt = setTimeout(function () { send('search', { search_term: q.toLowerCase() }); }, 1200);
  }
};
ui(); load();
})();
