/* Cấu hình Firebase cho đăng nhập bằng số điện thoại.
   Cách lấy: Firebase Console → Project settings → Your apps → Web app → "firebaseConfig".
   Sau đó dán 6 giá trị vào dưới đây (khoá web của Firebase không phải là bí mật, nhưng cần giới hạn
   domain được phép trong Authentication → Settings → Authorized domains).
   Để null thì nút Đăng nhập hiện thông báo "chưa cấu hình". */
window.FIREBASE_CONFIG = null;
/* Ví dụ:
window.FIREBASE_CONFIG = {
  apiKey: "...", authDomain: "ten-du-an.firebaseapp.com", projectId: "ten-du-an",
  storageBucket: "ten-du-an.appspot.com", messagingSenderId: "...", appId: "..."
}; */
