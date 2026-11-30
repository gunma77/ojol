# ADR — CodePath: Ojol Edition
 
Catatan keputusan arsitektur dan desain. ADR-01–08 diterima pada **10 November 2026**; ADR-09 diterima pada **18 November 2026**; ADR-10 diterima pada **1 Desember 2026**. Setiap ADR memuat konteks, opsi yang dipertimbangkan, keputusan, dan konsekuensi.
 
> Kode `OQ-xx` merujuk ke pertanyaan terbuka di `prd.md`. Nilai angka yang bertanda **(awal)** adalah titik mulai yang perlu diuji, bukan hasil perhitungan.
 
| ADR | Judul | Menyelesaikan |
|---|---|---|
| ADR-01 | Semantik belok dan tujuan tercapai | OQ-04 |
| ADR-02 | Aturan sintaks | OQ-03 |
| ADR-03 | Definisi LOC | OQ-02 |
| ADR-04 | Perintah dasar | OQ-03 (sebagian) |
| ADR-05 | Ambang bintang | OQ-01 |
| ADR-06 | Peta offline | OQ-05 |
| ADR-07 | Batas eksekusi | OQ-06 |
| ADR-08 | Skema data level | OQ-09 |
| ADR-09 | Cakupan struktur kontrol dan jumlah level per materi | OQ-07, sebagian OQ-08 |
| ADR-10 | Urutan materi, sintaks struktur kontrol, dan varian peta v1 | Konsekuensi terbuka ADR-09 |
 
---
 
## ADR-01 — Semantik belok dan tujuan tercapai
 
**Konteks.** SRS dan SDD hanya menyebut `belok_kanan` tanpa menjelaskan artinya, padahal ini menentukan model jalur dan kapan terjadi CRASH.
 
**Opsi.**
- A. Putar di tempat; `maju` memilih jalan paling searah (dalam toleransi sudut).
- B. Pilih jalan keluar terdekat di sisi kanan arah hadap.
- C. Belok sambil berpindah satu ruas.
**Keputusan.** Opsi A.
- Motor selalu berada di sebuah simpul dengan `bearing` tertentu.
- `belokKanan()` = bearing +90°, `belokKiri()` = −90°, `putarBalik()` = +180°, tanpa mengubah posisi.
- `maju(n)` memilih ruas keluar yang paling searah dengan bearing; `mundur(n)` memilih yang paling searah dengan bearing + 180° dan tidak mengubah bearing.
- Jika tidak ada ruas dalam toleransi sudut (awal: ±45°), hasilnya `CRASH` di simpul terakhir yang sah.
- Tujuan tercapai jika **posisi akhir saat skrip selesai** sama dengan simpul tujuan.
**Konsekuensi.**
- Belok menghasilkan satu langkah `TURN`; rotasi kompas animasi (FR-09) mengikuti bearing.
- Level harus divalidasi: untuk tiap simpul dan tiap bearing yang bisa dicapai (bearing awal ditambah kelipatan 90°), tidak boleh ada dua ruas dalam toleransi yang sama.
- Melewati tujuan di tengah jalan tidak cukup.
---
 
## ADR-02 — Aturan sintaks
 
**Konteks.** Dokumen sumber memakai contoh `maju(3);` dengan nama `belok_kanan`, dan menyebut "lupa titik koma" sebagai kesalahan.
 
**Opsi.** Titik koma wajib atau opsional; argumen `maju` opsional (bawaan 1) atau wajib; penamaan snake_case atau camelCase.
 
**Keputusan.**
- Titik koma **opsional**.
- `maju(n)` dan `mundur(n)` **selalu memakai angka** (bilangan bulat positif).
- Instruksi yang hanya mengganti arah di tempat **tidak memakai angka**.
- Penamaan **camelCase**.
- Bahasa **peka huruf besar-kecil**; komentar memakai `#`.
**Konsekuensi.**
- Pesan "lupa titik koma" di SPMP tidak berlaku; diganti pesan untuk kurung, angka, dan perintah tak dikenal.
- `allowed_commands` di JSON level memakai camelCase.
- `maju()` tanpa angka dan `belokKanan(2)` menjadi kesalahan sintaks.
- Salah huruf besar-kecil (`Maju`) menghasilkan pesan petunjuk, bukan diterima diam-diam.
---
 
## ADR-03 — Definisi LOC
 
