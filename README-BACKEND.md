# SmashArena Frontend (Updated)

Frontend React + Vite yang sudah dihubungkan ke backend Express.js.

## Perubahan dari Versi Sebelumnya

Semua data mock (localStorage) telah **dihapus** dan diganti dengan panggilan API nyata:

| File | Perubahan |
|------|-----------|
| `src/services/authService.js` | Hapus mock, pakai `POST /api/auth/login` & `/register` |
| `src/services/bookingService.js` | Hapus mock + localStorage, pakai `/api/bookings` |
| `src/services/scheduleService.js` | Hapus mock, pakai `/api/schedule` & `/api/courts` |
| `src/services/notificationService.js` | Hapus localStorage, pakai `/api/notifications` |
| `src/components/layout/Navbar.jsx` | Notifikasi user pakai async API |
| `src/components/layout/Sidebar.jsx` | Notifikasi admin pakai async API |
| `src/pages/admin/AdminDashboard.jsx` | Stats & chart dari `/api/dashboard/stats` |

## Setup

### 1. Pastikan backend sudah berjalan di `http://localhost:3000`

### 2. Konfigurasi `.env`
```env
VITE_API_URL=http://localhost:3000/api
```

### 3. Install & Jalankan
```bash
npm install
npm run dev
```

Frontend berjalan di: `http://localhost:5173`

---

## Cara Menjalankan Full Stack

### Terminal 1 — Backend
```bash
cd smash-arena-backend
npm install
npm run db:migrate
npm run db:seed
npm start
```

### Terminal 2 — Frontend
```bash
cd smash-arena-frontend
npm install
npm run dev
```

Buka browser: `http://localhost:5173`
