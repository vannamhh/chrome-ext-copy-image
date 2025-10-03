// Content script để xử lý việc copy nội dung được chọn

// Hàm lấy HTML của nội dung được chọn và chuyển hình ảnh thành link text
function getSelectedHTMLWithImages() {
  const selection = window.getSelection();
  
  if (!selection.rangeCount) {
    return null;
  }

  // Tạo một container tạm để chứa nội dung được chọn
  const container = document.createElement('div');
  
  // Clone tất cả các ranges được chọn
  for (let i = 0; i < selection.rangeCount; i++) {
    const range = selection.getRangeAt(i);
    const clonedContent = range.cloneContents();
    container.appendChild(clonedContent);
  }

  // Xử lý các hình ảnh - thay thế bằng link text thuần
  const images = container.querySelectorAll('img');
  images.forEach(img => {
    // Lấy URL gốc của hình ảnh
    const originalSrc = img.src;
    
    // Tạo text node chứa link (thêm line break trước và sau để tách biệt)
    const linkText = document.createTextNode('\n\n' + originalSrc + '\n\n');
    
    // Thay thế img tag bằng text node
    img.parentNode.replaceChild(linkText, img);
  });

  // Xử lý background images
  const elementsWithBg = container.querySelectorAll('[style*="background-image"]');
  elementsWithBg.forEach(el => {
    const style = el.getAttribute('style');
    if (style) {
      // Giữ nguyên style với background-image
      el.setAttribute('style', style);
    }
  });

  // Xử lý links
  const links = container.querySelectorAll('a');
  links.forEach(link => {
    if (link.href) {
      link.setAttribute('href', link.href);
    }
  });

  return container.innerHTML;
}

// Hàm copy nội dung vào clipboard với format HTML
async function copySelectionToClipboard() {
  const selectedHTML = getSelectedHTMLWithImages();
  const selectedText = window.getSelection().toString();

  if (!selectedHTML && !selectedText) {
    return { success: false, message: 'Không có nội dung nào được chọn' };
  }

  try {
    // Tạo ClipboardItem với cả HTML và plain text
    const htmlBlob = new Blob([selectedHTML], { type: 'text/html' });
    const textBlob = new Blob([selectedText], { type: 'text/plain' });
    
    const clipboardItem = new ClipboardItem({
      'text/html': htmlBlob,
      'text/plain': textBlob
    });

    await navigator.clipboard.write([clipboardItem]);
    
    return { success: true, message: 'Đã copy nội dung thành công!' };
  } catch (error) {
    console.error('Lỗi khi copy:', error);
    
    // Fallback: dùng phương pháp cũ
    try {
      const textarea = document.createElement('textarea');
      textarea.value = selectedText;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      
      return { success: true, message: 'Đã copy văn bản (không có format)' };
    } catch (fallbackError) {
      return { success: false, message: 'Không thể copy: ' + fallbackError.message };
    }
  }
}

// Lắng nghe message từ background script
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'copySelection') {
    copySelectionToClipboard().then(result => {
      sendResponse(result);
    });
    return true; // Giữ message channel mở cho async response
  }
});

// Thêm keyboard shortcut (Ctrl+Shift+C hoặc Cmd+Shift+C)
document.addEventListener('keydown', (e) => {
  if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key === 'C') {
    e.preventDefault();
    copySelectionToClipboard().then(result => {
      if (result.success) {
        // Hiển thị thông báo tạm thời
        showNotification(result.message, 'success');
      } else {
        showNotification(result.message, 'error');
      }
    });
  }
});

// Hàm hiển thị thông báo
function showNotification(message, type = 'success') {
  const notification = document.createElement('div');
  notification.textContent = message;
  notification.style.cssText = `
    position: fixed;
    top: 20px;
    right: 20px;
    padding: 12px 20px;
    background: ${type === 'success' ? '#4CAF50' : '#f44336'};
    color: white;
    border-radius: 4px;
    box-shadow: 0 2px 5px rgba(0,0,0,0.2);
    z-index: 999999;
    font-family: Arial, sans-serif;
    font-size: 14px;
    animation: slideIn 0.3s ease-out;
  `;
  
  document.body.appendChild(notification);
  
  setTimeout(() => {
    notification.style.animation = 'slideOut 0.3s ease-out';
    setTimeout(() => {
      document.body.removeChild(notification);
    }, 300);
  }, 2000);
}

// Thêm CSS cho animation
const style = document.createElement('style');
style.textContent = `
  @keyframes slideIn {
    from {
      transform: translateX(100%);
      opacity: 0;
    }
    to {
      transform: translateX(0);
      opacity: 1;
    }
  }
  
  @keyframes slideOut {
    from {
      transform: translateX(0);
      opacity: 1;
    }
    to {
      transform: translateX(100%);
      opacity: 0;
    }
  }
`;
document.head.appendChild(style);