**Konteks.** SDD memecah teks berdasarkan `;` atau `\n`, yang bisa memberi hitungan berbeda untuk skrip yang sama. Dengan titik koma opsional, ketidakjelasan ini bertambah.
 
**Opsi.**
- A. Banyak statement sebaris; LOC = jumlah statement.
- B. Banyak statement sebaris; LOC = jumlah baris.
- C. Satu statement per baris; LOC = baris berisi statement.
**Keputusan.** Opsi C.
- Statement berakhir di baris baru; `;` hanya penutup opsional di akhir baris.
- Dua statement dalam satu baris menghasilkan kesalahan ramah.
- LOC = jumlah baris yang berisi statement; baris kosong dan komentar tidak dihitung.
**Konsekuensi.** LOC sama dengan yang terlihat di editor, tidak bisa dimanipulasi, dan parser lebih sederhana. Gaya menulis menjadi lebih terbatas. Aturan LOC untuk baris blok struktur kontrol ditetapkan di ADR-10.
 
---
 
## ADR-04 — Perintah dasar
 
**Konteks.** Dokumen sumber hanya menyebut `maju` dan `belok_kanan`.
 
**Keputusan.** Perintah dasar: `maju(n)`, `mundur(n)`, `belokKanan()`, `belokKiri()`, `putarBalik()`. Ketersediaannya dibatasi per level lewat `allowed_commands`.
 
**Konsekuensi.** Level awal dapat hanya mengizinkan sebagian perintah dasar. Struktur kontrol v1 ditetapkan terpisah di ADR-09 dan ADR-10 dan tidak menjadi anggota `allowed_commands`.
 
---
 
## ADR-05 — Ambang bintang
 
**Konteks.** SRS mendefinisikan bintang 1–3, SDD hanya 0, 2, dan 3. Batas "boros" dan "menengah" belum terukur.
 
**Opsi.**
- A. Rumus tunggal 1,5 × T untuk semua level (T = `optimal_loc`).
- B. Selisih tetap T + 2.
- C. Batas per level di JSON, dengan rumus A sebagai bawaan.
**Keputusan.** Opsi C.
- Level dapat memuat `star_thresholds: { "three": ..., "two": ... }`.
- Bawaan jika kosong: 3★ jika LOC ≤ T; 2★ jika LOC ≤ ceil(1,5 × T); selain itu 1★.
- 1–3 bintang hanya untuk percobaan yang berhasil; error, CRASH, atau tidak sampai tujuan = 0★ dan tidak mengurangi bintang yang sudah ada.
- Bintang yang disimpan per level adalah **bintang terbaik**.
- LOC di bawah T tetap 3★ dan dicatat sebagai sinyal bahwa `optimal_loc` perlu ditinjau.
**Konsekuensi.** Skema level mendapat kolom opsional baru. Perbedaan SRS dan SDD mengenai bintang 1 selesai.
 
---
 
## ADR-06 — Peta Bandung offline berbasis OpenStreetMap
 
**Konteks.** SRS mewajibkan aplikasi berfungsi 100% offline. Peta perlu menunjukkan bentuk jalan Bandung yang nyata dan rute level harus mengikuti geometri jalan, bukan garis skematik.
 
**Keputusan.** MapLibre React Native merender GeoJSON jalan OpenStreetMap yang dibundel bersama aplikasi. Extract mencakup koridor level di pusat Bandung; tidak ada permintaan tile atau jaringan saat runtime. Graph level menggunakan geometri jalan yang sama untuk menggambar rute dan menggerakkan kendaraan.
 
**Konsekuensi.**
- Aplikasi tidak memerlukan API key atau koneksi internet untuk membuka peta.
- Data extract dibatasi ke wilayah gameplay, bukan seluruh Kota Bandung; perubahan peta perlu memperbarui aset GeoJSON dan graph level.
- Cantumkan tautan atribusi © OpenStreetMap contributors dan lisensi ODbL 1.0 pada layar peta.
- Data tersedia di `src/data/maps/bandung-roads.json`; sumbernya OpenStreetMap API, bbox `107.602,-6.927,107.615,-6.915`.
- MapLibre Native memerlukan development build; Expo Go tidak menyediakan modul tersebut.
---
 
## ADR-07 — Batas eksekusi
 
**Konteks.** FR-08 menyebut "100 langkah eksekusi" tanpa jelas apa yang dihitung. Dua hal berbeda perlu dibatasi: besar argumen `maju(n)` dan jumlah pernyataan yang dijalankan interpreter.
 
