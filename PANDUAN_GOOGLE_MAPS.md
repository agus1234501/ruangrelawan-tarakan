# Panduan Google Maps — RuangRelawan Tarakan V9

## Untuk relawan/pengunjung
1. Buka menu **Cari Aktivitas**.
2. Klik **Peta** pada kartu aktivitas untuk membuka Google Maps, atau klik **Lihat Detail**.
3. Di detail kegiatan, lihat peta tertanam.
4. Pilih **Petunjuk arah ke lokasi** untuk membuka rute menuju lokasi kegiatan.

## Untuk administrator
1. Buka `admin.html` dan masuk dengan akun administrator demo.
2. Buka **Kelola Kegiatan**, lalu pilih **Tambah Kegiatan** atau **Edit**.
3. Pilih wilayah kegiatan di Kota Tarakan.
4. Isi **Alamat lengkap / patokan lokasi**. Contoh: `Pantai Amal, dekat pintu masuk utama, Tarakan Timur, Kota Tarakan, Kalimantan Utara`.
5. Pratinjau peta akan berubah mengikuti alamat yang dipilih/diisi.
6. Simpan kegiatan. Lokasi dan patokan peta ikut tersimpan di LocalStorage.

## Catatan penting
- Peta ditampilkan menggunakan Google Maps Embed berbasis pencarian alamat dan tidak membutuhkan API key untuk prototipe ini.
- Peta membutuhkan koneksi internet meskipun file HTML/CSS/JS dan foto proyek tersedia secara lokal.
- Untuk lokasi kegiatan yang benar-benar akurat, admin/penyelenggara harus memasukkan alamat, nama tempat, atau patokan yang spesifik, lalu memeriksa hasil pin pada Google Maps.
- Jika hasil pencarian belum tepat, perbaiki teks alamat/patokan. Jangan mengandalkan nama kecamatan saja sebagai titik kumpul.
- Data kegiatan dalam proyek masih data simulasi.
