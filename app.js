(function () {
'use strict';

/* ================= dữ liệu & tiện ích ================= */
var I = window.I18N, tr = I.t;
var GA = window.PQStats || { page: function () {}, event: function () {}, search: function () {} };
var P = window.PLACES, BY = {};
P.forEach(function (p, i) { p.idx = i; BY[p.id] = p; });

var CATS = [{ id: 'all', ic: 'pin' }, { id: 'hotel', ic: 'bed' }, { id: 'food', ic: 'fork' }, { id: 'cafe', ic: 'cup' }, { id: 'fun', ic: 'star' }, { id: 'beach', ic: 'umb' }, { id: 'rent', ic: 'bike' }, { id: 'util', ic: 'grid' }];
var CM = {}; CATS.forEach(function (c) { CM[c.id] = c; });
/* áp ngôn ngữ cho dữ liệu: nhãn danh mục + nội dung địa điểm + tin */
function relocalize() {
  CATS.forEach(function (c) { c.label = tr('cat.' + c.id); c.one = tr('cat1.' + c.id); });
  P.forEach(function (p) { I.localize(p); p.catLabel = CM[p.cat].one; p.areaL = I.area(p.area); p.hay = norm(p._vi.name + ' ' + p._vi.sub + ' ' + p._vi.addr + ' ' + p._vi.desc + ' ' + p.desc + ' ' + p.name + ' ' + p.sub + ' ' + p.addr + ' ' + p.area + ' ' + p.areaL + ' ' + CM[p.cat].label + ' ' + tr('cat.' + p.cat)); });
  (window.NEWS || []).forEach(I.localizeNews);
}
relocalize();

var IC = {
  menu: 'M4 7h16M4 12h16M4 17h10',
  pin: 'M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11zM12 12a2 2 0 1 0 0-4 2 2 0 0 0 0 4z',
  bed: 'M3 18v-7a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v7M3 18h18M3 14h18M7 9V7a1 1 0 0 1 1-1h3a1 1 0 0 1 1 1v2',
  fork: 'M7 3v8M4 3v5a3 3 0 0 0 6 0V3M7 11v10M17 21V3c-2 1-3.5 3.5-3.5 7 0 2 1.2 3 3.5 3',
  cup: 'M4 9h12v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5V9zM16 10h2a2 2 0 0 1 0 4h-2M7 3v3M11 3v3',
  star: 'M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z',
  umb: 'M12 3a9 9 0 0 1 9 9H3a9 9 0 0 1 9-9zM12 12v8a2 2 0 0 0 4 0',
  bike: 'M6 18a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM18 18a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM6 15l4-7h5l3 7M10 8h4',
  grid: 'M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z',
  search: 'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM21 21l-4.3-4.3',
  compass: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM15.5 8.5l-2 5-5 2 2-5z',
  map: 'M9 4L3 6v14l6-2 6 2 6-2V4l-6 2-6-2zM9 4v14M15 6v14',
  locate: 'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM12 2v3M12 19v3M2 12h3M19 12h3',
  plus: 'M12 5v14M5 12h14', minus: 'M5 12h14', close: 'M6 6l12 12M18 6L6 18', back: 'M15 18l-6-6 6-6', next: 'M9 18l6-6-6-6',
  phone: 'M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z',
  nav: 'M3 11l18-8-8 18-2-8z',
  user: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21a8 8 0 0 1 16 0',
  home: 'M3 11l9-8 9 8M5 10v10h5v-6h4v6h5V10',
  heart: 'M20.8 5.6a5 5 0 0 0-7.1 0L12 7.3l-1.7-1.7a5 5 0 0 0-7.1 7.1L12 21.5l8.8-8.8a5 5 0 0 0 0-7.1z',
  share: 'M4 12v7a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-7M16 6l-4-4-4 4M12 2v14',
  clock: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 7v5l3 2',
  tag: 'M3 12V4h8l10 10-8 8L3 12zM7.5 8.5h.01',
  trend: 'M3 17l6-6 4 4 8-8M15 7h6v6',
  wave: 'M2 14c2.5 0 2.5-2 5-2s2.5 2 5 2 2.5-2 5-2 2.5 2 5 2M2 19c2.5 0 2.5-2 5-2s2.5 2 5 2 2.5-2 5-2 2.5 2 5 2M12 4v5M9.5 6.5L12 4l2.5 2.5'
};
/* icon 3D (ChatGPT) – còn lại (lui, đóng, cộng, trừ, sao đánh giá) giữ nét SVG cho rõ */
var I3 = { home: 'ic-home', map: 'ic-map', search: 'ic-search', user: 'ic-user', cup: 'ic-cup', bike: 'ic-bike', grid: 'ic-util', pin: 'ic-pin', heart: 'ic-heart', share: 'ic-share', nav: 'ic-nav', locate: 'ic-locate', phone: 'ic-phone', clock: 'ic-clock', wave: 'ic-wave', bed: 'cat-hotel', fork: 'cat-food', umb: 'cat-beach', star: 'cat-fun', flame: 'ic-flame', gold: 'ic-gold', bookmark: 'ic-bookmark', globe: 'ic-globe', shield: 'ic-shield', logout: 'ic-logout', holly: 'ic-holly', gift: 'ic-gift', info: 'ic-info', chat: 'ic-chat', camera: 'ic-camera', like: 'ic-like', flag: 'ic-flag' };
function ico(n, s, extra) {
  if (I3[n]) return '<img class="i3d' + (n === 'heart' && extra === 'none' ? ' off' : '') + '" src="img/' + I3[n] + '.png" width="' + s + '" height="' + s + '" alt="" aria-hidden="true">';
  return svgIco(n, s, extra);
}
function svgIco(n, s, extra) {
  return '<svg width="' + s + '" height="' + s + '" viewBox="0 0 24 24" fill="' + (extra || 'none') + '" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' + IC[n] + '"/></svg>';
}
function esc(t) { return String(t == null ? '' : t).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
function $(id) { return document.getElementById(id); }
function norm(t) { return String(t || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd'); }
/* rating/reviews hiện là dữ liệu mẫu: chỉ hiển thị khi p.ratingVerified === true */
function hasRate(p) { return !!(p.rating && p.ratingVerified === true); }
function areaTag(p) { return p.photos && p.photos[0] && p.photos[0].area ? tr('areaPhoto') : ''; }
function fmtR(r) { return I.decimal(r.toFixed(1)); }
function star(s) { return svgIco('star', s, '#F59E0B').replace('stroke="currentColor"', 'stroke="#F59E0B"'); }

/* ảnh minh hoạ theo danh mục (thay bằng p.photo khi có ảnh thật) */
var PAL = {
  beach: ['#8FD2F0', '#D6F0FA', '#169BC9', '#33B9DA', '#F4E4BA', '#E8CF98'], hotel: ['#2C7FB8', '#8CC8E8', '#1587B0', '#30A9C9', '#F2E2BC', '#E4CB92'],
  food: ['#F7B267', '#FFE0B0', '#1B7CA8', '#2F9BC4', '#8A6244', '#5E4029'], cafe: ['#BFE0E8', '#EEF6F2', '#3FA7A0', '#6CC2B8', '#D9B88A', '#B9946A'],
  fun: ['#7FD1E8', '#E3F6D5', '#4BAE5B', '#7CCB6A', '#3C8D4B', '#2F7A3F'], rent: ['#9AD3F0', '#E8F5FB', '#2A8FC0', '#4DAEDB', '#8A8F96', '#6C7178'],
  util: ['#B6D4E6', '#E9F2F8', '#5B8DB0', '#7FA9C6', '#C5CFD6', '#A9B6BF']
};
function art(p, k, big) {
  var c = PAL[p.cat], i = p.idx + (k || 0);
  var sx = [72, 24, 58, 38, 80, 18][i % 6], sy = [26, 30, 22, 34, 28, 24][i % 6];
  var g = 'radial-gradient(circle at ' + sx + '% ' + sy + '%,#FFF1C2 0 7%,rgba(255,241,194,.35) 8% 13%,rgba(255,241,194,0) 14%),linear-gradient(180deg,' +
    c[0] + ' 0%,' + c[1] + ' 50%,' + c[2] + ' 50%,' + c[3] + ' 68%,' + c[4] + ' 68%,' + c[5] + ' 100%)';
  var ph = p.photos && p.photos[k ? k % p.photos.length : 0];
  if (ph) return 'url(' + (big ? ph.u : ph.t) + ') center/cover no-repeat,' + g;
  return g;
}
function im(p, cls) {
  var x = hasPhoto(p) && p.photos[0];
  return '<div class="' + (cls || 'im') + '" style="background:' + art({ cat: p.cat, idx: p.idx, photos: [] }) + '">' + (x ? '<img src="' + x.t + '" alt="' + esc(p.name) + (x.area ? tr('areaAlt') : '') + '" loading="lazy" decoding="async">' : '') + '</div>';
}
function hasPhoto(p) { return !!(p.photos && p.photos.length); }

/* vị trí: mặc định trung tâm Dương Đông, chỉ xin quyền khi người dùng bấm nút định vị */
var me = { lat: 10.2145, lon: 103.9625, real: false };
function km(p) {
  var r = Math.PI / 180, dLa = (p.lat - me.lat) * r, dLo = (p.lon - me.lon) * r;
  var a = Math.pow(Math.sin(dLa / 2), 2) + Math.cos(me.lat * r) * Math.cos(p.lat * r) * Math.pow(Math.sin(dLo / 2), 2);
  return 2 * 6371 * Math.asin(Math.sqrt(a));
}
function kmTxt(d) { return d < 1 ? Math.round(d * 10) * 100 + ' m' : I.decimal(d.toFixed(1)) + ' km'; }
function fromTxt() { return me.real ? tr('from.real') : tr('from.center'); }
function toast(t) { var el = $('toast'); el.textContent = t; el.hidden = false; clearTimeout(toast._t); toast._t = setTimeout(function () { el.hidden = true; }, 2400); }

/* ================= trạng thái ================= */
var st = { tab: 'map', detail: null, sel: null, sheet: 'hidden', cat: 'all', q: '', dist: 0, pushed: false };
var RECK = 'pq_recents';
function getRec() { try { return JSON.parse(localStorage.getItem(RECK)) || []; } catch (e) { return []; } }
function setRec(a) { try { localStorage.setItem(RECK, JSON.stringify(a)); } catch (e) {} }

/* ================= bản đồ ================= */
var map = L.map('map', { zoomControl: false, minZoom: 10, maxZoom: 18, maxBounds: [[9.7, 103.7], [10.55, 104.2]], maxBoundsViscosity: .8, tap: true });
L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 19, attribution: '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>' }).addTo(map);
map.fitBounds([[9.92, 103.84], [10.42, 104.06]], { paddingTopLeft: [10, 170], paddingBottomRight: [10, 160] });
var markers = {}, layer = L.layerGroup().addTo(map), meMarker = null;

function pinIcon(p, sel) {
  var c = CM[p.cat];
  return L.divIcon({ className: 'pinwrap', iconSize: [0, 0], html: '<div class="pin c-' + p.cat + (sel ? ' sel' : '') + (hasRate(p) ? '' : ' nr') + '">' + ico(c.ic, sel ? 16 : 15) + (hasRate(p) ? '<b>' + fmtR(p.rating) + '</b>' : '') + '</div>' });
}
/* gom cụm đơn giản theo khoảng cách màn hình */
function drawMarkers() {
  layer.clearLayers(); markers = {};
  var z = map.getZoom(), pts = [], cl = [];
  P.forEach(function (p) {
    if (st.cat !== 'all' && p.cat !== st.cat) return;
    var q = map.project([p.lat, p.lon], z);
    var c = null;
    if (p.id !== st.sel && z < 16) for (var i = 0; i < cl.length; i++) if (Math.hypot(cl[i].x - q.x, cl[i].y - q.y) < 40) { c = cl[i]; break; }
    if (c) { c.m.push(p); c.x = (c.x * (c.m.length - 1) + q.x) / c.m.length; c.y = (c.y * (c.m.length - 1) + q.y) / c.m.length; }
    else cl.push({ x: q.x, y: q.y, m: [p] });
  });
  cl.forEach(function (c) {
    if (c.m.length === 1) {
      var p = c.m[0], m = L.marker([p.lat, p.lon], { icon: pinIcon(p, p.id === st.sel), keyboard: true, title: p.name, riseOnHover: true, zIndexOffset: p.id === st.sel ? 1000 : 0 });
      m.on('click', function () { selectPlace(p.id); }); m.addTo(layer); markers[p.id] = m;
    } else {
      var lat = c.m.reduce(function (a, b) { return a + b.lat; }, 0) / c.m.length, lon = c.m.reduce(function (a, b) { return a + b.lon; }, 0) / c.m.length;
      var cm = L.marker([lat, lon], { icon: L.divIcon({ className: 'pinwrap', iconSize: [0, 0], html: '<div class="cl">' + c.m.length + '</div>' }), title: tr('places', { n: c.m.length }) });
      cm.on('click', function () { map.flyTo([lat, lon], Math.min(map.getZoom() + 2, 17), { duration: .5 }); }); cm.addTo(layer);
    }
  });
}
map.on('zoomend', drawMarkers);
map.on('click', function () { if (st.sheet !== 'hidden') closeSheet(); });
$('zin').onclick = function () { map.zoomIn(); };
$('zout').onclick = function () { map.zoomOut(); };

function flyToOffset(lat, lon, z, dy) {
  z = Math.max(z, map.getZoom());
  var pt = map.project([lat, lon], z).add([0, dy]);
  map.flyTo(map.unproject(pt, z), z, { duration: .6 });
}
function selectPlace(id) {
  var p = BY[id]; st.sel = id; st.sheet = 'peek';
  drawMarkers(); renderSheet(); applySheet(); renderNear();
  flyToOffset(p.lat, p.lon, 15, 110);
}
function closeSheet() { st.sheet = 'hidden'; st.sel = null; drawMarkers(); applySheet(); renderNear(); }

$('locate').onclick = function () {
  if (!navigator.geolocation) { toast(tr('geo.no')); return; }
  navigator.geolocation.getCurrentPosition(function (pos) {
    me = { lat: pos.coords.latitude, lon: pos.coords.longitude, real: true };
    var inIsland = me.lat > 9.8 && me.lat < 10.5 && me.lon > 103.7 && me.lon < 104.2;
    if (meMarker) map.removeLayer(meMarker);
    meMarker = L.marker([me.lat, me.lon], { icon: L.divIcon({ className: 'pinwrap', iconSize: [0, 0], html: '<div class="me"></div>' }), interactive: false, keyboard: false }).addTo(map);
    if (inIsland) map.flyTo([me.lat, me.lon], 15, { duration: .6 }); else toast(tr('geo.out'));
    refreshDistances();
  }, function () { toast(tr('geo.deny')); }, { enableHighAccuracy: true, timeout: 10000 });
};
function refreshDistances() { renderNear(); renderSheet(); if (st.tab === 'search') renderSearch(); renderExplore(); }

/* ================= chip danh mục ================= */
function chipsHTML(kind) {
  return CATS.map(function (c) {
    var on = st.cat === c.id;
    return kind === 'map'
      ? '<button data-cat="' + c.id + '" class="' + (on ? 'on' : '') + '" aria-pressed="' + on + '">' + ico(c.ic, 22) + c.label + '</button>'
      : '<button data-cat="' + c.id + '" class="' + (on ? 'on' : '') + '" aria-pressed="' + on + '">' + c.label + '</button>';
  }).join('');
}
function setCat(id) {
  st.cat = id;
  if (st.sel && id !== 'all' && BY[st.sel].cat !== id) { st.sel = null; st.sheet = 'hidden'; }
  $('chips').innerHTML = chipsHTML('map'); $('schips').innerHTML = chipsHTML('s');
  drawMarkers(); applySheet(); renderNear(); if (st.tab === 'search') renderSearch();
}
$('chips').onclick = $('schips').onclick = function (e) { var b = e.target.closest('button[data-cat]'); if (b) setCat(b.dataset.cat); };

/* ================= bottom sheet ================= */
var OFF = { full: 0, peek: 214, hidden: 440 };
function applySheet() { $('sheet').style.transform = 'translateY(' + OFF[st.sheet] + 'px)'; $('sheet').inert = st.sheet === 'hidden'; }
function renderSheet() {
  var p = BY[st.sel]; if (!p) { $('sheetBody').innerHTML = ''; return; }
  $('sheetBody').innerHTML =
    '<div class="scard">' + im(p) + '<div class="tx"><span class="tag">' + p.catLabel + '</span>' +
    '<h3 class="ell">' + esc(p.name) + '</h3><div class="sub ell">' + esc(p.addr) + '</div>' +
    '<div class="rate">' + (hasRate(p) ? star(14) + '<b>' + fmtR(p.rating) + '</b><span class="sub">(' + I.fmtNum(p.reviews) + ')</span><span class="sub">·</span>' : '') + '<span class="sub">' + kmTxt(km(p)) + ' ' + fromTxt() + '</span></div></div></div>' +
    '<button class="btn" id="sMore">' + tr('more') + ' ' + ico('next', 18) + '</button>' +
    '<div style="margin-top:12px"><div class="irow">' + ico('phone', 18) + '<span style="color:var(--p)">' + esc(p.phone) + ' <em class="mau">' + tr('sample.phone') + '</em></span></div><div class="irow">' + ico('clock', 18) + tr('hours.ref') + ' · ' + esc(p.hours[0].t) + ' <em class="mau">' + tr('sample.hours') + '</em></div></div>' +
    '<div class="acts">' + callBtn(p, 'abtn', 18) + '<a class="abtn" target="_blank" rel="noopener" href="' + dirUrl(p) + '">' + ico('nav', 18) + tr('directions') + '</a></div>';
  $('sMore').onclick = function () { openPlace(p.id); };
}
function dirUrl(p) { return 'https://www.google.com/maps/dir/?api=1&destination=' + p.lat + ',' + p.lon; }
$('grab').setAttribute('tabindex', '0'); $('grab').setAttribute('role', 'button');
$('grab').addEventListener('keydown', function (e) {
  if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); st.sheet = st.sheet === 'full' ? 'peek' : 'full'; applySheet(); }
  else if (e.key === 'ArrowUp') { e.preventDefault(); st.sheet = 'full'; applySheet(); }
  else if (e.key === 'ArrowDown') { e.preventDefault(); st.sheet = 'peek'; applySheet(); }
  else if (e.key === 'Escape') closeSheet();
});
(function () { /* kéo sheet */
  var g = $('grab'), s = null;
  g.addEventListener('pointerdown', function (e) { s = { y: e.clientY, m: false, d: 0 }; g.setPointerCapture(e.pointerId); $('sheet').classList.add('drag'); });
  g.addEventListener('pointermove', function (e) {
    if (!s) return; s.d = e.clientY - s.y; if (Math.abs(s.d) > 4) s.m = true;
    $('sheet').style.transform = 'translateY(' + Math.max(0, Math.min(440, OFF[st.sheet] + s.d)) + 'px)';
  });
  function up() {
    if (!s) return; var d = s; s = null; $('sheet').classList.remove('drag');
    if (!d.m) st.sheet = st.sheet === 'full' ? 'peek' : 'full';
    else { var off = Math.max(0, Math.min(440, OFF[st.sheet] + d.d)), best = 'peek', bd = 1e9; Object.keys(OFF).forEach(function (k) { var x = Math.abs(OFF[k] - off); if (x < bd) { bd = x; best = k; } }); st.sheet = best; }
    if (st.sheet === 'hidden') closeSheet(); else applySheet();
  }
  g.addEventListener('pointerup', up); g.addEventListener('pointercancel', up);
})();
function renderNear() {
  var el = $('near');
  if (st.sheet !== 'hidden') { el.hidden = true; return; }
  var l = P.filter(function (p) { return st.cat === 'all' || p.cat === st.cat; }).map(function (p) { return { p: p, d: km(p) }; }).sort(function (a, b) { return a.d - b.d; }).slice(0, 6);
  el.hidden = false;
  el.innerHTML = '<h2>' + (me.real ? tr('near.you') : tr('near.center')) + ' · ' + (st.cat === 'all' ? tr('near.all') : CM[st.cat].label) + '</h2><div class="row nb">' + l.map(function (x) {
    return '<button class="nc" data-id="' + x.p.id + '">' + im(x.p) + '<div class="tx"><b class="ell">' + esc(x.p.name) + '</b><small class="ell">' + x.p.catLabel + ' · ' + kmTxt(x.d) + '</small>' + (areaTag(x.p) ? '<em>' + areaTag(x.p) + '</em>' : '') + '</div></button>';
  }).join('') + '</div>';
}
$('near').onclick = function (e) { var b = e.target.closest('[data-id]'); if (b) selectPlace(b.dataset.id); };

/* ================= tìm kiếm ================= */
function card(p) { return { p: p, d: km(p) }; }
function resultHTML(x) {
  var p = x.p;
  return '<button class="rc" data-open="' + p.id + '">' + im(p) + '<div class="tx"><b class="ell">' + esc(p.name) + '</b><span class="sub ell">' + p.catLabel + ' · ' + esc(p.sub) + '</span><span class="sub ell">' + esc(p.addr) + '</span>' + (areaTag(p) ? '<span class="atag">' + areaTag(p) + '</span>' : '') +
    '<span class="rate">' + (hasRate(p) ? star(13) + '<b>' + fmtR(p.rating) + '</b><span class="sub">·</span>' : '') + '<span class="dist">' + kmTxt(x.d) + '</span></span></div></button>';
}
var SUGID = ['b1', 'f5', 'r1', 'h1', 'v3', 'f3'];
function filterSummary(l) {
  var parts = [];
  if (st.q.trim()) parts.push('“' + esc(st.q.trim()) + '”');
  if (st.cat !== 'all') parts.push(esc(CM[st.cat].label));
  if (st.dist > 0) parts.push(tr('within', { x: ['', '1 km', '3 km', '5 km', '10 km'][st.dist] }));
  return '<div class="fsum"><span><b>' + tr(l === 1 ? 'results.1' : 'results', { n: l }) + '</b> · ' + parts.join(' · ') + '</span><button id="sReset">' + tr('clearf') + '</button></div>';
}
function renderSearch() {
  var nq = norm(st.q.trim()), dl = [0, 1, 3, 5, 10][st.dist];
  var show = !!nq || st.cat !== 'all' || st.dist > 0, b = $('sbody');
  $('sdist').innerHTML = [tr('any'), '< 1 km', '< 3 km', '< 5 km', '< 10 km'].map(function (t, i) { return '<button data-d="' + i + '" class="' + (st.dist === i ? 'on' : '') + '" aria-pressed="' + (st.dist === i) + '">' + t + '</button>'; }).join('');
  $('qclear').hidden = !st.q;
  if (show) {
    var l = P.filter(function (p) { return (st.cat === 'all' || p.cat === st.cat) && (!nq || p.hay.indexOf(nq) >= 0); }).map(card).filter(function (x) { return !dl || x.d <= dl; }).sort(function (a, b) { return a.d - b.d; });
    b.innerHTML = filterSummary(l.length) + '<div class="rh"><span>' + tr('sort', { f: fromTxt() }) + '</span></div>' +
      (l.length ? '<div class="res">' + l.map(resultHTML).join('') + '</div>' : '<div class="empty">' + ico('search', 30) + '<b>' + tr('empty.t') + '</b>' + tr('empty.d') + '<br><button class="btn2" id="sReset2">' + tr('clearf') + '</button></div>');
  } else {
    var rec = getRec();
    b.innerHTML = (rec.length ? '<div class="sec"><b>' + tr('recent') + '</b><button id="recClear">' + tr('clearall') + '</button></div><div class="rec">' + rec.map(function (t, i) {
      return '<div><button class="go" data-q="' + esc(t) + '">' + ico('clock', 18) + esc(t) + '</button><button class="del" data-del="' + i + '" aria-label="' + esc(tr('del.aria', { t: t })) + '">' + ico('close', 16) + '</button></div>';
    }).join('') + '</div>' : '') +
      '<div class="h2">' + tr('sug.t') + '</div><div class="sug2">' + SUGID.map(function (id, i) { var p = BY[id]; return '<button data-q="' + esc(tr('sugq.' + (i + 1))) + '">' + (p ? im(p, 'sim') : '') + '<span>' + tr('sug.' + (i + 1)) + '</span></button>'; }).join('') + '</div>' +
      '<div class="h2">' + tr('cats.t') + '</div><div class="pop">' + CATS.slice(1).map(function (c) { return '<button data-pcat="' + c.id + '"><span class="ic">' + ico(c.ic, 20) + '</span>' + c.label + '</button>'; }).join('') + '</div>';
  }
}
function resetSearch() { st.q = ''; $('q').value = ''; st.dist = 0; setCat('all'); }
$('q').addEventListener('input', function (e) { st.q = e.target.value; renderSearch(); GA.search(st.q); });
$('qclear').onclick = function () { st.q = ''; $('q').value = ''; renderSearch(); $('q').focus(); };
$('sdist').onclick = function (e) { var b = e.target.closest('[data-d]'); if (b) { st.dist = +b.dataset.d; renderSearch(); } };
$('sbody').onclick = function (e) {
  var t;
  if ((t = e.target.closest('[data-open]'))) return openPlace(t.dataset.open);
  if ((t = e.target.closest('[data-del]'))) { var r = getRec(); r.splice(+t.dataset.del, 1); setRec(r); return renderSearch(); }
  if ((t = e.target.closest('[data-q]'))) { st.q = t.dataset.q; $('q').value = st.q; return renderSearch(); }
  if ((t = e.target.closest('[data-pcat]'))) return setCat(t.dataset.pcat);
  if (e.target.closest('#recClear')) { setRec([]); renderSearch(); }
  if (e.target.closest('#sReset') || e.target.closest('#sReset2')) resetSearch();
};

/* ================= tin tức ================= */
var NEWS = window.NEWS || [];
function fmtD(d) { return I.fmtDate(d); }
function toTop(el) { if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) { el.scrollTop = 0; return; } var y0 = el.scrollTop, t0 = performance.now(); (function f(t) { var k = Math.min(1, (t - t0) / 280); el.scrollTop = y0 * (1 - k * (2 - k)); if (k < 1) requestAnimationFrame(f); })(t0); }
function callBtn(p, cls, sz) {
  if (p.verified === true) return '<a class="' + cls + '" href="tel:' + p.phone.replace(/\s/g, '') + '">' + ico('phone', sz) + tr('call') + '</a>';
  return '<button class="' + cls + ' demo-call" data-demo-call="1" aria-label="' + esc(tr('contact.aria')) + '">' + ico('phone', sz) + tr('contact.s') + '</button>';
}
document.addEventListener('click', function (e) { if (e.target.closest('[data-demo-call]')) toast(tr('contact.toast')); });
function kind(n) { if (n.type === 'news') return 'news'; return n.tag === 'Lịch trình' ? 'itin' : 'guide'; }
function kindL(n) { return tr('news.kind.' + kind(n)); }
function langL(n) { return n.lang === 'en' ? tr('news.langen') : tr('news.langvi'); }
function metaTxt(n) { return esc(n.src) + ' · ' + (n.date ? fmtD(n.date) : tr('news.nodate')) + ' · ' + langL(n); }
function timg(x, alt) { return '<img src="' + x.t + '" alt="' + esc(alt) + '" loading="lazy" decoding="async" width="500" height="334">'; }
function hotBadge() { return '<span class="hot">' + ico('flame', 20) + tr('badge.hot') + '</span>'; }
function newsThumb(n) {
  var p = BY[n.img], x = p && p.photos && p.photos[0];
  if (!x) return '<div class="th"></div>';
  return '<div class="th">' + timg(x, tr('news.illus', { x: p.name })) + '<span class="cr">' + esc(tr('news.illus', { x: x.by })) + ' · ' + esc(x.lic) + '</span></div>';
}
function newsRow(n, sum) {
  var p = BY[n.img], x = p && p.photos && p.photos[0];
  return '<div class="nwrap row" data-nid="' + n.id + '"><a class="nr" href="' + esc(n.url) + '" target="_blank" rel="noopener noreferrer"><span class="nth">' + (x ? timg(x, tr('news.illus', { x: p.name })) : '') + '</span><span class="nb2"><span class="tg">' + esc(kindL(n)) + '</span><b>' + esc(n.title) + '</b>' + (sum && n.sum ? '<span class="nsum">' + esc(n.sum) + '</span>' : '') + '<small>' + metaTxt(n) + ' ↗</small>' + (x ? '<small class="cr2">' + esc(tr('news.illus', { x: x.by })) + ' · ' + esc(x.lic) + '</small>' : '') + '</span></a>' + saveBtn(n) + shareBtn(n) + '</div>';
}
function newsCard(n, h, lead) {
  return '<div class="nwrap card" data-nid="' + n.id + '">' + (lead ? hotBadge() : '') + '<a class="nw ' + n.type + (h ? ' h' : '') + (lead ? ' lead' : '') + '" href="' + esc(n.url) + '" target="_blank" rel="noopener noreferrer">' + newsThumb(n) + '<div class="bd"><span class="tg">' + esc(kindL(n)) + '</span><b class="tt">' + esc(n.title) + '</b>' +
    (n.sum && !h ? '<p class="sm">' + esc(n.sum) + '</p>' : '') +
    '<div class="ft"><span>' + esc(n.src) + '</span><span>· ' + (n.date ? fmtD(n.date) : tr('news.nodate')) + '</span><i>' + langL(n) + '</i><span>↗</span></div></div></a>' + saveBtn(n) + shareBtn(n) + '</div>';
}
var ntab = 'all', nfocus = null;
function renderNews() {
  var T = [['all', tr('news.all')], ['news', tr('news.kind.news')], ['guide', tr('news.kind.guide')], ['itin', tr('news.kind.itin')]];
  $('ntabs').innerHTML = T.map(function (t) { return '<button class="chip2' + (ntab === t[0] ? ' on' : '') + '" data-nt="' + t[0] + '" aria-pressed="' + (ntab === t[0]) + '">' + t[1] + '</button>'; }).join('');
  var l = NEWS.filter(function (n) { return ntab === 'all' || kind(n) === ntab; }).sort(function (a, b) { return (b.date || '0').localeCompare(a.date || '0'); });
  if (nfocus) l.sort(function (a, b) { return (b.id === nfocus) - (a.id === nfocus); });
  var latest = NEWS.map(function (n) { return n.date || ''; }).sort().pop();
  $('nsub').textContent = tr('news.sub', { d: fmtD(latest) });
  $('nbody').innerHTML = (l.length ? newsCard(l[0], false, true) : '') + '<div class="nrows">' + l.slice(1).map(function (n) { return newsRow(n, true); }).join('') + '</div><p class="note">' + tr('news.note') + '</p>';
  var f = nfocus && $('nbody').querySelector('[data-nid="' + nfocus + '"]'); if (f) f.classList.add('focus');
}
$('ntabs').onclick = function (e) { var t = e.target.closest('[data-nt]'); if (t) { nfocus = null; ntab = t.dataset.nt; renderNews(); } };
$('newsBack').onclick = function () { go('home'); };

