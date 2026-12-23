PENJELASAN DESKRIPSI SINGKAT DESAIN WEB ITB STIKOM BALI

A. Penjelasan Redesign Proyek

Proyek ini merupakan redesign website ITB STIKOM Bali yang bertujuan untuk meningkatkan kualitas tampilan visual, konsistensi desain, serta kemudahan akses informasi bagi pengguna. Pada versi terbaru, seluruh tampilan dirancang ulang dan website dibangun kembali menggunakan framework Astro.

Website tetap difokuskan sebagai situs informasi statis yang menampilkan profil kampus, program studi, berita dan pengumuman, kegiatan kemahasiswaan, serta informasi kontak secara jelas, rapi, dan responsif di berbagai perangkat.

Redesign ini menekankan pada:

Identitas visual yang diambil langsung dari logo dan maskot kampus
Konsistensi tampilan antar halaman
Navigasi yang mudah dipahami
Penyajian konten yang informatif dan terstruktur
Animasi yang mendukung isi, bukan sekadar hiasan
Kenyamanan akses untuk semua pengguna


B. Penjelasan Proyek

Judul Proyek:
REDESIGN WEBSITE ITB STIKOM BALI RESPONSIF

Alamat Website:
https://itb-stikom-bali-website-homepage-re.vercel.app

Tujuan Utama:
Menyediakan website kampus yang informatif, mudah dinavigasi, dan responsif untuk menampilkan berita, program studi, profil kampus, serta informasi pendaftaran.

Target Pengguna:
Calon mahasiswa
Mahasiswa aktif
Dosen dan staf
Masyarakat umum

Teknologi yang Digunakan:
Astro sebagai framework pembuat halaman statis
HTML, CSS, dan TypeScript, tanpa library animasi tambahan
Markdown untuk isi berita
Vercel untuk hosting, terhubung otomatis dengan GitHub

Struktur Folder:
src/pages          halaman website
src/components     bagian yang dipakai berulang, seperti header dan footer
src/layouts        kerangka dasar semua halaman
src/content/berita isi berita, satu file untuk satu berita
src/data           data kontak, menu, program studi, dan kemahasiswaan
src/assets         gambar
src/styles         CSS
src/scripts        animasi

Hasil Implementasi:
25 halaman, terdiri dari 15 halaman utama, 9 halaman detail berita, dan 1 halaman tidak ditemukan (404)
Header, footer, dan data dipusatkan sehingga perubahan cukup dilakukan di satu tempat
Gambar otomatis diperkecil ke format WebP
Alamat halaman versi lama dialihkan ke halaman yang baru
Desain responsif untuk desktop dan mobile


C. Konsep Desain yang Digunakan

Konsep utama desain ini adalah "lidah api", yaitu tiga lidah api pada logo ITB STIKOM Bali. Bentuk tersebut dijadikan elemen visual utama dan dipadukan dengan Stikoman, maskot kampus.

1. Gaya Visual
Lidah api dari logo tampil besar di halaman utama dan di judul halaman
Foto penting memakai satu sudut melengkung besar yang mengikuti bentuk lidah api
Stikoman tampil dalam tiga pose sesuai isi bagiannya: menyapa, berpikir, dan berlari
Isi disusun dengan garis pemisah dan ruang kosong agar tidak terlalu ramai

