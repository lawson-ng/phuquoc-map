/* Đăng nhập bằng Google (Firebase Auth). Tải dạng module, phát sự kiện 'pqauth' khi trạng thái đổi. */
import { initializeApp } from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js';
import { getAuth, GoogleAuthProvider, signInWithPopup, onAuthStateChanged, signOut } from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js';
import { getFirestore, doc, getDoc, setDoc, serverTimestamp } from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore-lite.js';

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
} else { A.ready = true; emit(); }
