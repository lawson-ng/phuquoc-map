/* Video TikTok nhúng bằng trình phát chính thức, chỉ tải khi người dùng bấm xem.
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
    vi: ['Video Phú Quốc', 'Từ TikTok · ảnh bìa minh hoạ do AI tạo. Bấm xem thì TikTok mới tải và có thể thu thập dữ liệu.', 'Xem video', 'Đóng', 'Mở trên TikTok'],
    en: ['Phu Quoc videos', 'From TikTok · cover art is AI illustration. TikTok loads only when you press play and may collect data.', 'Play video', 'Close', 'Open in TikTok'],
    ru: ['Видео о Фукуоке', 'Из TikTok · обложки созданы ИИ. TikTok загружается только после нажатия и может собирать данные.', 'Смотреть', 'Закрыть', 'Открыть в TikTok'],
    ko: ['푸꾸옥 영상', 'TikTok 영상 · 표지는 AI 일러스트입니다. 재생을 눌러야 TikTok이 로드되며 데이터를 수집할 수 있습니다.', '영상 보기', '닫기', 'TikTok에서 열기']
  };
  function tx() { return TX[window.I18N.lang] || TX.en; }
  function title(v) { return v[2][window.I18N.lang] || v[2].en; }
  function section() {
    var s = tx();
    return '<div class="hsec"><div><h2>' + s[0] + '</h2><p class="hsub">' + s[1] + '</p></div></div><div class="hs nb">' +
      LIST.map(function (v, i) {
        return '<button class="vd" data-video="' + i + '" aria-label="' + s[2] + ': ' + title(v) + '"><img src="img/video-' + (i + 1) + '.jpg" alt="" loading="lazy" decoding="async"><i aria-hidden="true">▶</i><span class="t"><b>' + title(v) + '</b><small>@' + v[1] + '</small></span></button>';
      }).join('') + '</div>';
  }
  var box = null;
  function close() { if (box) { box.remove(); box = null; } }
  function open(i) {
    var v = LIST[i], s = tx(); if (!v) return;
    close();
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
