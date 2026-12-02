# OJOL Bandung — CodePath: Ojol Edition

Game edukasi mobile untuk belajar logika pemrograman lewat perjalanan driver ojol di Bandung. Pemain menyusun pseudocode, menjalankannya, lalu melihat motor mengikuti rute pada peta jalan yang dibundel bersama aplikasi.

> **Status:** fitur inti sudah diimplementasikan. APK rilis dan uji akhir di perangkat masih perlu diverifikasi.

---

## Cara Kerja

1. Pemain membuka beranda, lalu memilih **Mulai perjalanan**.
2. Cerita Kang Asep disampaikan dalam visual novel dengan video dan dialog bersuara.
3. Setelah cerita, pemain langsung masuk ke tantangan pertama. Tantangan lain dipilih dari daftar tantangan.
4. Pemain menyusun pseudocode di editor pada bottom sheet, lalu menekan **Jalankan motor**.
5. Motor mengikuti rute di peta. Jika tiba di tujuan, pemain mendapat **1–3 bintang** berdasarkan jumlah baris kode; gagal atau menabrak mendapat 0.

## Contoh Skrip

```
maju(2)
belokKanan()
maju(1)
```

Nama perintah peka huruf besar-kecil dan perintah yang tersedia berbeda untuk tiap tantangan (`allowed_commands`). Struktur kontrol yang diizinkan juga bergantung pada data tantangan. Detail sintaks ada di [`.docs/technical.md`](.docs/technical.md) dan [`.docs/adr.md`](.docs/adr.md).

## Fitur

- Beranda dengan peta, tombol mulai, dan keluar; visual novel dengan video loop dan empat dialog bersuara
- Musik latar berbeda untuk beranda, cerita, daftar tantangan, dan permainan
- Editor pseudocode dengan nomor baris, penyorotan sintaks, LOC, dan penanda baris error
- Compiler mini (Lexer → Parser → Interpreter), termasuk perintah gerak, kondisi, percabangan, dan perulangan
- Peta Bandung berbasis GeoJSON lokal, animasi motor, deteksi tabrakan, dan batas eksekusi
- Bintang 1–3, progres dan draf lokal; tantangan terkunci terbuka seiring progres
- Bottom sheet yang dapat ditarik, penyesuaian saat keyboard muncul, dan transisi hitung mundur 5 detik saat tantangan dibuka
- Efek audio pop, tabrakan, tiga bintang, dan hitung mundur
- Thumbnail 16:9 pada kartu tantangan; foto tersedia untuk tantangan 1–4, tantangan 5–6 masih memakai placeholder

## Tech Stack

| Bagian | Teknologi |
|---|---|
| Framework | React Native 0.88, Expo SDK 58, TypeScript |
| Navigasi | Expo Router |
| Peta | MapLibre React Native + GeoJSON OpenStreetMap lokal |
| Animasi | React Native Animated, Reanimated |
| Audio/video | `expo-audio`, `expo-video` |
| State dan penyimpanan | React state, AsyncStorage |
| Build | EAS Build atau Gradle lokal |
| Target utama | Android; dukungan iOS/web belum diverifikasi |

## Arsitektur Singkat

```
Home → Visual Novel → Tantangan
                           │
UI (editor, bottom sheet, peta, audio)
                           │
Compiler Engine (Lexer → Parser → Interpreter → Scoring)
                           │
React state + AsyncStorage
```

Mesin kompilator tidak bergantung pada UI sehingga mudah diuji tersendiri. Detail ada di [dokumentasi teknis](.docs/technical.md).

## Struktur Proyek

```
src/
├─ app/                    # Expo Router entry point dan alur layar
├─ components/
│  ├─ audio/               # Efek suara bersama
│  ├─ editor/              # CodeEditor
│  ├─ game/                # GameScreen dan bottom sheet
│  ├─ home/                # Beranda
│  ├─ level/               # Daftar tantangan dan thumbnail
│  ├─ map/                 # MapLibre dan peta web
│  └─ story/               # Visual novel
├─ data/levels/            # Enam definisi tantangan JSON
├─ data/maps/              # GeoJSON jalan Bandung
├─ engine/compiler/        # Lexer, parser, interpreter, tipe
└─ store/progress.ts       # Progres dan draf AsyncStorage
assets/audio/              # Musik latar, dialog, dan efek
assets/videos/             # Video cerita
docs/                      # Diagnosis Android dan ringkasan graf jalan
.docs/                     # PRD, desain, teknis, ADR, konteks AI
```

## Memulai

**Prasyarat:** Node.js, npm, JDK 17 dan Android SDK untuk build lokal. Akun Expo diperlukan untuk EAS Build. MapLibre dan modul native lain memerlukan development build; Expo Go tidak cukup.

```bash
npm ci
npm start
npx expo run:android    # build dan jalankan aplikasi Android lokal
npm run check           # lint, typecheck, dan tes
```

Membuat APK dengan EAS:

```powershell
npx eas-cli@latest build --platform android --profile apk
```

Profil `apk` sudah didefinisikan di [`eas.json`](eas.json). Build lokal release dapat dijalankan dari PowerShell:

```powershell
Push-Location .\android
.\gradlew.bat :app:assembleRelease
Pop-Location
```

APK lokal keluaran Gradle berada di `android/app/build/outputs/apk/release/app-release.apk`. Konfigurasi Gradle saat ini menggunakan debug keystore untuk varian release; APK tersebut untuk pengujian/pengumpulan internal, bukan publikasi Play Store. Belum ada hasil build APK release final yang diverifikasi.

## Dokumentasi

| Dokumen | Isi |
|---|---|
| [`todo.md`](todo.md) | Status implementasi, verifikasi, dan pekerjaan tersisa |
| [`docs/android-diagnosis.md`](docs/android-diagnosis.md) | Snapshot diagnosis build/debug Android tanggal 1 Desember 2026 |
| [`docs/graph-summary.md`](docs/graph-summary.md) | Ringkasan graf jalan Bandung |
| [`.docs/prd.md`](.docs/prd.md) | Kebutuhan dan cakupan produk |
| [`.docs/design.md`](.docs/design.md) | Desain UI/UX yang diselaraskan dengan aplikasi |
| [`.docs/technical.md`](.docs/technical.md) | Arsitektur dan bahasa pseudocode |
| [`.docs/adr.md`](.docs/adr.md) | Keputusan arsitektur |
| [`.docs/ai_context.md`](.docs/ai_context.md) | Status dan konteks untuk kontributor/asisten AI |

## Tim

| Peran | Tanggung jawab |
|---|---|
| Project Manager & Lead Architect | Kontrak data AST dan rute GeoJSON, tinjauan Parser |
| Compiler Engine Developer | Lexer, Parser, Interpreter |
| Map & Animation Developer | Peta dan animasi motor |
| UI & Text Editor Developer | Editor teks dan penanganan keyboard |

Penyusun dokumen: Ananta Syawal Utama / Tim CodePath.

## Status dan pekerjaan tersisa

Perintah `npm run check` menjalankan lint, TypeScript, dan tes. Pemeriksaan terakhir: lint tanpa error (3 warning lama di compiler), typecheck lulus, dan 5 test suite / 19 tes lulus. Uji perangkat akhir dan pembuatan APK release masih perlu diselesaikan; lihat [`todo.md`](todo.md).

## Lisensi

Belum ditentukan.
