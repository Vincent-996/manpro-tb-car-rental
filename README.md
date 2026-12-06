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
---
# Daily Scrum – Rabu, 2 Desember 2026

**Project:** DW Car Rental  
**Sprint:** Sprint 5 – Peminjaman Mobil Part 2: Pengembalian & Denda  
**Branch:** `sprint-5`  
**Team:** Vincent Theophilus Hartono (PM), Eugenius Steven Leif (SA), Sinclair Gisselle Icarus (FE), Pearce Nathaniel Nicholas (BE)

## 1. Backend Development (BE)

- Memverifikasi dan memastikan file `sql/tables/99. Views.sql` telah sesuai dengan implementasi pada repository `dw-car-rental`.
- Memastikan `View_Transaksi` melakukan kalkulasi `total_biaya_denda` secara otomatis berdasarkan keterlambatan pengembalian mobil.
- Memastikan `View_Mobil` memperbarui `status_ketersediaan` menjadi `'tersedia'` secara otomatis setelah transaksi selesai.
- Memverifikasi bahwa implementasi `modules/transaksi.js` sudah 100% sinkron dengan repository `dw-car-rental`.

## 2. Frontend Development (FE)

- Memverifikasi perubahan badge status transaksi pada halaman `public/admin/history.html`, dari `"Sedang Disewa"` menjadi `"Selesai"` setelah pengembalian mobil.
- Memastikan mobil yang telah selesai disewa otomatis kembali tersedia pada katalog di `public/index.html`.
- Memastikan perubahan status transaksi ditampilkan dengan benar pada antarmuka admin dan katalog member.

## 3. System Analysis & Documentation (SA)

- Melakukan review terhadap kalkulasi denda keterlambatan pengembalian mobil sesuai Work Package `1.6.4`.
- Memverifikasi kesesuaian perhitungan denda dengan waktu pengembalian aktual.
- Memperbarui dokumentasi `readme.md` dengan menambahkan bagian `## 5. Transaksi`, yang mencakup dokumentasi fitur dan alur transaksi peminjaman serta pengembalian mobil.

## 4. Project Management (PM)

- Melakukan review hasil pekerjaan Sprint 5.
- Melakukan merge branch `sprint-5` ke branch `main` sebagai **Delivery 4**.
- Memindahkan seluruh kartu pekerjaan Sprint 5 pada Trello ke kolom **Done**.

## 5. Sprint Outcome

Fokus pekerjaan hari ini adalah memastikan proses pengembalian mobil berjalan dengan benar, termasuk kalkulasi denda keterlambatan dan pembaruan status ketersediaan mobil secara otomatis.

Sprint 5 diselesaikan dengan proses review dan merge ke branch `main` sebagai Delivery 4.
---
# Daily Scrum – Kamis, 3 Desember 2026

**Project:** DW Car Rental  
**Sprint:** Sprint 6 – Pembayaran  
**Branch:** `sprint-6`  
**Team:** Vincent Theophilus Hartono (PM), Eugenius Steven Leif (SA), Sinclair Gisselle Icarus (FE), Pearce Nathaniel Nicholas (BE)

## 1. Backend Development (BE)

- Menambahkan tabel `RekapHarga` melalui file `sql/tables/6. RekapHarga.sql`, termasuk trigger `trg_mobil_insert` dan `trg_mobil_update` untuk pencatatan perubahan harga mobil.
- Menambahkan tabel `Pembayaran` melalui file `sql/tables/9. Pembayaran.sql` dengan atribut metode pembayaran (`tunai`, `transfer`, `qris`), status pembayaran (`menunggu`, `lunas`), dan `tanggal_pembayaran`.
- Membuat `modules/pembayaran.js` untuk menangani pencatatan dan verifikasi pembayaran.
- Memperbarui `sql/tables/99. Views.sql` dengan menambahkan `LEFT JOIN Pembayaran` pada `View_Transaksi`.
- Memperbarui `modules/transaksi.js` untuk mendukung filter `payment_status`.
- Memfinalisasi `route.js` dengan menambahkan:
  - `GET /api/car/pricehistory/:plat_nomor` untuk mengambil riwayat perubahan harga mobil.
  - Pembaruan `POST /api/transaction` untuk menyimpan metode pembayaran.
  - Endpoint `GET`, `POST`, dan `PUT /api/payment` untuk pengelolaan pembayaran.

## 2. Frontend Development (FE)

- Memperbarui `public/index.html` secara penuh sesuai implementasi pada repository `dw-car-rental`.
- Menambahkan pilihan metode pembayaran pada layar Konfirmasi Sewa:
  - Tunai
  - Transfer Bank
  - QRIS
- Memastikan metode pembayaran yang dipilih dikirim melalui parameter `metode_pembayaran`.
- Memeriksa tampilan dan fungsionalitas riwayat perubahan harga mobil pada `public/admin/catalog.html`.

## 3. System Analysis & Documentation (SA)

- Melakukan review terhadap perhitungan biaya rental otomatis melalui `View_Transaksi` dan tabel `RekapHarga` sesuai Work Package `1.7.1`.
- Memverifikasi skema database dan endpoint pembayaran sesuai Work Package `1.7.3`.
- Memperbarui dokumentasi `readme.md` secara penuh dengan menambahkan bagian `## 6. Pembayaran`.
- Memastikan dokumentasi mencakup fitur dan alur pembayaran yang diimplementasikan pada sistem.

## 4. Project Management (PM)

- Membuat branch `sprint-6` dari branch `main`.
- Memindahkan kartu pekerjaan Sprint 6 pada Trello ke kolom **Ongoing**.
- Mengawasi progres implementasi fitur pembayaran oleh tim BE, FE, dan SA.

## 5. Sprint Outcome

Fokus pekerjaan hari ini adalah mengimplementasikan sistem pembayaran pada proses peminjaman mobil, mulai dari pencatatan riwayat harga, pemilihan metode pembayaran, hingga penyimpanan dan verifikasi status pembayaran.

Seluruh implementasi menjadi bagian dari Sprint 6 – Pembayaran dan dipersiapkan untuk pengujian integrasi serta penyelesaian Delivery 5 pada hari berikutnya.
