# 🎯## ✨ Tính năng

- ✅ **Copy với format HTML**: Giữ nguyên định dạng text (bold, italic, headings, lists...)
- 🔗 **Hình ảnh linh hoạt**: Chọn Plain URL hoặc Hyperlink (tùy chọn trong settings)
- 📐 **Giữ đúng vị trí**: Text và link được sắp xếp chính xác như trang gốc
- 📋 **Tương thích Google Docs**: Dán trực tiếp vào Google Docs, Word, Gmail...
- ⌨️ **Phím tắt tùy chỉnh**: Mặc định `Alt+Shift+C` - Có thể thay đổi!
- 🖱️ **Context menu**: Click chuột phải để copy nhanh
- ⚙️ **Settings page**: Tùy chỉnh định dạng hình ảnh
- 🎨 **Giao diện đẹp**: Popup hiện đại với quick togglepy Extension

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

### Load extension ở chế độ Developer (Khuyến nghị để test)

1. Mở Chrome và truy cập: `chrome://extensions/`
2. Bật **Developer mode** (góc trên bên phải)
3. Click **Load unpacked**
4. Chọn thư mục chứa extension này
5. Extension sẽ xuất hiện trong toolbar!


## 🚀 Cách sử dụng

### Phương pháp 1: Keyboard Shortcut (Nhanh nhất)
1. Chọn nội dung
2. Nhấn `Alt+Shift+C` (mặc định - có thể tùy chỉnh)
3. Thông báo sẽ hiện lên xác nhận copy thành công
4. Dán vào nơi cần thiết!

**💡 Tùy chỉnh phím tắt:**
- Vào `chrome://extensions/shortcuts`
- Tìm "Smart Copy - Copy với Format"
- Click vào ô phím tắt và nhấn tổ hợp mới
- Gợi ý: `Alt+C`, `Ctrl+Shift+X`, `Alt+Shift+V`...

### Phương pháp 2: Context Menu (Chuột phải)
1. Chọn (select) nội dung trên bất kỳ trang web nào
2. Click chuột phải
3. Chọn **"Smart Copy (format + ảnh → link)"**
4. Dán vào Google Docs hoặc ứng dụng bất kỳ!

### Phương pháp 3: Popup Extension
1. Chọn nội dung
2. Click vào icon extension trên toolbar
3. Click nút **"Copy nội dung đã chọn"**
4. Popup sẽ tự động đóng sau khi copy thành công

## 🎨 Tính năng nâng cao

### Xử lý hình ảnh (Có 2 chế độ)
- **Mode 1 - Plain URL** (Mặc định):
  - Thay thế `<img>` bằng link text thuần
  - Output: `https://example.com/image.jpg`
  
- **Mode 2 - Hyperlink**:
  - Thay thế `<img>` bằng `<a>` tag
  - Output: `<a href="url">Image</a>`
  - Khi paste vào Docs sẽ thành link có thể click

**Tùy chỉnh:** Click icon extension → Toggle "Link text thuần" hoặc vào Options page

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
Mặc định: `Alt+Shift+C`

**Cách thay đổi (Không cần code!):**
1. Vào `chrome://extensions/shortcuts`
2. Tìm "Smart Copy - Copy với Format"
3. Click vào ô phím tắt
4. Nhấn tổ hợp phím mới của bạn
5. Click "OK"

**Lý do thay đổi mặc định:**
- `Cmd+Shift+C` / `Ctrl+Shift+C` conflict với DevTools
- `Alt+Shift+C` ít conflict hơn
- Bạn có thể chọn bất kỳ phím nào!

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

### Version 1.2.0 (Current)
- ✅ **Phím tắt tùy chỉnh** (Alt+Shift+C mặc định)
- ✅ **Settings page** với options
- ✅ **2 chế độ hình ảnh**: Plain URL hoặc Hyperlink
- ✅ **Quick toggle** trong popup
- ✅ Chrome Storage API integration
- ✅ Keyboard commands API

### Version 1.1.0
- ✅ Copy nội dung với format HTML
- ✅ Hình ảnh → Link text
- ✅ Context menu integration
- ✅ Popup UI

### Version 1.0.0
- ✅ Initial release

### Planned Features
- [ ] Lưu lịch sử copy
- [ ] Export to Markdown
- [ ] Custom styles cho paste
- [ ] Batch copy multiple selections
- [ ] Multi-language support

## 📄 License

Free to use and modify. No attribution required.

## 🤝 Contributing

Feel free to submit issues and pull requests!

## 📧 Support

Nếu bạn gặp vấn đề hoặc có câu hỏi, hãy tạo issue trên GitHub repo.

---

**Enjoy copying with Smart Copy! 🎉**
