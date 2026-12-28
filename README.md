# PetCare — Versi JavaScript & JSON (Siap Deploy di Vercel)

Aplikasi ini adalah hasil konversi dari **PetCare (PHP + MySQL)** ke **HTML + CSS + JavaScript + JSON** agar bisa langsung di-deploy di **Vercel** tanpa perlu server PHP atau database MySQL.

## Struktur Folder

- `index.html` — Beranda & 4 produk unggulan
- `produk.html` — Katalog produk dengan filter kategori
- `detail.html` — Detail produk & tambah ke keranjang
- `keranjang.html` — Keranjang belanja
- `checkout.html` — Konfirmasi & pembuatan pesanan
- `pesanan.html` — Riwayat pesanan pelanggan
- `login.html` & `register.html` — Autentikasi pelanggan
- `admin/` — Portal Admin (`admin-login.html`, `dashboard.html`, `data-produk.html`, `tambah-produk.html`, `edit-produk.html`, `data-pesanan.html`)
- `css/style.css` — Tampilan utama PetCare
- `js/store.js` — Logika aplikasi & penyimpanan data (`localStorage` + `data/seed.json`)
- `data/seed.json` — Data awal produk dan akun (pengganti `db_petcare.sql`)
- `vercel.json` — Konfigurasi deployment Vercel

## Akun Demo

- **Admin:** `admin@petcare.com` / `admin123`
- **Customer:** `zafran@email.com` / `123456`

## Cara Deploy ke Vercel

### Cara 1: Via GitHub (Paling Direkomendasikan)
1. Buat repository baru di GitHub.
2. Upload seluruh isi folder `PetCare_JS_Vercel` ke repository tersebut.
3. Buka [vercel.com](https://vercel.com), login, lalu klik **Add New → Project**.
4. Import repository GitHub yang baru dibuat.
5. Pada bagian **Framework Preset**, biarkan **Other**. Build Command & Output Directory kosongkan.
6. Klik **Deploy**. Selesai!

### Cara 2: Via Vercel CLI
```bash
npm i -g vercel
cd PetCare_JS_Vercel
vercel
```

## Catatan Penyimpanan Data

Karena aplikasi ini berjalan tanpa server backend, data awal dibaca dari `data/seed.json` lalu perubahan (registrasi, keranjang, pesanan, tambah/edit/hapus produk) disimpan di `localStorage` browser masing-masing pengguna.
Di halaman **Dashboard Admin** tersedia tombol **Reset Data ke Awal (seed.json)** jika ingin mengembalikan data demo.
