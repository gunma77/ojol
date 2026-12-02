# Technical — CodePath: Ojol Edition
 
Dokumentasi teknis aplikasi OJOL Bandung. Spesifikasi pseudocode dan keputusan compiler dirujuk dari `adr.md` (ADR-01–ADR-10); bagian status implementasi menggambarkan kode yang ada saat ini.
 
> Jika dokumen ini bertentangan dengan `adr.md`, yang berlaku adalah `adr.md`. **[Usulan]** = belum diputuskan pemilik proyek; jangan diimplementasikan tanpa konfirmasi.
 
---
 
## 1. Gambaran Sistem
 
Arsitektur **client-side** tanpa backend aplikasi. Peta, data tantangan, dan media yang digunakan permainan dibundel bersama aplikasi; alur permainan tidak memerlukan layanan backend. Tautan atribusi OpenStreetMap dapat membuka layanan eksternal.
 
```
┌───────────────────── Presentation Layer ─────────────────────┐
│ Beranda · Visual novel · Peta · Editor · Bottom sheet · Modal│
└───────────────┬──────────────────────────────▲───────────────┘
                │ skrip (string) + LevelData   │ CompileResult
┌───────────────▼──────────────────────────────┴───────────────┐
│ Compiler Engine Layer (TypeScript murni)                     │
│ Validator · Lexer → Parser → Interpreter (per varian) · LOC  │
│ · Scoring                                                    │
└───────────────┬──────────────────────────────▲───────────────┘
                │ simpan/muat                  │
┌───────────────▼──────────────────────────────┴───────────────┐
│ State & Persistence Layer (React state, AsyncStorage)         │
└──────────────────────────────────────────────────────────────┘
```
 
## 2. Teknologi
 
| Bagian | Pilihan | Catatan |
|---|---|---|
| Framework | Expo SDK 58, React Native 0.88, TypeScript | |
| Peta | `@maplibre/maplibre-react-native` | GeoJSON OSM lokal, tanpa ubin jaringan (ADR-06) |
| Animasi | React Native Animated, Reanimated | Transisi UI dan gerak motor |
| State | React state | Skrip aktif, pilihan level, status UI |
| Penyimpanan | AsyncStorage | Draf skrip dan progres |
| Audio/video | `expo-audio`, `expo-video` | Musik, dialog, efek suara, dan video cerita |
| Build | EAS Build (`.apk`, profil `apk`) atau Gradle lokal | |
| Platform | Fokus utama Android | MapLibre memerlukan development build; Expo Go tidak bisa dipakai. iOS/web belum diverifikasi |
 
## 3. Struktur Direktori
 
```
src/
├─ app/              # Entry point Expo Router dan alur halaman
├─ components/
│  ├─ audio/          # Efek suara bersama
│  ├─ editor/         # CodeEditor.tsx + manajemen keyboard
│  ├─ game/           # GameScreen.tsx dan bottom sheet
│  ├─ home/           # Beranda
│  ├─ level/          # Daftar tantangan dan thumbnail
│  ├─ map/            # Peta dan animasi motor
│  └─ story/          # Visual novel
├─ data/
│  ├─ levels/         # Enam definisi tantangan JSON
│  └─ maps/           # bandung-roads.json (ADR-06)
├─ engine/
│  ├─ compiler/       # types.ts, lexer.ts, parser.ts, interpreter.ts
│  └─ scoring.ts      # LOC → bintang
└─ store/progress.ts  # Progres dan draf melalui AsyncStorage
```
 
Aturan ketergantungan:
- `engine/*` tidak boleh mengimpor React, React Native, pustaka peta, atau storage.
- UI boleh mengimpor dari engine, termasuk `COMMAND_NAMES`, `KEYWORDS`, dan `CONDITIONS` untuk pewarnaan sintaks.
- Daftar perintah, kata kunci, dan kondisi hanya didefinisikan di `engine/compiler/types.ts`.

