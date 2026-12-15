# admin-bangbang

Website giới thiệu BBTank Mobile.

## Nội dung hiện có

- Android: tải trực tiếp APK 0.1.2 tại `/downloads/BBtank-0.1.2.apk`
- iOS: tham gia TestFlight tại https://testflight.apple.com/join/m7HTXTJW
- Tin tức, hướng dẫn và bảng xếp hạng mẫu
- Khu vực cộng đồng Facebook, Discord và Zalo

## Chạy thử

Mở `index.html` trực tiếp trên trình duyệt hoặc chạy máy chủ tĩnh trong thư mục này:

```bash
python3 -m http.server 8000
```

Sau đó truy cập `http://localhost:8000`.

## Render: URL gọn không có `.html`

Trong Render Dashboard, mở Static Site → **Redirects/Rewrites** và tạo các rule sau với Action **Rewrite**:

| Source | Destination |
|---|---|
| `/home` | `/index.html` |
| `/news` | `/news.html` |
| `/guide` | `/guide.html` |
| `/ranking` | `/ranking.html` |

Các đường dẫn điều hướng trong web đã dùng `/home`, `/news`, `/guide` và `/ranking`. Nếu chưa thêm các rewrite này trên Render, các đường dẫn gọn có thể trả về 404.
