# AI Context — CodePath: Ojol Edition
 
Konteks ringkas untuk asisten AI (Copilot dan lainnya) serta kontributor baru. Baca file ini sebelum mengubah kode.
 
---
 
## 1. Ringkasan
 
OJOL Bandung (CodePath: Ojol Edition) adalah game edukasi mobile yang memvisualisasikan pseudocode sebagai perjalanan driver ojol di peta Bandung. Alurnya dimulai dari beranda dan cerita visual novel, lalu masuk ke tantangan; pemain menulis kode, menjalankannya di peta, dan memperoleh bintang berdasarkan LOC. Peta, tantangan, dan media permainan dibundel lokal; jangan menyebut aplikasi sepenuhnya offline karena tautan atribusi dapat membuka layanan eksternal.
 
## 2. Sumber Kebenaran dan Prioritas
 
Urutan prioritas jika ada pertentangan:
 
1. **Kode aktual** — gunakan `src/engine/compiler/types.ts`, compiler, data tantangan, dan komponen untuk mengetahui perilaku yang benar-benar tersedia.
2. **`adr.md`** — keputusan desain dan spesifikasi pseudocode yang disepakati.
3. **`technical.md`**, `design.md`, lalu `prd.md` — dokumentasi pendukung; status implementasi di dalamnya dapat tertinggal dari kode.
 
Jika kode berbeda dari ADR, verifikasi cakupan permintaan sebelum mengubah implementasi. Jangan menganggap spesifikasi ideal sudah tersedia di aplikasi; laporkan perbedaan yang relevan.
 
## 3. Pembuat Keputusan
 
Keputusan desain dan cakupan diambil oleh pemilik proyek. Jika sebuah tugas memerlukan keputusan yang tidak ada di `adr.md`, **berhenti dan ajukan opsi** beserta dampaknya. Jangan menebak, dan jangan menerapkan hal bertanda **[Usulan]** atau **[Belum diputuskan]** tanpa konfirmasi.
 
## 4. Status Saat Ini
 
Fitur inti yang sudah ada: alur beranda/cerita/tantangan, enam data tantangan, editor, compiler, peta dan animasi motor, penilaian, progres/draf lokal, bottom sheet, countdown, musik, dialog, dan efek suara.

Verifikasi terakhir yang tercatat: `npm run check` selesai dengan 5 test suite dan 19 tes lulus, TypeScript lulus, lint tanpa error tetapi memiliki 3 warning unused-variable di compiler. Build release dan verifikasi alur lengkap di perangkat belum terkonfirmasi. Lihat [`todo.md`](../todo.md) untuk tindak lanjut.
 
## 5. Tech Stack
 
| Bagian | Teknologi |
|---|---|
| Framework | Expo SDK 58, React Native 0.88, TypeScript |
| Peta | `@maplibre/maplibre-react-native` + GeoJSON OSM lokal `src/data/maps/bandung-roads.json` (ADR-06) |
| Animasi | React Native Animated dan Reanimated |
| Media | `expo-audio`, `expo-video` |
| State | React state |
| Persistensi | AsyncStorage |
| Build | EAS Build (`.apk`, profil `apk`) atau Gradle lokal |
| Target | Android; dukungan iOS/web belum diverifikasi |
 
MapLibre memerlukan **development build**; Expo Go tidak bisa dipakai.
 
## 6. Arsitektur dan Alur Data
 
```
teks ─► Lexer ─► Token[] ─► Parser ─► AST ─┬─► Interpreter (per varian) ─► RunSummary[] ─► Animator (peta)
                                           │
                                           └─► LOC ─► Scoring (ADR-05) ─► bintang
```
 
- **Compiler Engine** (`src/engine/`) adalah TypeScript murni: tidak boleh mengimpor React, React Native, pustaka peta, atau storage.
- UI boleh mengimpor dari engine (misalnya daftar kata untuk pewarnaan sintaks), tidak sebaliknya.
- Animator hanya memutar trajectory; semua logika ada di engine.
## 7. Peta Direktori
 
