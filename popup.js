// Popup script để xử lý UI và tương tác với background script

document.addEventListener('DOMContentLoaded', () => {
  const copyBtn = document.getElementById('copyBtn');
  const statusDiv = document.getElementById('status');
  const useLinkTextToggle = document.getElementById('useLinkTextToggle');
  const openSettingsLink = document.getElementById('openSettings');

  // Load settings
  loadSettings();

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

  // Toggle change handler
  useLinkTextToggle.addEventListener('change', () => {
    const useLinkText = useLinkTextToggle.checked;
    chrome.storage.sync.set({ useLinkText }, () => {
      showStatus('✅ Đã cập nhật!', 'success');
    });
  });

  // Open settings page
  openSettingsLink.addEventListener('click', (e) => {
    e.preventDefault();
    chrome.runtime.openOptionsPage();
  });
});

// Load settings từ storage
function loadSettings() {
  chrome.storage.sync.get(['useLinkText'], (result) => {
    const useLinkText = result.useLinkText !== undefined ? result.useLinkText : true;
    document.getElementById('useLinkTextToggle').checked = useLinkText;
  });
}

// Hàm hiển thị trạng thái
function showStatus(message, type) {
  const statusDiv = document.getElementById('status');
  statusDiv.textContent = message;
  statusDiv.className = `status ${type}`;
  statusDiv.style.display = 'block';
  
  setTimeout(() => {
    statusDiv.style.display = 'none';
  }, 2000);
}

// Thêm keyboard shortcut trong popup
document.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' || e.key === ' ') {
    e.preventDefault();
    document.getElementById('copyBtn').click();
  }
});
