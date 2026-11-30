# AI Context — CodePath: Ojol Edition
 
Konteks ringkas untuk asisten AI (Copilot dan lainnya) serta kontributor baru. Baca file ini sebelum mengubah kode.
 
---
 
## 1. Ringkasan
 
CodePath: Ojol Edition adalah game pemrograman berbasis teks yang memvisualisasikan eksekusi pseudocode sebagai perjalanan ojek di peta nyata Bandung, untuk melatih siswa SMA kelas X memahami urutan, percabangan, dan perulangan melalui umpan balik visual langsung. Aplikasi Android, 100% offline. Hasil dinilai 0–3 bintang berdasarkan jumlah baris kode (LOC).
 
## 2. Sumber Kebenaran dan Prioritas
 
Urutan prioritas jika ada pertentangan:
 
1. **`adr.md`** — keputusan final. ADR-10 adalah spesifikasi bahasa dan struktur kontrol v1.
2. **`engine/compiler/types.ts`** — kontrak data dan daftar kata (`COMMAND_NAMES`, `KEYWORDS`, `CONDITIONS`).
3. `technical.md` → `design.md` → `prd.md`.
Catatan status: `technical.md`, `design.md`, dan `prd.md` **belum diselaraskan** dengan ADR-10. Jika isinya bertentangan dengan ADR-10 (misalnya nama `belok_kanan`, pesan "lupa titik koma", atau sintaks `lain {`), ikuti ADR-10.
 
Jika kode bertentangan dengan ADR, **ADR yang benar**: laporkan perbedaannya dan perbaiki kode, jangan mengubah ADR.
 
## 3. Pembuat Keputusan
 
Keputusan desain dan cakupan diambil oleh pemilik proyek. Jika sebuah tugas memerlukan keputusan yang tidak ada di `adr.md`, **berhenti dan ajukan opsi** beserta dampaknya. Jangan menebak, dan jangan menerapkan hal bertanda **[Usulan]** atau **[Belum diputuskan]** tanpa konfirmasi.
 
## 4. Status Saat Ini
 
Sudah ada: fondasi compiler (lexer, parser, interpreter dengan `jika`, `jikaTidak`, `ulang`, `selama`, dan kondisi), fixture level, editor, peta/animasi, penilaian LOC, progres lokal, daftar level, dan development build Android.
 
Diketahui **belum sesuai ADR-10** (pekerjaan berikutnya):
 
| Area | Celah |
|---|---|
| Parser | rentang `ulang` 1–99 belum dicek; dua statement sebaris bisa lolos jika yang kedua diawali kata kunci; tata letak blok belum ketat (`{` di baris lain, isi blok sebaris, `jikaTidak` terpisah dari `}`); blok kosong diterima; `()` setelah kondisi belum diterima; `allowed_controls` belum dicek; E03/E04 dipakai untuk galat yang bukan tanda kurung; nomor baris E08 memakai baris awal statement; petunjuk huruf besar-kecil terlalu luas |
| Lexer | belum ada petunjuk untuk kata kunci/kondisi yang salah kapital |
| Interpreter | belum ada `belumDiTujuan`, varian peta, dan trajectory parsial untuk E07; logika pencarian ruas masih ganda |
| Types | belum ada `allowed_controls`, `variants`, `RunStatus`, kontrak hasil per varian, dan kode E11–E15 |
| Validator level (E10) | belum terlihat; wajib menurut ADR-01 dan ADR-10 |
| Editor | pewarnaan belum mencakup kata kunci dan kondisi; `autoCapitalize`/`autoCorrect` belum dimatikan |
| Progres | status gembok harus dihitung dari bintang (level pertama selalu terbuka; level berikutnya terbuka jika level sebelumnya ≥ 1★), bukan disimpan sebagai `unlocked`; jika `store/progress.ts` masih menyimpan `unlocked`, hapus dan ganti dengan fungsi penghitung |
| Lingkungan | lint gagal di `use-color-scheme.web.ts` |lint gagal di `use-color-scheme.web.ts` |
| Verifikasi | alur utama belum diuji di emulator/perangkat |
 
## 5. Tech Stack
 
| Bagian | Teknologi |
|---|---|
| Framework | React Native (Expo), TypeScript |
| Peta | `@maplibre/maplibre-react-native` + GeoJSON OSM lokal `src/data/maps/bandung-roads.json` (ADR-06) |
| Animasi | Reanimated |
| State | React state |
| Persistensi | AsyncStorage |
| Build | EAS Build (`.apk`), profil `preview` |
| Platform | Android ≥ 8.0 |
 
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
├─ components/
│  ├─ editor/        # CodeEditor.tsx, penanganan keyboard
│  ├─ game/          # GameScreen.tsx
│  ├─ level/         # daftar level dan status gembok
│  └─ map/           # MapLibre dan animasi motor
├─ data/
│  ├─ levels/        # JSON level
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
 