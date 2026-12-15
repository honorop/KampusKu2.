import { lazy, Suspense, useEffect, useMemo, useState } from 'react';

const CampusScene = lazy(() => import('./CampusScene.jsx'));

const fields = ['Teknologi & Rekayasa', 'Kesehatan & Sains', 'Bisnis & Sosial', 'Lingkungan & Pangan'];

const englishCopy = {
  'Teknologi & Rekayasa': 'Technology & Engineering', 'Kesehatan & Sains': 'Health & Science', 'Bisnis & Sosial': 'Business & Social Sciences', 'Lingkungan & Pangan': 'Environment & Food',
  'Feed': 'Feed', 'Cocokkan': 'Find a match', 'Biaya': 'Costs', 'Beasiswa': 'Scholarships', 'Timeline': 'Timeline',
  'Ringkasan': 'Overview', 'Progres': 'Progress', 'Sumber resmi': 'Official sources', 'Rencana bimbingan': 'Guidance plan',
  'Navigasi siswa': 'Student navigation', 'Navigasi guru dan kesiswaan': 'Teacher and student affairs navigation',
  'Mode siswa': 'Student mode', 'Mode guru / kesiswaan': 'Teacher / student affairs mode', 'Guru': 'Teacher',
  'Jelajahi feed': 'Explore the feed', 'Temukan kampus yang terasa': 'Find a campus that feels',
  'Cari yang cocok buatmu': 'Find a good fit for you', 'Atur minat, kota, dan batas biaya untuk mendapat urutan kampus yang lebih relevan.': 'Choose your interests, city, and budget to see more relevant campus matches.',
  'Bidang yang menarik': 'Fields of interest', 'Aku masih terbuka': 'I’m open to options', 'Kota pilihan': 'Preferred city', 'Di mana saja': 'Anywhere',
  'Batas biaya kuliah / semester': 'Tuition budget / semester', 'Aku ingin bandingkan dulu': 'I’d like to compare first',
  'Tunjukkan kecocokan': 'Show my matches', 'Pilihan untuk ditelusuri': 'Options to explore', 'hasil demo': 'demo results',
  'Cari kampus cocok': 'Find a campus match', 'Tanya soal biaya': 'Ask about costs', 'Tanya apa saja tentang kampus…': 'Ask anything about campuses…',
  'Kampus di feed kamu': 'Campuses in your feed', 'CERITA, SUASANA, DAN BIAYA': 'CAMPUS LIFE, STORIES, AND COSTS',
  'Semua promosi & angka di sini adalah contoh demo': 'Promotions and figures here are demo examples', 'PROMOSI DEMO': 'DEMO PROMOTION',
  'FOTO KAMPUS ASLI': 'REAL CAMPUS PHOTO', 'FOTO TIDAK TERSEDIA': 'PHOTO UNAVAILABLE', 'Untukmu': 'For you',
  'Lihat detail': 'View details', 'Lihat profil →': 'View profile →', 'Simpan': 'Save', 'Bandingkan kampus': 'Compare campuses',
  'Cari & bandingkan semua kampus →': 'Browse and compare all campuses →', 'Masih mencari arah?': 'Still finding your direction?',
  'Tanya pembantu kampus →': 'Ask the campus assistant →', 'Biaya / semester': 'Cost / semester',
  'PERKIRAAN UNTUK 1 SEMESTER': 'ESTIMATE FOR ONE SEMESTER', 'GAMBARAN BIAYA / SEMESTER': 'ESTIMATED COST / SEMESTER',
  'Kuliah (contoh)': 'Tuition (example)', 'Biaya hidup (6 bulan)': 'Living costs (6 months)', 'Kebutuhan hidup (6 bulan)': 'Living costs (6 months)',
  'Pilih kampus': 'Choose a campus', 'Cari peluang beasiswa': 'Explore scholarships', 'Cari nama atau jenis bantuan…': 'Search by scholarship name or type…',
  'Tampilkan program resmi saja': 'Show official programs only', 'Susun timeline pendaftaran': 'Plan your application timeline',
  'Kampus yang sedang ditelusuri': 'Campus you’re exploring', 'Tanggal rencana': 'Planned date', 'Tanggal pendaftaran untuk shortlist': 'Application dates for your shortlist',
  'Kamu datang sebagai…': 'I’m here as…', 'PILIH RUANG KERJAMU': 'CHOOSE YOUR SPACE', 'Siswa': 'Student',
  'Guru / kesiswaan': 'Teacher / student affairs', 'Mengelola data kampus dan melihat ringkasan': 'Manage campus data and view summaries',
  'Mencari dan menyimpan kampus pilihan': 'Explore and save campus options', 'RUANG PENDAMPING': 'GUIDANCE WORKSPACE',
  'Ringkasan pilihan siswa': 'Student choice summary', 'Data kampus': 'Campus data', 'Tambahkan contoh kampus ke sesi ini.': 'Add a sample campus to this session.',
  'Nama kampus': 'Campus name', 'Kota': 'City', 'Bidang': 'Field', 'Pilih bidang': 'Choose a field', 'Deskripsi singkat': 'Short description',
  'Domain sumber kampus (HTTPS)': 'Campus source domain (HTTPS)', 'Tambahkan kampus': 'Add campus', 'Hapus': 'Remove',
  'Tren minat anonim': 'Anonymous interest trends', 'Progres bimbingan': 'Guidance progress', 'Jadwalkan check-in': 'Plan a check-in',
  'Tanggal & waktu': 'Date and time', 'Fokus pertemuan': 'Meeting focus', 'Shortlist & catatan pendamping': 'Shortlist & counselor notes',
  'Rencana bimbingan yang bisa dibagikan': 'Shareable guidance plan', 'Salin rencana bimbingan →': 'Copy guidance plan →',
  'Catatan umum': 'General notes', 'Kembali ke pencarian': 'Back to campus search', 'Tutup': 'Close', 'Tutup detail': 'Close details',
  'Simpan kampus ini': 'Save this campus', 'Tanya Teman Kampus': 'Ask Campus Buddy', 'Pembantu pilihan kampus': 'Campus discovery assistant',
  'Jawaban otomatis berbasis contoh, bukan konseling resmi.': 'Sample automated answers, not professional counseling.',
  'Cari dengan lebih spesifik': 'Refine your search', 'Atur pencarian': 'Search filters', 'Temukan yang paling cocok': 'Find your best fit',
  'Bidang yang diminati': 'Field of interest', 'Lokasi kampus': 'Campus location', 'Biaya per semester': 'Cost per semester',
  'Semua bidang': 'All fields', 'Semua lokasi': 'All locations', 'Semua rentang': 'Any range', 'Nama kampus': 'Campus name',
  'Tampilkan kampus': 'Show campuses', 'Hapus filter': 'Clear filters', 'Semua pilihan': 'All options',
  'Belum ada kampus yang cocok': 'No matching campuses yet', 'Hapus semua filter →': 'Clear all filters →',
  'Belum ada kampus di bidang ini': 'No campuses in this field yet', 'Lihat semua →': 'Show all →',
  'BELUM YAKIN?': 'NOT SURE YET?', 'Tanya chatbot kampus untuk mulai mencari.': 'Ask the campus assistant to get started.',
  'Informasi kampus di demo ini adalah contoh.': 'Campus information in this demo is illustrative.',
  'LANGKAH BESAR, DIMULAI DARI SINI': 'BIG STEPS START HERE',
  'Cari tempat belajar yang sesuai dengan minat, rencana, dan kemampuanmu. Mulai dari rasa ingin tahu.': 'Find a place to learn that fits your interests, plans, and budget. Start with curiosity.',
  'Perjalananmu, pilihanmu.': 'Your journey, your choice.', 'CERITA, SUASANA, DAN BIAYA': 'CAMPUS LIFE, STORIES, AND COSTS',
  'Jelajahi suasana kampus dan lihat gambaran biaya sebelum menyimpan pilihan.': 'Explore campus life and estimated costs before saving an option.',
  'Biar gampang membandingkan': 'Compare your options', 'Lihat total gambarannya.': 'See the full picture.',
  'Biaya kuliah hanya satu bagian. Pertimbangkan juga tempat tinggal, transportasi, makan, dan dukungan beasiswa.': 'Tuition is only one part. Also consider housing, transport, food, and scholarship support.',
  'Biaya kuliah': 'Tuition', 'Biaya hidup': 'Living costs', 'Program & suasana': 'Programs & campus life',
  'Tempat tinggal dan kebutuhan': 'Housing and essentials', 'Kurikulum dan komunitas': 'Curriculum and community',
  'Kota pelajar': 'Student city', 'Kota besar': 'Large city', 'Biaya hidup terjangkau': 'Affordable living costs',
  'PANDUAN PERSONAL': 'PERSONALIZED GUIDE', 'Atur minat, kota, dan batas biaya untuk mendapat urutan kampus yang lebih relevan.': 'Choose your interests, city, and budget to see more relevant campus matches.',
  'Urutan ini hanya alat eksplorasi berbasis preferensi yang kamu pilih, bukan penilaian penerimaan atau rekomendasi resmi.': 'This ranking is an exploration aid based on your preferences, not an admissions prediction or official recommendation.',
  'Mulai dari kriteriamu': 'Start with your criteria', 'Pilih beberapa hal yang penting bagimu.': 'Choose a few things that matter to you.',
  'RENCANAKAN DENGAN NYAMAN': 'PLAN WITH CONFIDENCE', 'Kira-kira biaya kuliahnya': 'Estimate your study costs',
  'Atur perkiraan kebutuhan per bulan untuk melihat total enam bulan dan biaya kuliah contoh.': 'Adjust monthly estimates to see six months of living costs plus example tuition.',
  'Kos / tempat tinggal': 'Housing / rent', 'Makan': 'Food', 'Transportasi': 'Transport', 'Kebutuhan lainnya': 'Other expenses',
  'Ini kalkulator perkiraan pribadi, bukan tagihan resmi. Nilai contoh biaya kuliah belum diverifikasi.': 'This is a personal estimate, not an official bill. Example tuition figures are unverified.',
  'sekitar enam bulan · ilustrasi saja': 'about six months · illustration only', 'DUKUNGAN UNTUK RENCANAMU': 'SUPPORT FOR YOUR PLANS',
  'Mulai dari program bantuan resmi, lalu telusuri bantuan kampus yang relevan.': 'Start with official aid programs, then explore relevant campus support.',
  'SUMBER RESMI': 'OFFICIAL SOURCE', 'KATEGORI CONTOH': 'EXAMPLE CATEGORY', 'Contoh program': 'Example programs',
  'LANGKAH BERIKUTNYA': 'NEXT STEPS', 'Checklist ini membantumu merencanakan proses. Tanggal selalu kamu ambil dari sumber resmi.': 'Use this checklist to plan ahead. Always get dates from official sources.',
  'Kenali jurusan dan suasana': 'Explore programs and campus life', 'Periksa jalur dan persyaratan': 'Check admissions paths and requirements',
  'Siapkan dokumen secara pribadi': 'Prepare your documents privately', 'Tandai jadwal yang kamu temukan': 'Mark the dates you find',
  'Daftar dan cek hasil di portal resmi': 'Apply and check results on the official portal',
  'SINGKAT DAN MUDAH': 'A SIMPLE PLACE TO START', 'Mulai dari hal': 'Start with what', 'yang kamu suka.': 'you enjoy.',
  'Bandingkan pilihanmu': 'Compare your options', 'CARI DENGAN LEBIH SPESIFIK': 'REFINE YOUR SEARCH',
  'Temukan yang paling cocok': 'Find your best fit', 'Contoh: teknologi': 'For example: technology',
  'Jadwal contoh tidak dipatok otomatis agar tidak memakai tenggat yang sudah kedaluwarsa.': 'No sample deadlines are pre-filled, so outdated dates are not shown.',
  'CERITA SIMULASI': 'SIMULATED STORY', 'DARI SUDUT PANDANG SISWA': 'FROM A STUDENT PERSPECTIVE',
  'Belajar dari pengalaman': 'Learn from experiences', 'Contoh cerita untuk memantik ide—bukan testimoni nyata.': 'Sample stories to spark ideas—not real testimonials.',
  'Gunakan contoh ini untuk membantu percakapan bimbingan pendidikan.': 'Use this sample information to support education guidance conversations.',
  'Kampus dalam katalog': 'Campuses in catalog', 'Kampus tersimpan siswa': 'Student saved campuses', 'Minat yang tercatat': 'Interests recorded',
  'Contoh data untuk demonstrasi': 'Sample data for demonstration', 'Pilihan pada sesi browser ini': 'Choices in this browser session', 'Aktivitas tanpa identitas': 'Activity without identity',
  'Belum ada aktivitas pencarian. Minat akan muncul saat siswa memilih bidang atau membuka detail kampus.': 'No search activity yet. Interests appear when a student selects a field or opens campus details.',
  'Ini bukan analitik kelompok lintas akun. Data hanya berasal dari sesi halaman ini, tanpa nama, dan hilang saat dimuat ulang. Ringkasan kelompok sekolah membutuhkan backend dengan persetujuan dan perlindungan akses.': 'This is not cross-account group analytics. Data comes only from this anonymous page session and disappears on reload. School-wide summaries require a backend with consent and access safeguards.',
  'Status untuk sesi anonim yang sedang dibuka; guru dapat memperbaruinya bersama siswa.': 'Status for this anonymous session; teachers can update it together with the student.',
  'Tidak tersimpan setelah reload': 'Not saved after reload', 'Belum dimulai': 'Not started', 'Sedang berjalan': 'In progress', 'Selesai': 'Done',
  'Contoh: membandingkan syarat': 'For example: compare requirements', 'Jadwal hanya pengingat dalam halaman ini; belum mengirim undangan kalender.': 'This is an on-page reminder only; it does not send a calendar invite.',
  'Masukkan tanggal yang sudah diperiksa di portal resmi kampus.': 'Enter a date you have checked on the official campus portal.',
  'Simpan kampus ke shortlist untuk menambahkan tenggat pendaftaran.': 'Save a campus to your shortlist to add an application deadline.',
  'Periksa ulang jadwal, biaya, syarat, dan ketersediaan program sebelum memberi saran.': 'Recheck dates, costs, requirements, and program availability before advising.',
  'Ringkas pilihan siswa untuk bahan diskusi.': 'Summarize student choices for discussion.', 'Belum ada pilihan tersimpan. Siswa bisa menekan tombol “Simpan” di feed atau daftar kampus.': 'No saved options yet. Students can use “Save” in the feed or campus list.',
  'Mencakup progres, jadwal, shortlist, tenggat, dan catatan umum. Tinjau dulu dan hapus informasi pribadi sebelum membagikan.': 'Includes progress, check-ins, shortlist, deadlines, and general notes. Review it and remove personal information before sharing.',
  'Catatan tidak dikirim dan hilang saat halaman dimuat ulang. Jangan tulis nama lengkap, kontak, atau informasi sensitif siswa.': 'Notes are not sent and disappear when the page reloads. Do not enter a student’s full name, contact details, or sensitive information.',
  'Belum ada kampus tambahan di sesi ini.': 'No campuses have been added in this session.', 'Contoh biaya · belum diverifikasi': 'Example cost · unverified',
  'Skor demo': 'Demo score', 'Skor contoh': 'Example score', 'untuk eksplorasi, bukan peluang diterima': 'for exploration, not admission chances',
  'Angka demo · belum diverifikasi': 'Demo figures · unverified', 'Sumber belum diverifikasi': 'Source not verified',
  'Biaya dan kecocokan adalah angka demo, belum diverifikasi.': 'Costs and match scores are demo figures and have not been verified.',
  'Periksa situs resmi kampus untuk informasi program, biaya, akreditasi, dan penerimaan terbaru.': 'Check the official campus website for current program, cost, accreditation, and admissions information.',
  'Status informasi': 'Information status', 'Buka sumber →': 'Open source →', 'Tutup perbandingan': 'Close comparison',
  'Lihat perbedaannya': 'See the differences', 'Maksimal tiga kampus · detail biaya tetap perlu dicek ke sumber resmi.': 'Up to three campuses · verify cost details with official sources.',
  'Informasi': 'Information', 'Hapus dari perbandingan': 'Remove from comparison', 'Bandingkan →': 'Compare →',
  'Bandingkan': 'Compare', 'Skor eksplorasi demo': 'Demo exploration score', 'Data': 'Data',
  'pilihan program studi': 'Study program options', 'komunitas mahasiswa': 'Student community', 'Cari tahu lebih lanjut': 'Learn more',
  'Sesi halaman ini saja': 'This page session only', 'Tidak tersimpan setelah reload': 'Not saved after reload',
  'Tanya chatbot kampus untuk mulai mencari.': 'Ask the campus assistant to get started.',
  'Pilihan program sains, teknologi, seni, dan desain dengan komunitas akademik yang aktif.': 'Explore science, technology, art, and design programs in an active academic community.',
  'Universitas dengan beragam program studi dan lingkungan belajar lintas disiplin.': 'A university with a wide range of programs and an interdisciplinary learning environment.',
  'Pilihan fakultas luas di bidang sosial, kesehatan, sains, dan bisnis.': 'A broad choice of faculties in social sciences, health, science, and business.',
  'Belajar tentang pangan, lingkungan, bisnis, dan pemanfaatan sumber daya hayati.': 'Study food, the environment, business, and the use of biological resources.',
  'Program kesehatan dan ilmu sosial dengan beragam kegiatan kemahasiswaan.': 'Health and social science programs with a range of student activities.',
  'Pilihan studi beragam di kota pelajar dengan komunitas mahasiswa yang aktif.': 'A wide range of study options in a student city with an active campus community.',
  'Bikin ide besar jadi karya nyata.': 'Turn big ideas into real work.', 'Belajar luas, tumbuh bersama.': 'Learn broadly, grow together.',
  'Bawa rasa ingin tahu ke level berikutnya.': 'Take your curiosity to the next level.', 'Dekat dengan alam, relevan untuk masa depan.': 'Closer to nature, ready for the future.',
  'Temukan cara baru untuk memberi dampak.': 'Find new ways to make an impact.', 'Ruang belajar luas, suasana kota yang hangat.': 'Room to learn in a welcoming city.',
  'Studio & maker space': 'Studios & maker spaces', 'Komunitas teknologi': 'Technology community', 'Kota kreatif': 'Creative city',
  'Kegiatan mahasiswa': 'Student activities', 'Ruang hijau': 'Green spaces', 'Komunitas beragam': 'Diverse community',
  'Akses transportasi': 'Transit access', 'Pilihan organisasi': 'Student organizations', 'Kebun dan laboratorium': 'Gardens and labs',
  'Ruang terbuka': 'Open spaces', 'Riset lingkungan': 'Environmental research', 'Komunitas kesehatan': 'Health community',
  'Kegiatan sosial': 'Community activities', 'Komunitas aktif': 'Active community',
  'Bantuan biaya pendidikan': 'Education cost assistance', 'Kategori contoh': 'Example category',
  'Beasiswa prestasi kampus': 'Campus merit scholarship', 'Bantuan biaya pendidikan kampus': 'Campus financial aid',
  'Beasiswa bidang studi': 'Field-specific scholarship', 'Calon mahasiswa dengan potensi akademik dan keterbatasan ekonomi; kelayakan diverifikasi sesuai panduan resmi.': 'Prospective students with academic potential and financial need; eligibility follows official guidelines.',
  'Contoh kategori bantuan berbasis prestasi. Ketersediaan dan syarat berbeda di tiap kampus.': 'An example of merit-based aid. Availability and requirements vary by campus.',
  'Contoh kategori bantuan berdasarkan kondisi ekonomi. Cari skema yang berlaku di kampus tujuan.': 'An example of need-based aid. Check which options are available at your chosen campus.',
  'Contoh kategori dukungan untuk bidang tertentu. Penyelenggara, syarat, dan jadwal perlu diverifikasi.': 'An example of support for a specific field. Verify the provider, requirements, and dates.',
  'Portal resmi KIP Kuliah': 'Official KIP Kuliah portal', 'Tanyakan ke bagian beasiswa kampus': 'Ask the campus scholarship office',
  'Tanyakan ke bagian kemahasiswaan': 'Ask the student affairs office', 'Periksa sumber resmi penyelenggara': 'Check the provider’s official source',
  'Eksplorasi minat': 'Explore interests', 'Shortlist kampus': 'Campus shortlist', 'Cek syarat & beasiswa': 'Check requirements & scholarships',
  'Persiapan pendaftaran': 'Application preparation', 'Ceritakan minatmu': 'Share your interests', 'Pilih bidang dan lokasi yang menarik bagimu.': 'Choose fields and places that interest you.',
  'Bandingkan pilihan': 'Compare options', 'Lihat program, kisaran biaya, dan suasana kampus.': 'Review programs, estimated costs, and campus life.',
  'Tanya chatbot kampus': 'Ask the campus assistant', 'Dapatkan ide awal dan pertanyaan untuk ditelusuri.': 'Get ideas and questions to explore further.',
  'Bidang pilihanmu': 'your chosen field', 'Lokasi pilihanmu': 'your chosen location', 'biaya contoh sesuai batasmu': 'example costs within your budget',
  'Program spesifik belum ditambahkan atau diverifikasi.': 'Specific programs have not been added or verified.',
  'Contoh: diskusikan program studi dan biaya hidup kota…': 'For example: discuss study programs and city living costs…',
  'Dipilih': 'Selected', 'Ditambahkan ke perbandingan': 'Added to comparison', 'Tersimpan': 'Saved',
  'Tersimpan di pilihanmu': 'Saved to your list', '⇄ Bandingkan': '⇄ Compare', 'bulan': 'month',
  'Hingga Rp5 juta': 'Up to IDR 5 million', 'Hingga Rp10 juta': 'Up to IDR 10 million', 'Hingga Rp15 juta': 'Up to IDR 15 million',
  'Tulis pertanyaan…': 'Type a question…', 'Kirim pesan': 'Send message',
  'Hai! Aku bisa bantu kamu memulai pencarian kampus. Bidang apa yang paling bikin kamu penasaran?': 'Hi! I can help you start exploring campuses. What field are you curious about?',
  'Aku suka teknologi': 'I like technology', 'Tips memilih': 'Tips for choosing',
  'Tautan resmi & status pemeriksaan': 'Official links & review status', 'SUMBER INFORMASI': 'INFORMATION SOURCES',
  'ALAT BIMBINGAN': 'GUIDANCE TOOLS', 'Pilih maksimal tiga kampus.': 'Choose up to three campuses.',
  'Tidak tersimpan setelah reload': 'Not saved after reload', 'Mode demo': 'Demo mode', 'MODE DEMO': 'DEMO MODE',
  'Mulai dari mata pelajaran favorit': 'Start with your favorite subjects',
  'Aku menulis pelajaran yang paling membuatku penasaran dulu. Dari situ, pilihan jurusan terasa lebih mudah dibanding mulai dari nama kampus.': 'I started by writing down the subjects I was most curious about. Choosing a field felt easier than starting with campus names.',
  'Cerita simulasi · Siswa kelas 12': 'Simulated story · Grade 12 student',
  'Bandingkan hidup di kota kampus': 'Compare life in campus cities',
  'Biaya tinggal dan transportasi ternyata penting buat keluargaku. Aku catat pertanyaan untuk ditanyakan saat konsultasi sekolah.': 'Housing and transport costs mattered to my family. I wrote down questions to ask during a school counseling session.',
  'Cerita simulasi · Siswa kelas 11': 'Simulated story · Grade 11 student',
  'Cari tahu suasana belajar': 'Explore campus life',
  'Aku melihat kegiatan mahasiswa dan isi mata kuliah dari situs kampus. Open house juga bisa membantu membayangkan kesehariannya.': 'I looked at student activities and courses on campus websites. An open house can also help you picture daily life there.',
  'Program unggulan': 'Featured programs', 'Kota pilihan': 'Preferred city', 'Tersimpan di pilihanmu': 'Saved to your list',
  'Ilustrasi pengganti': 'Fallback illustration', 'FOTO KAMPUS ASLI': 'REAL CAMPUS PHOTO', 'INDONESIA': 'INDONESIA',
  'Contoh biaya': 'Example cost', 'Biaya dan kecocokan adalah angka demo, belum diverifikasi.': 'Costs and match scores are demo figures and have not been verified.',
  'Halaman sumber': 'Source page', 'diperiksa': 'checked', 'periksa lagi sebelum mendaftar.': 'check again before applying.',
  'Tambahkan tautan resmi sebelum data ini dipakai.': 'Add an official link before using this information.',
  'Buka sumber': 'Open source', 'Tautan sumber': 'Source link', 'belum diverifikasi oleh aplikasi.': 'has not been verified by the app.',
  'Contoh program:': 'Example programs:', 'Bandingkan pilihanmu.': 'Compare your options.',
  'Kampus ditemukan': 'campuses found', 'Hingga Rp5 juta': 'Up to IDR 5 million', 'Hingga Rp10 juta': 'Up to IDR 10 million', 'Hingga Rp15 juta': 'Up to IDR 15 million',
  'Pilih bidang dan lokasi yang menarik bagimu.': 'Choose fields and places that interest you.',
  'Cari tempat belajar yang sesuai dengan minat, rencana, dan kemampuanmu. Mulai dari rasa ingin tahu.': 'Find a place to learn that fits your interests, plans, and budget. Start with curiosity.',
  'Tanya chatbot kampus untuk mulai mencari.': 'Ask the campus assistant to get started.',
  'SUMBER RESMI': 'OFFICIAL SOURCE', 'Buka': 'Open', 'Kota': 'City',
  'Biaya kuliah / semester (contoh)': 'Tuition / semester (example)',
  'Check-in berikutnya': 'Next check-in', 'belum dijadwalkan': 'not scheduled',
  'periksa periode terbaru.': 'check the latest application period.', 'Kamu datang sebagai…': 'I’m here as…',
  'CERITA, SUASANA, DAN BIAYA': 'CAMPUS LIFE, STORIES, AND COSTS', 'Contoh program:': 'Example programs:',
  'FOTO KAMPUS ASLI': 'REAL CAMPUS PHOTO', 'Tutup chat': 'Close chat', 'Sukai kampus': 'Like campus',
  'Hapus suka': 'Remove like', 'Lihat informasi kampus': 'View campus information', 'Hapus kampus tersimpan': 'Remove saved campus',
  'Simpan kampus': 'Save campus', 'Lihat profil': 'View profile', 'Kampus apa yang cocok untuk minatku?': 'Which campus could fit my interests?',
  'Bagaimana cara membandingkan biaya kampus?': 'How can I compare campus costs?', 'Chat Teman Kampus': 'Campus Buddy chat',
  'Pembantu pilihan kampus': 'Campus discovery assistant', 'PROMOSI DEMO': 'DEMO PROMOTION', 'Program contoh:': 'Example programs:',
  'UKT atau biaya program': 'Tuition or program fees', 'Tempat tinggal dan kebutuhan': 'Housing and essentials',
  'BIAR GAMPANG MEMBANDINGKAN': 'COMPARE WITH EASE', 'Label promosi menandai konten simulasi berbayar. Informasi di sini hanya untuk contoh desain dan bukan iklan resmi kampus.': 'The promotion label marks simulated sponsored content. This is design-demo content, not an official campus advertisement.',
  'Coba tanya Teman Kampus tentang minat, pilihan program, atau cara membandingkan biaya.': 'Ask Campus Buddy about interests, study programs, or comparing costs.',
  'Pilih bidang lain untuk melihat promosi demo.': 'Choose another field to see demo promotions.',
  'Periksa situs resmi kampus untuk informasi program, biaya, akreditasi, dan penerimaan terbaru.': 'Check the official campus website for current program, cost, accreditation, and admissions information.',
  'Biaya dan skor belum diverifikasi': 'Costs and scores have not been verified', 'bukan prediksi penerimaan': 'not an admissions prediction',
  'Contoh: Universitas Nusantara': 'Example: Nusantara University', 'Program dan keunggulan kampus': 'Campus programs and strengths',
  'Tambahkan sumber resmi': 'Add an official source', 'Sumber:': 'Source:', 'Sumber resmi · dicek': 'Official source · checked',
  'Sumber belum diverifikasi': 'Source not verified', 'Belum ada tautan resmi. Tambahkan dan verifikasi sebelum dipakai.': 'No official link yet. Add and verify one before use.',
  'Tautan belum diverifikasi': 'Link not verified', 'Tanggal pendaftaran': 'Application date', 'Tenggat dari sumber resmi': 'Deadline from official source',
  'Progres & tindak lanjut': 'Progress & follow-up', 'PROGRES & TINDAK LANJ': 'PROGRESS & FOLLOW-UP',
  'Pantau langkah berikutnya': 'Track next steps', 'Rencana bimbingan yang bisa dibagikan': 'Shareable guidance plan',
  'Catatan umum': 'General notes', 'Tanggal pendaftaran untuk shortlist': 'Application dates for your shortlist',
  'Shortlist & catatan pendamping': 'Shortlist & counselor notes', 'Tren minat anonim': 'Anonymous interest trends',
  'Ringkasan interaksi pada sesi perangkat ini.': 'Interaction summary for this device session.',
  'Mode membantu menyesuaikan alat yang tersedia untukmu.': 'This mode adjusts the tools available to you.',
  'Periksa situs resmi': 'Check the official website', 'Sesi browser ini': 'This browser session',
  'Biaya kuliah contoh': 'Example tuition', 'contoh': 'example', 'Simpan kampus ini': 'Save this campus',
  'Tersimpan': 'Saved', 'Simpan': 'Save', 'Bandingkan kampus': 'Compare campuses', 'Dihapus': 'Removed',
  'Hingga Rp5 juta': 'Up to IDR 5 million', 'Hingga Rp10 juta': 'Up to IDR 10 million', 'Hingga Rp15 juta': 'Up to IDR 15 million',
  'Lihat detail': 'View details', 'Kampus di feed kamu': 'Campuses in your feed', 'Cari kampus cocok': 'Find a campus match',
  'Tanya soal biaya': 'Ask about costs', 'Cocokkan': 'Find a match', 'Rencana bimbingan': 'Guidance plan',
  'Sumber resmi': 'Official sources', 'Timeline': 'Timeline', 'Bandingkan pilihanmu': 'Compare your options',
};

