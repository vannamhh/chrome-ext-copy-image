# 📝 CHANGELOG - Image to Link Text Feature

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
