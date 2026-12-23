# RC Style Guide

<p align="center">
  <a href="https://github.com/indrautomoputra/rc-style-guide/releases/latest"><img src="https://img.shields.io/github/v/release/indrautomoputra/rc-style-guide?label=Versi&style=for-the-badge&color=EE2435&display_name=tag" alt="Versi"></a>
  <a href="https://hits.sh/github.com/indrautomoputra/rc-style-guide/"><img src="https://hits.sh/github.com/indrautomoputra/rc-style-guide.svg?label=Kunjungan&style=for-the-badge&color=FF8200" alt="Kunjungan"></a>
  <a href="https://github.com/indrautomoputra/rc-style-guide/graphs/contributors"><img src="https://img.shields.io/github/contributors/indrautomoputra/rc-style-guide?label=Kontributor&style=for-the-badge&color=00AB84" alt="Kontributor"></a>
  <a href="https://github.com/indrautomoputra/rc-style-guide/stargazers"><img src="https://img.shields.io/github/stars/indrautomoputra/rc-style-guide?label=Stars&style=for-the-badge&color=8DCDE2" alt="Stars"></a>
</p>

[Panduan kontribusi](CONTRIBUTING.md) · [Kode etik](CODE_OF_CONDUCT.md)

Paket ini berisi semua yang dibutuhkan AI (Claude, Cursor, Copilot, dan lain-lain) untuk meniru gaya situs elearning-im di project lain. Salin `README.md`, `01-fondasi.md`, dan `02-komponen.md` ke project tujuan. AI tidak perlu melihat repo asalnya.

