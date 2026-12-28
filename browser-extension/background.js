// Background service worker for browser extension
// Handles context menu and other background tasks

// Install event - setup context menu
chrome.runtime.onInstalled.addListener(() => {
    console.log('Bookmark Manager Extension installed!');

    // Create context menu
    chrome.contextMenus.create({
        id: 'saveToBookmarks',
        title: '🔖 Save to Bookmarks',
        contexts: ['page', 'link', 'video']
    });
});

// Context menu click handler
chrome.contextMenus.onClicked.addListener((info, tab) => {
    if (info.menuItemId === 'saveToBookmarks') {
        // Open popup when context menu is clicked
        chrome.action.openPopup();
    }
});

// Handle messages from content scripts or popup
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
    if (request.action === 'saveBookmark') {
        // Could add additional logic here if needed
        console.log('Saving bookmark:', request.data);
        sendResponse({ success: true });
    }
    return true;
});

// Optional: Badge to show save count
chrome.storage.local.get(['saveCount'], (result) => {
    const count = result.saveCount || 0;
    if (count > 0) {
        chrome.action.setBadgeText({ text: count.toString() });
        chrome.action.setBadgeBackgroundColor({ color: '#667eea' });
    }
});

// Listen for bookmark saves to update badge
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
    if (request.action === 'bookmarkSaved') {
        chrome.storage.local.get(['saveCount'], (result) => {
            const newCount = (result.saveCount || 0) + 1;
            chrome.storage.local.set({ saveCount: newCount });
            chrome.action.setBadgeText({ text: newCount.toString() });
            chrome.action.setBadgeBackgroundColor({ color: '#667eea' });
        });
    }
});

console.log('Bookmark Manager: Background service worker loaded');
