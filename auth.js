/* Đăng nhập bằng Google (Firebase Auth). Tải dạng module, phát sự kiện 'pqauth' khi trạng thái đổi. */
import { initializeApp } from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js';
import { getAuth, GoogleAuthProvider, signInWithPopup, onAuthStateChanged, signOut } from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js';

var A = window.PQAuth = { enabled: !!window.FIREBASE_CONFIG, user: null, ready: false };
function emit() { document.dispatchEvent(new CustomEvent('pqauth')); }

if (A.enabled) {
  var app = initializeApp(window.FIREBASE_CONFIG), auth = getAuth(app), google = new GoogleAuthProvider();
  google.setCustomParameters({ prompt: 'select_account' });
  onAuthStateChanged(auth, function (u) { A.user = u ? { uid: u.uid, name: u.displayName || u.email || '', email: u.email || '' } : null; A.ready = true; emit(); });
  /* Phải gọi ngay trong lượt bấm, nếu không trình duyệt chặn cửa sổ đăng nhập */
  A.signIn = function (lang) { auth.languageCode = lang || 'vi'; return signInWithPopup(auth, google); };
  A.signOut = function () { return signOut(auth); };
} else { A.ready = true; emit(); }
