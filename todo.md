# TODO — OJOL Bandung

Status implementasi dan verifikasi fitur. Dokumen teknis terkait: [`.docs/technical.md`](.docs/technical.md), [`.docs/design.md`](.docs/design.md), dan [`.docs/adr.md`](.docs/adr.md).

> **Status terakhir:** alur beranda → cerita → tantangan, editor, peta, progres, audio, dan pengalaman menjalankan tantangan sudah tersedia di kode. Pemeriksaan otomatis terakhir yang tercatat: 5 test suite / 19 tes lulus, TypeScript lulus, lint tanpa error dengan 3 warning. Uji akhir di perangkat dan APK release belum terkonfirmasi. Laporan Android 1 Desember adalah snapshot historis; lihat [`docs/android-diagnosis.md`](docs/android-diagnosis.md).

---

## Keputusan yang Harus Diambil Lebih Dulu **[Usulan]**

Beberapa tugas tidak bisa selesai tanpa keputusan ini. Targetkan selesai sebelum akhir Minggu 1.

- [x] OQ-03 Aturan sintaks: titik koma, argumen opsional, penamaan perintah (ADR-02)
- [x] OQ-04 Semantik belok dan model jalur (ADR-01)
- [x] OQ-09 Skema JSON level lengkap (ADR-08)
- [x] OQ-05 Strategi peta offline dan pustaka peta (ADR-06)
- [x] OQ-02 Definisi LOC (ADR-03)
- [x] OQ-01 Ambang bintang 1/2/3 (ADR-05)
- [x] OQ-06 Satuan batas langkah (ADR-07)
- [x] OQ-07 Cakupan: percabangan dan perulangan termasuk v1 (ADR-09)
- [x] OQ-08 Jenjang SMA kelas X; satu level per materi, total mengikuti daftar materi (ADR-09)

## Minggu 1 — Inisialisasi (WBS 1.0) · Target: arsitektur AST terkunci

- [x] **1.1** (LA) Setup proyek React Native Expo dan instal dependensi (termasuk MapLibre)
- [x] **1.2** (LA) Struktur direktori dan definisi tipe AST
  - [x] Tipe `Token`, `CallExpression`, `TrajectoryStep`
  - [x] **[Usulan]** Tipe hasil kompilasi (sukses atau error dengan `line` dan `message`)
- [x] **[Usulan]** Konfigurasi TypeScript, lint, dan runner tes (Jest)
- [x] **[Usulan]** Satu level contoh (`lvl_01`) dalam JSON sebagai data uji bersama
- [ ] Lengkapi dokumentasi sumber SRS/SDD/SPMP bila dokumen tersebut tersedia

## Minggu 2 — Lexer dan Peta (WBS 2.1, 3.1) · Target: Lexer berfungsi, peta tampil

- [x] **2.1** (CE) Implementasi `lexer.ts` (teks → token, membawa nomor baris)
  - [x] **[Usulan]** Tes unit: token valid, karakter tak dikenal, baris kosong
- [x] **3.1** (MA) Tampilkan graph jalan dan titik persimpangan dari data level dengan MapLibre
  - [ ] **[Usulan]** Validasi peta berfungsi tanpa internet pada development build (C-02)

## Minggu 3 — Parser, Animasi, Editor (WBS 2.2, 3.2, 4.1) · Target: error terdeteksi, motor bergerak, editor muncul

- [x] **2.2** (CE) Implementasi `parser.ts` (deteksi Syntax Error) dan `interpreter.ts`
  - [x] FR-05 Pesan error + nomor baris
  - [x] FR-06 AST → Trajectory Array
  - [x] FR-07 Deteksi CRASH
  - [x] FR-08 Batas langkah (batas statement)
- [x] **3.2** (MA) Implementasi animasi ikon motor antar koordinat (interpolasi) dan rotasi bearing (FR-09)
  - [ ] **[Usulan]** Verifikasi gerak dan rotasi di layar Android
- [x] **4.1** (UI) `CodeEditor.tsx` dengan syntax highlighting dasar dan penomoran baris
  - [x] FR-01, FR-02 (LOC real-time)

## Minggu 4 — Keyboard dan Penilaian (WBS 4.2, 2.3) · Target: layout aman dari keyboard, bintang berfungsi

- [x] **4.2** (UI) Keyboard handler dan modal penampil Syntax Error
  - [x] FR-03 Implementasi layout menyesuaikan keyboard dan mempertahankan panel peta
  - [ ] **[Usulan]** Verifikasi keyboard tidak menutupi peta pada emulator/perangkat
  - [ ] Verifikasi NFR-02 (tanpa UI freeze)
- [x] **2.3** (CE) Mesin penilai berbasis LOC (FR-10 sampai FR-12)
- [x] **[Usulan]** Penyimpanan progres dan draf (FR-13): bintang terbaik, status gembok, teks terakhir
- [x] Daftar tantangan dengan status progres dan bintang

## Minggu 5 — Integrasi, Pengujian, Distribusi (WBS 5.0) · Target: pengujian dan rilis APK

- [x] **[Tambahan ADR-09]** Tetapkan tata bahasa/kondisi loop, implementasikan percabangan dan perulangan pada compiler, lalu sediakan satu level per materi dengan tes unit.
- [x] **5.1** Gabungkan Editor, Kompilator, dan Peta dalam layar permainan
- [x] **[Tambahan]** Alur beranda, visual novel, dan masuk langsung ke tantangan pertama
- [x] **[Tambahan]** Thumbnail tantangan, bottom sheet interaktif, hitung mundur, dan audio
- [x] **[Tambahan]** Penyimpanan progres dan draf melalui AsyncStorage
- [ ] **5.2** Verifikasi alur lengkap di perangkat Android; tes unit bukan pengganti uji runtime
  - [x] Tes otomatis engine: 5 suite / 19 tes pada pemeriksaan terakhir yang tercatat
  - [ ] **[Usulan]** Ukur waktu kompilasi terhadap NFR-01 (≤ 100 ms)
  - [ ] **[Usulan]** Uji pada perangkat Android fisik (versi 8.0 ke atas)
  - [ ] **[Usulan]** Uji coba dengan beberapa siswa dan catat titik macet
- [ ] **5.3** Buat dan verifikasi APK release; EAS dan build lokal belum terkonfirmasi berhasil

## Risiko yang Dipantau (SPMP)

- [x] Pesan error ramah dan jelas (risiko 1)
- [ ] Verifikasi keyboard dan bottom sheet tidak menutupi peta pada perangkat (risiko 2)
- [x] Batas 50 baris / 1000 karakter diberlakukan di editor (risiko 3)
- [ ] Peta offline terbukti bekerja pada perangkat (risiko 4)

## Definisi Selesai **[Usulan]**

Sebuah tugas dianggap selesai jika:

1. Kodenya berjalan di perangkat atau emulator Android.
2. Ada tes otomatis untuk logika engine yang disentuh (lulus).
3. Kebutuhan terkait (FR/NFR) terpenuhi dan dicatat di PR.
4. Dokumen yang terdampak (`.docs/technical.md`, kontrak data) sudah diperbarui.