let activeLanguage = 'id';
const t = (text) => activeLanguage === 'en' ? (englishCopy[text] || text) : text;

const checkedOn = () => new Intl.DateTimeFormat(activeLanguage === 'en' ? 'en-ID' : 'id-ID', { day: 'numeric', month: 'short', year: 'numeric' }).format(new Date(2026, 11, 15));
const campusSources = {
  1: { label: 'ITB Admission', url: 'https://admission.itb.ac.id/', checked: true },
  2: { label: 'UGM Admissions', url: 'https://admissions.ugm.ac.id/', checked: true },
  3: { label: 'UI — Sistem UKT', url: 'https://ukt.ui.ac.id/welcome', checked: true },
  4: { label: 'Admisi IPB', url: 'https://admisi.ipb.ac.id/', checked: true },
  5: { label: 'PPMB Universitas Airlangga', url: 'https://ppmb.unair.ac.id/', checked: true },
  6: { label: 'SELMA Universitas Brawijaya', url: 'https://selma.ub.ac.id/', checked: true },
};
const sourceFor = (campus) => campusSources[campus.id] || campus.source || null;

const scholarshipItems = [
  { id: 'kip', name: 'KIP Kuliah', kind: 'Bantuan biaya pendidikan', field: 'Semua bidang', who: 'Calon mahasiswa dengan potensi akademik dan keterbatasan ekonomi; kelayakan diverifikasi sesuai panduan resmi.', official: true, url: 'https://kip-kuliah.kemdiktisaintek.go.id/panduan', source: 'Portal resmi KIP Kuliah' },
  { id: 'merit', name: 'Beasiswa prestasi kampus', kind: 'Kategori contoh', field: 'Semua bidang', who: 'Contoh kategori bantuan berbasis prestasi. Ketersediaan dan syarat berbeda di tiap kampus.', official: false, url: '', source: 'Tanyakan ke bagian beasiswa kampus' },
  { id: 'need', name: 'Bantuan biaya pendidikan kampus', kind: 'Kategori contoh', field: 'Semua bidang', who: 'Contoh kategori bantuan berdasarkan kondisi ekonomi. Cari skema yang berlaku di kampus tujuan.', official: false, url: '', source: 'Tanyakan ke bagian kemahasiswaan' },
  { id: 'field', name: 'Beasiswa bidang studi', kind: 'Kategori contoh', field: 'Teknologi & Rekayasa', who: 'Contoh kategori dukungan untuk bidang tertentu. Penyelenggara, syarat, dan jadwal perlu diverifikasi.', official: false, url: '', source: 'Periksa sumber resmi penyelenggara' },
];

