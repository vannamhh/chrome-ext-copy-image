# 🔄 CÁCH RELOAD EXTENSION SAU KHI CẬP NHẬT

## ⚡ Quick Steps:

### Cách 1: Reload nhanh
1. Vào `chrome://extensions/`
2. Tìm extension **"Smart Copy - Copy với Format"**
3. Click nút **reload** (icon reload ↻)
4. Xong! ✅

### Cách 2: Reload chi tiết
1. Mở Chrome
2. Gõ vào address bar: `chrome://extensions/`
3. Tìm extension trong danh sách
4. Click nút **↻** (reload) bên cạnh toggle switch
5. Refresh lại các tab đang mở (nếu cần)

### Cách 3: Từ Chrome DevTools
1. Nhấn `F12` để mở DevTools
2. Vào tab **Console**
3. Nhập: `chrome.runtime.reload()`
4. Enter

## 🧪 Kiểm tra extension đã update:

### Test 1: Kiểm tra version
1. Vào `chrome://extensions/`
2. Click **"Details"** của extension
3. Kiểm tra version: Phải là **1.1.0**

### Test 2: Kiểm tra context menu
1. Chọn text bất kỳ trên web
2. Click chuột phải
3. Text menu phải là: **"Smart Copy (format + ảnh → link)"**

### Test 3: Test chức năng
1. Mở `test.html`
2. Chọn section "4.1. Demo thực tế"
3. Copy (Cmd+Shift+C)
4. Paste vào Google Docs
5. ✅ Hình ảnh phải thành **link text**, không phải hình!

## ⚠️ Troubleshooting:

### Extension không reload được?
```bash
# Thử remove và load lại:
1. Remove extension
2. Chrome → Extensions → Load unpacked
3. Chọn thư mục: /Users/hoangnam/LocalSites/addon/copy
```

### Extension vẫn hoạt động theo cách cũ?
```bash
# Hard reload:
1. Remove extension hoàn toàn
2. Đóng tất cả Chrome windows
3. Mở lại Chrome
4. Load extension lại
5. Refresh tất cả các tabs
```

### Console có báo lỗi?
```bash
# Kiểm tra:
1. F12 → Console tab
2. Vào chrome://extensions/
3. Click "Errors" nếu có
4. Check syntax errors trong code
```

## 📝 Ghi chú:

- Sau khi reload extension, **refresh lại các tab** đã mở trước đó
- Content scripts chỉ chạy trên **trang mới** hoặc sau khi refresh
- Background script tự động reload
- Popup sẽ update ngay lập tức

## ✅ Checklist:

- [ ] Reload extension (`chrome://extensions/`)
- [ ] Refresh các tabs đang mở
- [ ] Kiểm tra version = 1.1.0
- [ ] Test trên `test.html`
- [ ] Paste vào Google Docs
- [ ] Confirm: Hình ảnh → Link text ✅

---

**Ready to test! 🚀**
