// Content script để xử lý việc copy nội dung được chọn

// Lấy settings từ storage
async function getSettings() {
  const defaults = {
    useLinkText: true, // false = hyperlink, true = plain text link
  };
  
  try {
    const result = await chrome.storage.sync.get(['useLinkText']);
    return { ...defaults, ...result };
  } catch (error) {
    console.error('Error loading settings:', error);
    return defaults;
  }
}

// Hàm lấy HTML của nội dung được chọn và xử lý hình ảnh
async function getSelectedHTMLWithImages() {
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

  // Lấy settings để xác định cách xử lý hình ảnh
  const settings = await getSettings();
  
  // Xử lý các hình ảnh
  const images = container.querySelectorAll('img');
  images.forEach(img => {
    // Lấy URL gốc của hình ảnh
    const originalSrc = img.src;
    const altText = img.alt || 'Image';
    
    if (settings.useLinkText) {
      // Mode 1: Plain text link (như hiện tại)
      const linkText = document.createTextNode('\n\n' + originalSrc + '\n\n');
      img.parentNode.replaceChild(linkText, img);
    } else {
      // Mode 2: Hyperlink <a> tag
      const link = document.createElement('a');
      link.href = originalSrc;
    //   link.textContent = altText || originalSrc;
      link.textContent = originalSrc;
      link.target = '_blank';
      
      // Wrap trong paragraph với line breaks
      const wrapper = document.createElement('p');
      wrapper.appendChild(document.createElement('br'));
      wrapper.appendChild(link);
      wrapper.appendChild(document.createElement('br'));
      
      img.parentNode.replaceChild(wrapper, img);
    }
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
  const selectedHTML = await getSelectedHTMLWithImages();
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

// Lắng nghe message từ background script hoặc keyboard shortcut
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'copySelection') {
    copySelectionToClipboard().then(result => {
      sendResponse(result);
      // Hiển thị thông báo nếu được request từ keyboard shortcut
      if (request.showNotification && result.success) {
        showNotification(result.message, 'success');
      } else if (request.showNotification && !result.success) {
        showNotification(result.message, 'error');
      }
    });
    return true; // Giữ message channel mở cho async response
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