const starterCampuses = [
  { id: 1, name: 'Institut Teknologi Bandung', city: 'Bandung', field: fields[0], fee: 12000000, match: 96, description: 'Pilihan program sains, teknologi, seni, dan desain dengan komunitas akademik yang aktif.', programs: ['Informatika', 'Teknik Sipil', 'Desain Komunikasi Visual'] },
  { id: 2, name: 'Universitas Gadjah Mada', city: 'Yogyakarta', field: fields[1], fee: 8500000, match: 93, description: 'Universitas dengan beragam program studi dan lingkungan belajar lintas disiplin.', programs: ['Kedokteran', 'Biologi', 'Ilmu Komunikasi'] },
  { id: 3, name: 'Universitas Indonesia', city: 'Depok', field: fields[2], fee: 15000000, match: 91, description: 'Pilihan fakultas luas di bidang sosial, kesehatan, sains, dan bisnis.', programs: ['Manajemen', 'Psikologi', 'Ilmu Komputer'] },
  { id: 4, name: 'Institut Pertanian Bogor', city: 'Bogor', field: fields[3], fee: 7000000, match: 89, description: 'Belajar tentang pangan, lingkungan, bisnis, dan pemanfaatan sumber daya hayati.', programs: ['Agribisnis', 'Kehutanan', 'Teknologi Pangan'] },
  { id: 5, name: 'Universitas Airlangga', city: 'Surabaya', field: fields[1], fee: 9000000, match: 87, description: 'Program kesehatan dan ilmu sosial dengan beragam kegiatan kemahasiswaan.', programs: ['Kesehatan Masyarakat', 'Farmasi', 'Ekonomi'] },
  { id: 6, name: 'Universitas Brawijaya', city: 'Malang', field: fields[2], fee: 6500000, match: 85, description: 'Pilihan studi beragam di kota pelajar dengan komunitas mahasiswa yang aktif.', programs: ['Administrasi Bisnis', 'Peternakan', 'Teknik Informatika'] },
];

