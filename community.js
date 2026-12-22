/* Tab Cộng đồng: bảng tin, đăng bài, thích, chia sẻ, báo cáo. Dữ liệu: PQAuth.community (auth.js), quyền: firestore.rules */
(function () {
  var $ = function (id) { return document.getElementById(id); };
  var Q, posts = [], last = null, more = false, state = 'idle', focusId = null, seq = 0;
  var CATS = ['beach', 'food', 'stay', 'exp', 'other'], JPEG = /^data:image\/jpeg;base64,[A-Za-z0-9+\/=]+$/;
  function api() { return window.PQAuth && window.PQAuth.community; }
  function user() { return Q.user(); }
  function lsGet(k) { try { return JSON.parse(localStorage.getItem(k)) || []; } catch (e) { return []; } }
  function hidden() { return lsGet('pq_blocked'); }
  function ago(t) {
    var s = (Date.now() - t) / 1000;
    if (s < 60) return Q.tr('c.now');
    var f = new Intl.RelativeTimeFormat(window.I18N.lang, { numeric: 'auto', style: 'short' });
    return s < 3600 ? f.format(-Math.round(s / 60), 'minute') : s < 86400 ? f.format(-Math.round(s / 3600), 'hour') : f.format(-Math.round(s / 86400), 'day');
  }
  function card(p) {
    var esc = Q.esc, u = user(), liked = !!(u && p.likedBy.indexOf(u.uid) > -1), place = Q.byId[p.place];
    var img = typeof p.img === 'string' && JPEG.test(p.img) ? '<img class="cpic" src="' + p.img + '" alt="" loading="lazy">' : '';
    return '<article class="cpost' + (p.id === focusId ? ' focus' : '') + '" data-id="' + esc(p.id) + '"><header><span class="cav" aria-hidden="true">' + esc(String(p.name || '?').charAt(0).toUpperCase()) + '</span><span class="cwho"><b>' + esc(p.name) + '</b><small>' + esc(ago(p.time)) + ' · ' + esc(Q.tr('c.' + (CATS.indexOf(p.cat) > -1 ? p.cat : 'other'))) + '</small></span><button data-c="menu" aria-label="' + esc(Q.tr('c.menu')) + '">⋯</button></header>' +
      '<p>' + esc(p.text) + '</p>' + img +
      (place ? '<button class="cplace" data-open="' + place.id + '">' + Q.ico('pin', 20) + esc(place.name) + '</button>' : '') +
      '<footer><button data-c="like" aria-pressed="' + liked + '" aria-label="' + esc(Q.tr('c.like')) + '" class="' + (liked ? 'on' : '') + '">' + Q.ico('like', 26) + '<span>' + p.likedBy.length + '</span></button><button data-c="share">' + Q.ico('share', 26) + '<span>' + esc(Q.tr('share.title')) + '</span></button></footer></article>';
  }
  /* bài mẫu của ban quản trị: tĩnh, ghi rõ nguồn, chỉ có chia sẻ */
  function seedCard(s) {
    var esc = Q.esc, place = Q.byId[s[2]], ph = place && place.photos && place.photos[0], text = s[3][window.I18N.lang] || s[3].en;
    return '<article class="cpost seed' + (s[0] === focusId ? ' focus' : '') + '" data-id="' + s[0] + '"><header><span class="cav" aria-hidden="true">' + Q.ico('wave', 28) + '</span><span class="cwho"><b>' + esc(Q.tr('brand.name')) + '</b><small>' + esc(Q.tr('c.team')) + ' · ' + esc(Q.tr('c.' + s[1])) + '</small></span></header>' +
      '<p>' + esc(text) + '</p>' + (ph ? '<img class="cpic" src="' + esc(ph.t) + '" alt="' + esc(place.name) + '" loading="lazy"><small class="ccr">' + esc(Q.tr('photo.by', { x: ph.by })) + ' · ' + esc(ph.lic) + '</small>' : '') +
      (place ? '<button class="cplace" data-open="' + place.id + '">' + Q.ico('pin', 20) + esc(place.name) + '</button>' : '') +
      '<footer><button data-c="share" data-seed="' + s[0] + '">' + Q.ico('share', 26) + '<span>' + esc(Q.tr('share.title')) + '</span></button></footer></article>';
  }
  function seeds() {
    return (window.COMMUNITY_SEED || []).slice().sort(function (a, b) { return (b[0] === focusId) - (a[0] === focusId); });
  }
  function render() {
    var el = $('cfeed'), h = '', hide = hidden(), list = posts.filter(function (p) { return hide.indexOf(p.uid) < 0; });
    if (!user()) h += '<div class="cnote"><span>' + Q.tr('c.login') + '</span><button data-c="login">' + Q.tr('a.google') + '</button></div>';
    var sd = seeds(), pinned = sd.length && sd[0][0] === focusId ? sd.shift() : null;
    if (pinned) h += seedCard(pinned);
    h += list.map(card).join('');
    if (state === 'load') h += '<p class="cmsg">' + Q.tr('c.loading') + '</p>';
    else if (state === 'off') h += '<div class="cmsg">' + Q.ico('chat', 64) + '<p>' + Q.tr('c.off') + '</p></div>';
    else if (!list.length && !sd.length) h += '<div class="cmsg">' + Q.ico('chat', 64) + '<p>' + Q.tr('c.empty') + '</p></div>';
    if (more && state === 'ok') h += '<button class="cmore" data-c="more">' + Q.tr('c.more') + '</button>';
    else if (state !== 'load') h += sd.map(seedCard).join('');
    el.innerHTML = h;
    $('cnew').hidden = state === 'off';
  }
  function load(next) {
    if (!api()) { state = window.PQAuth && window.PQAuth.ready ? 'off' : 'load'; return render(); }
    var my = ++seq; state = 'load'; if (!next) { posts = []; last = null; } render();
    var jobs = [api().list(next ? last : null)];
    if (!next && focusId) jobs.push(api().get(focusId).catch(function () { return null; }));
    Promise.all(jobs).then(function (r) {
      if (my !== seq) return;
      var page = r[0], first = r[1];
      if (page.length) last = page[page.length - 1].snap;
      more = page.length === 10;
      if (first) posts = [first];
      page.forEach(function (p) { if (!posts.some(function (x) { return x.id === p.id; })) posts.push(p); });
      state = 'ok'; render();
    }, function () { if (my !== seq) return; state = 'off'; render(); });
  }

  /* ---- khung trượt từ dưới lên ---- */
  function close() { var el = $('csheet'); if (el) el.remove(); }
  function sheet(title, html) {
    close();
    var el = document.createElement('div'); el.id = 'csheet';
    el.innerHTML = '<div class="shbg" data-x></div><div class="shp" role="dialog" aria-modal="true" aria-label="' + Q.esc(title) + '"><h3>' + Q.esc(title) + '</h3>' + html + '<button class="shx" data-x>' + Q.tr('share.close') + '</button></div>';
    el.addEventListener('click', function (e) { if (e.target.closest('[data-x]')) close(); });
    el.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
    $('app').appendChild(el); return el;
  }
  function shrink(file) {
    return new Promise(function (ok, no) {
      var img = new Image(), url = URL.createObjectURL(file);
      img.onerror = function () { URL.revokeObjectURL(url); no(); };
      img.onload = function () {
        URL.revokeObjectURL(url);
        var max = 1080, q = .8, out;
        do {
          var k = Math.min(1, max / Math.max(img.width, img.height)), cv = document.createElement('canvas');
          cv.width = Math.round(img.width * k); cv.height = Math.round(img.height * k);
          cv.getContext('2d').drawImage(img, 0, 0, cv.width, cv.height);
          out = cv.toDataURL('image/jpeg', q); max *= .85; q = Math.max(.5, q - .07);
        } while (out.length > 390000 && max > 200);
        out.length <= 400000 ? ok(out) : no();
      };
      img.src = url;
    });
  }
  function compose() {
    if (!user()) return Q.signIn();
    var esc = Q.esc, img = '';
    var el = sheet(Q.tr('c.new'), '<form><textarea maxlength="1000" rows="4" required placeholder="' + esc(Q.tr('c.text')) + '" aria-label="' + esc(Q.tr('c.text')) + '"></textarea>' +
      '<select name="cat" aria-label="' + esc(Q.tr('c.cat')) + '">' + CATS.map(function (c) { return '<option value="' + c + '">' + Q.tr('c.' + c) + '</option>'; }).join('') + '</select>' +
      '<select name="place" aria-label="' + esc(Q.tr('c.place')) + '"><option value="">' + Q.tr('c.place') + '</option>' + Q.places.map(function (p) { return '<option value="' + p.id + '">' + esc(p.name) + '</option>'; }).join('') + '</select>' +
      '<label class="cfile">' + Q.ico('camera', 26) + '<span>' + Q.tr('c.photo') + '</span><input type="file" accept="image/*"></label><div class="cprev" hidden><img alt=""><button type="button">' + Q.tr('c.photorm') + '</button></div>' +
      '<p>' + Q.tr('c.note') + '</p><p class="cerr" role="alert" hidden></p><button type="submit" class="shcopy">' + Q.tr('c.send') + '</button></form>');
    var form = el.querySelector('form'), file = el.querySelector('input[type=file]'), prev = el.querySelector('.cprev'), err = el.querySelector('.cerr'), send = form.querySelector('[type=submit]');
    function fail(k) { err.textContent = Q.tr(k); err.hidden = false; }
    function setImg(v) { img = v; prev.hidden = !v; if (v) prev.querySelector('img').src = v; else file.value = ''; }
    file.onchange = function () { err.hidden = true; if (file.files[0]) { send.disabled = true; shrink(file.files[0]).then(setImg, function () { fail('c.big'); setImg(''); }).then(function () { send.disabled = false; }); } };
    prev.querySelector('button').onclick = function () { setImg(''); };
    form.onsubmit = function (e) {
      e.preventDefault();
      var text = form.querySelector('textarea').value.trim(); if (!text) return;
      send.disabled = true; send.textContent = Q.tr('c.sending'); err.hidden = true;
      api().create({ text: text, cat: form.cat.value, place: form.place.value, img: img }).then(function () { close(); Q.toast(Q.tr('c.posted')); focusId = null; load(); },
        function (er) { send.disabled = false; send.textContent = Q.tr('c.send'); fail(er && er.code === 'permission-denied' ? 'c.wait' : 'c.err'); });
    };
    el.querySelector('textarea').focus();
  }
  function options(p) {
    var u = user(), mine = u && u.uid === p.uid;
    var el = sheet(Q.tr('c.menu'), mine ? '<button class="cdel" data-a="del">' + Q.tr('c.del') + '</button>' :
      ['spam', 'bad', 'wrong', 'other'].map(function (r) { return '<button data-a="report" data-r="' + r + '">' + Q.ico('flag', 24) + Q.tr('c.report') + ': ' + Q.tr('c.r.' + r) + '</button>'; }).join('') + '<button data-a="hide">' + Q.tr('c.hide') + '</button>');
    var armed = false;
    el.addEventListener('click', function (e) {
      var b = e.target.closest('[data-a]'); if (!b) return;
      if (b.dataset.a === 'hide') { try { localStorage.setItem('pq_blocked', JSON.stringify(hidden().concat(p.uid))); } catch (x) {} close(); Q.toast(Q.tr('c.hidden')); return render(); }
      if (b.dataset.a === 'report') { close(); if (!u) return Q.signIn(); return api().report(p.id, b.dataset.r).then(function () { Q.toast(Q.tr('c.reported')); }, function () { Q.toast(Q.tr('c.err')); }); }
      if (!armed) { armed = true; b.textContent = Q.tr('c.delq'); return; }
      close(); api().remove(p.id).then(function () { posts = posts.filter(function (x) { return x.id !== p.id; }); Q.toast(Q.tr('c.deleted')); render(); }, function () { Q.toast(Q.tr('c.err')); });
    });
  }
  function like(p, btn) {
    var u = user(); if (!u) return Q.signIn();
    var i = p.likedBy.indexOf(u.uid), on = i < 0;
    if (on) p.likedBy.push(u.uid); else p.likedBy.splice(i, 1);
    render();
    api().like(p.id, on).catch(function () { var j = p.likedBy.indexOf(u.uid); if (on) p.likedBy.splice(j, 1); else p.likedBy.push(u.uid); render(); Q.toast(Q.tr('c.err')); });
  }
  $('cfeed').addEventListener('click', function (e) {
    var b = e.target.closest('[data-c]'); if (!b) return;
    var k = b.dataset.c, art = b.closest('[data-id]'), p = art && posts.filter(function (x) { return x.id === art.dataset.id; })[0];
    if (k === 'login') return Q.signIn();
    if (k === 'more') return load(true);
    if (b.dataset.seed) { var s = seeds().filter(function (x) { return x[0] === b.dataset.seed; })[0]; return Q.openShare(s[0], (s[3][window.I18N.lang] || s[3].en).slice(0, 80), 'post'); }
    if (!p) return;
    if (k === 'like') return like(p, b);
    if (k === 'share') return Q.openShare(p.id, p.text.slice(0, 80), 'post');
    if (k === 'menu') return options(p);
  });
  $('cnew').onclick = compose;
  window.addEventListener('hashchange', close);

  window.PQCommunity = {
    show: function (id) {
      Q = window.PQ;
      var changed = (id || null) !== focusId; focusId = id || null;
      if (changed || state !== 'ok') load(); else render();
      if (id) $('v-community').scrollTop = 0;
    },
    render: function () { Q = window.PQ; if (state === 'idle' || state === 'off' || state === 'load' && !posts.length) load(); else render(); },
    reset: function () { state = 'idle'; }
  };
})();
