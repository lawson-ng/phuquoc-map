/* Đảo Phú Quốc 3D trên màn Bản đồ. Thư viện MapLibre chỉ tải khi bấm nút.
   Địa hình: Terrain Tiles (AWS Open Data), nền: OpenStreetMap. */
(function () {
'use strict';
var LIB = 'https://unpkg.com/maplibre-gl@4.7.1/dist/maplibre-gl';
var VIEW = { center: [103.99, 10.2], zoom: 10.4, pitch: 66, bearing: -25 };
var TX = {
  vi: { open: 'Xem đảo 3D', title: 'Đảo Phú Quốc 3D', hint: 'Vuốt để di chuyển · Hai ngón để xoay, nghiêng, phóng to', note: 'Độ cao được phóng đại để dễ nhìn', load: 'Đang tải địa hình…', fail: 'Không tải được bản đồ 3D. Kiểm tra mạng rồi thử lại.', close: 'Đóng', spin: 'Tự xoay', reset: 'Về góc đầu', more: 'Xem chi tiết' },
  en: { open: 'View island in 3D', title: 'Phu Quoc in 3D', hint: 'Swipe to move · Two fingers to rotate, tilt and zoom', note: 'Elevation is exaggerated for visibility', load: 'Loading terrain…', fail: 'Could not load the 3D map. Check your connection and try again.', close: 'Close', spin: 'Auto-rotate', reset: 'Reset view', more: 'View details' },
  ru: { open: 'Остров в 3D', title: 'Фукуок в 3D', hint: 'Свайп — перемещение · Двумя пальцами — поворот, наклон, масштаб', note: 'Высоты увеличены для наглядности', load: 'Загружаем рельеф…', fail: 'Не удалось загрузить 3D-карту. Проверьте сеть и попробуйте снова.', close: 'Закрыть', spin: 'Вращение', reset: 'Исходный вид', more: 'Подробнее' },
  ko: { open: '3D로 섬 보기', title: '3D 푸꾸옥', hint: '밀어서 이동 · 두 손가락으로 회전, 기울이기, 확대', note: '지형 높이는 잘 보이도록 과장했습니다', load: '지형 불러오는 중…', fail: '3D 지도를 불러오지 못했습니다. 연결을 확인하고 다시 시도하세요.', close: '닫기', spin: '자동 회전', reset: '처음 보기', more: '자세히 보기' }
};
var libP, box, map, raf;
function tx() { return TX[(window.I18N && window.I18N.lang) || document.documentElement.lang] || TX.vi; }
function lib() {
  if (window.maplibregl) return Promise.resolve();
  if (libP) return libP;
  libP = new Promise(function (ok, no) {
    var l = document.createElement('link'); l.rel = 'stylesheet'; l.href = LIB + '.css'; document.head.appendChild(l);
    var s = document.createElement('script'); s.src = LIB + '.js'; s.onload = ok;
    s.onerror = function () { libP = null; s.remove(); l.remove(); no(); };
    document.head.appendChild(s);
  });
  return libP;
}
function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; }
function spin(on) {
  cancelAnimationFrame(raf); raf = 0;
  var b = box && box.querySelector('.m3spin'); if (b) b.setAttribute('aria-pressed', on);
  if (!on || !map) return;
  var last = 0;
  raf = requestAnimationFrame(function step(t) {
    if (last) map.setBearing(map.getBearing() + Math.min(t - last, 50) * .006);
    last = t; raf = requestAnimationFrame(step);
  });
}
function close() {
  if (!box) return;
  spin(false); if (map) map.remove(); map = null; box.remove(); box = null;
}
function card(p) {
  var c = box.querySelector('.m3card'), t = tx();
  c.textContent = ''; c.hidden = false;
  var info = el('div'); info.appendChild(el('b', '', p.name)); info.appendChild(el('small', '', p.catLabel + ' · ' + p.areaL));
  var go = el('button', 'm3more', t.more);
  go.onclick = function () { close(); location.hash = '#/place/' + p.id; };
  c.appendChild(info); c.appendChild(go);
}
function start() {
  var t = tx(), msg = box.querySelector('.m3msg');
  try {
    map = new window.maplibregl.Map({
      container: box.querySelector('.m3map'), center: VIEW.center, zoom: VIEW.zoom, pitch: VIEW.pitch, bearing: VIEW.bearing,
      minZoom: 9.5, maxZoom: 15, maxPitch: 75, maxBounds: [[103.3, 9.5], [104.7, 10.8]], attributionControl: false,
      style: {
        version: 8,
        sources: {
          osm: { type: 'raster', tiles: ['https://tile.openstreetmap.org/{z}/{x}/{y}.png'], tileSize: 256, maxzoom: 19, attribution: '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>' },
          dem: dem(), shade: dem()
        },
        layers: [
          { id: 'osm', type: 'raster', source: 'osm' },
          { id: 'shade', type: 'hillshade', source: 'shade', paint: { 'hillshade-exaggeration': .55, 'hillshade-shadow-color': '#3A1F15' } }
        ],
        terrain: { source: 'dem', exaggeration: 3 }
      }
    });
  } catch (e) { msg.textContent = t.fail; return; }
  map.addControl(new window.maplibregl.AttributionControl({ compact: true }), 'bottom-left');
  map.once('load', function () { msg.hidden = true; });
  ['mousedown', 'touchstart'].forEach(function (ev) { map.on(ev, function () { spin(false); }); });
  window.PQ.places.filter(function (p) { return p.cur && (p.cat === 'fun' || p.cat === 'beach'); }).forEach(function (p) {
    var b = el('button', 'm3pin ' + p.cat); b.setAttribute('aria-label', p.name);
    var img = el('img'); img.src = 'img/cat-' + p.cat + '.png'; img.alt = ''; b.appendChild(img);
    b.onclick = function (e) { e.stopPropagation(); spin(false); card(p); map.easeTo({ center: [p.lon, p.lat], zoom: Math.max(map.getZoom(), 12), duration: 900 }); };
    new window.maplibregl.Marker({ element: b, anchor: 'bottom' }).setLngLat([p.lon, p.lat]).addTo(map);
  });
}
function dem() {
  return { type: 'raster-dem', tiles: ['https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{z}/{x}/{y}.png'], encoding: 'terrarium', tileSize: 256, maxzoom: 14, attribution: '<a href="https://registry.opendata.aws/terrain-tiles/">Terrain Tiles</a>' };
}
function open() {
  close();
  var t = tx();
  box = el('div', 'm3box'); box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true'); box.setAttribute('aria-label', t.title);
  box.innerHTML = '<div class="m3map"></div><div class="m3top"><div><b></b><small></small></div><button class="m3x">✕</button></div>' +
    '<p class="m3msg" role="status"></p><div class="m3side"><button class="m3spin" aria-pressed="false">⟳</button><button class="m3reset">⌂</button></div>' +
    '<div class="m3card" hidden></div><p class="m3note"></p>';
  box.querySelector('.m3top b').textContent = t.title;
  box.querySelector('.m3top small').textContent = t.hint;
  box.querySelector('.m3msg').textContent = t.load;
  box.querySelector('.m3note').textContent = t.note;
  [['.m3x', t.close, close], ['.m3spin', t.spin, function () { spin(!raf); }], ['.m3reset', t.reset, function () { spin(false); if (map) map.easeTo(Object.assign({ duration: 900 }, VIEW)); }]].forEach(function (a) {
    var b = box.querySelector(a[0]); b.setAttribute('aria-label', a[1]); b.title = a[1]; b.onclick = a[2];
  });
  document.body.appendChild(box);
  var mine = box;
  box.querySelector('.m3x').focus();
  lib().then(function () { if (box === mine) start(); }, function () { if (box === mine) box.querySelector('.m3msg').textContent = t.fail; });
}
var btn = document.getElementById('b3d');
if (btn) {
  var label = function () { btn.setAttribute('aria-label', tx().open); btn.title = tx().open; };
  label(); btn.addEventListener('click', open); btn.addEventListener('focus', label);
}
addEventListener('hashchange', close);
addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
})();
