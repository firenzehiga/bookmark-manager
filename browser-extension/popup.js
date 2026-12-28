// Popup script - SIMPLIFIED VERSION (No token required for testing)
let selectedCategory = '';

// DOM Elements
const setupSection = document.getElementById('setupSection');
const bookmarkForm = document.getElementById('bookmarkForm');
const titleInput = document.getElementById('titleInput');
const urlInput = document.getElementById('urlInput');
const descriptionInput = document.getElementById('descriptionInput');
const tagsInput = document.getElementById('tagsInput');
const saveBtn = document.getElementById('saveBtn');
const statusMessage = document.getElementById('statusMessage');
const loadingIndicator = document.getElementById('loadingIndicator');
const thumbnailPreview = document.getElementById('thumbnailPreview');
const thumbnailImg = document.getElementById('thumbnailImg');

// Initialize - Skip token setup for testing
document.addEventListener('DOMContentLoaded', async () => {
    setupSection.style.display = 'none';
    bookmarkForm.style.display = 'block';
    await loadCurrentPageInfo();
});

// Category Selection
document.querySelectorAll('.category-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.category-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        selectedCategory = btn.dataset.category;
    });
});

// Load Current Page Info
async function loadCurrentPageInfo() {
    try {
        const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
        if (!tab) return;

        // Get page info from content script
        const response = await chrome.tabs.sendMessage(tab.id, { action: 'getPageInfo' });

        if (response && response.success) {
            const { title, url, description, thumbnail, tags } = response.data;

            titleInput.value = title || tab.title || '';
            urlInput.value = url || tab.url || '';
            descriptionInput.value = description || '';
            tagsInput.value = tags || '';

            if (thumbnail) {
                thumbnailImg.src = thumbnail;
                thumbnailPreview.style.display = 'block';
            }

            // Auto-select category
            if (url.includes('youtube.com') || url.includes('youtu.be')) {
                document.querySelector('[data-category="YouTube Videos"]')?.click();
            } else if (url.includes('tiktok.com')) {
                document.querySelector('[data-category="TikTok"]')?.click();
            }
        } else {
            titleInput.value = tab.title || '';
            urlInput.value = tab.url || '';
        }
    } catch (error) {
        console.error('Error:', error);
        const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
        if (tab) {
            titleInput.value = tab.title || '';
            urlInput.value = tab.url || '';
        }
    }
}

// Save Bookmark  
saveBtn.addEventListener('click', async () => {
    const title = titleInput.value.trim();
    const url = urlInput.value.trim();
    const description = descriptionInput.value.trim();
    const tags = tagsInput.value.split(',').map(t => t.trim()).filter(t => t);

    if (!title || !url) {
        showStatus('Title and URL are required!', 'error');
        return;
    }

    // Show loading
    bookmarkForm.style.display = 'none';
    loadingIndicator.style.display = 'block';

    try {
        console.log('Saving bookmark...', { title, url });

        // Auto-detect environment
        const API_URL = window.location.hostname === 'localhost'
            ? 'http://localhost:3000/api/bookmarks'
            : 'https://bookmark-manager-neon.vercel.app/api/bookmarks';
        const response = await fetch(API_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                title,
                url,
                description,
                tags
            })
        });

        const data = await response.json();
        console.log('Response:', data);

        if (!response.ok || !data.success) {
            throw new Error(data.error || 'Failed to save');
        }

        // Success!
        loadingIndicator.style.display = 'none';
        bookmarkForm.style.display = 'block';
        showStatus('✅ Bookmark saved successfully!', 'success');

        setTimeout(() => {
            window.close();
        }, 1500);

    } catch (error) {
        console.error('Error:', error);
        loadingIndicator.style.display = 'none';
        bookmarkForm.style.display = 'block';
        showStatus('❌ ' + error.message, 'error');
    }
});

// Show Status
function showStatus(message, type) {
    statusMessage.textContent = message;
    statusMessage.className = `status-message ${type}`;

    setTimeout(() => {
        statusMessage.style.display = 'none';
    }, 5000);
}
