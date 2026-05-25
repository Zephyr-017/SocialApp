# SocialApp

## Informasi Mahasiswa

- Nama : Muhamad Zidan Rabani
- NIM : 2410501036
- Kelas : B

## Deskripsi Aplikasi

SocialApp adalah aplikasi media sosial sederhana berbasis React Native (Expo). Aplikasi ini dikembangkan untuk memenuhi kriteria praktikum dengan mendemonstrasikan integrasi berbagai komponen *Native API* seperti Kamera, Galeri, Lokasi (GPS), Peta, Sistem File, Berbagi (*Sharing*), Kontak, hingga Notifikasi Lokal.

## Fitur Utama

- **Home (Beranda)**: Menampilkan antarmuka linimasa (*timeline*) layaknya Instagram dengan kartu postingan yang mendukung *Like*, Komentar, *Share* (Berbagi *Deep Link* & Gambar via Clipboard), dan *Save* langsung ke memori galeri perangkat. Dilengkapi juga dengan tombol pengujian *Local Notification*.
- **Peta & Lokasi (Map)**: Melacak titik koordinat GPS pengguna secara *real-time* menggunakan `expo-location` dan memvisualisasikannya ke dalam peta interaktif `react-native-maps`, lengkap dengan simulasi *dummy markers* untuk merepresentasikan teman di sekitar.
- **Buat Postingan (Camera & Image Picker)**: 
  - Mengambil foto langsung dari Kamera (`expo-camera`) yang dilengkapi fitur *timer* mundur 3 detik dan tombol flash.
  - Memilih foto dari dalam Galeri sistem (`expo-media-library`).
  - Memproses dan mengompres (*resize* maksimal 800px) gambar secara otomatis menggunakan `expo-image-manipulator` sebelum dipakai.
- **Daftar Kontak (Contact)**: Meminta izin akses, membaca, dan menampilkan buku telepon (nama dan nomor telepon) langsung dari HP pengguna menggunakan `expo-contacts`.
- **Profil & Penyimpanan Data (Profile)**: Menyimpan foto profil pengguna dan seluruh data memori postingan secara persisten (permanen) di dalam ruang lokal (`expo-file-system`) agar tidak hilang setiap kali aplikasi di- *reload*.
- **Deep Linking**: Konfigurasi *Scheme* khusus (`namaapp://`) yang memungkinkan aplikasi diluncurkan dari tautan di luar aplikasi.

## Screenshot

### Halaman Beranda (Home)
<p align="center">
  <img src="./assets/home.png" alt="Home Screen" width="250" />
</p>

### Halaman Peta (Map)
<p align="center">
  <img src="./assets/map.png" alt="Map Screen" width="250" />
</p>

### Halaman Buat Postingan
<p align="center">
  <img src="./assets/create(pilih_gambar).png" alt="Memilih Gambar" width="250" />
  <img src="./assets/create(bikin_caption).png" alt="Menulis Caption" width="250" />
</p>

### Halaman Kontak
<p align="center">
  <img src="./assets/contact.png" alt="Contact Screen" width="250" />
</p>

### Halaman Profil
<p align="center">
  <img src="./assets/profile.png" alt="Profile Screen" width="250" />
</p>

## Cara Menjalankan

1. **Install Dependensi**:
   ```bash
   npm install
   ```
2. **Kompilasi ke Android Native**:
   Karena aplikasi ini menggunakan modul sistem dasar (*Native*) seperti Clipboard dan Maps yang tidak bisa sekadar dibaca oleh *Expo Go* biasa, kamu **wajib** melakukan *compile* fisik:
   ```bash
   npx expo prebuild
   npx expo run:android
   ```