Alur produk: beranda → cerita visual novel → tantangan pertama. Tantangan berikutnya dipilih dari daftar tantangan. Musik latar dan efek suara dipilih sesuai konteks layar; media disimpan di `assets/audio/` dan `assets/videos/`.

## 4. Pipeline Kompilator
 
Urutan satu kali "Kompilasi & Jalankan":
 
1. Validasi level (sekali saat level dimuat; lihat §6.3).
2. Batas input: lebih dari 50 baris atau 1000 karakter → E09.
3. Lexer → Parser. Galat pertama menghentikan proses → `ok: false`.
4. Hitung LOC (§5.4).
5. Interpreter dijalankan **sekali untuk setiap varian** (§6.2).
6. Scoring (§8).
### 4.1 Lexer
 
Membaca karakter satu per satu, membuang spasi, tab, `\r`, dan komentar (`#` sampai akhir baris), lalu mengelompokkan sisanya menjadi token bernomor baris.
 
| Jenis token | Isi |
|---|---|
| `IDENTIFIER` | Nama yang bukan kata kunci atau kondisi (termasuk nama perintah) |
| `KEYWORD` | `jika`, `jikaTidak`, `ulang`, `selama` |
| `CONDITION` | `adaJalanDiDepan`, `adaJalanDiKiri`, `adaJalanDiKanan`, `diTujuan`, `belumDiTujuan` |
| `NUMBER` | Deret digit |
| `PUNCTUATION` | `(`, `)`, `;` |
| `LBRACE` / `RBRACE` | `{` / `}` |
| `NEWLINE` | Batas baris; dipertahankan karena tata bahasa berbasis baris |
| `EOF` | Akhir masukan |
 
Contoh `maju(3);` → `IDENTIFIER maju`, `PUNCTUATION (`, `NUMBER 3`, `PUNCTUATION )`, `PUNCTUATION ;`, `NEWLINE`.
 
Karakter lain menghasilkan E01. Petunjuk khusus:
- Nama yang cocok dengan perintah, kata kunci, atau kondisi setelah diubah ke huruf kecil (`Maju`, `Jika`) → petunjuk "maksudmu `maju`?".
- `!`, `&` atau `|` → E01 dengan petunjuk bahwa operator logika belum tersedia.
- Angka yang langsung diikuti huruf (`3a`) → E06.
### 4.2 Parser
 
Memvalidasi tata bahasa (§5) dan membentuk AST. Pemeriksaan:
- perintah dikenal dan ada di `allowed_commands` (E02);
- struktur kontrol ada di `allowed_controls` (E11);
- tanda kurung (E03/E04, **hanya** untuk `(` dan `)`);
- argumen `maju`/`mundur`/`ulang` berupa bilangan bulat 1–99, perintah belok tanpa argumen (E06);
- satu statement per baris (E08);
- keseimbangan blok (E12), kondisi (E13), tata letak blok dan posisi kata kunci (E14), blok kosong (E15).
Parser berhenti pada kesalahan pertama. Nomor baris galat adalah baris token yang melanggar.
 
### 4.3 Interpreter
 
Menelusuri AST untuk satu varian dengan status `{ nodeId, bearing, statementsExecuted }`.
- Perintah gerak dan belok mengikuti ADR-01 (§6.1).
- Kondisi dievaluasi tanpa menggerakkan motor (§5.3).
- Satu fungsi pencarian ruas (`findEdge(targetBearing)`) dipakai bersama oleh gerakan dan kondisi, dan mengabaikan ruas yang tertutup pada varian aktif.
- `CRASH` menghentikan varian dengan `status: 'CRASH'`.
- Melewati batas statement (§5.5) menghentikan varian dengan `status: 'LIMIT'`, tetapi trajectory yang sudah terbentuk tetap dikembalikan.
- Pemeriksaan `allowed_commands`/`allowed_controls` dilakukan parser, bukan interpreter.
### 4.4 Katalog Galat
 