**Opsi.**
- A. Satu batas 100 langkah di peta.
- B. Dua batas terpisah.
- C. Tunda sampai OQ-07.
**Keputusan.** Opsi B.
- Argumen `n` hanya boleh 1–99; di luar itu menjadi kesalahan sintaks.
- Jumlah pernyataan yang dieksekusi dibatasi (awal: 500, dapat diatur per level lewat `max_statements`); melebihinya menghentikan eksekusi.
**Konsekuensi.** Dengan perulangan dalam cakupan v1 (ADR-09), batas 500 statement menjadi guard eksekusi yang relevan dan perlu diuji. Cara menghitung statement di dalam struktur kontrol ditetapkan di ADR-10.
 
---
 
## ADR-08 — Skema data level
 
**Konteks.** Engine, peta, dan animator membutuhkan kontrak level yang sama.
 
**Keputusan.** Gunakan skema usulan pada `technical.md` Bagian 6.2:
- `level_id`, `title`, `allowed_commands`, `optimal_loc`, `start`, `goal`, `nodes`, dan `edges`.
- Koordinat simpul memakai `[longitude, latitude]`; `start` memuat `node` dan `bearing`.
- `edges` adalah ruas berarah `{ from, to, bearing }`; arah balik harus dinyatakan sebagai ruas tersendiri.
- `star_thresholds` dan `max_statements` bersifat opsional.
- Nama perintah pada `allowed_commands` mengikuti camelCase ADR-02.
**Konsekuensi.** Engine memakai graph level yang sama dengan GeoJSON yang digambar MapLibre. Level divalidasi sebelum dijalankan; arah jalan harus ditulis eksplisit. Kolom opsional `allowed_controls` dan `variants` ditambahkan oleh ADR-10.
 
---
 
## ADR-09 — Cakupan struktur kontrol dan jumlah level per materi
 
**Konteks.** OQ-07 menanyakan apakah percabangan/perulangan masuk v1, sedangkan OQ-08 juga meminta jenjang dan jumlah level awal. Pada 18 November 2026, pengguna menetapkan struktur kontrol masuk v1, jenjang SMA kelas X, dan satu level per materi.
 
**Keputusan.**
- v1 mencakup percabangan dan perulangan.
- Setiap materi pembelajaran memiliki satu level, termasuk materi percabangan dan perulangan.
- Jenjang pengguna adalah siswa SMA kelas X.
**Konsekuensi.**
- Lexer, parser, AST, interpreter, batas eksekusi, dan tes perlu diperluas sebelum distribusi v1.
- Sintaks final, kondisi/sensor yang tersedia, perilaku loop, dan daftar materi dirumuskan di ADR-10.
- Jumlah level akhir mengikuti daftar materi; `lvl_01` saat ini tetap menjadi fixture awal.
---
 
## ADR-10 — Urutan materi, sintaks struktur kontrol, dan varian peta v1
 
**Status.** Diterima 1 Desember 2026; direvisi pada hari yang sama setelah diselaraskan dengan kode engine (`types.ts`, `lexer.ts`, `parser.ts`, `interpreter.ts`). Pembuat keputusan: pemilik proyek.
 
**Konteks.** ADR-09 memasukkan percabangan dan perulangan ke v1, tetapi menyisakan sintaks final, kondisi, perilaku loop, aturan LOC untuk blok, dan daftar materi. Engine sudah mengimplementasikan `jika`, `jikaTidak`, `ulang`, `selama`, dan empat kondisi, tetapi belum memiliki pembatasan per level, varian peta, dan aturan tata letak blok. Ada dua masalah desain:
 
1. Sebuah level harus membuat konsepnya **diperlukan**, bukan sekadar boleh dipakai.
2. Jika peta selalu sama dan terlihat penuh, siswa tahu hasil setiap kondisi sebelum menulis kode, sehingga `jika` tidak pernah diperlukan.
**Opsi yang dipertimbangkan dan pilihannya.**
 
