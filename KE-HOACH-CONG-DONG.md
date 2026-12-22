# Kế hoạch tab "Cộng đồng"

Lập ngày 22/12/2026, tham khảo đề xuất của ChatGPT.

## Giai đoạn 1 (làm ngay)

- **Bảng tin:** bài mới nhất ở trên, mỗi lần tải 10 bài, có nút "Xem thêm".
- **Đăng bài:** cần đăng nhập Google. Nội dung tối đa 1000 ký tự, 1 ảnh (nén trên máy còn khoảng 300 KB), chủ đề, địa điểm (không bắt buộc).
- **Tương tác:** ai cũng đọc được; thích (mỗi người 1 lần); chia sẻ bằng link; xoá bài của mình.
- **An toàn (vì không duyệt trước):** báo cáo bài, ẩn người đăng trên máy mình, mỗi tài khoản 1 bài/phút (chặn bằng quy tắc Firestore).

## Để sau

Bình luận, theo dõi, nhắn tin, video, duyệt bằng AI, tự dịch, App Check, trang quản trị.

## Dữ liệu (Firestore, gói miễn phí)

| Đường dẫn | Nội dung | Quyền |
|---|---|---|
| `posts/{id}` | uid, name, text, cat, place, img, likedBy, created | ai cũng đọc; đăng nhập mới tạo; chủ bài được xoá; người khác chỉ thêm/bỏ lượt thích của mình |
| `rate/{uid}` | at | chống đăng dồn dập |
| `reports/{postId_uid}` | post, uid, reason, created | chỉ ghi; xem trong Firebase Console |
| `users/{uid}` | saved | chỉ chủ tài khoản |

Ảnh nằm ngay trong bài (không dùng Storage vì cần gói trả phí).

## Việc chủ dự án cần làm

1. Bật Firestore (khu vực `asia-southeast1`, không đổi lại được) và đăng `firestore.rules`.
2. Thỉnh thoảng mở Firebase Console → Firestore → `reports`, xoá bài vi phạm trong `posts`.

## Rủi ro cần biết

Không duyệt trước thì có thể xuất hiện spam hoặc nội dung vi phạm, và người vận hành trang chịu trách nhiệm. Trang mạng xã hội cho người dùng Việt Nam còn có quy định đăng ký (Nghị định 147/2024/NĐ-CP); nên hỏi người nắm pháp lý trước khi quảng bá rộng.
