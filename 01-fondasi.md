# 01. Fondasi

Pasang bagian ini sekali, sebelum membuat komponen apa pun.

## 1. Bagian `<head>`

Skrip tema harus berada sebelum CSS supaya layar tidak berkedip putih di mode gelap.

```text
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<script>try{if(localStorage.getItem('theme')==='dark')document.documentElement.setAttribute('data-theme','dark');if(localStorage.getItem('sidebar')==='tutup')document.documentElement.classList.add('sidebar-tutup')}catch(e){}</script>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;450;500;600;650;700&family=Geist+Mono:wght@400;500&display=swap" rel="stylesheet">
```

Tema bawaan adalah terang. Pilihan pengguna disimpan di `localStorage` dengan kunci `theme`. Baris yang sama memasang kelas `sidebar-tutup` kalau pengguna terakhir menutup sidebar, supaya sidebar tidak sempat terlihat lalu menutup.

## 2. Token

Salin utuh. Semua komponen bergantung pada nama-nama ini.

```css
/* ===== Design Tokens - modern minimalis ===== */
:root {
  color-scheme: light;
  /* Brand & netral */
  --color-red: #D22730;
  --color-red-soft: rgba(210, 39, 48, 0.08);
  --color-navy: #011E41;
  --color-white: #FFFFFF;
  --color-bg: #FAFAF9;
  --color-on-accent: #FFFFFF; /* teks di atas aksen */
  /* Status: tidak ikut berubah saat aksen diganti */
  --color-danger: #D22730;
  --color-danger-soft: rgba(210, 39, 48, 0.08);
  --color-on-status: #FFFFFF; /* teks di atas danger/hijau */
  --color-gray-50: #F5F5F4;
  --color-gray-100: #EFEFED;
  --color-gray-200: #E7E5E4;
  --color-gray-300: #D6D3D1;
  --color-gray-400: #A8A29E; /* garis & hiasan saja, kontrasnya kurang untuk teks */
  --color-gray-500: #706964;
  --color-gray-600: #57534E;
  --color-gray-700: #3F3B38;
  --color-gray-800: #1C1917;
  --color-green: #166534;
  --color-green-soft: rgba(22, 101, 52, 0.1);
  --color-orange: #B45309;
  /* Callout */
  --color-callout-critical-bg: rgba(210, 39, 48, 0.07);
  /* Grafik: seri setara (urutannya tetap), lalu nilai sedikit ke banyak */
  --color-chart-1: #2A78D6; --color-chart-2: #E0602C; --color-chart-3: #12A071;
  --color-seq-1: #B6D5F8; --color-seq-2: #84B9F3; --color-seq-3: #519CED; --color-seq-4: #2370CD; --color-seq-5: #0F4A96;
  /* Palet merek IFRC: nilainya tetap di kedua tema, lihat bagian 10 */
  --ifrc-red: #EE2435; --ifrc-red-dark: #D22730; --ifrc-navy: #011E41; --ifrc-black: #000000; --ifrc-white: #FFFFFF;
  --ifrc-green-dark: #009775; --ifrc-green: #00AB84; --ifrc-green-light: #47D7AC;
  --ifrc-blue-dark: #0F3A50; --ifrc-blue: #8DCDE2; --ifrc-blue-light: #CCF5FC;
  --ifrc-orange: #FF8200; --ifrc-orange-light: #FFB25B;
  --ifrc-purple-dark: #2E1A47; --ifrc-purple: #512D6D; --ifrc-purple-light: #958DBE;
  /* Tipografi */
  --font-heading: 'Inter', system-ui, -apple-system, 'Segoe UI', sans-serif;
  --font-body: 'Inter', system-ui, -apple-system, 'Segoe UI', sans-serif;
  --font-mono: 'Geist Mono', 'SFMono-Regular', Consolas, Menlo, monospace;
  --text-xs: 0.75rem;
  --text-base: 0.875rem;
  --text-lg: 1rem;
  --text-xl: 1.125rem;
  --text-2xl: 1.5rem;
  --text-3xl: 2.25rem;
  --text-4xl: 3rem;
  /* Skala spasi (kelipatan 4px). Pakai token ini, jangan angka bebas. */
  --space-1: 4px;
  --space-2: 8px;
  --space-3: 12px;
  --space-4: 16px;
  --space-6: 24px;
  --space-8: 32px;
  --space-12: 48px;
  --space-16: 64px;
  /* Standar jarak section */
  --section-gap: var(--space-8);    /* antar section: 32px (ponsel 24px) */
  --section-head-gap: var(--space-6); /* judul section -> isi: 24px */
  --gutter: var(--space-8);         /* tepi kiri-kanan: 32px (ponsel 16px) */
  /* Layout */
  --sidebar-width: 272px;
  --header-height: 64px;
  /* Radius & shadow */
  --radius-sm: 6px;
  --radius-md: 10px;
  --radius-lg: 14px;
  --radius-full: 999px;
  --shadow-sm: 0 1px 2px rgba(12, 10, 9, 0.04);
  --shadow-md: 0 4px 16px -4px rgba(12, 10, 9, 0.08);
  --shadow-lg: 0 16px 40px -12px rgba(12, 10, 9, 0.18);
  /* Transisi */
  --transition-fast: 150ms ease;
  --transition-normal: 220ms ease;
  --transition-slow: 300ms cubic-bezier(0.4, 0, 0.2, 1);
  --transition-enter: 500ms cubic-bezier(0.2, 0, 0, 1);
}

@media (max-width: 768px) {
  :root { --section-gap: var(--space-6); --gutter: var(--space-4); }
}

/* Ganti tema: browser memudarkan satu potret halaman (lihat JS di 02-komponen.md bagian 1).
   Jangan memberi transisi warna pada semua elemen; ribuan transisi sekaligus membuat layar tersendat. */
::view-transition-old(root), ::view-transition-new(root) { animation-duration: 300ms; }
.theme-switching, .theme-switching *, .theme-switching *::before, .theme-switching *::after { transition: none !important; }
@media (prefers-reduced-motion: reduce) {
  html { scroll-behavior: auto !important; }
  html, html *, html *::before, html *::after { transition: none !important; animation: none !important; }
  details::details-content { transition: none !important; }
}

/* Dark mode - override token values */
[data-theme="dark"] {
  color-scheme: dark;
  --color-red: #F45D6A;
  --color-red-soft: rgba(244, 93, 106, 0.12);
  --color-navy: #F5F5F4;
  --color-white: #121212;
  --color-bg: #0C0C0C;
  --color-gray-50: #181818;
  --color-gray-100: #1F1F1F;
  --color-gray-200: #2A2A2A;
  --color-gray-300: #3A3A3A;
  --color-gray-400: #6E6E6E;
  --color-gray-500: #9A9A9A;
  --color-gray-600: #B5B5B5;
  --color-gray-700: #D0D0D0;
  --color-gray-800: #E8E8E8;
  --color-on-accent: #0C0C0C;
  --color-danger: #F45D6A;
  --color-danger-soft: rgba(244, 93, 106, 0.12);
  --color-on-status: #0C0C0C;
  --color-green: #4ADE80;
  --color-green-soft: rgba(74, 222, 128, 0.12);
  --color-orange: #FBBF24;
  --color-callout-critical-bg: rgba(244, 93, 106, 0.1);
  --color-chart-1: #3987E5; --color-chart-2: #D95926; --color-chart-3: #199E70;
  --color-seq-1: #0E3D7E; --color-seq-2: #1757AC; --color-seq-3: #1F66C0; --color-seq-4: #6AABF1; --color-seq-5: #B6D5F8;
  --shadow-sm: 0 1px 2px rgba(0, 0, 0, 0.4);
  --shadow-md: 0 4px 16px -4px rgba(0, 0, 0, 0.5);
  --shadow-lg: 0 16px 40px -12px rgba(0, 0, 0, 0.7);
}
```

