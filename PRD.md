# NALU • demo skincare Indonesia
Bayu mendelegasikan pilihan desain dan struktur. Gunakan Vite, Three.js dan Scroll Craft, keluaran HTML statis dengan tautan relatif. Tidak ada akun, klaim klinis, komunikasi eksternal, pembayaran atau pengiriman nyata.
- F1 Beranda panjang dengan serum berputar, aplikator terangkat mengikuti scroll dan pemilih produk.
- F2 Katalog 12 produk, pencarian, filter dan detail setiap produk.
- F3 Dua ukuran per produk, putar manual dan perubahan kemasan, foto cadangan.
- F4 Perakit rutinitas sesuai waktu, tekstur dan jumlah langkah.
- F5 Tas persisten, jumlah, hapus, salin draf.
- F6 Cerita, butik Jabodetabek, FAQ dan layanan simulasi.
- F7 Tautan langsung, responsif, gerak terbatas dan transisi dokumen.

## Hasil pengujian lokal
- F1, F3 lulus di Chromium tanpa tampilan fisik. Uji hero, pergantian serum, putaran scroll hingga separuh lalu balik, transisi detail, penggantian ukuran, geser dan keyboard. Semua 12 detail 3D diuji pada 1440 px. Sampel tiap bentuk kemasan pada 390 dan 768 px.
- F2, F4, F5, F6 lulus untuk alur demo. Uji 18 URL di tiga viewport tanpa WebGL, katalog, menu, hasil kosong, filter, paket empat langkah, hadiah, draf, penghapusan item, tas setelah reload dan estimasi wilayah.
- F7 lulus untuk cakupan uji. Build Vite dan node verify.mjs berhasil. Audit otomatis beranda pada 390 × 844, 768 × 1024 dan 1440 × 900 dengan dua preferensi gerak tidak mendeteksi luapan horizontal, aset hilang atau pelanggaran axe. Bukti visual di docs. Safari, Firefox, perangkat fisik dan hosting publik belum diuji. Periksa perangkat sasaran sebelum peluncuran.