| Kode | Tahap | Kondisi | Pesan |
|---|---|---|---|
| E01 | Lexer | Karakter tidak dikenal | "Baris {n}: karakter '{c}' tidak dikenali." |
| E02 | Parser | Perintah tidak dikenal atau tidak diizinkan di level | "Baris {n}: perintah '{x}' belum tersedia di level ini." (+ petunjuk huruf besar-kecil bila cocok) |
| E03 | Parser | `(` hilang | "Baris {n}: setelah '{x}' perlu tanda '('." |
| E04 | Parser | `)` hilang | "Baris {n}: tanda ')' belum ditutup." |
| E05 | — | Dicadangkan (dulu titik koma); tidak dipakai | — |
| E06 | Lexer/Parser | Argumen hilang, bukan bilangan bulat, di luar 1–99, atau ada pada perintah belok | "Baris {n}: isi '{x}( )' dengan angka 1–99." / "Baris {n}: perintah '{x}' tidak memakai angka." |
| E07 | Interpreter | Batas statement terlampaui | "Baris {n}: programmu berjalan terlalu lama. Ada perulangan yang tidak berhenti?" |
| E08 | Parser | Lebih dari satu statement per baris | "Baris {n}: satu perintah saja untuk setiap baris." |
| E09 | Pra-proses | Batas input terlampaui | "Skrip dibatasi hingga 50 baris / 1000 karakter." |
| E10 | Validator | Data level tidak valid | Pesan menunjuk simpul, ruas, atau kolom yang tidak valid |
| E11 | Parser | Struktur kontrol tidak diizinkan di level | "Baris {n}: '{x}' belum tersedia di level ini." |
| E12 | Parser | Blok tidak ditutup, atau `}` berlebih | "Baris {n}: blok yang dibuka di sini belum ditutup dengan '}'." |
| E13 | Parser | Kondisi hilang atau tidak dikenal | "Baris {n}: kondisi '{x}' tidak dikenali. Contoh: adaJalanDiDepan." |
| E14 | Parser | Tata letak blok salah, atau kata kunci di tempat yang salah | "Baris {n}: tulis isi blok di baris baru setelah '{'." |
| E15 | Parser | Blok kosong | "Baris {n}: blok ini belum berisi perintah." |
 
E07 tidak menghasilkan `ok: false`; galat ini dilaporkan lewat `status: 'LIMIT'` dan `limitLine` (§7).
 
## 5. Spesifikasi Bahasa Pseudocode (ADR-02, ADR-03, ADR-04, ADR-10)
 
### 5.1 Kosakata
 
| Jenis | Nilai |
|---|---|
| Perintah | `maju(n)`, `mundur(n)`, `belokKanan()`, `belokKiri()`, `putarBalik()` |
| Kata kunci | `jika`, `jikaTidak`, `ulang`, `selama` |
| Kondisi | `adaJalanDiDepan`, `adaJalanDiKiri`, `adaJalanDiKanan`, `diTujuan`, `belumDiTujuan` |
 
Semua nama camelCase dan peka huruf besar-kecil. Kata kunci dan kondisi dicadangkan.
 
### 5.2 Tata bahasa
 
```
program     := { statement }
statement   := simple | ifStmt | repeatStmt | whileStmt
simple      := call [ ";" ] END
call        := COMMAND "(" [ NUMBER ] ")"
ifStmt      := "jika" "(" condition ")" "{" NEWLINE
                 block
               "}" [ "jikaTidak" "{" NEWLINE
                 block
               "}" ] END
repeatStmt  := "ulang" "(" NUMBER ")" "{" NEWLINE
                 block
               "}" END
whileStmt   := "selama" "(" condition ")" "{" NEWLINE
                 block
               "}" END
block       := statement { statement }        # minimal satu statement
condition   := CONDITION [ "(" ")" ]
END         := NEWLINE | EOF
```
 
