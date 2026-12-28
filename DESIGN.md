---
name: "Bookmark Manager — Neubrutalism Design System"
description: "High-contrast Light & Dark Neubrutalist design system for Bookmark Manager (Landing, Grid, Table, Analytics, Import/Export)."
colors:
  primary: "#FFDC60"
  on-primary: "#141416"
  primary-container: "#FFE88A"
  on-primary-container: "#141416"
  secondary: "#00D2FF"
  on-secondary: "#141416"
  secondary-container: "#B6EBFF"
  on-secondary-container: "#001F28"
  tertiary: "#7E30E1"
  on-tertiary: "#FFFFFF"
  accent-pink: "#FFA2D2"
  on-accent-pink: "#141416"
  accent-orange: "#FF4B13"
  on-accent-orange: "#141416"
  accent-mint: "#4ADE80"
  on-accent-mint: "#141416"
  background: "#F4F4F0"
  on-background: "#141416"
  surface: "#FFFFFF"
  surface-container-lowest: "#FFFFFF"
  surface-container-low: "#FAF9F5"
  surface-container: "#EFECE4"
  surface-container-high: "#E6E2D8"
  on-surface: "#141416"
  on-surface-variant: "#4B4B55"
  text-primary: "#141416"
  text-secondary: "#4B4B55"
  border: "#141416"
  outline: "#141416"
  outline-variant: "#737380"
  shadow-color: "#000000"
  success: "#4ADE80"
  on-success: "#141416"
  success-container: "#DCFCE7"
  on-success-container: "#14532D"
  warning: "#FFDC60"
  on-warning: "#141416"
  error: "#DC2626"
  on-error: "#FFFFFF"
  error-container: "#FEE2E2"
  on-error-container: "#7F1D1D"
darkColors:
  background: "#141416"
  dot-grid: "#2E2E36"
  on-background: "#F4F4F0"
  surface: "#1E1E24"
  surface-container-lowest: "#18181D"
  surface-container-low: "#1E1E24"
  surface-container: "#27272F"
  surface-container-high: "#32323D"
  on-surface: "#F4F4F0"
  on-surface-variant: "#B4B4BF"
  on-canvas-variant: "#A8A8B3"
  border: "#F4F4F0"
  outline: "#F4F4F0"
  outline-variant: "#7A7A88"
  shadow-color: "#000000"
  shadow-accent: "#FFDC60"
  primary: "#FFDC60"
  on-primary: "#141416"
  primary-container: "#2E2810"
  on-primary-container: "#FFDC60"
  secondary: "#00D2FF"
  on-secondary: "#141416"
  tertiary: "#B388FF"
  on-tertiary: "#141416"
  tertiary-vivid: "#7E30E1"
  on-tertiary-vivid: "#FFFFFF"
  accent-pink: "#FFA2D2"
  on-accent-pink: "#141416"
  accent-orange: "#FF4B13"
  on-accent-orange: "#141416"
  accent-mint: "#4ADE80"
  on-accent-mint: "#141416"
  success: "#4ADE80"
  on-success: "#141416"
  success-container: "#132E1E"
  on-success-container: "#BBF7D0"
  warning: "#FFDC60"
  on-warning: "#141416"
  error: "#FF6B6B"
  on-error: "#141416"
  error-container: "#3B1518"
  on-error-container: "#FECACA"
categoryColors:
  ngoding:
    label: "Ngoding"
    icon: "Code2"
    bg: "#00D2FF"
    fg: "#141416"
  meme:
    label: "Meme"
    icon: "Laugh"
    bgLight: "#7E30E1"
    fgLight: "#FFFFFF"
    bgDark: "#B388FF"
    fgDark: "#141416"
  shopping:
    label: "Shopping"
    icon: "ShoppingBag"
    bg: "#FF4B13"
    fg: "#141416"
  roblox:
    label: "Roblox"
    icon: "Box"
    bg: "#4ADE80"
    fg: "#141416"
  education:
    label: "Education"
    icon: "BookOpen"
    bg: "#FFA2D2"
    fg: "#141416"
  gaming:
    label: "Gaming"
    icon: "Gamepad2"
    bg: "#FFDC60"
    fg: "#141416"
