# Matematika Pro

Dokumen ini menjelaskan struktur proyek, fungsi setiap file, dan rincian komponen utama.

## Struktur Proyek

- `index.html`
- `layanan.html`
- `style.css`
- `script.js`
- `images/`

## Deskripsi File

### `index.html`
Halaman utama situs web.

Fungsi utama:
- Menampilkan header dengan navigasi antara `Beranda` dan `Layanan`.
- Menyediakan banner sambutan `Selamat Datang` di bagian awal.
- Menampilkan bagian hero dengan teks promosi dan tombol `Lihat Layanan Kami`.
- Menampilkan footer sederhana dengan hak cipta.

Struktur umum:
- `<header>`: logo dan menu navigasi.
- `<section class="welcome-banner">`: ucapan selamat datang.
- `<section class="hero page-1">`: area hero utama dengan teks dan gambar.
- `<footer>`: informasi hak cipta.

### `layanan.html`
Halaman layanan yang menjelaskan produk atau workshop.

Fungsi utama:
- Menampilkan header yang konsisten dengan `index.html`.
- Menampilkan section hero khusus layanan.
- Menampilkan banner promo diskon untuk menarik perhatian pengguna.
- Menampilkan daftar layanan atau workshop dalam kartu layanan.
- Menyediakan tombol WhatsApp untuk kontak cepat.

Struktur umum:
- `<header>`: logo dan navigasi.
- `<section class="hero page-2">`: area hero halaman layanan.
- `<section class="promo-banner">`: banner pemberitahuan diskon.
- `<section class="services">`: daftar layanan.
- `<footer>`: panggilan tindakan WhatsApp dan hak cipta.

### `style.css`
File CSS global untuk seluruh situs.

Fungsi utama:
- Menetapkan variabel warna global dan gaya dasar.
- Mengatur layout header, navigasi, dan gaya tombol.
- Menciptakan tampilan hero yang modern dengan gradien warna.
- Menata card layanan, banner promo, dan footer.
- Mengatur tampilan tombol, hover state, dan efek transisi.

Komponen penting:
- `:root`: definisi warna utama.
- `header`, `.nav-container`, `nav a`: gaya navigasi dan tombol nav.
- `.hero`: gaya hero untuk latar belakang gradien dan gambar.
- `.promo-banner`, `.promo-content`, `.promo-btn`: gaya banner diskon.
- `.service-card`: gaya kartu layanan dan efek hover.

### `script.js`
File JavaScript untuk interaksi halaman.

Fungsi utama:
- Menambahkan efek animasi saat scrolling pada elemen `.service-card` dan `.hero-text`.
- Menginisialisasi opacity dan transform pada kartu layanan saat halaman selesai dimuat.

Detail perilaku:
- Event listener `scroll` menjalankan fungsi `reveal()`.
- `reveal()` mengecek apakah elemen telah masuk ke viewport, lalu mengubah gaya untuk menampilkan animasi.
- `DOMContentLoaded` mengatur posisi awal kartu layanan agar tersembunyi sebelum animasi.

### `images/`
Folder untuk aset gambar.

Fungsi utama:
- Menyimpan file gambar yang digunakan di halaman utama dan halaman layanan.

## Panduan Singkat

1. Buka `index.html` untuk melihat halaman beranda.
2. Klik `Layanan` untuk menuju `layanan.html`.
3. Gunakan `style.css` untuk menyesuaikan tampilan visual.
4. Edit `script.js` jika ingin menambahkan interaksi atau efek animasi baru.

## Catatan

- `index.html` dan `layanan.html` berbagi konsep desain yang konsisten.
- Link antara halaman dibuat dengan anchor `href` langsung.
- Gaya tombol dan banner disesuaikan untuk tampilan modern dan responsif.