Aturan:
- `{` wajib menjadi token terakhir di baris pembuka blok; isi blok dimulai di baris berikutnya.
- `}` berdiri sendiri di satu baris, kecuali `} jikaTidak {` yang wajib satu baris.
- Satu baris berisi paling banyak satu statement atau satu pembuka/penutup blok.
- `;` hanya boleh di akhir statement perintah.
- `maju(n)`, `mundur(n)`, `ulang(n)`: bilangan bulat 1–99. Perintah belok tidak menerima argumen.
- `()` setelah kondisi opsional.
- Blok boleh bersarang; blok kosong adalah kesalahan.
- Baris kosong dan komentar boleh di mana saja; indentasi tidak bermakna.
- Tidak ada di v1: else-if, `!`, `&&`, `||`, variabel, perbandingan.
Contoh:
 
```
# ikuti jalan sampai tujuan
selama (belumDiTujuan) {
  jika (adaJalanDiDepan) {
    maju(1)
  } jikaTidak {
    belokKanan()
  }
}
```
 
Contoh tidak valid:
 
| Skrip | Galat |
|---|---|
| `maju()` | E06 |
| `belokKanan(2)` | E06 |
| `maju(1) belokKanan()` | E08 |
| `maju(1) ulang(2) {` | E08 |
| `ulang(4) { maju(1) }` | E14 |
| `{` di baris setelah `ulang(4)` | E14 |
| `}` lalu `jikaTidak {` di baris berikutnya | E14 |
| `ulang(0) {` | E06 |
| `ulang(3) {` langsung diikuti `}` | E15 |
| `jika (adaJalan) {` | E13 |
| `Maju(3)` | E02 + petunjuk "maksudmu `maju`?" |
 
### 5.3 Semantik kondisi
 
| Kondisi | Benar jika |
|---|---|
| `adaJalanDiDepan` | Ada ruas keluar yang tidak tertutup dalam ±45° dari bearing |
| `adaJalanDiKiri` | Sama, untuk bearing − 90° |
| `adaJalanDiKanan` | Sama, untuk bearing + 90° |
| `diTujuan` | Simpul saat ini = `goal` |
| `belumDiTujuan` | Kebalikan `diTujuan` |
 
Kondisi tidak menggerakkan motor, tidak mengubah bearing, dan tidak menghasilkan `TrajectoryStep`. `selama` mengevaluasi kondisi sebelum setiap iterasi.
 
### 5.4 LOC (ADR-03, ADR-10)
 
| Baris | Dihitung |
|---|---|
| Statement perintah | Ya |
| Pembuka blok (`jika … {`, `ulang(n) {`, `selama … {`) | Ya |
| `} jikaTidak {` | Ya |
| `}` sendiri | Tidak |
| Baris kosong, baris hanya komentar | Tidak |
 
Contoh di §5.2 → LOC 5. LOC dihitung juga saat skrip memiliki galat sintaks, untuk ditampilkan di editor.
 
### 5.5 Penghitungan statement (ADR-07, ADR-10)
 
- Setiap statement yang dieksekusi dihitung 1, termasuk `jika`, `ulang`, dan `selama` saat dimasuki.
- Setiap iterasi `ulang`/`selama` menambah 1, ditambah statement di dalam bloknya.
- `maju(n)` dihitung 1 berapa pun nilai n.
- Batas bawaan 500, dapat ditimpa `max_statements`; berlaku per varian.
## 6. Model Dunia dan Level
 
### 6.1 Gerak (ADR-01)
 
- Motor selalu berada di simpul dengan bearing: derajat kompas, dinormalisasi ke 0–359, belok kanan = +90°.
- `maju(n)`: n kali memilih ruas keluar yang paling searah bearing dalam ±45°, lalu pindah ke ujungnya. Bearing tidak berubah.
- `mundur(n)`: sama, untuk bearing + 180°. Bearing tidak berubah.
- `belokKanan()` +90°, `belokKiri()` −90°, `putarBalik()` +180°; posisi tetap; satu langkah `TURN`.
- Tidak ada ruas dalam toleransi → satu langkah `CRASH` di simpul terakhir yang sah.
- Tujuan tercapai hanya jika posisi akhir saat skrip selesai = `goal`.
### 6.2 Skema level v1 (ADR-08, ADR-10)
 
