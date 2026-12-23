/* Hiệu ứng nghiêng 3D: thẻ và icon nghiêng theo ngón tay, thẻ trong dải lướt ngang xoay nhẹ khi lướt. */
(function () {
'use strict';
if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
var SEL = '.hsheet .qcs button, .fp, .ar, .nd, .vd', cur = null, since = 0, timer = 0;
function tilt(e) {
  var r = cur.getBoundingClientRect();
  var x = Math.max(-.5, Math.min(.5, (e.clientX - r.left) / r.width - .5));
  var y = Math.max(-.5, Math.min(.5, (e.clientY - r.top) / r.height - .5));
  var max = cur.closest('.qcs') ? 26 : 14;
  cur.style.transform = 'perspective(600px) rotateX(' + (-y * max).toFixed(1) + 'deg) rotateY(' + (x * max).toFixed(1) + 'deg) scale(.97)';
  cur.style.setProperty('--gx', ((x + .5) * 100).toFixed(0) + '%');
  cur.style.setProperty('--gy', ((y + .5) * 100).toFixed(0) + '%');
}
function release() {
  if (!cur) return;
  var el = cur; cur = null;
  clearTimeout(timer);
  timer = setTimeout(function () { el.classList.remove('tilting'); el.style.transform = ''; }, Math.max(0, 220 - (Date.now() - since)));
}
function drop() { if (cur) { cur.classList.remove('tilting'); cur.style.transform = ''; cur = null; } }
document.addEventListener('pointerdown', function (e) {
  var el = e.target.closest(SEL); if (!el) return;
  clearTimeout(timer); document.querySelectorAll('.tilting').forEach(function (o) { o.classList.remove('tilting'); o.style.transform = ''; });
  cur = el; since = Date.now(); el.classList.add('tilting'); tilt(e);
}, { passive: true });
document.addEventListener('pointermove', function (e) { if (cur) tilt(e); }, { passive: true });
document.addEventListener('pointerup', release, { passive: true });
document.addEventListener('pointercancel', drop, { passive: true }); // bắt đầu cuộn trang thì bỏ nghiêng

/* dải lướt ngang: thẻ càng lệch về mép phải/trái càng xoay */
var queued = new Set();
function swing(strip) {
  var box = strip.getBoundingClientRect(); if (!box.width) return;
  Array.prototype.forEach.call(strip.children, function (c) {
    var left = box.left + c.offsetLeft - strip.offsetLeft - strip.scrollLeft, w = c.offsetWidth;
    var over = Math.max(0, left + w - box.right) - Math.max(0, box.left - left);
    var k = Math.max(-1, Math.min(1, over / w));
    c.style.setProperty('--ry', (-22 * k).toFixed(1) + 'deg');
  });
}
function later(strip) {
  if (queued.has(strip)) return; queued.add(strip);
  requestAnimationFrame(function () { queued.delete(strip); swing(strip); });
}
document.addEventListener('scroll', function (e) { var s = e.target; if (s.classList && s.classList.contains('hs')) later(s); }, { capture: true, passive: true });
function all() { document.querySelectorAll('#hbody .hs').forEach(later); }
var home = document.getElementById('hbody');
if (home) new MutationObserver(all).observe(home, { childList: true });
addEventListener('hashchange', function () { setTimeout(all, 60); });
addEventListener('resize', all);
all();
})();
