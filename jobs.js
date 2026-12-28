/* Trang Việc làm (#/jobs) và chi tiết tin (#/job/<mã>): tin tuyển dụng đọc trực tiếp từ nguồn cấp Blogger của tuyendungphuquoc.net.
   Nội dung đọc từ nguồn lúc người dùng mở trang, không lưu trong app; luôn ghi nguồn và dẫn về bài gốc.
   HTML của nguồn được lọc lại: chỉ giữ chữ, ảnh https và liên kết http/mailto/tel. */
window.PQJobs = (function () {
'use strict';
var BASE = 'https://www.blogger.com/feeds/5896713548033802016/posts/';
var FEED = BASE + 'summary?alt=json-in-script&max-results=150&callback=';
var SITE = 'https://www.tuyendungphuquoc.net/';
var TX = {
  vi: { title: 'Việc làm Phú Quốc', sub: 'Tin từ tuyendungphuquoc.net. Bấm vào tin để xem chi tiết và cách ứng tuyển.', card: 'Tìm việc ở Phú Quốc?', cardS: 'Tin tuyển dụng khách sạn, nhà hàng, resort mới nhất.', open: 'Xem việc làm', search: 'Tìm theo vị trí, khách sạn…', all: 'Tất cả', load: 'Đang tải tin…', fail: 'Chưa tải được tin. Kiểm tra mạng rồi thử lại.', retry: 'Thử lại', none: 'Không có tin phù hợp', count: ' tin', more: 'Xem thêm', warn: 'Không đóng tiền cọc hay phí để được nhận việc.', close: 'Đóng', src: 'Mở trang nguồn', orig: 'Xem bài gốc', call: 'Gọi', mail: 'Gửi email', share: 'Chia sẻ', copied: 'Đã sao chép liên kết', back: 'Quay lại', from: 'Nguồn: tuyendungphuquoc.net' },
  en: { title: 'Jobs in Phu Quoc', sub: 'From tuyendungphuquoc.net (posts are in Vietnamese). Tap a job to see details and how to apply.', card: 'Looking for work in Phu Quoc?', cardS: 'Latest hotel, restaurant and resort openings.', open: 'See jobs', search: 'Search role or hotel…', all: 'All', load: 'Loading jobs…', fail: 'Could not load jobs. Check your connection and try again.', retry: 'Retry', none: 'No matching jobs', count: ' jobs', more: 'Show more', warn: 'Never pay a deposit or fee to get a job.', close: 'Close', src: 'Open source site', orig: 'Original post', call: 'Call', mail: 'Email', share: 'Share', copied: 'Link copied', back: 'Back', from: 'Source: tuyendungphuquoc.net' },
  ru: { title: 'Работа на Фукуоке', sub: 'С сайта tuyendungphuquoc.net (объявления на вьетнамском). Нажмите, чтобы увидеть подробности и как откликнуться.', card: 'Ищете работу на Фукуоке?', cardS: 'Свежие вакансии отелей, ресторанов и курортов.', open: 'Смотреть вакансии', search: 'Должность или отель…', all: 'Все', load: 'Загружаем…', fail: 'Не удалось загрузить. Проверьте сеть и повторите.', retry: 'Повторить', none: 'Ничего не найдено', count: ' вакансий', more: 'Ещё', warn: 'Никогда не платите залог или взнос за трудоустройство.', close: 'Закрыть', src: 'Открыть сайт', orig: 'Оригинал', call: 'Позвонить', mail: 'Написать', share: 'Поделиться', copied: 'Ссылка скопирована', back: 'Назад', from: 'Источник: tuyendungphuquoc.net' },
  ko: { title: '푸꾸옥 채용', sub: 'tuyendungphuquoc.net 제공 (공고는 베트남어). 공고를 누르면 자세한 내용과 지원 방법을 볼 수 있습니다.', card: '푸꾸옥에서 일자리를 찾으세요?', cardS: '호텔, 식당, 리조트 최신 채용.', open: '채용 보기', search: '직무나 호텔 검색…', all: '전체', load: '불러오는 중…', fail: '불러오지 못했습니다. 연결을 확인하고 다시 시도하세요.', retry: '다시 시도', none: '해당 공고가 없습니다', count: '건', more: '더 보기', warn: '취업을 조건으로 보증금이나 수수료를 내지 마세요.', close: '닫기', src: '원문 사이트', orig: '원문 보기', call: '전화', mail: '이메일', share: '공유', copied: '링크를 복사했습니다', back: '뒤로', from: '출처: tuyendungphuquoc.net' }
};
function tx() { return TX[window.I18N.lang] || TX.en; }
function esc(s) { return window.PQ.esc(s); }
function norm(s) { return String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd'); }

var jobs = null, pending = null;
function toJob(e) {
  var link = (e.link || []).filter(function (l) { return l.rel === 'alternate'; })[0];
  var img = e.media$thumbnail && e.media$thumbnail.url;
  var j = {
    id: (String(e.id && e.id.$t).match(/post-(\d+)$/) || [])[1],
    title: e.title.$t.trim(), date: e.published.$t.slice(0, 10), url: link && link.href,
    cats: (e.category || []).map(function (c) { return c.term; }),
    img: img && /^https:\/\//.test(img) ? img.replace(/\/s72(-[a-z0-9-]+)?\//, '/s144-c/') : '',
    html: e.content && e.content.$t
  };
  j.hay = norm(j.title + ' ' + j.cats.join(' '));
  return j;
}
function ours(j) { return j.id && j.url && j.url.indexOf(SITE) === 0; }
var seq = 0;
function jsonp(url) {
  return new Promise(function (ok, no) {
    var cb = '__pqjobs' + Date.now() + '_' + (++seq), s = document.createElement('script'), timer;
    var done = function (d) { clearTimeout(timer); s.remove(); window[cb] = function () {}; if (d) ok(d); else no(); };
    window[cb] = done;
    s.onerror = function () { done(); };
    timer = setTimeout(done, 12000);
    s.src = url + cb; document.head.appendChild(s);
  });
}
function load() {
  if (jobs) return Promise.resolve(jobs);
  return pending || (pending = jsonp(FEED).then(function (d) {
    var list = ((d.feed && d.feed.entry) || []).map(toJob).filter(ours);
    pending = null; if (!list.length) throw 0; return (jobs = list);
  }, function (e) { pending = null; throw e; }));
}
var full = {};
function loadOne(id) {
  if (full[id]) return Promise.resolve(full[id]);
  return jsonp(BASE + 'default/' + id + '?alt=json-in-script&callback=').then(function (d) {
    var j = d.entry && toJob(d.entry); if (!j || !ours(j)) throw 0; return (full[id] = j);
  });
}

/* ---------- lọc HTML của nguồn ---------- */
var KEEP = { P: 'p', DIV: 'div', BR: 'br', UL: 'ul', OL: 'ol', LI: 'li', B: 'b', STRONG: 'b', I: 'i', EM: 'i', U: 'u', A: 'a', IMG: 'img', H1: 'h3', H2: 'h3', H3: 'h3', H4: 'h4', H5: 'h4', TABLE: 'div', TR: 'div', TD: 'span', TH: 'span', BLOCKQUOTE: 'div' };
var DROP = /^(SCRIPT|STYLE|IFRAME|OBJECT|EMBED|FORM|INPUT|BUTTON|SELECT|TEXTAREA|NOSCRIPT|SVG|MATH|VIDEO|AUDIO|LINK|META|TEMPLATE)$/i;
function clean(from, to) {
  from.childNodes.forEach(function (n) {
    if (n.nodeType === 3) return to.appendChild(document.createTextNode(n.nodeValue.replace(/\u00a0/g, ' ')));
    if (n.nodeType !== 1 || DROP.test(n.tagName)) return;
    var tag = KEEP[n.tagName];
    if (!tag) return clean(n, to);
    var el = document.createElement(tag);
    if (tag === 'img') {
      var src = n.getAttribute('src') || '';
      if (!/^https:\/\//.test(src)) return;
      el.src = src; el.alt = ''; el.loading = 'lazy'; el.referrerPolicy = 'no-referrer';
      return to.appendChild(el);
    }
    if (tag === 'a') {
      var href = n.getAttribute('href') || '';
      if (/^(https?:|mailto:|tel:)/i.test(href)) { el.href = href; el.target = '_blank'; el.rel = 'noopener noreferrer nofollow'; }
    }
    clean(n, el);
    if (tag !== 'br' && !el.textContent.trim() && !el.querySelector('img')) return; // bỏ khối rỗng
    to.appendChild(el);
  });
}
function uniq(list) { return list.filter(function (x, i) { return list.indexOf(x) === i; }); }
function contacts(text) {
  return {
    mails: uniq(text.match(/[\w.+-]+@[\w-]+(\.[\w-]+)+/g) || []).slice(0, 2),
    phones: uniq((text.match(/(?:\+84|\b0)(?:[ .\-]?\d){8,10}(?!\d)/g) || []).map(function (p) { return p.replace(/[^+\d]/g, ''); })).slice(0, 3)
  };
}

/* ---------- trang chi tiết ---------- */
var det = null, fromList = false;
function closeDetail() { if (det) { det.remove(); det = null; } }
function leaveDetail() { if (fromList) history.back(); else location.hash = '#/jobs'; }
function share(j) {
  var url = location.origin + location.pathname + '#/job/' + j.id;
  if (navigator.share) return navigator.share({ title: j.title, url: url }).catch(function () {});
  if (navigator.clipboard) navigator.clipboard.writeText(url).then(function () { window.PQ.toast(tx().copied); });
}
function render(j) {
  var t = tx(), body = det.querySelector('.jdbody');
  body.textContent = '';
  var head = document.createElement('div');
  head.innerHTML = '<h1 lang="vi">' + esc(j.title) + '</h1><p class="jbcount">' + window.I18N.fmtDate(j.date) + ' · ' + t.from + '</p><p class="jbwarn">⚠️ ' + t.warn + '</p>';
  var art = document.createElement('div'); art.className = 'jdart'; art.lang = 'vi';
  clean(new DOMParser().parseFromString(j.html || '', 'text/html').body, art);
  var c = contacts(art.textContent);
  body.appendChild(head); body.appendChild(art);
  body.insertAdjacentHTML('beforeend', '<a class="jbsrc" href="' + esc(j.url) + '" target="_blank" rel="noopener">' + t.orig + ' ↗</a>');
  det.querySelector('.jdbar').innerHTML =
    c.phones.slice(0, 1).map(function (p) { return '<a class="bzbtn" href="tel:' + p + '">' + t.call + '</a>'; }).join('') +
    c.mails.slice(0, 1).map(function (m) { return '<a class="bzbtn alt" href="mailto:' + esc(m) + '">' + t.mail + '</a>'; }).join('') +
    (c.phones.length || c.mails.length ? '' : '<a class="bzbtn" href="' + esc(j.url) + '" target="_blank" rel="noopener">' + t.orig + '</a>') +
    '<button type="button" class="bzbtn alt jdshare">' + t.share + '</button>';
  det.querySelector('.jdshare').onclick = function () { share(j); };
  document.title = j.title + ' – ' + t.title;
  if (window.PQStats) window.PQStats.page('job/' + j.id, j.title);
}
function openDetail(id) {
  closeDetail();
  var t = tx();
  det = document.createElement('div'); det.className = 'jdbox';
  det.setAttribute('role', 'dialog'); det.setAttribute('aria-modal', 'true'); det.setAttribute('aria-label', t.title);
  det.innerHTML = '<div class="jdscroll"><div class="jbin"><button type="button" class="jbx jdback" aria-label="' + t.back + '">←</button><div class="jdbody"></div></div></div><div class="jdbar"></div>';
  det.querySelector('.jdback').onclick = leaveDetail;
  document.getElementById('app').appendChild(det);
  det.querySelector('.jdback').focus();
  var mine = det, body = det.querySelector('.jdbody');
  (function fetchIt() {
    body.innerHTML = '<p class="jbcount" role="status">' + t.load + '</p>';
    loadOne(id).then(function (j) { if (det === mine) render(j); }, function () {
      if (det !== mine) return;
      body.innerHTML = '<p class="jbcount" role="status">' + t.fail + ' <button type="button" class="jbretry">' + t.retry + '</button></p>';
      body.querySelector('.jbretry').onclick = fetchIt;
    });
  })();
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
    return '<li><a href="#/job/' + j.id + '">' +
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
document.addEventListener('keydown', function (e) { if (e.key !== 'Escape') return; if (det) leaveDetail(); else close(); });
var last = location.hash;
function sync() {
  var h = location.hash, m = h.match(/^#\/job\/(\d+)$/);
  if (m) { fromList = last === '#/jobs'; openDetail(m[1]); }
  else { closeDetail(); if (h === '#/jobs') { if (!box) open(); } else close(); }
  last = h;
}
addEventListener('hashchange', sync);
setTimeout(sync, 0);
return { section: section, label: function () { return tx().title; } };
})();