### Peran warna

| Token | Dipakai untuk | Jangan dipakai untuk |
|---|---|---|
| `--color-bg` | Latar halaman, sidebar | Kartu |
| `--color-white` | Permukaan: kartu, input, tabel | Teks di atas aksen |
| `--color-navy` | Judul, teks tebal, tombol utama, blok gelap | Garis |
| `--color-red` | Menu aktif, penekanan, garis fokus | Tombol utama, latar luas |
| `--color-red-soft` | Latar menu aktif | Teks |
| `--color-danger`, `--color-danger-soft` | Salah, peringatan, hapus | Penekanan biasa |
| `--color-on-accent` | Teks di atas aksen | Teks di atas navy (pakai `--color-white`) |
| `--color-on-status` | Teks di atas danger atau hijau | Teks di atas aksen |
| `--color-gray-50` | Header tabel, kotak di dalam kartu, hover baris | |
| `--color-gray-100` | Chip, nomor, hover tombol ikon | |
| `--color-gray-200` | Garis tepi dan pemisah standar | |
| `--color-gray-300` | Garis saat hover, garis tombol sekunder | Teks |
| `--color-gray-400` | Garis pilihan saat hover, hiasan | Teks |
| `--color-gray-500` | Teks paling pudar: keterangan, label, placeholder. Garis input dan checkbox (kontras minimal 3:1). Kotak cari di header boleh bergaris `gray-300` dan menjadi `gray-500` saat hover, karena sudah dikenali dari ikon kaca pembesar | |
| `--color-gray-600` | Teks sekunder, menu | |
| `--color-gray-700` | Teks isi | |
| `--color-gray-800` | Teks input dan kode | |
| `--color-green`, `--color-green-soft` | Benar, selesai, kemajuan | Hiasan |
| `--color-orange` | Prioritas sedang, perhatian | Hiasan |
| `--color-chart-*`, `--color-seq-*` | Grafik dan peta, lihat [`02-komponen.md`](02-komponen.md#26-grafik) bagian 26 | Teks, tombol, status |
| `--ifrc-*` | Bidang warna menurut tema: lima palet sekunder IFRC, lihat bagian 10 | Teks, tombol, status |

Perkiraan porsi warna di satu layar: 90% netral, 8% navy, 2% aksen.

### Mengganti warna aksen

Ubah nilainya saja, jangan nama tokennya. Contoh untuk aksen biru:

| Token | Terang | Gelap |
|---|---|---|
| `--color-red` | warna merek, kontras minimal 4.5:1 terhadap `#FAFAF9` | versi lebih terang, minimal 4.5:1 terhadap `#0C0C0C` |
| `--color-red-soft` | aksen dengan alpha 0.08 | aksen dengan alpha 0.12 |
| `--color-on-accent` | `#FFFFFF` kalau kontrasnya 4.5:1, kalau tidak `#0C0C0C` | sama |

Jangan ubah `--color-danger`, `--color-danger-soft`, `--color-on-status`, dan `--color-callout-critical-bg`. Komponen status salah dan peringatan sudah memakainya, jadi tetap merah apa pun aksennya. Kalau aksennya hijau, status benar tetap harus punya simbol ✓ supaya tidak tertukar dengan menu aktif.

## 3. Tipografi

Inter untuk semua teks, termasuk label kecil dan angka (pakai `font-variant-numeric: tabular-nums` supaya angka rata). Geist Mono hanya untuk kode.

| Peran | Ukuran | Tebal | Tinggi baris | Spasi huruf |
|---|---|---|---|---|
| Judul hero | `clamp(var(--text-3xl), 4.4vw, 3.5rem)` | 700 | 1.05 | -0.045em |
| Judul halaman | `clamp(2rem, 4vw, var(--text-4xl))` | 700 | 1.08 | -0.04em |
| Judul section | `--text-2xl` | 650–700 | 1.2–1.25 | -0.02 sampai -0.03em |
| Judul section di kolom kiri | `--text-xl` | 650 | 1.25 | -0.02em |
| Sub-judul | `--text-xl` | 600 | 1.4 | -0.02em |
| Judul kartu | `--text-xl` | 600 | 1.35 | -0.02em |
| Pengantar halaman | `--text-xl` | 400, `gray-500` | 1.6 | |
| Isi bacaan | `--text-lg` (16px) | 400, `gray-700` | 1.75 | |
| Teks UI, menu, isi kartu | `--text-base` (14px) | 400–500 | 1.35–1.55 | |
| Keterangan | `--text-base` | 400–500 | 1.5 | |
| Label kecil, header tabel | `--text-xs`, kapital | 500–600 | | 0.04–0.06em |

- Lebar baca maksimal `68ch`, pengantar `52ch`, judul halaman `18ch`.
- Angka yang berubah atau dibandingkan memakai `font-variant-numeric: tabular-nums`.
- Tingkat judul dibedakan lewat ukuran dan tebal, warnanya selalu navy. Teks kecil berwarna aksen atau kapital bukan judul.
- Satu kata atau frasa di judul hero boleh berwarna aksen, tidak lebih.

## 4. Spasi

Skala 4, 8, 12, 16, 24, 32, 48, 64px. Tidak ada 20px dan 40px.

| Situasi | Token |
|---|---|
| Ikon ke teks | `space-2` atau `space-3` |
| Antar kartu dalam grid | `space-3` |
| Antar isian form | `space-3` / `space-4` |
| Judul kartu ke isi | `space-2` |
| Padding kartu | `space-6` (ponsel `space-4`) |
| Padding kotak di dalam kartu | `space-4` atau `space-6` |
| Padding sel tabel | `space-3 space-4` |
| Judul section ke isi | `--section-head-gap` |
| Antar section | `--section-gap` |
| Tepi halaman | `--gutter` |

## 5. Radius, bayangan, gerak

| Radius | Untuk |
|---|---|
| 4–5px (langsung) | Kode dalam teks, chip nomor, checkbox |
| `--radius-sm` 6px | Menu, sel kecil, badge kotak |
| `--radius-md` 10px | Input, tabel, pilihan jawaban, kotak di dalam kartu |
| `--radius-lg` 14px | Kartu |
| `--radius-full` | Tombol, chip, pencarian |
| 24px (ponsel 18px) | Foto hero saja |

| Bayangan | Untuk |
|---|---|
| tanpa bayangan | Kartu saat diam |
| `--shadow-md` | Kartu saat hover |
| `--shadow-lg` | Popover, menu geser di ponsel, hover tombol utama |

- Hover kartu yang bisa diklik: garis `gray-300`, `shadow-md`, `translateY(-2px)`.
- Saat ditekan: tombol `scale(0.97)`, kartu `scale(0.99)`, tombol ikon `scale(0.94)`.
- Nomor di kartu bergeser 3px ke kanan saat hover.

| Gerak | Durasi | Token |
|---|---|---|
| Warna saat hover dan fokus | 150ms | `--transition-fast` |
| Posisi dan bayangan, menu geser | 220ms | `--transition-normal` |
| Ganti tema, buka lipatan | 300ms | `--transition-slow` |
| Isi yang baru muncul, grafik yang tumbuh | 500ms | `--transition-enter` |

Cara memakai gerak saat isi muncul ada di [`02-komponen.md`](02-komponen.md#28-gerak) bagian 28.

## 6. CSS dasar

Letakkan tepat setelah token.

```css
*, *::before, *::after { margin: 0; padding: 0; box-sizing: border-box; }
html { font-size: 16px; scroll-behavior: smooth; scroll-padding-top: calc(var(--header-height) + var(--space-6)); }
body {
  font-family: var(--font-body); font-feature-settings: 'cv11', 'ss01';
  color: var(--color-gray-700); background: var(--color-bg); line-height: 1.7;
  -webkit-font-smoothing: antialiased; -moz-osx-font-smoothing: grayscale;
}
a { color: var(--color-red); text-decoration: none; transition: color var(--transition-fast); }
a:hover { color: var(--color-navy); }
img { max-width: 100%; height: auto; }
button { font: inherit; }
button, summary, input, select, textarea, tr { transition: color var(--transition-fast), background-color var(--transition-fast), border-color var(--transition-fast); }
/* Lipatan membuka halus; browser yang belum mendukung langsung membukanya */
details { interpolate-size: allow-keywords; }
details::details-content { height: 0; opacity: 0; overflow: clip; transition: height var(--transition-slow), opacity var(--transition-slow), content-visibility var(--transition-slow) allow-discrete; }
details[open]::details-content { height: auto; opacity: 1; }
h1, h2, h3, h4 { text-wrap: balance; color: var(--color-navy); letter-spacing: -0.02em; }
h2 { font-size: var(--text-2xl); font-weight: 700; line-height: 1.2; letter-spacing: -0.03em; }
h3 { font-size: var(--text-xl); font-weight: 600; line-height: 1.35; }
::selection { background: var(--color-red-soft); color: var(--color-navy); }
:focus-visible { outline: 2px solid var(--color-red); outline-offset: 3px; border-radius: 4px; }
.icon { width: 18px; height: 18px; display: inline-block; vertical-align: middle; }
.visually-hidden { position: absolute !important; width: 1px; height: 1px; padding: 0; margin: -1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; border: 0; }
.skip-link {
  position: absolute; top: -100%; left: var(--space-3); z-index: 1000;
  padding: var(--space-2) var(--space-4); border-radius: var(--radius-full);
  background: var(--color-navy); color: var(--color-white); font-size: var(--text-base); font-weight: 500;
}
.skip-link:focus { top: var(--space-3); color: var(--color-white); }
```

## 7. Layout dan grid

Ada dua kerangka halaman.

**A. Halaman depan:** tanpa sidebar, isi di tengah selebar 1120px.

**B. Halaman kerja atau bacaan:** header tetap 64px, sidebar 272px yang bisa ditutup, isi maksimal 1200px.

Susunan `<body>` di bawah ini wajib diikuti. Isi header, sidebar, dan footer ada di [`02-komponen.md`](02-komponen.md). `id="main"` adalah tujuan skip-link, dan footer harus berada tepat setelah `<main>` supaya ikut bergeser dari sidebar.

```html
<!-- A. Halaman depan -->
<body>
  <a href="#main" class="skip-link" data-en="Skip to main content">Lompat ke konten utama</a>
  <header class="site-header">...</header>
  <main id="main" class="main">
    <section class="hero">...</section>
    <section class="section">
      <div class="wrap">
        <div class="section-head"><h2>Judul section</h2><p>Satu kalimat pengantar.</p></div>
        <div class="grid" style="--cols:2">...</div>
      </div>
    </section>
  </main>
  <footer class="site-footer">...</footer>
</body>

<!-- B. Halaman kerja atau bacaan -->
<body>
  <a href="#main" class="skip-link" data-en="Skip to main content">Lompat ke konten utama</a>
  <header class="site-header">...</header>
  <aside id="sidebar" class="sidebar">...</aside>
  <main id="main" class="main with-sidebar">
    <nav class="breadcrumb" aria-label="Breadcrumb">...</nav>
    <header class="page-head">...</header>
    <section class="sec">...</section>
    <nav class="pager" aria-label="Halaman sebelum dan sesudah">...</nav>
  </main>
  <footer class="site-footer">...</footer>
</body>
```

```css
/* A */
.wrap { max-width: calc(1120px + var(--gutter) * 2); margin: 0 auto; padding: 0 var(--gutter); }
.section { padding-top: var(--section-gap); }
.section:last-child { padding-bottom: var(--section-gap); }
.section-head { display: flex; align-items: baseline; justify-content: space-between; flex-wrap: wrap; gap: var(--space-2) var(--space-6); margin-bottom: var(--section-head-gap); }
.section-head p { max-width: 52ch; font-size: var(--text-lg); color: var(--color-gray-500); }
.split { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 2fr); gap: var(--space-12); }
.grid { display: grid; grid-template-columns: repeat(var(--cols, 3), minmax(0, 1fr)); gap: var(--space-3); }

/* B */
.main { margin-top: var(--header-height); min-height: calc(100dvh - var(--header-height)); }
.main.with-sidebar { margin-left: var(--sidebar-width); max-width: 1200px; padding: var(--space-8) var(--space-16) var(--space-16); }

@media (max-width: 1024px) {
  .main.with-sidebar { padding: var(--space-8) var(--space-8) var(--space-12); }
}
@media (max-width: 768px) {
  :root { --header-height: 56px; }
  .section-head { flex-direction: column; margin-bottom: var(--space-4); }
  .split { grid-template-columns: 1fr; gap: var(--space-4); }
  .grid { grid-template-columns: repeat(var(--cols-sm, 1), minmax(0, 1fr)); }
  .main.with-sidebar { margin-left: 0; padding: var(--space-6) var(--gutter) var(--space-12); }
}
```

| Lebar | Yang berubah |
|---|---|
| ≥ 1200px | Section bacaan menjadi dua kolom: judul 220px yang menempel, lalu isi |
| ≤ 1024px | Padding isi mengecil, grid 5 kolom menjadi 3 |
| ≤ 768px | Sidebar menjadi menu geser, `--section-gap` 24px, `--gutter` 16px, kartu utama 1 kolom |
| ≤ 420px | Grid kecil yang masih 2 kolom menjadi 1 |

Jumlah kolom di desktop: kartu berisi ringkasan 2, kartu pendek 3, langkah singkat 5. Selalu pakai `minmax(0, 1fr)` supaya teks panjang tidak mendorong grid keluar layar.

## 8. Mode gelap

Komponen yang memakai token otomatis benar. Yang perlu diurus sendiri:

- **Logo, ikon berwarna, dan grafik berupa gambar:** sediakan dua versi, lalu tampilkan sesuai tema. Kecuali logo PMI dan IFRC: tetap satu versi di atas latar putih (bagian 25 di 02-komponen.md).
- **Blok navy** (tombol utama, Ringkasan) berbalik menjadi terang dengan teks gelap. Itu memang disengaja.
- **Footer dan blok kode** tetap gelap di kedua tema, jadi warnanya sengaja tidak memakai token tema.

```css
.only-dark { display: none !important; }
[data-theme="dark"] .only-light { display: none !important; }
[data-theme="dark"] .only-dark { display: block !important; }
```

## 9. Ikon dan gambar

- Ikon: ambil dari folder `icon/`, lihat [`02-komponen.md`](02-komponen.md#24-ikon-cara-pakai) bagian 24. Ikon antarmuka tampil 18–20px (boleh sampai 32px), ikon kartu 40px.
- Kalau tidak ada yang cocok, buat SVG garis: `viewBox="0 0 24 24"`, `stroke="currentColor"`, ujung bulat. `stroke-width="2"` untuk ukuran sampai 32px, `1.5` untuk ikon kartu 40px.
- Ikon hiasan diberi `aria-hidden="true"`. Tombol yang hanya berisi ikon wajib punya `aria-label`.
- Foto: satu foto besar di hero, boleh duotone (aksen + navy). Jangan memakai foto kecil di dalam kartu.
- Grafik dan peta: warna netral untuk data biasa, aksen hanya untuk data yang ditonjolkan. Lihat [`02-komponen.md`](02-komponen.md#26-grafik) bagian 26 dan 27.

## 10. Palet IFRC

Warna resmi dari [IFRC Brand System](https://brand.ifrc.org/ifrc-brand-system/basics/colour), terdiri dari satu kelompok warna utama dan lima kelompok warna sekunder menurut tema isi. RGB dan HEX untuk layar, CMYK untuk cetak.

### Primary colours

Warna utama. Kalau ragu, pakai kelompok ini.

| Warna | Token | HEX | RGB | CMYK (%) |
|---|---|---|---|---|
| IFRC red | `--ifrc-red` | `#EE2435` | 238, 36, 53 | 0, 98, 85, 0 |
| Black | `--ifrc-black` | `#000000` | 0, 0, 0 | 50, 50, 50, 100 |
| White | `--ifrc-white` | `#FFFFFF` | 255, 255, 255 | 0, 0, 0, 0 |
| IFRC dark blue | `--ifrc-navy` | `#011E41` | 1, 30, 65 | 100, 87, 42, 52 |

### Secondary colours: Climate and environment

Untuk materi iklim dan lingkungan.

| Warna | Token | HEX | RGB | CMYK (%) |
|---|---|---|---|---|
| Dark green | `--ifrc-green-dark` | `#009775` | 0, 151, 117 | 100, 0, 68, 1 |
| Medium green | `--ifrc-green` | `#00AB84` | 0, 171, 132 | 96, 0, 68, 0 |
| Light green | `--ifrc-green-light` | `#47D7AC` | 71, 215, 172 | 55, 0, 45, 0 |

### Secondary colours: Health and wellbeing

Untuk materi kesehatan dan kesejahteraan.

| Warna | Token | HEX | RGB | CMYK (%) |
|---|---|---|---|---|
| Dark blue | `--ifrc-blue-dark` | `#0F3A50` | 15, 58, 80 | 81, 28, 0, 69 |
| Medium blue | `--ifrc-blue` | `#8DCDE2` | 141, 205, 226 | 38, 9, 0, 11 |
| Light blue | `--ifrc-blue-light` | `#CCF5FC` | 204, 245, 252 | 19, 3, 0, 1 |

### Secondary colours: Migration and identity

Untuk materi migrasi dan identitas.

| Warna | Token | HEX | RGB | CMYK (%) |
|---|---|---|---|---|
| Medium orange | `--ifrc-orange` | `#FF8200` | 255, 130, 0 | 0, 49, 100, 0 |
| Light orange | `--ifrc-orange-light` | `#FFB25B` | 255, 178, 91 | 0, 30, 64, 0 |
| IFRC dark blue | `--ifrc-navy` | `#011E41` | 1, 30, 65 | 100, 87, 42, 52 |

### Secondary colours: Values, power and inclusion

Untuk materi nilai, kekuasaan, dan inklusi.

| Warna | Token | HEX | RGB | CMYK (%) |
|---|---|---|---|---|
| Dark purple | `--ifrc-purple-dark` | `#2E1A47` | 46, 26, 71 | 25, 63, 0, 27 |
| Medium purple | `--ifrc-purple` | `#512D6D` | 81, 45, 109 | 76, 100, 0, 18 |
| Light purple | `--ifrc-purple-light` | `#958DBE` | 149, 141, 190 | 50, 46, 0, 0 |

### Secondary colours: Disasters and crises

Untuk materi bencana dan krisis.

| Warna | Token | HEX | RGB | CMYK (%) |
|---|---|---|---|---|
| IFRC dark blue | `--ifrc-navy` | `#011E41` | 1, 30, 65 | 100, 87, 42, 52 |
| Dark red | `--ifrc-red-dark` | `#D22730` | 210, 39, 48 | 0, 96, 82, 1 |
| IFRC red | `--ifrc-red` | `#EE2435` | 238, 36, 53 | 0, 98, 85, 0 |

### Memakai palet di antarmuka

Antarmuka sudah memakainya lewat token biasa: `--color-navy` adalah navy IFRC, sedangkan `--color-red` dan `--color-danger` adalah merah tua IFRC. Merah utama `#EE2435` kontrasnya hanya 4.25:1 di atas putih, jadi tidak dipakai untuk teks kecil. Di mode gelap, token biasa berganti ke versi yang lebih terang, sedangkan `--ifrc-*` tetap.

| Latar | Warna teks di atasnya |
|---|---|
| `--ifrc-red-dark`, `--ifrc-navy`, `--ifrc-blue-dark`, `--ifrc-purple-dark`, `--ifrc-purple`, `--ifrc-black` | `--ifrc-white` |
| `--ifrc-red` | Putih, hanya untuk teks 24px ke atas |
| `--ifrc-green`, `--ifrc-green-light`, `--ifrc-blue`, `--ifrc-blue-light`, `--ifrc-orange`, `--ifrc-orange-light`, `--ifrc-purple-light`, `--ifrc-white` | `--ifrc-navy` |
| `--ifrc-green-dark` | `--ifrc-navy`, hanya untuk teks 24px ke atas |

- `--ifrc-*` dipakai untuk bidang warna: sampul, blok pembuka, ilustrasi, dan materi cetak. Tombol, menu, teks, dan status tetap memakai `--color-*`.
- Satu halaman memakai satu tema, jangan mencampur beberapa tema.
- Grafik dengan beberapa seri tetap memakai `--color-chart-*`, karena warna itu sudah diuji untuk buta warna. Grafik satu seri boleh memakai warna tema yang kontrasnya minimal 3:1 terhadap latar.

## 11. Gaya bahasa antarmuka

Tulisan di tombol, pesan, dan judul ikut menentukan kesan resmi. Aturan ini berlaku untuk teks di layar, bukan isi materi.

- **Sapaan:** "Anda" dengan A kapital. Jangan "kamu", "Saudara", atau "user".
- **Huruf kapital:** hanya di awal kalimat dan nama diri, termasuk untuk judul dan tombol: "Buat laporan", bukan "Buat Laporan".
- **Tombol:** kata kerja, ditambah benda kalau perlu: "Simpan", "Buat laporan", "Unduh sertifikat". Jangan "OK", "Ya", "Submit", atau "Klik di sini".
- **Satu istilah untuk satu hal:** pilih satu dan pakai di semua layar, misalnya "Masuk" dan "Keluar", bukan campuran "Login", "Sign in", dan "Masuk".
- **Pesan salah:** sebut apa yang terjadi dan apa yang harus dilakukan, tanpa menyalahkan dan tanpa tanda seru: "Email belum diisi." bukan "Error! Field wajib diisi!".
- **Pesan berhasil:** singkat dan menyebut hasilnya: "Laporan tersimpan."
- **Singkatan:** tulis kepanjangannya saat pertama dipakai di satu halaman, misalnya "Unit Donor Darah (UDD)".
- **Angka dan waktu:** "24 Desember 2026", "14.30 WIB", "1.250 relawan", "2,5 kg".

| Hindari | Pakai |
|---|---|
| Submit | Kirim |
| Data berhasil disimpan! | Data tersimpan. |
| Terjadi kesalahan. | Data belum tersimpan. Periksa koneksi, lalu coba lagi. |
| Apakah Anda yakin? | Hapus laporan ini? |
| Klik di sini untuk mengunduh | Unduh panduan (PDF, 2 MB) |
