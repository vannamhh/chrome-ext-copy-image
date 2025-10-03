#!/bin/bash

# Script để tạo PNG icons từ SVG
# Hỗ trợ nhiều phương pháp khác nhau

echo "🎨 Smart Copy - Icon Generator"
echo "================================"
echo ""

ICONS_DIR="icons"
SVG_FILE="$ICONS_DIR/icon128.svg"

# Kiểm tra xem có ImageMagick không
if command -v convert &> /dev/null; then
    echo "✅ Tìm thấy ImageMagick"
    echo "🔄 Đang convert SVG sang PNG..."
    
    convert "$SVG_FILE" -resize 16x16 "$ICONS_DIR/icon16.png"
    convert "$SVG_FILE" -resize 48x48 "$ICONS_DIR/icon48.png"
    convert "$SVG_FILE" -resize 128x128 "$ICONS_DIR/icon128.png"
    
    echo "✅ Hoàn thành!"
    
# Kiểm tra xem có Python với cairosvg không
elif command -v python3 &> /dev/null; then
    echo "🐍 Tìm thấy Python, thử dùng cairosvg..."
    python3 create_icons.py
    
else
    echo "⚠️  Không tìm thấy tool để convert SVG sang PNG"
    echo ""
    echo "📦 Bạn có thể cài đặt một trong các tool sau:"
    echo ""
    echo "1️⃣  ImageMagick (Khuyến nghị):"
    echo "   macOS:   brew install imagemagick"
    echo "   Ubuntu:  sudo apt-get install imagemagick"
    echo "   Windows: https://imagemagick.org/script/download.php"
    echo ""
    echo "2️⃣  Python với cairosvg:"
    echo "   pip install cairosvg"
    echo "   sau đó chạy: python3 create_icons.py"
    echo ""
    echo "3️⃣  Online tool:"
    echo "   https://svgtopng.com/"
    echo "   Upload file: $SVG_FILE"
    echo "   Tải về với kích thước: 16, 48, 128 pixels"
    echo ""
    echo "4️⃣  Hoặc extension vẫn hoạt động với SVG!"
    echo "   Chrome extension hỗ trợ SVG icons"
    echo ""
fi

echo ""
echo "📝 Để load extension vào Chrome:"
echo "   1. Mở chrome://extensions/"
echo "   2. Bật 'Developer mode'"
echo "   3. Click 'Load unpacked'"
echo "   4. Chọn thư mục: $(pwd)"
echo ""
