/* Kiểm tra bộ dịch: node tests/i18n-check.js
   - mọi khoá UI của vi phải có trong từng ngôn ngữ
   - mọi địa điểm/sub/giờ/tin phải có bản dịch (hoặc nằm trong danh sách giữ nguyên có chủ ý) */
const fs = require('fs'), path = require('path'), vm = require('vm');
const root = path.join(__dirname, '..');
const win = { localStorage: { getItem() { return null; }, setItem() {} }, navigator: { language: 'vi' }, document: { documentElement: {} } };
const ctx = vm.createContext(Object.assign(win, { window: win, navigator: win.navigator, localStorage: win.localStorage, document: win.document }));
const run = f => vm.runInContext(fs.readFileSync(path.join(root, f), 'utf8'), ctx, { filename: f });
['i18n.js', 'i18n-ru.js', 'i18n-ko.js', 'data.js', 'news.js'].forEach(run);
const I = win.I18N, P = win.PLACES, N = win.NEWS;
// lấy từ điển nội bộ qua set/t
let bad = 0; const fail = m => { bad++; console.log('✗', m); };
const viKeys = [], src = fs.readFileSync(path.join(root, 'i18n.js'), 'utf8');
const viBlock = src.slice(src.indexOf('vi: {'), src.indexOf('en: {'));
(viBlock.match(/'([a-zA-Z0-9_.]+)':/g) || []).forEach(k => viKeys.push(k.slice(1, -2)));
const KEEP_AREA = new Set(['Dương Đông', 'Hàm Ninh', 'An Thới']); // tên riêng giữ nguyên có chủ ý (en/ru)
for (const L of I.LANGS) {
  if (L.id === 'vi') continue;
  I.set(L.id);
  viKeys.forEach(k => { if (I.t(k) === k) fail(`[${L.id}] thiếu khoá ${k}`); });
  // khoá có trong vi nhưng giá trị rơi về en/vi: so với en
  const en = (I.set('en'), viKeys.map(k => I.t(k))); I.set(L.id);
  viKeys.forEach((k, i) => { if (L.id !== 'en' && I.t(k) === en[i] && /[a-zA-Z]{4,}/.test(en[i]) && !/^(cat|sug|sugq|ar|need|brand|lang)\./.test(k) && !/^(d\.demo)$/.test(k) && !/<a /.test(en[i])) fail(`[${L.id}] khoá ${k} trùng bản tiếng Anh: "${en[i].slice(0, 40)}"`); });
  P.forEach(p => { I.localize(p); const o = p._vi;
    if (p.desc === o.desc) fail(`[${L.id}] ${p.id} chưa dịch mô tả`);
    if (p.sub === o.sub) fail(`[${L.id}] ${p.id} chưa dịch sub "${o.sub}"`);
    p.hours.forEach((h, i) => { if (h.d === o.hours[i].d) fail(`[${L.id}] ${p.id} giờ chưa dịch "${h.d}"`); if (h.t === o.hours[i].t && /[À-ỹà-ỹ]/.test(h.t)) fail(`[${L.id}] ${p.id} giờ chưa dịch "${h.t}"`); });
    if (/đ\b|đ\//.test(p.price)) fail(`[${L.id}] ${p.id} giá còn "đ": ${p.price}`);
  });
  N.forEach(n => { I.localizeNews(n); if (n.title === n._vi.title) fail(`[${L.id}] tin ${n.id} chưa dịch tiêu đề`); if (n._vi.sum && n.sum === n._vi.sum) fail(`[${L.id}] tin ${n.id} chưa dịch tóm tắt`); });
  [...new Set(P.map(p => p.area))].forEach(a => { if (I.area(a) === a && !(KEEP_AREA.has(a) && L.id !== 'ko')) fail(`[${L.id}] khu vực "${a}" chưa dịch`); });
}
console.log(bad ? `\n${bad} vấn đề` : '✓ i18n đầy đủ cho ' + I.LANGS.map(l => l.id).join(', '));
process.exit(bad ? 1 : 0);