/* ================= trang chủ ================= */
var AREAS = [['Bắc đảo', 'v1', 'n'], ['Dương Đông', 'f3', 'd'], ['Hàm Ninh', 'f5', 'h'], ['Bãi Trường', 'b3', 'b'], ['An Thới', 'b1', 'a']];
var ITIN = [['it.1', ['b1', 'v3', 'v5']], ['it.2', ['c2', 'v4', 'f3']], ['it.3', ['c4', 'f5']]];
var HOME = { places: ['b1', 'v1', 'v3'], news: 'n1', guides: ['g1', 'g3'] };
function timg2(x) { return '<img src="' + x.u + '" alt="" loading="lazy" decoding="async" width="960" height="640">'; }
function short(t) { var s = (t || '').split(/(?<=[.!])\s/)[0]; return s.length > 90 ? s.slice(0, 87).replace(/\s\S*$/, '') + '…' : s; }
function pl(ids) { return ids.map(function (i) { return BY[i]; }).filter(Boolean); }
function cnt(f) { return P.filter(f).length; }
function ph(p, w) { var x = hasPhoto(p) && p.photos[0]; return x ? "url('" + (w === 'u' ? x.u : x.t) + "')" : 'none'; }
function openMapCat(cat) {
  st.sel = null; st.sheet = 'hidden'; setCat(cat); go('map'); toast(tr('toast.filter', { x: CM[cat].label }));
  setTimeout(function () { applySheet(); renderNear(); var l = P.filter(function (p) { return p.cat === cat; }); if (l.length > 1) map.flyToBounds(L.latLngBounds(l.map(function (p) { return [p.lat, p.lon]; })), { paddingTopLeft: [30, 170], paddingBottomRight: [30, 200], maxZoom: 14, duration: .6 }); drawMarkers(); }, 60);
}
function openMapArea(name) {
  var l = P.filter(function (p) { return p.area === name; });
  st.sel = null; st.sheet = 'hidden'; setCat('all'); go('map'); toast(tr('toast.area', { x: I.area(name) }));
  setTimeout(function () { applySheet(); renderNear(); if (l.length > 1) map.flyToBounds(L.latLngBounds(l.map(function (p) { return [p.lat, p.lon]; })), { paddingTopLeft: [30, 170], paddingBottomRight: [30, 200], maxZoom: 15, duration: .6 }); else if (l.length) flyToOffset(l[0].lat, l[0].lon, 14, 0); drawMarkers(); }, 60);
}
function renderHome() {
    var feat = pl(HOME.places);
  var news = NEWS.filter(function (n) { return n.id === HOME.news; })[0];
  var smalls = HOME.guides.map(function (i) { return NEWS.filter(function (n) { return n.id === i; })[0]; });
  var QC = [['hotel', tr('qc.hotel'), 'bed'], ['food', tr('qc.food'), 'fork'], ['beach', tr('qc.beach'), 'umb'], ['fun', tr('qc.fun'), 'star']];
  var NEED = [['cat', 'cafe', tr('need.cafe'), 'c2'], ['cat', 'rent', tr('need.rent'), 'r1'], ['cat', 'util', tr('need.util'), 'u1'], ['area', 'Dương Đông', tr('home.center'), 'f3']];
  $('hbody').innerHTML =
    '<header class="hhd"><button class="menubtn" data-menu aria-label="' + esc(tr('menu.open')) + '">' + ico('menu', 22) + '</button><div class="brand2"><span class="logo">' + ico('wave', 15) + '</span><b>' + tr('brand') + '</b></div>' + langBtn() + '</header>' +
    '<section class="hero"><img class="hbg" src="img/hero-aerial.jpg" alt="' + esc(tr('hero.alt')) + '" fetchpriority="high" decoding="async"><div class="hshade"></div><h1>' + tr('hero.a') + '<b>' + tr('hero.b') + '</b></h1>' +
    '<button class="hmap" data-go="map">' + ico('map', 16) + tr('home.map') + '<span aria-hidden="true">→</span></button>' +
    '<span class="hcr">' + esc(tr('hero.ai')) + '</span></section>' +
    '<div class="hsheet"><button class="hsearch" data-go="search" aria-label="' + esc(tr('search.open')) + '">' + ico('search', 20) + '<span>' + tr('search.ph') + '</span><i class="go" aria-hidden="true">→</i></button>' +
    '<div class="qcs">' + QC.map(function (q) { return '<button data-mapcat="' + q[0] + '"><span class="qi"><img src="img/cat-' + q[0] + '.png" alt="" width="60" height="60"></span><span class="ql">' + q[1] + '</span>' + '</button>'; }).join('') + '</div></div>' +
    '<div class="hsec"><h2>' + tr('home.feat') + '<i class="spark">' + ico('gold', 26) + '</i></h2><button data-go="search">' + tr('seeall') + '</button></div>' +
    '<div class="hs nb">' + feat.map(function (p) { return '<button class="fp" data-open="' + p.id + '">' + (hasPhoto(p) ? timg2(p.photos[0]) : '') + hotBadge() + '<span class="bchip">' + esc(p.catLabel) + ' · ' + esc(p.areaL) + '</span>' + (areaTag(p) ? '<span class="atag a2">' + areaTag(p) + '</span>' : '') + '<span class="t"><b>' + esc(p.name) + '</b><small>' + esc(short(p.desc)) + '</small></span></button>'; }).join('') + '</div>' +
    '<div class="hsec"><div><h2>' + tr('home.areas') + '</h2><p class="hsub">' + tr('home.areas.sub') + '</p></div></div>' +
    '<div class="hs nb">' + AREAS.map(function (r) { var pp = BY[r[1]], c = cnt(function (p) { return p.area === r[0]; }); return '<button class="ar" data-maparea="' + r[0] + '">' + (hasPhoto(pp) ? timg(pp.photos[0], '') : '') + '<span class="t"><b>' + I.area(r[0]) + '</b><small>' + tr('ar.' + r[2] + '.s') + ' · ' + tr('nplaces', { n: c }) + '</small></span></button>'; }).join('') + '</div>' +
    '<div class="hsec"><div><h2>' + tr('home.itin') + '</h2><p class="hsub">' + tr('home.itin.sub') + '</p></div></div>' +
    '<div class="itin">' + ITIN.map(function (t) { return '<div class="it"><b>' + tr(t[0]) + '</b><small>' + tr(t[0] + '.s') + '</small><ol>' + t[1].map(function (id) { var p = BY[id]; return '<li><button data-open="' + id + '">' + esc(p.name) + '<span>' + esc(p.catLabel) + '</span></button></li>'; }).join('') + '</ol></div>'; }).join('') + '</div>' +
    '<div class="hsec"><h2>' + tr('home.news') + '</h2><button data-go="news">' + tr('seeall') + '</button></div>' +
    '<div class="hnews">' + newsCard(news, false, true) + smalls.map(function (n) { return newsRow(n); }).join('') + '</div>' +
    '<div class="hsec"><div><h2>' + tr('home.more') + '</h2><p class="hsub">' + tr('home.more.sub') + '</p></div></div>' +
    '<div class="g2 need">' + NEED.map(function (n) {
      var area = n[0] === 'area', cat = area ? null : n[1], pp = BY[n[3]], c = area ? cnt(function (p) { return p.area === n[1]; }) : cnt(function (p) { return p.cat === cat; });
      return '<button class="nd" ' + (area ? 'data-maparea="' + n[1] + '"' : 'data-mapcat="' + cat + '"') + '>' + (hasPhoto(pp) ? timg(pp.photos[0], '') : '') + '<span class="t"><b>' + (area ? I.area(n[1]) : n[2]) + '</b><small>' + (area ? n[2] : '') + (area ? ' · ' : '') + tr('nplaces', { n: c }) + '</small></span></button>';
    }).join('') + '</div>' +
    '<footer class="hft"><b>' + tr('brand.name') + '</b><p>' + tr('foot.1') + '</p>' +
    '<p>' + tr('foot.2') + '</p>' +
    '<p>' + tr('foot.3') + '</p></footer>';
}
document.addEventListener('error', function (e) { if (e.target.tagName === 'IMG') e.target.style.visibility = 'hidden'; }, true);
$('hbody').addEventListener('error', function (e) { if (e.target.tagName === 'IMG') e.target.style.display = 'none'; }, true);
$('hbody').onclick = function (e) {
  var t;
  if ((t = e.target.closest('[data-go]'))) return go(t.dataset.go);
  if ((t = e.target.closest('[data-mapcat]'))) return openMapCat(t.dataset.mapcat);
  if ((t = e.target.closest('[data-maparea]'))) return openMapArea(t.dataset.maparea);
  if ((t = e.target.closest('[data-open]'))) return openPlace(t.dataset.open);
};

