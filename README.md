# 🎯 Smart Copy Extension

Extension Chrome giúp copy nội dung được chọn trên trang web với định dạng HTML đầy đủ, bao gồm cả hình ảnh (giữ link gốc), cho phép dán trực tiếp vào Google Docs và các ứng dụng khác.

## ✨ Tính năng

- ✅ **Copy với format HTML**: Giữ nguyên định dạng text (bold, italic, headings, lists...)
- � **Hình ảnh → Link text**: Tự động chuyển hình ảnh thành link URL thuần (không phải thẻ img)
- 📐 **Giữ đúng vị trí**: Text và link được sắp xếp chính xác như trang gốc
- 📋 **Tương thích Google Docs**: Dán trực tiếp vào Google Docs, Word, Gmail...
- ⌨️ **Keyboard shortcut**: `Ctrl+Shift+C` (Windows) hoặc `Cmd+Shift+C` (Mac)
- 🖱️ **Context menu**: Click chuột phải để copy nhanh
- 🎨 **Giao diện đẹp**: Popup hiện đại với thông báo trực quan

## 📦 Cài đặt

### Cách 1: Load extension ở chế độ Developer (Khuyến nghị để test)

1. Mở Chrome và truy cập: `chrome://extensions/`
2. Bật **Developer mode** (góc trên bên phải)
3. Click **Load unpacked**
4. Chọn thư mục chứa extension này
5. Extension sẽ xuất hiện trong toolbar!

### Cách 2: Tạo icon PNG (Optional)

Nếu bạn muốn icon PNG thay vì SVG, chạy lệnh sau:

```bash
# Cài đặt ImageMagick hoặc sharp
npm install -g sharp-cli

# Convert SVG to PNG
sharp -i icons/icon128.svg -o icons/icon128.png resize 128 128
sharp -i icons/icon128.svg -o icons/icon48.png resize 48 48
sharp -i icons/icon128.svg -o icons/icon16.png resize 16 16
```

Hoặc sử dụng online tool: https://svgtopng.com/

## 🚀 Cách sử dụng

### Phương pháp 1: Context Menu (Chuột phải)
1. Chọn (select) nội dung trên bất kỳ trang web nào
2. Click chuột phải
3. Chọn **"Smart Copy (giữ format + hình ảnh)"**
4. Dán vào Google Docs hoặc ứng dụng bất kỳ!

### Phương pháp 2: Keyboard Shortcut
1. Chọn nội dung
2. Nhấn `Ctrl+Shift+C` (Windows/Linux) hoặc `Cmd+Shift+C` (Mac)
3. Thông báo sẽ hiện lên xác nhận copy thành công
4. Dán vào nơi cần thiết!

### Phương pháp 3: Popup Extension
1. Chọn nội dung
2. Click vào icon extension trên toolbar
3. Click nút **"Copy nội dung đã chọn"**
4. Popup sẽ tự động đóng sau khi copy thành công

## 🎨 Tính năng nâng cao

### Xử lý hình ảnh
- Tự động lấy URL gốc của hình ảnh (`src` attribute)
- Thay thế thẻ `<img>` bằng **link text thuần**
- Khi dán vào Google Docs, hình ảnh sẽ hiện dưới dạng text URL
- Dễ dàng chỉnh sửa hoặc giữ lại link để tham khảo

### Xử lý HTML
- Giữ nguyên cấu trúc DOM
- Bảo toàn tất cả inline styles
- Giữ nguyên links (`<a>` tags)
- Hỗ trợ background images
- Bảo toàn lists, tables, và các elements phức tạp

### Format tương thích
- ✅ Google Docs
- ✅ Microsoft Word Online
- ✅ Gmail
- ✅ Notion
- ✅ WordPress
- ✅ Medium
- ✅ Các text editor hỗ trợ rich text

## 📁 Cấu trúc thư mục

```
smart-copy-extension/
├── manifest.json          # Cấu hình extension
├── background.js          # Service worker (xử lý context menu)
├── content.js            # Content script (xử lý copy)
├── popup.html            # Giao diện popup
├── popup.js              # Logic popup
├── icons/                # Thư mục chứa icons
│   ├── icon16.png       # Icon 16x16
│   ├── icon48.png       # Icon 48x48
│   ├── icon128.png      # Icon 128x128
│   └── icon128.svg      # Icon vector (source)
└── README.md            # File này
```

## 🔧 Cấu hình & Tùy chỉnh

### Thay đổi keyboard shortcut
Hiện tại: `Ctrl+Shift+C` / `Cmd+Shift+C`

Để thay đổi, sửa trong `content.js`:
```javascript
if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key === 'C') {
  // Thay 'C' thành phím khác
}
```

### Thay đổi text context menu
Sửa trong `background.js`:
```javascript
chrome.contextMenus.create({
  id: 'smartCopy',
  title: 'Text của bạn ở đây',  // Thay đổi text
  contexts: ['selection']
});
```

### Tùy chỉnh thông báo
Sửa style trong `content.js` tại hàm `showNotification()`.

## 🐛 Troubleshooting

### Extension không hoạt động
- Đảm bảo bạn đã **reload** extension sau khi thay đổi code
- Mở Console (`F12`) để xem errors
- Kiểm tra permissions trong `manifest.json`

### Không copy được hình ảnh
- Một số website chặn hotlinking hình ảnh
- Hình ảnh có thể cần authentication
- Thử copy trên website khác để test

### Format bị mất khi dán
- Đảm bảo ứng dụng đích hỗ trợ HTML paste
- Thử dán với `Ctrl+V` thay vì `Ctrl+Shift+V`
- Google Docs: Dùng **"Paste"** thay vì "Paste without formatting"

### Icon không hiển thị
- Tạo file PNG từ SVG (xem phần Cài đặt)
- Hoặc update `manifest.json` để dùng SVG trực tiếp
- Reload extension sau khi thay đổi

## 📝 Notes

- Extension chỉ hoạt động trên các trang web thông thường (không hoạt động trên `chrome://` pages)
- Clipboard API yêu cầu HTTPS hoặc localhost
- Một số website có thể chặn clipboard access
- Manifest V3 được sử dụng (phiên bản mới nhất của Chrome Extensions)

## 🔄 Updates & Improvements

### Version 1.0.0 (Current)
- ✅ Copy nội dung với format HTML
- ✅ Hỗ trợ hình ảnh với link gốc
- ✅ Context menu integration
- ✅ Keyboard shortcut
- ✅ Popup UI
- ✅ Thông báo trực quan

### Planned Features
- [ ] Tùy chọn convert hình ảnh sang base64
- [ ] Lưu lịch sử copy
- [ ] Export to Markdown
- [ ] Custom styles cho paste
- [ ] Batch copy multiple selections

## 📄 License

Free to use and modify. No attribution required.

## 🤝 Contributing

Feel free to submit issues and pull requests!

## 📧 Support

Nếu bạn gặp vấn đề hoặc có câu hỏi, hãy tạo issue trên GitHub repo.

---

**Enjoy copying with Smart Copy! 🎉**
