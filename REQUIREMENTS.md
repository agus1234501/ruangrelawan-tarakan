# Kebutuhan Sistem — RuangRelawan Tarakan V9

## Tujuan
Membangun prototipe sistem manajemen kegiatan relawan berbasis web untuk membantu warga Kota Tarakan menemukan kegiatan dan membantu admin mengelola proses relawan.

## Aktor
1. Pengunjung/calon relawan: melihat kegiatan dan organisasi contoh, membaca fokus isu Tarakan, serta mendaftar akun.
2. Relawan: mengelola profil, mendaftar kegiatan, melihat status, menerima tugas, dan memantau kontribusi.
3. Admin/penyelenggara: mengelola profil organisasi, kegiatan, pendaftar, relawan, tugas, kehadiran, dan laporan.

## Batasan wilayah
Seluruh contoh lokasi kegiatan dan domisili relawan dibatasi pada empat kecamatan Kota Tarakan: Tarakan Barat, Tarakan Tengah, Tarakan Timur, dan Tarakan Utara.

## Kebutuhan fungsional
- Sistem menampilkan halaman publik, aktivitas, organisasi contoh, dan fokus isu Tarakan.
- Sistem menyediakan registrasi relawan dengan pilihan kecamatan domisili.
- Sistem menyediakan login relawan dan portal admin terpisah.
- Relawan dapat mendaftar kegiatan yang berstatus Dibuka dan belum melewati tanggal kegiatan.
- Admin dapat membuat, mengubah, menutup, dan membuka kegiatan dengan lokasi pilihan di Kota Tarakan.
- Admin dapat menerima/menolak pendaftar dan menulis catatan seleksi.
- Admin dapat membagikan tugas, mencatat kehadiran, memverifikasi kontribusi, dan mengekspor laporan CSV.

## Kebutuhan nonfungsional
- Antarmuka responsif untuk desktop dan ponsel.
- Bahasa antarmuka Indonesia.
- Warna dominan biru.
- Gambar kegiatan disimpan lokal di folder aset.
- Website publik dan admin menggunakan LocalStorage yang sama pada origin browser yang sama.

## Batasan prototipe
Data disimpan pada LocalStorage; autentikasi hanya simulasi sisi browser. Sistem belum memiliki backend, database server, hash password, atau sinkronisasi antarperangkat. Data organisasi dan kegiatan merupakan data contoh.
