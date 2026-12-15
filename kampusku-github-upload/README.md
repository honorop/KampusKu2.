# KampusKu React + Vite

Upgrade KampusKu ke React dengan Vite, Tailwind CSS v4, dan Three.js. Desain mengikuti pilihan A: editorial kampus dengan palet hijau/krem dan miniatur kampus 3D yang dibuat dari geometri Three.js.

## Menjalankan di komputer

1. Pasang **Node.js 20.19 atau lebih baru**.
2. Ekstrak arsip dan buka terminal pada folder `kampusku-react`.
3. Jalankan `npm install` untuk mengambil dependensi yang tercantum di `package.json`.
4. Jalankan `npm run dev`, lalu buka alamat lokal yang ditampilkan Vite.
5. Untuk membuat versi produksi, jalankan `npm run build`. Hasilnya ada di folder `dist/`.

## Fitur

- Pencarian kampus menurut bidang, lokasi, rentang biaya, dan nama.
- Detail kampus dan daftar pilihan tersimpan sementara selama halaman aktif.
- Feed penemuan bergaya sosial dengan konten promosi demo, filter topik, suka/simpan, foto berlisensi, dan ilustrasi biaya enam bulan yang dijumlahkan dengan biaya kuliah contoh satu semester.
- Pencocokan kampus sesuai bidang, lokasi, dan batas biaya; hasil disertai alasan dan diberi label hasil demo, bukan prediksi penerimaan.
- Perbandingan maksimal tiga kampus berdampingan dan kalkulator biaya kuliah + biaya hidup untuk enam bulan.
- Pencari beasiswa berisi tautan program resmi KIP Kuliah dan kategori bantuan lain yang jelas ditandai sebagai contoh.
- Timeline pendaftaran berupa checklist dengan tanggal rencana yang diisi sendiri dari sumber resmi.
- Cerita perspektif siswa yang ditandai simulasi, terpisah dari post promosi kampus.
- Ruang guru/kesiswaan dengan progres bimbingan per sesi, jadwal check-in, dan tenggat kampus yang diisi setelah mengecek portal resmi.
- Rencana bimbingan siap salin yang merangkum progres, jadwal, shortlist, tenggat, dan catatan umum.
- Panel tautan penerimaan kampus dengan status dan tanggal pemeriksaan, serta tren minat anonim dari interaksi di sesi aktif.
- Tautan sumber kampus dan tanggal pemeriksaan laman sumber. Angka biaya/kecocokan contoh tetap bertanda belum diverifikasi.
- Foto feed kampus asli dari Wikimedia Commons/Pixabay dengan kredit fotografer dan tautan lisensi pada tiap foto.
- Pemilih peran siswa dan guru/kesiswaan.
- Antarmuka Bahasa Indonesia dan Inggris. Pilihan bahasa tersimpan di browser dan Rupiah tetap menjadi mata uang.
- Ringkasan minat tanpa identitas dan formulir pengelolaan data demo untuk guru/kesiswaan.
- Chatbot berbasis aturan (bukan AI generatif) untuk membantu siswa memulai pencarian.
- Chatbot Teman Kampus tampil sebagai pembantu utama di hero; pertanyaan yang diketik atau dipilih diteruskan ke chat yang dapat digunakan.
- Miniatur kampus Three.js interaktif tersedia di panel detail kampus dan menghormati preferensi reduced motion.
- Tata letak responsif dan label aksesibilitas pada kontrol utama.

## Batasan demo

- Nama kampus, biaya, dan nilai kecocokan adalah contoh, bukan data penerimaan terbaru. Verifikasi informasi di situs resmi sebelum mengambil keputusan.
- Teman Kampus bukan model AI generatif atau konseling resmi. Untuk integrasi AI sungguhan, gunakan backend dengan perlindungan privasi dan kontrol penggunaan.
- Tidak ada akun, autentikasi, atau penyimpanan server. Pengalih peran hanya untuk prototipe dan bukan pembatas akses produksi.
- Checklist timeline, catatan konselor, progres, jadwal check-in, tenggat, like, shortlist, dan filter hanya hidup di memori halaman. Rencana bimbingan disalin hanya setelah tombol salin ditekan.
- Tren minat hanya merangkum aktivitas anonim di perangkat/sesi yang sedang terbuka; belum menggabungkan aktivitas antarsiswa atau antarperangkat.
- Semua teks dinamis dirender melalui node teks React (tanpa `dangerouslySetInnerHTML`); nilai form juga diperiksa panjang, tipe, daftar pilihan, dan rentangnya.
- Scene Three.js dibangun dari bentuk primitif lokal; tidak mengambil model atau tekstur dari jaringan. Foto di feed dimuat dari Wikimedia Commons, sehingga memerlukan koneksi internet; jika gambar tidak tersedia, feed kembali ke ilustrasi CSS.

## Struktur

- `index.html` — HTML entry point Vite.
- `vite.config.js` — plugin resmi React dan Tailwind CSS untuk Vite.
- `src/App.jsx` — UI, filter, form, mode peran, dan chatbot.
- `src/CampusScene.jsx` — scene 3D Three.js dan pembersihan resource.
- `src/styles.css` — Tailwind CSS dan detail visual khusus.
- `src/main.jsx` — mount React.

## Unggah ke GitHub

Unggah isi folder proyek ini ke repository GitHub baru. Jangan ikut mengunggah `node_modules/`, `dist/`, atau cache lokal; pola tersebut sudah diabaikan oleh `.gitignore`. Setelah repository diunduh di komputer lain, jalankan `npm install` lalu `npm run dev`.
