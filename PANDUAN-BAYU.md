# Penyesuaian untuk presentasi
- catalog.js menyimpan 36 contoh produk dan empat jenis kemasan. Angka harga dalam ribuan rupiah, mini dihitung 44% dan dibulatkan. Jangan mengubah urutan ID tanpa migrasi kunci nalu-cart di localStorage dan penyesuaian aset.
- templates.js mengatur halaman, teks, pertanyaan umum dan butik. app.js mengatur tas, biaya hadiah, kisah pengguna, estimasi dan pilihan paket. Pagi dan malam bisa memakai pilihan sama sesuai tekstur. Tidak ada diagnosis, penyimpanan profil atau rekomendasi klinis.
- model.js mengatur bentuk 3D, label dan animasi. public berisi gambar latar serta render WebP dengan pola ID-0 untuk mini dan ID-1 untuk reguler. Sesuaikan foto cadangan bila mengubah label atau geometri.
- Sebelum peluncuran komersial, ganti seluruh informasi demo dengan materi berizin dan terverifikasi. Sediakan alur pesanan nyata, syarat bisnis, kontak, kebijakan privasi dan peninjauan isi produk. Proyek ini tidak memerlukan token atau .env.
- Untuk hosting statis pilih npm run build dan direktori dist. Periksa tautan langsung petal-dew.html, muat ulang, keyboard, layar sentuh dan penyalinan di HTTPS. Jika rilis bermasalah, pulihkan versi hosting yang telah teruji atau revert commit terkait lalu build ulang.
- Rujukan struktur katalog dan detail yang dipelajari adalah https://azarinecosmetic.com/ dan https://www.avoskinbeauty.com/product/gentle-facial-wash-avoskin-natural-sublime-facial-cleanser-100-ml . Seluruh materi NALU ditulis untuk demo.

## Etalase
Untuk ID 12–35, gambar disusun dalam public/mini.webp dan public/regular.webp berukuran 6 kolom dan 4 baris berdasarkan ID. Ganti ranking, daftar produk baru, dan diskon di catalog.js dan templates.js sebelum digunakan untuk penjualan. Data favorit lokal memakai kunci nalu-favorites. Acuan navigasi https://www.sociolla.com/best-seller .