```json
{
  "level_id": "lvl_02",
  "title": "Jalan Mungkin Macet",
  "mission": "Antar penumpang ke stasiun. Hati-hati, jalan utama kadang ditutup.",
  "start_label": "Alun-Alun",
  "goal_label": "Stasiun",
  "allowed_commands": ["maju", "belokKanan", "belokKiri"],
  "allowed_controls": ["jika"],
  "optimal_loc": 6,
  "star_thresholds": { "three": 6, "two": 9 },
  "max_statements": 500,
  "start": { "node": "A", "bearing": 90 },
  "goal": "D",
  "nodes": { "A": [107.6070, -6.9215], "B": [107.6085, -6.9218] },
  "edges": [
    {
      "from": "A",
      "to": "B",
      "bearing": 90,
      "name": "Jl. Contoh",
      "geometry": [[107.6070, -6.9215], [107.6085, -6.9218]]
    }
  ],
  "variants": [
    { "id": "lancar", "closed": [] },
    { "id": "macet", "closed": [["B", "C"]] }
  ]
}
```
 
Isi contoh di atas hanya ilustrasi format, bukan data level final.
 
| Kolom | Wajib | Keterangan |
|---|---|---|
| `level_id`, `title` | Ya | |
| `mission`, `start_label`, `goal_label` | Ya | Teks untuk siswa |
| `allowed_commands` | Ya | Subset `COMMAND_NAMES` |
| `allowed_controls` | Tidak | Subset dari `jika`, `ulang`, `selama`; bawaan `[]` |
| `optimal_loc` | Ya | T untuk ADR-05; diturunkan dari solusi acuan |
| `star_thresholds` | Tidak | `{ three, two }` = LOC maksimum untuk 3★ dan 2★ |
| `max_statements` | Tidak | Bawaan 500 |
| `start` | Ya | `{ node, bearing }` |
| `goal` | Ya | Id simpul |
| `nodes` | Ya | `{ id: [longitude, latitude] }` |
| `edges` | Ya | Ruas berarah `{ from, to, bearing, name?, geometry? }`; jalan dua arah ditulis sebagai dua ruas |
| `variants` | Tidak | Paling banyak 2; bawaan satu varian `"utama"` tanpa ruas tertutup |
 
- `geometry` mengikuti arah `from` → `to`. Ruas balik memiliki geometri terbalik sendiri.
- `closed` berisi ruas berarah `[from, to]`; untuk menutup dua arah, tulis keduanya.
### 6.3 Validasi level (E10)
 
Dijalankan saat level dimuat, dan sebagai tes otomatis untuk setiap file di `data/levels/`.
- `start.node`, `goal`, serta setiap `from`/`to` ada di `nodes`.
- Untuk setiap simpul dan setiap bearing yang bisa dicapai (bearing awal + kelipatan 90°), paling banyak satu ruas keluar dalam ±45°.
- `allowed_commands` dan `allowed_controls` hanya berisi nilai yang dikenal.
- `variants` paling banyak 2, `id` unik, dan setiap ruas pada `closed` ada di `edges`.
- `optimal_loc` ≥ 1; jika ada `star_thresholds`, `three` ≤ `two`.
- **[Usulan]** Titik pertama dan terakhir `geometry` berdekatan dengan koordinat `from` dan `to`.
### 6.4 Level v1 (ADR-10)
 
| Level | Materi | `allowed_controls` | Varian | Syarat desain |
|---|---|---|---|---|
| `lvl_01` | Sekuensial | `[]` | 1 | Urutan perintah menentukan hasil |
| `lvl_02` | Percabangan | `["jika"]` | 2 | Tidak ada skrip tanpa `jika` yang lolos di kedua varian |
| `lvl_03` | Perulangan | `["jika", "ulang", "selama"]` | 1 | Solusi acuan tanpa perulangan berada di atas ambang 2★ |
 
## 7. Kontrak Data
 