chartColors:
  chart-1: "#FFDC60"
  chart-2: "#00D2FF"
  chart-3: "#FFA2D2"
  chart-4: "#7E30E1"
  chart-5: "#FF4B13"
  chart-6: "#4ADE80"
typography:
  headline-xl:
    fontFamily: "Plus Jakarta Sans, sans-serif"
    fontSize: "3rem"
    fontWeight: "800"
    lineHeight: "1.1"
    letterSpacing: "-0.02em"
  headline-lg:
    fontFamily: "Plus Jakarta Sans, sans-serif"
    fontSize: "2rem"
    fontWeight: "800"
    lineHeight: "1.15"
    letterSpacing: "-0.015em"
  heading-card:
    fontFamily: "Plus Jakarta Sans, sans-serif"
    fontSize: "1.25rem"
    fontWeight: "700"
    lineHeight: "1.25"
  body-md:
    fontFamily: "Inter, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: "400"
    lineHeight: "1.55"
  body-sm:
    fontFamily: "Inter, sans-serif"
    fontSize: "0.875rem"
    fontWeight: "400"
    lineHeight: "1.5"
  label-bold:
    fontFamily: "Plus Jakarta Sans, sans-serif"
    fontSize: "0.875rem"
    fontWeight: "700"
    lineHeight: "1.2"
  label-xs:
    fontFamily: "Plus Jakarta Sans, sans-serif"
    fontSize: "0.75rem"
    fontWeight: "700"
    lineHeight: "1.2"
    letterSpacing: "0.04em"
    textTransform: "uppercase"
  mono-num:
    fontFamily: "JetBrains Mono, monospace"
    fontSize: "0.875rem"
    fontWeight: "600"
    lineHeight: "1.3"
    fontVariantNumeric: "tabular-nums"
rounded:
  none: "0px"
  sm: "8px"
  DEFAULT: "12px"
  md: "12px"
  lg: "16px"
  xl: "24px"
  full: "9999px"
spacing:
  base: "8px"
  xs: "4px"
  sm: "8px"
  md: "16px"
  lg: "24px"
  xl: "32px"
  2xl: "48px"
  max-width: "1280px"
components:
  navbar:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    borderBottom: "2px solid {colors.border}"
    boxShadow: "0px 4px 0px {colors.shadow-color}"
    padding: "12px 24px"
  sidebar-item-active:
    backgroundColor: "{colors.secondary}"
    textColor: "{colors.on-secondary}"
    border: "2px solid {colors.border}"
    rounded: "{rounded.md}"
    boxShadow: "2px 2px 0px {colors.shadow-color}"
    padding: "10px 14px"
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    border: "2px solid {colors.border}"
    rounded: "{rounded.full}"
    boxShadow: "4px 4px 0px {colors.shadow-color}"
    padding: "10px 20px"
  button-secondary:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    border: "2px solid {colors.border}"
    rounded: "{rounded.full}"
    boxShadow: "4px 4px 0px {colors.shadow-color}"
    padding: "10px 20px"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.on-surface}"
    border: "2px solid transparent"
    rounded: "{rounded.full}"
    padding: "10px 16px"
  input:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    border: "2px solid {colors.border}"
    rounded: "{rounded.sm}"
    boxShadow: "4px 4px 0px {colors.shadow-color}"
    padding: "10px 14px"
  badge-category:
    border: "2px solid {colors.border}"
    rounded: "{rounded.full}"
    boxShadow: "2px 2px 0px {colors.shadow-color}"
    padding: "4px 12px"
  bookmark-card:
    backgroundColor: "{colors.surface}"
    border: "2px solid {colors.border}"
    rounded: "{rounded.md}"
    boxShadow: "4px 4px 0px {colors.shadow-color}"
    padding: "{spacing.md}"
  table-container:
    backgroundColor: "{colors.surface}"
    border: "2px solid {colors.border}"
    rounded: "{rounded.md}"
    boxShadow: "4px 4px 0px {colors.shadow-color}"
  modal:
    backgroundColor: "{colors.surface}"
    border: "2px solid {colors.border}"
    rounded: "{rounded.lg}"
    boxShadow: "6px 6px 0px {colors.shadow-color}"
    padding: "{spacing.lg}"
  toast:
    backgroundColor: "{colors.surface}"
    border: "2px solid {colors.border}"
    rounded: "{rounded.md}"
    boxShadow: "4px 4px 0px {colors.shadow-color}"
    padding: "12px 16px"
