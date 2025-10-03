#!/usr/bin/env python3
"""
Script để convert SVG icon sang PNG với các kích thước khác nhau
Yêu cầu: pip install cairosvg
"""

try:
    import cairosvg
    import os
    
    def convert_svg_to_png(svg_path, output_path, width, height):
        """Convert SVG to PNG with specified dimensions"""
        cairosvg.svg2png(
            url=svg_path,
            write_to=output_path,
            output_width=width,
            output_height=height
        )
        print(f"✅ Created: {output_path} ({width}x{height})")
    
    # Đường dẫn
    script_dir = os.path.dirname(os.path.abspath(__file__))
    icons_dir = os.path.join(script_dir, 'icons')
    svg_file = os.path.join(icons_dir, 'icon128.svg')
    
    # Tạo thư mục icons nếu chưa tồn tại
    os.makedirs(icons_dir, exist_ok=True)
    
    # Convert với các kích thước khác nhau
    sizes = [
        (16, 'icon16.png'),
        (48, 'icon48.png'),
        (128, 'icon128.png')
    ]
    
    print("🎨 Đang convert SVG sang PNG...\n")
    
    for size, filename in sizes:
        output_path = os.path.join(icons_dir, filename)
        convert_svg_to_png(svg_file, output_path, size, size)
    
    print("\n✨ Hoàn thành! Tất cả icons đã được tạo.")
    print("\n📝 Bạn có thể load extension vào Chrome ngay bây giờ:")
    print("   1. Mở chrome://extensions/")
    print("   2. Bật 'Developer mode'")
    print("   3. Click 'Load unpacked'")
    print(f"   4. Chọn thư mục: {script_dir}")
    
except ImportError:
    print("❌ Chưa cài đặt cairosvg!")
    print("\n📦 Để cài đặt, chạy lệnh:")
    print("   pip install cairosvg")
    print("\n🔧 Hoặc sử dụng online tool:")
    print("   https://svgtopng.com/")
    print("\n💡 Hoặc sử dụng ImageMagick:")
    print("   brew install imagemagick  # macOS")
    print("   convert icons/icon128.svg -resize 16x16 icons/icon16.png")
    print("   convert icons/icon128.svg -resize 48x48 icons/icon48.png")
    print("   convert icons/icon128.svg -resize 128x128 icons/icon128.png")