| Pertanyaan | Opsi | Dipilih |
|---|---|---|
| Urutan materi | sekuensial → percabangan → perulangan; atau perulangan lebih dulu | sekuensial → percabangan → perulangan |
| Pola "sampai tujuan" | kondisi `belumDiTujuan`; operator `!`; dibiarkan | `belumDiTujuan` |
| Membuat percabangan diperlukan | varian peta; kondisi acak; tanpa mekanisme | 2 varian peta (minimal) |
| Perilaku saat batas statement terlampaui | animasi sampai titik berhenti; langsung modal error | animasi sampai titik berhenti |
| Tata letak blok | ketat (berbasis baris); longgar dengan LOC per statement | ketat |
| Sintaks yang sudah ada di kode | dipertahankan; diganti sesuai draf awal | dipertahankan |
 
### 10.1 Materi dan level v1
 
| Level | Materi | Konsep yang harus diperlukan | `allowed_controls` | Varian |
|---|---|---|---|---|
| `lvl_01` | Sekuensial | Urutan perintah menentukan hasil | `[]` | 1 |
| `lvl_02` | Percabangan | Bereaksi terhadap kondisi jalan | `["jika"]` | 2 |
| `lvl_03` | Perulangan | Mengenali dan meringkas pola berulang | `["jika", "ulang", "selama"]` | 1 |
 
- v1 berisi tepat tiga level dengan urutan di atas; gembok dibuka berurutan.
- Materi bersifat kumulatif: level perulangan tetap boleh memakai percabangan.
- `lvl_02`: tidak boleh ada skrip tanpa `jika` yang sampai tujuan di kedua varian.
- `lvl_03`: rute berpola, sehingga 3★ hanya tercapai dengan perulangan. `optimal_loc` diturunkan dari solusi acuan yang memakai perulangan, dan solusi acuan tanpa perulangan harus berada di atas ambang 2★ (ADR-05).
### 10.2 Kata kunci dan kondisi
 
| Jenis | Nilai |
|---|---|
| Perintah (ADR-04) | `maju`, `mundur`, `belokKanan`, `belokKiri`, `putarBalik` |
| Kata kunci | `jika`, `jikaTidak`, `ulang`, `selama` |
| Kondisi | `adaJalanDiDepan`, `adaJalanDiKiri`, `adaJalanDiKanan`, `diTujuan`, `belumDiTujuan` |
 
- Semua nama camelCase dan peka huruf besar-kecil (ADR-02). Kata kunci dan kondisi dicadangkan.
- Daftar ini adalah satu-satunya sumber kebenaran dan berada di `engine/compiler/types.ts` (`COMMAND_NAMES`, `KEYWORDS`, `CONDITIONS`). Editor mengimpor daftar yang sama untuk pewarnaan sintaks.
### 10.3 Tata bahasa (tata letak ketat)
 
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
 
Aturan tata letak:
- `{` wajib menjadi token terakhir di baris pembuka blok.
- Isi blok selalu dimulai di baris berikutnya; `ulang(4) { maju(1) }` dalam satu baris adalah kesalahan.
- `}` berdiri sendiri di satu baris, kecuali bentuk `} jikaTidak {` yang wajib berada dalam satu baris.
- Satu baris berisi paling banyak satu statement atau satu pembuka/penutup blok (ADR-03).
- `;` hanya boleh di akhir statement perintah, tidak pada baris `{`/`}`.
- `ulang(n)` memakai bilangan bulat 1–99, sama dengan argumen gerak (ADR-07).
- `()` setelah kondisi opsional: `jika (adaJalanDiDepan)` sama dengan `jika (adaJalanDiDepan())`.
- Blok boleh bersarang. Blok kosong adalah kesalahan.
- Baris kosong dan komentar `#` boleh di mana saja. Indentasi tidak bermakna bagi parser.
- Tidak masuk v1: `jikaTidak jika` (else-if), operator `!`/`&&`/`||`, variabel, dan perbandingan.
Contoh valid:
 
```
# lvl_02: jalan lurus mungkin ditutup
maju(2)
jika (adaJalanDiDepan) {
  maju(2)
} jikaTidak {
  belokKanan()
  maju(1)
}
 
# lvl_03: ikuti jalan sampai tujuan
selama (belumDiTujuan) {
  jika (adaJalanDiDepan) {
    maju(1)
  } jikaTidak {
    belokKanan()
  }
}
```
 
### 10.4 Semantik kondisi
 
Semua kondisi dibaca dari posisi dan bearing motor saat itu, tidak menggerakkan motor, tidak mengubah bearing, dan tidak menghasilkan `TrajectoryStep`.
 
