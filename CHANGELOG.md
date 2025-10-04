# 📝 CHANGELOG

## Version 1.2.0 (4 October 2025)

### 🎉 Tính năng mới chính:

#### 1. ⌨️ Phím tắt tùy chỉnh (Customizable Keyboard Shortcuts)
- **Thay đổi:** `Cmd+Shift+C` → `Alt+Shift+C` (mặc định mới)
- **Lý do:** Tránh conflict với Chrome DevTools
- **Tùy chỉnh:** Vào `chrome://extensions/shortcuts` để đổi phím bất kỳ
- **Implementation:** Sử dụng Chrome Commands API trong manifest

#### 2. 🔗 Tùy chọn định dạng hình ảnh (Image Format Options)
- **Mode 1 - Plain URL** (Mặc định):
  ```
  https://example.com/image.jpg
  ```
- **Mode 2 - Hyperlink**:
  ```html
  <a href="https://example.com/image.jpg">Image</a>
  ```
- **Toggle:** Bật/tắt ngay trong popup hoặc settings page

#### 3. ⚙️ Settings/Options Page
- Trang cài đặt chuyên nghiệp
- Toggle switches với animation
- Hướng dẫn chi tiết
- Link nhanh đến keyboard shortcuts config
- Auto-save settings

#### 4. 💾 Chrome Storage Integration
- Lưu preferences với `chrome.storage.sync`
- Settings đồng bộ across devices
- Persistent configuration

### 📁 Files mới:
- `options.html` - Settings page UI
- `options.js` - Settings logic

### 🔄 Files đã cập nhật:
- `manifest.json` - Version 1.2.0, thêm commands, storage permission
- `content.js` - Hỗ trợ 2 chế độ image format, async settings
- `background.js` - Xử lý keyboard commands, init default settings
- `popup.html` - Thêm quick toggle switch
- `popup.js` - Load/save settings, link to options page
- `README.md` - Documentation cập nhật
- `INSTALLATION.md` - Hướng dẫn mới

### 🎨 UX Improvements:
- Quick toggle trong popup để switch nhanh
- Link "Cài đặt chi tiết" trong popup
- Visual feedback khi thay đổi settings
- Professional settings page design

### 🐛 Bug Fixes:
- Fixed async issue với getSelectedHTMLWithImages()
- Removed duplicate message listeners
- Improved error handling

---

## Version 1.1.0 (3 October 2025)

### ✨ Tính năng mới: Hình ảnh → Link Text

**Thay đổi chính:**
- Thay vì copy hình ảnh dưới dạng thẻ `<img>`, extension giờ sẽ chuyển thành **link text thuần** (URL)
- Khi paste vào Google Docs, bạn sẽ thấy URL của hình ảnh dưới dạng text, không phải hình ảnh

### 🔄 Chi tiết thay đổi:

**1. content.js:**
```javascript
// TRƯỚC (Version 1.0.0):
const originalSrc = img.src;
img.setAttribute('src', originalSrc);
// Giữ nguyên thẻ <img>

// SAU (Version 1.1.0):
const originalSrc = img.src;
const linkText = document.createTextNode('\n\n' + originalSrc + '\n\n');
img.parentNode.replaceChild(linkText, img);
// Thay thế <img> bằng text node
```

**2. Kết quả khi copy:**

**Input (HTML trên website):**
```
<p>Đoạn text 1</p>
<img src="https://example.com/image.jpg">
<p>Đoạn text 2</p>
```

**Output (sau khi paste vào Google Docs):**
```
Đoạn text 1

https://example.com/image.jpg

Đoạn text 2
```

### ✅ Lợi ích:

1. **Dễ chỉnh sửa**: Link dưới dạng text dễ copy/edit hơn
2. **Giữ được source**: Không mất link gốc của hình ảnh
3. **Tương thích tốt**: Hoạt động với mọi editor (Docs, Word, Notion...)
4. **Layout rõ ràng**: Dễ phân biệt text và link hình ảnh

### 📁 Files đã cập nhật:

- ✅ `content.js` - Logic chính để thay thế img → text
- ✅ `manifest.json` - Cập nhật description
- ✅ `background.js` - Cập nhật context menu text
- ✅ `popup.html` - Cập nhật UI text
- ✅ `README.md` - Cập nhật documentation
- ✅ `INSTALLATION.md` - Cập nhật hướng dẫn
- ✅ `test.html` - Thêm ví dụ demo mới

### 🧪 Cách test:

1. Load/Reload extension trong Chrome
2. Mở `test.html` trong browser
3. Chọn section "4.1. Demo thực tế"
4. Nhấn `Cmd+Shift+C` hoặc click chuột phải
5. Paste vào Google Docs
6. ✅ Kiểm tra: Hình ảnh đã thành link text!

### 🔧 Rollback (nếu cần quay lại version cũ):

Nếu muốn quay lại giữ hình ảnh dưới dạng `<img>`, thay đổi trong `content.js`:

```javascript
// Thay đoạn này:
const linkText = document.createTextNode('\n\n' + originalSrc + '\n\n');
img.parentNode.replaceChild(linkText, img);

// Bằng đoạn cũ:
img.setAttribute('src', originalSrc);
if (img.width) img.setAttribute('width', img.width);
if (img.height) img.setAttribute('height', img.height);
```

---

**Version History:**
- v1.1.0 (Current) - Image → Link Text
- v1.0.0 - Initial release với copy format + images
