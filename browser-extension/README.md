# 🔖 Bookmark Manager - Browser Extension

Browser extension untuk menyimpan bookmark dengan cepat dari YouTube & TikTok ke aplikasi Bookmark Manager Anda.

## ✨ Fitur

- 🚀 **1-Click Save** - Simpan bookmark hanya dengan 1 klik
- 🤖 **Auto-Detection** - Otomatis detect title, thumbnail, dan metadata dari video
- ⌨️ **Keyboard Shortcut** - `Ctrl+Shift+B` (Windows) / `Cmd+Shift+B` (Mac)
- 🖱️ **Right-Click Menu** - Klik kanan → "Save to Bookmarks"
- 📱 **Support Platforms** - YouTube, TikTok, dan website lainnya

---

## 📦 Instalasi

### Chrome / Edge / Brave

1. **Download Extension**
   - Clone atau download folder `browser-extension`

2. **Buka Extensions Page**
   - Chrome: Ketik `chrome://extensions` di address bar
   - Edge: Ketik `edge://extensions`
   - Brave: Ketik `brave://extensions`

3. **Enable Developer Mode**
   - Toggle switch "Developer mode" di pojok kanan atas

4. **Load Extension**
   - Klik tombol "Load unpacked"
   - Pilih folder `browser-extension`
   - Extension akan muncul di toolbar!

---

## ⚙️ Setup

### 1. Dapatkan API Token

**IMPORTANT:** Extension membutuhkan API token untuk menyimpan ke aplikasi web Anda.

**Cara mendapatkan token:**
1. Login ke aplikasi Bookmark Manager web
2. Masuk ke halaman **Settings** atau **Profile**
3. Cari bagian **API Token** atau **Developer Settings**
4. Generate new token
5. Copy token tersebut

> **Note:** Jika belum ada fitur API token di web app, Anda perlu implement endpoint API dulu (lihat bagian "Backend API" di bawah).

### 2. Setup Extension

1. Klik icon extension di toolbar
2. Paste API token Anda di input field
3. Klik "Save Token"
4. Done! Extension siap digunakan 🎉

---

## 🎯 Cara Menggunakan

### Method 1: Extension Icon
1. Buka video YouTube atau TikTok
2. Klik icon extension di toolbar
3. Form akan auto-fill dengan info video
4. Pilih category (opsional)
5. Klik "Save Bookmark"

### Method 2: Keyboard Shortcut
1. Tekan `Ctrl+Shift+B` (Windows) atau `Cmd+Shift+B` (Mac)
2. Popup akan muncul dengan info auto-detected
3. Klik "Save"

### Method 3: Right-Click
1. Klik kanan di halaman
2. Pilih "🔖 Save to Bookmarks"
3. Popup akan muncul
4. Klik "Save"

---

## 🛠️ Backend API (Untuk Developer)

Extension ini membutuhkan API endpoint di aplikasi web Anda:

### Endpoint: `POST /api/bookmarks`

**Headers:**
```
Content-Type: application/json
Authorization: Bearer {API_TOKEN}
```

**Request Body:**
```json
{
  "title": "Video Title",
  "url": "https://youtube.com/watch?v=...",
  "description": "Video description",
  "tags": ["youtube", "tutorial"],
  "category": "YouTube Videos"
}
```

**Response:**
```json
{
  "success": true,
  "id": 123,
  "message": "Bookmark saved successfully"
}
```

### Cara Implement di Next.js

Buat file `app/api/bookmarks/route.ts`:

```typescript
import { NextRequest, NextResponse } from 'next/server';
import { supabase } from '@/lib/supabaseClient';

export async function POST(request: NextRequest) {
  try {
    // Get token from Authorization header
    const authHeader = request.headers.get('authorization');
    const token = authHeader?.replace('Bearer ', '');
    
    if (!token) {
      return NextResponse.json(
        { error: 'Missing authorization token' },
        { status: 401 }
      );
    }
    
    // Verify token and get user (implement your auth logic)
    const user = await verifyToken(token);
    
    if (!user) {
      return NextResponse.json(
        { error: 'Invalid token' },
        { status: 401 }
      );
    }
    
    // Get request body
    const body = await request.json();
    const { title, url, description, tags, category } = body;
    
    // Save to Supabase
    const { data, error } = await supabase
      .from('bookmarks')
      .insert({
        title,
        url,
        description,
        tags,
        user_id: user.id,
        created_at: new Date().toISOString()
      })
      .select()
      .single();
    
    if (error) throw error;
    
    return NextResponse.json({
      success: true,
      id: data.id,
      message: 'Bookmark saved successfully'
    });
    
  } catch (error) {
    console.error('Error saving bookmark:', error);
    return NextResponse.json(
      { error: 'Failed to save bookmark' },
      { status: 500 }
    );
  }
}
```

---

## 🔧 Troubleshooting

### Extension tidak muncul setelah install
- Pastikan Developer Mode sudah diaktifkan
- Refresh halaman extensions
- Reload extension

### Auto-detection tidak bekerja
- Refresh halaman video
- Pastikan Anda di halaman YouTube atau TikTok yang valid
- Check browser console untuk error

### Gagal menyimpan bookmark
- Pastikan API token valid
- Check apakah backend API sudah running
- Verify endpoint URL di `popup.js` sudah benar
- Check Network tab di DevTools untuk error response

### Token sudah di-set tapi masih minta token
- Clear extension storage: klik kanan icon → Inspect → Application → Storage → Clear
- Set token ulang

---

## 📝 Konfigurasi API URL

Sebelum menggunakan, update API URL di file `popup.js`:

```javascript
// Line ~125 di popup.js
const API_URL = 'http://localhost:3000/api/bookmarks'; // Ganti dengan URL production Anda
```

Untuk production:
```javascript
const API_URL = 'https://your-app-url.com/api/bookmarks';
```

---

## 🎨 Customization

### Ganti Icon
Replace file di folder `icons/`:
- `icon16.png` (16x16px)
- `icon48.png` (48x48px)
- `icon128.png` (128x128px)

### Ganti Warna Theme
Edit `popup.css`:
```css
/* Line 8 - gradient background */
background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
```

---

## 🚀 Publishing ke Chrome Web Store (Opsional)

1. Zip folder `browser-extension`
2. Buka [Chrome Web Store Developer Dashboard](https://chrome.google.com/webstore/devconsole)
3. Upload ZIP file
4. Fill metadata (screenshots, description, dll)
5. Submit for review
6. Once approved, users bisa install langsung dari Web Store!

---

## 📄 License

Free to use for personal projects!

---

**Made with ❤️ for Bookmark Manager**
