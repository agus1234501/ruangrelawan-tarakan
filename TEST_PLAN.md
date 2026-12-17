# Rencana Pengujian — RuangRelawan Tarakan V9

| No. | Skenario | Hasil yang diharapkan | Status pengujian manual |
|---|---|---|---|
| 1 | Membuka `index.html` | Beranda khusus Kota Tarakan tampil | Belum diuji manual |
| 2 | Membuka menu Fokus Tarakan | Lima isu lokal tampil dan tombol kategori membuka daftar kegiatan | Belum diuji manual |
| 3 | Membuka Cari Organisasi | Organisasi contoh hanya berlokasi di Tarakan | Belum diuji manual |
| 4 | Memfilter organisasi berdasarkan kecamatan | Hanya organisasi pada kecamatan terpilih tampil | Belum diuji manual |
| 5 | Registrasi relawan | Form meminta kecamatan domisili Tarakan | Belum diuji manual |
| 6 | Login relawan | Dashboard relawan tampil | Belum diuji manual |
| 7 | Mendaftar kegiatan | Pendaftaran tersimpan dengan status Menunggu Verifikasi | Belum diuji manual |
| 8 | Membuka `admin.html` dan login admin | Portal admin terpisah tampil | Belum diuji manual |
| 9 | Admin membuat kegiatan | Lokasi hanya dapat dipilih dari daftar lokasi Tarakan | Belum diuji manual |
| 10 | Admin memverifikasi pendaftar | Status pendaftaran berubah | Belum diuji manual |
| 11 | Admin mencatat kehadiran dan kontribusi | Rekap kontribusi tersimpan | Belum diuji manual |
| 12 | Ekspor laporan CSV | File CSV terunduh | Belum diuji manual |

Pemeriksaan otomatis yang dilakukan saat pembuatan: sintaks JavaScript dan integritas ZIP. Status pada tabel di atas tetap memerlukan pengujian manual melalui browser.


## Pengujian Integrasi Google Maps (V9)
- [ ] Buka detail kegiatan dari kartu aktivitas; peta tampil sesuai alamat kegiatan.
- [ ] Klik tombol Peta pada kartu aktivitas; Google Maps terbuka di tab baru.
- [ ] Klik Petunjuk arah pada detail kegiatan; Google Maps Directions terbuka.
- [ ] Buka profil organisasi; peta wilayah organisasi tampil.
- [ ] Login admin, buka Kelola Kegiatan, tambah/edit kegiatan, pilih lokasi; pratinjau peta berubah.
- [ ] Isi alamat/patokan lebih detail dan pastikan pratinjau mencari lokasi berdasarkan alamat tersebut.
- [ ] Simpan kegiatan dan pastikan lokasi yang sama muncul di website publik.
- Catatan: peta memerlukan koneksi internet dan ketepatan pin harus diverifikasi oleh admin.
