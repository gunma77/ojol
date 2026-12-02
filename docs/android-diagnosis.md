# Diagnosis Android dan lint

> **Catatan historis:** ini adalah snapshot pemeriksaan pada 1 Desember 2026, bukan status build terkini. Build yang tercatat adalah build debug; APK release dan tampilan aplikasi di perangkat belum diverifikasi. Untuk fitur dan instruksi terbaru, lihat [README](../README.md) dan [todo](../todo.md).

Tanggal pemeriksaan: 2026-12-01  
Branch/commit: `feat/leveling` / `090eeed feat: progress optimize UI`

## Ringkasan

- `npm run android` berhasil melewati build Gradle (`BUILD SUCCESSFUL`) dan Metro berhasil membundel 1.991 modul. Perintah kemudian tetap berjalan sebagai server Metro; sesi dihentikan setelah log dikumpulkan.
- Tidak ada kegagalan build pertama. Cache Metro mengeluarkan error deserialisasi, tetapi pulih dengan full crawl. Port 8081 sudah terpakai, jadi Metro memakai 8082.
- Log CLI menyatakan APK sedang dipasang dan deep link aplikasi dibuka di `Pixel_4`. Namun perangkat kemudian hilang dari `adb devices`; tampilan aktual aplikasi dan log error perangkat tidak dapat diverifikasi. `adb logcat -d '*:E'` hanya menunggu perangkat.
- Penyebab lint `react-native-svg` adalah cache ESLint Expo yang stale, bukan paket rusak atau resolver yang gagal. Resolusi langsung dan TypeScript berhasil; setelah lint tanpa cache, lint project-wide tidak lagi melaporkan modul tersebut.
- Laporan ini tidak mengubah kode, patch, plugin, atau konfigurasi Android. Output lengkap `npm run android` ada di [`logs/android-run.txt`](../logs/android-run.txt).

## Lingkungan

| Pemeriksaan | Hasil |
|---|---|
| `node -v` | `v22.23.5` |
| `npm -v` | `10.9.9` |
| `npx expo --version` | `58.1.21` |
| `expo` di `package.json` | `~58.0.26` (SDK `58.0.0`) |
| `java -version` | OpenJDK `17.0.21` |
| `ANDROID_HOME` | `C:\Users\LENOVO\AppData\Local\Android\Sdk` |
| `ANDROID_SDK_ROOT` | Tidak disetel |
| NDK terpasang | `27.1.12297006` |
| `adb devices` awal | `emulator-5554 device` |
| `adb devices` setelah build | Tidak ada perangkat terdaftar |

## Apa yang dijalankan `npm run android`

