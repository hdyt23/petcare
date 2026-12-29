# 🐾 PetCare — Sistem E-Commerce Kebutuhan Hewan Peliharaan

![Demo Vercel](https://img.shields.io/badge/DEMO-PETCARE.VERCEL.APP-22c55e?style=for-the-badge&logo=vercel&logoColor=white)
![HTML5](https://img.shields.io/badge/HTML-5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS-3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JAVASCRIPT-ES6+-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![JSON](https://img.shields.io/badge/DATA-JSON%20%26%20LOCALSTORAGE-0f766e?style=for-the-badge&logo=json&logoColor=white)
![Vercel](https://img.shields.io/badge/DEPLOY-VERCEL-000000?style=for-the-badge&logo=vercel&logoColor=white)

> Proyek Pengembangan Aplikasi Web E-Commerce Penjualan Kebutuhan Hewan Peliharaan Berbasis HTML5, CSS3, JavaScript (ES6+), dan JSON yang Siap Di-deploy di Vercel.

🌐 **Kunjungi Live Demo:** https://petcare.vercel.app *(ganti dengan URL Vercel kamu)*

---

## 📖 Deskripsi Proyek

**PetCare** adalah aplikasi web *e-commerce* modern yang dirancang khusus untuk memenuhi kebutuhan pemilik dan pecinta hewan peliharaan (*pet lovers*), mulai dari makanan bernutrisi, camilan sehat, mainan interaktif, hingga perlengkapan perawatan dan aksesoris. Aplikasi ini merupakan hasil konversi dari **PetCare (PHP + MySQL)** ke **HTML + CSS + JavaScript + JSON** sehingga dapat langsung dijalankan dan di-deploy di **Vercel** tanpa memerlukan server backend PHP atau database MySQL.

### 🎯 Latar Belakang & Tujuan

1. **Memudahkan Belanja Kebutuhan Hewan:** Menyediakan platform daring yang praktis untuk memilih dan membeli berbagai produk kebutuhan anjing dan kucing (seperti *Whiskas*, *Royal Canin*, *Dental Bone*, hingga perlengkapan perawatan).
2. **Pengalaman Pengguna Modern & Responsif:** Menghadirkan antarmuka bersih bertema *teal & orange* (`#0f766e` & `#f97316`) yang segar, ramah di mata, serta nyaman diakses di perangkat *desktop* maupun *mobile*.
3. **Manajemen Toko & Pesanan Terintegrasi:** Dilengkapi **Portal Admin** untuk mengelola katalog produk (tambah, edit, hapus) serta memantau dan mengelola data pesanan pelanggan secara langsung.

---

## ✨ Fitur-Fitur Utama Aplikasi

- 🏠 **Hero Landing Page:** Menampilkan *headline* interaktif, tombol navigasi ke katalog produk dan Portal Admin, serta bagian 4 produk unggulan.
- 🗂️ **Navigasi Kategori Fleksibel:** Pengelompokan produk instan melalui *filter pill* di halaman katalog:
  - *Semua*
  - *Makanan*
  - *Snack*
  - *Mainan*
  - *Perawatan*
  - *Aksesoris*
- 🛍️ **Katalog & Detail Produk Dinamis:** Menampilkan ikon/ilustrasi produk, kategori, harga terstandardisasi Rupiah (Rp), jumlah stok tersedia, deskripsi lengkap, dan tombol `+ Keranjang`.
- 🛒 **Keranjang Belanja & Checkout:** Pengelolaan item keranjang belanja, ringkasan total harga, konfirmasi pesanan, serta riwayat pesanan pelanggan (`pesanan.html`).
- 🔐 **Autentikasi Pelanggan & Admin:** Halaman `login.html` dan `register.html` untuk pelanggan, serta portal khusus admin (`admin/admin-login.html`).
- 📊 **Portal Admin Lengkap:** Dashboard ringkasan, manajemen data produk (CRUD: tambah, edit, hapus), pengelolaan data pesanan, serta tombol **Reset Data ke Awal (`seed.json`)**.
- 💾 **Penyimpanan Sisi Klien (`localStorage`):** Data awal dimuat dari `data/seed.json` dan setiap perubahan (registrasi, keranjang, pesanan, produk) tersimpan otomatis di `localStorage` *browser*.
- 📱 **Desain Sepenuhnya Responsif:** Nyaman diakses dari perangkat *smartphone*, tablet, maupun monitor *desktop*.

---

## 🛠️ Arsitektur & Teknologi (Tech Stack)

| Kategori | Teknologi | Kegunaan |
| :--- | :--- | :--- |
| **Markup** | [HTML5](https://developer.mozilla.org/en-US/docs/Web/HTML) | Struktur halaman semantik untuk sisi pelanggan dan admin |
| **CSS & Styling** | [CSS3](https://developer.mozilla.org/en-US/docs/Web/CSS) | Tata letak responsif dengan CSS Variables (`#0f766e` & `#f97316`) |
| **Logika Aplikasi** | [JavaScript (ES6+)](https://developer.mozilla.org/en-US/docs/Web/JavaScript) | Manajemen state, keranjang, checkout, autentikasi, dan CRUD produk |
| **Penyimpanan Data** | [JSON](https://www.json.org/) & `localStorage` | Data awal (`data/seed.json`) dan persistensi data sisi klien |
| **Tipografi** | Segoe UI / System Sans-Serif | Font modern yang ringan dan terbaca di berbagai perangkat |
| **Deployment** | [Vercel](https://vercel.com/) | Hosting statis dan *automated CI/CD deployment* |

---

## 📁 Struktur Direktori Proyek

```text
PetCare_JS_Vercel/
├── admin/                        # Portal Admin PetCare
│   ├── admin-login.html          # Halaman login khusus admin
│   ├── dashboard.html            # Ringkasan & tombol reset data demo
│   ├── data-pesanan.html         # Daftar & manajemen pesanan pelanggan
│   ├── data-produk.html          # Tabel katalog produk (hapus & navigasi edit)
│   ├── edit-produk.html          # Form edit data produk
│   └── tambah-produk.html        # Form tambah produk baru
├── css/
│   └── style.css                 # Styling global & desain responsif
├── data/
│   └── seed.json                 # Data awal produk & akun (pengganti db_petcare.sql)
├── js/
│   └── store.js                  # Logika aplikasi & manajemen localStorage
├── checkout.html                 # Halaman konfirmasi & pembuatan pesanan
├── detail.html                   # Detail produk & tambah ke keranjang
├── index.html                    # Beranda & 4 produk unggulan
├── keranjang.html                # Halaman keranjang belanja
├── login.html                    # Halaman login pelanggan
├── package.json                  # Metadata proyek
├── pesanan.html                  # Riwayat pesanan pelanggan
├── produk.html                   # Katalog produk dengan filter kategori
├── register.html                 # Halaman registrasi pelanggan
├── vercel.json                   # Konfigurasi deployment Vercel
└── README.md                     # Dokumentasi resmi proyek
```

---

## 🔑 Akun Demo

Gunakan akun berikut untuk mencoba aplikasi:

| Peran | Email | Password |
| :--- | :--- | :--- |
| **Admin** | `admin@petcare.com` | `admin123` |
| **Customer** | `zafran@email.com` | `123456` |

> **Catatan:** Karena aplikasi berjalan tanpa backend server, semua perubahan data disimpan di `localStorage` browser masing-masing pengguna. Untuk mengembalikan data ke kondisi awal, klik tombol **Reset Data ke Awal (seed.json)** pada halaman **Dashboard Admin**.

---

## 🚀 Panduan Menjalankan Proyek Secara Lokal

### Prasyarat Sistem

- Web browser modern (Chrome, Edge, Firefox, dll.)
- Salah satu local server statis: **VS Code Live Server**, atau [Node.js](https://nodejs.org/) (untuk `npx serve`)

### Langkah Instalasi

1. **Clone repositori proyek:**

   ```bash
   git clone https://github.com/USERNAME/PetCare.git
   cd PetCare
   ```

   *(Ganti `USERNAME/PetCare` dengan URL repositori GitHub kamu)*

2. **Jalankan local server:**

   > Karena `store.js` memuat file `data/seed.json` melalui `fetch()`, buka proyek menggunakan local server (bukan klik dua kali langsung pada `index.html`).

   - **Menggunakan VS Code Live Server:** Klik kanan `index.html` → **Open with Live Server**.
   - **Menggunakan Node.js (`npx serve`):**

     ```bash
     npx serve .
     ```

3. **Buka di peramban (*browser*):**

   Akses alamat yang muncul di terminal (biasanya `http://localhost:3000` atau `http://127.0.0.1:5500`).

4. **Deploy ke Vercel:**

   - **Via GitHub (Direkomendasikan):** Import repository ke [vercel.com](https://vercel.com), biarkan **Framework Preset** pada `Other`, kosongkan Build Command & Output Directory, lalu klik **Deploy**.
   - **Via Vercel CLI:**

     ```bash
     npm i -g vercel
     vercel
     ```

---

<p align="center">Dibuat dengan 🐾 dan dedikasi oleh <b>Pecinta Hewan</b>.</p>
