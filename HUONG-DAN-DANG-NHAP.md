# Đăng nhập bằng Google (Firebase)

1. Firebase Console → **Authentication → Sign-in method → Google → Enable**, chọn email hỗ trợ.
2. **Authentication → Settings → Authorized domains**: có `lawson-ng.github.io` (`localhost` có sẵn để thử).
3. Cấu hình web nằm trong `firebase-config.js`. Khoá web của Firebase không phải bí mật; nên giới hạn API key theo HTTP referrer trong Google Cloud Console.

Đăng nhập dùng cửa sổ bật lên (`signInWithPopup`). Trình duyệt nằm trong ứng dụng chat có thể bị Google chặn; mở bằng Safari/Chrome.

Đăng nhập số điện thoại đã được gỡ vì gửi SMS cần gói Blaze (trả phí).

## Giới hạn hiện tại
- Địa điểm đã lưu nằm trong `localStorage` của thiết bị (theo mã tài khoản), chưa đồng bộ giữa các máy. Muốn đồng bộ cần thêm Firestore và quy tắc bảo mật.
