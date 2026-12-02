# Design — CodePath: Ojol Edition

Dokumen desain antarmuka dan pengalaman pengguna berdasarkan implementasi saat ini. Status runtime di perangkat tetap perlu diverifikasi; daftar tugasnya ada di [`../todo.md`](../todo.md).

---

## 1. Prinsip Desain

1. **Kenalkan konteks sebelum bermain.** Beranda dan cerita menjelaskan siapa yang dibantu pemain dan apa tujuan perjalanannya.
2. **Mobile-first.** Peta tetap menjadi fokus; editor berada dalam bottom sheet yang bisa dibuka, ditutup, dan disesuaikan saat keyboard tampil.
3. **Umpan balik mudah dipahami.** Gunakan bahasa sehari-hari, tunjukkan masalah dan langkah berikutnya, jangan mengandalkan istilah teknis.
4. **Tunjukkan akibat kode.** Pemain melihat motor berjalan, mencapai tujuan, atau berhenti karena menabrak.
5. **Jaga konsistensi.** Aksen hijau dipakai sebagai penanda aksi utama; audio dan transisi mengikuti konteks layar.

## 2. Inventaris Layar

| Layar / keadaan | Isi utama |
|---|---|
| Beranda | Peta, video, musik, dan tombol **Mulai perjalanan** |
| Cerita | Visual novel dengan dialog bersuara; membawa pemain ke tantangan pertama |
| Daftar tantangan | Kartu dengan thumbnail 16:9, bintang terbaik, misi, dan tombol mulai |
| Permainan | Peta dan motor, bottom sheet editor, kontrol jalankan, serta countdown 5 detik saat tantangan dibuka |
| Error kode | Pesan yang menyebut bagian/baris dan tombol **Perbaiki skrip** |
| Hasil | Bintang dan jumlah baris; pilihan daftar tantangan, edit lagi, atau lanjut ke tantangan berikutnya |
| Gagal / menabrak | Penjelasan bahwa perjalanan belum selesai atau motor menabrak; pilihan daftar tantangan atau edit lagi |

## 3. Layout Layar Permainan

**Peta dan editor**

```
┌────────────────────────────┐
│ ← Kembali   Tantangan driver│
├────────────────────────────┤
│                            │
│    PETA + rute + motor     │
│                            │
├────── bottom sheet ────────┤
│ Misi                       │
│ Editor pseudocode          │
│ [       Jalankan motor ]   │
└────────────────────────────┘
```

Bottom sheet dapat ditarik agar pemain bisa melihat peta saat menulis. Saat pemain menjalankan kode, bottom sheet turun sehingga tidak menutupi pergerakan motor. Saat keyboard muncul, konten menyesuaikan ruang layar; proporsi tepat bergantung perangkat dan harus diuji di Android.

```
Tantangan dibuka → layar transisi 5 detik + countdown → pemain menjalankan motor
```

## 4. Editor dan aksi

| Fitur | Perilaku | Sumber |
|---|---|---|
| Penomoran dan LOC | Baris diberi nomor dan jumlah baris perintah dihitung |
| Syntax highlighting | Membantu membedakan elemen pseudocode |
| Draf | Skrip disimpan lokal per tantangan |
| Error | Dialog menjelaskan bagian/baris yang perlu dibenahi; pemain dapat kembali ke editor |
| Aksi utama | **Jalankan motor**; saat proses berjalan, bottom sheet turun |
| Transisi | Countdown 5 detik saat tantangan dibuka, dengan suara countdown satu kali sepanjang transisi |

Sintaks aktual, daftar perintah, dan batas input dijelaskan di [`technical.md`](technical.md). Jangan menampilkan pesan bahwa titik koma wajib: titik koma di akhir perintah bersifat opsional.

## 5. Hasil dan umpan balik

| Hasil | Tampilan |
|---|---|
| Tujuan tercapai | Tiga slot bintang menunjukkan hasil, bintang terbaik dan jumlah baris ditampilkan; efek applause dimainkan untuk tiga bintang |
| Tidak sampai | Pesan bahwa perjalanan belum selesai; pemain dapat mengedit atau kembali ke daftar tantangan |
| Menabrak | Modal bergaya garis polisi dan efek suara crash; pemain dapat mencoba lagi atau kembali ke daftar |
| Kode bermasalah | Pesan error dan baris terkait; belum ada bintang karena perjalanan belum dijalankan |

## 6. Alur Interaksi

```
Beranda → Cerita → Tantangan pertama → Countdown → Editor + Peta
                                                  │
                                            Jalankan motor
                                      ┌───────────┴───────────┐
                               Ada masalah                Tujuan tercapai
                           Edit / daftar tantangan     Bintang + edit / daftar /
                                                       tantangan berikutnya
```

## 7. Peta dan Animasi

- Peta memakai GeoJSON jalan Bandung yang dibundel; tidak memakai ubin peta jaringan.
- Penanda motor bergerak mengikuti trajectory yang dihasilkan compiler dan berubah arah sesuai bearing.
- Gameplay menggunakan peta/data lokal. Perilaku offline di perangkat tetap perlu diverifikasi; detail graf ada di [`../docs/graph-summary.md`](../docs/graph-summary.md).

## 8. Audio dan gerak antarlayar

- Musik latar dipilih sesuai halaman: beranda, cerita, daftar tantangan, dan permainan.
- Dialog visual novel memakai rekaman suara; efek pop digunakan pada tombol interaktif.
- Countdown diputar satu kali selama layar transisi 5 detik, bukan diulang setiap detik.
- Efek crash dan applause memberi respons saat hasil tertentu terjadi.

## 9. Daftar Tantangan

- Gunakan istilah **tantangan** pada teks antarmuka.
- Kartu menampilkan thumbnail rasio 16:9, bintang terbaik, misi, dan tombol mulai selebar kartu.
- Thumbnail tersedia untuk tantangan 1–4; tantangan 5–6 masih menggunakan placeholder.
- Tantangan pertama dimulai setelah cerita; pemain dapat membuka daftar tantangan untuk memilih tantangan lain yang sudah terbuka.
- Saat tujuan tercapai, tombol **Tantangan berikutnya** tersedia; pada tantangan terakhir, tampil teks **Tantangan akhir** dan aksinya nonaktif.

## 10. Verifikasi yang Belum Selesai

- Uji peta, keyboard, bottom sheet, audio, dan alur hasil pada perangkat Android.
- Uji keterbacaan di beberapa ukuran layar dan ketika keyboard tampil.
- Pastikan semua media dan thumbnail tersedia di build APK release.
