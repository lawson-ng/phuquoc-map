/* Cấu hình Firebase cho đăng nhập bằng số điện thoại.
   Cách lấy: Firebase Console → Project settings → Your apps → Web app → "firebaseConfig".
   Sau đó dán 6 giá trị vào dưới đây (khoá web của Firebase không phải là bí mật, nhưng cần giới hạn
   domain được phép trong Authentication → Settings → Authorized domains).
   Để null thì nút Đăng nhập hiện thông báo "chưa cấu hình". */
window.FIREBASE_CONFIG = {
  apiKey: "AIzaSyB0wUHXaUzXp1FWIf_p7bMrbXHtRC1vMiQ",
  authDomain: "phuquoc-map-28831.firebaseapp.com",
  projectId: "phuquoc-map-28831",
  storageBucket: "phuquoc-map-28831.firebasestorage.app",
  messagingSenderId: "6643309905",
  appId: "1:6643309905:web:7d51e6a1a1e00a87de8770"
};
/* Ví dụ:
window.FIREBASE_CONFIG = {
  apiKey: "...", authDomain: "ten-du-an.firebaseapp.com", projectId: "ten-du-an",
  storageBucket: "ten-du-an.appspot.com", messagingSenderId: "...", appId: "..."
}; */
