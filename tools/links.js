// Sinh trang link ngắn s/<id>/ cho địa điểm và bài viết (có thẻ xem trước cho Zalo, Facebook...).
// Chạy lại sau khi sửa data.js hoặc news.js:  node tools/links.js
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..'), SITE = 'https://lawson-ng.github.io/phuquoc-map/';
global.window = {}; require(path.join(root, 'data.js')); require(path.join(root, 'news.js'));
const P = window.PLACES, BY = Object.fromEntries(P.map(p => [p.id, p]));
const esc = t => String(t || '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
function page(id, title, desc, photo, hash) {
  const img = photo ? photo.u : SITE + 'img/hero-aerial.jpg';
  const html = `<!DOCTYPE html>
<html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)} – Khám phá Phú Quốc</title>
<meta name="description" content="${esc(desc)}">
<meta property="og:type" content="article"><meta property="og:site_name" content="Khám phá Phú Quốc">
<meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}">
<meta property="og:image" content="${esc(img)}"><meta property="og:url" content="${SITE}s/${id}/">
<meta name="twitter:card" content="summary_large_image">
<script>location.replace('../../#/${hash}')</script></head>
<body><p><a href="../../#/${hash}">${esc(title)}</a></p></body></html>
`;
  fs.mkdirSync(path.join(root, 's', id), { recursive: true });
  fs.writeFileSync(path.join(root, 's', id, 'index.html'), html);
}
P.filter(p => p.cur).forEach(p => page(p.id, p.name, p.desc, p.photos && p.photos[0], 'place/' + p.id));
window.NEWS.forEach(n => { const p = BY[n.img]; page(n.id, n.title, n.sum || 'Bài viết từ ' + n.src, p && p.photos && p.photos[0], 'news/' + n.id); });
console.log(P.length + window.NEWS.length, 'link');
