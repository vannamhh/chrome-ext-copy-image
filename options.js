// Options page script để lưu và load settings

// Load settings khi page mở
document.addEventListener('DOMContentLoaded', () => {
  loadSettings();
  
  // Event listeners
  document.getElementById('saveBtn').addEventListener('click', saveSettings);
  document.getElementById('resetBtn').addEventListener('click', resetSettings);
  
  // Auto-save khi toggle
  document.getElementById('useLinkText').addEventListener('change', () => {
    saveSettings();
  });
});

// Load settings từ storage
function loadSettings() {
  chrome.storage.sync.get(['useLinkText'], (result) => {
    const useLinkText = result.useLinkText !== undefined ? result.useLinkText : true;
    document.getElementById('useLinkText').checked = useLinkText;
  });
}

// Save settings
function saveSettings() {
  const useLinkText = document.getElementById('useLinkText').checked;
  
  chrome.storage.sync.set({ useLinkText }, () => {
    // Hiển thị thông báo thành công
    showStatus('✅ Đã lưu cài đặt thành công!', 'success');
    
    // Log để debug
    console.log('Settings saved:', { useLinkText });
  });
}

// Reset về mặc định
function resetSettings() {
  const defaults = {
    useLinkText: true
  };
  
  chrome.storage.sync.set(defaults, () => {
    loadSettings();
    showStatus('🔄 Đã khôi phục cài đặt mặc định!', 'success');
  });
}

// Hiển thị status message
function showStatus(message, type) {
  const statusDiv = document.getElementById('status');
  statusDiv.textContent = message;
  statusDiv.className = `status ${type}`;
  statusDiv.style.display = 'block';
  
  setTimeout(() => {
    statusDiv.style.display = 'none';
  }, 3000);
}