2. Warna
Biru logo (#185791) sebagai warna utama untuk kesan profesional dan akademik
Kuning (#F4C020) sebagai warna tombol utama dan bagian ajakan mendaftar
Merah (#E2202F) sebagai aksen pada lidah api dan penanda halaman aktif
Biru tua (#0C2B4E) untuk teks dan footer
Biru sangat muda (#E8F1FA) sebagai latar pembeda antar bagian

3. Tipografi
Gabarito untuk judul, menu, dan tombol karena tegas dan ramah
Atkinson Hyperlegible Next untuk teks isi karena dirancang agar mudah dibaca, termasuk oleh pengguna dengan gangguan penglihatan
Ukuran judul menyesuaikan lebar layar

4. Layout
Grid responsif dengan teks rata kiri
Header tetap terlihat saat halaman digulir
Navigasi antar halaman dalam satu kelompok tampil di bawah judul halaman
Header dan footer konsisten di semua halaman

5. Animasi
Lidah api bergoyang, percikan api naik, dan Stikoman bergerak mengikuti kursor di halaman utama
Foto, daftar, dan angka muncul saat halaman digulir
Transisi halus saat berpindah halaman pada browser yang mendukung
Semua animasi dimatikan jika pengguna mengaktifkan pengaturan "Reduce Motion" di perangkatnya

6. Alasan Pemilihan Desain
Menjaga identitas dan branding kampus melalui logo, warna, dan maskot
Membantu calon mahasiswa memilih program studi berdasarkan pekerjaan yang diminati
Memudahkan pengguna memindai informasi
Memberikan pengalaman yang nyaman di desktop maupun mobile


D. Penjelasan Desain Per Halaman Website

1. Halaman Beranda

Desain Halaman:
Hero section dengan judul "Ayo daftar sekarang", lidah api, dan Stikoman
Tombol Daftar sekarang dan Info pendaftaran
Bagian "Nanti mau kerja jadi apa?" yang menandai program studi sesuai pekerjaan yang dipilih
Sekilas tentang ITB STIKOM Bali beserta jumlah mahasiswa, alumni, mitra industri, dan akreditasi
Program Dual Degree
5 berita terbaru
Empat langkah pendaftaran

Tujuan Desain:
Menarik minat calon mahasiswa dan mengarahkan mereka ke program studi serta pendaftaran.

2. Halaman Profil - Tentang Kami

Desain Halaman:
Layout dua kolom berisi deskripsi kampus dan foto gedung
Daftar nilai unggul kampus

Tujuan Desain:
Memberikan gambaran umum tentang institusi secara informatif dan formal.

3. Halaman Profil - Visi dan Misi

Desain Halaman:
Visi ditampilkan sebagai pernyataan berukuran besar
Misi disajikan dalam bentuk daftar dua kolom

Tujuan Desain:
Memudahkan pengguna memahami arah jangka panjang kampus.

4. Halaman Profil - Tujuan

Desain Halaman:
Penyajian dalam bentuk poin dengan judul singkat

Tujuan Desain:
Menyampaikan tujuan institusi secara ringkas dan jelas.

5. Halaman Profil - Sejarah

Desain Halaman:
Urutan kronologis dengan tahun sebagai penanda utama

Tujuan Desain:
Menyajikan informasi sejarah secara runtut dan mudah dipahami.

6. Halaman Akademik - Program Studi

Halaman ini menggabungkan Fakultas Informatika dan Komputer serta Fakultas Bisnis dan Vokasi yang sebelumnya terpisah.

Desain Halaman:
Setiap program studi menampilkan jenjang, akreditasi, deskripsi, materi yang dipelajari, dan prospek karier
Program Dual Degree dengan HELP University dan Dalian Neusoft University
Tautan ke situs masing-masing program studi

Tujuan Desain:
Memudahkan calon mahasiswa membandingkan semua program studi dalam satu halaman.

7. Halaman Akademik - Magister Komputer (S2)

Desain Halaman:
Deskripsi program, visi, misi, dan profil lulusan
Tombol pendaftaran

Tujuan Desain:
Memberikan informasi program pascasarjana secara ringkas.

8. Halaman Akademik - Info Pendaftaran

Desain Halaman:
Dokumen yang perlu disiapkan
Empat langkah pendaftaran yang bernomor
Tombol menuju sistem pendaftaran resmi

Tujuan Desain:
Menjelaskan proses pendaftaran sebelum pengguna mengisi formulir.

9. Halaman Keunggulan - Fasilitas Kampus

Desain Halaman:
Dua kelompok poin, yaitu untuk belajar dan berkarya serta untuk masa depan lulusan

Tujuan Desain:
Menunjukkan dukungan kampus bagi mahasiswa selama dan setelah kuliah.

10. Halaman Keunggulan - Prestasi

Desain Halaman:
Dua capaian berturut-turut ditampilkan lebih besar
Penghargaan lain disajikan dalam daftar dua kolom

Tujuan Desain:
Menonjolkan pengakuan atas kualitas kampus.

11. Halaman Berita dan Pengumuman

Desain Halaman:
Daftar berita dengan foto, ringkasan, tanggal, dan kategori
Tombol saring berdasarkan kategori

Halaman Detail Berita:
Judul, tanggal, kategori, foto, dan isi berita dengan lebar baris yang nyaman dibaca
Tiga berita lainnya di bagian bawah

Tujuan Desain:
Memudahkan pengguna menemukan dan membaca informasi terkini.

12. Halaman Kemahasiswaan

Desain Halaman:
Daftar UKM, organisasi perwakilan, dan himpunan dalam bentuk grid
Prestasi mahasiswa
Penjelasan SKKM dan alur pengajuannya
Fasilitas mahasiswa
Struktur Bagian Kemahasiswaan, serta tugas dan strategi yang dapat dibuka dan ditutup

Tujuan Desain:
Menunjukkan kehidupan kampus yang aktif dan memudahkan mahasiswa mencari informasi organisasi.

13. Halaman Kemahasiswaan - BEM

Desain Halaman:
Fungsi dan peran, serta struktur organisasi dalam daftar dua kolom

Tujuan Desain:
Menjelaskan peran lembaga eksekutif mahasiswa secara terstruktur.

14. Halaman Kemahasiswaan - DPM

Desain Halaman:
Susunan yang sama dengan halaman BEM

Tujuan Desain:
Menjelaskan fungsi legislatif dan pengawasan dengan tampilan yang konsisten.

15. Halaman Kontak

Desain Halaman:
Informasi alamat, telepon, email, dan jam operasional
Formulir pesan yang diteruskan ke aplikasi email pengguna
Integrasi Google Maps
FAQ yang dapat dibuka dan ditutup

Tujuan Desain:
Memudahkan pengguna menghubungi pihak kampus secara langsung.

16. Halaman Tidak Ditemukan (404)

Desain Halaman:
Penjelasan singkat dan tautan ke halaman utama serta berita

Tujuan Desain:
Membantu pengguna yang membuka alamat yang salah.