Sumber kode: `engine/compiler/types.ts`. Bentuk di bawah adalah target ADR-10. Perubahan terhadap kode saat ini ditandai `// baru`.
 
```ts
export const COMMAND_NAMES = ['maju', 'mundur', 'belokKanan', 'belokKiri', 'putarBalik'] as const;
export const KEYWORDS = ['jika', 'jikaTidak', 'ulang', 'selama'] as const;
export const CONDITIONS = [
  'adaJalanDiDepan', 'adaJalanDiKiri', 'adaJalanDiKanan', 'diTujuan',
  'belumDiTujuan',                                   // baru
] as const;
export const CONTROL_NAMES = ['jika', 'ulang', 'selama'] as const;   // baru
 
interface Token {
  type: 'IDENTIFIER' | 'NUMBER' | 'PUNCTUATION' | 'NEWLINE'
      | 'LBRACE' | 'RBRACE' | 'KEYWORD' | 'CONDITION' | 'EOF';
  value: string;
  line: number;
}
 
// AST
type Statement = CallExpression | IfStatement | RepeatStatement | WhileStatement;
interface CallExpression  { type: 'CallExpression'; name: CommandName; arguments: number[]; line: number }
interface IfStatement     { type: 'IfStatement'; condition: Condition; consequent: Statement[]; alternate?: Statement[]; line: number }
interface RepeatStatement { type: 'RepeatStatement'; count: number; body: Statement[]; line: number }
interface WhileStatement  { type: 'WhileStatement'; condition: Condition; body: Statement[]; line: number }
interface Program         { type: 'Program'; body: Statement[] }
 
// Trajectory
interface TrajectoryStep {
  stepIndex: number;
  action: 'MOVE' | 'TURN' | 'CRASH';
  coordinate: [number, number];        // [longitude, latitude], simpul setelah langkah
  geometry?: [number, number][];       // untuk MOVE: geometri ruas yang dilalui
  bearing: number;
  nodeId: string;
  line: number;                        // baris skrip asal langkah
}
 
// Hasil
type RunStatus = 'FINISHED' | 'CRASH' | 'LIMIT';   // baru
 
interface RunSummary {
  variantId: string;                   // baru
  status: RunStatus;                   // baru
  trajectory: TrajectoryStep[];
  finalNode: string;
  finalBearing: number;
  reachedGoal: boolean;                // status === 'FINISHED' && finalNode === goal
  crashed: boolean;                    // status === 'CRASH'
  limitLine?: number;                  // baru; terisi jika status === 'LIMIT'
}
 
type CompileErrorCode =
  | 'E01' | 'E02' | 'E03' | 'E04' | 'E06' | 'E07' | 'E08' | 'E09' | 'E10'
  | 'E11' | 'E12' | 'E13' | 'E14' | 'E15';         // E11–E15 baru
 
interface CompileError { code: CompileErrorCode; line: number; message: string }
 
type CompileResult =                                // bentuk baru: per varian
  | { ok: true; loc: number; success: boolean; runs: RunSummary[] }
  | { ok: false; loc: number; error: CompileError };
```
 
- `success` = semua `runs` memiliki `reachedGoal === true`.
- `LevelData` mendapat `allowed_controls?: ControlName[]` dan `variants?: { id: string; closed: [string, string][] }[]`.
- Koordinat di engine selalu `[longitude, latitude]` (urutan GeoJSON). Pustaka peta React Native umumnya memakai `{ latitude, longitude }`; konversi dilakukan hanya di lapisan peta.
## 8. Penilaian (ADR-05)
 
Dengan `T = optimal_loc`:
 
| Bintang | Syarat |
|---|---|
| 3 | `success` dan LOC ≤ `star_thresholds.three` (bawaan T) |
| 2 | `success` dan LOC ≤ `star_thresholds.two` (bawaan ceil(1.5 × T)) |
| 1 | `success`, LOC lebih dari itu |
| 0 | galat sintaks, atau ada varian dengan status `CRASH`/`LIMIT`/tidak sampai tujuan |
 
