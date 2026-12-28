# NALU
Demo skincare lokal Indonesia dengan 46 halaman statis. Harga dalam rupiah, formula, nama merek, lokasi dan kisah pelanggan bersifat ilustratif. Tidak ada akun, transaksi atau pengiriman data ke toko.

## Menjalankan
Gunakan Node.js 24, npm 11. Di folder proyek jalankan:

```sh
npm ci
npm run dev
```

Buka alamat Local dari terminal. Vite menulis ulang 46 berkas HTML di root saat mulai. Edit templates.js, catalog.js dan vite.config.js, lalu mulai ulang server agar HTML ikut diperbarui. HTML hasil generasi diabaikan oleh Git.

```sh
npm run build
npm run preview
```

Produksi statis memakai folder dist. Hindari membuka file langsung lewat file://. Untuk masalah WebGL, periksa dukungan akselerasi grafis browser. Render statis tetap tersedia bila pemuatan model gagal. Three.js dimuat dinamis hanya untuk beranda dan halaman produk. Vite dapat memberi peringatan ukuran modul 3D di atas 500 kB sebelum kompresi.

## Demo
Gulir untuk mengangkat pipet serum, geser horizontal untuk memutar, atau gunakan panah keyboard dan Home ketika produk mendapat fokus. Coba ukuran mini dan reguler di halaman produk. Di Ritual Kulit, pilih waktu, tekstur, dan jumlah langkah, lalu masukkan rangkaian ke tas. Draf pesanan dapat disalin tanpa melakukan pembayaran. Preferensi gerak terbatas mematikan animasi scroll dan perpindahan otomatis, kontrol manual tetap aktif.

## Aset
Fotografi ilustratif dibuat dengan AI. Render produk berasal dari model Three.js prosedural proyek ini. Runtime Scroll Craft dari nateherkai/scroll-craft disertakan di vendor bersama lisensi MIT. Lihat PANDUAN-BAYU.md untuk konfigurasi bisnis dan pengujian manual.

## Pratinjau
![Beranda NALU](docs/beranda.jpg)

[Tampilan ponsel](docs/ponsel.jpg) · [Detail Petal Dew](docs/serum.jpg)

[Animasi bunga di desktop](docs/bunga.jpg) · [Animasi bunga di ponsel](docs/bunga-ponsel.jpg)

Saat halaman digulir, dua bunga kamboja mengikuti gerakan botol. Gambar kamboja berasal dari demo SÉLAR dan diberi warna merah muda melalui CSS. Scroll Craft menampilkan kategori, produk dan promo secara bertahap. Mode pengurangan gerak menampilkan semuanya dalam keadaan diam.

Setelah build, jalankan `node verify.mjs` untuk memeriksa berkas HTML, tautan relatif dan ketersediaan render kedua ukuran.

## Etalase
[Best Seller desktop](docs/best-seller.jpg) · [Best Seller ponsel](docs/best-seller-mobile.jpg)

Koleksi berisi 36 produk dan 72 pilihan kemasan. Jelajahi best-seller.html, promo.html, baru.html, dan favorit.html. Daftar favorit dan tas disimpan di browser yang digunakan. Peringkat adalah ilustrasi, bukan laporan penjualan. Diskon demo berlaku untuk ukuran reguler dan dibulatkan ke ribuan rupiah. Harga mini dihitung dari harga dasar.
