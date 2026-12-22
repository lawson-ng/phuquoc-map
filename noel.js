/* Giao diện Noel tạm thời. Tự tắt sau ngày NOEL_END.
   Gỡ hẳn: xoá 2 dòng "noel" trong index.html, noel.js, style-noel.css và tools/noel.py. */
(function () {
  var NOEL_END = new Date(2027, 0, 1); // hết ngày 31/12/2026
  var css = document.getElementById('noel-css');
  // ?noel=0 để xem trước tông màu chính khi còn mùa Noel
  if (new Date() >= NOEL_END || /[?&]noel=0\b/.test(location.search)) { if (css) css.remove(); return; }
  document.documentElement.classList.add('noel');
  var meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.content = '#2F5D4E';

  function snow() {
    var app = document.getElementById('app');
    if (!app || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var cv = document.createElement('canvas'), cx = cv.getContext('2d'), W, H, flakes = [], last = 0;
    cv.id = 'snow'; cv.setAttribute('aria-hidden', 'true'); app.appendChild(cv);
    function size() {
      var d = Math.min(window.devicePixelRatio || 1, 2);
      W = app.clientWidth; H = app.clientHeight; cv.width = W * d; cv.height = H * d; cx.setTransform(d, 0, 0, d, 0, 0);
    }
    function flake(y) { var r = 1 + Math.random() * 2.2; return { x: Math.random() * W, y: y, r: r, v: 10 + r * 9, a: Math.random() * 6.28 }; }
    size(); addEventListener('resize', size);
    for (var i = 0; i < 45; i++) flakes.push(flake(Math.random() * H));
    requestAnimationFrame(function step(t) {
      var dt = Math.min((t - last) / 1000, .05); last = t;
      cx.clearRect(0, 0, W, H);
      cx.fillStyle = 'rgba(255,255,255,.92)'; cx.shadowColor = 'rgba(90,40,70,.45)'; cx.shadowBlur = 3;
      flakes.forEach(function (f, i) {
        f.a += dt; f.y += f.v * dt; f.x += Math.sin(f.a) * 12 * dt;
        if (f.y > H + 4) flakes[i] = f = flake(-4);
        cx.beginPath(); cx.arc(f.x, f.y, f.r, 0, 6.29); cx.fill();
      });
      requestAnimationFrame(step);
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', snow); else snow();
})();
