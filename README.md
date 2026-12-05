# DUGUL STORE

Website top up game dan produk digital menggunakan HTML, CSS,
JavaScript, dan Supabase.

## 1. Persiapan

Buat project Supabase dan siapkan:
- Project URL
- Anon / publishable key
- QRIS toko
- Logo dan banner
- Gambar game

## 2. Konfigurasi Supabase

Edit supabase.js:

SUPABASE_URL = URL project Supabase
SUPABASE_ANON_KEY = Anon key Supabase

Jangan masukkan service_role key ke website.

## 3. Database

Buka Supabase Dashboard:
SQL Editor > New Query

Jalankan:
supabase/migrations/001_initial_schema.sql

## 4. Admin

1. Daftar akun melalui website.
2. Verifikasi email jika diminta.
3. Jalankan SQL untuk mengubah role akun pemilik menjadi admin.
4. Buka admin.html.
5. Login menggunakan akun admin.

## 5. Gambar

Simpan gambar di:
assets/logo/logo.png
assets/banner/banner1.png sampai banner5.png
assets/games/

Nama file gambar harus sesuai dengan properti image
pada katalog data.js.

Simpan gambar QRIS toko sebagai:
assets/qris.png

## 6. Deploy

1. Upload folder project ke GitHub.
2. Hubungkan repository ke Vercel.
3. Deploy sebagai static website.
4. Tambahkan domain jika sudah tersedia.

## 7. Katalog

Daftar game, kelompok produk, dan nominal disimpan
di data.js.

Harga di database harus sama dengan harga di katalog.
Pesanan menggunakan harga dari database, bukan harga browser.

## 8. Kode diskon

Pengaturan kode diskon ada di bagian atas data.js.

Kode:
ADMIN TAMPAN1
WARDISKONJADI5PERAK

Buat kedua kode di tabel discount_codes Supabase.
Untuk flash sale, atur:
- flash_claim = true
- max_uses = 1
- starts_at dan expires_at sesuai jadwal promo.

## 9. Status transaksi

MENUNGGU PEMBAYARAN
MENUNGGU VERIFIKASI
DIPROSES
DONE
DITOLAK
DIBATALKAN
