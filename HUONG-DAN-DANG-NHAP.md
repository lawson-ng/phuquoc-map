# Bật đăng nhập bằng số điện thoại (Firebase)

Code đã có sẵn (`auth.js`, giao diện trong `app.js`). Chỉ cần tạo project Firebase và dán cấu hình. Khi `firebase-config.js` còn `null`, nút Đăng nhập hiện thông báo "chưa cấu hình".

1. Vào https://console.firebase.google.com → **Add project**.
2. **Build → Authentication → Get started → Sign-in method → Phone → Enable**.
3. Đổi project sang gói **Blaze** (cần gắn thẻ thanh toán; SMS tính phí theo từng tin, xem bảng giá theo quốc gia tại https://firebase.google.com/pricing). Nên đặt **ngân sách và cảnh báo** trong Google Cloud Billing.
4. **Authentication → Settings → Authorized domains**: thêm `lawson-ng.github.io`. (`localhost` đã có sẵn để thử.)
5. **Project settings → Your apps → Web (</>)** → copy `firebaseConfig`, dán vào `firebase-config.js` (thay `null`).
6. Tuỳ chọn khi thử: **Authentication → Sign-in method → Phone → Phone numbers for testing**, thêm số thử và mã cố định để không tốn SMS.
7. Chống lạm dụng: ở Google Cloud Console, giới hạn API key theo **HTTP referrer** `https://lawson-ng.github.io/*`; bật SMS region policy chỉ cho phép Việt Nam nếu cần.
8. Commit và push `firebase-config.js`. Khoá web của Firebase không phải bí mật, nhưng bước 4 và 7 là lớp bảo vệ thật.

## Giới hạn hiện tại
- Danh sách địa điểm đã lưu nằm trong `localStorage` của thiết bị (theo mã tài khoản), chưa đồng bộ giữa các máy. Muốn đồng bộ cần thêm Firestore và quy tắc bảo mật.
- Tin nhắn SMS có thể gặp quy định tên thương hiệu (Sender ID) của Việt Nam; nếu SMS không tới, nên thử số thử ở bước 6 rồi kiểm tra với nhà cung cấp.