- Hanya bintang terbaik yang disimpan; percobaan gagal tidak menurunkan bintang.
- LOC < T tetap 3★ dan dicatat sebagai sinyal bahwa `optimal_loc` perlu ditinjau.
## 9. Peta dan Animasi
 
- Peta menggambar jalan dari `src/data/maps/bandung-roads.json`, lalu menumpuk rute level, simpul, label `start_label`/`goal_label`, dan motor. Atribusi © OpenStreetMap contributors (ODbL 1.0) tampil di peta. Tidak ada permintaan jaringan saat runtime.
- Ruas yang tertutup di salah satu varian ditandai sebelum dijalankan (penanda "rawan macet").
- Animator hanya memutar `runs[i].trajectory`; tidak menjalankan logika kompilator.
  - `MOVE`: interpolasi sepanjang `geometry` (atau garis lurus antar simpul jika tidak ada) dengan Reanimated.
  - `TURN`: rotasi ikon ke `bearing` baru (FR-09).
  - `CRASH`: motor berhenti dan diberi penanda.
- Varian diputar berurutan dengan label varian; animasi berhenti pada varian pertama yang gagal, lalu modal hasil menyebut varian tersebut.
- `LIMIT`: trajectory parsial diputar, lalu modal E07 dengan `limitLine`.
- Durasi animasi dibatasi: setelah sejumlah langkah, kecepatan dinaikkan otomatis. Nilainya ditetapkan saat implementasi.
## 10. State dan Persistensi
 
| Kunci | Isi |
|---|---|
| `codepath/progress` | `{ [levelId]: { stars: 0–3 } }` |
| `codepath/draft/{levelId}` | String skrip terakhir (FR-13) |
 
- Sesuaikan nama kunci dengan implementasi `store/progress.ts` yang sudah ada.
- Status gembok diturunkan: level pertama selalu terbuka; level ke-k terbuka jika level ke-(k−1) memiliki ≥ 1★. Menyimpan `unlocked` secara terpisah berisiko tidak sinkron.
- Kegagalan baca/tulis ditampilkan kepada pengguna, tidak diabaikan.
## 11. Editor dan Keyboard
 
- `TextInput multiline` dengan `autoCapitalize="none"`, `autoCorrect={false}`, `spellCheck={false}`, dan font monospace.
- Overlay pewarnaan sintaks berbasis Regex. Pola dibangun dari `COMMAND_NAMES`, `KEYWORDS`, dan `CONDITIONS` yang diimpor dari engine, ditambah angka, tanda baca, kurung kurawal, dan komentar.
- Font, ukuran, dan padding overlay harus identik dengan teks; uji pada beberapa ukuran layar.
- Penomoran baris sinkron dengan scroll; LOC (§5.4) diperbarui saat mengetik.
- Petunjuk perintah di `GameScreen.tsx` hanya menampilkan isi `allowed_commands` dan `allowed_controls` level aktif.
- `KeyboardAvoidingView` dengan `adjustResize` di Android: peta mengecil dan tetap terlihat (FR-03, C-03).
- Batas 50 baris / 1000 karakter; sisa kuota ditampilkan saat mendekati batas.
- Galat sintaks ditampilkan dalam modal dengan nomor baris; baris yang salah disorot setelah modal ditutup.
## 12. Performa dan Batas
 
| Batas | Nilai | Sumber |
|---|---|---|
| Waktu kompilasi teks → hasil siap (semua varian) | ≤ 100 ms | NFR-01 |
| UI tidak macet saat fokus keyboard berubah | Tanpa freeze | NFR-02 |
| Argumen `maju`/`mundur`/`ulang` | Bilangan bulat 1–99 | ADR-07, ADR-10 |
| Maksimum statement per varian | 500 bawaan; dapat ditimpa per level | ADR-07 |
| Panjang skrip | 50 baris / 1000 karakter | SPMP |
| Jumlah varian | ≤ 2 | ADR-10 |
 
