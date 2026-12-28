# NALU • demo skincare Indonesia
Bayu mendelegasikan pilihan desain dan struktur. Gunakan Vite, Three.js dan Scroll Craft, keluaran HTML statis dengan tautan relatif. Tidak ada akun, klaim klinis, komunikasi eksternal, pembayaran atau pengiriman nyata.
- F1 Beranda panjang dengan serum berputar, aplikator terangkat mengikuti scroll dan pemilih produk.
- F2 Katalog 12 produk, pencarian, filter dan detail setiap produk.
- F3 Dua ukuran per produk, putar manual dan perubahan kemasan, foto cadangan.
- F4 Perakit rutinitas sesuai waktu, tekstur dan jumlah langkah.
- F5 Tas persisten, jumlah, hapus, salin draf.
- F6 Cerita, butik Jabodetabek, FAQ dan layanan simulasi.
- F7 Tautan langsung, responsif, gerak terbatas dan transisi dokumen.

## Hasil pengujian lokal versi awal
- F1, F3 lulus di Chromium tanpa tampilan fisik. Uji hero, pergantian serum, putaran scroll hingga separuh lalu balik, transisi detail, penggantian ukuran, geser dan keyboard. Semua 12 detail 3D diuji pada 1440 px. Sampel tiap bentuk kemasan pada 390 dan 768 px.
- F2, F4, F5, F6 lulus untuk alur demo. Uji 18 URL di tiga viewport tanpa WebGL, katalog, menu, hasil kosong, filter, paket empat langkah, hadiah, draf, penghapusan item, tas setelah reload dan estimasi wilayah.
- F7 lulus untuk cakupan uji. Build Vite dan node verify.mjs berhasil. Audit otomatis beranda pada 390 × 844, 768 × 1024 dan 1440 × 900 dengan dua preferensi gerak tidak mendeteksi luapan horizontal, aset hilang atau pelanggaran axe. Bukti visual di docs. Safari, Firefox, perangkat fisik dan hosting publik belum diuji. Periksa perangkat sasaran sebelum peluncuran.

## Revisi etalase
F8 Katalog 36 produk, 72 kemasan, dengan 24 tambahan dalam empat kategori. F9 Best Seller, promo, rilisan baru, pencarian, urutan, favorit dan pemulihan filter. F10 Harga reguler promo konsisten dari etalase sampai draf, tanpa mengubah harga mini. Semua peringkat dan diskon adalah simulasi. Inspirasi navigasi https://www.sociolla.com/best-seller

### Pengujian revisi etalase

- Build dan verifikasi 46 halaman, tautan serta aset kemasan lulus. Chromium pada 390, 768 dan 1440 px berhasil memuat semua halaman tanpa WebGL. Pencarian, urutan, kategori, favorit, harga promo, tas setelah muat ulang dan draf pesanan lulus.
- Audit otomatis Best Seller lulus pada ketiga lebar tersebut dengan animasi aktif dan gerak terbatas.
- Uji WebGL pada sembilan sampel produk baru mencakup ukuran mini dan reguler, putaran manual, gulir, serta keyboard. Transisi dari beranda ke Rice Veil berhasil pada ketiga lebar. Satu uji transisi tablet sempat melewati batas waktu dan lulus saat diulang. Pengujian menggunakan emulasi Chromium, belum mencakup perangkat fisik.
