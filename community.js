/* Tab Cộng đồng: bảng tin, đăng bài, thích, bình luận, trả lời, chia sẻ, báo cáo. Dữ liệu: PQAuth.community (auth.js), quyền: firestore.rules */
(function () {
  var $ = function (id) { return document.getElementById(id); };
  var Q, posts = [], last = null, more = false, state = 'idle', focusId = null, seq = 0;
  var opened = {}, coms = {}, counts = {}, drafts = {}, replyTo = {};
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
  function avatar(name, cls) { return '<span class="cav' + (cls || '') + '" aria-hidden="true">' + Q.esc(String(name || '?').charAt(0).toUpperCase()) + '</span>'; }
  function myName() { var u = user(); return u ? u.name || u.email || '' : ''; }
  function comment(p, m, isReply) {
    var u = user(), esc = Q.esc, canDel = u && (u.uid === m.uid || u.uid === p.uid);
    return '<div class="cm' + (isReply ? ' re' : '') + '" data-cm="' + esc(m.id) + '">' + avatar(m.name, ' sm') + '<div class="cmb"><div class="bub"><b>' + esc(m.name) + '</b><span>' + esc(m.text) + '</span></div><div class="cma"><small>' + esc(ago(m.time)) + '</small>' +
      '<button data-c="reply">' + Q.tr('c.reply') + '</button>' + (canDel ? '<button data-c="cdel">' + Q.tr('c.delc') + '</button>' : '') + (u && u.uid !== m.uid ? '<button data-c="creport">' + Q.tr('c.report') + '</button>' : '') + '</div></div></div>';
  }
  function thread(p) {
    var st = coms[p.id], hide = hidden(), h = '<div class="cthread">';
    if (!st || st === 'load') return h + '<p class="cmsg sm">' + Q.tr('c.loading') + '</p></div>';
    if (st === 'off') return h + '<p class="cmsg sm">' + Q.tr('c.coff') + '</p></div>';
    var list = st.filter(function (m) { return hide.indexOf(m.uid) < 0; }), ids = {};
    list.forEach(function (m) { ids[m.id] = 1; });
    list.filter(function (m) { return !m.parent || !ids[m.parent]; }).forEach(function (m) {
      h += comment(p, m, false) + list.filter(function (r) { return r.parent === m.id; }).map(function (r) { return comment(p, r, true); }).join('');
    });
    if (!list.length) h += '<p class="cmsg sm">' + Q.tr('c.nocm') + '</p>';
    var to = replyTo[p.id];
    if (to) h += '<div class="creto"><span>' + Q.esc(Q.tr('c.replying', { x: to.name })) + '</span><button data-c="noreply" aria-label="' + Q.esc(Q.tr('share.close')) + '">✕</button></div>';
    return h + (user() ? '<form class="cform">' + avatar(myName(), ' sm') + '<input maxlength="500" required enterkeyhint="send" value="' + Q.esc(drafts[p.id] || '') + '" placeholder="' + Q.esc(Q.tr('c.wcm')) + '" aria-label="' + Q.esc(Q.tr('c.wcm')) + '"><button type="submit">' + Q.tr('c.send') + '</button></form>'
      : '<button class="clogin" data-c="login">' + Q.tr('c.logincm') + '</button>') + '</div>';
  }
  function card(p) {
    var esc = Q.esc, u = user(), liked = !!(u && p.likedBy.indexOf(u.uid) > -1), place = Q.byId[p.place], n = counts[p.id] || 0;
    var img = typeof p.img === 'string' && JPEG.test(p.img) ? '<img class="cpic" src="' + p.img + '" alt="" loading="lazy">' : '';
    var stats = (p.likedBy.length ? '<span class="slikes">' + Q.ico('like', 18) + p.likedBy.length + '</span>' : '<span></span>') + (n ? '<button data-c="comment">' + esc(Q.tr(n === 1 ? 'c.ncm.1' : 'c.ncm', { n: n })) + '</button>' : '');
    return '<article class="cpost' + (p.id === focusId ? ' focus' : '') + '" data-id="' + esc(p.id) + '"><header>' + avatar(p.name) + '<span class="cwho"><b>' + esc(p.name) + '</b><small>' + esc(ago(p.time)) + ' · ' + esc(Q.tr('c.' + (CATS.indexOf(p.cat) > -1 ? p.cat : 'other'))) + '</small></span><button data-c="menu" aria-label="' + esc(Q.tr('c.menu')) + '">⋯</button></header>' +
      '<p class="ctext">' + esc(p.text) + '</p>' + img +
      (place ? '<button class="cplace" data-open="' + place.id + '">' + Q.ico('pin', 20) + esc(place.name) + '</button>' : '') +
      (p.likedBy.length || n ? '<div class="cstats">' + stats + '</div>' : '') +
      '<footer><button data-c="like" aria-pressed="' + liked + '" class="' + (liked ? 'on' : '') + '">' + Q.ico('like', 24) + '<span>' + esc(Q.tr('c.like')) + '</span></button>' +
      '<button data-c="comment" aria-expanded="' + !!opened[p.id] + '">' + Q.ico('comment', 24) + '<span>' + esc(Q.tr('c.cm')) + '</span></button>' +
      '<button data-c="share">' + Q.ico('share', 24) + '<span>' + esc(Q.tr('share.title')) + '</span></button></footer>' + (opened[p.id] ? thread(p) : '') + '</article>';
  }
  /* vẽ lại đúng một bài để không mất chữ đang gõ ở bài khác */
  function redraw(p) {
    var el = $('cfeed').querySelector('article[data-id="' + p.id + '"]'); if (!el) return;
    var t = document.createElement('div'); t.innerHTML = card(p); t.firstChild.style.animation = 'none'; el.replaceWith(t.firstChild);
  }
  function loadComments(p) {
    if (!coms[p.id] || coms[p.id] === 'off') coms[p.id] = 'load';
    redraw(p);
    api().comments(p.id).then(function (l) { coms[p.id] = l; counts[p.id] = l.length; redraw(p); }, function () { coms[p.id] = 'off'; redraw(p); });
  }
  function loadCounts(list) {
    if (!api() || !api().commentCount) return;
    list.forEach(function (p) { api().commentCount(p.id).then(function (n) { if (n !== counts[p.id]) { counts[p.id] = n; if (!opened[p.id]) redraw(p); } }, function () {}); });
  }
  function sendComment(p, form) {
    var input = form.querySelector('input'), btn = form.querySelector('button'), text = input.value.trim(); if (!text || btn.disabled) return;
    btn.disabled = true;
    api().addComment(p.id, { text: text, parent: replyTo[p.id] ? replyTo[p.id].id : '' }).then(function () { delete drafts[p.id]; delete replyTo[p.id]; loadComments(p); },
      function (er) { btn.disabled = false; Q.toast(Q.tr(er && er.code === 'permission-denied' ? 'c.cwait' : 'c.err')); });
  }
  function composerBar() {
    var u = user();
    return '<div class="cbar"><div class="cbtop">' + (u ? avatar(myName()) : '<span class="cav">' + Q.ico('user', 26) + '</span>') + '<button data-c="new">' + Q.esc(Q.tr('c.mind')) + '</button></div>' +
      '<div class="cbrow"><button data-c="newphoto">' + Q.ico('photo', 24) + Q.tr('c.photo1') + '</button><button data-c="newplace">' + Q.ico('pin', 24) + Q.tr('c.place1') + '</button></div></div>';
  }
  function render() {
    var el = $('cfeed'), h = '', hide = hidden(), list = posts.filter(function (p) { return hide.indexOf(p.uid) < 0; });
    if (state !== 'off') h += composerBar();
    if (!user()) h += '<div class="cnote"><span>' + Q.tr('c.login') + '</span><button data-c="login">' + Q.tr('a.google') + '</button></div>';
    h += list.map(card).join('');
    if (state === 'load') h += '<p class="cmsg">' + Q.tr('c.loading') + '</p>';
    else if (state === 'off') h += '<div class="cmsg">' + Q.ico('chat', 64) + '<p>' + Q.tr('c.off') + '</p></div>';
    else if (!list.length) h += '<div class="cmsg">' + Q.ico('chat', 64) + '<p>' + Q.tr('c.empty') + '</p></div>';
    if (more && state === 'ok') h += '<button class="cmore" data-c="more">' + Q.tr('c.more') + '</button>';
    el.innerHTML = h;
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
      state = 'ok'; render(); loadCounts(posts);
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
  function compose(mode) {
    if (!user()) return Q.signIn();
    var esc = Q.esc, img = '';
    var places = Q.places.filter(function (p) { return p.cur; }).sort(function (a, b) { return a.name.localeCompare(b.name); });
    close();
    var el = document.createElement('div'); el.id = 'csheet'; el.className = 'full';
    el.innerHTML = '<form class="shp" role="dialog" aria-modal="true" aria-label="' + esc(Q.tr('c.create')) + '"><div class="ctop"><button type="button" data-x aria-label="' + esc(Q.tr('share.close')) + '">✕</button><h3>' + Q.tr('c.create') + '</h3><button type="submit" class="shcopy" disabled>' + Q.tr('c.send') + '</button></div>' +
      '<div class="cme">' + avatar(myName()) + '<div><b>' + esc(myName()) + '</b><div class="cchips"><select name="cat" aria-label="' + esc(Q.tr('c.cat')) + '">' + CATS.map(function (k) { return '<option value="' + k + '"' + (k === 'other' ? ' selected' : '') + '>' + Q.tr('c.' + k) + '</option>'; }).join('') + '</select>' +
      '<select name="place" aria-label="' + esc(Q.tr('c.place')) + '"><option value="">📍 ' + Q.tr('c.place1') + '</option>' + places.map(function (p) { return '<option value="' + p.id + '">' + esc(p.name) + '</option>'; }).join('') + '</select></div></div></div>' +
      '<div class="cbody"><textarea maxlength="1000" rows="5" placeholder="' + esc(Q.tr('c.mind')) + '" aria-label="' + esc(Q.tr('c.text')) + '"></textarea>' +
      '<div class="cprev" hidden><img alt=""><button type="button" aria-label="' + esc(Q.tr('c.photorm')) + '">✕</button></div><p class="cerr" role="alert" hidden></p><p>' + Q.tr('c.note') + '</p></div>' +
      '<label class="cfile">' + Q.ico('photo', 28) + '<span>' + Q.tr('c.addphoto') + '</span><input type="file" accept="image/*"></label></form>';
    $('app').appendChild(el);
    var form = el.querySelector('form'), file = el.querySelector('input[type=file]'), prev = el.querySelector('.cprev'), err = el.querySelector('.cerr'), send = form.querySelector('[type=submit]'), area = form.querySelector('textarea'), busy = false;
    function ready() { send.disabled = busy || !area.value.trim(); }
    function fail(k) { err.textContent = Q.tr(k); err.hidden = false; }
    function setImg(v) { img = v; prev.hidden = !v; if (v) prev.querySelector('img').src = v; else file.value = ''; }
    el.querySelector('[data-x]').onclick = close;
    el.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
    area.oninput = ready;
    file.onchange = function () { err.hidden = true; if (file.files[0]) { busy = true; ready(); shrink(file.files[0]).then(setImg, function () { fail('c.big'); setImg(''); }).then(function () { busy = false; ready(); }); } };
    prev.querySelector('button').onclick = function () { setImg(''); };
    form.onsubmit = function (e) {
      e.preventDefault();
      var text = area.value.trim(); if (!text) return;
      busy = true; ready(); send.textContent = Q.tr('c.sending'); err.hidden = true;
      api().create({ text: text, cat: form.cat.value, place: form.place.value, img: img }).then(function () { close(); Q.toast(Q.tr('c.posted')); focusId = null; load(); },
        function (er) { busy = false; ready(); send.textContent = Q.tr('c.send'); fail(er && er.code === 'permission-denied' ? 'c.wait' : 'c.err'); });
    };
    if (mode === 'newphoto') file.click(); else if (mode === 'newplace') form.place.focus(); else area.focus();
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
    redraw(p);
    api().like(p.id, on).catch(function () { var j = p.likedBy.indexOf(u.uid); if (on) p.likedBy.splice(j, 1); else p.likedBy.push(u.uid); redraw(p); Q.toast(Q.tr('c.err')); });
  }
  function postOf(el) { var a = el.closest('article[data-id]'); return a && posts.filter(function (x) { return x.id === a.dataset.id; })[0]; }
  $('cfeed').addEventListener('click', function (e) {
    var b = e.target.closest('[data-c]'); if (!b) return;
    var k = b.dataset.c, p = postOf(b);
    if (k === 'login') return Q.signIn();
    if (k === 'more') return load(true);
    if (k === 'new' || k === 'newphoto' || k === 'newplace') return compose(k);
    if (!p) return;
    if (k === 'like') return like(p, b);
    if (k === 'share') return Q.openShare(p.id, p.text.slice(0, 80), 'post');
    if (k === 'menu') return options(p);
    if (k === 'comment') { opened[p.id] = !opened[p.id]; return opened[p.id] ? loadComments(p) : redraw(p); }
    if (k === 'noreply') { delete replyTo[p.id]; return redraw(p); }
    var row = b.closest('[data-cm]'), m = row && coms[p.id].filter(function (x) { return x.id === row.dataset.cm; })[0];
    if (!m) return;
    if (k === 'reply') {
      if (!user()) return Q.signIn();
      replyTo[p.id] = { id: m.parent || m.id, name: m.name }; redraw(p);
      return $('cfeed').querySelector('article[data-id="' + p.id + '"] .cform input').focus();
    }
    if (k === 'creport') return api().report(p.id + '~' + m.id, 'bad').then(function () { Q.toast(Q.tr('c.reported')); }, function () { Q.toast(Q.tr('c.err')); });
    if (k === 'cdel') {
      if (!b.dataset.armed) { b.dataset.armed = 1; b.textContent = Q.tr('c.delq'); return; }
      api().removeComment(p.id, m.id).then(function () { loadComments(p); }, function () { Q.toast(Q.tr('c.err')); });
    }
  });
  $('cfeed').addEventListener('input', function (e) { var p = e.target.closest('.cform') && postOf(e.target); if (p) drafts[p.id] = e.target.value; });
  $('cfeed').addEventListener('submit', function (e) { e.preventDefault(); var p = postOf(e.target); if (p) sendComment(p, e.target); });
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