---

## Overview

Design system Neubrutalism murni untuk **Bookmark Manager** yang diadaptasi dari referensi `stitch_neubrutalism_concept` (`thirtyspace_*`). Fokus utamanya adalah kontras tinggi, *color-coding* kategori yang langsung terbaca, border tegas `2px`, serta *hard offset shadow* mekanis — **tanpa gradasi warna** dan **tanpa blur/soft shadow**.

Scope sistem ini mencakup **5 layar web app utama** serta seluruh overlay & state pendukungnya:
1. `/` — Landing Page (Hero ekspresif + public bookmarks preview)
2. `/bookmarks` — Grid View + Filter kategori + Add/Edit Bookmark form
3. `/table` — Data Table responsif + search + preview modal
4. `/analytics` — KPI Cards + statistik tag/domain/bulanan
5. `/import-export` — Upload/Download JSON & HTML bookmark + status hasil import
- **Shell & Overlay:** Navbar, Auth Modal (Google Sign-In), Quick Add / Edit Bookmark Modal, Import/Export Modal, Toast, Mechanical Spinner, dan Skeleton.

Folder `browser-extension/` akan diselaraskan setelah redesign web app selesai.

---

## Colors

Sistem menggunakan arsitektur 3-tier (*Primitive → Semantic → Component*) dengan dukungan penuh **Light Mode** dan **Dark Mode**.

### Light Mode (Default Neubrutalism)
- **Canvas (`#F4F4F0`):** neutral kertas hangat lembut (bukan putih mentah `#FFFFFF`) dengan motif dot-grid statis `1px` setiap `24px`.
- **Surface (`#FFFFFF`):** kartu, input, tabel, modal, dan toast agar *pop* di atas canvas.
- **Ink & Border (`#141416`):** soft obsidian untuk teks utama, border `2px`, dan ikon agar tidak terlalu keras namun tetap ultra-tajam.
- **Brand & Accent Pack:** Primary Yellow (`#FFDC60`), Secondary Cyan (`#00D2FF`), Tertiary Purple (`#7E30E1`), Pink (`#FFA2D2`), Orange (`#FF4B13`), Mint (`#4ADE80`).

### Dark Mode (Obsidian Neubrutalism)
- **Canvas (`#141416`):** obsidian lembut (bukan pure `#000000`) dengan dot-grid `#2E2E36` (`1px` / `24px`).
- **Surface Elevasi:** lowest `#18181D` → default `#1E1E24` → container `#27272F` → high `#32323D`.
- **Border & Teks Utama (`#F4F4F0`):** garis tepi tegas off-white `2px` yang mempertahankan karakter Neubrutalism di atas latar gelap.
- **Hard Shadow:** default `#000000` untuk kedalaman mekanis; opsi `shadow-accent: #FFDC60` **khusus** hero card atau CTA utama di Landing Page agar lebih hidup.
- **Accent:** seluruh aksen cerah tetap dipertahankan dan **wajib** memakai teks gelap `#141416` (kecuali `tertiary-vivid: #7E30E1` dengan teks `#FFFFFF`).

### Tabel Audit & Perbaikan Konflik Referensi (`stitch_neubrutalism_concept`)

Beberapa token pada file referensi `code.html` bertentangan dengan `DESIGN.md` sumber atau gagal kontras WCAG. Seluruh konflik ini telah diperbaiki di sistem ini:

