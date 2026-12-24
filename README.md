# HyundaiRancaekek

## Mengaktifkan halaman Ulasan

Halaman ulasan menggunakan Firebase Anonymous Authentication dan Cloud Firestore. Pengunjung tidak perlu masuk dengan akun Google; nama ulasan diisi sendiri dan tidak diverifikasi.

1. Buat proyek Firebase dan tambahkan aplikasi web.
2. Aktifkan **Anonymous** di Authentication > Sign-in method.
3. Buat database Cloud Firestore dan terapkan isi `firestore.rules`.
4. Tambahkan domain website (misalnya `rafi-m-m.github.io`) dan `localhost` ke Authentication > Settings > Authorized domains.
5. Salin konfigurasi aplikasi web Firebase ke `ulasan/firebase-config.js`.
6. Sajikan situs melalui HTTPS atau `localhost`; modul Firebase tidak dapat berjalan dengan membuka file HTML langsung melalui `file://`.

Sesi autentikasi anonim dibuat otomatis untuk mencegah penulisan langsung tanpa autentikasi. Ulasan dapat dibaca publik dan setiap ulasan baru langsung ditampilkan. Nama dan asal diisi pengguna, jadi keduanya tidak diverifikasi; minta persetujuan sebelum membagikan informasi yang tampil publik.