# Kontribusi ikon

Aturan ini berlaku untuk ikon baru di panduan ini. Semua ikon baru digambar di [`build-icons.mjs`](build-icons.mjs), lalu skrip itu yang membuat file SVG-nya di `icon/ui/` (antarmuka) atau `icon/pmi/` (layanan). Warna dan tebal garis diisi oleh skrip, jadi kamu cukup menulis bentuknya.

## Sebelum menggambar

1. Cari dulu di bagian "Semua ikon" pada `demo.html`. Jangan membuat ikon baru kalau yang cocok sudah ada.
2. Pilih jenisnya:

| Jenis | Untuk | Objek di `build-icons.mjs` |
|---|---|---|
| **Layanan** | Topik kemanusiaan, tampil 40px ke atas | `pmi` |
| **Antarmuka** | Tombol, menu, status, DevOps, tampil 18–32px | `ui` |

## Ukuran dan warna

| | Layanan | Antarmuka |
|---|---|---|
| Kanvas (`viewBox`) | `0 0 500 500` | `0 0 24 24` |
| Tebal garis | `16` | `2` |
| Area gambar | 40–460, paling luar 20–480 | 2–22, paling luar 1–23 |
| Warna utama | Navy `#011E41`, untuk garis | `currentColor`, mengikuti warna teks |
| Warna kedua | Merah `#F5333F`, untuk bidang isi dan aksen | Tidak ada |
| Versi yang dibuat skrip | `colour`, `black` `#000000`, `white` `#FFFFFF` | Satu file |
| Sudut garis | Lancip | Bulat |
| Ujung garis | Rata | Rata |

- Jangan memakai warna lain, gradien, bayangan, transparansi, teks (`<text>`), gambar bitmap, atau `<style>`.
- Jangan mengubah tebal garis supaya detail muat. Kurangi detailnya. Pengecualian hanya untuk bentuk yang memang padat, seperti `media/pause`.

## Cara memakai warna kedua

Ikon layanan terdiri dari paling banyak tiga bagian:

| Bagian | Wajib | Isi | Di versi `colour` | Di versi `black` dan `white` |
|---|---|---|---|---|
| `garis` | Ya | Bentuk utama | Garis navy | Garis hitam atau putih |
| `merah` | Tidak | Bidang tanpa garis tepi | Isi merah | **Tidak ikut** |
| `aksen` | Tidak | Garis penekanan: sinyal, gerak, asap | Garis merah | Garis hitam atau putih |

- Isi minimal salah satu dari `merah` atau `aksen`, supaya versi `colour` tetap dua warna.
- `merah` menyalin satu bentuk dari `garis`, lalu digeser 15–20 ke kanan dan 15–20 ke bawah. Cukup satu atau dua bidang, jangan seluruh gambar.
- Ikon harus tetap terbaca tanpa `merah`, karena bidang itu hilang di versi satu warna.

## Bentuk

- Satu ikon untuk satu gagasan. Pakai benda yang langsung dikenali, tampak depan atau samping.
- Samakan dengan ikon lain dalam kategorinya. Pakai ulang fungsi yang ada: `orang`, `ombak`, `tetes`, `hati`, `roda`, `paket`, `karung`, dan seterusnya.
- Ikon layanan harus terbaca di 40px, ikon antarmuka di 18px.
- Gambar sendiri, jangan menjiplak ikon yang lisensinya tidak mengizinkan. Kalau ada acuan, tulis sumbernya di pull request.

## Lambang yang dilindungi

- Jangan menggambar palang merah, bulan sabit merah, kristal merah, atau logo PMI, IFRC, dan ICRC. Lambang itu dilindungi hukum.
- Untuk topik medis pakai benda lain, misalnya stetoskop, hati, atau tetes darah. Kalau terpaksa memakai tanda tambah, taruh di `garis`, jangan di `merah` atau `aksen`.

## Nama

- Bahasa Inggris, ditulis `kategori/nama`. Pakai kategori yang sudah ada di [`icon/`](icon).
- Layanan: huruf besar di awal, kata dipisah `-`, misalnya `disasters/Flash-flood`. Awalan `PMI-icons-` ditambahkan oleh skrip. Jangan memakai awalan `IFRC-icons-`, karena itu penanda ikon resmi IFRC.
- Antarmuka: huruf kecil dan diakhiri `-line`, misalnya `devops/server-line`.
- Hanya huruf biasa, angka, `-`, dan `_`.

## Contoh

Ikon layanan, di objek `pmi`:

```js
'disasters/Flash-flood': { merah: '<rect x="200" y="260" width="190" height="50" rx="25"/>', garis: p('M45 250 165 80l75 105 55-65 160 130M240 185l-25 45M250 245l-25-40M300 245l30-35') + '<rect x="180" y="245" width="190" height="50" rx="25"/>' + ombak(50, 340, 10) + ombak(50, 390, 10) + ombak(50, 440, 10) },
```

Ikon antarmuka, di objek `ui`:

```js
'devops/server-line': p('M3 3h18v7H3V3ZM3 14h18v7H3v-7ZM6 6.5h3M6 17.5h3'),
```

`p(d)` membuat `<path>`, `c(x, y, r)` membuat `<circle>`, dan `r(x, y, lebar, tinggi)` membuat `<rect>`.

## Mengirim

1. Tambahkan gambarnya di `build-icons.mjs`. Jangan mengedit file SVG langsung, karena akan tertimpa.
2. Tambahkan nama Indonesianya di [`nama-ikon-id.json`](nama-ikon-id.json): bagian `utuh` untuk ikon layanan (wajib, build gagal kalau tidak ada), bagian `kata` untuk kata baru di nama ikon antarmuka. Masukkan juga namanya ke salah satu daftar di bagian `topik` (misalnya `darah`, `pp`, `bantuan`); ikon layanan yang tidak masuk daftar mana pun tampil di topik Lainnya, ikon antarmuka di topik Antarmuka. Ikon antarmuka juga boleh dimasukkan ke daftar topik, misalnya ikon media sosial di `komunikasi`.
3. Jalankan `node build-icons.mjs`, lalu `node build-demo.mjs`.
4. Buka `demo.html`, lalu cari ikonmu di "Semua ikon".
5. Kalau ikonnya mewakili layanan PMI, tambahkan ke tabel padanan di [`02-komponen.md`](02-komponen.md#24-ikon-cara-pakai) bagian 24, lalu jalankan `node build-demo.mjs` lagi.
6. Kirim pull request berisi `build-icons.mjs`, `nama-ikon-id.json`, SVG baru, dan `demo.html`. Sertakan tangkapan layar ikonnya.

## Checklist

- [ ] Belum ada ikon lain dengan arti yang sama.
- [ ] Kanvas, area gambar, dan tebal garis sesuai tabel.
- [ ] Tidak ada warna di luar tabel.
- [ ] Versi satu warna tetap terbaca tanpa bidang merah.
- [ ] Terbaca di 40px (layanan) atau 18px (antarmuka), di mode terang dan gelap.
- [ ] Tidak memuat atau menyerupai lambang yang dilindungi.
- [ ] Kedua skrip berjalan tanpa galat, dan hanya file yang berkaitan yang berubah.
