# 🎓 Thiệp Mời Lễ Tốt Nghiệp — Phạm Thành Nam (UTT · 73DCTT22)

Web thiệp mời Lễ Tốt Nghiệp hiện đại, tương thích hoàn hảo cả **Mobile** và **Desktop Web**, thiết kế theo phong cách lụa sang trọng kết hợp nhận diện **Trường Đại học Công nghệ Giao thông Vận tải (UTT)** và chất **IT / Developer**.

## ✨ Tính năng nổi bật

- **Thiệp chính chuẩn mẫu 2 dải băng tốt nghiệp (Graduation Stoles)**: Tông màu **Cam UTT (`#F37021`) + Xanh Navy học thuật (`#0F2547`)**, nền lụa trắng ngọc trai kết hợp họa tiết mạch số tinh tế.
- **Banner & Logo UTT**: Cách điệu biểu tượng cầu dây văng U-T-T và sắc cam nhận diện Trường ĐH Công nghệ Giao thông Vận tải.
- **Phong cách IT hiện đại**: Khối Terminal `graduation-release.ts` có thể bấm `Run Celebrate` để bắn pháo hoa chúc mừng.
- **Đếm ngược trực tiếp** đến ngày **26/12/2026**.
- **Chỉ đường Google Maps & Lưu lịch (`.ics`)** trực tiếp vào điện thoại (iOS / Android / Google Calendar).
- **Xác nhận tham dự (RSVP) & Bảng lời chúc** tương tác.
- **Tạo link mời cá nhân hóa**: Thêm `?to=Tên+Bạn` vào cuối link (hoặc dùng ô tạo link ở cuối trang) để hiển thị lời mời riêng cho từng người bạn.
- **Nút nổi góc dưới bên phải**: Pháo hoa, cuộn nhanh, và bật/tắt nhạc nền du dương.

## 🛠️ Tùy chỉnh thông tin

Mọi thông tin (giờ tổ chức, địa điểm, lời mời, lịch trình, lời chúc mẫu) nằm gọn trong file:
- `src/config/invitation.ts`

## 🚀 Chạy local & Đẩy lên Vercel

### 1. Chạy thử trên máy:
```bash
npm install
npm run dev
```

### 2. Đẩy lên Vercel (miễn phí, mở được ngay trên Web & Mobile):
- **Cách 1 (Khuyên dùng - qua GitHub):**
  1. Push thư mục dự án này lên một repository GitHub.
  2. Vào [vercel.com](https://vercel.com) → **Add New Project** → Chọn repo vừa tạo.
  3. Vercel tự nhận diện **Vite** (`npm run build`, output `dist`) → Bấm **Deploy** là xong!
- **Cách 2 (Qua CLI):**
  ```bash
  npx vercel
  ```