const money = (amount) => new Intl.NumberFormat(activeLanguage === 'en' ? 'en-ID' : 'id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(amount);
const initials = (name) => name.split(/\s+/).filter((word) => /^[A-Z]/.test(word)).slice(0, 2).map((word) => word[0]).join('') || 'K';

function Brand({ compact = false }) {
  return <a className="brand inline-flex items-center gap-2.5 text-slate-900" href="#home" aria-label="KampusKu, beranda"><span className="brand-mark grid size-9 place-items-center rounded-xl bg-forest text-lg font-extrabold text-white">k.</span>{!compact && <span className="font-display text-lg font-extrabold tracking-tight">KampusKu</span>}</a>;
}

function CampusCard({ campus, index, saved, compared, onSave, onCompare, onDetails }) {
  const source = sourceFor(campus);
  return (
    <article className="campus-card group overflow-hidden rounded-2xl border border-ink/7 bg-white transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-forest/8">
      <div className={`campus-art campus-art-${index % 6} relative grid h-36 place-items-center overflow-hidden`}>
        <span className="campus-art-ring" aria-hidden="true" />
        <span className="campus-monogram relative z-1 font-serif text-5xl">{initials(campus.name)}</span>
        <span className="absolute right-3 top-3 rounded-full bg-white/90 px-3 py-1.5 text-[10px] font-bold text-forest shadow-sm">Skor demo {campus.match}%</span>
      </div>
      <div className="p-4">
        <p className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[.13em] text-slate-400"><PinIcon />{campus.city}</p>
        <h3 className="mt-2 min-h-[44px] font-display text-[15px] font-bold leading-snug tracking-tight text-ink">{campus.name}</h3>
        <p className="mt-1 min-h-8 text-[11px] leading-relaxed text-slate-500">{t(campus.field)}</p>
        <div className="mt-4 flex items-end justify-between border-t border-ink/7 pt-3">
          <span className="text-[10px] text-slate-400">{t('Biaya / semester')}</span>
          <strong className="text-[11px] font-bold text-ink">{money(campus.fee)}</strong>
        </div>
      </div>
      <div className="mx-4 mt-0 flex items-start justify-between gap-2 border-t border-ink/7 pt-3 text-[9px]"><span className="text-amber-700">{t('Contoh biaya · belum diverifikasi')}</span>{source ? <a className="font-semibold text-forest hover:underline" href={source.url} target="_blank" rel="noreferrer">Sumber: {source.label}</a> : <span className="text-slate-400">Tambahkan sumber resmi</span>}</div>
      <div className="flex gap-2 px-4 pb-4">
        <button className="secondary-button flex-1" type="button" onClick={() => onDetails(campus)}>{t('Lihat detail')}</button>
        <button className={`save-button ${saved ? 'is-saved' : ''}`} type="button" onClick={() => onSave(campus)} aria-pressed={saved}>{saved ? `✓ ${t('Tersimpan')}` : `♡ ${t('Simpan')}`}</button>
      </div>
      <div className="px-4 pb-4 pt-0"><button className={`compare-small-button ${compared ? 'selected' : ''}`} type="button" onClick={() => onCompare(campus)} aria-pressed={compared}>{compared ? `✓ ${t('Ditambahkan ke perbandingan')}` : `⇄ ${t('Bandingkan kampus')}`}</button></div>
    </article>
  );
}

function DetailDialog({ campus, onClose, onSave, saved }) {
  if (!campus) return null;
  const source = sourceFor(campus);
  return (
    <div className="modal-backdrop fixed inset-0 z-40 grid place-items-center p-4" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
      <section className="modal-card relative w-full max-w-lg rounded-3xl bg-white p-6 shadow-2xl sm:p-8" role="dialog" aria-modal="true" aria-labelledby="detail-title">
        <button className="modal-close absolute right-4 top-4" type="button" onClick={onClose} aria-label={t('Tutup detail')}>×</button>
        <div className="detail-scene-wrap mb-6 overflow-hidden rounded-2xl"><Suspense fallback={<div className="campus-scene-detail grid place-items-center text-xs text-sage-dark" role="status">Menyiapkan miniatur kampus…</div>}><CampusScene className="campus-scene-detail" /></Suspense></div>
        <p className="eyebrow">{campus.city} · {t(campus.field)}</p>
        <h2 className="mt-2 pr-7 font-display text-2xl font-bold tracking-tight" id="detail-title">{campus.name}</h2>
        <div className="my-5 flex flex-wrap gap-2"><span className="fact-pill">{money(campus.fee)} / semester · contoh</span><span className="fact-pill">Skor demo {campus.match}%</span></div>
        <p className="text-sm leading-7 text-slate-600">{t(campus.description)}</p>
        <p className="mt-4 text-xs leading-6 text-slate-500"><b>{t('Contoh program:')}</b> {campus.programs.join(' · ')}</p>
        <p className="mt-4 text-xs leading-6 text-slate-500">{t('Periksa situs resmi kampus untuk informasi program, biaya, akreditasi, dan penerimaan terbaru.')}</p>
        <div className="source-trust-box mt-4 rounded-xl bg-paper p-4"><b className="block text-[10px]">{t('Status informasi')}</b><p className="mt-1 text-[10px] leading-5 text-slate-500">Biaya dan kecocokan adalah angka demo, belum diverifikasi. {source ? source.checked ? `Halaman sumber ${source.label} diperiksa ${checkedOn()}; periksa lagi sebelum mendaftar.` : `Tautan sumber ${source.label} belum diverifikasi oleh aplikasi.` : 'Tambahkan tautan resmi sebelum data ini dipakai.'}</p>{source && <a className="mt-2 inline-block text-[10px] font-bold text-forest underline underline-offset-2" href={source.url} target="_blank" rel="noreferrer">{t('Buka sumber →')}</a>}</div>
        <button className="primary-button mt-6 w-full" type="button" onClick={() => onSave(campus)}>{saved ? `✓ ${t('Tersimpan di pilihanmu')}` : `♡ ${t('Simpan kampus ini')}`}</button>
      </section>
    </div>
  );
}

function ChatWidget({ onInterest }) {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([{ role: 'bot', text: t('Hai! Aku bisa bantu kamu memulai pencarian kampus. Bidang apa yang paling bikin kamu penasaran?') }]);
  const [draft, setDraft] = useState('');

  useEffect(() => {
    const openChat = (event) => {
      setOpen(true);
      const prompt = String(event.detail?.prompt || '').trim().slice(0, 300);
      if (prompt) setDraft(prompt);
    };
    window.addEventListener('kampusku:open-chat', openChat);
    return () => window.removeEventListener('kampusku:open-chat', openChat);
  }, []);

  function answerQuestion(raw) {
    const message = raw.toLocaleLowerCase('id-ID');
    if (activeLanguage === 'en') {
      const englishFields = [
        [fields[0], /technology|computer|coding|engineering/],
        [fields[1], /health|doctor|science|biology/],
        [fields[2], /business|social|economics|management/],
        [fields[3], /environment|food|agriculture|nature/],
      ];
      const match = englishFields.find(([, pattern]) => pattern.test(message));
      if (match) {
        onInterest(match[0]);
        const names = starterCampuses.filter((campus) => campus.field === match[0]).map((campus) => `${campus.name} (${campus.city})`).join(', ');
        return `If you’re interested in ${t(match[0])}, you could explore: ${names || 'there are no examples in this demo yet'}. Compare programs, current costs, and admission paths on official campus websites. This is an initial idea, not a recommendation.`;
      }
      if (/cost|expensive|cheap|budget|money|scholarship|tuition/.test(message)) return 'Start with a budget that feels manageable for your family, then check tuition, living costs, and scholarships on official campus sources. The figures in this demo are examples only.';
      if (/choose|fit|confused|start|tips/.test(message)) return 'Start with three things: what you want to study, the kind of place you prefer, and a budget estimate. Then check course details, accreditation, student support, and admissions on official websites. You do not have to decide today.';
      if (/teacher|counselor|student affairs|privacy|data/.test(message)) return 'Teacher mode shows anonymous interests from this page session only. Students are not asked for their names or contact details. Use the school’s appropriate channels for personal counseling.';
      return 'I can help you explore interests, locations, costs, and ways to compare campuses. Tell me which subjects or activities you enjoy. My replies use simple rules and demo data, so verify important details on official campus websites.';
    }
    const patterns = [
      [fields[0], /teknologi|komputer|coding|rekayasa/],
      [fields[1], /kesehatan|dokter|sains|biologi/],
      [fields[2], /bisnis|sosial|ekonomi|manajemen/],
      [fields[3], /lingkungan|pangan|pertanian|alam/],
    ];
    const detected = patterns.find(([, pattern]) => pattern.test(message));
    if (detected) {
      onInterest(detected[0]);
      const names = starterCampuses.filter((campus) => campus.field === detected[0]).slice(0, 3).map((campus) => `${campus.name} (${campus.city})`).join(', ');
      return `Kalau kamu tertarik ${detected[0].toLocaleLowerCase('id-ID')}, beberapa contoh yang bisa kamu telusuri: ${names || 'belum ada di daftar demo'}. Bandingkan program, biaya terbaru, dan jalur masuknya melalui situs resmi kampus. Ini rekomendasi awal, ya.`;
    }
    if (/biaya|mahal|murah|budget|uang|beasiswa/.test(message)) return 'Tentukan dulu batas biaya yang terasa nyaman untuk keluarga, lalu cek UKT, biaya hidup, dan beasiswa di sumber resmi kampus. Kamu juga bisa pakai filter biaya. Angka di demo ini hanya contoh.';
    if (/memilih|cocok|bingung|mulai|tips/.test(message)) return 'Mulailah dari tiga hal: bidang yang ingin dipelajari, suasana atau lokasi yang disukai, dan perkiraan biaya. Setelah itu cek mata kuliah, akreditasi, dukungan mahasiswa, serta jalur masuk di situs resmi. Kamu tidak harus langsung memutuskan hari ini.';
    if (/guru|kesiswaan|data|privasi/.test(message)) return 'Mode guru/kesiswaan menyediakan ringkasan minat tanpa identitas pada sesi ini. Siswa tidak diminta nama atau informasi kontak. Untuk konseling pribadi, gunakan kanal sekolah yang sesuai.';
    return 'Aku bisa bantu menyaring ide tentang bidang minat, lokasi, biaya, dan cara membandingkan kampus. Ceritakan mata pelajaran atau kegiatan yang kamu sukai. Jawabanku berbasis aturan sederhana dan data demo, jadi verifikasi informasi penting di situs resmi.';
  }

  function send(text = draft) {
    const clean = String(text).trim().slice(0, 300);
    if (!clean) return;
    setMessages((current) => [...current, { role: 'user', text: clean }, { role: 'bot', text: answerQuestion(clean) }]);
    setDraft('');
  }

  return (
    <>
      {open && <section className="chat-panel fixed bottom-24 right-4 z-30 flex w-[min(360px,calc(100vw-2rem))] flex-col overflow-hidden rounded-3xl border border-ink/8 bg-white shadow-2xl sm:bottom-24 sm:right-8" aria-label="Chat Teman Kampus">
        <header className="flex items-center gap-3 bg-sage-light px-5 py-4">
          <span className="grid size-10 place-items-center rounded-full bg-forest text-lg text-white">✳</span>
          <div><b className="block text-sm">Teman Kampus</b><span className="mt-1 flex items-center gap-1.5 text-[10px] text-slate-500"><i className="size-1.5 rounded-full bg-emerald-500" /> Pembantu pilihan kampus</span></div>
          <button type="button" className="ml-auto text-2xl text-slate-400" onClick={() => setOpen(false)} aria-label="Tutup chat">×</button>
        </header>
        <div className="chat-messages flex min-h-48 flex-1 flex-col gap-3 overflow-y-auto p-4" aria-live="polite">
          {messages.map((message, index) => <p className={`chat-bubble ${message.role === 'user' ? 'chat-user' : 'chat-bot'}`} key={`${message.role}-${index}`}>{message.text}</p>)}
        </div>
        <div className="flex gap-2 px-4 pb-2">{['Aku suka teknologi', 'Tips memilih'].map((prompt) => <button className="chat-suggestion" type="button" key={prompt} onClick={() => send(activeLanguage === 'en' ? t(prompt) : prompt)}>{t(prompt)}</button>)}</div>
        <form className="flex gap-2 border-t border-ink/7 p-3" onSubmit={(event) => { event.preventDefault(); send(); }}>
          <label className="sr-only" htmlFor="chat-input">Tulis pertanyaan</label>
          <input id="chat-input" className="chat-input min-w-0 flex-1" maxLength={300} value={draft} onChange={(event) => setDraft(event.target.value.slice(0, 300))} placeholder={t('Tulis pertanyaan…')} required />
          <button className="grid size-10 place-items-center rounded-full bg-forest text-lg text-white" type="submit" aria-label={t('Kirim pesan')}>↑</button>
        </form>
        <p className="pb-3 text-center text-[9px] text-slate-400">{t('Jawaban otomatis berbasis contoh, bukan konseling resmi.')}</p>
      </section>}
      <button className="chat-launcher fixed bottom-5 right-5 z-30 flex items-center gap-2.5 rounded-full bg-forest px-5 py-3.5 text-xs font-bold text-white shadow-xl shadow-forest/20 transition hover:-translate-y-0.5 hover:bg-forest-dark sm:bottom-7 sm:right-8" type="button" onClick={() => setOpen((value) => !value)}><span className="text-lg text-lime-200">✳</span>{open ? t('Tutup chat') : t('Tanya Teman Kampus')}</button>
    </>
  );
}

const campusPromos = {
  1: { tagline: 'Bikin ide besar jadi karya nyata.', focus: 'Teknologi, desain, dan rekayasa', livingPerMonth: 4200000, perks: ['Studio & maker space', 'Komunitas teknologi', 'Kota kreatif'] },
  2: { tagline: 'Belajar luas, tumbuh bersama.', focus: 'Sains, kesehatan, dan lintas disiplin', livingPerMonth: 2800000, perks: ['Kegiatan mahasiswa', 'Ruang hijau', 'Kota pelajar'] },
  3: { tagline: 'Bawa rasa ingin tahu ke level berikutnya.', focus: 'Bisnis, sosial, dan inovasi', livingPerMonth: 4500000, perks: ['Komunitas beragam', 'Akses transportasi', 'Pilihan organisasi'] },
  4: { tagline: 'Dekat dengan alam, relevan untuk masa depan.', focus: 'Pangan, lingkungan, dan biodiversitas', livingPerMonth: 3000000, perks: ['Kebun dan laboratorium', 'Ruang terbuka', 'Riset lingkungan'] },
  5: { tagline: 'Temukan cara baru untuk memberi dampak.', focus: 'Kesehatan dan ilmu masyarakat', livingPerMonth: 3300000, perks: ['Komunitas kesehatan', 'Kegiatan sosial', 'Kota besar'] },
  6: { tagline: 'Ruang belajar luas, suasana kota yang hangat.', focus: 'Bisnis, teknologi, dan sains terapan', livingPerMonth: 2600000, perks: ['Komunitas aktif', 'Biaya hidup terjangkau', 'Kota pelajar'] },
};

// Real campus photos hosted by Wikimedia Commons, with each source and reuse license exposed in the feed.
const campusPhotos = {
  1: { file: 'ITB_Ganesha_Campus_IMG_20250729_170222_01.jpg', page: 'https://commons.wikimedia.org/wiki/File:ITB_Ganesha_Campus_IMG_20250729_170222_01.jpg', credit: 'A2613', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/' },
  2: { file: 'Gedung Pusat Universitas Gadjah Mada (2).jpg', page: 'https://commons.wikimedia.org/wiki/File:Gedung_Pusat_Universitas_Gadjah_Mada_(2).jpg', credit: 'Risanprasetyo / Febri Ady Prasetyo', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/' },
  3: { file: 'Danau Kenanga Universitas Indonesia.jpg', page: 'https://commons.wikimedia.org/wiki/File:Danau_Kenanga_Universitas_Indonesia.jpg', credit: 'Alif Mikail', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/' },
  4: { file: 'Daily view at IPB University.jpg', page: 'https://commons.wikimedia.org/wiki/File:Daily_view_at_IPB_University.jpg', credit: 'Ivanajoyy', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/' },
  5: { file: 'Universitas Airlangga.jpg', page: 'https://commons.wikimedia.org/wiki/File:Universitas_Airlangga.jpg', credit: 'cicityara / Pixabay', license: 'Pixabay License', licenseUrl: 'https://pixabay.com/service/license-summary/' },
  6: { file: 'Fakultas di Universitas Brawijaya.jpg', page: 'https://commons.wikimedia.org/wiki/File:Fakultas_di_Universitas_Brawijaya.jpg', credit: 'Ahmadrizky0102', license: 'CC0 1.0', licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/' },
};

function CampusPhoto({ campus, index }) {
  const photo = campusPhotos[campus.id];
  const [failed, setFailed] = useState(false);
  if (!photo || failed) {
    return <div className={`feed-visual feed-visual-${(index % 6) + 1}`} role="img" aria-label={`Ilustrasi kampus ${campus.name}`}>
      <div className="feed-visual-sun" />
      <div className="feed-visual-copy"><span>{t('FOTO TIDAK TERSEDIA')}</span><b>{campus.name}</b><i>{t('Ilustrasi pengganti')} · {t(campus.field)}</i></div>
      <span className="feed-fallback-mark" aria-hidden="true">{initials(campus.name)}</span><div className="feed-hill" />
    </div>;
  }
  const imageUrl = `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(photo.file)}?width=1280`;
  return <>
    <div className="feed-photo-wrap">
      <img className="feed-real-photo" src={imageUrl} alt={`Foto kampus ${campus.name}`} loading="lazy" decoding="async" onError={() => setFailed(true)} />
      <div className="feed-photo-shade" />
      <span className="feed-photo-tag">{t('FOTO KAMPUS ASLI')}</span>
      <span className="feed-photo-location">{campus.city} · INDONESIA</span>
    </div>
    <p className="photo-credit">Foto: <a href={photo.page} target="_blank" rel="noreferrer">{photo.credit} · Wikimedia Commons</a> · <a href={photo.licenseUrl} target="_blank" rel="noreferrer">{photo.license}</a></p>
  </>;
}

function HeroAssistant() {
  const [question, setQuestion] = useState('');

  function openChat(prompt = question) {
    const clean = String(prompt).trim().slice(0, 300);
    window.dispatchEvent(new CustomEvent('kampusku:open-chat', { detail: { prompt: clean } }));
    setQuestion('');
  }

  return (
    <div className="hero-assistant relative flex min-h-[330px] flex-col justify-center overflow-hidden rounded-[2rem] p-5 sm:min-h-[420px] sm:p-8 lg:min-h-[450px]">
      <span className="assistant-orb assistant-orb-one" aria-hidden="true" /><span className="assistant-orb assistant-orb-two" aria-hidden="true" />
      <div className="assistant-preview relative z-1 mx-auto w-full max-w-[430px] overflow-hidden rounded-[1.5rem] border border-white/70 bg-white/90 shadow-xl shadow-forest/10 backdrop-blur-xl">
        <header className="flex items-center gap-3 border-b border-ink/7 bg-white/75 px-4 py-4 sm:px-5">
          <span className="assistant-avatar grid size-10 place-items-center rounded-full bg-forest text-lg text-lime-200">✳</span>
          <div className="min-w-0 flex-1"><b className="block text-sm">Teman Kampus</b><small className="mt-1 flex items-center gap-1.5 text-[10px] text-slate-400"><i className="size-1.5 rounded-full bg-emerald-500" />Siap bantu cari informasi</small></div>
          <span className="assistant-ai-badge rounded-full px-2.5 py-1 text-[8px] font-extrabold tracking-widest">CHATBOT DEMO</span>
        </header>
        <div className="space-y-3 px-4 py-5 sm:px-5">
          <div className="assistant-time text-center text-[8px] font-bold tracking-[.14em] text-slate-300">TEMAN KAMPUS · SEKARANG</div>
          <p className="assistant-bubble assistant-bot max-w-[90%] rounded-2xl rounded-bl-sm px-3.5 py-3 text-[11px] leading-6">Hai! Lagi cari kampus? Ceritakan jurusan, suasana, atau kisaran biaya yang ingin kamu tahu.</p>
          <p className="assistant-bubble assistant-user ml-auto max-w-[82%] rounded-2xl rounded-br-sm px-3.5 py-3 text-[11px] leading-6">Aku suka biologi dan ingin tahu pilihan kampusnya.</p>
          <p className="assistant-bubble assistant-bot max-w-[90%] rounded-2xl rounded-bl-sm px-3.5 py-3 text-[11px] leading-6">Kita bisa mulai dari bidang kesehatan & sains, lalu bandingkan program dan biaya contoh. Mau coba?</p>
        </div>
        <div className="flex flex-wrap gap-2 px-4 pb-3 sm:px-5"><button className="assistant-prompt" type="button" onClick={() => openChat(activeLanguage === 'en' ? 'Which campus could fit my interests?' : 'Kampus apa yang cocok untuk minatku?')}>{t('Cari kampus cocok')} <span>↗</span></button><button className="assistant-prompt" type="button" onClick={() => openChat(activeLanguage === 'en' ? 'How can I compare campus costs?' : 'Bagaimana cara membandingkan biaya kampus?')}>{t('Tanya soal biaya')} <span>↗</span></button></div>
        <form className="assistant-composer m-3 mt-1 flex gap-2 rounded-full border border-ink/8 bg-white p-1.5 pl-4 sm:m-4 sm:mt-1" onSubmit={(event) => { event.preventDefault(); openChat(); }}>
          <label className="sr-only" htmlFor="hero-question">{t('Tanya Teman Kampus')}</label>
          <input id="hero-question" className="min-w-0 flex-1 bg-transparent text-[10px] outline-none placeholder:text-slate-400" maxLength={300} value={question} onChange={(event) => setQuestion(event.target.value.slice(0, 300))} placeholder={t('Tanya apa saja tentang kampus…')} />
          <button className="grid size-9 shrink-0 place-items-center rounded-full bg-forest text-base text-white transition hover:bg-forest-dark" type="submit" aria-label={t('Tanya Teman Kampus')}>↑</button>
        </form>
      </div>
      <p className="relative z-1 mt-3 text-center text-[9px] text-sage-dark/70">Jawaban contoh otomatis · tidak menggantikan informasi resmi kampus</p>
    </div>
  );
}

function CampusFeed({ campuses, savedIds, compareIds, onSave, onCompare, onDetails, onBrowse }) {
  const [likedIds, setLikedIds] = useState([]);
  const [feedField, setFeedField] = useState('');
  const posts = campuses.filter((campus) => !feedField || campus.field === feedField);

  function toggleLike(id) {
    setLikedIds((current) => current.includes(id) ? current.filter((value) => value !== id) : [...current, id]);
  }

  return (
    <section className="campus-feed-section mx-auto max-w-7xl px-5 pb-16 sm:px-8 lg:px-12" id="campus-feed">
      <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
        <div><p className="eyebrow">{t('CERITA, SUASANA, DAN BIAYA')}</p><h2 className="mt-2 font-display text-3xl font-semibold tracking-[-.06em] sm:text-4xl">{t('Kampus di feed kamu')}<span className="text-ochre">.</span></h2><p className="mt-2 max-w-xl text-xs leading-6 text-slate-500">{t('Jelajahi suasana kampus dan lihat gambaran biaya sebelum menyimpan pilihan.')}</p></div>
        <span className="feed-disclaimer rounded-full bg-white px-3 py-2 text-[9px] text-slate-500">{t('Semua promosi & angka di sini adalah contoh demo')}</span>
      </div>

      <div className="feed-stories mb-7 flex gap-4 overflow-x-auto pb-2" aria-label="Pilih bidang untuk feed">
        <button type="button" className={`story-button ${feedField === '' ? 'story-active' : ''}`} onClick={() => setFeedField('')}><span className="story-avatar story-all">✳</span><small>{t('Untukmu')}</small></button>
        {fields.map((item, index) => <button type="button" className={`story-button ${feedField === item ? 'story-active' : ''}`} onClick={() => setFeedField(item)} key={item}><span className={`story-avatar story-${index + 1}`}>{['⌘', '✿', '↗', '♧'][index]}</span><small>{t(item).split(' & ')[0]}</small></button>)}
      </div>

      <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,680px)_minmax(240px,1fr)] lg:justify-center">
        <div className="space-y-5">
          {posts.length ? posts.map((campus, index) => {
            const promo = campusPromos[campus.id] || { tagline: 'Kenali program dan suasana kampus ini.', focus: campus.field, livingPerMonth: 3000000, perks: ['Pilihan program studi', 'Komunitas mahasiswa', 'Cari tahu lebih lanjut'] };
            const source = sourceFor(campus);
            const livingPerSemester = promo.livingPerMonth * 6;
            const totalPerSemester = campus.fee + livingPerSemester;
            return <article className="feed-post overflow-hidden rounded-3xl border border-ink/8 bg-white" key={campus.id}>
              <header className="flex items-center gap-3 px-4 py-4 sm:px-5">
                <span className={`feed-avatar feed-avatar-${index % 6}`}>{initials(campus.name)}</span>
                <div className="min-w-0 flex-1"><b className="block truncate text-xs font-bold">{campus.name}</b><small className="mt-1 block text-[10px] text-slate-400">{campus.city} · {t(campus.field)}</small></div>
                <span className="feed-sponsored">{t('PROMOSI DEMO')}</span>
                <button className="feed-more" type="button" onClick={() => onDetails(campus)} aria-label={`Buka detail ${campus.name}`}>···</button>
              </header>
              <CampusPhoto campus={campus} index={index} />
              <div className="px-4 pb-4 pt-3 sm:px-5">
                <div className="mb-3 flex items-center gap-4">
                  <button className={`feed-action ${likedIds.includes(campus.id) ? 'feed-liked' : ''}`} type="button" aria-pressed={likedIds.includes(campus.id)} onClick={() => toggleLike(campus.id)} aria-label={likedIds.includes(campus.id) ? 'Hapus suka' : 'Sukai kampus'}>{likedIds.includes(campus.id) ? '♥' : '♡'}</button>
                  <button className="feed-action text-sm" type="button" onClick={() => onDetails(campus)} aria-label="Lihat informasi kampus">◯</button>
                  <button className={`feed-action ml-auto ${savedIds.includes(campus.id) ? 'feed-saved' : ''}`} type="button" aria-pressed={savedIds.includes(campus.id)} onClick={() => onSave(campus)} aria-label={savedIds.includes(campus.id) ? 'Hapus kampus tersimpan' : 'Simpan kampus'}>{savedIds.includes(campus.id) ? '▣' : '▢'}</button>
                </div>
                <p className="text-[11px] font-semibold text-ink">Skor contoh {campus.match}% <span className="font-normal text-slate-500">{t('untuk eksplorasi, bukan peluang diterima')}</span></p>
                <p className="mt-1.5 text-xs leading-6 text-slate-600"><b>{campus.name}</b> — {t(promo.tagline)} {t(campus.description)}</p>
                <div className="my-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
                  {promo.perks.map((perk) => <span className="feed-perk" key={perk}>{t(perk)}</span>)}
                </div>
                <div className="cost-panel rounded-2xl bg-paper p-4">
                  <div className="mb-3 flex items-center justify-between gap-3"><div><span className="block text-[9px] font-bold tracking-[.13em] text-slate-400">{t('GAMBARAN BIAYA / SEMESTER')}</span><b className="mt-1 block font-display text-xl tracking-tight">{money(totalPerSemester)}</b></div><span className="cost-icon">↗</span></div>
                  <div className="grid grid-cols-2 gap-3 border-t border-ink/8 pt-3 text-[10px]"><div><span className="block text-slate-400">{t('Kuliah (contoh)')}</span><b className="mt-1 block text-ink">{money(campus.fee)}</b></div><div><span className="block text-slate-400">Hidup · 6 bulan (demo)</span><b className="mt-1 block text-ink">{money(livingPerSemester)}</b><small className="mt-1 block text-slate-400">{money(promo.livingPerMonth)} / bulan</small></div></div>
                  <p className="mt-3 text-[9px] leading-relaxed text-slate-400">Total menggabungkan satu semester biaya kuliah contoh dan enam bulan biaya hidup ilustratif. Angka nyata berbeda menurut program, jalur masuk, tempat tinggal, dan kebutuhan pribadi.</p>
                </div>
                <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-[9px]"><span className="text-amber-700">{t('Angka demo · belum diverifikasi')}</span>{source && <a className="font-semibold text-forest underline underline-offset-2" href={source.url} target="_blank" rel="noreferrer">{source.checked?`Sumber resmi · dicek ${checkedOn()}`:'Sumber belum diverifikasi'}</a>}</div>
                <div className="mt-4 flex flex-wrap items-center justify-between gap-3"><span className="text-[10px] text-slate-400">{t('Program contoh')}: {campus.programs.slice(0, 2).join(' · ')}</span><span className="flex items-center gap-3"><button className={`feed-profile-button ${compareIds.includes(campus.id)?'text-ochre':''}`} type="button" onClick={() => onCompare(campus)}>{compareIds.includes(campus.id)?'✓ '+t('Dipilih'):t('⇄ Bandingkan')}</button><button className="feed-profile-button" type="button" onClick={() => onDetails(campus)}>{t('Lihat profil →')}</button></span></div>
              </div>
            </article>;
          }) : <div className="rounded-3xl border border-dashed border-ink/15 bg-white px-5 py-16 text-center"><b className="font-display text-lg">{t('Belum ada kampus di bidang ini')}</b><p className="mt-2 text-xs text-slate-500">Pilih bidang lain untuk melihat promosi demo.</p><button className="mt-3 text-xs font-semibold text-forest" type="button" onClick={() => setFeedField('')}>{t('Lihat semua →')}</button></div>}
        </div>

        <aside className="feed-sidebar space-y-4 lg:sticky lg:top-24">
          <section className="rounded-3xl border border-ink/8 bg-white p-5"><p className="eyebrow">BIAR GAMPANG MEMBANDINGKAN</p><h3 className="mt-2 font-display text-lg font-bold tracking-tight">{t('Lihat total gambarannya.')}</h3><p className="mt-2 text-[11px] leading-6 text-slate-500">{t('Biaya kuliah hanya satu bagian. Pertimbangkan juga tempat tinggal, transportasi, makan, dan dukungan beasiswa.')}</p><div className="mt-4 space-y-3">{[['01', 'Biaya kuliah', 'UKT atau biaya program'], ['02', 'Biaya hidup', 'Tempat tinggal dan kebutuhan'], ['03', 'Program & suasana', 'Kurikulum dan komunitas']].map(([num, title, desc]) => <div className="flex gap-3" key={num}><span className="grid size-7 shrink-0 place-items-center rounded-full bg-sage-light font-serif text-xs italic text-forest">{num}</span><div><b className="block text-[10px]">{title}</b><small className="text-[9px] text-slate-400">{desc}</small></div></div>)}</div></section>
          <section className="feed-help-card rounded-3xl p-5 text-white"><span className="grid size-9 place-items-center rounded-full bg-white/15 text-lg text-lime-200">✳</span><h3 className="mt-4 font-display text-lg font-bold">{t('Masih mencari arah?')}</h3><p className="mt-2 text-[11px] leading-6 text-white/75">Coba tanya Teman Kampus tentang minat, pilihan program, atau cara membandingkan biaya.</p><button type="button" className="mt-4 rounded-full bg-white px-4 py-2.5 text-[10px] font-bold text-forest" onClick={() => window.dispatchEvent(new CustomEvent('kampusku:open-chat'))}>{t('Tanya pembantu kampus →')}</button></section>
          <p className="px-2 text-[9px] leading-5 text-slate-400">Label promosi menandai konten simulasi berbayar. Informasi di sini hanya untuk contoh desain dan bukan iklan resmi kampus.</p>
        </aside>
      </div>
      <div className="mt-7 text-center"><button className="feed-browse-button" type="button" onClick={onBrowse}>{t('Cari & bandingkan semua kampus →')}</button></div>
      <StudentStories />
    </section>
  );
}

function RoleDialog({ onClose, onChoose }) {
  return (
    <div className="modal-backdrop fixed inset-0 z-40 grid place-items-center p-4" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
      <section className="modal-card relative w-full max-w-xl rounded-3xl bg-white p-7 shadow-2xl sm:p-9" role="dialog" aria-modal="true" aria-labelledby="role-title">
        <button className="modal-close absolute right-4 top-4" type="button" onClick={onClose} aria-label={t('Tutup')}>×</button>
        <p className="eyebrow">{t('PILIH RUANG KERJAMU')}</p><h2 className="mt-3 font-display text-2xl font-bold tracking-tight" id="role-title">{t('Kamu datang sebagai…')}</h2>
        <p className="mt-2 text-sm text-slate-500">Mode membantu menyesuaikan alat yang tersedia untukmu.</p>
        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          <button className="role-option" type="button" onClick={() => onChoose('student')}><span className="role-option-icon">⌕</span><b>{t('Siswa')}</b><small>{t('Mencari dan menyimpan kampus pilihan')}</small></button>
          <button className="role-option" type="button" onClick={() => onChoose('staff')}><span className="role-option-icon">▤</span><b>{t('Guru / kesiswaan')}</b><small>{t('Mengelola data kampus dan melihat ringkasan')}</small></button>
        </div>
      </section>
    </div>
  );
}

function PinIcon() {
  return <svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></svg>;
}

function CampusMatchFinder({ campuses, onDetails }) {
  const [interest, setInterest] = useState('');
  const [city, setCity] = useState('');
  const [budget, setBudget] = useState('');
  const [results, setResults] = useState(null);
  const cities = [...new Set(campuses.map((campus) => campus.city))].sort();

  function findMatches(event) {
    event.preventDefault();
    const ranked = campuses.map((campus) => {
      let score = campus.match * 0.55;
      const reasons = [];
      if (interest) { score += campus.field === interest ? 28 : -11; if (campus.field === interest) reasons.push('bidang pilihanmu'); }
      if (city) { score += campus.city === city ? 18 : -7; if (campus.city === city) reasons.push('lokasi pilihanmu'); }
      if (budget) { score += campus.fee <= Number(budget) ? 16 : -12; if (campus.fee <= Number(budget)) reasons.push('biaya contoh sesuai batasmu'); }
      return { campus, score: Math.max(0, Math.min(99, Math.round(score))), reasons };
    }).sort((a, b) => b.score - a.score).slice(0, 3);
    setResults(ranked);
  }

  return <section className="feature-section mx-auto max-w-7xl px-5 py-14 sm:px-8 lg:px-12" id="match-finder">
    <div className="feature-heading"><div><p className="eyebrow">{t('PANDUAN PERSONAL')}</p><h2 className="mt-2 font-display text-3xl font-semibold tracking-[-.06em]">{t('Cari yang cocok buatmu')}<span className="text-ochre">.</span></h2><p className="mt-2 max-w-xl text-xs leading-6 text-slate-500">{t('Atur minat, kota, dan batas biaya untuk mendapat urutan kampus yang lebih relevan.')}</p></div><span className="feature-icon">✳</span></div>
    <div className="feature-card mt-6 grid gap-6 rounded-3xl border border-ink/8 bg-white p-5 sm:p-7 lg:grid-cols-[.85fr_1.15fr]">
      <form className="space-y-4" onSubmit={findMatches}>
        <label className="field-label">{t('Bidang yang menarik')}<select className="field-control" value={interest} onChange={(event) => setInterest(event.target.value)}><option value="">{t('Aku masih terbuka')}</option>{fields.map((item) => <option key={item}>{t(item)}</option>)}</select></label>
        <label className="field-label">{t('Kota pilihan')}<select className="field-control" value={city} onChange={(event) => setCity(event.target.value)}><option value="">{t('Di mana saja')}</option>{cities.map((item) => <option key={item}>{item}</option>)}</select></label>
        <label className="field-label">{t('Batas biaya kuliah / semester')}<select className="field-control" value={budget} onChange={(event) => setBudget(event.target.value)}><option value="">{t('Aku ingin bandingkan dulu')}</option><option value="5000000">{t('Hingga Rp5 juta')}</option><option value="10000000">{t('Hingga Rp10 juta')}</option><option value="15000000">{t('Hingga Rp15 juta')}</option></select></label>
        <button className="primary-button w-full justify-between" type="submit">{t('Tunjukkan kecocokan')} <span>→</span></button>
        <p className="text-[9px] leading-5 text-slate-400">{t('Urutan ini hanya alat eksplorasi berbasis preferensi yang kamu pilih, bukan penilaian penerimaan atau rekomendasi resmi.')}</p>
      </form>
      <div className="match-results rounded-2xl bg-paper p-4 sm:p-5" aria-live="polite">
        {!results ? <div className="grid h-full min-h-52 place-items-center text-center"><div><span className="text-3xl text-sage">✳</span><b className="mt-3 block font-display text-sm">{t('Mulai dari kriteriamu')}</b><p className="mt-1 text-[10px] text-slate-400">{t('Pilih beberapa hal yang penting bagimu.')}</p></div></div> : <><div className="mb-3 flex items-center justify-between"><b className="font-display text-sm">{t('Pilihan untuk ditelusuri')}</b><span className="text-[9px] text-slate-400">{t('hasil demo')}</span></div><div className="space-y-2">{results.map(({ campus, score, reasons }) => <button className="match-result-row flex w-full items-center gap-3 rounded-xl bg-white p-3 text-left transition hover:border-sage hover:bg-sage-light/40" key={campus.id} type="button" onClick={() => onDetails(campus)} aria-label={`Lihat detail ${campus.name}`}><span className="grid size-9 shrink-0 place-items-center rounded-xl bg-sage-light font-serif text-sm text-forest">{initials(campus.name)}</span><span className="min-w-0 flex-1"><b className="block truncate text-[11px]">{campus.name}</b><small className="mt-1 block truncate text-[9px] text-slate-400">{reasons.length ? reasons.join(' · ') : `${campus.city} · ${campus.field}`}</small></span><span className="rounded-full bg-sage-light px-2 py-1 text-[9px] font-bold text-forest">{score}%</span></button>)}</div></>}
      </div>
    </div>
  </section>;
}

function CostPlanner({ campuses }) {
  const [campusId, setCampusId] = useState(campuses[0]?.id || '');
  const [monthly, setMonthly] = useState({ housing: 1200000, food: 900000, transport: 350000, other: 400000 });
  const selected = campuses.find((campus) => String(campus.id) === String(campusId));
  const monthlyTotal = Object.values(monthly).reduce((sum, amount) => sum + (Number(amount) || 0), 0);
  const semesterLiving = monthlyTotal * 6;
  const total = (selected?.fee || 0) + semesterLiving;
  const changeCost = (key, raw) => setMonthly((current) => ({ ...current, [key]: Math.max(0, Math.min(50000000, Number(raw) || 0)) }));

  return <section className="feature-section mx-auto max-w-7xl px-5 py-14 sm:px-8 lg:px-12" id="cost-planner">
    <div className="feature-heading"><div><p className="eyebrow">{t('RENCANAKAN DENGAN NYAMAN')}</p><h2 className="mt-2 font-display text-3xl font-semibold tracking-[-.06em]">{t('Kira-kira biaya kuliahnya')}<span className="text-ochre">.</span></h2><p className="mt-2 max-w-xl text-xs leading-6 text-slate-500">{t('Atur perkiraan kebutuhan per bulan untuk melihat total enam bulan dan biaya kuliah contoh.')}</p></div><span className="feature-icon">↗</span></div>
    <div className="feature-card mt-6 grid gap-6 rounded-3xl border border-ink/8 bg-white p-5 sm:p-7 lg:grid-cols-[1fr_.82fr]">
      <div><label className="field-label">{t('Pilih kampus')}<select className="field-control" value={campusId} onChange={(event) => setCampusId(event.target.value)}>{campuses.map((campus) => <option key={campus.id} value={campus.id}>{campus.name}</option>)}</select></label>
        <div className="mt-5 grid gap-3 sm:grid-cols-2">{[['housing','Kos / tempat tinggal'],['food','Makan'],['transport','Transportasi'],['other','Kebutuhan lainnya']].map(([key, label]) => <label className="field-label" key={key}>{t(label)} / {t('bulan')}<input className="field-control" type="number" min="0" max="50000000" step="50000" value={monthly[key]} onChange={(event) => changeCost(key, event.target.value)} /></label>)}</div>
        <p className="mt-4 text-[9px] leading-5 text-slate-400">{t('Ini kalkulator perkiraan pribadi, bukan tagihan resmi. Nilai contoh biaya kuliah belum diverifikasi.')}</p>
      </div>
      <div className="cost-summary-card rounded-2xl bg-forest p-5 text-white sm:p-6"><span className="text-[9px] font-bold tracking-[.16em] text-white/65">{t('PERKIRAAN UNTUK 1 SEMESTER')}</span><b className="mt-2 block font-display text-3xl tracking-tight">{money(total)}</b><small className="mt-1 block text-[10px] text-white/60">{t('sekitar enam bulan · ilustrasi saja')}</small><div className="mt-6 space-y-3 border-t border-white/15 pt-4 text-[11px]"><div className="flex justify-between gap-4"><span className="text-white/70">Kuliah (angka demo)</span><b>{money(selected?.fee || 0)}</b></div><div className="flex justify-between gap-4"><span className="text-white/70">{t('Kebutuhan hidup (6 bulan)')}</span><b>{money(semesterLiving)}</b></div><div className="flex justify-between gap-4 border-t border-white/15 pt-3"><span className="text-white/70">Biaya hidup / bulan</span><b>{money(monthlyTotal)}</b></div></div></div>
    </div>
  </section>;
}

function ScholarshipFinder() {
  const [query, setQuery] = useState('');
  const [officialOnly, setOfficialOnly] = useState(false);
  const results = scholarshipItems.filter((item) => (!officialOnly || item.official) && `${item.name} ${item.kind} ${item.who} ${t(item.name)} ${t(item.kind)} ${t(item.who)}`.toLocaleLowerCase(activeLanguage === 'en' ? 'en-ID' : 'id-ID').includes(query.trim().toLocaleLowerCase(activeLanguage === 'en' ? 'en-ID' : 'id-ID')));
  return <section className="feature-section mx-auto max-w-7xl px-5 py-14 sm:px-8 lg:px-12" id="scholarships">
    <div className="feature-heading"><div><p className="eyebrow">{t('DUKUNGAN UNTUK RENCANAMU')}</p><h2 className="mt-2 font-display text-3xl font-semibold tracking-[-.06em]">{t('Cari peluang beasiswa')}<span className="text-ochre">.</span></h2><p className="mt-2 max-w-xl text-xs leading-6 text-slate-500">{t('Mulai dari program bantuan resmi, lalu telusuri bantuan kampus yang relevan.')}</p></div><span className="feature-icon">✦</span></div>
    <div className="mt-5 flex flex-wrap items-center gap-3"><label className="sr-only" htmlFor="scholarship-search">Cari beasiswa</label><input id="scholarship-search" className="field-control max-w-sm" maxLength={60} value={query} onChange={(event) => setQuery(event.target.value.slice(0,60))} placeholder={t('Cari nama atau jenis bantuan…')} /><label className="flex items-center gap-2 text-[10px] text-slate-500"><input type="checkbox" checked={officialOnly} onChange={(event) => setOfficialOnly(event.target.checked)} />{t('Tampilkan program resmi saja')}</label></div>
    <div className="mt-4 grid gap-3 md:grid-cols-2">{results.map((item) => <article className="scholarship-card rounded-2xl border border-ink/8 bg-white p-5" key={item.id}><div className="flex items-start justify-between gap-3"><div><span className={`source-status ${item.official?'verified':'demo'}`}>{item.official?t('SUMBER RESMI'):t('KATEGORI CONTOH')}</span><h3 className="mt-3 font-display text-base font-bold">{t(item.name)}</h3></div><span className="scholarship-spark">✦</span></div><p className="mt-1 text-[10px] font-semibold text-sage-dark">{t(item.kind)}</p><p className="mt-3 text-[11px] leading-6 text-slate-500">{t(item.who)}</p><p className="mt-3 text-[9px] text-slate-400">{item.official ? `${t('Sumber resmi diperiksa')} ${checkedOn()}; ${t('periksa periode terbaru.')}` : t('Program spesifik belum ditambahkan atau diverifikasi.')}</p>{item.official ? <a className="mt-3 inline-flex text-[10px] font-bold text-forest underline underline-offset-2" href={item.url} target="_blank" rel="noreferrer">{t('Buka')} {item.source} →</a> : <span className="mt-3 inline-block text-[10px] font-semibold text-slate-500">{t(item.source)}</span>}</article>)}</div>
  </section>;
}

const admissionSteps = [
  ['Kenali jurusan dan suasana', 'Catat minat, program studi, dan kota yang ingin kamu telusuri.'],
  ['Periksa jalur dan persyaratan', 'Gunakan portal penerimaan resmi untuk melihat syarat terkini.'],
  ['Siapkan dokumen secara pribadi', 'Buat checklist sendiri. Jangan unggah dokumen pribadi ke demo ini.'],
  ['Tandai jadwal yang kamu temukan', 'Masukkan tanggal dari sumber resmi; halaman ini tidak membuat tenggat otomatis.'],
  ['Daftar dan cek hasil di portal resmi', 'Ikuti instruksi penerimaan dan simpan bukti pendaftaran secara aman.'],
];

function AdmissionsTimeline({ campuses }) {
  const [completed, setCompleted] = useState({});
  const [dates, setDates] = useState({});
  const [campusId, setCampusId] = useState(campuses[0]?.id || '');
  const selectedCampus = campuses.find((campus) => String(campus.id) === String(campusId));
    const source = selectedCampus ? sourceFor(selectedCampus) : null;
  return <section className="feature-section mx-auto max-w-7xl px-5 py-14 sm:px-8 lg:px-12" id="admissions-timeline">
    <div className="feature-heading"><div><p className="eyebrow">{t('LANGKAH BERIKUTNYA')}</p><h2 className="mt-2 font-display text-3xl font-semibold tracking-[-.06em]">{t('Susun timeline pendaftaran')}<span className="text-ochre">.</span></h2><p className="mt-2 max-w-xl text-xs leading-6 text-slate-500">{t('Checklist ini membantumu merencanakan proses. Tanggal selalu kamu ambil dari sumber resmi.')}</p></div><span className="feature-icon">◷</span></div>
    <div className="timeline-panel mt-6 rounded-3xl border border-ink/8 bg-white p-5 sm:p-7"><label className="field-label max-w-sm">{t('Kampus yang sedang ditelusuri')}<select className="field-control" value={campusId} onChange={(event) => setCampusId(event.target.value)}>{campuses.map((campus) => <option key={campus.id} value={campus.id}>{campus.name}</option>)}</select></label>
      <div className="mt-6 space-y-3">{admissionSteps.map(([title, desc], index) => <article className={`timeline-step ${completed[index]?'complete':''}`} key={title}><label className="timeline-check"><input type="checkbox" checked={Boolean(completed[index])} onChange={(event) => setCompleted((current) => ({...current,[index]:event.target.checked}))} /><span>{String(index+1).padStart(2,'0')}</span></label><div className="min-w-0 flex-1"><b className="block text-xs">{t(title)}</b><p className="mt-1 text-[10px] leading-5 text-slate-500">{t(desc)}</p></div><label className="date-control"><span>{t('Tanggal rencana')}</span><input type="date" value={dates[index]||''} onChange={(event) => setDates((current) => ({...current,[index]:event.target.value}))} aria-label={`${t('Tanggal rencana')}: ${t(title)}`} /></label></article>)}</div>
      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-xl bg-paper p-4"><span className="text-[10px] text-slate-500">{t('Jadwal contoh tidak dipatok otomatis agar tidak memakai tenggat yang sudah kedaluwarsa.')}</span>{source && <a className="text-[10px] font-bold text-forest underline underline-offset-2" href={source.url} target="_blank" rel="noreferrer">Cek jadwal resmi {source.label} →</a>}</div>
    </div>
  </section>;
}

function StudentStories() {
  const stories = [
    ['Mulai dari mata pelajaran favorit', 'Aku menulis pelajaran yang paling membuatku penasaran dulu. Dari situ, pilihan jurusan terasa lebih mudah dibanding mulai dari nama kampus.', 'Cerita simulasi · Siswa kelas 12'],
    ['Bandingkan hidup di kota kampus', 'Biaya tinggal dan transportasi ternyata penting buat keluargaku. Aku catat pertanyaan untuk ditanyakan saat konsultasi sekolah.', 'Cerita simulasi · Siswa kelas 11'],
    ['Cari tahu suasana belajar', 'Aku melihat kegiatan mahasiswa dan isi mata kuliah dari situs kampus. Open house juga bisa membantu membayangkan kesehariannya.', 'Cerita simulasi · Siswa kelas 12'],
  ];
  return <section className="feature-section mx-auto max-w-7xl px-5 py-14 sm:px-8 lg:px-12" id="student-stories"><div className="feature-heading"><div><p className="eyebrow">{t('DARI SUDUT PANDANG SISWA')}</p><h2 className="mt-2 font-display text-3xl font-semibold tracking-[-.06em]">{t('Belajar dari pengalaman')}<span className="text-ochre">.</span></h2><p className="mt-2 text-xs text-slate-500">{t('Contoh cerita untuk memantik ide—bukan testimoni nyata.')}</p></div><span className="feature-icon">♡</span></div><div className="mt-5 grid gap-3 md:grid-cols-3">{stories.map(([title, text, author], index) => <article className="student-story-card rounded-2xl border border-ink/8 bg-white p-5" key={title}><span className={`story-avatar story-${index+1}`}>{['✎','⌂','✳'][index]}</span><h3 className="mt-4 font-display text-sm font-bold">{t(title)}</h3><p className="mt-2 text-[11px] leading-6 text-slate-500">“{t(text)}”</p><small className="mt-4 block text-[9px] font-semibold text-sage-dark">{t(author)}</small></article>)}</div></section>;
}

function CompareDialog({ campuses, onClose, onRemove }) {
  if (!campuses.length) return null;
  const rows = [['Bidang', (campus) => t(campus.field)], ['Kota', (campus) => campus.city], ['Biaya kuliah / semester (contoh)', (campus) => money(campus.fee)], ['Skor eksplorasi demo', (campus) => `${campus.match}% · ${t('bukan prediksi penerimaan')}`], ['Program contoh', (campus) => campus.programs.slice(0, 3).join(', ')], ['Data', () => t('Biaya dan skor belum diverifikasi')]];
  return <div className="modal-backdrop fixed inset-0 z-40 grid place-items-center p-3 sm:p-6" role="presentation" onMouseDown={(event) => {if(event.target===event.currentTarget)onClose();}}><section className="modal-card relative w-full max-w-5xl rounded-3xl bg-white p-5 shadow-2xl sm:p-7" role="dialog" aria-modal="true" aria-labelledby="compare-title"><button className="modal-close absolute right-4 top-4" type="button" onClick={onClose} aria-label={t('Tutup perbandingan')}>×</button><p className="eyebrow">{t('PERBANDINGAN BERDAMPINGAN')}</p><h2 className="mt-2 pr-8 font-display text-2xl font-bold" id="compare-title">{t('Lihat perbedaannya')}<span className="text-ochre">.</span></h2><p className="mt-1 text-[10px] text-slate-500">{t('Maksimal tiga kampus · detail biaya tetap perlu dicek ke sumber resmi.')}</p><div className="mt-5 overflow-x-auto"><table className="compare-table"><thead><tr><th>{t('Informasi')}</th>{campuses.map((campus)=><th key={campus.id}><span className="block">{campus.name}</span><button className="mt-2 text-[9px] font-semibold text-red-700" type="button" onClick={()=>onRemove(campus.id)}>{t('Hapus dari perbandingan')}</button></th>)}</tr></thead><tbody>{rows.map(([label,value])=><tr key={label}><th>{t(label)}</th>{campuses.map((campus)=><td key={campus.id}>{value(campus)}</td>)}</tr>)}</tbody></table></div></section></div>;
}

function CompareTray({ campuses, onOpen, onRemove, notice }) {
  if (!campuses.length) return null;
  return <div className="compare-tray fixed bottom-5 left-5 z-20 flex max-w-[calc(100vw-7rem)] items-center gap-3 rounded-2xl border border-ink/8 bg-white/95 p-3 shadow-xl backdrop-blur sm:bottom-7 sm:left-8"><div className="min-w-0"><b className="block text-[10px]">Perbandingan · {campuses.length}/3</b><span className="block max-w-36 truncate text-[9px] text-slate-400">{campuses.map((campus)=>campus.name.split(' ')[0]).join(' · ')}</span>{notice&&<span className="text-[9px] text-amber-700">{notice}</span>}</div>{campuses.map((campus)=><button className="compare-remove" type="button" key={campus.id} onClick={()=>onRemove(campus.id)} aria-label={`Keluarkan ${campus.name}`}>×</button>)}<button className="rounded-full bg-forest px-3 py-2 text-[9px] font-bold text-white" type="button" onClick={onOpen}>{t('Bandingkan →')}</button></div>;
}

function App() {
  const [language, setLanguage] = useState(() => {
    try { return window.localStorage.getItem('kampusku-language') === 'en' ? 'en' : 'id'; }
    catch { return 'id'; }
  });
  activeLanguage = language;
  useEffect(() => {
    document.documentElement.lang = language;
    try { window.localStorage.setItem('kampusku-language', language); } catch { /* Private browsing may block storage. */ }
  }, [language]);
  const [role, setRole] = useState('student');
  const [roleDialog, setRoleDialog] = useState(false);
  const [campuses, setCampuses] = useState(starterCampuses);
  const [savedIds, setSavedIds] = useState([]);
  const [compareIds, setCompareIds] = useState([]);
  const [compareOpen, setCompareOpen] = useState(false);
  const [compareNotice, setCompareNotice] = useState('');
  const [interestCounts, setInterestCounts] = useState({});
  const [counselorNote, setCounselorNote] = useState('');
  const [shareStatus, setShareStatus] = useState('');
  const [progressStatus, setProgressStatus] = useState({ exploration: 'in-progress', shortlist: 'not-started', requirements: 'not-started', application: 'not-started' });
  const [checkInAt, setCheckInAt] = useState('');
  const [checkInGoal, setCheckInGoal] = useState('');
  const [applicationDates, setApplicationDates] = useState({});
  const [detail, setDetail] = useState(null);
  const [field, setField] = useState('');
  const [quickField, setQuickField] = useState('');
  const [region, setRegion] = useState('');
  const [budget, setBudget] = useState('');
  const [query, setQuery] = useState('');
  const [formError, setFormError] = useState('');
  const regions = useMemo(() => [...new Set(campuses.map((campus) => campus.city))].sort(), [campuses]);
  const filtered = useMemo(() => campuses.filter((campus) => {
  const normalizedQuery = query.trim().toLocaleLowerCase(activeLanguage === 'en' ? 'en-ID' : 'id-ID');
    return (!field || campus.field === field)
      && (!quickField || campus.field === quickField)
      && (!region || campus.city === region)
      && (!budget || campus.fee <= Number(budget))
      && (!normalizedQuery || `${campus.name} ${campus.city} ${campus.field} ${t(campus.field)}`.toLocaleLowerCase(activeLanguage === 'en' ? 'en-ID' : 'id-ID').includes(normalizedQuery));
  }).sort((a, b) => b.match - a.match), [campuses, field, quickField, region, budget, query]);

  function trackInterest(targetField) {
    if (targetField) setInterestCounts((current) => ({ ...current, [targetField]: (current[targetField] || 0) + 1 }));
  }

  function clearSearchFilters() {
    setField('');
    setQuickField('');
    setRegion('');
    setBudget('');
    setQuery('');
  }

  function showCampusResults() {
    document.getElementById('campus-results')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function openCampusDetails(campus) {
    trackInterest(campus.field);
    setDetail(campus);
  }

  function toggleSave(campus) {
    setSavedIds((current) => current.includes(campus.id) ? current.filter((id) => id !== campus.id) : [...current, campus.id]);
    if (!savedIds.includes(campus.id)) trackInterest(campus.field);
  }

  function toggleCompare(campus) {
    setCompareIds((current) => {
      if (current.includes(campus.id)) {
        setCompareNotice('');
        return current.filter((id) => id !== campus.id);
      }
      if (current.length >= 3) {
        setCompareNotice('Pilih maksimal tiga kampus.');
        return current;
      }
      setCompareNotice('');
      return [...current, campus.id];
    });
  }

  async function copyShortlist() {
    const chosen = campuses.filter((campus) => savedIds.includes(campus.id));
    const content = shareText || 'Belum ada rencana untuk dibagikan.';
    try {
      await navigator.clipboard.writeText(content);
      setShareStatus(chosen.length ? 'Rencana bimbingan berhasil disalin.' : 'Rencana bimbingan berhasil disalin.');
    } catch {
      setShareStatus('Browser tidak mengizinkan salin otomatis. Pilih dan salin daftar yang tampil di bawah.');
    }
  }

  function chooseRole(nextRole) {
    setRole(nextRole);
    setRoleDialog(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function addCampus(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get('name') || '').trim().slice(0, 70);
    const city = String(data.get('city') || '').trim().slice(0, 40);
    const nextField = String(data.get('field') || '');
    const description = String(data.get('description') || '').trim().slice(0, 180);
    const sourceUrl = String(data.get('sourceUrl') || '').trim().slice(0, 300);
    const fee = Number(data.get('fee'));
    const match = Number(data.get('match'));
    let safeSource = false;
    try {
      const parsedSource = new URL(sourceUrl);
      safeSource = parsedSource.protocol === 'https:' && !parsedSource.username && !parsedSource.password
        && (parsedSource.hostname.endsWith('.ac.id') || parsedSource.hostname.endsWith('.edu') || parsedSource.hostname.endsWith('.edu.id') || parsedSource.hostname.endsWith('.go.id'));
    } catch { safeSource = false; }
    if (name.length < 2 || city.length < 2 || description.length < 8 || !fields.includes(nextField) || !Number.isFinite(fee) || fee < 0 || fee > 100000000 || !Number.isInteger(match) || match < 0 || match > 100 || !safeSource) {
      setFormError('Periksa data kampus dan gunakan tautan HTTPS dengan domain kampus (.ac.id, .edu, .edu.id, atau .go.id).');
      return;
    }
    setCampuses((current) => [...current, { id: Date.now(), name, city, field: nextField, description, fee, match, programs: ['Informasi program belum ditambahkan'], source: { label: 'Tautan sumber dari pendamping', url: sourceUrl, checked: false }, custom: true }]);
    setFormError('');
    form.reset();
  }

  function removeCampus(campusId) {
    setCampuses((current) => current.filter((campus) => campus.id !== campusId));
    setSavedIds((current) => current.filter((id) => id !== campusId));
    setCompareIds((current) => current.filter((id) => id !== campusId));
    setApplicationDates((current) => {
      const next = { ...current };
      delete next[campusId];
      return next;
    });
    setCompareNotice('');
  }

  const totalInterest = Object.values(interestCounts).reduce((sum, count) => sum + count, 0);
  const topInterests = [...fields].map((item) => [item, interestCounts[item] || 0]).sort((a, b) => b[1] - a[1]);
  const comparedCampuses = campuses.filter((campus) => compareIds.includes(campus.id));
  const savedCampuses = campuses.filter((campus) => savedIds.includes(campus.id));
  const progressLabels = { exploration: 'Eksplorasi minat', shortlist: 'Shortlist kampus', requirements: 'Cek syarat & beasiswa', application: 'Persiapan pendaftaran' };
  const progressText = Object.entries(progressLabels).map(([key, label]) => `• ${t(label)}: ${t(progressStatus[key] === 'done' ? 'Selesai' : progressStatus[key] === 'in-progress' ? 'Sedang berjalan' : 'Belum dimulai')}`).join('\n');
  const shareText = language === 'en' ? [
    'KampusKu guidance plan',
    'Anonymous session summary — do not add personal student data.',
    '', 'Progress:', progressText,
    '', 'Campus shortlist:', savedCampuses.length ? savedCampuses.map((campus) => `• ${campus.name} — ${campus.city} · ${t(campus.field)} · example cost ${money(campus.fee)}/semester`).join('\n') : 'No campuses in the shortlist yet.',
    '', 'Planned application dates:', savedCampuses.length ? savedCampuses.map((campus) => `• ${campus.name}: ${applicationDates[campus.id] || 'not set; check the official source'}`).join('\n') : 'Add a campus to the shortlist and enter dates from an official source.',
    '', `Next check-in: ${checkInAt ? new Date(checkInAt).toLocaleString('en-ID') : 'not scheduled'}`,
    `Check-in focus: ${checkInGoal.trim() || 'not set'}`,
    '', `General notes: ${counselorNote.trim() || 'none'}`,
  ].join('\n') : [
    'Rencana bimbingan KampusKu',
    'Ringkasan sesi anonim — jangan tambahkan data pribadi siswa.',
    '', 'Progres:', progressText,
    '', 'Pilihan kampus:', savedCampuses.length ? savedCampuses.map((campus) => `• ${campus.name} — ${campus.city} · ${campus.field} · biaya contoh ${money(campus.fee)}/semester`).join('\n') : 'Belum ada kampus di shortlist.',
    '', 'Tanggal pendaftaran yang direncanakan:', savedCampuses.length ? savedCampuses.map((campus) => `• ${campus.name}: ${applicationDates[campus.id] || 'belum diisi; cek jadwal resmi'}`).join('\n') : 'Tambahkan kampus ke shortlist dan isi tanggal dari sumber resmi.',
    '', `Check-in berikutnya: ${checkInAt ? new Date(checkInAt).toLocaleString('id-ID') : 'belum dijadwalkan'}`,
    `Fokus check-in: ${checkInGoal.trim() || 'belum ditentukan'}`,
    '', `Catatan umum: ${counselorNote.trim() || 'belum ada'}`,
  ].join('\n');
  const navigationItems = role === 'student'
    ? [['Feed', '#campus-feed'], ['Cocokkan', '#match-finder'], ['Biaya', '#cost-planner'], ['Beasiswa', '#scholarships'], ['Timeline', '#admissions-timeline']]
    : [['Ringkasan', '#teacher-overview'], ['Progres', '#teacher-progress'], ['Sumber resmi', '#teacher-sources'], ['Rencana bimbingan', '#teacher-plan']];
  const navigationLabel = t(role === 'student' ? 'Navigasi siswa' : 'Navigasi guru dan kesiswaan');

  return (
    <div className="min-h-screen bg-paper text-ink" id="home">
      <header className="sticky top-0 z-20 border-b border-ink/7 bg-paper/90 backdrop-blur-xl">
        <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-12">
          <Brand />
          <nav className="hidden items-center gap-5 text-[11px] font-medium text-slate-600 md:flex" aria-label={navigationLabel}>{navigationItems.map(([label, href]) => <a className="nav-link" href={href} key={href}>{t(label)}</a>)}</nav>
          <div className="flex items-center gap-2"><button className="language-toggle rounded-lg border border-ink/10 bg-white px-2.5 py-2 text-[10px] font-bold text-forest" type="button" onClick={() => setLanguage((current) => current === 'id' ? 'en' : 'id')} aria-label={language === 'id' ? 'Switch language to English' : 'Ganti bahasa ke Bahasa Indonesia'}>{language === 'id' ? 'EN' : 'ID'}</button><button className="role-toggle inline-flex items-center gap-2 rounded-xl border border-ink/10 bg-white px-3.5 py-2.5 text-[11px] font-semibold text-slate-700" type="button" onClick={() => setRoleDialog(true)}><i className="size-2 rounded-full bg-leaf" /><span className="md:hidden">{t(role === 'student' ? 'Siswa' : 'Guru')}</span><span className="hidden md:inline">{t(role === 'student' ? 'Mode siswa' : 'Mode guru / kesiswaan')}</span><span className="ml-1 text-slate-400">⌄</span></button></div>
        </div>
          <nav className="mobile-nav mx-auto flex max-w-7xl gap-1 overflow-x-auto px-5 pb-3 sm:px-8 md:hidden" aria-label={navigationLabel}>{navigationItems.map(([label, href]) => <a href={href} key={href}>{t(label)}</a>)}</nav>
      </header>

      {role === 'student' ? <>
        <main>
          <section className="hero-section mx-auto grid max-w-7xl items-center gap-9 px-5 py-11 sm:px-8 sm:py-16 lg:grid-cols-[.88fr_1.12fr] lg:gap-12 lg:px-12 lg:py-16">
            <div className="hero-copy relative z-1">
              <p className="eyebrow"><span className="mr-2 text-amber-700">✳</span>{t('LANGKAH BESAR, DIMULAI DARI SINI')}</p>
              <h1 className="mt-6 max-w-xl font-display text-[clamp(3.2rem,6.3vw,5.5rem)] font-medium leading-[.99] tracking-[-.075em]">{language === 'en' ? <>Find a campus<br />that feels <em className="font-serif font-normal text-forest">right.</em></> : <>Temukan kampus<br />yang terasa <em className="font-serif font-normal text-forest">pas.</em></>}</h1>
              <p className="mt-6 max-w-md text-sm leading-7 text-slate-500 sm:text-[15px]">{t('Cari tempat belajar yang sesuai dengan minat, rencana, dan kemampuanmu. Mulai dari rasa ingin tahu.')}</p>
              <a className="primary-button mt-7 inline-flex items-center gap-9" href="#campus-feed">{t('Jelajahi feed')} <span aria-hidden="true">↘</span></a>
              <div className="mt-8 flex items-center gap-3 text-[11px] text-slate-500"><span className="flex -space-x-2"><i className="avatar avatar-one">R</i><i className="avatar avatar-two">A</i><i className="avatar avatar-three">N</i></span>{t('Perjalananmu, pilihanmu.')}</div>
            </div>
            <HeroAssistant />
          </section>

          <CampusMatchFinder campuses={campuses} onDetails={openCampusDetails} />
          <CampusFeed campuses={campuses} savedIds={savedIds} compareIds={compareIds} onSave={toggleSave} onCompare={toggleCompare} onDetails={openCampusDetails} onBrowse={() => { clearSearchFilters(); showCampusResults(); }} />
          <CostPlanner campuses={campuses} />
          <ScholarshipFinder />
          <AdmissionsTimeline campuses={campuses} />

          <section className="mx-auto max-w-7xl border-t border-ink/8 px-5 py-16 sm:px-8 lg:px-12 lg:py-20" id="explore">
            <div className="mb-8 flex flex-wrap items-end justify-between gap-4"><div><p className="eyebrow">{t('CARI DENGAN LEBIH SPESIFIK')}</p><h2 className="mt-2 font-display text-3xl font-semibold tracking-[-.06em] sm:text-4xl">{t('Bandingkan pilihanmu')}<span className="text-ochre">.</span></h2></div><p className="text-xs text-slate-400">{filtered.length} kampus ditemukan</p></div>
            <div className="grid gap-7 lg:grid-cols-[240px_1fr] lg:gap-9">
              <aside className="filter-panel h-fit rounded-2xl border border-ink/7 bg-white p-5">
                <div className="mb-4 flex items-center gap-3"><span className="grid size-9 place-items-center rounded-xl bg-sage-light text-lg text-forest">☷</span><div><b className="block text-xs">{t('Atur pencarian')}</b><small className="mt-1 block text-[10px] text-slate-400">{t('Temukan yang paling cocok')}</small></div></div>
                <form className="space-y-3.5" onSubmit={(event) => { event.preventDefault(); showCampusResults(); }}>
                  <label className="field-label">{t('Bidang yang diminati')}<select className="field-control" value={field} onChange={(event) => setField(event.target.value)}><option value="">{t('Semua bidang')}</option>{fields.map((item) => <option key={item}>{t(item)}</option>)}</select></label>
                  <label className="field-label">{t('Lokasi kampus')}<select className="field-control" value={region} onChange={(event) => setRegion(event.target.value)}><option value="">{t('Semua lokasi')}</option>{regions.map((item) => <option key={item}>{item}</option>)}</select></label>
                  <label className="field-label">{t('Biaya per semester')}<select className="field-control" value={budget} onChange={(event) => setBudget(event.target.value)}><option value="">{t('Semua rentang')}</option><option value="5000000">{t('Hingga Rp5 juta')}</option><option value="10000000">{t('Hingga Rp10 juta')}</option><option value="15000000">{t('Hingga Rp15 juta')}</option></select></label>
                  <label className="field-label">{t('Nama kampus')}<input className="field-control" type="search" maxLength={60} value={query} onChange={(event) => setQuery(event.target.value.slice(0, 60))} placeholder={t('Contoh: teknologi')} /></label>
                  <button className="primary-button w-full justify-between" type="submit">{t('Tampilkan kampus')} <span>→</span></button>
                  <button className="w-full py-1.5 text-[10px] text-slate-400 hover:text-forest" type="button" onClick={clearSearchFilters}>{t('Hapus filter')}</button>
                </form>
                <div className="mt-4 flex gap-2.5 rounded-xl bg-sage-light p-3 text-sage-dark"><span>✦</span><p className="text-[10px] leading-relaxed"><b>Belum yakin?</b><br />{t('Tanya chatbot kampus untuk mulai mencari.')}</p></div>
              </aside>

              <div id="campus-results" className="scroll-mt-24">
                <div className="mb-5 flex flex-wrap gap-2">{['', ...fields].map((item) => <button className={`filter-chip ${quickField === item ? 'active' : ''}`} key={item || 'all'} type="button" onClick={() => { setQuickField(item); if (item) trackInterest(item); }}>{item ? t(item).split(' & ')[0] : t('Semua pilihan')}</button>)}</div>
                {filtered.length ? <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">{filtered.map((campus, index) => <CampusCard key={campus.id} campus={campus} index={index} saved={savedIds.includes(campus.id)} compared={compareIds.includes(campus.id)} onSave={toggleSave} onCompare={toggleCompare} onDetails={openCampusDetails} />)}</div> : <div className="rounded-2xl border border-dashed border-ink/15 bg-white/60 px-5 py-16 text-center"><span className="text-3xl text-sage">⌕</span><h3 className="mt-3 font-display text-lg font-bold">{t('Belum ada kampus yang cocok')}</h3><p className="mt-2 text-xs text-slate-500">Coba ubah filter atau tanya ide kepada pembantu kampus.</p><button className="mt-4 text-xs font-semibold text-forest" type="button" onClick={clearSearchFilters}>{t('Hapus semua filter →')}</button></div>}
              </div>
            </div>
          </section>

          <section className="bg-sage-light py-16 sm:py-20" id="how"><div className="mx-auto grid max-w-7xl gap-9 px-5 sm:px-8 lg:grid-cols-2 lg:gap-20 lg:px-12"><div><p className="eyebrow">{t('SINGKAT DAN MUDAH')}</p><h2 className="mt-3 font-display text-4xl font-semibold leading-tight tracking-[-.06em] sm:text-5xl">{t('Mulai dari hal')}<br />{t('yang kamu suka.')}</h2></div><div className="divide-y divide-forest/10">{[['01', 'Ceritakan minatmu', 'Pilih bidang dan lokasi yang menarik bagimu.'], ['02', 'Bandingkan pilihan', 'Lihat program, kisaran biaya, dan suasana kampus.'], ['03', 'Tanya chatbot kampus', 'Dapatkan ide awal dan pertanyaan untuk ditelusuri.']].map(([number, title, text]) => <article className="flex gap-5 py-4" key={number}><span className="font-serif text-lg italic text-ochre">{number}</span><div><b className="text-xs">{title}</b><p className="mt-1.5 text-xs text-slate-500">{text}</p></div></article>)}</div></div></section>
        </main>
        <footer className="mx-auto flex min-h-24 max-w-7xl flex-wrap items-center gap-4 px-5 py-5 sm:px-8 lg:px-12"><Brand compact /><b className="font-display text-sm">KampusKu</b><p className="text-[10px] text-slate-400">Temukan arah, satu langkah setiap saat.</p><span className="ml-auto text-[9px] text-slate-400">{t('Informasi kampus di demo ini adalah contoh.')}</span></footer>
        <ChatWidget onInterest={trackInterest} />
      </> : <main className="mx-auto max-w-7xl px-5 py-10 sm:px-8 lg:px-12" id="teacher-overview">
        <div className="flex flex-col justify-between gap-5 border-b border-ink/8 pb-7 sm:flex-row sm:items-end"><div><p className="eyebrow">{t('RUANG PENDAMPING')}</p><h1 className="mt-3 font-display text-3xl font-semibold tracking-[-.06em] sm:text-4xl">{t('Ringkasan pilihan siswa')}<span className="text-ochre">.</span></h1><p className="mt-2 text-sm text-slate-500">{t('Gunakan contoh ini untuk membantu percakapan bimbingan pendidikan.')}</p></div><button className="secondary-button self-start sm:self-auto" type="button" onClick={() => chooseRole('student')}>← Kembali ke pencarian</button></div>
        <div className="my-6 grid gap-3 sm:grid-cols-3">{[['Kampus dalam katalog', campuses.length, 'Contoh data untuk demonstrasi'], ['Kampus tersimpan siswa', savedIds.length, 'Pilihan pada sesi browser ini'], ['Minat yang tercatat', totalInterest, 'Aktivitas tanpa identitas']].map(([title, value, note]) => <article className="stat-card" key={title}><span className="text-[10px] text-slate-400">{t(title)}</span><b className="my-2 block font-display text-3xl">{value}</b><small className="text-[10px] text-slate-400">{t(note)}</small></article>)}</div>
        <div className="grid gap-4 lg:grid-cols-[1.2fr_.8fr]">
          <section className="staff-card rounded-2xl border border-ink/7 bg-white p-5 sm:p-7"><div className="flex items-start justify-between"><div><h2 className="font-display text-lg font-bold">{t('Data kampus')}</h2><p className="mt-1 text-[11px] text-slate-400">{t('Tambahkan contoh kampus ke sesi ini.')}</p></div><span className="rounded-full bg-sage-light px-3 py-1.5 text-[9px] font-bold tracking-widest text-sage-dark">{t('MODE DEMO')}</span></div>
            <form className="mt-4 space-y-3" onSubmit={addCampus}>
              <label className="field-label">{t('Nama kampus')}<input className="field-control" name="name" required minLength={2} maxLength={70} placeholder="Contoh: Universitas Nusantara" /></label>
              <div className="grid gap-3 sm:grid-cols-2"><label className="field-label">{t('Kota')}<input className="field-control" name="city" required minLength={2} maxLength={40} placeholder="Yogyakarta" /></label><label className="field-label">{t('Bidang')}<select className="field-control" name="field" required defaultValue=""><option value="" disabled>{t('Pilih bidang')}</option>{fields.map((item) => <option key={item}>{t(item)}</option>)}</select></label></div>
              <div className="grid gap-3 sm:grid-cols-2"><label className="field-label">Biaya per semester (Rp)<input className="field-control" name="fee" type="number" required min="0" max="100000000" step="100000" placeholder="7500000" /></label><label className="field-label">Skor contoh (0–100)<input className="field-control" name="match" type="number" required min="0" max="100" defaultValue="80" /></label></div>
              <label className="field-label">{t('Deskripsi singkat')}<input className="field-control" name="description" required minLength={8} maxLength={180} placeholder="Program dan keunggulan kampus" /></label>
              <label className="field-label">{t('Domain sumber kampus (HTTPS)')}<input className="field-control" name="sourceUrl" type="url" required maxLength={300} placeholder="https://kampus.ac.id" /></label>
              {formError && <p className="text-xs text-red-700" role="alert">{formError}</p>}
              <button className="primary-button w-full justify-center" type="submit">＋ Tambahkan kampus</button>
            </form>
            <div className="mt-4 divide-y divide-ink/7">{campuses.filter((campus) => campus.custom).length ? campuses.filter((campus) => campus.custom).map((campus) => <div className="flex items-center justify-between py-3" key={campus.id}><div><b className="block text-xs">{campus.name}</b><small className="mt-1 block text-[10px] text-slate-400">{campus.city} · {campus.field}</small></div><button className="remove-button" type="button" onClick={() => removeCampus(campus.id)}>{t('Hapus')}</button></div>) : <p className="py-3 text-[10px] text-slate-400">{t('Belum ada kampus tambahan di sesi ini.')}</p>}</div>
          </section>
          <section className="staff-card rounded-2xl border border-ink/7 bg-white p-5 sm:p-7"><div className="flex items-start justify-between"><div><h2 className="font-display text-lg font-bold">{t('Tren minat anonim')}</h2><p className="mt-1 text-[11px] text-slate-400">Ringkasan interaksi pada sesi perangkat ini.</p></div><span className="text-lg text-forest">↗</span></div>
            <div className="mt-6 space-y-5">{topInterests.map(([item, count]) => <div className="flex items-center gap-3" key={item}><span className="w-20 text-[10px] text-slate-500">{t(item).split(' & ')[0]}</span><span className="h-2 flex-1 overflow-hidden rounded-full bg-sage-light"><i className="block h-full rounded-full bg-leaf transition-all" style={{ width: `${totalInterest ? Math.max(4, (count / Math.max(1, ...Object.values(interestCounts))) * 100) : 0}%` }} /></span><b className="w-4 text-right text-[10px] text-slate-500">{count}</b></div>)}</div>
            {!totalInterest && <p className="mt-5 text-[10px] text-slate-400">{t('Belum ada aktivitas pencarian. Minat akan muncul saat siswa memilih bidang atau membuka detail kampus.')}</p>}
            <p className="mt-8 rounded-xl bg-paper p-4 text-[10px] leading-relaxed text-slate-500">{t('Ini bukan analitik kelompok lintas akun. Data hanya berasal dari sesi halaman ini, tanpa nama, dan hilang saat dimuat ulang. Ringkasan kelompok sekolah membutuhkan backend dengan persetujuan dan perlindungan akses.')}</p>
          </section>
        </div>
        <section className="counselor-tools mt-5 rounded-2xl border border-ink/8 bg-white p-5 sm:p-7" id="teacher-progress"><div className="flex flex-wrap items-end justify-between gap-3"><div><p className="eyebrow">PROGRES & TINDAK LANJ</p><h2 className="mt-2 font-display text-xl font-bold">Pantau langkah berikutnya<span className="text-ochre">.</span></h2><p className="mt-1 text-[10px] text-slate-400">{t('Status untuk sesi anonim yang sedang dibuka; guru dapat memperbaruinya bersama siswa.')}</p></div><span className="text-[9px] text-slate-400">{t('Tidak tersimpan setelah reload')}</span></div>
          <div className="mt-5 grid gap-5 lg:grid-cols-2"><div><b className="text-[10px]">{t('Progres bimbingan')}</b><div className="mt-3 space-y-2">{Object.entries(progressLabels).map(([key, label])=><label className="flex items-center justify-between gap-3 rounded-xl bg-paper p-3 text-[10px]" key={key}><span>{t(label)}</span><select className="field-control max-w-44" value={progressStatus[key]} onChange={(event)=>setProgressStatus((current)=>({...current,[key]:event.target.value}))}><option value="not-started">{t('Belum dimulai')}</option><option value="in-progress">{t('Sedang berjalan')}</option><option value="done">{t('Selesai')}</option></select></label>)}</div></div>
            <div><b className="text-[10px]">{t('Jadwalkan check-in')}</b><div className="mt-3 grid gap-3 sm:grid-cols-2"><label className="field-label">{t('Tanggal & waktu')}<input className="field-control" type="datetime-local" value={checkInAt} onChange={(event)=>setCheckInAt(event.target.value)} /></label><label className="field-label">{t('Fokus pertemuan')}<input className="field-control" maxLength={160} value={checkInGoal} onChange={(event)=>setCheckInGoal(event.target.value.slice(0,160))} placeholder={t('Contoh: membandingkan syarat')} /></label></div><p className="mt-2 text-[9px] leading-5 text-slate-400">{t('Jadwal hanya pengingat dalam halaman ini; belum mengirim undangan kalender.')}</p></div>
          </div>
          <div className="mt-6 border-t border-ink/7 pt-5"><div><b className="text-[10px]">{t('Tanggal pendaftaran untuk shortlist')}</b><p className="mt-1 text-[9px] text-slate-400">{t('Masukkan tanggal yang sudah diperiksa di portal resmi kampus.')}</p></div>{savedCampuses.length ? <div className="mt-3 grid gap-2 md:grid-cols-2">{savedCampuses.map((campus)=>{const source=sourceFor(campus);return <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-paper p-3" key={campus.id}><div className="min-w-0"><b className="block truncate text-[10px]">{campus.name}</b>{source&&<a className="mt-1 inline-block text-[9px] font-semibold text-forest underline" href={source.url} target="_blank" rel="noreferrer">Periksa {source.label} →</a>}</div><label className="date-control"><span>Tenggat dari sumber resmi</span><input type="date" value={applicationDates[campus.id]||''} onChange={(event)=>setApplicationDates((current)=>({...current,[campus.id]:event.target.value}))} aria-label={`Tanggal pendaftaran ${campus.name}`} /></label></div>})}</div> : <p className="mt-3 rounded-xl bg-paper p-4 text-[10px] text-slate-400">{t('Simpan kampus ke shortlist untuk menambahkan tenggat pendaftaran.')}</p>}</div>
        </section>
        <section className="counselor-tools mt-5 rounded-2xl border border-ink/8 bg-white p-5 sm:p-7" id="teacher-sources"><div><p className="eyebrow">{t('SUMBER INFORMASI')}</p><h2 className="mt-2 font-display text-xl font-bold">{t('Tautan resmi & status pemeriksaan')}<span className="text-ochre">.</span></h2><p className="mt-1 text-[10px] text-slate-400">{t('Periksa ulang jadwal, biaya, syarat, dan ketersediaan program sebelum memberi saran.')}</p></div><div className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">{campuses.map((campus)=>{const source=sourceFor(campus);return <article className="rounded-xl border border-ink/7 bg-paper p-3" key={campus.id}><b className="block text-[10px]">{campus.name}</b>{source?<><span className={`mt-2 inline-block text-[8px] font-bold ${source.checked?'text-sage-dark':'text-amber-700'}`}>{source.checked?`SUMBER RESMI · DICEK ${checkedOn().toUpperCase()}`:'TAUTAN BELUM DIVERIFIKASI'}</span><a className="mt-2 block text-[9px] font-semibold text-forest underline" href={source.url} target="_blank" rel="noreferrer">{source.label} →</a></>:<p className="mt-2 text-[9px] text-amber-700">Belum ada tautan resmi. Tambahkan dan verifikasi sebelum dipakai.</p>}</article>})}</div></section>
        <section className="counselor-tools mt-5 rounded-2xl border border-ink/8 bg-white p-5 sm:p-7" id="teacher-plan"><div className="flex flex-wrap items-end justify-between gap-3"><div><p className="eyebrow">{t('ALAT BIMBINGAN')}</p><h2 className="mt-2 font-display text-xl font-bold">{t('Shortlist & catatan pendamping')}</h2><p className="mt-1 text-[10px] text-slate-400">{t('Ringkas pilihan siswa untuk bahan diskusi.')}</p></div><span className="text-[9px] text-slate-400">{t('Sesi halaman ini saja')}</span></div>
          <div className="mt-5 grid gap-5 lg:grid-cols-2"><div><b className="text-[10px]">Kampus tersimpan ({savedCampuses.length})</b>{savedCampuses.length ? <ul className="mt-2 space-y-2">{savedCampuses.map((campus) => <li className="rounded-xl bg-paper p-3 text-[10px]" key={campus.id}><b>{campus.name}</b><span className="mt-1 block text-slate-500">{campus.city} · {campus.field} · biaya contoh {money(campus.fee)}/semester</span></li>)}</ul> : <p className="mt-2 rounded-xl bg-paper p-4 text-[10px] text-slate-400">{t('Belum ada pilihan tersimpan. Siswa bisa menekan tombol “Simpan” di feed atau daftar kampus.')}</p>}
              <p className="mt-5 text-[10px] font-bold">{t('Rencana bimbingan yang bisa dibagikan')}</p><p className="mt-1 text-[9px] leading-5 text-slate-400">{t('Mencakup progres, jadwal, shortlist, tenggat, dan catatan umum. Tinjau dulu dan hapus informasi pribadi sebelum membagikan.')}</p><textarea className="field-control mt-3 min-h-44" readOnly value={shareText} aria-label="Rencana bimbingan untuk ditinjau dan dibagikan" /><button className="primary-button mt-3" type="button" onClick={copyShortlist}>{t('Salin rencana bimbingan →')}</button>{shareStatus&&<p className="mt-2 text-[10px] text-sage-dark" role="status">{shareStatus}</p>}</div>
            <div><label className="field-label">{t('Catatan umum')}<textarea className="field-control mt-2 min-h-32 resize-y" maxLength={1000} value={counselorNote} onChange={(event)=>setCounselorNote(event.target.value.slice(0,1000))} placeholder={t('Contoh: diskusikan program studi dan biaya hidup kota…')} /></label><p className="mt-2 text-[9px] leading-5 text-slate-400">{t('Catatan tidak dikirim dan hilang saat halaman dimuat ulang. Jangan tulis nama lengkap, kontak, atau informasi sensitif siswa.')}</p></div>
          </div>
        </section>
      </main>}
      {roleDialog && <RoleDialog onClose={() => setRoleDialog(false)} onChoose={chooseRole} />}
      <DetailDialog campus={detail} onClose={() => setDetail(null)} onSave={toggleSave} saved={detail ? savedIds.includes(detail.id) : false} />
      <CompareTray campuses={comparedCampuses} notice={compareNotice} onRemove={(id)=>{setCompareIds((current)=>current.filter((item)=>item!==id));setCompareNotice('');}} onOpen={()=>setCompareOpen(true)} />
      {compareOpen&&<CompareDialog campuses={comparedCampuses} onClose={()=>setCompareOpen(false)} onRemove={(id)=>setCompareIds((current)=>current.filter((item)=>item!==id))} />}
    </div>
  );
}

export default App;
