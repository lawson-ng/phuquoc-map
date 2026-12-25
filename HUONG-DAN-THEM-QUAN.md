# Thêm một quán hoặc dịch vụ

Chỉ thêm khi chủ quán đã đồng ý và bạn đã xác minh (đến tận nơi hoặc gọi số trên biển hiệu). Không ghi thông tin phỏng đoán.

Mở `shops.js`, thêm một mục vào `window.SHOPS`. Các giá trị trong `<...>` thay bằng thông tin thật; trường nào không có thì bỏ hẳn.

```js
{ id: '<mã địa điểm có sẵn, xem cuối link #/place/...>',
  verified: '<ngày xác minh, dạng YYYY-MM-DD>',
  phone: '<số gọi>', zalo: '<số Zalo>', whatsapp: '<số WhatsApp>',
  hours: '<giờ mở cửa>',
  prices: [['<món hoặc dịch vụ>', '<giá>']],
  note: { vi: '<giới thiệu>', en: '<tiếng Anh>', ru: '<tiếng Nga>', ko: '<tiếng Hàn>' },
  photos: ['img/shops/<tên ảnh>.jpg'] },
```

Quán chưa có trên bản đồ: đặt `id` mới (`s1`, `s2`, ...) và thêm `name`, `cat` (`food`, `cafe`, `hotel`, `rent`, `fun`, `util`), `sub` (`restaurant`, `cafe`, `guesthouse`, `massage`, ... như trong `data.js`), `addr`, `area`, `lat`, `lon`.

Ảnh: chỉ dùng ảnh chủ quán cho phép, thu nhỏ còn cạnh dài khoảng 1200px.

Sau khi sửa: tăng `?v=` trong `index.html`, commit và push.

Số Zalo hoặc email để chủ quán liên hệ bạn: điền vào `CONTACT` đầu file `biz.js`. Repo công khai, nên chỉ điền số bạn chấp nhận công khai.

Báo cáo "thông tin sai" nằm trong Firestore, mục `reports`, trường `post` bắt đầu bằng `shop~`.
