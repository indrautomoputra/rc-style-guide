---
name: rc-style-guide
description: RC Style Guide, panduan UI "modern minimalis" berbahasa Indonesia, berisi token warna, tipografi, layout, mode gelap, ikon, grafik, peta, gerak (transisi dan animasi), dan komponen HTML/CSS siap salin. Gunakan saat pengguna meminta gaya IFRC, IM Cell, elearning-im, atau modern minimalis untuk membuat, mengubah, atau memeriksa tampilan web (HTML, React, Vue, Svelte, Tailwind). Jangan gunakan untuk project yang sudah punya design system sendiri, kecuali pengguna memintanya.
---

# RC Style Guide

Semua path di bawah relatif terhadap folder skill ini. Kalau pengguna memakai bahasa Inggris, baca versi `.en.md` dari setiap file (isinya sama).

1. Baca [README.md](README.md) (aturan wajib, larangan, langkah kerja, checklist) dan [01-fondasi.md](01-fondasi.md) (token, CSS dasar, kerangka halaman) sampai selesai sebelum menulis kode. Lewati bagian "Cara pakai" di README; itu untuk pemakaian tanpa skill.
2. Buka [02-komponen.md](02-komponen.md) hanya pada bagian komponen yang dibutuhkan. Daftar isinya ada di awal file, dan setiap komponen diawali `## nomor. Nama`.
3. Untuk ikon, cari nama filenya di folder `icon/` (antarmuka di `go-ifrc/` dan `ui/`, layanan kemanusiaan di `sims-ifrc/` dan `pmi/`), lalu ikuti bagian 24 di `02-komponen.md`. Salin hanya file yang dipakai ke project. Kalau diminta menambah ikon baru ke panduan ini, ikuti `CONTRIBUTING.md`.
4. Ikuti "Langkah kerja" di README. Pakai ulang komponen dan token project kalau sudah ada; jangan membuat sistem kedua.
5. Kalau diminta memeriksa, laporkan penyimpangan sebagai file:baris, nilai sekarang, dan nilai yang benar. Jangan mengedit sebelum diminta.
6. Setelah membuat atau mengubah UI, periksa "Checklist selesai" di README dan laporkan mana yang lolos, belum, dan tidak diperiksa.

`demo.html` hanya contoh visual untuk dibuka di browser. Jangan membacanya sebagai sumber; isinya sama dengan file `.md`.
