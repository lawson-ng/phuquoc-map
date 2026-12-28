/* Trang Việc làm (#/jobs): tin tuyển dụng đọc trực tiếp từ nguồn cấp Blogger của tuyendungphuquoc.net.
   Chỉ hiện tiêu đề, ngày, nhóm việc, ảnh nhỏ và dẫn về bài gốc. Không sao chép nội dung hay số liên hệ.
   Chỉ gọi nguồn khi người dùng mở trang. */
window.PQJobs = (function () {
'use strict';
var FEED = 'https://www.blogger.com/feeds/5896713548033802016/posts/summary?alt=json-in-script&max-results=150&callback=';
var SITE = 'https://www.tuyendungphuquoc.net/';
var TX = {
  vi: { title: 'Việc làm Phú Quốc', sub: 'Tin từ tuyendungphuquoc.net. Bấm vào tin để xem chi tiết và cách ứng tuyển ở trang gốc.', card: 'Tìm việc ở Phú Quốc?', cardS: 'Tin tuyển dụng khách sạn, nhà hàng, resort mới nhất.', open: 'Xem việc làm', search: 'Tìm theo vị trí, khách sạn…', all: 'Tất cả', load: 'Đang tải tin…', fail: 'Chưa tải được tin. Kiểm tra mạng rồi thử lại.', retry: 'Thử lại', none: 'Không có tin phù hợp', count: ' tin', more: 'Xem thêm', warn: 'Không đóng tiền cọc hay phí để được nhận việc.', close: 'Đóng', src: 'Mở trang nguồn' },
  en: { title: 'Jobs in Phu Quoc', sub: 'From tuyendungphuquoc.net (posts are in Vietnamese). Tap a job to read details and apply on the source site.', card: 'Looking for work in Phu Quoc?', cardS: 'Latest hotel, restaurant and resort openings.', open: 'See jobs', search: 'Search role or hotel…', all: 'All', load: 'Loading jobs…', fail: 'Could not load jobs. Check your connection and try again.', retry: 'Retry', none: 'No matching jobs', count: ' jobs', more: 'Show more', warn: 'Never pay a deposit or fee to get a job.', close: 'Close', src: 'Open source site' },
  ru: { title: 'Работа на Фукуоке', sub: 'С сайта tuyendungphuquoc.net (объявления на вьетнамском). Подробности и отклик — на сайте источника.', card: 'Ищете работу на Фукуоке?', cardS: 'Свежие вакансии отелей, ресторанов и курортов.', open: 'Смотреть вакансии', search: 'Должность или отель…', all: 'Все', load: 'Загружаем…', fail: 'Не удалось загрузить. Проверьте сеть и повторите.', retry: 'Повторить', none: 'Ничего не найдено', count: ' вакансий', more: 'Ещё', warn: 'Никогда не платите залог или взнос за трудоустройство.', close: 'Закрыть', src: 'Открыть сайт' },
  ko: { title: '푸꾸옥 채용', sub: 'tuyendungphuquoc.net 제공 (공고는 베트남어). 공고를 누르면 원문에서 자세히 보고 지원할 수 있습니다.', card: '푸꾸옥에서 일자리를 찾으세요?', cardS: '호텔, 식당, 리조트 최신 채용.', open: '채용 보기', search: '직무나 호텔 검색…', all: '전체', load: '불러오는 중…', fail: '불러오지 못했습니다. 연결을 확인하고 다시 시도하세요.', retry: '다시 시도', none: '해당 공고가 없습니다', count: '건', more: '더 보기', warn: '취업을 조건으로 보증금이나 수수료를 내지 마세요.', close: '닫기', src: '원문 사이트' }
};
function tx() { return TX[window.I18N.lang] || TX.en; }
function esc(s) { return window.PQ.esc(s); }
function norm(s) { return String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd'); }

var jobs = null, pending = null;
function parse(data) {
  return ((data && data.feed && data.feed.entry) || []).map(function (e) {
    var link = (e.link || []).filter(function (l) { return l.rel === 'alternate'; })[0];
    var img = e.media$thumbnail && e.media$thumbnail.url;
    var j = {
      title: e.title.$t.trim(), date: e.published.$t.slice(0, 10), url: link && link.href,
      cats: (e.category || []).map(function (c) { return c.term; }),
      img: img && /^https:\/\//.test(img) ? img.replace(/\/s72(-[a-z0-9-]+)?\//, '/s144-c/') : ''
    };
    j.hay = norm(j.title + ' ' + j.cats.join(' '));
    return j;
  }).filter(function (j) { return j.url && j.url.indexOf(SITE) === 0; });
}
function load() {
  if (jobs) return Promise.resolve(jobs);
  return pending || (pending = new Promise(function (ok, no) {
    var cb = '__pqjobs' + Date.now(), s = document.createElement('script'), timer;
    var done = function (list) {
      clearTimeout(timer); s.remove(); window[cb] = function () {}; pending = null;
      if (list && list.length) { jobs = list; ok(list); } else no();
    };
    window[cb] = function (d) { done(parse(d)); };
    s.onerror = function () { done(); };
    timer = setTimeout(done, 12000);
    s.src = FEED + cb; document.head.appendChild(s);
  }));
}

var box = null, state = { q: '', cat: '', n: 20 };
function close() {
  if (!box) return;
  box.remove(); box = null;
  if (location.hash === '#/jobs') history.replaceState(null, '', location.pathname + location.search + '#/');
}
function chips() {
  var t = tx(), count = {};
  jobs.forEach(function (j) { j.cats.forEach(function (c) { count[c] = (count[c] || 0) + 1; }); });
  var top = Object.keys(count).filter(function (c) { return c.indexOf('khác') < 0; }).sort(function (a, b) { return count[b] - count[a]; }).slice(0, 14);
  box.querySelector('.jbchips').innerHTML = [''].concat(top).map(function (c) {
    return '<button type="button" data-cat="' + esc(c) + '" aria-pressed="' + (c === state.cat) + '">' + esc(c || t.all) + '</button>';
  }).join('');
}
function list() {
  var t = tx(), q = norm(state.q.trim());
  var hit = jobs.filter(function (j) { return (!state.cat || j.cats.indexOf(state.cat) > -1) && (!q || j.hay.indexOf(q) > -1); });
  box.querySelector('.jbcount').textContent = hit.length ? hit.length + t.count : t.none;
  box.querySelector('.jblist').innerHTML = hit.slice(0, state.n).map(function (j) {
    return '<li><a href="' + esc(j.url) + '" target="_blank" rel="noopener">' +
      (j.img ? '<img src="' + esc(j.img) + '" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer">' : '<i aria-hidden="true">💼</i>') +
      '<span><b lang="vi">' + esc(j.title) + '</b><small>' + window.I18N.fmtDate(j.date) + ' · <span lang="vi">' + esc(j.cats.slice(0, 3).join(', ')) + '</span></small></span></a></li>';
  }).join('');
  box.querySelector('.jbmore').hidden = hit.length <= state.n;
}
function fill() {
  var mine = box, t = tx(), status = box.querySelector('.jbcount');
  status.textContent = t.load;
  load().then(function () { if (box === mine) { chips(); list(); } }, function () {
    if (box !== mine) return;
    status.innerHTML = esc(t.fail) + ' <button type="button" class="jbretry">' + t.retry + '</button>';
  });
}
function open() {
  close();
  var t = tx(); state = { q: '', cat: '', n: 20 };
  box = document.createElement('div'); box.className = 'jbbox nb';
  box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true'); box.setAttribute('aria-label', t.title);
  box.innerHTML = '<div class="jbin"><div class="jbhead"><h1>' + t.title + '</h1><button type="button" class="jbx" aria-label="' + t.close + '">✕</button></div>' +
    '<p class="jbnote">' + t.sub + '</p><p class="jbwarn">⚠️ ' + t.warn + '</p>' +
    '<input type="search" class="jbq" placeholder="' + t.search + '" aria-label="' + t.search + '" autocomplete="off">' +
    '<div class="jbchips nb"></div><p class="jbcount" role="status"></p><ul class="jblist"></ul>' +
    '<button type="button" class="jbmore" hidden>' + t.more + '</button>' +
    '<a class="jbsrc" href="' + SITE + '" target="_blank" rel="noopener">' + t.src + ' ↗</a></div>';
  box.onclick = function (e) {
    var c = e.target.closest('[data-cat]');
    if (e.target.closest('.jbx')) return close();
    if (e.target.closest('.jbmore')) { state.n += 20; return list(); }
    if (e.target.closest('.jbretry')) return fill();
    if (c) { state.cat = c.dataset.cat; state.n = 20; box.querySelectorAll('[data-cat]').forEach(function (b) { b.setAttribute('aria-pressed', b === c); }); list(); }
  };
  box.querySelector('.jbq').oninput = function (e) { state.q = e.target.value; state.n = 20; if (jobs) list(); };
  document.getElementById('app').appendChild(box);
  box.querySelector('.jbx').focus();
  if (window.PQStats) window.PQStats.page('jobs', t.title);
  fill();
}
function section() {
  var t = tx();
  return '<button class="bzcard" data-jobs><b>💼 ' + t.card + '</b><span>' + t.cardS + '</span><em>' + t.open + ' →</em></button>';
}

document.addEventListener('click', function (e) { if (e.target.closest('[data-jobs]')) location.hash = '#/jobs'; });
document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
function sync() { if (location.hash === '#/jobs') { if (!box) open(); } else close(); }
addEventListener('hashchange', sync);
setTimeout(sync, 0);
return { section: section, label: function () { return tx().title; } };
})();