| Kondisi | Benar jika |
|---|---|
| `adaJalanDiDepan` | Ada ruas keluar yang tidak tertutup dalam ±45° dari bearing |
| `adaJalanDiKiri` | Sama, untuk bearing − 90° |
| `adaJalanDiKanan` | Sama, untuk bearing + 90° |
| `diTujuan` | Simpul saat ini = `goal` |
| `belumDiTujuan` | Kebalikan `diTujuan` |
 
- Pencarian ruas untuk kondisi dan untuk `maju`/`mundur` memakai **satu fungsi yang sama** (misalnya `findEdge(targetBearing)`), sehingga keduanya selalu konsisten.
- Ruas yang tertutup pada varian aktif dianggap tidak ada, baik bagi kondisi maupun gerakan: `maju` ke ruas tertutup menghasilkan `CRASH`.
- `selama` mengevaluasi kondisi sebelum setiap iterasi dan berhenti saat kondisi salah, saat CRASH, atau saat batas statement terlampaui. Tidak ada perilaku berhenti otomatis di persimpangan.
### 10.5 LOC untuk struktur kontrol
 
Melanjutkan ADR-03:
 
| Baris | Dihitung |
|---|---|
| Statement perintah (`maju(1)`) | Ya |
| Pembuka blok (`jika (...) {`, `ulang(4) {`, `selama (...) {`) | Ya |
| `} jikaTidak {` | Ya |
| `}` yang berdiri sendiri | Tidak |
| Baris kosong dan baris yang hanya berisi komentar | Tidak |
 
Contoh 10.3 bagian pertama → LOC 6 (`maju(2)`, `jika … {`, `maju(2)`, `} jikaTidak {`, `belokKanan()`, `maju(1)`).
Contoh bagian kedua → LOC 5 (`selama … {`, `jika … {`, `maju(1)`, `} jikaTidak {`, `belokKanan()`).
 
### 10.6 Penghitungan statement (batas ADR-07)
 
Mengikuti perilaku interpreter saat ini:
- Setiap statement yang dieksekusi dihitung 1, termasuk `jika`, `ulang`, dan `selama` saat dimasuki.
- Setiap iterasi `ulang` atau `selama` menambah 1, ditambah statement di dalam bloknya.
- `maju(n)` dihitung 1 berapa pun nilai n.
- Batas berlaku per varian.
### 10.7 Perilaku saat batas terlampaui
 
- Eksekusi berhenti, tetapi trajectory yang sudah terbentuk **tetap dikembalikan** dan dianimasikan sampai titik berhenti.
- Setelah animasi, ditampilkan pesan batas terlampaui (E07) dengan nomor baris statement yang melewati batas.
- Hasilnya 0★, sama seperti CRASH.
- Karena trajectory parsial bisa panjang, animator wajib membatasi durasi (misalnya mempercepat otomatis setelah sejumlah langkah); nilainya ditentukan saat implementasi.
### 10.8 Pembatasan per level
 
- Kolom opsional baru `allowed_controls`: daftar dari `"jika"`, `"ulang"`, `"selama"`. Jika tidak ada, nilainya `[]`.
- `jikaTidak` mengikuti `jika`.
- Kondisi hanya boleh dipakai jika `jika` atau `selama` diizinkan.
- Kata kunci di luar daftar menghasilkan E11, sejajar dengan perintah yang tidak diizinkan (E02).
### 10.9 Varian peta (minimal)
 
- Kolom opsional baru `variants` di JSON level; jika tidak ada, level memiliki satu varian bernama `"utama"` tanpa ruas tertutup.
- Varian berisi `id` dan `closed`, yaitu daftar ruas berarah berbentuk `[from, to]`. Untuk menutup dua arah, tulis keduanya.
- Paling banyak 2 varian. Varian hanya berbeda pada ruas tertutup; simpul, ruas, titik awal, dan tujuan sama. Di v1 hanya `lvl_02` yang memakai 2 varian.
- Skrip di-parse sekali, lalu diinterpretasi terpisah untuk setiap varian. Semua varian selalu dijalankan.
- Percobaan **berhasil** hanya jika semua varian sampai tujuan. Satu varian gagal berarti 0★, dan varian yang gagal disebutkan.
- LOC sama untuk semua varian; bintang dihitung dengan ADR-05.
- Sebelum dijalankan, setiap ruas yang tertutup di salah satu varian ditandai di peta (misalnya "rawan macet"), agar siswa tahu bahwa kondisinya bisa berubah.
```json
{
  "level_id": "lvl_02",
  "allowed_commands": ["maju", "belokKanan", "belokKiri"],
  "allowed_controls": ["jika"],
  "variants": [
    { "id": "lancar", "closed": [] },
    { "id": "macet", "closed": [["B", "C"]] }
  ]
}
```
 
