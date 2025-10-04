# 🎉 CẬP NHẬT LÊN VERSION 1.2.0

## ✨ Những gì mới:

1. **⌨️ Phím tắt tùy chỉnh** - Tránh conflict với DevTools
2. **🔗 Tùy chọn link format** - Plain URL hoặc Hyperlink
3. **⚙️ Settings page** - Cài đặt chuyên nghiệp
4. **💾 Quick toggle** - Chuyển đổi nhanh trong popup

---

## 🔄 CÁCH CẬP NHẬT:

### Bước 1: Reload Extension
```
1. Vào chrome://extensions/
2. Tìm "Smart Copy - Copy với Format"
3. Click nút reload (↻)
4. ✅ Version hiển thị: 1.2.0
```

### Bước 2: Cấu hình phím tắt (Khuyến nghị)
```
1. Vào chrome://extensions/shortcuts
2. Tìm "Smart Copy - Copy với Format"
3. Click vào ô "Copy nội dung với format..."
4. Nhấn tổ hợp phím bạn muốn (ví dụ: Alt+C)
5. Click OK
```

**💡 Gợi ý phím tắt:**
- `Alt+C` - Đơn giản nhất
- `Ctrl+Alt+C` - An toàn
- `Alt+Shift+V` - Gần phím Paste
- `Ctrl+Shift+X` - Ít conflict

**⚠️ Tránh:**
- `Ctrl+Shift+C` / `Cmd+Shift+C` (DevTools)
- `Ctrl+C` (Copy thường)
- `Ctrl+V` (Paste)

### Bước 3: Chọn định dạng hình ảnh
```
CÁCH 1 - Quick (Trong popup):
1. Click icon extension
2. Toggle "🔗 Link text thuần"
   - BẬT (mặc định) = Plain URL: https://...
   - TẮT = Hyperlink: <a>Image</a>
3. Xong!

CÁCH 2 - Chi tiết (Settings page):
1. Right click icon → Options
2. Trong "🖼️ Định dạng hình ảnh"
3. Toggle theo ý muốn
4. Xem ví dụ output
5. Click "💾 Lưu cài đặt"
```

---

## 🧪 TEST SAU KHI CẬP NHẬT:

### Test 1: Phím tắt
```
1. Mở bất kỳ trang web nào
2. Select text + image
3. Nhấn phím tắt của bạn (ví dụ: Alt+C)
4. ✅ Thông báo "Đã copy thành công!"
5. Paste vào Google Docs
6. ✅ Kiểm tra format và image
```

### Test 2: Plain URL mode
```
1. Click icon → Đảm bảo toggle BẬT
2. Select content có image
3. Copy (phím tắt hoặc chuột phải)
4. Paste vào Google Docs
5. ✅ Image hiển thị dưới dạng: https://example.com/image.jpg
```

### Test 3: Hyperlink mode
```
1. Click icon → TẮT toggle "Link text thuần"
2. Select content có image
3. Copy
4. Paste vào Google Docs
5. ✅ Image hiển thị dưới dạng link có thể click
```

### Test 4: Settings persistence
```
1. Thay đổi setting (toggle on/off)
2. Đóng popup
3. Mở lại popup
4. ✅ Setting vẫn giữ nguyên
5. Reload extension
6. ✅ Setting vẫn được lưu
```

---

## 📋 CHECKLIST SAU CẬP NHẬT:

- [ ] Extension đã reload (version 1.2.0)
- [ ] Đã set phím tắt mới (tránh conflict)
- [ ] Đã chọn image format (Plain URL hoặc Hyperlink)
- [ ] Test phím tắt hoạt động
- [ ] Test copy & paste vào Google Docs
- [ ] Setting được lưu lại đúng
- [ ] Không có error trong Console (F12)

---

## 🎯 SO SÁNH OUTPUT:

### Plain URL Mode (BẬT toggle):
```
Input:
  Text trước
  <img src="https://example.com/cat.jpg">
  Text sau

Output vào Docs:
  Text trước
  
  https://example.com/cat.jpg
  
  Text sau
```

### Hyperlink Mode (TẮT toggle):
```
Input:
  Text trước
  <img src="https://example.com/cat.jpg" alt="Cute Cat">
  Text sau

Output vào Docs:
  Text trước
  
  [Cute Cat] (clickable link)
  
  Text sau
```

---

## ⚠️ TROUBLESHOOTING:

### Extension không reload được?
```bash
1. Remove extension hoàn toàn
2. Đóng tất cả Chrome windows
3. Mở lại Chrome
4. Load unpacked lại:
   chrome://extensions/ → Load unpacked → Chọn folder
```

### Phím tắt không hoạt động?
```bash
1. Kiểm tra chrome://extensions/shortcuts
2. Đảm bảo đã set phím và không conflict
3. Refresh trang web hiện tại (F5)
4. Thử phím tắt lại
```

### Settings không lưu?
```bash
1. Kiểm tra Console (F12) có error không
2. Đảm bảo "storage" permission có trong manifest
3. Thử Settings page thay vì popup
4. Reload extension sau khi save
```

### Image format không đổi?
```bash
1. Đảm bảo đã save settings
2. Đóng và mở lại popup để verify
3. Refresh trang web
4. Copy lại content
```

---

## 📖 TÀI LIỆU THAM KHẢO:

- **UPDATE_v1.2.0.md** - Chi tiết cập nhật
- **CHANGELOG.md** - Lịch sử thay đổi
- **README.md** - Documentation đầy đủ
- **INSTALLATION.md** - Hướng dẫn cài đặt
- **options.html** - Settings page (click icon → Options)

---

## 💬 GHI CHÚ QUAN TRỌNG:

### 1. Về phím tắt:
- Phím mặc định giờ là `Alt+Shift+C` (không còn `Cmd+Shift+C`)
- Lý do: Tránh conflict với Chrome DevTools
- Bạn có thể đổi thành **BẤT KỲ** phím nào!

### 2. Về image format:
- Mặc định: Plain URL (giống v1.1.0)
- Có thể chuyển sang Hyperlink bất kỳ lúc nào
- Setting được lưu persistent, sync across devices

### 3. Về backward compatibility:
- Extension vẫn hoạt động như cũ với default settings
- Không cần config gì nếu bạn hài lòng với mặc định
- Optional features - dùng khi cần!

---

## ✅ HOÀN TẤT!

Sau khi làm theo các bước trên, extension v1.2.0 của bạn đã sẵn sàng!

**Tận hưởng tính năng mới:**
- ⌨️ Phím tắt không conflict
- 🔗 Image format linh hoạt
- ⚙️ Settings đầy đủ
- 💾 Quick toggle tiện lợi

**Happy copying! 🚀**

---

**Version**: 1.2.0  
**Upgrade từ**: v1.1.0  
**Date**: 4 October 2025
