# MS Law Firm App — Panduan Deploy ke Vercel

## Langkah-langkah Deploy:

### 1. Buat Akun GitHub (jika belum ada)
- Kunjungi https://github.com
- Daftar akun gratis

### 2. Upload Project ke GitHub
- Buat repository baru bernama "ms-law-firm"
- Upload semua file dari folder ini

### 3. Buat Akun Vercel
- Kunjungi https://vercel.com
- Daftar menggunakan akun GitHub

### 4. Deploy
- Klik "New Project"
- Pilih repository "ms-law-firm"
- Klik "Deploy"
- Tunggu beberapa menit

### 5. Selesai!
- Anda akan mendapat link seperti: https://ms-law-firm.vercel.app
- Buka link tersebut di HP
- Tambahkan ke Home Screen

## Fitur Aplikasi:
- Data tersimpan permanen di browser (localStorage)
- Tambah/Edit/Hapus perkara
- Jadwal sidang dengan countdown
- Tracking keuangan & honorarium
- Catatan per perkara
- Logo & identitas kantor

## Struktur File:
- src/App.js — Aplikasi utama
- src/logo.js — Logo kantor
- src/index.js — Entry point
- public/index.html — HTML template
- package.json — Dependencies
- vercel.json — Konfigurasi Vercel