| Temuan di Referensi | Nilai Lama | Rasio Lama | Perbaikan Final | Rasio Baru |
|---|---|---|---|---|
| Konflik `primary` (`code.html` vs `DESIGN.md`) | `#715c00` (cokelat tua) vs `#FFDC60` | — | Kunci `primary: #FFDC60` + `on-primary: #141416` | **13.72:1 (AAA)** |
| Teks putih di atas Yellow | `#FFFFFF` on `#FFDC60` | **1.34:1 (FAIL)** | `#141416` on `#FFDC60` | **13.72:1 (AAA)** |
| Teks putih di atas Pink | `#FFFFFF` on `#FFA2D2` | **1.85:1 (FAIL)** | `#141416` on `#FFA2D2` | **9.94:1 (AAA)** |
| Teks putih di atas Orange | `#FFFFFF` on `#FF4B13` | **3.35:1 (AA-Lg)** | `#141416` on `#FF4B13` | **5.49:1 (AA)** |
| Teks `#756000` di atas Yellow | `#756000` on `#FFDC60` | 4.57:1 (AA tip) | `#141416` on `#FFDC60` | **13.72:1 (AAA)** |
| Teks `#00566A` di atas Cyan | `#00566A` on `#00D2FF` | 4.59:1 (AA tip) | `#141416` on `#00D2FF` | **10.22:1 (AAA)** |
| Canvas campur `#fff8ef` vs `#F4F4F4` | Tidak konsisten antar showcase | — | Unifikasi ke `#F4F4F0` (dot-grid 24px) | **16.69:1 (AAA)** |
| Dark Mode belum tersedia | Placeholder kosong | — | Turunkan palet Obsidian (`#141416` / `#1E1E24`) | **15.04:1–16.69:1 (AAA)** |
| Border subtle terlalu redup di Dark | `#52525E` on `#1E1E24` | **2.15:1 (FAIL)** | `outline-variant: #7A7A88` on `#1E1E24` | **3.92:1 (UI Pass)** |

### Verifikasi Rasio Kontras WCAG (Light & Dark)

| Pasangan Token | Foreground / Background | Rasio | Level |
|---|---|---|---|
| Light body on canvas | `#141416` / `#F4F4F0` | 16.69:1 | AAA |
| Light muted on canvas | `#4B4B55` / `#F4F4F0` | 7.82:1 | AAA |
| Light body on surface | `#141416` / `#FFFFFF` | 18.40:1 | AAA |
| Light muted on surface | `#4B4B55` / `#FFFFFF` | 8.62:1 | AAA |
| Primary Yellow + Ink | `#141416` / `#FFDC60` | 13.72:1 | AAA |
| Secondary Cyan + Ink | `#141416` / `#00D2FF` | 10.22:1 | AAA |
| Accent Pink + Ink | `#141416` / `#FFA2D2` | 9.94:1 | AAA |
| Accent Purple + White | `#FFFFFF` / `#7E30E1` | 6.18:1 | AA |
| Accent Orange + Ink | `#141416` / `#FF4B13` | 5.49:1 | AA |
| Success Mint + Ink | `#141416` / `#4ADE80` | 10.56:1 | AAA |
| Success Container (Light) | `#14532D` / `#DCFCE7` | 8.30:1 | AAA |
| Error Solid (Light) | `#FFFFFF` / `#DC2626` | 4.83:1 | AA |
| Error Container (Light) | `#7F1D1D` / `#FEE2E2` | 8.20:1 | AAA |
| Dark body on canvas | `#F4F4F0` / `#141416` | 16.69:1 | AAA |
| Dark muted on canvas | `#A8A8B3` / `#141416` | 7.81:1 | AAA |
| Dark body on surface | `#F4F4F0` / `#1E1E24` | 15.04:1 | AAA |
| Dark muted on surface | `#B4B4BF` / `#1E1E24` | 8.07:1 | AAA |
| Dark body on elevated | `#F4F4F0` / `#27272F` | 13.44:1 | AAA |
| Dark primary container | `#FFDC60` / `#2E2810` | 10.97:1 | AAA |
| Dark Purple Soft + Ink | `#141416` / `#B388FF` | 6.91:1 | AA |
| Dark Success Container | `#BBF7D0` / `#132E1E` | 12.06:1 | AAA |
| Dark Error Solid + Ink | `#141416` / `#FF6B6B` | 6.63:1 | AA |
| Dark Error Container | `#FECACA` / `#3B1518` | 11.11:1 | AAA |
| Light outline-variant | `#737380` / `#FFFFFF` | 4.67:1 | AA / UI Pass |
| Dark outline-variant | `#7A7A88` / `#1E1E24` | 3.92:1 | UI Pass |

