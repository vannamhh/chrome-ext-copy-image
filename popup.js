// Popup script để xử lý UI và tương tác với background script

document.addEventListener('DOMContentLoaded', () => {
  const copyBtn = document.getElementById('copyBtn');
  const statusDiv = document.getElementById('status');

  // Xử lý khi click nút Copy
  copyBtn.addEventListener('click', () => {
    // Hiển thị trạng thái đang xử lý
    statusDiv.textContent = '⏳ Đang copy...';
    statusDiv.className = 'status';
    statusDiv.style.display = 'block';
    statusDiv.style.background = '#cce5ff';
    statusDiv.style.color = '#004085';

    // Gửi message đến background script
    chrome.runtime.sendMessage({ action: 'copyFromPopup' }, (response) => {
      if (chrome.runtime.lastError) {
        showStatus('❌ Lỗi: ' + chrome.runtime.lastError.message, 'error');
        return;
      }

      if (response && response.success) {
        showStatus('✅ ' + response.message, 'success');
        
        // Tự động đóng popup sau 1.5 giây
        setTimeout(() => {
          window.close();
        }, 1500);
      } else {
        showStatus('❌ ' + (response ? response.message : 'Lỗi không xác định'), 'error');
      }
    });
  });

  // Hàm hiển thị trạng thái
  function showStatus(message, type) {
    statusDiv.textContent = message;
    statusDiv.className = `status ${type}`;
    statusDiv.style.display = 'block';
  }

  // Kiểm tra xem có nội dung nào được chọn không
  chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
    if (tabs[0]) {
      chrome.tabs.sendMessage(tabs[0].id, { action: 'checkSelection' }, (response) => {
        if (!response || !response.hasSelection) {
          copyBtn.disabled = true;
          copyBtn.textContent = '⚠️ Hãy chọn nội dung trước';
          copyBtn.style.opacity = '0.6';
          copyBtn.style.cursor = 'not-allowed';
        }
      });
    }
  });
});

// Thêm keyboard shortcut trong popup
document.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' || e.key === ' ') {
    e.preventDefault();
    document.getElementById('copyBtn').click();
  }
});
