# manpro-tb-car-rental
Sistem Informasi Rental Mobil - DW Car Rental

## 28 November 2026 — Katalog Mobil dan Manajemen Cabang

Pada hari ini, pengembangan difokuskan pada implementasi fitur katalog mobil dan manajemen cabang. Pengembangan dilakukan dengan mengintegrasikan modul backend, struktur database, serta antarmuka pengguna untuk menampilkan informasi mobil yang tersedia.

### Backend
- Menambahkan tabel `View_Mobil` melalui file `sql/tables/99. Views.sql` untuk menyediakan informasi mobil beserta status ketersediaannya.
- Menambahkan data dummy jenis mobil dan mobil melalui:
  - `sql/dummies/4. JenisMobil.sql`
  - `sql/dummies/5. Mobil.sql`
- Mengembangkan modul `modules/cabang.js` untuk mengelola data cabang.
- Mengembangkan modul `modules/jenismobil.js` untuk mengelola kategori atau jenis mobil.
- Mengembangkan modul `modules/mobil.js` untuk mengelola data mobil, termasuk informasi dan ketersediaannya.
- Memperbarui `route.js` dengan menambahkan endpoint:
  - `GET /api/thumbnail/:kind/:id` untuk mengambil thumbnail mobil atau cabang.
  - `GET /api/branch` untuk mengambil data cabang.
  - `GET /api/car` untuk mengambil daftar mobil.
  - `GET /api/car/type` untuk mengambil daftar jenis mobil.

### Frontend
- Menambahkan `public/admin/catalog.html` sebagai halaman pengelolaan katalog mobil oleh pegawai.
- Menambahkan `public/admin/branch.html` sebagai halaman pengelolaan informasi cabang.
- Memperbarui `public/index.html` untuk menampilkan katalog mobil berdasarkan jenisnya.
- Menambahkan interaksi pada kartu mobil agar pengguna dapat membuka dan melihat detail mobil yang dipilih.

### Dokumentasi dan Pengujian
- Memperbarui `readme.md` dengan menambahkan dokumentasi fitur:
  - `## 1. Mobil`
  - `## 2. Cabang`
- Melakukan pemeriksaan tampilan katalog dan detail mobil untuk memastikan informasi yang ditampilkan sesuai dengan data dari database.

---

## 29 November 2026 — Peminjaman Mobil Part 1

Pada hari ini, pengembangan difokuskan pada implementasi proses pengajuan peminjaman mobil. Fitur yang dikembangkan mencakup pencarian mobil, penyaringan katalog, pemeriksaan ketersediaan, hingga pencatatan kondisi awal mobil sebelum disewa.

### Backend
- Menambahkan modul `modules/transaksi.js` untuk mengelola data transaksi peminjaman mobil.
- Menambahkan modul `modules/kondisi.js` untuk mengelola pencatatan kondisi mobil.
- Memperbarui `route.js` dengan menambahkan integrasi modul transaksi dan kondisi.
- Menyempurnakan endpoint `GET /api/car` agar mendukung pencarian, filter, dan pengurutan data mobil.
- Menambahkan endpoint:
  - `GET /api/transaction` untuk mengambil data transaksi peminjaman.
  - `POST /api/transaction` untuk mengajukan peminjaman mobil baru, termasuk pemeriksaan ketersediaan mobil dan pencatatan kondisi awal.
  - `GET /api/condition` untuk mengambil data kondisi mobil.

### Frontend
- Memperbarui `public/index.html` dengan menambahkan fitur:
  - Pencarian mobil berdasarkan informasi yang tersedia.
  - Filter dan pengurutan katalog mobil.
  - Badge status ketersediaan mobil, termasuk status **Sedang Disewa**.
  - Formulir pengajuan peminjaman mobil.
  - Upload foto dan deskripsi kondisi awal mobil sebelum peminjaman.
  - Layar konfirmasi pengajuan peminjaman.

### Dokumentasi dan Pengujian
- Memperbarui `readme.md` dengan menambahkan dokumentasi fitur:
  - `## 3. Pegawai`
  - `## 4. Member`
- Melakukan pengujian pencarian, filter, dan pengurutan katalog mobil.
- Memastikan status ketersediaan mobil sesuai dengan data pada `View_Mobil`.
- Menguji proses pengajuan peminjaman beserta pencatatan foto dan deskripsi kondisi awal mobil.

**Catatan:** Pemilihan metode pembayaran pada layar konfirmasi peminjaman belum diaktifkan pada tahap ini dan akan diimplementasikan pada Sprint 6.
