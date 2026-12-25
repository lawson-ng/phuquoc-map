/* Quán và dịch vụ đã được chủ đồng ý đưa lên và đã xác minh. CHỈ ghi thông tin thật.
   Cách thêm: xem HUONG-DAN-THEM-QUAN.md */
window.SHOPS = [
];
/* gộp vào danh sách địa điểm (chạy trước app.js) */
(function () {
  var P = window.PLACES;
  window.SHOPS.forEach(function (s) {
    var p = P.filter(function (x) { return x.id === s.id; })[0];
    if (!p) {
      if (!s.name || !s.cat || !s.lat || !s.lon) return;
      p = { id: s.id, cat: s.cat, name: s.name, sub: s.sub, addr: s.addr || '', area: s.area || 'Dương Đông', lat: s.lat, lon: s.lon, desc: '', photos: [] };
      P.push(p);
    }
    p.shop = s;
    if (s.phone) p.phone = s.phone;
    if (s.hours) p.hours = s.hours;
    if (s.photos && s.photos.length) p.photos = s.photos.map(function (u) { return { u: u, t: u, own: true }; });
  });
})();