```
src/
├─ app/              # Expo Router dan alur layar
├─ components/
│  ├─ audio/         # Efek suara
│  ├─ editor/        # CodeEditor.tsx, penanganan keyboard
│  ├─ game/          # GameScreen.tsx
│  ├─ home/          # Beranda
│  ├─ level/         # Daftar tantangan dan thumbnail
│  ├─ map/           # MapLibre dan animasi motor
│  └─ story/         # Visual novel
├─ data/
│  ├─ levels/        # JSON tantangan
│  └─ maps/          # bandung-roads.json
├─ engine/
│  ├─ compiler/      # types.ts, lexer.ts, parser.ts, interpreter.ts
│  └─ scoring.ts     # LOC → bintang
└─ store/progress.ts # progres dan draf (AsyncStorage)
```
 
## 8. Bahasa Pseudocode (ringkas; rinciannya di ADR-10)
 
| Jenis | Nilai |
|---|---|
| Perintah | `maju(n)`, `mundur(n)`, `belokKanan()`, `belokKiri()`, `putarBalik()` |
| Kata kunci | `jika`, `jikaTidak`, `ulang`, `selama` |
| Kondisi | `adaJalanDiDepan`, `adaJalanDiKiri`, `adaJalanDiKanan`, `diTujuan`, `belumDiTujuan` |
 
Aturan inti:
- camelCase, peka huruf besar-kecil; komentar `#`; `;` opsional di akhir statement perintah.
- Satu statement per baris. `maju`/`mundur`/`ulang` memakai bilangan bulat 1–99; perintah belok tidak memakai angka.
- Tata letak blok **ketat**: `{` di akhir baris pembuka, isi blok di baris baru, `}` sendiri di satu baris, kecuali `} jikaTidak {`.
- `()` setelah kondisi opsional. Blok kosong dilarang.
- Tidak ada di v1: else-if, `!`, `&&`, `||`, variabel, perbandingan.
- Ketersediaan per level: perintah lewat `allowed_commands`, struktur kontrol lewat `allowed_controls`.
```
selama (belumDiTujuan) {
  jika (adaJalanDiDepan) {
    maju(1)
  } jikaTidak {
    belokKanan()
  }
}
```
 
## 9. Semantik Gerak dan Kondisi (ADR-01, ADR-10)
 
- Motor selalu berada di simpul dengan bearing (derajat kompas, dinormalisasi 0–359; belok kanan = +90°).
- `maju(n)`: n kali pindah lewat ruas keluar yang paling searah bearing dalam ±45°; bearing tidak berubah. `mundur(n)`: sama untuk bearing + 180°.
- Belok mengubah bearing di tempat dan menghasilkan satu langkah `TURN`.
- Tidak ada ruas dalam toleransi → `CRASH` di simpul terakhir yang sah.
- Kondisi memakai pencarian ruas yang **sama** dengan gerakan, tidak menggerakkan motor, dan tidak menghasilkan langkah.
- Ruas yang tertutup di varian aktif dianggap tidak ada.
- Tujuan tercapai hanya jika **posisi akhir** = `goal`.
- Batas statement: 500 bawaan (`max_statements`), dihitung per varian. Jika terlampaui, trajectory parsial tetap dianimasikan, lalu E07 ditampilkan.
## 10. Penilaian dan LOC
 
- LOC = baris berisi statement perintah, pembuka blok, atau `} jikaTidak {`. Tidak dihitung: `}` sendiri, baris kosong, baris komentar.
- Dengan T = `optimal_loc`: 3★ jika LOC ≤ T; 2★ jika LOC ≤ ceil(1.5 × T); selain itu 1★. `star_thresholds` di level menimpa rumus ini.
- 0★ jika ada galat, CRASH, batas terlampaui, atau ada varian yang tidak sampai tujuan. Hanya bintang terbaik yang disimpan.
## 11. Kontrak Data
 
