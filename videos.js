/* Carousel video TikTok (trình phát chính thức). Video giữa tự phát không tiếng khi lướt tới, hai bên ló một phần.
   TikTok chỉ tải khi mục video hiện trên màn hình; rời đi thì gỡ trình phát.
   Ảnh bìa img/video-*.jpg là ảnh minh hoạ do AI tạo, không phải khung hình của video. */
window.PQVideos = (function () {
  var LIST = [
    ['7497960468909198613', 'phuquoccogi', { vi: 'Quán cà phê cho người đi Phú Quốc nhiều lần', en: 'A café for repeat visitors', ru: 'Кафе для тех, кто приезжает не впервые', ko: '여러 번 온 여행자를 위한 카페' }],
    ['7572661638231362832', 'thanhtrucdulichphuquoc', { vi: 'Nên đi Nam đảo hay Bắc đảo?', en: 'South or north of the island?', ru: 'Юг или север острова?', ko: '남섬일까 북섬일까?' }],
    ['7390322047274077445', 'alikainwanderlust', { vi: '12 việc nên làm ở Phú Quốc', en: '12 things to do in Phu Quoc', ru: '12 занятий на Фукуоке', ko: '푸꾸옥에서 할 일 12가지' }],
    ['7506074340564258055', 'kelly.cooks', { vi: 'Lịch trình cho gia đình có trẻ nhỏ', en: 'A family trip with kids', ru: 'Семейная поездка с детьми', ko: '아이와 함께하는 가족 여행' }],
    ['7469032816601304328', 'nhandian', { vi: 'Trải nghiệm tour 3 đảo', en: 'A 3-island boat tour', ru: 'Тур по трём островам', ko: '3개 섬 투어' }],
    ['7529177500660878610', 'kellyhuynh.85', { vi: 'Khách sạn khu Địa Trung Hải', en: 'A hotel in the Mediterranean quarter', ru: 'Отель в средиземноморском квартале', ko: '지중해 마을의 호텔' }]
  ];
  var TX = {
    vi: ['Video Phú Quốc', 'Từ TikTok · ảnh bìa minh hoạ do AI tạo. Lướt tới đây video tự phát không tiếng; TikTok có thể thu thập dữ liệu.', 'Xem video', 'Đóng', 'Mở trên TikTok', 'Bật tiếng', 'Tắt tiếng', 'Toàn màn hình'],
    en: ['Phu Quoc videos', 'From TikTok · cover art is AI illustration. Videos play muted as you scroll here; TikTok may collect data.', 'Play video', 'Close', 'Open in TikTok', 'Sound on', 'Sound off', 'Full screen'],
    ru: ['Видео о Фукуоке', 'Из TikTok · обложки созданы ИИ. Видео запускается без звука при прокрутке; TikTok может собирать данные.', 'Смотреть', 'Закрыть', 'Открыть в TikTok', 'Включить звук', 'Выключить звук', 'На весь экран'],
    ko: ['푸꾸옥 영상', 'TikTok 영상 · 표지는 AI 일러스트입니다. 여기까지 스크롤하면 음소거로 재생되며 TikTok이 데이터를 수집할 수 있습니다.', '영상 보기', '닫기', 'TikTok에서 열기', '소리 켜기', '소리 끄기', '전체 화면']
  };
  function tx() { return TX[window.I18N.lang] || TX.en; }
  function title(v) { return v[2][window.I18N.lang] || v[2].en; }
  var PLAYER = 'https://www.tiktok.com/player/v1/';
  var cur = 0, car = null, frame = null, seen = false, muted = true, timer = 0, drag = null;
  function section() {
    var s = tx();
    return '<div class="hsec"><div><h2>' + s[0] + '</h2><p class="hsub">' + s[1] + '</p></div></div>' +
      '<div class="vcar" role="group" aria-roledescription="carousel" aria-label="' + s[0] + '">' +
      LIST.map(function (v, i) {
        return '<div class="vslide" data-i="' + i + '"><img src="img/video-' + (i + 1) + '.jpg" alt="" loading="lazy" decoding="async" draggable="false">' +
          '<button type="button" class="vhit" aria-label="' + s[2] + ': ' + title(v) + '"></button></div>';
      }).join('') +
      '<div class="vctl"><button type="button" class="vsound"></button><button type="button" class="vfull" aria-label="' + s[7] + '">⤢</button></div></div>' +
      '<div class="vcap" aria-live="polite"><b></b><small></small><div class="vdots">' + LIST.map(function () { return '<i></i>'; }).join('') + '</div></div>';
  }
  function offset(i) { var n = LIST.length, d = ((i - cur) % n + n) % n; return d > n / 2 ? d - n : d; }
  function layout() {
    if (!car) return;
    car.querySelectorAll('.vslide').forEach(function (el) {
      var o = offset(+el.dataset.i), was = +el.dataset.o;
      el.style.transition = Math.abs(o - was) > 1 ? 'none' : ''; // thẻ nhảy vòng thì không trượt ngang qua giữa
      el.dataset.o = o; el.style.setProperty('--o', o);
    });
    var v = LIST[cur], cap = car.nextElementSibling;
    cap.querySelector('b').textContent = title(v); cap.querySelector('small').textContent = '@' + v[1];
    cap.querySelectorAll('i').forEach(function (d, i) { d.className = i === cur ? 'on' : ''; });
  }
  function soundBtn() {
    var b = car && car.querySelector('.vsound'); if (!b) return;
    b.textContent = muted ? '🔇' : '🔊'; b.setAttribute('aria-label', tx()[muted ? 5 : 6]);
  }
  function send(type) { if (frame) frame.contentWindow.postMessage({ type: type, 'x-tiktok-player': true }, 'https://www.tiktok.com'); }
  function stop() { clearTimeout(timer); if (frame) frame.remove(); frame = null; muted = true; soundBtn(); }
  function play(wait) {
    stop();
    if (!car || !seen || box || document.hidden) return;
    timer = setTimeout(function () {
      var v = LIST[cur], slide = car.querySelector('.vslide[data-i="' + cur + '"]');
      var f = frame = document.createElement('iframe');
      f.title = title(v); f.allow = 'autoplay; encrypted-media'; f.tabIndex = -1;
      f.src = PLAYER + v[0] + '?autoplay=1&loop=1&controls=0&progress_bar=0&play_button=0&volume_control=0&rel=0&description=0&music_info=0';
      f.onload = function () { setTimeout(function () { f.classList.add('on'); }, 2500); };
      slide.insertBefore(f, slide.querySelector('.vhit'));
    }, wait);
  }
  window.addEventListener('message', function (e) {
    if (!frame || e.source !== frame.contentWindow || !e.data) return;
    if (e.data.type === 'onPlayerReady') { send('mute'); send('play'); }
    if (e.data.type === 'onStateChange' && e.data.value === 1) frame.classList.add('on');
  });
  function go(step) { cur = (cur + step + LIST.length) % LIST.length; layout(); play(350); }
  function toggleSound() { muted = !muted; send(muted ? 'mute' : 'unMute'); send('play'); soundBtn(); }
  function reset() { drag = null; if (car) { car.classList.remove('drag'); car.style.setProperty('--dx', '0px'); } }
  function mount(el) {
    car = el; layout(); soundBtn();
    el.onpointerdown = function (e) {
      if (e.target.closest('.vctl')) return;
      drag = { x: e.clientX, y: e.clientY, dx: 0, hit: e.target.closest('.vslide') };
    };
    el.onpointermove = function (e) {
      if (!drag) return;
      drag.dx = e.clientX - drag.x;
      if (Math.abs(drag.dx) < 6) return;
      if (!el.classList.contains('drag')) { el.classList.add('drag'); el.setPointerCapture(e.pointerId); }
      el.style.setProperty('--dx', drag.dx + 'px');
    };
    el.onpointerup = function (e) {
      if (!drag) return;
      var d = drag, tap = !el.classList.contains('drag') && Math.abs(e.clientY - d.y) < 10; reset();
      if (Math.abs(d.dx) > 40) go(d.dx < 0 ? 1 : -1);
      else if (tap && d.hit) { var o = +d.hit.dataset.o; if (o) go(o); else toggleSound(); }
    };
    el.onpointercancel = reset;
    el.onclick = function (e) {
      if (e.target.closest('.vsound')) return toggleSound();
      if (e.target.closest('.vfull')) return open(cur);
      var hit = e.target.closest('.vhit'); // bàn phím / trình đọc màn hình (chạm đã xử lý ở pointerup)
      if (hit && !e.detail) { var o = +hit.parentNode.dataset.o; if (o) go(o); else toggleSound(); }
    };
    io.disconnect(); io.observe(el);
  }
  var io = new IntersectionObserver(function (list) {
    var on = list[list.length - 1].intersectionRatio >= .5;
    if (on === seen) return; seen = on;
    if (on) play(200); else stop();
  }, { threshold: [0, .5] });
  function scan() {
    var el = document.querySelector('#hbody .vcar');
    if (el === car) return;
    stop(); seen = false; reset(); car = null;
    if (el) mount(el);
  }
  var home = document.getElementById('hbody');
  if (home) new MutationObserver(scan).observe(home, { childList: true });
  document.addEventListener('visibilitychange', function () { if (document.hidden) stop(); else play(200); });
  var box = null;
  function close() { if (box) { box.remove(); box = null; play(200); } }
  function open(i) {
    var v = LIST[i], s = tx(); if (!v) return;
    close(); stop();
    box = document.createElement('div'); box.className = 'vbox'; box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true'); box.setAttribute('aria-label', title(v));
    box.innerHTML = '<div class="vbar"><a href="https://www.tiktok.com/@' + v[1] + '/video/' + v[0] + '" target="_blank" rel="noopener">' + s[4] + ' ↗</a><button type="button">' + s[3] + ' ✕</button></div>' +
      '<iframe src="https://www.tiktok.com/player/v1/' + v[0] + '?autoplay=1&description=1&rel=0" title="' + title(v) + '" allow="autoplay; fullscreen; encrypted-media; picture-in-picture" allowfullscreen></iframe>';
    box.onclick = function (e) { if (e.target === box || e.target.closest('button')) close(); };
    document.getElementById('app').appendChild(box); box.querySelector('button').focus();
  }
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
  window.addEventListener('hashchange', close);
  return { section: section, open: open };
})();