## 13. Pengujian
 
Strategi SPMP: black-box testing, ditambah tes unit untuk seluruh engine.
 
| Lapisan | Contoh tes |
|---|---|
| Lexer | `maju(3);` → 6 token; komentar dibuang; `Jika` → petunjuk; `@` → E01 |
| Parser | Setiap baris tabel "contoh tidak valid" §5.2 menghasilkan kode galat yang tepat; contoh valid menghasilkan AST yang benar; `()` setelah kondisi diterima; `allowed_controls` ditegakkan |
| LOC | Tabel §5.4, termasuk blok bersarang dan `} jikaTidak {` |
| Interpreter | `maju(3)` → 3 `MOVE`; keluar jalur → `CRASH`; tiap kondisi benar/salah; ruas tertutup memengaruhi kondisi dan gerakan |
| Batas statement | Loop tanpa henti → `status: 'LIMIT'` dengan trajectory parsial dan `limitLine` |
| Varian | Skrip yang sama memberi hasil berbeda per varian; `success` hanya jika semua sampai |
| Validator | Setiap aturan §6.3 punya kasus gagal; semua file di `data/levels/` lulus |
| Desain level | `lvl_02`: solusi tanpa `jika` gagal di salah satu varian. `lvl_03`: solusi tanpa perulangan di bawah 3★ |
| Penilai | Tabel LOC → bintang, termasuk `star_thresholds` |
| Progres | Level pertama terbuka; gembok berikutnya mengikuti bintang; bintang terbaik dan draf tersimpan |
| Performa | Skrip 50 baris pada 2 varian ≤ 100 ms |
| Integrasi | Ketik → jalankan → animasi → modal hasil, di perangkat |
| Uji pengguna | Beberapa siswa mencoba; catat titik macet dan pesan yang membingungkan |
 
Kasus black-box awal: teks kosong, hanya spasi, karakter acak, kurung tak seimbang, kurung kurawal tak seimbang, angka sangat besar, huruf kapital (`Maju(3)`), dua perintah dalam satu baris, isi blok sebaris, blok kosong, 51 baris.
 
## 14. Build dan Distribusi
 
- Profil EAS `apk` menghasilkan APK untuk distribusi internal: `npx eas-cli@latest build --platform android --profile apk`.
- Build lokal: dari direktori `android/`, jalankan `.\gradlew.bat :app:assembleRelease`; hasil berada di `android/app/build/outputs/apk/release/app-release.apk`.
- Konfigurasi signing release saat ini menggunakan debug keystore. Jangan gunakan APK tersebut untuk publikasi Play Store; siapkan signing rilis tersendiri sebelum publikasi.
- Minimum Android 8.0.
- Pengembangan memakai development build (`npx expo run:android`). Jika emulator meminta bundel dari alamat lama, jalankan `adb reverse tcp:8081 tcp:8081` dan `npx expo start --dev-client --localhost`.
- Build APK release dan uji runtime pada perangkat belum terkonfirmasi. Laporan di `docs/android-diagnosis.md` hanya mencatat snapshot build debug tanggal 1 Desember 2026.
## 15. Keputusan Arsitektur Utama
 
| Keputusan | Alasan | ADR |
|---|---|---|
| Engine kompilator sebagai TypeScript murni | Mudah diuji, bebas dari UI | — |
| Semua pemrosesan di perangkat | Offline-first, hasil instan | ADR-06 |
| Editor teks menggantikan editor blok | Revisi v2.0: melatih penulisan kode sebenarnya | — |
| Penilaian berbasis LOC, satu statement per baris | Mendorong kode ringkas; LOC tidak bisa dimanipulasi | ADR-03, ADR-05 |
| Trajectory Array sebagai perantara | Memisahkan logika dari animasi | — |
| Varian peta untuk percabangan | Membuat `jika` benar-benar diperlukan | ADR-10 |
| Trajectory parsial saat batas terlampaui | Siswa melihat akibat perulangan tanpa henti | ADR-10 |
 