Sumber: `engine/compiler/types.ts`. Bentuk target menurut ADR-10:
 
```ts
type RunStatus = 'FINISHED' | 'CRASH' | 'LIMIT';
 
interface RunSummary {
  variantId: string;
  status: RunStatus;
  trajectory: TrajectoryStep[];
  finalNode: string;
  finalBearing: number;
  reachedGoal: boolean;
  crashed: boolean;
  limitLine?: number;
}
 
type CompileResult =
  | { ok: true; loc: number; success: boolean; runs: RunSummary[] }
  | { ok: false; loc: number; error: CompileError };
```
 
- Koordinat di engine selalu `[longitude, latitude]`; konversi hanya di lapisan peta.
- `geometry` pada ruas mengikuti arah `from` → `to`; ruas balik memiliki geometri terbalik sendiri.
- Kesalahan sintaks berhenti pada galat pertama. Kode galat lengkap ada di ADR-10 §10.10 dan `technical.md`.
## 12. Aturan Kerja untuk AI
 
**Lakukan**
- Baca ADR yang relevan sebelum mengubah engine.
- Jaga engine tetap murni dan setiap tahap (lexer, parser, interpreter, scoring, validator) punya tes unit sendiri.
- Setiap galat membawa nomor baris token yang melanggar dan pesan Bahasa Indonesia yang ramah.
- Ambil daftar perintah, kata kunci, dan kondisi hanya dari `types.ts`; jangan menyalinnya ke file lain.
- Pantau NFR-01: kompilasi skrip 50 baris ≤ 100 ms.
- Jalankan lint, typecheck, dan tes sebelum menyatakan tugas selesai.
- Tulis perbedaan kode dengan ADR yang ditemukan sebagai catatan, bukan perubahan diam-diam.
**Jangan**
- Jangan memakai `eval` atau `new Function` pada skrip siswa.
- Jangan menambah perintah, kata kunci, kondisi, atau sintaks di luar ADR.
- Jangan mengubah kontrak di `types.ts` tanpa ADR yang mendasarinya.
- Jangan menambah backend, akun, atau panggilan jaringan.
- Jangan menaruh penjelasan materi pelajaran di aplikasi; hanya petunjuk pemakaian dan referensi perintah.
- Jangan meninggalkan komentar ragu-ragu atau kode mati di engine.
## 13. Perintah Umum
 
Sesuaikan dengan `package.json`.
 
```bash
npm install
npx expo run:android                       # buat dan pasang development build
adb reverse tcp:8081 tcp:8081              # arahkan emulator/HP ke Metro lokal
npx expo start --dev-client --localhost    # jalankan Metro
npm run android:dev                        # siapkan reverse, Metro lokal, dan buka emulator
npm test                                   # tes unit engine
npm run check                              # lint, typecheck, dan tes berurutan
npx expo run:android --variant release     # uji build yang membundel JS sendiri
```
 
## 14. Glosarium
 
| Istilah | Arti |
|---|---|
| Simpul (node) | Persimpangan atau titik pada graf level |
| Ruas (edge) | Jalan berarah antar dua simpul, dengan bearing dan geometri |
| Bearing | Arah hadap motor dalam derajat kompas |
| Varian | Versi peta level dengan ruas tertutup berbeda; skrip harus berhasil di semua varian |
| Statement | Satu perintah atau satu struktur kontrol |
| LOC | Jumlah baris yang dihitung untuk penilaian (§10) |
| Trajectory | Daftar langkah `MOVE`/`TURN`/`CRASH` untuk animasi |
| CRASH | Motor diarahkan ke jalan yang tidak ada atau tertutup |
| LIMIT | Eksekusi dihentikan karena batas statement terlampaui |
 
## 15. Dokumen Terkait
 
`adr.md` · `technical.md` · `design.md` · `prd.md` · `todo.md` · `readme.md`
 