/* ================= chi tiết ================= */
var mini = null, miniIO = null;
function credits(p) {
  if (!hasPhoto(p)) return '';
  var area = p.photos[0].area ? tr('d.areaNote') : '';
  return '<p class="note" style="padding:0 16px">' + area + tr('d.credits') + p.photos.map(function (x, i) { var f = x.src.indexOf('flickr') > -1 ? 'Flickr' : 'Wikimedia Commons'; return '<a href="' + x.src + '" target="_blank" rel="noopener" style="text-decoration:underline">' + (i + 1) + '. ' + esc(x.by) + ' (' + esc(x.lic) + ', ' + f + ')</a>'; }).join('; ') + '.</p>';
}
function openPlace(id) {
  var r = getRec(), n = BY[id].name; r = [n].concat(r.filter(function (x) { return x !== n; })).slice(0, 5); setRec(r);
  if (st.tab === 'home') st.homeY = $('v-home').scrollTop;
  st.pushed = true; location.hash = '#/place/' + id;
}
function closeDetail() { if (st.pushed) { st.pushed = false; history.back(); } else location.hash = st.tab === 'home' ? '#/' : '#/' + st.tab; }
function renderDetail(id) {
  var p = BY[id], d = $('detail'), ph = hasPhoto(p) ? p.photos : [], today = p.hours && p.hours[0] ? p.hours[0].t : '—';
  var gal = ph.slice(1, 4);
  var gcls = gal.length >= 2 ? '' : gal.length === 1 ? ' g2' : ' g1';
  if (gal.length === 0 && ph.length) gal = [ph[0]];
  d.innerHTML =
    '<div class="dscroll nb"><div class="cover" style="background:' + (ph.length ? '' : art(p, 0, true)) + '">' + (ph.length ? '<img class="cimg" src="' + ph[0].u + '" alt="' + esc(p.name) + '" fetchpriority="high" decoding="async">' : '') + '<div class="shade"></div>' +
    '<button class="rb" style="left:16px" id="dBack" aria-label="' + esc(tr('back')) + '">' + ico('back', 22) + '</button><button class="rb" style="right:68px" id="dFav" aria-label="' + esc(tr('d.save')) + '" aria-pressed="' + isFav(id) + '">' + ico('heart', 22, isFav(id) ? '#1D4ED8' : 'none') + '</button><button class="rb" style="right:16px" id="dShare" aria-label="' + esc(tr('d.share')) + '">' + ico('share', 20) + '</button>' +
    '<div class="ttl"><div class="kick">' + esc(p.catLabel) + ' · ' + esc(p.areaL) + '</div><h1>' + esc(p.name) + '</h1></div>' +
    '<span class="cnt">' + (ph.length ? (ph[0].area ? tr('areaPhoto') : tr('d.real')) + ' · ' + tr('d.nph', { n: ph.length }) + (ph.filter(function (x) { return x.area; }).length && !ph[0].area ? tr('d.mixed') : '') : '') + '</span></div>' +
    '<div class="dbody"><div class="facts"><div class="fact ok"><small>' + tr('distance') + '</small><b>' + kmTxt(km(p)) + '</b><i>' + (me.real ? tr('d.fromyou') : tr('d.fromdd')) + '</i></div>' +
    '<div class="fact smp"><small>' + tr('d.price') + '</small><b>' + esc(p.price) + '</b><i>' + tr('d.unv') + '</i></div>' +
    '<div class="fact smp"><small>' + tr('hours.ref') + '</small><b>' + esc(today) + '</b><i>' + tr('d.unv') + '</i></div></div>' +
    '<span class="demo">' + tr('d.demo') + '</span>' +
    '<div class="dh">' + tr('d.about') + '</div><p style="margin:0">' + esc(p.desc) + '</p>' +
    (hasRate(p) ? '<div class="rate" style="margin-top:10px">' + star(16) + '<b>' + fmtR(p.rating) + '</b><span class="sub">' + tr('d.reviews', { n: I.fmtNum(p.reviews) }) + '</span></div>' : '') + '</div>' +
    (ph.length ? '<div class="dh pad">' + tr('d.photos') + '</div><div class="gal' + gcls + '">' + (gal.length >= 2 ? gal : gal).map(function (x, k) { return '<span class="gi"><img src="' + (k === 0 && gal.length >= 2 ? x.u : x.t) + '" alt="' + esc(p.name) + (x.area ? tr('areaAlt') : '') + tr('d.photoN', { n: k + 2 }) + '" loading="lazy" decoding="async">' + (x.area ? '<span class="atag a2">' + tr('areaPhoto') + '</span>' : '') + '</span>'; }).join('') + '</div>' + credits(p) : '') +
    '<div style="padding:0 16px"><div class="dh">' + tr('d.contact') + '</div><div class="info">' +
    '<div class="row">' + ico('pin', 18) + '<span><span class="k">' + tr('d.addr') + '</span>' + esc(p.addr) + tr('d.zone') + '</span></div>' +
    '<div class="row">' + ico('phone', 18) + '<span><span class="k">' + tr('d.phoneUnv') + '</span>' + esc(p.phone) + ' <em class="mau">' + tr('sample.phone') + '</em></span></div></div>' +
    '<div class="dh">' + tr('d.hours') + ' <em class="mau">' + tr('d.sm') + '</em></div>' + p.hours.map(function (h) { return '<div class="hr"><span>' + esc(h.d) + '</span><b>' + esc(h.t) + '</b></div>'; }).join('') +
    '<div class="dh">' + tr('d.loc') + '</div><div class="mini" id="miniMap"><button class="ml" id="dOnMap">' + ico('map', 16) + tr('d.onmap') + '</button></div>' +
    '<p class="note">' + tr('d.note') + '</p><div style="height:20px"></div></div></div>' +
    '<div class="dbar"><a class="pri" target="_blank" rel="noopener" href="' + dirUrl(p) + '" title="' + esc(tr('d.dirTitle')) + '">' + ico('nav', 19) + tr('directions') + '</a>' + (p.verified === true ? callBtn(p, 'sec2', 19) : '') + '<button class="ter" id="dShare2">' + ico('share', 19) + tr('d.share') + '</button></div>';
  d.hidden = false; d.querySelector('.dscroll').scrollTop = 0;
  $('dBack').onclick = closeDetail;
  $('dFav').onclick = function () { toggleFav(id); };
  $('dShare').onclick = $('dShare2').onclick = function () { share(p); };
  $('dOnMap').onclick = function () { st.cat = 'all'; $('chips').innerHTML = chipsHTML('map'); closeDetail(); setTimeout(function () { go('map'); selectPlace(p.id); }, 80); };
  if (mini) { mini.remove(); mini = null; }
  if (miniIO) { miniIO.disconnect(); miniIO = null; }
  var mel = $('miniMap');
  function buildMini() {
  mini = L.map('miniMap', { zoomControl: false, dragging: false, scrollWheelZoom: false, touchZoom: false, doubleClickZoom: false, boxZoom: false, keyboard: false }).setView([p.lat, p.lon], 15);
  mini.attributionControl.setPrefix('');
  L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 19, attribution: '© OpenStreetMap' }).addTo(mini);
  L.marker([p.lat, p.lon], { icon: pinIcon(p, true), interactive: false, keyboard: false }).addTo(mini);
  }
  if ('IntersectionObserver' in window) {
    miniIO = new IntersectionObserver(function (en) { if (en[0].isIntersecting) { miniIO.disconnect(); miniIO = null; buildMini(); } }, { root: d.querySelector('.dscroll'), rootMargin: '200px' });
    miniIO.observe(mel);
  } else buildMini();
}
/* ---- chia sẻ bằng link ngắn s/<id> (trang tạo bởi tools/links.js) ---- */
function shortUrl(id) { return location.origin + location.pathname.replace(/index\.html$/, '') + 's/' + id; }
function copyText(t, input) {
  var done = function () { toast(tr('share.copied')); };
  var old = function () { input.select(); try { if (document.execCommand('copy')) return done(); } catch (e) {} toast(tr('share.manual')); };
  if (navigator.clipboard) navigator.clipboard.writeText(t).then(done, old); else old();
}
function openShare(id, title, type) {
  closeShare();
  var base = shortUrl('').replace(/s\/$/, ''), url = !id ? base : type === 'post' ? base + '#/community/' + id : shortUrl(id), el = document.createElement('div'), back = document.activeElement;
  el.id = 'sharebox';
  el.innerHTML = '<div class="shbg"></div><div class="shp" role="dialog" aria-modal="true" aria-labelledby="shh"><h3 id="shh">' + tr('share.title') + '</h3><p>' + esc(title) + '</p>' +
    '<input readonly value="' + esc(url) + '" aria-label="' + esc(tr('share.title')) + '">' +
    '<button class="shcopy">' + tr('share.copy') + '</button>' +
    (navigator.share ? '<button class="shmore">' + ico('share', 24) + tr('share.more') + '</button>' : '') +
    '<button class="shx">' + tr('share.close') + '</button></div>';
  el.back = back;
  $('app').appendChild(el);
  var input = el.querySelector('input');
  el.querySelector('.shcopy').onclick = function () { copyText(url, input); GA.event('share', { method: 'copy', content_type: type, item_id: id }); };
  var more = el.querySelector('.shmore');
  if (more) more.onclick = function () { GA.event('share', { method: 'native', content_type: type, item_id: id }); navigator.share({ title: title, url: url }).catch(function () {}); };
  el.querySelector('.shx').onclick = el.querySelector('.shbg').onclick = closeShare;
  el.onkeydown = function (e) { if (e.key === 'Escape') { e.stopPropagation(); closeShare(); } };
  el.querySelector('.shcopy').focus();
}
function closeShare() { var el = $('sharebox'); if (!el) return; el.remove(); if (el.back && el.back.focus) el.back.focus(); }
window.addEventListener('hashchange', closeShare);
function share(p) { openShare(p.id, p.name, 'place'); }
function shareBtn(n) { return '<button class="nshare" data-share="' + n.id + '" aria-label="' + esc(tr('share.item', { x: n.title })) + '">' + ico('share', 24) + '</button>'; }
document.addEventListener('click', function (e) {
  var b = e.target.closest('[data-share]'); if (!b) return;
  var n = NEWS.filter(function (x) { return x.id === b.dataset.share; })[0];
  if (n) openShare(n.id, n.title, 'news');
});

