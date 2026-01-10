// Content script for YouTube and TikTok pages
// This script extracts video metadata from the page

// Listen for messages from popup
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
    if (request.action === 'getPageInfo') {
        const pageInfo = extractPageInfo();
        sendResponse({ success: true, data: pageInfo });
    }
    return true; // Keep message channel open for async response
});

// Extract page information based on platform
function extractPageInfo() {
    const url = window.location.href;
    const hostname = window.location.hostname;

    let info = {
        title: document.title,
        url: url,
        description: '',
        thumbnail: '',
        tags: ''
    };

    // YouTube Detection
    if (hostname.includes('youtube.com')) {
        info = extractYouTubeInfo();
    }
    // TikTok Detection
    else if (hostname.includes('tiktok.com')) {
        info = extractTikTokInfo();
    }
    // Generic fallback
    else {
        info = extractGenericInfo();
    }

    return info;
}

// Extract YouTube video information
function extractYouTubeInfo() {
    const info = {
        url: window.location.href,
        title: '',
        description: '',
        thumbnail: '',
        tags: 'youtube, video'
    };

    // Get video title
    const titleElement = document.querySelector('h1.ytd-video-primary-info-renderer yt-formatted-string') ||
        document.querySelector('h1.ytd-watch-metadata yt-formatted-string') ||
        document.querySelector('h1 yt-formatted-string');

    if (titleElement) {
        info.title = titleElement.textContent.trim();
    } else {
        // Fallback to page title
        info.title = document.title.replace(' - YouTube', '');
    }

    // Get thumbnail from og:image meta tag
    const ogImage = document.querySelector('meta[property="og:image"]');
    if (ogImage) {
        info.thumbnail = ogImage.content;
    }

    // Get description from og:description
    const ogDescription = document.querySelector('meta[property="og:description"]');
    if (ogDescription) {
        info.description = ogDescription.content;
    }

    // Get channel name and add to tags
    const channelName = document.querySelector('ytd-channel-name a') ||
        document.querySelector('#channel-name a');
    if (channelName) {
        info.tags += ', ' + channelName.textContent.trim();
    }

    return info;
}

// Extract TikTok video information
function extractTikTokInfo() {
    const info = {
        url: window.location.href,
        title: '',
        description: '',
        thumbnail: '',
        tags: 'tiktok, video'
    };

    // Get title from og:title
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) {
        info.title = ogTitle.content;
    } else {
        info.title = document.title;
    }

    // Get description from og:description or meta description
    const ogDescription = document.querySelector('meta[property="og:description"]') ||
        document.querySelector('meta[name="description"]');
    if (ogDescription) {
        info.description = ogDescription.content;
    }

    // Get thumbnail from og:image
    const ogImage = document.querySelector('meta[property="og:image"]');
    if (ogImage) {
        info.thumbnail = ogImage.content;
    }

    // Try to get author/creator name
    const authorMeta = document.querySelector('meta[name="author"]');
    if (authorMeta) {
        info.tags += ', ' + authorMeta.content;
    }

    return info;
}

// Generic extraction for other websites
function extractGenericInfo() {
    const info = {
        url: window.location.href,
        title: document.title,
        description: '',
        thumbnail: '',
        tags: ''
    };

    // Try to get description from meta tags
    const metaDescription = document.querySelector('meta[name="description"]') ||
        document.querySelector('meta[property="og:description"]');
    if (metaDescription) {
        info.description = metaDescription.content;
    }

    // Try to get thumbnail/image
    const metaImage = document.querySelector('meta[property="og:image"]') ||
        document.querySelector('meta[name="twitter:image"]');
    if (metaImage) {
        info.thumbnail = metaImage.content;
    }

    // Get domain as tag
    const domain = window.location.hostname.replace('www.', '');
    info.tags = domain;

    return info;
}

// Optional: Log when content script is loaded (for debugging)
console.log('Bookmark Manager Extension: Content script loaded on', window.location.hostname);
