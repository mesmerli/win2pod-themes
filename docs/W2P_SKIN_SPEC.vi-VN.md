# Đặc tả gói giao diện Win2Pod `.w2p-skin`

Tài liệu này hướng dẫn cách tạo, đóng gói và kiểm thử gói giao diện ngoài (`.w2p-skin`) cho Win2Pod.

---

## 1. Tổng quan & Giới hạn bảo mật

- **Định dạng**: Tệp ZIP chuẩn đổi đuôi thành `.w2p-skin`.
- **Chỉ dữ liệu**: Không cho phép chạy script; CSS chỉ chấp nhận thuộc tính `--w2p-*` đã lọc.
- **Giới hạn**: `skin.json` (**256 KB**), CSS (**64 KB**), ảnh PNG (**4 MB**).

---

## 2. Cấu trúc thư mục

```text
my-theme/
├── skin.json        # [Bắt buộc] Tệp cấu hình giao diện
├── preview.png      # [Tùy chọn] Ảnh xem trước
├── bg_main.png      # [Tùy chọn] Nền cửa sổ chính
├── bg_mini.png      # [Tùy chọn] Nền trình phát nhỏ
├── bg_eq.png        # [Tùy chọn] Nền bộ cân bằng âm thanh
└── viscolor.txt     # [Tùy chọn] Màu phổ Winamp
```

---

## 3. Ví dụ & Đóng gói

```json
{
  "format_version": 1,
  "id": "midnight-neon",
  "name": "Midnight Neon",
  "author": "Your Name",
  "version": "1.0.0",
  "description": "Xanh navy đậm kết hợp điểm nhấn neon xanh ngọc",
  "is_dark": true,
  "palette": {
    "bg_panel": "#0B1020",
    "bg_header": "#0F172A",
    "bg_card": "#111C33",
    "border_subtle": "#243B64",
    "window_rounding": 8.0,
    "card_rounding": 6.0,
    "button_rounding": 4.0,
    "text_primary": "#E2E8F0",
    "text_secondary": "#94A3B8",
    "accent_primary": "#22D3EE",
    "accent_secondary": "#34D399",
    "vfd_bg": "#060B14",
    "vfd_fg": "#34D399"
  }
}
```

```powershell
Compress-Archive -Path .\skin.json, .\* -DestinationPath ..\midnight-neon.zip -Force
Move-Item ..\midnight-neon.zip ..\midnight-neon.w2p-skin -Force
```

---

## 4. Cài đặt

1. Kéo thả tệp `.w2p-skin` vào cửa sổ Win2Pod.
2. Nhập từ mục Cài đặt.
3. Chép vào `%APPDATA%\Win2Pod\skins\`.

---

## 5. Prompt mẫu cho AI

```text
Hãy tạo tệp `skin.json` hợp lệ theo đặc tả `.w2p-skin` của Win2Pod.
Phong cách: [vd: neon cyberpunk / quán cà phê tối ấm / tối giản sáng]
Chế độ: [is_dark: true / false]
Yêu cầu: format_version = 1; bắt buộc id, name, palette; màu #RRGGBB hoặc #RRGGBBAA có độ tương phản tốt; chỉ xuất JSON hợp lệ không chú thích.
```