**Demo:** [indrautomoputra.github.io/rc-style-guide](https://indrautomoputra.github.io/rc-style-guide/)

Bahasa Indonesia · [English](README.en.md)

```text
git clone https://github.com/indrautomoputra/rc-style-guide.git
```

| File | Isi |
|---|---|
| `README.md` | Cara pakai, aturan wajib, langkah kerja, checklist |
| [`SKILL.md`](SKILL.md) | Pintu masuk kalau folder ini dipasang sebagai skill AI agent |
| [`01-fondasi.md`](01-fondasi.md) | Warna, font, spasi, radius, bayangan, grid, mode gelap, CSS dasar, gaya bahasa antarmuka |
| [`02-komponen.md`](02-komponen.md) | HTML dan CSS siap salin untuk setiap komponen |
| [`icon/`](icon) | Ikon SVG dalam empat folder besar, masing-masing dibagi per kategori: `go-ifrc/` (antarmuka dari go-icons), `sims-ifrc/` (layanan kemanusiaan, ikon resmi IFRC), `pmi/` (layanan PMI buatan panduan ini), dan `ui/` (antarmuka dan DevOps buatan panduan ini) |
| [`logo/`](logo) | Logo resmi PMI (utama dan inisial) di `pmi/`, logo resmi IFRC di `ifrc/`. Folder `png/` berisi favicon dan ikon aplikasi (PMI dan IFRC), serta logo email dan gambar pratinjau tautan (PMI). Aturan pakainya di bagian 25 `02-komponen.md`, yang juga bisa dikirim ke mitra dan donor |
| [`CONTRIBUTING.md`](CONTRIBUTING.md) | Aturan menambah ikon: kanvas, tebal garis, warna, nama, dan cara mengirim |
| [`demo.html`](demo.html) | Panduan gaya yang bisa dilihat di browser: aturan, token, semua komponen beserta kodenya, dan pustaka semua ikon. Dibuat otomatis, jangan diedit |
| `*.en.md` | Versi bahasa Inggris dari README, 01-fondasi, 02-komponen, dan CONTRIBUTING, dipakai demo saat bahasa EN aktif. Setiap perubahan isi ditulis di kedua versi; blok kodenya harus sama persis, dan build gagal kalau tidak |
| `build-demo.mjs` | Jalankan `node build-demo.mjs` setelah mengubah file `.md` atau isi `icon/` |
| `index.html` | Halaman depan GitHub Pages, langsung membuka `demo.html` |
| `404.html` | Halaman galat GitHub Pages, sekaligus contoh lengkap Halaman galat di bagian 23 `02-komponen.md`: pemandangan posko PMI dan mini game menangkap bantuan, dalam satu file HTML |
| [`icon/rc-style-guide.svg`](icon/rc-style-guide.svg) | Ikon panduan ini, dipakai di header dan tab browser |
| `demo-aset/` | Potret peta untuk `demo.html` saat dibuka tanpa server web |
| `build-icons.mjs` | Membuat ikon di `icon/pmi/` dan `icon/ui/`. Juga mengubah SVG dari desainer di `icon/pmi-masuk/` menjadi tiga warna. Jalankan `node build-icons.mjs` setelah mengubah gambarnya |
| `nama-ikon-id.json` | Nama Indonesia ikon dan kategori untuk demo, dipakai saat bahasa ID aktif, saat mencari, dan untuk filter Topik |

## Contoh ikon

Ini sebagian kecil saja. Semua ikon bisa dicari di bagian "Semua ikon" pada `demo.html`: unduh repo ini, lalu buka filenya di browser.

**Layanan kemanusiaan** (`icon/sims-ifrc/` dan `icon/pmi/`), tersedia berwarna, hitam, dan putih:

![Contoh ikon layanan kemanusiaan](icon/contoh-humanitarian.svg)

**Antarmuka dan DevOps** (`icon/go-ifrc/` dan `icon/ui/`), warnanya mengikuti warna teks:

![Contoh ikon antarmuka dan DevOps](icon/contoh-ui.svg)

## Cara pakai

1. Salin `README.md`, `01-fondasi.md`, dan `02-komponen.md` ke `docs/ui-style/` di project tujuan.
   Kalau butuh ikon, salin juga file yang dipakai dari `icon/`.
2. Tempel salah satu prompt di bawah ke AI.
3. Supaya AI selalu ingat, tambahkan baris ini ke `CLAUDE.md`, `AGENTS.md`, atau aturan AI project itu:

```text
Semua pekerjaan UI wajib mengikuti docs/ui-style/README.md, 01-fondasi.md, dan 02-komponen.md.
```

### Prompt: project baru

```text
Baca docs/ui-style/README.md, 01-fondasi.md, dan 02-komponen.md sampai selesai sebelum menulis kode.
Bangun [HALAMAN/FITUR] dengan gaya itu. Stack: [HTML biasa / React / Vue / Tailwind / ...].
Warna aksen: [pakai merah bawaan / ganti ke #......].
Ikuti "Aturan wajib" dan "Langkah kerja". Terakhir, periksa semua butir "Checklist selesai"
dan laporkan mana yang lolos, mana yang belum, dan mana yang tidak kamu periksa.
```

### Prompt: mengubah tampilan project yang sudah ada

```text
Baca docs/ui-style/README.md, 01-fondasi.md, dan 02-komponen.md sampai selesai.
Ubah tampilan [HALAMAN] ke gaya itu tanpa mengubah fungsi, isi teks, atau alur data.
Sebelum mengedit, buat tabel: komponen yang ada sekarang -> komponen di panduan.
Pakai ulang komponen dan token project ini kalau ada; ganti nilainya, jangan membuat sistem kedua.
Kerjakan satu halaman dulu, lalu tunjukkan hasilnya sebelum lanjut ke halaman lain.
```

### Prompt: memeriksa hasil

```text
Bandingkan UI [HALAMAN] dengan docs/ui-style/. Daftar setiap penyimpangan: file:baris,
nilai sekarang, nilai yang benar. Periksa mode terang, mode gelap, dan lebar 375px. Jangan edit dulu.
```

## Karakter gaya dalam lima kalimat

1. Latar putih hangat, teks abu hangat, judul navy yang tebal dan rapat.
2. Satu warna aksen, dipakai sedikit: menu aktif, penekanan, garis fokus. Salah dan peringatan memakai `--color-danger`, bukan aksen.
3. Kartu dipisahkan garis tipis 1px, bukan bayangan. Bayangan baru muncul saat hover.
4. Tombol berbentuk pil, nomor dan label kecil memakai font mono.
5. Ruang kosong secukupnya, tidak ada hiasan tanpa fungsi.

## Aturan wajib

1. **Pakai token, jangan nilai langsung.** Warna, font, radius, bayangan, dan spasi 4px ke atas diambil dari `01-fondasi.md`. Yang boleh ditulis langsung: garis 1–3px, jarak mikro 1–3px, ukuran tetap komponen yang tertulis di `02-komponen.md`, warna footer dan blok kode di sana, dan warna merek pihak ketiga.
2. **Nama token adalah peran, bukan warna.** `--color-white` berarti "permukaan kartu" dan menjadi hampir hitam di mode gelap. `--color-navy` berarti "tinta utama" dan menjadi hampir putih. Jangan membuat aturan mode gelap per komponen kalau tokennya sudah cukup.
3. **Tombol utama navy, bukan warna aksen.** Aksen hanya untuk penanda.
4. **Teks di atas aksen memakai `--color-on-accent`, di atas danger atau hijau memakai `--color-on-status`,** bukan `#FFFFFF`. Di mode gelap teks itu harus gelap.
5. **Teks paling pudar adalah `--color-gray-500`.** `--color-gray-400` dan yang lebih muda hanya untuk garis dan hiasan karena kontrasnya kurang.
6. **Status tidak boleh hanya dibedakan lewat warna.** Sertakan teks atau simbol (✓, ✗, "Selesai").
7. **Fokus keyboard harus selalu terlihat.** Jangan menghapus `outline` tanpa gantinya.
8. **Gunakan elemen HTML yang tepat:** `<a>` untuk pindah halaman, `<button>` untuk aksi, `<details>` untuk lipatan.

## Jangan

- Gradien, efek kaca (kecuali header), bayangan tebal, atau garis tepi berwarna pada kartu biasa.
- Lebih dari satu tombol utama dalam satu kelompok.
- Judul huruf kapital semua. Kapital hanya untuk label kecil 12px dan header tabel.
- Garis atau tanda hubung sebagai hiasan di depan judul, dan garis pemisah di setiap section. Jarak dan ukuran judul sudah cukup memisahkan.
- Emoji sebagai ikon. Pakai SVG dari `icon/` atau karakter → ← ↓ ✓ ✗.
- Font ketiga, atau ketebalan di atas 700.
- Animasi yang berulang, memantul, atau berputar. Gerak hanya untuk hover, ganti tema, lipatan, dan isi yang baru muncul, paling lama 500ms. Pengecualian: galeri ikon atau gambar di hero boleh berganti bersamaan tiap beberapa detik, asal berhenti saat tab tidak terlihat dan saat `prefers-reduced-motion` aktif (lihat [`02-komponen.md`](02-komponen.md#28-gerak) bagian 28).
- Menyalin logo PMI/IFRC, nama, atau foto situs asal ke project lain. Yang ditiru gayanya, bukan identitasnya. Pengecualian: project milik PMI atau project resmi bersama PMI memakai file di `logo/` sesuai bagian Logo.

## Langkah kerja

1. **Kenali project.** Cari stack, file CSS global, token, dan komponen yang sudah ada.
2. **Pasang fondasi.** Salin blok token dan CSS dasar dari `01-fondasi.md`, muat font, lalu pasang skrip tema di `<head>`.
3. **Tentukan aksen.** Kalau bukan merah bawaan, ikuti bagian "Mengganti warna aksen".
4. **Susun layout** dari kerangka di `01-fondasi.md` bagian 7, lalu isi dengan komponen dari `02-komponen.md`.
5. **Komponen yang tidak ada di panduan** dibuat dari pola terdekat (lihat "Membuat komponen baru").
6. **Periksa** dengan checklist di bawah, di browser, bukan hanya dari kode.

### Catatan per stack

**HTML/CSS biasa.** Salin apa adanya.

**React, Vue, Svelte.** Muat token dan CSS dasar sekali di entri global. Satu komponen untuk satu blok di `02-komponen.md`; nama kelasnya boleh tetap. Varian menjadi prop, misalnya `<Button variant="primary">`. Pasang `data-theme` di `<html>`, bukan di komponen. Pada framework yang merender di server, skrip tema harus ada di HTML awal supaya layar tidak berkedip.

**Tailwind v4.** Muat blok token setelah Tailwind, di luar `@layer`. Token yang namanya sama dengan bawaan Tailwind (`gray-*`, `white`, `text-*`, `radius-*`) langsung menggantikan nilai Tailwind. Perhatikan bahwa `text-base` menjadi 14px. Tambahkan nama berikut:

```css
@custom-variant dark (&:where([data-theme="dark"], [data-theme="dark"] *));
@theme inline {
  --font-sans: var(--font-body);
  --color-canvas: var(--color-bg);
  --color-surface: var(--color-white);
  --color-ink: var(--color-navy);
  --color-accent: var(--color-red);
  --color-accent-soft: var(--color-red-soft);
  --color-accent-fg: var(--color-on-accent);
  --color-success: var(--color-green);
  --color-danger-fg: var(--color-on-status);
}
```

Untuk bayangan pakai `shadow-[var(--shadow-md)]`. Spasi bawaan Tailwind sudah kelipatan 4px; pakai hanya langkah 1, 2, 3, 4, 6, 8, 12, 16.

**Pustaka komponen (shadcn/ui, MUI, dan lain-lain).** Petakan token ke variabel tema pustaka itu. Jangan menimpa gaya komponen satu per satu.

## Membuat komponen baru

Turunkan dari resep ini, jangan mengarang gaya baru:

| Butuh | Resep |
|---|---|
| Wadah isi | latar `white`, garis 1px `gray-200`, radius `lg`, padding `space-6` |
| Wadah di dalam kartu | latar `gray-50`, tanpa garis, radius `md`, padding `space-4` |
| Baris yang bisa dipilih | tinggi minimal 44px, garis 1px `gray-200`, radius `md`, hover latar `gray-50` |
| Terpilih | garis `navy`, latar `gray-100` |
| Aktif/sedang berjalan | garis `red`, ditambah `box-shadow: 0 0 0 3px` `red-soft` |
| Benar / salah | garis dan latar `green` + `green-soft` / `danger` + `danger-soft` |
| Nonaktif | `opacity` 0.3–0.55, kursor `default` |
| Label kecil | `text-xs`, kapital, 600, spasi huruf 0.04em, `gray-500` (label sumber atau status boleh memakai latar `gray-100` atau `red-soft` seperti chip) |
| Dialog atau popover | latar `white`, garis `gray-200`, radius `lg`, `shadow-lg` |
| Kosong atau memuat | teks `gray-500`, rata tengah, padding `space-6`, tanpa ilustrasi |

## Checklist selesai

- [ ] Tidak ada kode warna langsung di CSS komponen selain warna footer, blok kode, dan merek pihak ketiga.
- [ ] Padding, margin, dan gap memakai `--space-*` (kecuali 1–3px dan ukuran yang tertulis di panduan).
- [ ] Semua `var(--...)` yang dipakai memang didefinisikan.
- [ ] Hanya satu tombol utama per kelompok, warnanya navy.
- [ ] Mode terang dan gelap sama-sama dicek di browser; tidak ada kedip putih saat memuat.
- [ ] Kontras teks minimal 4.5:1 (3:1 untuk teks 24px ke atas) di kedua mode.
- [ ] Lebar 375px, 768px, dan 1280px: halaman tidak bisa digeser ke samping.
- [ ] Semua aksi bisa dijangkau dengan Tab dan fokusnya terlihat.
- [ ] Target sentuh utama minimal 44px; kontrol sekunder minimal 32px.
- [ ] Ada skip-link, satu `<h1>`, dan urutan judul tidak melompat.
- [ ] Transisi dan animasi mati saat `prefers-reduced-motion` aktif.
- [ ] Identitas situs asal (logo, nama, foto) tidak ikut tersalin, kecuali logo resmi untuk project PMI.

## Kontribusi

Mau menyumbang ikon baru? Ikuti [`CONTRIBUTING.md`](CONTRIBUTING.md). Ikon bisa digambar di CorelDraw, Illustrator, Inkscape, atau Figma, atau ditulis sebagai kode. Kirim lewat pull request dari branch baru (`fitur/<topik>` atau `perbaikan/<topik>`), bukan langsung ke `main`; yang menggabungkan ke `main` hanya pengelola. Ringkasnya:

| | Layanan kemanusiaan | Antarmuka |
|---|---|---|
| Kanvas | 500 × 500 | 24 × 24 |
| Tebal garis | 16 | 2 |
| Warna utama | Navy `#011E41` | Mengikuti warna teks |
| Warna kedua | Merah `#F5333F` | Tidak ada |

## Sumber

### Warna dan ikon

| Sumber | Dipakai untuk |
|---|---|
| [IFRC Brand System: Colour](https://brand.ifrc.org/ifrc-brand-system/basics/colour) | Palet warna, lihat [`01-fondasi.md`](01-fondasi.md) bagian 10 |
| [IFRC Brand System: Icons](https://brand.ifrc.org/ifrc-brand-system/basics/icons) | Ikon resmi IFRC, berawalan `IFRC-icons-` dan `additional-icons_` |
| [SIMS Learning: Logos and Icons](https://learn-sims.org/style-guidance/logos-and-icons/) | Ikon resmi IFRC dan panduan pemakaian logo serta lambang |
| [IFRCGo/go-icons](https://github.com/IFRCGo/go-icons) | Ikon antarmuka di `icon/go-ifrc/`, lisensi MIT |

Ikon di `icon/pmi/` dan `icon/ui/` dibuat untuk panduan ini, bukan ikon resmi IFRC atau PMI.

### Font dan peta

| Sumber | Dipakai untuk |
|---|---|
| [Inter](https://rsms.me/inter/) dan [Geist Mono](https://vercel.com/font) | Font teks dan font kode, dimuat dari Google Fonts |
| [Leaflet](https://leafletjs.com/) | Peta interaktif |
| [OpenStreetMap](https://www.openstreetmap.org/copyright) | Peta dasar, © kontributor OpenStreetMap |

### Panduan ini

Kode sumber dan dokumentasinya ada di [github.com/indrautomoputra/rc-style-guide](https://github.com/indrautomoputra/rc-style-guide).

<p align="center">
  <strong>Kontributor</strong><br>
  <a href="https://github.com/indrautomoputra/rc-style-guide/graphs/contributors"><img src="https://contrib.rocks/image?repo=indrautomoputra/rc-style-guide" alt="Kontributor"></a>
</p>
