/* Trang quán: thông tin đã xác minh, nút liên hệ, mã QR, báo sai, và mẫu "Đưa quán lên app".
   Không có tài khoản người bán, không đặt chỗ, không thanh toán. Mẫu đăng ký không gửi gì lên máy chủ. */
window.PQBiz = (function () {
'use strict';
/* Cách chủ quán liên hệ người quản lý app. Để trống thì ẩn nút. Ví dụ: zalo: '0901234567' */
var CONTACT = { zalo: '', email: '' };
var QRLIB = 'https://unpkg.com/qrcode-generator@1.4.4/qrcode.js';
var TX = {
  vi: { verified: 'Đã xác minh', price: 'Bảng giá tham khảo', msg: 'Nhắn Zalo', wa: 'WhatsApp', call: 'Gọi', qr: 'Mã QR', report: 'Báo thông tin sai', reported: 'Đã gửi báo cáo, cảm ơn bạn', login: 'Đăng nhập để gửi báo cáo', dup: 'Bạn đã báo địa điểm này rồi', fail: 'Chưa gửi được, thử lại sau', mine: 'Đây là quán của bạn? Gửi thông tin', home: 'Quán và dịch vụ đã xác minh', card: 'Bạn bán hàng hoặc làm du lịch ở Phú Quốc?', cardS: 'Đưa quán, dịch vụ của bạn lên app. Đang miễn phí.', join: 'Đưa quán lên app', intro: 'Điền thông tin rồi gửi cho người quản lý app. Chúng tôi xác minh trước khi đăng. Mẫu này không tự gửi đi đâu; ảnh bạn gửi kèm qua Zalo.', type: 'Loại hình', types: ['Quán ăn', 'Cà phê', 'Lưu trú', 'Thuê xe', 'Tour, câu cá, lặn', 'Spa, massage', 'Tài xế, đưa đón'], name: 'Tên quán hoặc dịch vụ *', addr: 'Địa chỉ *', phone: 'Số điện thoại / Zalo *', hours: 'Giờ mở cửa', prices: 'Món hoặc dịch vụ và giá (mỗi dòng một mục)', desc: 'Giới thiệu ngắn', ok: 'Tôi là chủ hoặc được chủ uỷ quyền, và đồng ý đăng công khai thông tin này.', need: 'Hãy điền tên, địa chỉ, số điện thoại và đánh dấu đồng ý.', share: 'Chia sẻ', copy: 'Sao chép', copied: 'Đã sao chép. Dán vào Zalo để gửi.', zaloAdm: 'Mở Zalo người quản lý', mailAdm: 'Gửi email', head: 'ĐĂNG KÝ ĐƯA QUÁN LÊN APP PHÚ QUỐC', close: 'Đóng', qrHint: 'In và đặt tại quán. Khách quét để mở trang này.', qrSave: 'Lưu ảnh', qrFail: 'Không tạo được mã QR. Kiểm tra mạng rồi thử lại.' },
  en: { verified: 'Verified', price: 'Price guide', msg: 'Zalo', wa: 'WhatsApp', call: 'Call', qr: 'QR code', report: 'Report wrong info', reported: 'Report sent, thank you', login: 'Sign in to send a report', dup: 'You already reported this place', fail: 'Could not send, try again later', mine: 'Is this your business? Send your details', home: 'Verified businesses', card: 'Run a business or tour in Phu Quoc?', cardS: 'Get listed on the app. Free for now.', join: 'List your business', intro: 'Fill in your details and send them to the app manager. We verify before publishing. This form sends nothing by itself; attach photos on Zalo.', type: 'Type', types: ['Restaurant', 'Café', 'Stay', 'Rentals', 'Tours, fishing, diving', 'Spa, massage', 'Driver, transfer'], name: 'Business name *', addr: 'Address *', phone: 'Phone / Zalo *', hours: 'Opening hours', prices: 'Items or services with prices (one per line)', desc: 'Short description', ok: 'I am the owner or authorised by the owner, and agree to publish this information.', need: 'Please fill in name, address and phone, and tick the box.', share: 'Share', copy: 'Copy', copied: 'Copied. Paste it into Zalo to send.', zaloAdm: 'Open manager on Zalo', mailAdm: 'Send email', head: 'LISTING REQUEST – PHU QUOC APP', close: 'Close', qrHint: 'Print it for your counter. Guests scan to open this page.', qrSave: 'Save image', qrFail: 'Could not create the QR code. Check your connection.' },
  ru: { verified: 'Проверено', price: 'Ориентировочные цены', msg: 'Zalo', wa: 'WhatsApp', call: 'Позвонить', qr: 'QR-код', report: 'Сообщить об ошибке', reported: 'Отправлено, спасибо', login: 'Войдите, чтобы отправить', dup: 'Вы уже сообщали об этом месте', fail: 'Не отправлено, попробуйте позже', mine: 'Это ваш бизнес? Отправьте данные', home: 'Проверенные заведения', card: 'У вас бизнес на Фукуоке?', cardS: 'Добавьте его в приложение. Пока бесплатно.', join: 'Добавить свой бизнес', intro: 'Заполните и отправьте администратору. Перед публикацией мы проверяем данные. Форма сама ничего не отправляет; фото пришлите в Zalo.', type: 'Тип', types: ['Ресторан', 'Кафе', 'Жильё', 'Прокат', 'Туры, рыбалка, дайвинг', 'Спа, массаж', 'Водитель, трансфер'], name: 'Название *', addr: 'Адрес *', phone: 'Телефон / Zalo *', hours: 'Часы работы', prices: 'Блюда или услуги с ценами (по строке)', desc: 'Краткое описание', ok: 'Я владелец или уполномочен им и согласен на публикацию этих данных.', need: 'Укажите название, адрес, телефон и отметьте согласие.', share: 'Поделиться', copy: 'Копировать', copied: 'Скопировано. Вставьте в Zalo и отправьте.', zaloAdm: 'Написать в Zalo', mailAdm: 'Написать письмо', head: 'ЗАЯВКА – ПРИЛОЖЕНИЕ ФУКУОК', close: 'Закрыть', qrHint: 'Распечатайте и поставьте в заведении.', qrSave: 'Сохранить', qrFail: 'Не удалось создать QR-код. Проверьте сеть.' },
  ko: { verified: '확인됨', price: '참고 가격', msg: 'Zalo', wa: 'WhatsApp', call: '전화', qr: 'QR 코드', report: '잘못된 정보 신고', reported: '신고했습니다. 감사합니다', login: '신고하려면 로그인하세요', dup: '이미 신고한 장소입니다', fail: '전송하지 못했습니다. 다시 시도하세요', mine: '사장님이신가요? 정보 보내기', home: '확인된 업체', card: '푸꾸옥에서 가게나 투어를 하시나요?', cardS: '앱에 등록하세요. 현재 무료입니다.', join: '내 업체 등록', intro: '정보를 입력해 앱 관리자에게 보내 주세요. 확인 후 게시합니다. 이 양식은 자동 전송되지 않습니다. 사진은 Zalo로 보내 주세요.', type: '업종', types: ['식당', '카페', '숙소', '렌탈', '투어, 낚시, 다이빙', '스파, 마사지', '기사, 픽업'], name: '업체명 *', addr: '주소 *', phone: '전화 / Zalo *', hours: '영업시간', prices: '메뉴 또는 서비스와 가격 (한 줄에 하나)', desc: '짧은 소개', ok: '본인은 사장 또는 위임받은 사람이며, 이 정보의 공개에 동의합니다.', need: '업체명, 주소, 전화번호를 입력하고 동의에 체크하세요.', share: '공유', copy: '복사', copied: '복사했습니다. Zalo에 붙여 넣어 보내세요.', zaloAdm: '관리자 Zalo 열기', mailAdm: '이메일 보내기', head: '업체 등록 신청 – 푸꾸옥 앱', close: '닫기', qrHint: '인쇄해 매장에 두세요. 손님이 스캔하면 이 페이지가 열립니다.', qrSave: '이미지 저장', qrFail: 'QR 코드를 만들지 못했습니다. 연결을 확인하세요.' }
};
function tx() { return TX[window.I18N.lang] || TX.en; }
function Q() { return window.PQ; }
function esc(s) { return Q().esc(s); }
function stat(name, data) { if (window.PQStats) window.PQStats.event(name, data); }
function digits(n) { return String(n).replace(/[^0-9]/g, ''); }
function intl(n) { return digits(n).replace(/^0/, '84'); }

/* ---------- lớp phủ dùng chung ---------- */
var box = null, back = null;
function close() {
  if (!box) return;
  box.remove(); box = null;
  if (location.hash === '#/join') history.replaceState(null, '', location.pathname + location.search + '#/');
  if (back && back.isConnected) back.focus();
}
function overlay(title, html) {
  close(); back = document.activeElement;
  box = document.createElement('div'); box.className = 'bzbox';
  box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true'); box.setAttribute('aria-label', title);
  box.innerHTML = '<div class="bzpanel nb"><div class="bzhead"><h2>' + title + '</h2><button type="button" class="bzx" aria-label="' + tx().close + '">✕</button></div>' + html + '</div>';
  box.onclick = function (e) { if (e.target === box || e.target.closest('.bzx')) close(); };
  document.getElementById('app').appendChild(box);
  box.querySelector('.bzx').focus();
  return box;
}

/* ---------- mã QR ---------- */
var lib = null;
function loadQr() {
  if (window.qrcode) return Promise.resolve();
  return lib || (lib = new Promise(function (ok, no) {
    var s = document.createElement('script'); s.src = QRLIB; s.onload = ok;
    s.onerror = function () { lib = null; s.remove(); no(); };
    document.head.appendChild(s);
  }));
}
function showQr(p) {
  var t = tx(), el = overlay(t.qr, '<p class="bzname">' + esc(p.name) + '</p><div class="bzqr"></div><p class="bznote">' + t.qrHint + '</p>');
  stat('qr_view', { place_id: p.id });
  loadQr().then(function () {
    var url = location.origin + location.pathname + '#/place/' + p.id;
    var q = window.qrcode(0, 'M'); q.addData(url); q.make();
    var src = q.createDataURL(10, 20);
    el.querySelector('.bzqr').innerHTML = '<img src="' + src + '" alt="QR ' + esc(p.name) + '"><a class="bzbtn" download="qr-' + p.id + '.gif" href="' + src + '">' + t.qrSave + '</a>';
  }, function () { el.querySelector('.bzqr').textContent = t.qrFail; });
}

/* ---------- mẫu đưa quán lên app ---------- */
function join(name, addr) {
  var t = tx();
  var f = function (id, label, value, extra) { return '<label>' + label + '<input id="' + id + '" value="' + esc(value || '') + '" ' + (extra || '') + '></label>'; };
  var area = function (id, label) { return '<label>' + label + '<textarea id="' + id + '" rows="3"></textarea></label>'; };
  var el = overlay(t.join, '<p class="bznote">' + t.intro + '</p><form class="bzform" novalidate>' +
    '<label>' + t.type + '<select id="bzType">' + t.types.map(function (x) { return '<option>' + x + '</option>'; }).join('') + '</select></label>' +
    f('bzName', t.name, name, 'maxlength="80"') + f('bzAddr', t.addr, addr, 'maxlength="160"') + f('bzPhone', t.phone, '', 'type="tel" maxlength="30"') + f('bzHours', t.hours, '', 'maxlength="60"') +
    area('bzPrices', t.prices) + area('bzDesc', t.desc) +
    '<label class="bzok"><input type="checkbox" id="bzOk"><span>' + t.ok + '</span></label><p class="bzerr" role="alert"></p>' +
    '<div class="bzrow">' + (navigator.share ? '<button type="button" class="bzbtn" data-send="share">' + t.share + '</button>' : '') + '<button type="button" class="bzbtn alt" data-send="copy">' + t.copy + '</button></div>' +
    (CONTACT.zalo || CONTACT.email ? '<div class="bzrow">' + (CONTACT.zalo ? '<a class="bzbtn alt" target="_blank" rel="noopener" href="https://zalo.me/' + digits(CONTACT.zalo) + '">' + t.zaloAdm + '</a>' : '') + (CONTACT.email ? '<a class="bzbtn alt" href="mailto:' + CONTACT.email + '">' + t.mailAdm + '</a>' : '') + '</div>' : '') +
    '</form>');
  var v = function (id) { return el.querySelector('#' + id).value.trim(); };
  el.querySelector('form').onsubmit = function (e) { e.preventDefault(); };
  el.querySelector('form').addEventListener('click', function (e) {
    var b = e.target.closest('[data-send]'); if (!b) return;
    var err = el.querySelector('.bzerr');
    if (!v('bzName') || !v('bzAddr') || digits(v('bzPhone')).length < 9 || !el.querySelector('#bzOk').checked) { err.textContent = t.need; return; }
    err.textContent = '';
    var text = [t.head, t.type + ': ' + v('bzType'), t.name + ': ' + v('bzName'), t.addr + ': ' + v('bzAddr'), t.phone + ': ' + v('bzPhone'), t.hours + ': ' + v('bzHours'), t.prices + ':\n' + v('bzPrices'), t.desc + ': ' + v('bzDesc'), '✔ ' + t.ok].join('\n').replace(/ \*:/g, ':');
    stat('join_send', { method: b.dataset.send });
    if (b.dataset.send === 'share') return navigator.share({ text: text }).catch(function () {});
    var fallback = function () { var a = document.createElement('textarea'); a.value = text; el.querySelector('form').appendChild(a); a.select(); document.execCommand('copy'); a.remove(); };
    (navigator.clipboard ? navigator.clipboard.writeText(text).catch(fallback) : Promise.resolve(fallback())).then(function () { Q().toast(t.copied); });
  });
}

/* ---------- trang chi tiết ---------- */
function report(p) {
  var t = tx(), u = Q().user(), api = window.PQAuth && window.PQAuth.community;
  if (!u) { Q().signIn(); return Q().toast(t.login); }
  if (!api) return Q().toast(t.fail);
  api.report('shop~' + p.id, 'wrong').then(function () { Q().toast(t.reported); },
    function (e) { Q().toast(e && e.code === 'permission-denied' ? t.dup : t.fail); });
}
function detail(p, root) {
  var t = tx(), s = p.shop, html = '';
  if (s) {
    var btns = '';
    if (s.zalo) btns += '<a class="bzbtn" data-ch="zalo" target="_blank" rel="noopener" href="https://zalo.me/' + digits(s.zalo) + '">' + t.msg + '</a>';
    if (s.whatsapp) btns += '<a class="bzbtn alt" data-ch="whatsapp" target="_blank" rel="noopener" href="https://wa.me/' + intl(s.whatsapp) + '">' + t.wa + '</a>';
    if (s.phone) btns += '<a class="bzbtn alt" data-ch="call" href="tel:' + s.phone.replace(/[^+0-9]/g, '') + '">' + t.call + '</a>';
    var note = s.note && (s.note[window.I18N.lang] || s.note.en || s.note.vi);
    html += '<div class="bzshop"><span class="bzok-badge">✔ ' + t.verified + (s.verified ? ' · ' + window.I18N.fmtDate(s.verified) : '') + '</span>' +
      (note ? '<p>' + esc(note) + '</p>' : '') +
      (s.prices && s.prices.length ? '<div class="dh">' + t.price + '</div><ul class="bzprice">' + s.prices.map(function (x) { return '<li><span>' + esc(x[0]) + '</span><b>' + esc(x[1]) + '</b></li>'; }).join('') + '</ul>' : '') +
      '<div class="bzrow">' + btns + '</div></div>';
  }
  var body = root.querySelector('.dbody');
  if (html) body.insertAdjacentHTML('afterbegin', html);
  var mini = root.querySelector('#miniMap'), wrap = mini && mini.parentNode;
  if (!wrap) return;
  wrap.lastElementChild.insertAdjacentHTML('beforebegin', '<div class="bztools"><button type="button" data-bz="qr">▦ ' + t.qr + '</button><button type="button" data-bz="report">⚑ ' + t.report + '</button>' + (s ? '' : '<button type="button" data-bz="mine">🏪 ' + t.mine + '</button>') + '</div>');
  root.querySelector('.bztools').onclick = function (e) {
    var b = e.target.closest('[data-bz]'); if (!b) return;
    if (b.dataset.bz === 'qr') showQr(p); else if (b.dataset.bz === 'report') report(p); else join(p.name, p.addr);
  };
  if (s) body.querySelector('.bzshop').onclick = function (e) { var a = e.target.closest('[data-ch]'); if (a) stat('shop_contact', { channel: a.dataset.ch, place_id: p.id }); };
}

/* ---------- trang chủ ---------- */
function section() {
  var t = tx(), list = Q().places.filter(function (p) { return p.shop; });
  return (list.length ? '<div class="hsec"><h2>' + t.home + '</h2></div><div class="bzlist">' + list.map(function (p) {
    return '<button data-open="' + p.id + '"><b>' + esc(p.name) + '</b><small>✔ ' + t.verified + ' · ' + esc(p.catLabel) + ' · ' + esc(p.areaL) + '</small></button>';
  }).join('') + '</div>' : '') +
    '<button class="bzcard" data-join><b>' + t.card + '</b><span>' + t.cardS + '</span><em>' + t.join + ' →</em></button>';
}

document.addEventListener('click', function (e) { if (e.target.closest('[data-join]')) join(); });
document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
addEventListener('hashchange', function () { close(); if (location.hash === '#/join') join(); });
if (location.hash === '#/join') setTimeout(join, 0);
return { section: section, detail: detail, join: join, label: function () { return tx().join; } };
})();
