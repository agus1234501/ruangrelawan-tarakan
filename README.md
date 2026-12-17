# RuangRelawan Tarakan V9 — Sistem Manajemen Kegiatan Relawan

## Identitas proyek
- Mata kuliah: Rekayasa Perangkat Lunak
- NPM: akhiran 35
- Nama aplikasi: **RuangRelawan Tarakan**
- Judul: **Sistem Manajemen Kegiatan Relawan Berbasis Web di Kota Tarakan**
- Platform: HTML, CSS, JavaScript
- Pengerjaan: Individu
- Penyimpanan: LocalStorage browser (prototipe)

## Konsep aplikasi
RuangRelawan Tarakan adalah prototipe platform yang membantu warga Kota Tarakan menemukan kegiatan sosial, lingkungan, pendidikan, dan kesehatan. Website publik digunakan calon relawan untuk melihat kegiatan, mengenal komunitas contoh, membuat akun, dan mengirim pendaftaran. Portal admin digunakan penyelenggara untuk mengelola kegiatan, memverifikasi pendaftar, membagi tugas, mencatat kehadiran, dan menyusun laporan.

## Cakupan wilayah
Wilayah aplikasi dibatasi pada Kota Tarakan, Kalimantan Utara, meliputi empat kecamatan:
1. Tarakan Barat
2. Tarakan Tengah
3. Tarakan Timur
4. Tarakan Utara

Contoh lokasi yang digunakan di data demo antara lain Pantai Amal, Mamburungan, Selumit Pantai, Sebengkok, Karang Anyar Pantai, Karang Rejo, Juata Laut, dan Juata Permai.

## Isu lokal yang menjadi fokus
1. Pengelolaan sampah dan kawasan pesisir.
2. Drainase dan risiko genangan.
3. Pendidikan dan literasi.
4. Kesehatan keluarga dan sanitasi.
5. Dukungan sosial masyarakat.

Rincian dasar isu, ruang kontribusi relawan, batas peran relawan, dan sumber rujukan ada pada `ISU_TARAKAN.md`.

## Cara menjalankan
1. Ekstrak ZIP ke satu folder.
2. Buka folder melalui Visual Studio Code.
3. Jalankan `index.html` dan `admin.html` menggunakan Live Server agar keduanya menggunakan origin browser yang sama.
4. Website publik: `index.html`.
5. Portal administrator: `admin.html`.

## Akun demo
**Admin**
- Email: `admin@ruangrelawan.test`
- Password: `admin123`

**Relawan**
- Email: `relawan@ruangrelawan.test`
- Password: `relawan123`

## Fitur website publik
- Beranda khusus Kota Tarakan.
- Halaman Fokus Tarakan yang menjelaskan isu lokal dan ruang kontribusi relawan.
- Pencarian dan filter kegiatan.
- Pencarian organisasi contoh berdasarkan kecamatan, fokus, dan tipe.
- Detail kegiatan dan detail organisasi.
- Registrasi relawan dengan pilihan kecamatan Tarakan.
- Login, pendaftaran kegiatan, dan dashboard relawan.

## Fitur portal admin
- Dashboard ringkasan.
- Pengaturan profil organisasi.
- Tambah, edit, dan tutup/buka kegiatan.
- Verifikasi pendaftaran relawan.
- Data relawan.
- Pembagian tugas dan verifikasi kontribusi.
- Pencatatan kehadiran.
- Laporan dan ekspor CSV.

## Alur utama
1. Pengunjung membuka website dan melihat kegiatan di Tarakan.
2. Calon relawan membuat akun dengan memilih kecamatan domisili.
3. Relawan memilih kegiatan dan mengirim motivasi pendaftaran.
4. Admin memeriksa pendaftaran dan menetapkan status.
5. Relawan yang diterima menerima tugas dan mengikuti kegiatan.
6. Admin mencatat kehadiran dan memverifikasi kontribusi.
7. Sistem menyimpan rekap kontribusi dan menyediakan laporan.

## Catatan data demo dan keamanan
Semua nama organisasi, jumlah relawan, jumlah pendukung, kuota, akun, dan jadwal kegiatan merupakan data simulasi untuk demonstrasi PAS. Foto kegiatan adalah ilustrasi fotorealistik, bukan dokumentasi kegiatan nyata di Tarakan. Nama komunitas pada website diberi penanda **(Contoh)** dan tidak boleh dianggap sebagai organisasi nyata yang telah terdaftar. Kegiatan kesehatan harus didampingi tenaga kesehatan/kader; relawan tidak melakukan diagnosis atau tindakan medis. Kegiatan kebersihan hanya dilakukan di area aman dan tidak mencakup limbah berbahaya atau pekerjaan teknis berisiko.

Prototipe menyimpan data pada LocalStorage dan belum memakai backend, database server, autentikasi produksi, enkripsi password, email otomatis, maupun sinkronisasi antarperangkat. Jangan gunakan data pribadi sensitif atau password penting.

## Struktur file
- `index.html` — website publik.
- `app.js` — logika website publik dan dashboard relawan.
- `styles.css` — tampilan website publik.
- `admin.html` — halaman administrator terpisah.
- `admin.js` — logika portal admin.
- `admin.css` — tampilan portal admin.
- `assets/images/` — gambar lokal untuk kegiatan.
- `ISU_TARAKAN.md` — latar isu lokal dan referensi.
- `REQUIREMENTS.md` — kebutuhan sistem.
- `TEST_PLAN.md` — rencana pengujian.

## Penyimpanan data
Website publik dan portal admin menggunakan LocalStorage key `ruangrelawan_tarakan_v8_db`. Buka kedua halaman melalui origin yang sama, misalnya satu server Live Server, agar data dapat dibaca bersama.


## Integrasi Google Maps (V9)
- Halaman detail kegiatan dan profil organisasi menampilkan peta Google Maps.
- Kartu aktivitas menyediakan tautan cepat untuk membuka lokasi di Google Maps.
- Portal admin menyediakan pratinjau peta saat membuat atau mengedit kegiatan.
- Admin dapat mengisi alamat lengkap/patokan lokasi agar hasil pencarian peta lebih akurat.
- Tombol petunjuk arah membuka Google Maps Directions.
- Integrasi memakai URL Google Maps `q=...&output=embed` sehingga tidak memerlukan API key untuk prototipe ini.
- Peta membutuhkan koneksi internet. Pastikan alamat atau titik kumpul diperiksa oleh penyelenggara; pencarian alamat umum tidak menjamin pin tepat di pintu masuk lokasi.