### 10.10 Kode galat
 
E03 dan E04 dipakai **hanya** untuk tanda kurung `(` dan `)`.
 
| Kode | Kondisi | Contoh pesan |
|---|---|---|
| E02 | Perintah tidak dikenal atau tidak diizinkan | "Baris 3: perintah 'terbang' belum tersedia di level ini." |
| E05 | Dicadangkan (dulu titik koma; tidak dipakai) | — |
| E07 | Batas statement terlampaui | "Baris 4: programmu berjalan terlalu lama. Ada perulangan yang tidak berhenti?" |
| E11 | Struktur kontrol tidak diizinkan di level ini | "Baris 2: 'ulang' belum tersedia di level ini." |
| E12 | Blok tidak ditutup, atau `}` berlebih | "Baris 2: blok yang dibuka di sini belum ditutup dengan '}'." |
| E13 | Kondisi hilang atau tidak dikenal | "Baris 2: kondisi 'adaJalan' tidak dikenali. Contoh: adaJalanDiDepan." |
| E14 | Tata letak blok salah atau kata kunci di tempat yang salah | "Baris 3: tulis isi blok di baris baru setelah '{'." |
| E15 | Blok kosong | "Baris 2: blok ini belum berisi perintah." |
 
- Petunjuk huruf besar-kecil diberikan hanya jika nama yang salah cocok dengan perintah, kata kunci, atau kondisi setelah diubah ke huruf kecil (misalnya `Maju` → "maksudmu `maju`?").
- Nomor baris galat adalah baris token yang melanggar, bukan baris awal statement.
**Konsekuensi.**
 
- **Kontrak hasil** berubah menjadi per varian (menggantikan `RunSummary` tunggal di `types.ts`):
```ts
type RunStatus = 'FINISHED' | 'CRASH' | 'LIMIT';
 
interface RunSummary {
  variantId: string;
  status: RunStatus;
  trajectory: TrajectoryStep[];
  finalNode: string;
  finalBearing: number;
  reachedGoal: boolean;   // status === 'FINISHED' && finalNode === goal
  crashed: boolean;       // status === 'CRASH'
  limitLine?: number;     // terisi jika status === 'LIMIT'
}
 
type CompileResult =
  | { ok: true; loc: number; success: boolean; runs: RunSummary[] }
  | { ok: false; loc: number; error: CompileError };
```
 
  E07 tidak lagi menghasilkan `ok: false`; kesalahan sintaks tetap `ok: false`.
- **`LevelData`** mendapat `allowed_controls?` dan `variants?`. `CompileErrorCode` mendapat E11–E15.
- **Parser** perlu diperbaiki: rentang `ulang`, aturan tata letak, E08 untuk dua statement sebaris (termasuk perintah yang diikuti kata kunci), `} jikaTidak {` satu baris, blok kosong, `()` opsional setelah kondisi, pengecekan `allowed_controls`, dan kode galat 10.10.
- **Interpreter** perlu: fungsi pencarian ruas bersama, ruas tertutup per varian, kondisi `belumDiTujuan`, dan trajectory parsial untuk E07.
- **Validator level (E10)** diperluas: ruas pada `closed` harus ada di `edges`, jumlah varian ≤ 2, dan `allowed_controls` hanya berisi nilai yang dikenal.
- **UI**: editor mewarnai kata kunci dan kondisi dari daftar engine; petunjuk perintah mengikuti `allowed_commands` dan `allowed_controls`; animasi memutar varian berurutan dan berhenti pada varian pertama yang gagal; peta menandai ruas rawan macet.
- **Tes** mencakup: tata bahasa 10.3 (kasus valid dan setiap kode galat), LOC tabel 10.5, penghitungan 10.6, E07 dengan trajectory parsial, hasil berbeda per varian, solusi tanpa `jika` yang harus gagal di `lvl_02`, dan solusi tanpa perulangan yang harus di bawah 3★ di `lvl_03`.
- Graf final, `optimal_loc`, dan solusi acuan setiap level disusun saat produksi konten, mengikuti 10.1.
- Else-if, operator logika, kondisi tambahan, dan varian lebih dari dua dipertimbangkan untuk versi berikutnya.
 