/* Đăng nhập bằng số điện thoại (Firebase Auth). Tải dạng module, phát sự kiện 'pqauth' khi trạng thái đổi. */
import { initializeApp } from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js';
import { getAuth, RecaptchaVerifier, signInWithPhoneNumber, onAuthStateChanged, signOut } from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js';

var A = window.PQAuth = { enabled: !!window.FIREBASE_CONFIG, user: null, ready: false };
function emit() { document.dispatchEvent(new CustomEvent('pqauth')); }

if (A.enabled) {
  var app = initializeApp(window.FIREBASE_CONFIG), auth = getAuth(app), conf = null, rv = null;
  auth.languageCode = 'vi';
  onAuthStateChanged(auth, function (u) { A.user = u ? { uid: u.uid, phone: u.phoneNumber } : null; A.ready = true; emit(); });
  /* 0912345678 / 912345678 / +84912345678 → +84912345678 */
  A.toE164 = function (raw) {
    var s = String(raw || '').replace(/[\s.\-()]/g, '');
    if (/^\+84\d{9}$/.test(s)) return s;
    if (/^0\d{9}$/.test(s)) return '+84' + s.slice(1);
    if (/^84\d{9}$/.test(s)) return '+' + s;
    if (/^[35789]\d{8}$/.test(s)) return '+84' + s;
    return null;
  };
  A.sendCode = function (e164) {
    if (rv) { try { rv.clear(); } catch (e) {} rv = null; }
    rv = new RecaptchaVerifier(auth, 'recaptcha-container', { size: 'invisible' });
    return signInWithPhoneNumber(auth, e164, rv).then(function (c) { conf = c; });
  };
  A.confirm = function (code) { if (!conf) return Promise.reject({ code: 'app/no-session' }); return conf.confirm(code); };
  A.signOut = function () { return signOut(auth); };
} else { A.ready = true; emit(); }
