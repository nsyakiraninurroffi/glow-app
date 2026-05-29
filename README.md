# ✨ Glow.
> Your daily aesthetic skincare ritual tracker. A full-stack application separating an elegant React frontend from a robust Laravel API.

"Romanticize your skincare routine. Project Full-Stack yang menggabungkan API buatan sendiri dengan UI yang *smooth*, elegan, dan *girly*."

## 🌸 Features
- **Custom REST API**: Backend super cepat menggunakan **Laravel 11** dan SQLite.
- **Aesthetic UI/UX**: Desain *clean*, palet warna *blush pink*, dan *soft shadows* untuk pengalaman yang premium.
- **Smooth Animations**: Transisi *fade-in-up* yang memanjakan mata di setiap interaksi.
- **Separated Architecture**: Praktik standar industri yang memisahkan *Client-side* (React) dan *Server-side* (Laravel).

## 🛠️ Tech Stack
**Frontend:**
- React 18 + Vite
- Vanilla CSS (Custom properties, Keyframe Animations)

**Backend:**
- Laravel 11 (API Only)
- SQLite (Zero-configuration database)

## 🚀 How to Run Locally

Karena project ini Full-Stack, kamu perlu menjalankan *Backend* dan *Frontend* secara terpisah di dua terminal yang berbeda.

### 1. Start the API (Laravel Backend)
1. Buka terminal dan arahkan ke folder utama backend (`glow-api`).
2. Install dependencies: `composer install`
3. Setup database: `php artisan migrate --seed`
4. Jalankan server: `php artisan serve`
*(API akan berjalan di `http://127.0.0.1:8000`)*

### 2. Start the App (React Frontend)
1. Buka terminal baru dan arahkan ke folder frontend (`glow-api/frontend/glow-app`).
2. Install dependencies: `npm install`
3. Jalankan development server: `npm run dev`
*(Aplikasi akan berjalan di `http://localhost:5173`)*

---
*Crafted with ✨ and ☕ by [@nsyakiraninurroffi](https://github.com/nsyakiraninurroffi)*