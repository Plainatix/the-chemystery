# THE CHEMYSTERY — Agensi Investigasi Kimia Forensik

Game detektif kimia forensik edukatif interaktif (**Kasus 1: Halaman Empat Belas**).
Aplikasi web ini telah dioptimalkan khusus untuk pengalaman belajar yang seru bagi siswa dan mudah dipantau oleh guru.

---

## 🔑 Sistem Peran Akun (Guru/Admin & Siswa)

Aplikasi memiliki pemisahan peran yang tegas antara **Administrator/Guru** dan **Siswa (Investigator)**:

### 1. Akun Guru / Administrator (Khusus Pemantauan Siswa)
- **Username:** `admin`
- **Password:** `admin123`
- **Peran:** Administrator / Guru Pengawas
- **Fungsi Khusus:**
  - **Login terpisah:** Guru masuk melalui laman khusus `/admin-login.html`; setelah berhasil, Admin diarahkan ke `/admin.html`.
  - **Admin tidak memainkan game:** Panel khusus menampilkan daftar akun, status dan progres Kasus 1, skor, serta peringkat siswa.
  - **Pemantauan Real-Time:** Guru dapat melihat daftar seluruh siswa, status penyelesaian Kasus 1, skor poin, dan peringkat forensik.
  - **Detail Jejak Forensik Siswa:** Guru dapat memeriksa bukti apa saja yang sudah dikumpulkan siswa, sampel yang diuji di laboratorium, teori yang berhasil dihubungkan di papan bukti, hingga jawaban deduksi akhir.
  - **Reset Kasus Siswa:** Guru dapat mereset progres siswa tertentu jika siswa diminta mengulang tugas penyelidikan.
  - **Manajemen Akun:** Guru dapat menambahkan akun siswa baru atau menghapus akun.
  - **Ekspor Data Nilai (JSON):** Seluruh rekam jejak siswa dapat diunduh untuk arsip penilaian guru.

### 2. Akun Siswa (Investigator Kasus)
- **Username Bawaan (Pengujian):** `detektif` (Kelas `11A`)
- **Password:** `user123`
- **Peran:** Siswa / Investigator
- **Login dan pendaftaran:** Tersedia di `/akun.html`; pendaftaran meminta nama lengkap, kelas (`10A–10K`, `11A–11K`, `12A–12J`), username, kata sandi, dan konfirmasi kata sandi.
- **Penyimpanan Terpusat (MongoDB):** Seluruh akun dan progres penyelidikan siswa tersimpan di MongoDB Atlas dalam database terpisah per jenjang (`siswa_kelas_10`, `siswa_kelas_11`, `siswa_kelas_12`) serta database `admin_db` untuk akun pengawas, sehingga panel guru dapat memantau progres siswa lintas perangkat secara real-time.

---

## 💬 Transisi Dialog Visual Novel: Efek Mengetik (Typewriter)

- **Efek Mengetik Satu demi Satu:** Saat saksi (Bu Laras, Dimas, Pak Joko) atau narasi berbicara, dialog teks muncul beranimasi huruf demi huruf menyerupai mesin tik dengan jeda alami pada tanda baca.
- **Kursor Mengetik Aktif:** Dilengkapi indikator kursor emas yang berkedip selama karakter berbicara.
- **Klik untuk Mempercepat (Instant Skip):** Siswa yang membaca cepat cukup mengeklik kotak dialog sekali untuk langsung menampilkan seluruh teks dan memunculkan tombol pilihan.

---

## 🎨 Tipografi Playful & Nyaman Dibaca

Mengganti font serif kuno dengan kombinasi modern yang ramah, ekspresif, dan mudah dibaca oleh siswa maupun guru:
- **Judul & Tampilan:** `'Outfit'` (Geometris, hangat, playful namun profesional)
- **Teks Dialog & Narasi:** `'Plus Jakarta Sans'` (Sangat nyaman dan jelas dibaca di layar smartphone maupun komputer)
- **Rumus Kimia & Data Lab:** `'JetBrains Mono'` (Jelas untuk angka, formula senyawa, dan tabel periodik)
- **Pewarnaan Judul Ikonik:**
  - `<small>THE</small>` abu-abu muted
  - `CHEM` Emas Forensik (`#d8b268`)
  - `YSTERY` Krim Naskah (`#f4ede0`)

---

## 🎯 Pop-up & Modal Terpusat Sempurna (Center Screen)

Semua jendela pop-up:
- **Inventaris Bukti Forensik**
- **Papan Bukti (Evidence Board)**
- **Jurnal Investigator & Buku Kimia**
- **Petunjuk Penyelidikan**
- **Deduksi Akhir**
- **Pemeriksaan Bukti (Balik Benda 3D)**
- **Modal Login Modern Glassmorphism**

Semuanya tampil presisi di **tengah layar (center)** baik di desktop maupun mode landscape handphone, dengan animasi zoom masuk yang lembut.

---

## 📱 Mobile Landscape & PWA Ready

1. **Paksa Mode Landscape:** Jika dibuka dalam posisi vertikal (portrait) di smartphone, layar otomatis menampilkan instruksi putar perangkat dengan tombol *Layar Penuh*.
2. **Kompak Bar Atas:** Ukuran HUD dirancang nyaman dengan ruang pandang panggung yang optimal.
3. **PWA / APK:** Dilengkapi `manifest.json` berorientasi `"landscape"` dan siap dipasang ke beranda smartphone.

---

## 🚀 Cara Menjalankan

Aplikasi berjalan menggunakan server **Python Flask** yang terhubung ke **MongoDB Atlas**:

```powershell
cd "d:\Chemystery backup 2"
.\.venv\Scripts\python.exe app.py
```

Buka `http://127.0.0.1:5000` untuk landing page. `app.py` melayani seluruh halaman web (`/`, `/materi.html`, `/index.html`, `/akun.html`, `/admin-login.html`, `/admin.html`) dan endpoint API (`/api/...`) yang terhubung ke MongoDB Atlas (`siswa_kelas_10`, `siswa_kelas_11`, `siswa_kelas_12`, `admin_db`).
