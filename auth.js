/* Đăng nhập bằng Google (Firebase Auth). Tải dạng module, phát sự kiện 'pqauth' khi trạng thái đổi. */
import { initializeApp } from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js';
import { getAuth, GoogleAuthProvider, signInWithPopup, onAuthStateChanged, signOut } from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js';
import { getFirestore, doc, getDoc, setDoc, serverTimestamp, collection, query, orderBy, limit, startAfter, getDocs, deleteDoc, updateDoc, writeBatch, getCount, arrayUnion, arrayRemove } from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore-lite.js';

var A = window.PQAuth = { enabled: !!window.FIREBASE_CONFIG, user: null, ready: false };
function emit() { document.dispatchEvent(new CustomEvent('pqauth')); }

if (A.enabled) {
  var app = initializeApp(window.FIREBASE_CONFIG), auth = getAuth(app), google = new GoogleAuthProvider();
  google.setCustomParameters({ prompt: 'select_account' });
  onAuthStateChanged(auth, function (u) { A.user = u ? { uid: u.uid, name: u.displayName || u.email || '', email: u.email || '' } : null; A.ready = true; emit(); });
  /* Phải gọi ngay trong lượt bấm, nếu không trình duyệt chặn cửa sổ đăng nhập */
  A.signIn = function (lang) { auth.languageCode = lang || 'vi'; return signInWithPopup(auth, google); };
  A.signOut = function () { return signOut(auth); };
  /* Danh sách đã lưu theo tài khoản: users/{uid} (quyền xem ở firestore.rules) */
  var db = getFirestore(app);
  A.loadSaved = function (uid) { return getDoc(doc(db, 'users', uid)).then(function (s) { return s.exists() ? s.data().saved || [] : null; }); };
  A.saveSaved = function (uid, list) { return setDoc(doc(db, 'users', uid), { saved: list.slice(0, 500), updated: serverTimestamp() }); };
  /* Cộng đồng: đọc không cần đăng nhập */
  var row = function (s) { var d = s.data(); d.id = s.id; d.time = d.created ? d.created.toMillis() : Date.now(); d.snap = s; return d; };
  A.community = {
    list: function (after) {
      var q = [collection(db, 'posts'), orderBy('created', 'desc'), limit(10)]; if (after) q.push(startAfter(after));
      return getDocs(query.apply(null, q)).then(function (r) { return r.docs.map(row); });
    },
    get: function (id) { return getDoc(doc(db, 'posts', id)).then(function (s) { return s.exists() ? row(s) : null; }); },
    create: function (data) {
      var u = auth.currentUser, ref = doc(collection(db, 'posts')), b = writeBatch(db);
      b.set(doc(db, 'rate', u.uid), { at: serverTimestamp() });
      b.set(ref, { uid: u.uid, name: u.displayName || u.email || '', text: data.text, cat: data.cat, place: data.place, img: data.img, likedBy: [], created: serverTimestamp() });
      return b.commit().then(function () { return ref.id; });
    },
    remove: function (id) { return deleteDoc(doc(db, 'posts', id)); },
    like: function (id, on) { return updateDoc(doc(db, 'posts', id), { likedBy: (on ? arrayUnion : arrayRemove)(auth.currentUser.uid) }); },
    comments: function (pid) { return getDocs(query(collection(db, 'posts', pid, 'comments'), orderBy('created', 'asc'), limit(200))).then(function (r) { return r.docs.map(function (s) { var d = s.data(); return { id: s.id, uid: d.uid, name: d.name, text: d.text, parent: d.parent, time: d.created.toMillis() }; }); }); },
    commentCount: function (pid) { return getCount(collection(db, 'posts', pid, 'comments')).then(function (r) { return r.data().count; }); },
    addComment: function (pid, data) {
      var u = auth.currentUser, b = writeBatch(db);
      b.set(doc(db, 'crate', u.uid), { at: serverTimestamp() });
      b.set(doc(collection(db, 'posts', pid, 'comments')), { uid: u.uid, name: u.displayName || u.email || '', text: data.text, parent: data.parent, created: serverTimestamp() });
      return b.commit();
    },
    removeComment: function (pid, cid) { return deleteDoc(doc(db, 'posts', pid, 'comments', cid)); },
    report: function (id, reason) { var u = auth.currentUser.uid; return setDoc(doc(db, 'reports', id + '_' + u), { post: id, uid: u, reason: reason, created: serverTimestamp() }); }
  };
} else { A.ready = true; emit(); }
