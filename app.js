(function () {
'use strict';

/* ================= dữ liệu & tiện ích ================= */
var P = window.PLACES, BY = {};
P.forEach(function (p, i) { p.idx = i; BY[p.id] = p; });

var CATS = [
  { id: 'all', label: 'Tất cả', one: 'Địa điểm', ic: 'pin' }, { id: 'hotel', label: 'Khách sạn', one: 'Khách sạn', ic: 'bed' },
  { id: 'food', label: 'Nhà hàng', one: 'Nhà hàng', ic: 'fork' }, { id: 'cafe', label: 'Cà phê', one: 'Cà phê', ic: 'cup' },
  { id: 'fun', label: 'Vui chơi', one: 'Vui chơi', ic: 'star' }, { id: 'beach', label: 'Bãi biển', one: 'Bãi biển', ic: 'umb' },
  { id: 'rent', label: 'Thuê xe', one: 'Thuê xe', ic: 'bike' }, { id: 'util', label: 'Tiện ích', one: 'Tiện ích', ic: 'grid' }
];
var CM = {}; CATS.forEach(function (c) { CM[c.id] = c; });
P.forEach(function (p) { p.catLabel = CM[p.cat].one; });

var IC = {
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
function ico(n, s, extra) {
  return '<svg width="' + s + '" height="' + s + '" viewBox="0 0 24 24" fill="' + (extra || 'none') + '" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' + IC[n] + '"/></svg>';
}
function esc(t) { return String(t == null ? '' : t).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
function $(id) { return document.getElementById(id); }
function norm(t) { return String(t || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd'); }
/* rating/reviews hiện là dữ liệu mẫu: chỉ hiển thị khi p.ratingVerified === true */
function hasRate(p) { return !!(p.rating && p.ratingVerified === true); }
function areaTag(p) { return p.photos && p.photos[0] && p.photos[0].area ? 'Ảnh khu vực' : ''; }
function fmtR(r) { return r.toFixed(1).replace('.', ','); }
function star(s) { return ico('star', s, '#F59E0B').replace('stroke="currentColor"', 'stroke="#F59E0B"'); }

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
  return '<div class="' + (cls || 'im') + '" style="background:' + art({ cat: p.cat, idx: p.idx, photos: [] }) + '">' + (x ? '<img src="' + x.t + '" alt="' + esc(p.name) + (x.area ? ' (ảnh khu vực)' : '') + '" loading="lazy" decoding="async">' : '') + '</div>';
}
function hasPhoto(p) { return !!(p.photos && p.photos.length); }

/* vị trí: mặc định trung tâm Dương Đông, chỉ xin quyền khi người dùng bấm nút định vị */
var me = { lat: 10.2145, lon: 103.9625, real: false };
function km(p) {
  var r = Math.PI / 180, dLa = (p.lat - me.lat) * r, dLo = (p.lon - me.lon) * r;
  var a = Math.pow(Math.sin(dLa / 2), 2) + Math.cos(me.lat * r) * Math.cos(p.lat * r) * Math.pow(Math.sin(dLo / 2), 2);
  return 2 * 6371 * Math.asin(Math.sqrt(a));
}
function kmTxt(d) { return d < 1 ? Math.round(d * 10) * 100 + ' m' : d.toFixed(1).replace('.', ',') + ' km'; }
function fromTxt() { return me.real ? 'từ vị trí của bạn' : 'từ trung tâm Dương Đông'; }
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
      var cm = L.marker([lat, lon], { icon: L.divIcon({ className: 'pinwrap', iconSize: [0, 0], html: '<div class="cl">' + c.m.length + '</div>' }), title: c.m.length + ' địa điểm' });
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
  if (!navigator.geolocation) { toast('Trình duyệt không hỗ trợ định vị'); return; }
  navigator.geolocation.getCurrentPosition(function (pos) {
    me = { lat: pos.coords.latitude, lon: pos.coords.longitude, real: true };
    var inIsland = me.lat > 9.8 && me.lat < 10.5 && me.lon > 103.7 && me.lon < 104.2;
    if (meMarker) map.removeLayer(meMarker);
    meMarker = L.marker([me.lat, me.lon], { icon: L.divIcon({ className: 'pinwrap', iconSize: [0, 0], html: '<div class="me"></div>' }), interactive: false, keyboard: false }).addTo(map);
    if (inIsland) map.flyTo([me.lat, me.lon], 15, { duration: .6 }); else toast('Bạn đang ngoài đảo Phú Quốc, khoảng cách tính từ vị trí hiện tại của bạn');
    refreshDistances();
  }, function () { toast('Chưa có quyền vị trí, đang dùng trung tâm Dương Đông'); }, { enableHighAccuracy: true, timeout: 10000 });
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
    '<div class="rate">' + (hasRate(p) ? star(14) + '<b>' + fmtR(p.rating) + '</b><span class="sub">(' + p.reviews.toLocaleString('vi-VN') + ')</span><span class="sub">·</span>' : '') + '<span class="sub">' + kmTxt(km(p)) + ' ' + fromTxt() + '</span></div></div></div>' +
    '<button class="btn" id="sMore">Xem chi tiết ' + ico('next', 18) + '</button>' +
    '<div style="margin-top:12px"><div class="irow">' + ico('phone', 18) + '<span style="color:var(--p)">' + esc(p.phone) + ' <em class="mau">(số mẫu)</em></span></div><div class="irow">' + ico('clock', 18) + 'Giờ tham khảo · ' + esc(p.hours[0].t) + ' <em class="mau">(giờ mẫu)</em></div></div>' +
    '<div class="acts">' + callBtn(p, 'abtn', 18) + '<a class="abtn" target="_blank" rel="noopener" href="' + dirUrl(p) + '">' + ico('nav', 18) + 'Chỉ đường</a></div>';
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
  el.innerHTML = '<h2>' + (me.real ? 'Gần bạn' : 'Quanh trung tâm Dương Đông') + ' · ' + (st.cat === 'all' ? 'Mọi danh mục' : CM[st.cat].label) + '</h2><div class="row nb">' + l.map(function (x) {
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
var SUG = [['Bãi Sao', 'b1'], ['Hải sản', 'f5'], ['Thuê xe máy', 'r1'], ['Resort ven biển', 'h1'], ['Cáp treo Hòn Thơm', 'v3'], ['Chợ đêm', 'f3']];
function filterSummary(l) {
  var parts = [];
  if (st.q.trim()) parts.push('“' + esc(st.q.trim()) + '”');
  if (st.cat !== 'all') parts.push(esc(CM[st.cat].label));
  if (st.dist > 0) parts.push('Trong ' + ['', '1 km', '3 km', '5 km', '10 km'][st.dist]);
  return '<div class="fsum"><span><b>' + l + ' kết quả</b> · ' + parts.join(' · ') + '</span><button id="sReset">Xoá bộ lọc</button></div>';
}
function renderSearch() {
  var nq = norm(st.q.trim()), dl = [0, 1, 3, 5, 10][st.dist];
  var show = !!nq || st.cat !== 'all' || st.dist > 0, b = $('sbody');
  $('sdist').innerHTML = ['Mọi nơi', '< 1 km', '< 3 km', '< 5 km', '< 10 km'].map(function (t, i) { return '<button data-d="' + i + '" class="' + (st.dist === i ? 'on' : '') + '" aria-pressed="' + (st.dist === i) + '">' + t + '</button>'; }).join('');
  $('qclear').hidden = !st.q;
  if (show) {
    var l = P.filter(function (p) { return (st.cat === 'all' || p.cat === st.cat) && (!nq || norm(p.name + ' ' + p.sub + ' ' + p.addr + ' ' + p.catLabel + ' ' + p.area).indexOf(nq) >= 0); }).map(card).filter(function (x) { return !dl || x.d <= dl; }).sort(function (a, b) { return a.d - b.d; });
    b.innerHTML = filterSummary(l.length) + '<div class="rh"><span>Sắp xếp: gần nhất · ' + fromTxt() + '</span></div>' +
      (l.length ? '<div class="res">' + l.map(resultHTML).join('') + '</div>' : '<div class="empty">' + ico('search', 30) + '<b>Chưa có địa điểm phù hợp</b>Thử tìm “hải sản”, “Bãi Sao” hoặc nới rộng khoảng cách.<br><button class="btn2" id="sReset2">Xoá bộ lọc</button></div>');
  } else {
    var rec = getRec();
    b.innerHTML = (rec.length ? '<div class="sec"><b>Đã xem gần đây</b><button id="recClear">Xoá tất cả</button></div><div class="rec">' + rec.map(function (t, i) {
      return '<div><button class="go" data-q="' + esc(t) + '">' + ico('clock', 18) + esc(t) + '</button><button class="del" data-del="' + i + '" aria-label="Xoá ' + esc(t) + ' khỏi danh sách">' + ico('close', 16) + '</button></div>';
    }).join('') + '</div>' : '') +
      '<div class="h2">Gợi ý để bắt đầu</div><div class="sug2">' + SUG.map(function (s) { var p = BY[s[1]]; return '<button data-q="' + s[0] + '">' + (p ? im(p, 'sim') : '') + '<span>' + s[0] + '</span></button>'; }).join('') + '</div>' +
      '<div class="h2">Danh mục</div><div class="pop">' + CATS.slice(1).map(function (c) { return '<button data-pcat="' + c.id + '"><span class="ic">' + ico(c.ic, 20) + '</span>' + c.label + '</button>'; }).join('') + '</div>';
  }
}
function resetSearch() { st.q = ''; $('q').value = ''; st.dist = 0; setCat('all'); }
$('q').addEventListener('input', function (e) { st.q = e.target.value; renderSearch(); });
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
function fmtD(d) { return d ? d.split('-').reverse().join('/') : ''; }
function toTop(el) { if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) { el.scrollTop = 0; return; } var y0 = el.scrollTop, t0 = performance.now(); (function f(t) { var k = Math.min(1, (t - t0) / 280); el.scrollTop = y0 * (1 - k * (2 - k)); if (k < 1) requestAnimationFrame(f); })(t0); }
function callBtn(p, cls, sz) {
  if (p.verified === true) return '<a class="' + cls + '" href="tel:' + p.phone.replace(/\s/g, '') + '">' + ico('phone', sz) + 'Gọi điện</a>';
  return '<button class="' + cls + ' demo-call" data-demo-call="1" aria-label="Số liên hệ mẫu, chưa xác minh">' + ico('phone', sz) + 'Liên hệ (mẫu)</button>';
}
document.addEventListener('click', function (e) { if (e.target.closest('[data-demo-call]')) toast('Số điện thoại là dữ liệu mẫu, chưa xác minh nên chưa thể gọi.'); });
function kind(n) { if (n.type === 'news') return 'Tin tức'; return n.tag === 'Lịch trình' ? 'Lịch trình' : 'Cẩm nang'; }
function metaTxt(n) { return esc(n.src) + ' · ' + (n.date ? fmtD(n.date) : 'Chưa rõ ngày đăng') + ' · ' + (n.lang === 'en' ? 'Tiếng Anh' : 'Tiếng Việt'); }
function timg(x, alt) { return '<img src="' + x.t + '" alt="' + esc(alt) + '" loading="lazy" decoding="async" width="500" height="334">'; }
function newsThumb(n) {
  var p = BY[n.img], x = p && p.photos && p.photos[0];
  if (!x) return '<div class="th"></div>';
  return '<div class="th">' + timg(x, 'Ảnh minh họa: ' + p.name) + '<span class="cr">Ảnh minh họa: ' + esc(x.by) + ' · ' + esc(x.lic) + '</span></div>';
}
function newsRow(n, sum) {
  var p = BY[n.img], x = p && p.photos && p.photos[0];
  return '<a class="nr" href="' + esc(n.url) + '" target="_blank" rel="noopener noreferrer"><span class="nth">' + (x ? timg(x, 'Ảnh minh họa: ' + p.name) : '') + '</span><span class="nb2"><span class="tg">' + esc(kind(n)) + '</span><b>' + esc(n.title) + '</b>' + (sum && n.sum ? '<span class="nsum">' + esc(n.sum) + '</span>' : '') + '<small>' + metaTxt(n) + ' ↗</small>' + (x ? '<small class="cr2">Ảnh minh họa: ' + esc(x.by) + ' · ' + esc(x.lic) + '</small>' : '') + '</span></a>';
}
function newsCard(n, h, lead) {
  return '<a class="nw ' + n.type + (h ? ' h' : '') + (lead ? ' lead' : '') + '" href="' + esc(n.url) + '" target="_blank" rel="noopener noreferrer">' + newsThumb(n) + '<div class="bd"><span class="tg">' + esc(kind(n)) + '</span><b class="tt">' + esc(n.title) + '</b>' +
    (n.sum && !h ? '<p class="sm">' + esc(n.sum) + '</p>' : '') +
    '<div class="ft"><span>' + esc(n.src) + '</span><span>· ' + (n.date ? fmtD(n.date) : 'Chưa rõ ngày đăng') + '</span><i>' + (n.lang === 'en' ? 'Tiếng Anh' : 'Tiếng Việt') + '</i><span>↗</span></div></div></a>';
}
var ntab = 'all';
function renderNews() {
  var T = [['all', 'Tất cả'], ['Tin tức', 'Tin tức'], ['Cẩm nang', 'Cẩm nang'], ['Lịch trình', 'Lịch trình']];
  $('ntabs').innerHTML = T.map(function (t) { return '<button class="chip2' + (ntab === t[0] ? ' on' : '') + '" data-nt="' + t[0] + '" aria-pressed="' + (ntab === t[0]) + '">' + t[1] + '</button>'; }).join('');
  var l = NEWS.filter(function (n) { return ntab === 'all' || kind(n) === ntab; }).sort(function (a, b) { return (b.date || '0').localeCompare(a.date || '0'); });
  var latest = NEWS.map(function (n) { return n.date || ''; }).sort().pop();
  $('nsub').textContent = 'Tin báo chí và cẩm nang du lịch Phú Quốc. Tin mới nhất trong kho: ' + fmtD(latest) + '. Ảnh đi kèm chỉ mang tính minh họa. Giá, giờ và lịch trình có thể đã thay đổi, hãy kiểm tra ở bài gốc.';
  $('nbody').innerHTML = (l.length ? newsCard(l[0], false, true) : '') + '<div class="nrows">' + l.slice(1).map(function (n) { return newsRow(n, true); }).join('') + '</div><p class="note">Nội dung thuộc về các trang báo và đơn vị đã nêu. Ứng dụng chỉ dẫn link, không sao chép bài viết.</p>';
}
$('ntabs').onclick = function (e) { var t = e.target.closest('[data-nt]'); if (t) { ntab = t.dataset.nt; renderNews(); } };
$('newsBack').onclick = function () { go('home'); };

/* ================= trang chủ ================= */
var AREAS = [['Bắc đảo', 'v1', 'Giải trí, resort, biển'], ['Dương Đông', 'f3', 'Chợ đêm, cầu tàu, sân bay'], ['Hàm Ninh', 'f5', 'Làng chài, hải sản'], ['Bãi Trường', 'b3', 'Bãi dài, resort ven biển'], ['An Thới', 'b1', 'Nam đảo, cảng, bãi Sao']];
var ITIN = [['Một ngày ở Nam đảo', 'Biển, cáp treo, lịch sử', ['b1', 'v3', 'v5']], ['Hoàng hôn Dương Đông', 'Chiều tối quanh trung tâm', ['c2', 'v4', 'f3']], ['Buổi sáng ở Hàm Ninh', 'Cà phê và hải sản làng chài', ['c4', 'f5']]];
var HOME = { places: ['b1', 'v1', 'v3'], news: 'n1', guides: ['g1', 'g3'] };
function timg2(x) { return '<img src="' + x.u + '" alt="" loading="lazy" decoding="async" width="960" height="640">'; }
function short(t) { var s = (t || '').split(/(?<=[.!])\s/)[0]; return s.length > 90 ? s.slice(0, 87).replace(/\s\S*$/, '') + '…' : s; }
function pl(ids) { return ids.map(function (i) { return BY[i]; }).filter(Boolean); }
function cnt(f) { return P.filter(f).length; }
function ph(p, w) { var x = hasPhoto(p) && p.photos[0]; return x ? "url('" + (w === 'u' ? x.u : x.t) + "')" : 'none'; }
function openMapCat(cat) {
  st.sel = null; st.sheet = 'hidden'; setCat(cat); go('map'); toast('Đang lọc: ' + CM[cat].label);
  setTimeout(function () { applySheet(); renderNear(); var l = P.filter(function (p) { return p.cat === cat; }); if (l.length > 1) map.flyToBounds(L.latLngBounds(l.map(function (p) { return [p.lat, p.lon]; })), { paddingTopLeft: [30, 170], paddingBottomRight: [30, 200], maxZoom: 14, duration: .6 }); drawMarkers(); }, 60);
}
function openMapArea(name) {
  var l = P.filter(function (p) { return p.area === name; });
  st.sel = null; st.sheet = 'hidden'; setCat('all'); go('map'); toast('Khu vực: ' + name);
  setTimeout(function () { applySheet(); renderNear(); if (l.length > 1) map.flyToBounds(L.latLngBounds(l.map(function (p) { return [p.lat, p.lon]; })), { paddingTopLeft: [30, 170], paddingBottomRight: [30, 200], maxZoom: 15, duration: .6 }); else if (l.length) flyToOffset(l[0].lat, l[0].lon, 14, 0); drawMarkers(); }, 60);
}
function renderHome() {
  var hero = BY.b1, hx = hero.photos[0];
  var feat = pl(HOME.places);
  var news = NEWS.filter(function (n) { return n.id === HOME.news; })[0];
  var smalls = HOME.guides.map(function (i) { return NEWS.filter(function (n) { return n.id === i; })[0]; });
  var QC = [['hotel', 'Lưu trú', 'bed'], ['food', 'Ăn uống', 'fork'], ['beach', 'Bãi biển', 'umb'], ['fun', 'Vui chơi', 'star']];
  var NEED = [['cat', 'cafe', 'Cà phê', 'c2'], ['cat', 'rent', 'Thuê xe', 'r1'], ['cat', 'util', 'Tiện ích', 'u1'], ['area', 'Dương Đông', 'Khu trung tâm', 'f3']];
  $('hbody').innerHTML =
    '<header class="hhd"><div class="brand2"><span class="logo">' + ico('wave', 15) + '</span><b>KHÁM PHÁ PHÚ QUỐC</b></div></header>' +
    '<section class="hero"><img class="hbg" src="' + hx.u + '" alt="Bãi Sao, Phú Quốc" fetchpriority="high" decoding="async"><div class="hshade"></div><h1>Khám phá<br>Phú Quốc</h1><p>Đi đâu, ăn gì, chơi gì tại đảo ngọc?</p>' +
    '<button class="hsearch" data-go="search" aria-label="Mở tìm kiếm">' + ico('search', 20) + '<span>Tìm khách sạn, nhà hàng, bãi biển…</span></button>' +
    '<button class="hmap" data-go="map">' + ico('map', 16) + 'Khám phá trên bản đồ<span aria-hidden="true">→</span></button>' +
    '<span class="hcr">Ảnh: ' + esc(hx.by) + ' · ' + esc(hx.lic) + '</span></section>' +
    '<div class="qcs">' + QC.map(function (q) { return '<button data-mapcat="' + q[0] + '"><span class="qi">' + ico(q[2], 22) + '</span>' + q[1] + '</button>'; }).join('') + '</div>' +
    '<div class="hsec"><h2>Điểm đến nổi bật</h2><button data-go="search">Xem tất cả</button></div>' +
    '<div class="hs nb">' + feat.map(function (p) { return '<button class="fp" data-open="' + p.id + '">' + (hasPhoto(p) ? timg2(p.photos[0]) : '') + '<span class="bchip">' + esc(p.catLabel) + ' · ' + esc(p.area) + '</span>' + (areaTag(p) ? '<span class="atag a2">' + areaTag(p) + '</span>' : '') + '<span class="t"><b>' + esc(p.name) + '</b><small>' + esc(short(p.desc)) + '</small></span></button>'; }).join('') + '</div>' +
    '<div class="hsec"><div><h2>Chọn một góc đảo</h2><p class="hsub">Xem địa điểm theo khu vực</p></div></div>' +
    '<div class="hs nb">' + AREAS.map(function (r) { var pp = BY[r[1]], c = cnt(function (p) { return p.area === r[0]; }); return '<button class="ar" data-maparea="' + r[0] + '">' + (hasPhoto(pp) ? timg(pp.photos[0], '') : '') + '<span class="t"><b>' + r[0] + '</b><small>' + r[2] + ' · ' + c + ' nơi</small></span></button>'; }).join('') + '</div>' +
    '<div class="hsec"><div><h2>Lịch trình gợi ý</h2><p class="hsub">Cách ghép địa điểm theo khu vực, chưa tính giờ mở cửa và thời gian di chuyển</p></div></div>' +
    '<div class="itin">' + ITIN.map(function (t) { return '<div class="it"><b>' + t[0] + '</b><small>' + t[1] + '</small><ol>' + t[2].map(function (id) { var p = BY[id]; return '<li><button data-open="' + id + '">' + esc(p.name) + '<span>' + esc(p.catLabel) + '</span></button></li>'; }).join('') + '</ol></div>'; }).join('') + '</div>' +
    '<div class="hsec"><h2>Tin tức &amp; cẩm nang</h2><button data-go="news">Xem tất cả</button></div>' +
    '<div class="hnews">' + newsCard(news, false, true) + smalls.map(function (n) { return newsRow(n); }).join('') + '</div>' +
    '<div class="hsec"><div><h2>Khám phá thêm</h2><p class="hsub">Dịch vụ tiện ích và khu vực khác</p></div></div>' +
    '<div class="g2 need">' + NEED.map(function (n) {
      var area = n[0] === 'area', cat = area ? null : n[1], pp = BY[n[3]], c = area ? cnt(function (p) { return p.area === n[1]; }) : cnt(function (p) { return p.cat === cat; });
      return '<button class="nd" ' + (area ? 'data-maparea="' + n[1] + '"' : 'data-mapcat="' + cat + '"') + '>' + (hasPhoto(pp) ? timg(pp.photos[0], '') : '') + '<span class="t"><b>' + (area ? n[1] : n[2]) + '</b><small>' + (area ? n[2] : '') + (area ? ' · ' : '') + c + ' nơi</small></span></button>';
    }).join('') + '</div>' +
    '<footer class="hft"><b>Khám phá Phú Quốc</b><p>Bản đồ số dịch vụ Đặc khu Phú Quốc: tra cứu địa điểm, tìm đường và đọc tin về đảo ngọc.</p>' +
    '<p>Nguồn dữ liệu: bản đồ © <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a>; ảnh từ Wikimedia Commons và Flickr theo giấy phép mở (ghi tác giả ở từng ảnh); bài viết thuộc các trang báo nêu tên. Thông tin liên hệ, giá và giờ mở cửa là dữ liệu mẫu, vui lòng xác nhận trước khi đến.</p>' +
    '<p>Quyền riêng tư: chỉ dùng số điện thoại để đăng nhập và lưu địa điểm yêu thích; vị trí chỉ được hỏi khi bạn bấm nút định vị.</p></footer>';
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
  var area = p.photos[0].area ? 'Ảnh chụp khu vực lân cận (chưa có ảnh riêng của địa điểm). ' : '';
  return '<p class="note" style="padding:0 16px">' + area + 'Ảnh: ' + p.photos.map(function (x, i) { var f = x.src.indexOf('flickr') > -1 ? 'Flickr' : 'Wikimedia Commons'; return '<a href="' + x.src + '" target="_blank" rel="noopener" style="text-decoration:underline">' + (i + 1) + '. ' + esc(x.by) + ' (' + esc(x.lic) + ', ' + f + ')</a>'; }).join('; ') + '.</p>';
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
    '<button class="rb" style="left:16px" id="dBack" aria-label="Quay lại">' + ico('back', 22) + '</button><button class="rb" style="right:68px" id="dFav" aria-label="Lưu địa điểm" aria-pressed="' + isFav(id) + '">' + ico('heart', 22, isFav(id) ? '#E66A4E' : 'none') + '</button><button class="rb" style="right:16px" id="dShare" aria-label="Chia sẻ">' + ico('share', 20) + '</button>' +
    '<div class="ttl"><div class="kick">' + esc(p.catLabel) + ' · ' + esc(p.area) + '</div><h1>' + esc(p.name) + '</h1></div>' +
    '<span class="cnt">' + (ph.length ? (ph[0].area ? 'Ảnh khu vực' : 'Ảnh thật') + ' · ' + ph.length + ' ảnh' + (ph.filter(function (x) { return x.area; }).length && !ph[0].area ? ' (có ảnh khu vực)' : '') : '') + '</span></div>' +
    '<div class="dbody"><div class="facts"><div class="fact ok"><small>Khoảng cách</small><b>' + kmTxt(km(p)) + '</b><i>' + (me.real ? 'tính từ vị trí bạn' : 'tính từ Dương Đông') + '</i></div>' +
    '<div class="fact smp"><small>Giá tham khảo</small><b>' + esc(p.price) + '</b><i>mẫu · chưa xác minh</i></div>' +
    '<div class="fact smp"><small>Giờ tham khảo</small><b>' + esc(today) + '</b><i>mẫu · chưa xác minh</i></div></div>' +
    '<span class="demo">Dữ liệu mẫu · chưa xác minh</span>' +
    '<div class="dh">Giới thiệu</div><p style="margin:0">' + esc(p.desc) + '</p>' +
    (hasRate(p) ? '<div class="rate" style="margin-top:10px">' + star(16) + '<b>' + fmtR(p.rating) + '</b><span class="sub">(' + p.reviews.toLocaleString('vi-VN') + ' đánh giá)</span></div>' : '') + '</div>' +
    (ph.length ? '<div class="dh pad">Hình ảnh</div><div class="gal' + gcls + '">' + (gal.length >= 2 ? gal : gal).map(function (x, k) { return '<span class="gi"><img src="' + (k === 0 && gal.length >= 2 ? x.u : x.t) + '" alt="' + esc(p.name) + (x.area ? ' (ảnh khu vực)' : '') + ' – ảnh ' + (k + 2) + '" loading="lazy" decoding="async">' + (x.area ? '<span class="atag a2">Ảnh khu vực</span>' : '') + '</span>'; }).join('') + '</div>' + credits(p) : '') +
    '<div style="padding:0 16px"><div class="dh">Thông tin liên hệ</div><div class="info">' +
    '<div class="row">' + ico('pin', 18) + '<span><span class="k">Địa chỉ</span>' + esc(p.addr) + ', Đặc khu Phú Quốc</span></div>' +
    '<div class="row">' + ico('phone', 18) + '<span><span class="k">Điện thoại · chưa xác minh</span>' + esc(p.phone) + ' <em class="mau">(số mẫu)</em></span></div></div>' +
    '<div class="dh">Giờ hoạt động <em class="mau">(mẫu)</em></div>' + p.hours.map(function (h) { return '<div class="hr"><span>' + esc(h.d) + '</span><b>' + esc(h.t) + '</b></div>'; }).join('') +
    '<div class="dh">Vị trí</div><div class="mini" id="miniMap"><button class="ml" id="dOnMap">' + ico('map', 16) + 'Mở trên bản đồ</button></div>' +
    '<p class="note">Thông tin mang tính tham khảo, dữ liệu mẫu cho bản MVP. Vị trí trên bản đồ và nút Chỉ đường dùng tọa độ chưa được xác minh tại hiện trường; vui lòng xác nhận trước khi đến.</p><div style="height:20px"></div></div></div>' +
    '<div class="dbar"><a class="pri" target="_blank" rel="noopener" href="' + dirUrl(p) + '" title="Tọa độ tham khảo, chưa xác minh">' + ico('nav', 19) + 'Chỉ đường</a>' + (p.verified === true ? callBtn(p, 'sec2', 19) : '') + '<button class="ter" id="dShare2">' + ico('share', 19) + 'Chia sẻ</button></div>';
  d.hidden = false; d.querySelector('.dscroll').scrollTop = 0;
  $('dBack').onclick = closeDetail;
  $('dFav').onclick = function () { if (toggleFav(id)) $('dFav').innerHTML = ico('heart', 22, isFav(id) ? '#E66A4E' : 'none'); $('dFav').setAttribute('aria-pressed', isFav(id)); };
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
function share(p) {
  var url = location.origin + location.pathname + '#/place/' + p.id;
  if (navigator.share) navigator.share({ title: p.name, text: p.name + ' – Khám phá Phú Quốc', url: url }).catch(function () {});
  else if (navigator.clipboard) navigator.clipboard.writeText(url).then(function () { toast('Đã sao chép liên kết chia sẻ'); }, function () { toast(url); });
  else toast(url);
}

/* ================= tài khoản (đăng nhập số điện thoại) ================= */
var PA = window.PQAuth || { enabled: false, user: null }, au = { step: 'phone', phone: '', err: '', busy: false, left: 0 }, auT = null;
function curUser() { return window.PQAuth && window.PQAuth.user; }
function favKey() { return 'pq_fav_' + (curUser() ? curUser().uid : ''); }
function getFav() { try { return JSON.parse(localStorage.getItem(favKey())) || []; } catch (e) { return []; } }
function isFav(id) { return !!curUser() && getFav().indexOf(id) > -1; }
function toggleFav(id) {
  if (!curUser()) { openAuth('Đăng nhập để lưu địa điểm yêu thích'); return false; }
  var f = getFav(), i = f.indexOf(id); if (i > -1) f.splice(i, 1); else f.unshift(id);
  try { localStorage.setItem(favKey(), JSON.stringify(f)); } catch (e) {}
  toast(i > -1 ? 'Đã bỏ khỏi danh sách đã lưu' : 'Đã lưu địa điểm'); return true;
}
function maskPhone(p) { return p ? p.replace('+84', '0').replace(/^(\d{3})\d{4}(\d{3})$/, '$1 ••• •$2') : ''; }
function authErr(e) {
  var c = e && e.code || '';
  return ({ 'auth/invalid-phone-number': 'Số điện thoại chưa đúng. Ví dụ: 0912 345 678.', 'auth/too-many-requests': 'Bạn thử quá nhiều lần. Vui lòng đợi ít phút rồi thử lại.', 'auth/invalid-verification-code': 'Mã xác thực không đúng.', 'auth/code-expired': 'Mã đã hết hạn, hãy gửi lại mã mới.', 'auth/quota-exceeded': 'Hệ thống tạm hết lượt gửi SMS. Vui lòng thử lại sau.', 'auth/network-request-failed': 'Không có kết nối mạng.', 'auth/captcha-check-failed': 'Không xác minh được thiết bị. Hãy tải lại trang.', 'auth/billing-not-enabled': 'Dự án Firebase chưa bật thanh toán (gói Blaze).', 'auth/operation-not-allowed': 'Đăng nhập bằng điện thoại chưa được bật trong Firebase.', 'auth/unauthorized-domain': 'Tên miền này chưa được cho phép trong Firebase.' })[c] || 'Có lỗi xảy ra, vui lòng thử lại.';
}
function openAuth(msg) {
  au.err = ''; au.busy = false; au.msg = msg || '';
  au.step = curUser() ? 'acct' : 'phone';
  if (st.tab === 'me') renderAuth(); else go('me');
}
function closeAuth() { clearInterval(auT); }
function startCount() { clearInterval(auT); au.left = 45; auT = setInterval(function () { au.left--; var b = $('resend'); if (b) { b.disabled = au.left > 0; b.textContent = au.left > 0 ? 'Gửi lại mã (' + au.left + ' giây)' : 'Gửi lại mã'; } if (au.left <= 0) clearInterval(auT); }, 1000); }
function renderAuth() {
  var b = $('amb'), t = $('amt'), err = au.err ? '<p class="aerr" role="alert">' + esc(au.err) + '</p>' : '';
  if (!PA.enabled) { t.textContent = 'Đăng nhập'; b.innerHTML = '<div class="mecard"><p class="amsg" style="margin:0">Tính năng đăng nhập đang được bảo trì. Bạn vẫn có thể xem bản đồ, tìm kiếm và đọc bài viết bình thường; vui lòng quay lại sau để lưu địa điểm yêu thích.</p></div>'; return; }
  if (au.step === 'phone') {
    t.textContent = 'Lưu những nơi bạn muốn đến';
    b.innerHTML = (au.msg ? '<p class="amsg warn">' + esc(au.msg) + '</p>' : '') + '<ul class="perks"><li>' + ico('heart', 18) + 'Lưu địa điểm yêu thích bằng một chạm</li><li>' + ico('pin', 18) + 'Xem lại danh sách trên cùng thiết bị này</li><li>' + ico('phone', 18) + 'Chỉ cần số điện thoại, không cần mật khẩu</li></ul><div class="mecard">' +
      '<label class="alb" for="aph">Số điện thoại</label><div class="aph"><span>+84</span><input id="aph" type="tel" inputmode="tel" autocomplete="tel-national" placeholder="912 345 678" value="' + esc(au.phone) + '"></div>' + err +
      '<button class="apri" id="asend"' + (au.busy ? ' disabled' : '') + '>' + (au.busy ? 'Đang gửi…' : 'Nhận mã xác thực') + '</button><p class="note" style="margin:12px 0 0">Mã gồm 6 số được gửi qua SMS. Có thể phát sinh cước tin nhắn theo nhà mạng. Bằng việc tiếp tục, bạn đồng ý để chúng tôi dùng số điện thoại chỉ để đăng nhập.</p></div>';
  } else if (au.step === 'otp') {
    t.textContent = 'Nhập mã xác thực';
    b.innerHTML = '<div class="mecard"><p class="amsg">Mã đã gửi tới <b>' + esc(maskPhone(au.e164)) + '</b>.</p><label class="alb" for="aotp">Mã 6 số</label><input class="aotp" id="aotp" type="text" inputmode="numeric" autocomplete="one-time-code" maxlength="6" placeholder="••••••">' + err +
      '<button class="apri" id="averify"' + (au.busy ? ' disabled' : '') + '>' + (au.busy ? 'Đang kiểm tra…' : 'Xác nhận') + '</button><div class="arow"><button class="alink" id="aback">Đổi số</button><button class="alink" id="resend" disabled>Gửi lại mã (' + au.left + ' giây)</button></div></div>';
  } else {
    var f = getFav().map(function (i) { return BY[i]; }).filter(Boolean);
    t.textContent = 'Xin chào';
    b.innerHTML = '<div class="mecard prof"><span class="av">' + ico('user', 24) + '</span><span><b>' + esc(maskPhone(curUser().phone)) + '</b><small>' + f.length + ' địa điểm đã lưu</small></span></div><div class="dh" style="margin:22px 0 10px">Địa điểm đã lưu</div>' +
      (f.length ? '<div class="favl">' + f.map(function (p) { return '<div class="fv"><button data-favopen="' + p.id + '"><span class="fi">' + (hasPhoto(p) ? '<img src="' + p.photos[0].t + '" alt="" loading="lazy" decoding="async">' : '') + '</span><span><b>' + esc(p.name) + '</b><small>' + esc(p.catLabel) + ' · ' + esc(p.area) + '</small></span></button><button class="fvx" data-favrm="' + p.id + '" aria-label="Bỏ lưu ' + esc(p.name) + '">' + ico('close', 16) + '</button></div>'; }).join('') + '</div>' : '<div class="mecard emp">' + ico('heart', 28) + '<b>Chưa lưu địa điểm nào</b><span>Bấm biểu tượng trái tim ở trang chi tiết để lưu nơi bạn muốn đến.</span><button class="btn2" data-gotab="search">Khám phá địa điểm</button></div>') +
      '<button class="asec" id="aout">Đăng xuất</button><p class="note" style="margin:10px 0 0">Danh sách đã lưu được giữ trên thiết bị này, không đồng bộ giữa các máy. Số điện thoại chỉ dùng để đăng nhập.</p>';
  }
}
function updAcctBtn() { var u = curUser(); $('acctl').textContent = 'Cá nhân'; $('acct').setAttribute('aria-label', u ? 'Cá nhân, ' + maskPhone(u.phone) : 'Cá nhân, đăng nhập'); }
document.addEventListener('pqauth', function () { PA = window.PQAuth; updAcctBtn(); if (st.tab === 'me' && au.step !== 'otp') { au.step = curUser() ? 'acct' : 'phone'; renderAuth(); } if (st.detail) { var fb = $('dFav'); if (fb) fb.innerHTML = ico('heart', 22, isFav(st.detail) ? '#E66A4E' : 'none'); } });
$('amb').addEventListener('input', function (e) { if (e.target.id === 'aph') au.phone = e.target.value; });
$('amb').addEventListener('keydown', function (e) { if (e.key === 'Enter') { var b = $('asend') || $('averify'); if (b && !b.disabled) b.click(); } });
function send() {
  var e164 = PA.toE164(au.phone); if (!e164) { au.err = 'Số điện thoại chưa đúng. Ví dụ: 0912 345 678.'; return renderAuth(); }
  au.busy = true; au.err = ''; au.e164 = e164; renderAuth();
  PA.sendCode(e164).then(function () { au.busy = false; au.step = 'otp'; startCount(); renderAuth(); setTimeout(function () { var i = $('aotp'); if (i) i.focus(); }, 50); },
    function (e) { au.busy = false; au.err = authErr(e); au.step = 'phone'; renderAuth(); });
}
$('amb').addEventListener('click', function (e) {
  var t;
  if (e.target.closest('#asend')) return send();
  if (e.target.closest('#resend')) { au.step = 'phone'; return send(); }
  if (e.target.closest('#aback')) { au.step = 'phone'; au.err = ''; clearInterval(auT); return renderAuth(); }
  if (e.target.closest('#averify')) {
    var code = ($('aotp').value || '').replace(/\D/g, ''); if (code.length !== 6) { au.err = 'Vui lòng nhập đủ 6 số.'; return renderAuth(); }
    au.busy = true; au.err = ''; renderAuth();
    return PA.confirm(code).then(function () { au.busy = false; closeAuth(); au.step = 'acct'; renderAuth(); toast('Đăng nhập thành công'); }, function (er) { au.busy = false; au.err = authErr(er); renderAuth(); var i = $('aotp'); if (i) i.focus(); });
  }
  if (e.target.closest('#aout')) return PA.signOut().then(function () { closeAuth(); au.step = 'phone'; au.msg = ''; renderAuth(); toast('Đã đăng xuất'); });
  if ((t = e.target.closest('[data-favrm]'))) { toggleFav(t.dataset.favrm); au.step = 'acct'; return renderAuth(); }
  if ((t = e.target.closest('[data-gotab]'))) return go(t.dataset.gotab);
  if ((t = e.target.closest('[data-favopen]'))) { closeAuth(); openPlace(t.dataset.favopen); }
});

/* ================= điều hướng ================= */
function go(tab) { location.hash = tab === 'home' ? '#/' : '#/' + tab; }
document.querySelectorAll('#nav button[data-tab]').forEach(function (b) { b.onclick = function () { st.pushed = false; if (b.dataset.tab === 'home') { st.homeReset = true; if (st.tab === 'home' && !st.detail) { toTop($('v-home')); st.homeReset = false; } } go(b.dataset.tab); }; });
$('goSearch').onclick = function () { go('search'); };
document.addEventListener('click', function (e) { var b = e.target.closest('[data-open]'); if (b && !$('sbody').contains(b) && !$('hbody').contains(b)) openPlace(b.dataset.open); });

function route() {
  var h = location.hash.replace(/^#\/?/, ''), m = h.match(/^place\/(\w+)/);
  if (m && BY[m[1]]) { renderDetail(m[1]); st.detail = m[1]; return; }
  st.detail = null; $('detail').hidden = true;
  if (st.tab === 'home') st.homeY = $('v-home').scrollTop;
  st.tab = h === 'search' || h === 'news' || h === 'map' || h === 'me' ? h : 'home';
  ['map', 'search', 'home', 'news', 'me'].forEach(function (t) { $('v-' + t).hidden = t !== st.tab; });
  document.querySelectorAll('#nav button[data-tab]').forEach(function (b) { var on = b.dataset.tab === (st.tab === 'news' ? 'home' : st.tab); b.classList.toggle('on', on); if (on) b.setAttribute('aria-current', 'page'); else b.removeAttribute('aria-current'); });
  if (st.tab === 'map') { map.invalidateSize(); renderNear(); }
  if (st.tab === 'me') { au.step = curUser() ? 'acct' : (au.step === 'otp' ? 'otp' : 'phone'); renderAuth(); $('v-me').scrollTop = 0; }
  if (st.tab === 'home') $('v-home').scrollTop = st.homeReset ? 0 : (st.homeY || 0);
  st.homeReset = false;
  if (st.tab === 'news') { renderNews(); $('v-news').scrollTop = 0; }
  if (st.tab === 'search') { renderSearch(); setTimeout(function () { if (!st.q) $('q').focus(); }, 50); }
  document.title = 'Khám phá Phú Quốc – ' + { map: 'Bản đồ số dịch vụ', search: 'Tìm kiếm', home: 'Trang chủ', me: 'Cá nhân', news: 'Tin tức & bài viết' }[st.tab];
}
window.addEventListener('hashchange', route);

/* ================= khởi tạo ================= */
document.querySelectorAll('[data-i]').forEach(function (el) { el.innerHTML = ico(el.dataset.i, +el.dataset.s || 20); });
$('logo').innerHTML = ico('wave', 15);
$('chips').innerHTML = chipsHTML('map'); $('schips').innerHTML = chipsHTML('s');
drawMarkers(); applySheet(); renderNear(); renderHome(); route(); updAcctBtn();
if (location.hash.indexOf('#/place/') === 0) { st.tab = 'map'; ['search', 'home', 'news', 'me'].forEach(function (t) { $('v-' + t).hidden = true; }); $('v-map').hidden = false; }
})();