Script di [`package.json`](../package.json#L50) adalah `expo run:android`.

1. Memakai direktori native `android/` yang sudah ada. Folder tersebut tidak dilacak Git dan diabaikan oleh [`.gitignore`](../.gitignore#L43). Karena direktori native sudah ada, invocation ini membangun proyek yang ada, bukan menghasilkan ulang proyek dengan prebuild.
2. Menjalankan Gradle untuk membuat APK debug. Log menyatakan `BUILD SUCCESSFUL in 1m 30s`.
3. Memulai Metro. Port 8081 sudah dipakai, sehingga Expo memilih 8082.
4. Log menyatakan APK `android/app/build/outputs/apk/debug/app-debug.apk` sedang dipasang dan membuka `ojol://...` di `Pixel_4`.
5. Metro melaporkan `Android Bundled 7261ms ... (1991 modules)`. Tidak ada error JS/Metro lanjutan dalam log yang dikumpulkan.

Saat pemeriksaan lanjutan, ADB tidak lagi melihat emulator. Karena itu tidak ada bukti layar yang benar-benar tampil atau logcat error aplikasi; logcat berhenti pada `- waiting for device -`. CLI sudah melaporkan langkah install/open, tetapi kondisi runtime pada layar tidak bisa dikonfirmasi.

Folder `android/` ada, tidak memiliki file terlacak (`git ls-files android` kosong), dan diabaikan. `app.json` saat ini mencantumkan package `com.anonymous.OJOL` dan plugin `./plugins/with-android-cxx-shared-stl` ([`app.json`](../app.json#L13), [`app.json`](../app.json#L40)); nilai `namespace` dan `applicationId` di Gradle sama. Namun file Gradle yang ada tidak memiliki marker plugin `Configure libc++...`. Jadi konfigurasi identitas aplikasi selaras, tetapi konfigurasi CMake baru dari plugin belum diterapkan ke proyek native yang ada. Saya tidak menjalankan prebuild.

## Patch dan plugin native

Plugin [`with-android-cxx-shared-stl.js`](../plugins/with-android-cxx-shared-stl.js#L6) menambahkan argumen CMake `-DCMAKE_ANDROID_STL_TYPE=c++_shared` dan `-DCMAKE_CXX_STANDARD_LIBRARIES=-lc++_shared -latomic -lm` ke konfigurasi Gradle proyek dan aplikasi. Tujuannya menyamakan runtime C++ shared dan pustaka sistem yang ditautkan oleh target native CMake.

Keempat patch di bawah menambahkan `c++_shared` ke daftar `target_link_libraries` CMake:

- [`expo-modules-core+58.1.0.patch`](../patches/expo-modules-core+58.1.0.patch#L1): target worklets milik Expo Modules Core.
- [`react-native-reanimated+4.7.1.patch`](../patches/react-native-reanimated+4.7.1.patch#L1): target Reanimated.
- [`react-native-screens+4.30.1.patch`](../patches/react-native-screens+4.30.1.patch#L1): target `rnscreens`.
- [`react-native-worklets+0.13.0.patch`](../patches/react-native-worklets+0.13.0.patch#L1): target Worklets.

Perubahan ini kemungkinan diperlukan agar pustaka native baru/arsitektur baru menautkan libc++ shared secara konsisten. Build kali ini berhasil, tetapi direktori native tidak menunjukkan bahwa konfigurasi dari plugin ikut masuk; build incremental yang berhasil tidak membuktikan konfigurasi tersebut sudah diterapkan.

## Diagnosis lint `react-native-svg`

- [`package.json`](../package.json#L31) dan lockfile menetapkan `react-native-svg@15.16.0`.
- `node_modules/react-native-svg/lib/commonjs/index.js` ada. `require.resolve('react-native-svg')` menunjuk ke file itu.
- `npx tsc --noEmit` selesai dengan exit code `0`, jadi TypeScript dapat menemukan paket.
- Perintah yang diminta, `npx eslint --no-cache --debug src/components/map/RoadMap.tsx`, selesai dengan exit code `0`. Trace resolver menunjukkan:

  ```text
  Resolving: react-native-svg from: C:\o\src\components\map\RoadMap.tsx
  Resolved to: C:\o\node_modules\react-native-svg\lib\module\index.js
  ```

- [`eslint.config.js`](../eslint.config.js#L2) memakai `eslint-config-expo/flat`. Konfigurasi efektif mengaktifkan `import/no-unresolved` dan mendefinisikan resolver `node` serta `typescript`; resolver node memperluas field `module` paket ke `lib/module/index.js`, sementara Node dan TypeScript juga menemukan entry masing-masing.
- `npm run lint` pertama kali melaporkan `RoadMap.tsx:12:41 Unable to resolve path to module 'react-native-svg'`. Debug CLI Expo menunjukkan cache aktif di `.expo/cache/eslint`. Menjalankan `npx expo lint -- --no-cache --debug` menghapus file cache ESLint itu; setelahnya `npm run lint` berjalan lagi tanpa error resolusi. Hasil akhirnya hanya tiga warning unused-variable yang sudah ada di `src/engine/compiler/lexer.ts` dan `parser.ts`.

**Kesimpulan:** paket tidak rusak dan resolver dapat menyelesaikan paket. Gejala awal berasal dari cache lint Expo yang stale. Tidak ada aturan lint yang dinonaktifkan atau file konfigurasi yang diubah.

## Hasil validasi

| Perintah | Hasil |
|---|---|
| `npm run android` | Build Gradle sukses; Metro bundel sukses; layar dan logcat tidak terverifikasi karena perangkat ADB hilang |
| `npx tsc --noEmit` | Lulus, exit code `0` |
| `npx eslint --no-cache --debug src/components/map/RoadMap.tsx` | Lulus, exit code `0`; resolver menemukan `react-native-svg` |
| `npm run lint` setelah cache dilewati | Lulus, 0 error dan 3 warning unused-variable |
| `npm test -- --runInBand` | 5 test suites lulus, 20 tests lulus |

## Masalah dan opsi tindak lanjut

| ID | Gejala | Penyebab / bukti | Tingkat | Opsi perbaikan dan risiko |
|---|---|---|---|---|
| A1 | Plugin CMake tercantum di `app.json`, tetapi marker tidak ada di Gradle proyek native. | `android/` sudah ada dan diabaikan Git; build menjalankan Gradle tanpa menerapkan ulang plugin. Build ini tetap sukses. | SEDANG | (1) Jalankan `npx expo prebuild --platform android` setelah persetujuan, lalu tinjau perubahan pada folder native; risiko: berkas native lokal yang tidak terlacak dapat berubah. (2) Pertahankan folder saat ini; risiko: perubahan CMake baru tidak ikut pada rebuild native bersih dan dapat memunculkan masalah linking/runtime. |
| A2 | Error deserialisasi cache Metro saat startup. | `Unable to deserialize cloned data due to invalid or unsupported version`; Metro menyatakan fallback ke full crawl dan tetap membundel. | RENDAH | (1) Abaikan bila hanya terjadi sekali; risiko: startup berikutnya dapat mengulang full crawl. (2) Bersihkan cache Metro pada sesi berikutnya dengan opsi clear-cache; risiko: bundling awal lebih lambat. |
| A3 | Port 8081 tidak tersedia. | Log menyebut port sedang dipakai; Metro berpindah ke 8082 dan tetap hidup. | RENDAH | (1) Biarkan Expo memilih port kosong; risiko: perangkat perlu memakai URL/port yang berbeda. (2) Identifikasi pemilik port 8081 lalu bebaskan secara sengaja; risiko: menghentikan proses yang salah dapat memutus sesi dev lain. |
| A4 | Lint sempat menganggap `react-native-svg` tidak ditemukan. | Cache `.expo/cache/eslint` stale; no-cache menjalankan lint ulang dan menghilangkan error. File paket ada, TS lulus, resolver langsung berhasil. | RENDAH | (1) Gunakan `npm run lint -- -- --no-cache` untuk pemeriksaan berikutnya; risiko: lint penuh lebih lambat. (2) Jika muncul lagi, bersihkan cache ESLint Expo saja; risiko: cache perlu dibuat ulang. |
| A5 | Tidak ada layar yang bisa dikonfirmasi dan `adb logcat *:E` menunggu perangkat. | `adb devices` kosong setelah build; belum ada bukti penyebab emulator terputus. | SEDANG | (1) Sambungkan/jalankan kembali `Pixel_4`, lalu ulangi pemeriksaan `adb devices` dan logcat; risiko: restart emulator dapat menghilangkan log sesi sebelumnya. (2) Uji pada perangkat/emulator lain yang terdeteksi; risiko: hasil tidak mengonfirmasi kondisi AVD awal. |

Tahap diagnosis selesai. Tidak ada perbaikan kode atau konfigurasi yang diterapkan.