### Pemetaan Kategori (`BOOKMARK_CATEGORIES`) & Chart Palette

Langsung mengikuti 6 kategori asli di [bookmark.ts](file:///c:/xampp/htdocs/belajar-react/bookmark-manager/types/bookmark.ts):

| ID | Label | Ikon (`lucide-react`) | Warna Solid (Badge & Chart) | Teks Light | Teks Dark |
|---|---|---|---|---|---|
| `ngoding` | Ngoding | `Code2` | `#00D2FF` (Cyan) | `#141416` | `#141416` |
| `meme` | Meme | `Laugh` | `#7E30E1` (Light) / `#B388FF` (Dark) | `#FFFFFF` | `#141416` |
| `shopping` | Shopping | `ShoppingBag` | `#FF4B13` (Orange) | `#141416` | `#141416` |
| `roblox` | Roblox | `Box` | `#4ADE80` (Mint) | `#141416` | `#141416` |
| `education` | Education | `BookOpen` | `#FFA2D2` (Pink) | `#141416` | `#141416` |
| `gaming` | Gaming | `Gamepad2` | `#FFDC60` (Yellow) | `#141416` | `#141416` |

Untuk visualisasi `/analytics` (bar chart bulanan, top tags, top domains), gunakan urutan: `chart-1` (`#FFDC60`), `chart-2` (`#00D2FF`), `chart-3` (`#FFA2D2`), `chart-4` (`#7E30E1`), `chart-5` (`#FF4B13`), `chart-6` (`#4ADE80`).

---

## Typography

- **Display, Heading & Label:** `Plus Jakarta Sans` (weights `700` & `800`) untuk karakter geometris tegas.
- **Body Copy:** `Inter` (weights `400` & `500`) untuk keterbacaan tinggi pada deskripsi bookmark dan teks panjang.
- **Data, Angka & URL:** `JetBrains Mono` (weight `600`, wajib `tabular-nums`) untuk KPI count, tanggal tabel, statistik `/analytics`, dan hostname/domain.
- **Inverted Highlight Block (khusus Landing Page `/`):** kata kunci pada headline utama dibungkus blok solid:
  - Light Mode: `bg #141416` + teks `#F4F4F0`
  - Dark Mode: `bg #FFDC60` + teks `#141416`
- Semua `line-height` menggunakan nilai unitless proporsional selaras ritme grid `4px` / `8px`.

| Style Token | Font | Size | Weight | Line Height | Kegunaan |
|---|---|---|---|---|---|
| `headline-xl` | Plus Jakarta Sans | 48px (`3rem`) | 800 | 1.1 | Hero Landing Page |
| `headline-lg` | Plus Jakarta Sans | 32px (`2rem`) | 800 | 1.15 | Judul halaman (`/bookmarks`, `/table`, dll.) |
| `heading-card` | Plus Jakarta Sans | 20px (`1.25rem`) | 700 | 1.25 | Judul card, modal, section |
| `body-md` | Inter | 15px (`0.9375rem`) | 400 | 1.55 | Deskripsi utama & paragraf |
| `body-sm` | Inter | 14px (`0.875rem`) | 400 | 1.5 | Deskripsi bookmark & cell tabel |
| `label-bold` | Plus Jakarta Sans | 14px (`0.875rem`) | 700 | 1.2 | Tombol, nav item, table header |
| `label-xs` | Plus Jakarta Sans | 12px (`0.75rem`) | 700 | 1.2 | Badge kategori, tag uppercase |
| `mono-num` | JetBrains Mono | 14px (`0.875rem`) | 600 | 1.3 | KPI numbers, URL/domain, tanggal (`tabular-nums`) |

---

## Layout

- **Responsive Grid:** 12 kolom desktop (`max-width: 1280px`, margin `24px`, gutter `16px`), 8 kolom tablet, 4 kolom mobile.
- **Spacing Rhythm:** seluruh margin, padding, dan gap wajib kelipatan `4px` / `8px` (`4, 8, 16, 24, 32, 48`).
- **Asymmetric Vertical Proximity:** jarak di atas heading section minimal `2×–4×` lebih besar dari jarak ke konten di bawahnya (`mt-8 mb-3`).
- **Density Split (wajib dibedakan):**
  - **Expressive Landing Page (`/`):** headline `48px`, layout *asymmetric Bento feature cards*, dot-grid background penuh, stiker/badge dekoratif boleh miring `-1deg` s.d. `1deg` untuk memberi energi.
  - **Dense App Workspace (`/bookmarks`, `/table`, `/analytics`, `/import-export`):** top navbar fixed + bar filter/toolbar ringkas, card `12px–16px` radius, padding `16px`/`24px`, **0° tilt** pada seluruh data card, tabel, form, dan chart agar fokus dan nyaman dibaca lama.

---

## Elevation and Depth

**Zero blur. Zero gradient.** Seluruh kedalaman dibangun lewat *mechanical hard offset shadow*:

| Token | Shadow | Kegunaan |
|---|---|---|
| `shadow-none` | `none` | State tombol `:active` (ditekan penuh) & ghost button |
| `shadow-sm` | `2px 2px 0px {shadow-color}` | Badge, nav item aktif, icon button kecil, hover tombol |
| `shadow-md` | `4px 4px 0px {shadow-color}` | Card, button default, input, table container, toast |
| `shadow-lg` | `6px 6px 0px {shadow-color}` | Modal (Auth, Add/Edit, Import/Export, Preview) |

- **Interaksi Mekanis Tombol:**
  - *Default:* `translate(0, 0)` + `shadow-md` (`4px 4px 0`)
  - *Hover:* `translate(2px, 2px)` + `shadow-sm` (`2px 2px 0`)
  - *Active/Pressed:* `translate(4px, 4px)` + `shadow-none`
- **Dark Mode Shadow:** tetap `#000000` untuk kontras lapisan di atas surface gelap, kecuali hero/CTA utama Landing Page yang boleh memakai `shadow-accent` (`#FFDC60`).

---

## Shapes

- **Border Wajib:** `2px solid {border}` pada semua container, card, input, tabel, modal, tombol (kecuali ghost), badge, dan avatar.
- **Radius Bertingkat** mengikuti rumus `r_inner = max(0, r_outer - padding)`:
  - **Modal / outer dialog (`16px`):** padding `24px` → elemen di dalamnya `8px`.
  - **Card / Table Container (`12px`):** padding `16px` → elemen nested (`input`, thumbnail, icon wrap) `8px` (`0px` untuk tabel internal cell).
  - **Input / Utility Button / Secondary Control (`8px`):** tegas dan terstruktur untuk workspace padat.
  - **Primary CTA Button & Category Badge (`9999px` pill):** penanda aksi dan filter utama.
  - **Square (`0px`):** cell divider tabel & inverted headline block.

---

## Components

Standar **10 komponen inti** untuk dibangun sebagai Component Sets di FigCraft UI Kit (sekaligus konsolidasi ikon ke **`lucide-react` stroke `2px`** agar serasi dengan border `2px` — menggantikan Heroicons/MUI/SweetAlert2 saat migrasi nanti):

1. **Navbar & Navigation Shell:** fixed top bar `64px` (Light: `bg #FFDC60`, Dark: `bg #1E1E24` + accent bottom bar/logo kuning), border bawah `2px`, **logo brand berdiri sendiri tanpa kotak/container tambahan** (mark interlocking bookmark ribbon + diagonal chain link dari `public/images/logo.png`), link rute utama (`Home`, `Bookmarks`, `Table`, `Analytics`, `Import/Export` — termasuk memperbaiki bug link lama `/bookmarks/table` → `/table`), theme toggle Light/Dark, user avatar + tombol `Masuk`. Tersedia juga referensi *collapsed/mobile drawer*.
2. **Button:**
   - Varian: `Primary` (Yellow), `Accent` (Cyan), `Secondary` (Surface), `Danger` (Error), `Ghost` (transparent).
   - Ukuran: `sm` (`32px`), `md` (`40px`), `lg` (`48px`).
   - State wajib: `Default`, `Hover`, `Active (Pressed)`, `Focus`, `Disabled`.
3. **Input / Search / Select:** tinggi `40px`–`44px`, radius `8px`, border `2px`, shadow `4px 4px 0`, support leading icon (`Search`, `Link`, `Tag`) dan state `Default`, `Focus`, `Error`, `Disabled`.
4. **Category & Status Badge:** pill `9999px`, border `2px`, shadow `2px 2px 0`, 6 kategori asli (`ngoding`, `meme`, `shopping`, `roblox`, `education`, `gaming`) + 3 semantic status (`Success`, `Warning`, `Error`).
5. **Bookmark Card (`/bookmarks`):** layout vertikal rapi: favicon/domain (`mono-num`) + indikator `Public/Private` → judul `heading-card` (max 2 baris) → deskripsi `body-sm` (max 2 baris) → row category pills → action bar (`Visit`, `Edit`, `Delete`).
6. **Data Table (`/table`):** header solid `primary` (Light) / `surface-container` (Dark) dengan divider `2px` antar kolom/baris, zebra/hover subtle tanpa shadow berlebih di tiap row, kolom `Title & Domain`, `Category`, `Visibility`, `Added Date (mono-num)`, `Actions`.
7. **KPI & Chart Card (`/analytics`):** angka besar `mono-num` (`tabular-nums`), ikon dalam kotak `8px` beraksen solid, bar chart & tag distribution memakai `chart-1..6` dengan border `2px solid` di setiap bar (tanpa gradasi).
8. **Modal (`Auth`, `Add/Edit Bookmark`, `Import/Export`, `Preview`):** radius `16px`, shadow `6px 6px 0`, header jelas dengan tombol tutup kotak/pill ber-border `2px`, backdrop solid gelap semi-transparan (`rgba(20, 20, 22, 0.7)` — tanpa blur berat agar tetap ringan dan brutalist).
9. **Toast Notification:** radius `12px`, border `2px`, shadow `4px 4px 0`, accent bar kiri / ikon semantic (`Success`, `Warning`, `Error`, `Info`).
10. **Mechanical Loader & Skeleton:** spinner 4-step mechanical rotation (`steps(4)`), progress bar bergaris `2px` (untuk progress import/export), dan wireframe skeleton block ber-border `2px` (tanpa shimmer gradasi pelangi).

---

## Do's and Don'ts

- **DO** wajibkan border `2px solid {border}` pada semua card, input, button (non-ghost), badge, tabel, dan modal.
- **DO** gunakan teks gelap `#141416` di atas warna aksen terang (`#FFDC60`, `#00D2FF`, `#FFA2D2`, `#FF4B13`, `#4ADE80`) baik di Light maupun Dark Mode.
- **DO** ikat semua warna di FigCraft ke Variables (`Theme`: `Light` / `Dark`) dan di kode ke CSS custom properties — jangan hardcode hex acak.
- **DO** gunakan `JetBrains Mono` (`tabular-nums`) untuk angka KPI, jumlah bookmark, tanggal, dan domain agar rapi sejajar di tabel/analytics.
- **DO** gunakan 100% ikon vektor resmi `lucide-react` (stroke `2px`) di seluruh aplikasi — termasuk kategori, status, dan navigasi.
- **DO** jaga seluruh data card, tabel, form, dan chart di workspace tetap **0° (lurus)**.
- **DON'T** gunakan emoji bawaan OS di UI manapun.
- **DON'T** membungkus logo/identitas brand di dalam kotak/container tambahan di Navbar; biarkan logo berdiri sendiri di samping wordmark.
- **DON'T** gunakan gradasi warna (`linear-gradient`, `radial-gradient` berwarna) atau soft drop shadow ber-blur pada komponen UI.
- **DON'T** gunakan teks putih `#FFFFFF` di atas Yellow, Cyan, Pink, Orange, atau Mint karena gagal kontras WCAG.
- **DON'T** gunakan pure `#000000` sebagai canvas utama Dark Mode atau pure `#FFFFFF` sebagai canvas utama Light Mode.
- **DON'T** campur banyak library UI/ikon — gunakan satu set ikon **`lucide-react` (stroke `2px`)**.
- **DON'T** memakai *placeholder* Lorem Ipsum di prototype FigCraft atau motion video; selalu gunakan contoh bookmark realistis (misal GitHub, MDN, Tailwind Docs, Roblox Studio, dll.).