/* ================= tài khoản (đăng nhập Google) ================= */
var PA = window.PQAuth || { enabled: false, user: null }, au = { err: '', msg: '', busy: false };
function curUser() { return window.PQAuth && window.PQAuth.user; }
/* Danh sách đã lưu (địa điểm + bài viết): khách lưu trên máy; đăng nhập thì gộp vào tài khoản */
function favKey() { return 'pq_fav_' + (curUser() ? curUser().uid : 'guest'); }
function lsList(k) { try { var v = JSON.parse(localStorage.getItem(k)); return Array.isArray(v) ? v : []; } catch (e) { return []; } }
function lsSet(k, v) { try { if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
function getFav() { return lsList(favKey()); }
function isFav(id) { return getFav().indexOf(id) > -1; }
var cloudReady = false, syncedUid = null, syncOk = null;
function pushSaved() {
  var u = curUser(); if (!u || !PA.saveSaved) return;
  lsSet('pq_dirty_' + u.uid, 1);
  if (!cloudReady) return;
  PA.saveSaved(u.uid, getFav()).then(function () { lsSet('pq_dirty_' + u.uid, null); setSync(true); }, function () { setSync(false); });
}
function setSync(ok) { if (syncOk === ok) return; syncOk = ok; if (st.tab === 'me') renderAuth(); }
function syncSaved() {
  var u = curUser();
  if (!u) { cloudReady = false; syncedUid = null; syncOk = null; return; }
  if (syncedUid === u.uid) return;
  syncedUid = u.uid; cloudReady = false;
  var merge = function (cloud) {
    if (!curUser() || curUser().uid !== u.uid) return;
    var guest = lsList('pq_fav_guest'), local = lsList('pq_fav_' + u.uid), dirty = lsList('pq_dirty_' + u.uid) !== null && localStorage.getItem('pq_dirty_' + u.uid);
    var all = guest.concat(cloud || local, cloud && dirty ? local : []);
    lsSet('pq_fav_' + u.uid, all.filter(function (x, i) { return all.indexOf(x) === i; }));
    lsSet('pq_fav_guest', null);
    refreshSaved();
    return guest.length || dirty || (!cloud && local.length);
  };
  if (!PA.loadSaved) { merge(null); return setSync(false); }
  PA.loadSaved(u.uid).then(function (cloud) { var need = merge(cloud); cloudReady = true; setSync(true); if (need) pushSaved(); },
    function () { merge(null); syncedUid = null; setSync(false); });
}
function newsBy(id) { return NEWS.filter(function (n) { return n.id === id; })[0]; }
function toggleFav(id) {
  var f = getFav(), i = f.indexOf(id); if (i > -1) f.splice(i, 1); else f.unshift(id);
  lsSet(favKey(), f); pushSaved();
  GA.event(i > -1 ? 'remove_from_wishlist' : 'add_to_wishlist', { place_id: id });
  toast(i > -1 ? tr('fav.rm') : tr('fav.add')); refreshSaved(); return true;
}
function refreshSaved() {
  document.querySelectorAll('[data-save]').forEach(function (b) { var on = isFav(b.dataset.save); b.setAttribute('aria-pressed', on); b.innerHTML = ico('heart', 24, on ? '#1D4ED8' : 'none'); });
  if (st.detail) { var fb = $('dFav'); if (fb) { fb.innerHTML = ico('heart', 22, isFav(st.detail) ? '#1D4ED8' : 'none'); fb.setAttribute('aria-pressed', isFav(st.detail)); } }
  if (st.tab === 'me') renderAuth();
}
function saveBtn(n) { var on = isFav(n.id); return '<button class="nsave" data-save="' + n.id + '" aria-pressed="' + on + '" aria-label="' + esc(tr('fav.item', { x: n.title })) + '">' + ico('heart', 24, on ? '#1D4ED8' : 'none') + '</button>'; }
document.addEventListener('click', function (e) { var b = e.target.closest('[data-save]'); if (b) toggleFav(b.dataset.save); });
function savedHTML() {
  var h = getFav().map(function (id) {
    var p = BY[id], n = p ? null : newsBy(id); if (!p && !n) return '';
    var ph = p || BY[n.img], x = ph && hasPhoto(ph) ? ph.photos[0] : null, name = p ? p.name : n.title;
    return '<div class="fv"><button ' + (p ? 'data-favopen' : 'data-favnews') + '="' + id + '"><span class="fi">' + (x ? '<img src="' + x.t + '" alt="" loading="lazy" decoding="async">' : '') + '</span><span><b>' + esc(name) + '</b><small>' + esc(p ? p.catLabel + ' · ' + p.areaL : kindL(n) + ' · ' + n.src) + '</small></span></button><button class="fvx" data-favrm="' + id + '" aria-label="' + esc(tr('a.unsave', { n: name })) + '">' + ico('close', 16) + '</button></div>';
  }).join('');
  return '<div class="dh" style="margin:6px 0 10px">' + tr('a.savedT') + '</div>' + (h ? '<div class="favl">' + h + '</div>' : '<div class="mecard emp">' + ico('heart', 28) + '<b>' + tr('a.noneT') + '</b><span>' + tr('a.noneD') + '</span><button class="btn2" data-gotab="search">' + tr('a.explore') + '</button></div>');
}
function authErr(e) {
  var c = e && e.code || '';
  if (c === 'auth/popup-closed-by-user' || c === 'auth/cancelled-popup-request' || c === 'auth/user-cancelled') return '';
  var K = { 'auth/popup-blocked': 'err.popup', 'auth/operation-not-supported-in-this-environment': 'err.popup', 'auth/web-storage-unsupported': 'err.popup', 'auth/too-many-requests': 'err.many', 'auth/network-request-failed': 'err.net', 'auth/operation-not-allowed': 'err.op', 'auth/unauthorized-domain': 'err.dom' };
  return tr(K[c] || 'err.gen');
}
function openAuth(msg) {
  au.err = ''; au.busy = false; au.msg = msg || '';
  if (st.tab === 'me') renderAuth(); else go('me');
}
function renderAuth() {
  var b = $('amb'), t = $('amt'), err = au.err ? '<p class="aerr" role="alert">' + esc(au.err) + '</p>' : '', u = curUser();
  if (!u) {
    t.textContent = tr('a.t.in');
    var login = !PA.enabled ? '<div class="mecard" style="margin-top:18px"><p class="amsg" style="margin:0">' + tr('a.maint') + '</p></div>' :
      '<ul class="perks" style="margin-top:22px"><li>' + ico('globe', 18) + tr('a.perk2') + '</li><li>' + ico('user', 18) + tr('a.perk3') + '</li></ul><div class="mecard">' + err +
      '<button class="apri agoo" id="agoogle"' + (au.busy ? ' disabled' : '') + '><i aria-hidden="true">G</i>' + (au.busy ? tr('a.opening') : tr('a.google')) + '</button><p class="note" style="margin:12px 0 0">' + tr('a.gnote') + '</p></div>';
    b.innerHTML = (au.msg ? '<p class="amsg warn">' + esc(au.msg) + '</p>' : '') + savedHTML() + '<p class="note" style="margin:10px 0 0">' + tr('a.guest') + '</p>' + login;
  } else {
    var n = getFav().filter(function (i) { return BY[i] || newsBy(i); }).length;
    t.textContent = tr('a.hello');
    b.innerHTML = '<div class="mecard prof"><span class="av">' + ico('user', 24) + '</span><span><b>' + esc(u.name) + '</b><small>' + esc(u.email) + '</small><small>' + tr('a.saved', { n: n }) + '</small></span></div><div style="height:16px"></div>' + savedHTML() +
      '<button class="asec" id="aout">' + tr('a.out') + '</button><p class="note" style="margin:10px 0 0">' + tr(syncOk === false ? 'a.nosync' : 'a.keep') + '</p>';
  }
}
function updAcctBtn() { var u = curUser(); $('acctl').textContent = tr('nav.me'); $('acct').setAttribute('aria-label', u ? tr('nav.meUser', { p: u.name }) : tr('nav.meIn')); }
document.addEventListener('pqauth', function () { PA = window.PQAuth; updAcctBtn(); syncSaved(); refreshSaved(); if (st.tab === 'community' && !st.detail) window.PQCommunity.render(); });
window.PQ = { tr: function (k, o) { return tr(k, o); }, esc: esc, ico: ico, toast: toast, openShare: openShare, signIn: function () { openAuth(''); }, user: curUser, places: P, byId: BY, go: go };
function signIn() {
  var job = PA.signIn(window.I18N.lang);
  au.busy = true; au.err = ''; renderAuth();
  job.then(function () { au.busy = false; au.msg = ''; renderAuth(); toast(tr('a.ok')); GA.event('login', { method: 'google' }); },
    function (e) { au.busy = false; au.err = authErr(e); renderAuth(); });
}
$('amb').addEventListener('click', function (e) {
  var t;
  if (e.target.closest('#agoogle')) return signIn();
  if (e.target.closest('#aout')) return PA.signOut().then(function () { au.msg = ''; renderAuth(); toast(tr('a.outok')); });
  if ((t = e.target.closest('[data-favrm]'))) return toggleFav(t.dataset.favrm);
  if ((t = e.target.closest('[data-favnews]'))) { location.hash = '#/news/' + t.dataset.favnews; return; }
  if ((t = e.target.closest('[data-gotab]'))) return go(t.dataset.gotab);
  if ((t = e.target.closest('[data-favopen]'))) { openPlace(t.dataset.favopen); }
});

/* ================= drawer menu ================= */
function closeMenu() { var el = $('drawer'); if (!el) return; el.remove(); if (el.back && el.back.isConnected) el.back.focus(); }
function openMenu() {
  closeMenu();
  var u = curUser(), el = document.createElement('div'), back = document.activeElement;
  var n = getFav().filter(function (i) { return BY[i] || newsBy(i); }).length;
  var row = function (attr, icon, label, extra) { return '<button class="drow" ' + attr + '>' + ico(icon, 30) + '<span>' + label + '</span>' + (extra ? '<em>' + extra + '</em>' : '') + '</button>'; };
  el.id = 'drawer';
  el.innerHTML = '<div class="drbg" data-mclose></div><aside class="drp" role="dialog" aria-modal="true" aria-label="' + esc(tr('menu.open')) + '">' +
    '<div class="drhd"><span class="drlogo">' + ico('wave', 34) + '</span><b>' + tr('brand') + '</b><i class="holly">' + ico('holly', 44) + '</i><button class="drx" data-mclose aria-label="' + esc(tr('share.close')) + '">' + ico('close', 18) + '</button>' +
    '<button class="dracc" data-mgo="me">' + ico('user', 30) + '<span><b>' + esc(u ? u.name : tr('a.google')) + '</b><small>' + esc(u ? u.email : tr('menu.guest')) + '</small></span></button></div>' +
    '<div class="drbody nb"><h3>' + tr('menu.explore') + '</h3><div class="drcats">' + CATS.slice(1).map(function (c) { return '<button data-mcat="' + c.id + '">' + ico(c.ic, 34) + '<span>' + c.label + '</span></button>'; }).join('') + '</div>' +
    '<h3>' + tr('menu.discover') + '</h3>' + row('data-mgo="community"', 'chat', tr('nav.community')) + row('data-mgo="news"', 'flame', tr('home.news')) + row('data-mgo="me"', 'bookmark', tr('a.savedT'), n || '') +
    '<h3>' + tr('menu.pref') + '</h3><div class="drlang" role="group" aria-label="' + esc(tr('lang.switch')) + '">' + I.LANGS.map(function (l) { return '<button data-mlang="' + l.id + '" class="' + (l.id === I.lang ? 'on' : '') + '" aria-pressed="' + (l.id === I.lang) + '" lang="' + l.id + '"><span aria-hidden="true">' + l.flag + '</span>' + l.name + '</button>'; }).join('') + '</div>' +
    row('data-mshare', 'gift', tr('menu.share')) + row('data-mpriv', 'shield', tr('priv.sum')) + (u ? row('data-mout', 'logout', tr('a.out')) : '') + '</div></aside>';
  el.back = back;
  el.onkeydown = function (e) { if (e.key === 'Escape') { e.stopPropagation(); closeMenu(); } };
  el.onclick = function (e) {
    var t;
    if (e.target.closest('[data-mclose]')) return closeMenu();
    if ((t = e.target.closest('[data-mlang]'))) { setLang(t.dataset.mlang); return openMenu(); }
    if ((t = e.target.closest('button'))) {
      closeMenu();
      if (t.dataset.mcat) openMapCat(t.dataset.mcat);
      else if (t.dataset.mgo) go(t.dataset.mgo);
      else if (t.hasAttribute('data-mshare')) openShare('', tr('brand.name'), 'app');
      else if (t.hasAttribute('data-mpriv')) { go('me'); setTimeout(function () { var d = document.querySelector('details.priv'); if (d) { d.open = true; d.scrollIntoView(); } }, 80); }
      else if (t.hasAttribute('data-mout')) PA.signOut().then(function () { toast(tr('a.outok')); });
    }
  };
  $('app').appendChild(el);
  el.querySelector('.drx').focus();
}
document.addEventListener('click', function (e) { if (e.target.closest('[data-menu]')) openMenu(); });
window.addEventListener('hashchange', closeMenu);

/* ================= điều hướng ================= */
function go(tab) { location.hash = tab === 'home' ? '#/' : '#/' + tab; }
document.querySelectorAll('#nav button[data-tab]').forEach(function (b) { b.onclick = function () { st.pushed = false; if (b.dataset.tab === 'home') { st.homeReset = true; if (st.tab === 'home' && !st.detail) { toTop($('v-home')); st.homeReset = false; } } go(b.dataset.tab); }; });
$('goSearch').onclick = function () { go('search'); };
document.addEventListener('click', function (e) { var b = e.target.closest('[data-open]'); if (b && !$('sbody').contains(b) && !$('hbody').contains(b)) openPlace(b.dataset.open); });

function route() {
  var h = location.hash.replace(/^#\/?/, ''), m = h.match(/^place\/(\w+)/);
  if (m && BY[m[1]]) { renderDetail(m[1]); st.detail = m[1]; document.title = BY[m[1]].name + ' – ' + tr('brand.name'); GA.page('place/' + m[1], BY[m[1]]._vi.name); return; }
  st.detail = null; $('detail').hidden = true;
  var nm = h.match(/^news\/(\w+)/); nfocus = nm ? nm[1] : null; if (nm) { h = 'news'; ntab = 'all'; }
  if (st.tab === 'home') st.homeY = $('v-home').scrollTop;
  var cm = h.match(/^community(?:\/([\w-]+))?$/); if (cm) h = 'community';
  st.tab = h === 'search' || h === 'news' || h === 'map' || h === 'me' || h === 'community' ? h : 'home';
  ['map', 'search', 'home', 'news', 'me', 'community'].forEach(function (t) { $('v-' + t).hidden = t !== st.tab; });
  if (st.tab === 'community') window.PQCommunity.show(cm[1]);
  document.querySelectorAll('#nav button[data-tab]').forEach(function (b) { var on = b.dataset.tab === (st.tab === 'news' ? 'home' : st.tab); b.classList.toggle('on', on); if (on) b.setAttribute('aria-current', 'page'); else b.removeAttribute('aria-current'); });
  if (st.tab === 'map') { map.invalidateSize(); renderNear(); }
  if (st.tab === 'me') { renderAuth(); $('v-me').scrollTop = 0; }
  if (st.tab === 'home') $('v-home').scrollTop = st.homeReset ? 0 : (st.homeY || 0);
  st.homeReset = false;
  if (st.tab === 'news') { renderNews(); $('v-news').scrollTop = 0; }
  if (st.tab === 'search') { renderSearch(); setTimeout(function () { if (!st.q) $('q').focus(); }, 50); }
  document.title = tr('brand.name') + ' – ' + tr('doc.' + st.tab);
  GA.page(st.tab === 'home' ? '' : st.tab, document.title);
}
window.addEventListener('hashchange', route);

/* ================= ngôn ngữ ================= */
function langBtn() { return '<label class="langbtn"><select id="langsel" aria-label="' + esc(tr('lang.switch')) + '">' + I.LANGS.map(function (l) { return '<option value="' + l.id + '"' + (l.id === I.lang ? ' selected' : '') + '>' + l.flag + ' ' + l.name + '</option>'; }).join('') + '</select></label>'; }
function langSeg() { var el = $('langseg'); el.innerHTML = I.LANGS.map(function (l) { return '<button data-setlang="' + l.id + '" class="' + (l.id === I.lang ? 'on' : '') + '" aria-pressed="' + (l.id === I.lang) + '" lang="' + l.id + '"><span aria-hidden="true">' + l.flag + '</span>' + l.name + '</button>'; }).join(''); }
function applyStatic() {
  document.querySelectorAll('[data-t]').forEach(function (el) { el.textContent = tr(el.dataset.t); });
  document.querySelectorAll('[data-th]').forEach(function (el) { el.innerHTML = tr(el.dataset.th); });
  document.querySelectorAll('[data-tph]').forEach(function (el) { el.placeholder = tr(el.dataset.tph); });
  document.querySelectorAll('[data-ta]').forEach(function (el) { el.setAttribute('aria-label', tr(el.dataset.ta)); });
  if (!st.detail) document.title = tr('doc.title');
  var md = document.querySelector('meta[name=description]'); if (md) md.content = tr('doc.desc');
  [['og:title', 'doc.title'], ['og:description', 'doc.desc']].forEach(function (x) { var m = document.querySelector('meta[property="' + x[0] + '"]'); if (m) m.content = tr(x[1]); });
  langSeg();
}
function setLang(l) {
  if (l === I.lang) return; I.set(l); GA.event('change_language', { language: l }); relocalize(); applyStatic();
  $('chips').innerHTML = chipsHTML('map'); $('schips').innerHTML = chipsHTML('s');
  drawMarkers(); renderNear(); renderSheet(); renderHome(); updAcctBtn(); window.PQCommunity.reset(); route();
  if (st.tab === 'search') renderSearch();
  toast(tr('lang.cur', { n: I.LANGS.filter(function (x) { return x.id === l; })[0].name }));
}
function cycleLang() { var L = I.LANGS.map(function (l) { return l.id; }); setLang(L[(L.indexOf(I.lang) + 1) % L.length]); }
$('hbody').addEventListener('change', function (e) { if (e.target.id === 'langsel') setLang(e.target.value); });
$('langseg').onclick = function (e) { var b = e.target.closest('[data-setlang]'); if (b) setLang(b.dataset.setlang); };

/* ================= khởi tạo ================= */
applyStatic();
document.querySelectorAll('[data-i]').forEach(function (el) { el.innerHTML = ico(el.dataset.i, +el.dataset.s || 20); });
$('logo').innerHTML = ico('wave', 15);
$('chips').innerHTML = chipsHTML('map'); $('schips').innerHTML = chipsHTML('s');
drawMarkers(); applySheet(); renderNear(); renderHome(); route(); updAcctBtn();
if (location.hash.indexOf('#/place/') === 0) { st.tab = 'map'; ['search', 'home', 'news', 'me', 'community'].forEach(function (t) { $('v-' + t).hidden = true; }); $('v-map').hidden = false; }
})();
