// Background script để xử lý context menu, keyboard shortcuts và điều phối các actions

// Tạo context menu khi extension được cài đặt
chrome.runtime.onInstalled.addListener(() => {
  chrome.contextMenus.create({
    id: 'smartCopy',
    title: 'Smart Copy (format + ảnh → link)',
    contexts: ['selection']
  });
  
  // Set default settings
  chrome.storage.sync.get(['useLinkText'], (result) => {
    if (result.useLinkText === undefined) {
      chrome.storage.sync.set({ useLinkText: true });
    }
  });
  
  console.log('Smart Copy Extension đã được cài đặt!');
});

// Xử lý keyboard command
chrome.commands.onCommand.addListener((command) => {
  if (command === 'smart-copy') {
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
      if (tabs[0]) {
        chrome.tabs.sendMessage(tabs[0].id, { 
          action: 'copySelection',
          showNotification: true // Hiển thị notification cho keyboard shortcut
        }, (response) => {
          if (chrome.runtime.lastError) {
            console.error('Lỗi:', chrome.runtime.lastError.message);
            return;
          }
          
          if (response && response.success) {
            // Badge success indicator
            chrome.action.setBadgeText({ text: '✓', tabId: tabs[0].id });
            chrome.action.setBadgeBackgroundColor({ color: '#4CAF50', tabId: tabs[0].id });
            
            setTimeout(() => {
              chrome.action.setBadgeText({ text: '', tabId: tabs[0].id });
            }, 2000);
          }
        });
      }
    });
  }
});

// Xử lý khi người dùng click vào context menu
chrome.contextMenus.onClicked.addListener((info, tab) => {
  if (info.menuItemId === 'smartCopy') {
    // Gửi message đến content script để copy
    chrome.tabs.sendMessage(tab.id, { action: 'copySelection' }, (response) => {
      if (chrome.runtime.lastError) {
        console.error('Lỗi:', chrome.runtime.lastError.message);
        return;
      }
      
      if (response && response.success) {
        console.log('Copy thành công:', response.message);
        
        // Hiển thị badge tạm thời để thông báo thành công
        chrome.action.setBadgeText({ text: '✓', tabId: tab.id });
        chrome.action.setBadgeBackgroundColor({ color: '#4CAF50', tabId: tab.id });
        
        setTimeout(() => {
          chrome.action.setBadgeText({ text: '', tabId: tab.id });
        }, 2000);
      } else {
        console.error('Copy thất bại:', response ? response.message : 'Unknown error');
      }
    });
  }
});

// Lắng nghe các messages từ content script hoặc popup
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'copyFromPopup') {
    // Lấy tab hiện tại
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
      if (tabs[0]) {
        chrome.tabs.sendMessage(tabs[0].id, { action: 'copySelection' }, (response) => {
          sendResponse(response);
        });
      }
    });
    return true; // Giữ message channel mở
  }
});
