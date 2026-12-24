# Jasa Tukang Profesional

Website statis responsif untuk layanan jasa tukang, dengan katalog harga ilustratif dan formulir pemesanan yang membuka WhatsApp.

## Kontak yang sudah disetel
- Nama bisnis: Jasa Tukang Profesional
- Kontak: Irwan Alamsyah
- WhatsApp: +62 878-4870-2878
- Email: irwan.alamsyah@gmail.com

## Jalankan di komputer
1. Ekstrak file ZIP.
2. Buka folder `jasa-tukang-profesional`.
3. Klik dua kali `index.html` untuk melihat website di browser.

Untuk pengalaman yang lebih baik, jalankan server lokal:
- Jika Python tersedia, buka terminal di folder ini lalu jalankan `python -m http.server 8000`.
- Buka `http://localhost:8000`.

## Deploy ke Vercel (cara termudah)
1. Buat akun atau masuk ke https://vercel.com/.
2. Buat repository baru di https://github.com/ dan unggah semua file dalam folder ini (`index.html`, `styles.css`, `script.js`, `vercel.json`, `README.md`).
3. Di Vercel pilih **Add New → Project**, lalu impor repository GitHub tadi.
4. Karena ini website statis, biarkan Framework Preset sebagai **Other**. Tidak perlu build command. Jika Vercel meminta Output Directory, gunakan `.` (root).
5. Klik **Deploy**. Setelah selesai, Vercel memberikan alamat publik.
6. Setiap perubahan yang di-push ke repository akan memicu deployment baru.

Alternatif: gunakan Vercel CLI. Instal Node.js terlebih dahulu, lalu jalankan:
```bash
npm install -g vercel
vercel
```
Ikuti pertanyaan CLI, lalu untuk menerbitkan versi production jalankan:
```bash
vercel --prod
```

## Ubah nomor WhatsApp
Buka `script.js` dan ubah nilai `WHATSAPP_NUMBER` ke nomor format internasional tanpa tanda `+`, spasi, atau strip. Contoh: `6281234567890`.
Nomor pada tautan WhatsApp di `index.html` juga perlu diperbarui jika nomor kontak berubah.

## Ubah harga
Edit nilai harga pada bagian `#harga` di `index.html`. Harga yang sekarang adalah contoh awal untuk tampilan dan perlu dikonfirmasi dengan tarif usaha sebelum dipublikasikan.

## Ubah foto
Gambar demo saat ini memakai URL Unsplash dan memerlukan koneksi internet. Ganti URL gambar di `index.html` dengan foto proyek milik usaha yang sudah mendapat izin untuk digunakan.

## Catatan sebelum live
- Harga di katalog adalah ilustrasi awal, bukan penawaran resmi. Pastikan sesuai tarif, area layanan, serta kebijakan material dan transportasi.
- Website belum memiliki dashboard admin, database, pembayaran online, akun pelanggan, atau sistem booking otomatis. Pemesanan diteruskan ke WhatsApp dan pelanggan menekan tombol kirim sendiri.
- Pastikan nama, kontak, cakupan wilayah, harga, dan foto sudah benar sebelum dipublikasikan.
