# 02. Komponen

Setiap komponen punya HTML dan CSS yang bisa langsung disalin. Semuanya membutuhkan token dan CSS dasar dari [`01-fondasi.md`](01-fondasi.md). Salin hanya yang dipakai.

Urutan: [Tombol](#1-tombol) · [Header](#2-header) · [Pencarian](#3-pencarian) · [Sidebar](#4-sidebar) · [Breadcrumb](#5-breadcrumb) · [Hero](#6-hero-halaman-depan) · [Kepala halaman](#7-kepala-halaman-isi) · [Kartu](#8-kartu) · [Chip](#9-chip-dan-badge) · [Section bacaan](#10-section-bacaan) · [Teks bacaan](#11-teks-bacaan) · [Daftar isi](#12-daftar-isi-dan-lipatan) · [Langkah](#13-langkah-bernomor) · [Checklist](#14-checklist) · [Tabel](#15-tabel) · [Form](#16-form) · [Pilihan](#17-pilihan-jawaban) · [Pesan](#18-pesan-dan-hasil) · [Kemajuan](#19-kemajuan-dan-angka) · [Alur langkah](#20-alur-langkah) · [Unduhan](#21-kartu-unduhan) · [Navigasi bawah](#22-sebelumnya-dan-berikutnya) · [Footer](#23-footer) · [Ikon](#24-ikon)

## 1. Tombol

| Varian | Kapan |
|---|---|
| `btn-primary` | Aksi utama, satu per kelompok |
| `btn-ghost` | Aksi kedua |
| `btn-arrow` | Tambahan untuk tombol yang membawa ke halaman lain |
| `btn-icon` | Tombol ikon di header |

```html
<div class="actions">
  <a href="#isi" class="btn btn-primary btn-arrow">Aksi utama</a>
  <button type="button" class="btn btn-ghost">Aksi kedua</button>
  <button type="button" class="btn btn-primary" disabled>Nonaktif</button>
</div>
```

```css
.actions { display: flex; flex-wrap: wrap; gap: var(--space-3); }
.btn {
  display: inline-flex; align-items: center; justify-content: center; gap: var(--space-2);
  height: 44px; padding: 0 var(--space-6); border: 1px solid transparent; border-radius: var(--radius-full);
  font-size: var(--text-md); font-weight: 600; white-space: nowrap; cursor: pointer;
  transition: transform var(--transition-fast), box-shadow var(--transition-normal), background var(--transition-fast);
}
.btn:active { transform: scale(0.97); }
.btn:disabled { opacity: 0.5; cursor: default; transform: none; box-shadow: none; }
.btn-primary, .btn-primary:hover { background: var(--color-navy); color: var(--color-white); }
.btn-primary:hover:not(:disabled) { box-shadow: var(--shadow-lg); }
.btn-ghost, .btn-ghost:hover { background: transparent; color: var(--color-navy); border-color: var(--color-gray-300); }
.btn-ghost:hover { background: var(--color-gray-100); }
.btn-arrow::after { content: '\2192'; transition: transform var(--transition-fast); }
.btn-arrow:hover::after { transform: translateX(3px); }
.btn-icon {
  display: inline-flex; align-items: center; justify-content: center; width: 36px; height: 36px; flex-shrink: 0;
  border: none; border-radius: var(--radius-full); background: transparent; color: var(--color-gray-600); cursor: pointer;
  transition: background var(--transition-fast), color var(--transition-fast), transform var(--transition-fast);
}
.btn-icon:hover { background: var(--color-gray-100); color: var(--color-navy); }
.btn-icon:active { transform: scale(0.94); }
@media (max-width: 768px) { .actions .btn { flex: 1; } }
```

Tombol yang merusak (hapus) memakai `btn-ghost` dengan teks `--color-danger`, bukan tombol merah penuh.

## 2. Header

Tetap di atas, tembus pandang dengan blur. Ini satu-satunya tempat efek blur dipakai.

```html
<a href="#main" class="skip-link">Lompat ke konten utama</a>
<header class="site-header">
  <button type="button" id="nav-toggle" class="btn-icon nav-toggle" aria-label="Buka atau tutup menu" aria-controls="sidebar" aria-expanded="false">
    <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h16"/></svg>
  </button>
  <a href="#" class="site-logo">NamaProject</a>
  <div class="site-tools">
    <div class="search">
      <input type="search" placeholder="Cari..." aria-label="Cari">
    </div>
    <button type="button" id="theme-toggle" class="btn-icon" aria-label="Ganti mode terang atau gelap">
      <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>
    </button>
  </div>
</header>
```

```css
.site-header {
  position: fixed; inset: 0 0 auto 0; z-index: 100; height: var(--header-height);
  display: flex; align-items: center; gap: var(--space-2); padding: 0 var(--space-6);
  background: color-mix(in srgb, var(--color-bg) 82%, transparent);
  -webkit-backdrop-filter: saturate(180%) blur(14px); backdrop-filter: saturate(180%) blur(14px);
  border-bottom: 1px solid var(--color-gray-200);
}
.site-logo, .site-logo:hover { font-size: var(--text-xl); font-weight: 700; letter-spacing: -0.03em; color: var(--color-navy); }
.site-logo img { height: 32px; width: auto; display: block; }
.site-tools { display: flex; align-items: center; gap: var(--space-3); margin-left: auto; min-width: 0; }
.nav-toggle { display: none; }
@media (max-width: 768px) {
  .site-header { padding: 0 var(--space-3); }
  .site-tools { gap: var(--space-1); }
  .nav-toggle { display: inline-flex; }
}
```

Halaman tanpa sidebar tidak memerlukan `nav-toggle`.

```js
const themeBtn = document.getElementById('theme-toggle');
themeBtn?.addEventListener('click', () => {
  const root = document.documentElement;
  const dark = root.getAttribute('data-theme') !== 'dark';
  if (dark) root.setAttribute('data-theme', 'dark'); else root.removeAttribute('data-theme');
  try { localStorage.setItem('theme', dark ? 'dark' : 'light'); } catch {}
});

const navBtn = document.getElementById('nav-toggle');
const sidebar = document.getElementById('sidebar');
if (navBtn && sidebar) {
  const setOpen = (open) => {
    sidebar.classList.toggle('open', open);
    navBtn.setAttribute('aria-expanded', String(open));
  };
  navBtn.addEventListener('click', () => setOpen(!sidebar.classList.contains('open')));
  document.addEventListener('click', (e) => {
    if (!sidebar.contains(e.target) && !navBtn.contains(e.target)) setOpen(false);
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && sidebar.classList.contains('open')) { setOpen(false); navBtn.focus(); }
  });
}
```

## 3. Pencarian

Hasil tampil di dalam `.search` sebagai `<div class="search-results">` berisi `<a class="search-item">`. Hanya render saat ada kata kunci. Kalau kosong, tampilkan `<p class="search-empty">Tidak ditemukan</p>`.

```html
<div class="search">
  <input type="search" value="kartu" aria-label="Cari">
  <div class="search-results">
    <a href="#" class="search-item">Kartu yang bisa diklik</a>
    <a href="#" class="search-item">Kartu unduhan</a>
  </div>
</div>
```

```css
.search { position: relative; width: 240px; min-width: 0; flex-shrink: 1; }
.search input {
  width: 100%; height: 36px; padding: 0 var(--space-3) 0 36px;
  border: 1px solid var(--color-gray-500); border-radius: var(--radius-full);
  background: var(--color-white) no-repeat 12px center / 15px url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23999' stroke-width='2' stroke-linecap='round'%3E%3Ccircle cx='11' cy='11' r='7'/%3E%3Cpath d='M20 20l-3.5-3.5'/%3E%3C/svg%3E");
  font-family: inherit; font-size: var(--text-base); color: var(--color-gray-800);
  transition: border-color var(--transition-fast), box-shadow var(--transition-fast);
}
.search input::placeholder { color: var(--color-gray-500); opacity: 1; }
.search input:focus-visible { outline-offset: 1px; border-radius: var(--radius-full); }
.search-results {
  position: absolute; top: calc(100% + var(--space-2)); right: 0; z-index: 200; width: max(100%, 320px); max-height: 360px; overflow-y: auto;
  padding: var(--space-2); background: var(--color-white); border: 1px solid var(--color-gray-200); border-radius: var(--radius-lg); box-shadow: var(--shadow-lg);
}
.search-item { display: block; padding: var(--space-2) var(--space-3); border-radius: var(--radius-sm); font-size: var(--text-base); line-height: 1.5; color: var(--color-gray-700); }
.search-item:hover, .search-item:focus { background: var(--color-gray-50); color: var(--color-navy); }
.search-empty { padding: var(--space-6); text-align: center; font-size: var(--text-base); color: var(--color-gray-500); }
@media (max-width: 768px) {
  .search { width: 140px; }
  .search input { font-size: var(--text-lg); } /* 16px: iPhone tidak memperbesar layar */
  .search-results { position: fixed; top: calc(var(--header-height) + var(--space-1)); left: var(--space-2); right: var(--space-2); width: auto; max-height: 60vh; }
}
```

## 4. Sidebar

Menu aktif punya tiga tanda sekaligus: latar `red-soft`, batang 3px di tepi kiri, dan nomor berlatar aksen.

```html
<aside id="sidebar" class="sidebar">
  <nav aria-label="Navigasi utama">
    <ul class="side-nav">
      <li class="sep">Grup satu</li>
      <li class="done"><a href="#"><span class="num">✓</span>Menu selesai<span class="visually-hidden"> (selesai)</span></a></li>
      <li class="active"><a href="#" aria-current="page"><span class="num">02</span>Menu aktif</a></li>
      <li class="sub"><a href="#">Submenu</a></li>
      <li><a href="#"><span class="num">03</span>Menu biasa</a></li>
      <li class="sep">Grup dua</li>
      <li><a href="#">Menu tanpa nomor</a></li>
    </ul>
  </nav>
</aside>
```

```css
.sidebar {
  position: fixed; top: var(--header-height); left: 0; bottom: 0; z-index: 90; width: var(--sidebar-width);
  padding: var(--space-6) var(--space-4) var(--space-8); overflow-y: auto; scrollbar-width: thin;
  background: var(--color-bg); border-right: 1px solid var(--color-gray-200);
}
.side-nav { list-style: none; display: flex; flex-direction: column; gap: 2px; }
.side-nav .sep { padding: var(--space-6) var(--space-3) var(--space-2); font-size: var(--text-xs); font-weight: 600; letter-spacing: 0.06em; text-transform: uppercase; color: var(--color-gray-500); }
.side-nav .sep:first-child { padding-top: 0; }
.side-nav a {
  position: relative; display: flex; align-items: center; gap: var(--space-3); min-height: 36px; padding: var(--space-2) var(--space-3);
  border-radius: var(--radius-sm); font-size: var(--text-base); font-weight: 500; line-height: 1.35; color: var(--color-gray-600);
  transition: background var(--transition-fast), color var(--transition-fast);
}
.side-nav a:hover { background: var(--color-gray-100); color: var(--color-navy); }
.num {
  flex-shrink: 0; width: 26px; height: 22px; display: inline-flex; align-items: center; justify-content: center; border-radius: 5px;
  font-family: var(--font-mono); font-size: var(--text-xs); font-weight: 500; color: var(--color-gray-500); background: var(--color-gray-100);
}
.side-nav .active > a { background: var(--color-red-soft); color: var(--color-navy); font-weight: 600; }
.side-nav .active > a::before { content: ''; position: absolute; left: calc(var(--space-4) * -1); top: var(--space-2); bottom: var(--space-2); width: 3px; border-radius: 0 3px 3px 0; background: var(--color-red); }
.side-nav .active .num { background: var(--color-red); color: var(--color-on-accent); }
.side-nav .done:not(.active) .num { background: var(--color-green); color: var(--color-on-status); }
/* 25px = tengah chip nomor (12 + 26/2), supaya garis pohon lurus */
.side-nav .sub a { margin-left: 25px; padding-left: var(--space-4); min-height: 32px; font-size: var(--text-sm); color: var(--color-gray-500); border-left: 1px solid var(--color-gray-200); border-radius: 0 var(--radius-sm) var(--radius-sm) 0; }
.side-nav .sub.active > a { background: transparent; color: var(--color-red); border-left: 2px solid var(--color-red); }
.side-nav .sub.active > a::before { display: none; }
@media (max-width: 768px) {
  /* visibility: menu yang tertutup tidak ikut terjangkau tombol Tab */
  .sidebar { transform: translateX(-100%); visibility: hidden; transition: transform var(--transition-normal), visibility var(--transition-normal); }
  .side-nav a, .side-nav .sub a { min-height: 44px; }
  .sidebar.open { transform: none; visibility: visible; box-shadow: var(--shadow-lg); }
}
```

## 5. Breadcrumb

```html
<nav class="breadcrumb" aria-label="Breadcrumb">
  <a href="#">Beranda</a><span class="slash" aria-hidden="true">/</span><span aria-current="page">Halaman ini</span>
</nav>
```

```css
.breadcrumb { display: flex; flex-wrap: wrap; margin-bottom: var(--space-6); font-size: var(--text-sm); }
.breadcrumb a { color: var(--color-gray-500); }
.breadcrumb a:hover { color: var(--color-navy); }
.breadcrumb [aria-current] { color: var(--color-gray-700); font-weight: 500; }
.breadcrumb .slash { margin: 0 var(--space-2); color: var(--color-gray-300); }
```

## 6. Hero halaman depan

Teks di kiri, satu foto di kanan. Di ponsel foto naik ke atas.

```html
<section class="hero">
  <div class="wrap hero-grid">
    <div class="hero-text">
      <p class="eyebrow-pill">Label pembuka</p>
      <h1><em>Frasa penting</em> di judul hero.</h1>
      <p class="lead">Satu kalimat pengantar tentang manfaat utama halaman ini.</p>
      <div class="actions">
        <a href="#isi" class="btn btn-primary btn-arrow">Aksi utama</a>
        <a href="#isi" class="btn btn-ghost">Aksi kedua</a>
      </div>
      <dl class="stats">
        <div><dt>Angka satu</dt><dd>8</dd></div>
        <div><dt>Angka dua</dt><dd>4</dd></div>
        <div><dt>Angka tiga</dt><dd>40</dd></div>
      </dl>
    </div>
    <div class="hero-media" role="img" aria-label="Deskripsi foto"></div>
  </div>
</section>
```

```css
.hero { padding-top: var(--section-gap); }
.hero-grid { display: grid; grid-template-columns: minmax(0, 1.1fr) minmax(0, 1fr); gap: var(--space-12); align-items: stretch; }
.hero-text { display: flex; flex-direction: column; justify-content: center; padding: var(--space-6) 0; }
.eyebrow-pill { align-self: flex-start; margin-bottom: var(--space-6); padding: var(--space-1) var(--space-3); border: 1px solid var(--color-gray-200); border-radius: var(--radius-full); background: var(--color-white); font-size: var(--text-sm); font-weight: 500; color: var(--color-gray-600); }
.hero h1 { margin-bottom: var(--space-4); font-size: clamp(var(--text-3xl), 4.4vw, 3.5rem); font-weight: 700; line-height: 1.05; letter-spacing: -0.045em; }
.hero h1 em { font-style: normal; color: var(--color-red); }
.lead { max-width: 44ch; margin-bottom: var(--space-6); font-size: var(--text-xl); line-height: 1.6; color: var(--color-gray-500); }
.stats { display: flex; margin-top: var(--space-8); padding-top: var(--space-4); border-top: 1px solid var(--color-gray-200); }
.stats > div { flex: 1; display: flex; flex-direction: column-reverse; justify-content: flex-end; padding-right: var(--space-4); }
.stats > div + div { padding-left: var(--space-6); border-left: 1px solid var(--color-gray-200); }
.stats dd { font-size: var(--text-2xl); font-weight: 700; line-height: 1.1; letter-spacing: -0.03em; color: var(--color-navy); }
.stats dt { margin-top: 2px; font-size: var(--text-sm); color: var(--color-gray-500); }
/* ganti latar ini dengan: url('foto.jpg') center / cover no-repeat */
.hero-media { min-height: 400px; border-radius: 24px; background: var(--color-gray-200); }
@media (max-width: 1024px) { .hero-grid { gap: var(--space-8); } }
@media (max-width: 768px) {
  .hero { padding-top: var(--space-4); }
  .hero-grid { grid-template-columns: 1fr; gap: var(--space-6); }
  .hero-text { padding: 0; }
  .hero-media { order: -1; min-height: 200px; border-radius: 18px; }
}
```

## 7. Kepala halaman isi

```html
<header class="page-head">
  <p class="eyebrow">Label 02 / 08</p>
  <h1>Judul halaman isi</h1>
  <p class="page-lead">Satu atau dua kalimat yang menjelaskan apa yang akan didapat pembaca.</p>
  <p class="page-meta">Keterangan tambahan</p>
</header>
```

```css
.page-head { margin-bottom: var(--space-6); padding-bottom: var(--space-8); border-bottom: 1px solid var(--color-gray-200); }
.eyebrow { display: inline-flex; align-items: center; gap: var(--space-2); margin-bottom: var(--space-4); font-family: var(--font-mono); font-size: var(--text-xs); font-weight: 500; letter-spacing: 0.06em; text-transform: uppercase; color: var(--color-red); }
.eyebrow::before { content: ''; width: 18px; height: 2px; border-radius: 2px; background: currentColor; }
.page-head h1 { max-width: 18ch; margin-bottom: var(--space-4); font-size: clamp(2rem, 4vw, var(--text-4xl)); font-weight: 700; line-height: 1.08; letter-spacing: -0.04em; }
.page-lead { max-width: 52ch; margin-bottom: var(--space-6); font-size: var(--text-xl); line-height: 1.6; color: var(--color-gray-500); }
.page-meta { font-size: var(--text-sm); color: var(--color-gray-500); }
```

## 8. Kartu

Kartu yang bisa diklik adalah satu `<a>` utuh, jangan menaruh link atau tombol lain di dalamnya. Kartu yang tidak bisa diklik tidak boleh punya efek hover.

```html
<div class="grid" style="--cols:2">
  <a href="#" class="card card-link card-topic">
    <svg class="card-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 3h9l4 4v14H6zM9 12h7M9 16h7"/></svg>
    <div>
      <h3>Judul kartu</h3>
      <p>Isi singkat kartu, satu sampai dua kalimat.</p>
      <p class="tags"><span class="chip">Chip</span><span class="chip chip-done">✓ Selesai</span></p>
    </div>
    <span class="card-no" aria-hidden="true">01</span>
  </a>
  <a href="#" class="card card-link card-short"><strong>Kartu pendek</strong><span>Keterangan satu baris</span></a>
</div>
```

```css
.card { padding: var(--space-6); background: var(--color-white); border: 1px solid var(--color-gray-200); border-radius: var(--radius-lg); }
.card-link, .card-link:hover { color: inherit; }
.card-link { transition: border-color var(--transition-fast), box-shadow var(--transition-normal), transform var(--transition-normal); }
.card-link:hover { border-color: var(--color-gray-300); box-shadow: var(--shadow-md); transform: translateY(-2px); }
.card-link:active { transform: scale(0.99); }
.card h3 { margin-bottom: var(--space-2); }
.card p { font-size: var(--text-base); line-height: 1.55; color: var(--color-gray-500); }
.card-topic { display: flex; align-items: flex-start; gap: var(--space-4); }
.card-topic > div { flex: 1; min-width: 0; }
.card-icon { width: 40px; height: 40px; flex-shrink: 0; color: var(--color-navy); }
.card-no { font-family: var(--font-mono); font-size: var(--text-sm); font-weight: 500; line-height: 1.6; color: var(--color-gray-500); transition: transform var(--transition-normal), color var(--transition-fast); }
.card-link:hover .card-no { color: var(--color-red); transform: translateX(3px); }
.card-short { display: flex; flex-direction: column; gap: var(--space-1); padding: var(--space-4) var(--space-6); }
.card-short strong { font-size: var(--text-md); font-weight: 600; color: var(--color-navy); }
.card-short span { font-size: var(--text-sm); color: var(--color-gray-500); }
.tags { display: flex; flex-wrap: wrap; align-items: center; gap: var(--space-2); margin-top: var(--space-3); }
@media (max-width: 768px) { .card { padding: var(--space-4); } .card-topic { gap: var(--space-3); } }
```

## 9. Chip dan badge

`level` menunjukkan tingkat 1–3 lewat jumlah batang yang terisi. Teksnya wajib ada.

```html
<p class="tags">
  <span class="chip">Netral</span>
  <span class="chip chip-done">✓ Selesai</span>
  <span class="level" data-level="2"><i></i><i></i><i></i>Menengah</span>
</p>
```

```css
.chip { display: inline-block; padding: 3px var(--space-3); border-radius: var(--radius-full); background: var(--color-gray-100); font-size: var(--text-xs); font-weight: 500; line-height: 1.6; color: var(--color-gray-600); }
.chip-done { background: var(--color-green-soft); font-weight: 600; color: var(--color-green); }
.level { display: inline-flex; align-items: center; gap: var(--space-2); height: 24px; padding: 0 var(--space-2); border: 1px solid var(--color-gray-200); border-radius: var(--radius-full); background: var(--color-white); font-size: var(--text-xs); font-weight: 600; letter-spacing: 0.02em; white-space: nowrap; color: var(--color-gray-600); }
.level i { width: 3px; margin-right: -5px; border-radius: 1px; background: var(--color-gray-300); }
.level i:nth-child(1) { height: 5px; } .level i:nth-child(2) { height: 8px; } .level i:nth-child(3) { height: 11px; margin-right: 0; }
.level[data-level="1"] i:nth-child(-n+1), .level[data-level="2"] i:nth-child(-n+2), .level[data-level="3"] i { background: var(--color-red); }
```

## 10. Section bacaan

Satu section punya nomor, judul, dan isi. Mulai 1200px judul pindah ke kolom kiri dan menempel saat digulir. Tambahkan `data-kind` hanya kalau isinya memang khusus.

| `data-kind` | Tampilan | Untuk |
|---|---|---|
| (kosong) | Tanpa kotak | Isi biasa |
| `example` | Kotak putih | Contoh, tugas |
| `warning` | Kotak merah muda | Kapan harus berhenti atau minta bantuan |
| `summary` | Kotak navy | Ringkasan, sekali per halaman |
| `aside` | Garis putus-putus | Catatan untuk pembaca tertentu |

```html
<section class="sec">
  <div class="sec-head"><span class="sec-num">01</span><h2>Section biasa</h2></div>
  <div class="sec-body prose">
    <p>Paragraf biasa dengan <strong>teks penting</strong>, <a href="#">tautan</a>, dan <code>kode</code>.</p>
    <blockquote><p>Kutipan singkat yang ingin ditonjolkan.</p></blockquote>
    <pre><code>hasil = nilai / total * 100</code></pre>
  </div>
</section>
<section class="sec" data-kind="warning">
  <div class="sec-head"><span class="sec-num">02</span><h2>Section peringatan</h2></div>
  <div class="sec-body prose"><ul><li>Hal yang perlu diwaspadai pembaca.</li></ul></div>
</section>
<section class="sec" data-kind="example">
  <div class="sec-head"><span class="sec-num">03</span><h2>Section contoh</h2></div>
  <div class="sec-body prose"><p>Contoh atau tugas di dalam kotak putih.</p></div>
</section>
<section class="sec" data-kind="aside">
  <div class="sec-head"><span class="sec-num">04</span><h2>Section catatan</h2></div>
  <div class="sec-body prose"><p>Catatan untuk pembaca tertentu.</p></div>
</section>
<section class="sec" data-kind="summary">
  <div class="sec-head"><span class="sec-num">05</span><h2>Section ringkasan</h2></div>
  <div class="sec-body prose"><ul><li>Poin utama pertama.</li><li>Poin kedua dengan <a href="#">tautan</a>.</li></ul></div>
</section>
```

```css
.sec { padding: calc(var(--section-gap) / 2) 0; border-top: 1px solid var(--color-gray-200); }
.sec:first-of-type { border-top: none; }
.sec-head { margin-bottom: var(--space-4); }
.sec-num { display: block; margin-bottom: var(--space-2); font-family: var(--font-mono); font-size: var(--text-xs); font-weight: 500; letter-spacing: 0.04em; color: var(--color-gray-500); }
.sec-head h2 { font-weight: 650; line-height: 1.25; letter-spacing: -0.02em; }
.sec-body { min-width: 0; }
.sec[data-kind] .sec-body { padding: var(--space-6); border-radius: var(--radius-lg); }
.sec[data-kind="example"] .sec-body { background: var(--color-white); border: 1px solid var(--color-gray-200); }
.sec[data-kind="warning"] .sec-body { background: var(--color-callout-critical-bg); }
.sec[data-kind="warning"] .sec-num, .sec[data-kind="warning"] li::marker { color: var(--color-danger); }
.sec[data-kind="summary"] .sec-body, .sec[data-kind="summary"] .sec-body :is(strong, h3, h4, a, blockquote, pre) { color: var(--color-white); }
.sec[data-kind="summary"] .sec-body { background: var(--color-navy); }
.sec[data-kind="summary"] .sec-body li::marker { content: '\2192\00a0\00a0'; color: inherit; }
.sec[data-kind="aside"] .sec-body { border: 1px dashed var(--color-gray-300); color: var(--color-gray-600); }
@media (min-width: 1200px) {
  .sec { display: grid; grid-template-columns: 220px minmax(0, 1fr); gap: var(--space-12); }
  .sec-head { position: sticky; top: calc(var(--header-height) + var(--space-6)); align-self: start; margin: 0; }
  .sec-head h2 { font-size: var(--text-xl); }
  .sec-num { margin-bottom: var(--space-3); font-size: var(--text-sm); }
}
```

## 11. Teks bacaan

Bungkus isi artikel atau hasil Markdown dengan `.prose`. Tautan di dalam bacaan berwarna navy dan bergaris bawah, supaya halaman tidak penuh warna aksen.

```html
<article class="prose">
  <p>Paragraf pembuka dengan <strong>teks penting</strong>, <a href="#">tautan</a>, dan <code>kode</code>.</p>
  <h3>Subjudul</h3>
  <ul><li>Butir pertama.</li><li>Butir kedua.</li></ul>
  <h4>Subjudul kecil</h4>
  <p>Lebar baris dibatasi supaya nyaman dibaca.</p>
</article>
```

```css
.prose { font-size: var(--text-lg); line-height: 1.75; color: var(--color-gray-700); }
.prose > :first-child { margin-top: 0; }
.prose > :last-child { margin-bottom: 0; }
.prose h3 { margin: var(--space-8) 0 var(--space-2); font-size: var(--text-xl); line-height: 1.4; }
.prose h4 { margin: var(--space-6) 0 var(--space-2); font-size: var(--text-lg); font-weight: 600; }
.prose p { max-width: 68ch; margin-bottom: var(--space-4); }
.prose ul, .prose ol { margin: 0 0 var(--space-4) var(--space-6); }
.prose li { margin-bottom: var(--space-2); padding-left: var(--space-1); }
.prose li::marker { color: var(--color-gray-500); }
.prose strong { font-weight: 600; color: var(--color-navy); }
.prose a { color: var(--color-navy); text-decoration: underline; text-decoration-color: var(--color-gray-300); text-decoration-thickness: 1px; text-underline-offset: 3px; }
.prose a:hover { color: var(--color-red); text-decoration-color: currentColor; }
.prose blockquote { margin: var(--space-6) 0; padding: var(--space-1) 0 var(--space-1) var(--space-6); border-left: 2px solid var(--color-red); font-size: var(--text-xl); line-height: 1.6; color: var(--color-gray-600); }
.prose blockquote p:last-child { margin-bottom: 0; }
.prose code { font-family: var(--font-mono); font-size: 0.875em; }
.prose :not(pre) > code { padding: 2px var(--space-2); border-radius: 4px; background: var(--color-gray-100); color: var(--color-gray-800); }
.prose pre { margin: var(--space-6) 0; padding: var(--space-4) var(--space-6); overflow-x: auto; border-radius: var(--radius-md); background: var(--color-red-soft); font-size: var(--text-md); line-height: 1.6; color: var(--color-navy); }
.prose img { margin: var(--space-6) 0; border: 1px solid var(--color-gray-200); border-radius: var(--radius-md); }
```

`pre` di atas berlatar merah muda untuk rumus. Untuk kode program, ganti latarnya menjadi `--color-gray-50` dengan garis 1px `--color-gray-200`.

## 12. Daftar isi dan lipatan

Pakai `<details>` untuk semua isi yang bisa dilipat.

```html
<details class="fold" open>
  <summary>Daftar isi <small>4 bagian</small></summary>
  <ol class="toc">
    <li><a href="#"><span class="num">01</span>Bagian pertama</a></li>
    <li><a href="#"><span class="num">02</span>Bagian kedua</a></li>
    <li><a href="#"><span class="num">03</span>Bagian ketiga</a></li>
    <li><a href="#"><span class="num">04</span>Bagian keempat</a></li>
  </ol>
</details>
```

```css
.fold { background: var(--color-white); border: 1px solid var(--color-gray-200); border-radius: var(--radius-lg); }
.fold summary { display: flex; align-items: center; gap: var(--space-3); padding: var(--space-4) var(--space-6); list-style: none; cursor: pointer; font-size: var(--text-md); font-weight: 600; color: var(--color-navy); }
.fold summary::-webkit-details-marker { display: none; }
.fold summary small { font-size: var(--text-sm); font-weight: 400; color: var(--color-gray-500); }
.fold summary:hover { color: var(--color-red); }
.fold summary::after { content: ''; width: 8px; height: 8px; margin-left: auto; border-right: 1.5px solid var(--color-gray-500); border-bottom: 1.5px solid var(--color-gray-500); transform: translateY(-2px) rotate(45deg); transition: transform var(--transition-normal); }
.fold[open] summary::after { transform: translateY(2px) rotate(-135deg); }
.fold[open] summary { border-bottom: 1px solid var(--color-gray-200); }
.toc { list-style: none; columns: 2; column-gap: var(--space-3); padding: var(--space-3); }
.toc li { break-inside: avoid; }
.toc a { display: flex; align-items: center; gap: var(--space-3); padding: var(--space-2) var(--space-3); border-radius: var(--radius-sm); font-size: var(--text-base); line-height: 1.4; color: var(--color-gray-600); }
.toc a:hover { background: var(--color-gray-100); color: var(--color-navy); }
@media (max-width: 768px) { .fold summary { padding: var(--space-3) var(--space-4); } .toc { columns: 1; padding: var(--space-2); } }
```

## 13. Langkah bernomor

Nomor dalam lingkaran, dihubungkan garis tipis.

```html
<ol class="steps">
  <li><strong>Langkah pertama</strong> dengan penjelasan singkat.</li>
  <li><strong>Langkah kedua</strong> dengan penjelasan singkat.</li>
  <li><strong>Langkah terakhir</strong> tanpa garis penghubung.</li>
</ol>
```

```css
.steps { list-style: none; counter-reset: step; }
.steps > li { position: relative; counter-increment: step; padding: 0 0 var(--space-6) var(--space-12); }
.steps > li:last-child { padding-bottom: 0; }
.steps > li::before { content: counter(step); position: absolute; left: 0; top: 0; width: 30px; height: 30px; display: flex; align-items: center; justify-content: center; border: 1px solid var(--color-gray-300); border-radius: 50%; background: var(--color-white); font-size: var(--text-sm); font-weight: 600; color: var(--color-navy); }
.steps > li:not(:last-child)::after { content: ''; position: absolute; left: 15px; top: 34px; bottom: 4px; width: 1px; background: var(--color-gray-200); }
.steps strong { font-weight: 600; color: var(--color-navy); }
```

## 14. Checklist

Baris dalam satu kartu. Seluruh baris bisa diklik karena memakai `<label>`.

```html
<ul class="checklist">
  <li><label><input type="checkbox" checked> Butir yang sudah selesai</label></li>
  <li><label><input type="checkbox"> Butir yang belum selesai</label></li>
</ul>
```

```css
input[type="checkbox"] {
  -webkit-appearance: none; appearance: none; flex-shrink: 0; width: 18px; height: 18px; cursor: pointer;
  border: 1.5px solid var(--color-gray-500); border-radius: 5px; background: var(--color-white);
  display: inline-grid; place-content: center;
  transition: background-color var(--transition-fast), border-color var(--transition-fast), transform var(--transition-fast);
}
input[type="checkbox"]:checked {
  background-color: var(--color-red); border-color: var(--color-red);
}
input[type="checkbox"]:checked::before {
  content: ''; width: 5px; height: 10px; border: solid var(--color-on-accent); border-width: 0 2px 2px 0; transform: translateY(-1px) rotate(45deg);
}
input[type="checkbox"]:active { transform: scale(0.9); }
.checklist { list-style: none; overflow: hidden; background: var(--color-white); border: 1px solid var(--color-gray-200); border-radius: var(--radius-lg); }
.checklist li + li { border-top: 1px solid var(--color-gray-200); }
.checklist label { display: flex; align-items: flex-start; gap: var(--space-3); padding: var(--space-3) var(--space-4); line-height: 1.6; cursor: pointer; }
.checklist input { margin-top: var(--space-1); }
.checklist label:has(:checked) { color: var(--color-gray-500); text-decoration: line-through; text-decoration-color: var(--color-gray-300); }
.checklist input:focus-visible { outline-offset: 1px; }
```

## 15. Tabel

Pembungkus yang digulir, bukan halamannya. `tabindex="0"` membuatnya bisa digulir dengan keyboard.

```html
<div class="table-wrap" tabindex="0" role="region" aria-label="Contoh tabel">
  <table>
    <thead><tr><th>Nama</th><th>Jumlah</th><th>Prioritas</th></tr></thead>
    <tbody>
      <tr><td>Baris pertama</td><td>15.000</td><td class="prio-high">Tinggi</td></tr>
      <tr><td>Baris kedua</td><td>2.100</td><td class="prio-mid">Sedang</td></tr>
      <tr><td>Baris ketiga</td><td>120</td><td class="prio-low">Rendah</td></tr>
    </tbody>
  </table>
</div>
```

```css
.table-wrap { overflow-x: auto; background: var(--color-white); border: 1px solid var(--color-gray-200); border-radius: var(--radius-md); }
.table-wrap table { width: 100%; border-collapse: collapse; font-size: var(--text-base); }
.table-wrap th { padding: var(--space-3) var(--space-4); text-align: left; white-space: nowrap; background: var(--color-gray-50); border-bottom: 1px solid var(--color-gray-200); font-size: var(--text-xs); font-weight: 600; letter-spacing: 0.04em; text-transform: uppercase; color: var(--color-gray-500); }
.table-wrap td { padding: var(--space-3) var(--space-4); vertical-align: top; border-bottom: 1px solid var(--color-gray-200); }
.table-wrap tr:last-child td { border-bottom: none; }
.table-wrap td:first-child { font-weight: 500; color: var(--color-navy); }
.prio-high, .prio-mid, .prio-low { font-weight: 600; }
.prio-high { color: var(--color-danger); } .prio-mid { color: var(--color-orange); } .prio-low { color: var(--color-green); }
@media (max-width: 768px) { .table-wrap th, .table-wrap td { padding: var(--space-3); } }
```

Baris yang bisa diklik: kursor `pointer`, hover latar `gray-50`, terpilih latar `gray-100`.

## 16. Form

Label selalu di atas isian. Pesan salah ada di bawahnya dan dihubungkan dengan `aria-describedby`.

```html
<form class="card">
  <div class="form-grid">
    <label class="field">Isian teks <input type="text" placeholder="Contoh isian"></label>
    <label class="field">Pilihan
      <select><option>Opsi satu</option><option>Opsi dua</option></select>
    </label>
    <label class="field">Isian yang salah
      <input type="number" value="-5" aria-invalid="true" aria-describedby="err-jumlah">
      <span class="field-error" id="err-jumlah">Jumlah tidak boleh kurang dari 0.</span>
    </label>
  </div>
  <div class="form-actions">
    <button type="button" class="btn btn-ghost">Batal</button>
    <button type="button" class="btn btn-primary">Simpan</button>
  </div>
</form>
```

```css
.form-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(200px, 100%), 1fr)); gap: var(--space-3) var(--space-4); align-items: start; }
.field { display: flex; flex-direction: column; gap: var(--space-2); font-size: var(--text-sm); font-weight: 500; color: var(--color-gray-600); }
.field input, .field select, .field textarea {
  width: 100%; height: 44px; padding: 0 var(--space-3); border: 1px solid var(--color-gray-500); border-radius: var(--radius-md);
  background: var(--color-white); font: inherit; font-size: var(--text-lg); font-weight: 400; color: var(--color-gray-800); font-variant-numeric: tabular-nums;
}
.field textarea { height: auto; min-height: 96px; padding: var(--space-3); line-height: 1.6; }
.field ::placeholder { color: var(--color-gray-500); opacity: 1; }
.field :is(input, select, textarea):focus-visible { outline-offset: 1px; border-radius: var(--radius-md); }
.field [aria-invalid="true"] { border-color: var(--color-danger); background: var(--color-danger-soft); }
.field-error { color: var(--color-danger); }
.form-actions { display: flex; justify-content: flex-end; flex-wrap: wrap; gap: var(--space-3); margin-top: var(--space-6); }
```

Teks isian 16px supaya iPhone tidak memperbesar layar sendiri saat isian disentuh.

## 17. Pilihan jawaban

Untuk kuis, opsi tunggal, atau pilihan paket. Setelah dijawab, semua tombol dinonaktifkan lalu diberi kelas status.

```html
<div class="card">
  <p class="question"><small>Pertanyaan 1</small>Teks pertanyaan ditulis di sini?</p>
  <div class="options" role="group" aria-label="Pilihan jawaban">
    <button type="button" class="option is-correct"><span class="key">A</span>Jawaban yang benar <span class="option-mark">✓ Benar</span></button>
    <button type="button" class="option is-wrong"><span class="key">B</span>Jawaban yang dipilih tetapi salah <span class="option-mark">✗ Salah</span></button>
    <button type="button" class="option"><span class="key">C</span>Jawaban lain</button>
  </div>
  <p class="note"><strong>Penjelasan.</strong> Alasan singkat kenapa jawabannya benar.</p>
</div>
```

```css
.question { margin-bottom: var(--space-3); font-weight: 600; }
.card .question { font-size: var(--text-lg); color: var(--color-navy); }
.question small { display: block; margin-bottom: var(--space-1); font-family: var(--font-mono); font-size: var(--text-xs); font-weight: 500; color: var(--color-gray-500); }
.options { display: flex; flex-direction: column; gap: var(--space-2); }
.option {
  display: flex; align-items: center; gap: var(--space-3); width: 100%; min-height: 44px; padding: var(--space-2) var(--space-3);
  border: 1px solid var(--color-gray-200); border-radius: var(--radius-md); background: var(--color-white);
  font-size: var(--text-base); text-align: left; color: var(--color-gray-700); cursor: pointer;
  transition: border-color var(--transition-fast), background var(--transition-fast);
}
.option:hover:not(:disabled) { border-color: var(--color-gray-400); background: var(--color-gray-50); }
.option[aria-pressed="true"] { border-color: var(--color-navy); background: var(--color-gray-100); }
.option:disabled { cursor: default; }
.option:disabled:not(.is-correct, .is-wrong) { opacity: 0.55; }
.key { flex-shrink: 0; width: 26px; height: 26px; display: inline-flex; align-items: center; justify-content: center; border-radius: var(--radius-sm); background: var(--color-gray-100); font-family: var(--font-mono); font-size: var(--text-xs); font-weight: 600; color: var(--color-gray-500); }
.option-mark { margin-left: auto; font-size: var(--text-sm); font-weight: 600; color: var(--color-navy); white-space: nowrap; }
.option.is-correct, .option.is-correct:hover { border-color: var(--color-green); background: var(--color-green-soft); color: var(--color-navy); }
.option.is-correct .key { background: var(--color-green); color: var(--color-on-status); }
.option.is-wrong, .option.is-wrong:hover { border-color: var(--color-danger); background: var(--color-danger-soft); }
.option.is-wrong .key { background: var(--color-danger); color: var(--color-on-status); }
```

## 18. Pesan dan hasil

| Kelas | Untuk |
|---|---|
| `note` | Penjelasan netral |
| `note note-bad` / `note note-good` | Hasil atau peringatan |
| `note note-strong` | Rekomendasi akhir, satu per layar |

```html
<div class="stack">
  <p class="note"><strong>Catatan.</strong> Penjelasan netral untuk pembaca.</p>
  <p class="note note-good" role="status"><strong>Berhasil.</strong> Perubahan sudah disimpan.</p>
  <p class="note note-bad" role="alert"><strong>Belum lengkap.</strong> Isi kolom yang wajib dulu.</p>
  <p class="note note-strong"><strong>Rekomendasi:</strong> satu saran akhir per layar.</p>
</div>
```

```css
.stack { display: flex; flex-direction: column; gap: var(--space-3); }
.note, .card .note { padding: var(--space-3) var(--space-4); border-radius: var(--radius-md); background: var(--color-gray-50); font-size: var(--text-base); line-height: 1.6; color: var(--color-gray-700); }
.card .note { margin-top: var(--space-3); }
.note strong { font-weight: 600; color: var(--color-navy); }
.note.note-good { background: var(--color-green-soft); }
.note.note-bad { background: var(--color-danger-soft); }
.note.note-strong, .note.note-strong :is(strong, a) { background: var(--color-navy); color: var(--color-white); }
.note.note-strong a { text-decoration: underline; text-underline-offset: 3px; }
```

## 19. Kemajuan dan angka

```html
<div class="stack">
  <div class="progress"><span>Kemajuan: <strong>3 dari 8</strong> selesai</span><progress value="3" max="8">3 dari 8</progress></div>
  <div class="kpis">
    <div class="kpi"><strong>14</strong><span>Angka netral</span></div>
    <div class="kpi is-bad"><strong>27</strong><span>Angka buruk</span></div>
    <div class="kpi is-good"><strong>92%</strong><span>Angka baik</span></div>
  </div>
  <div class="bars">
    <div class="bar is-bad"><span>Ditonjolkan</span><i style="--v:80%"></i><b>11.875</b></div>
    <div class="bar"><span>Biasa</span><i style="--v:25%"></i><b>3.000</b></div>
  </div>
</div>
```

```css
.progress { display: flex; align-items: center; flex-wrap: wrap; gap: var(--space-2) var(--space-4); font-size: var(--text-base); color: var(--color-gray-600); }
.progress progress { -webkit-appearance: none; appearance: none; flex: 1; min-width: 160px; max-width: 320px; height: 6px; overflow: hidden; border: none; border-radius: 3px; background: var(--color-gray-200); }
.progress progress::-webkit-progress-bar { background: var(--color-gray-200); }
.progress progress::-webkit-progress-value { background: var(--color-green); }
.progress progress::-moz-progress-bar { background: var(--color-green); }
.kpis { display: grid; grid-template-columns: repeat(auto-fit, minmax(110px, 1fr)); gap: var(--space-2); }
.kpi { padding: var(--space-3); border-radius: var(--radius-md); background: var(--color-gray-50); border-bottom: 3px solid var(--color-navy); }
.kpi strong { display: block; font-size: var(--text-2xl); line-height: 1.1; color: var(--color-navy); }
.kpi span { font-size: var(--text-xs); color: var(--color-gray-500); }
.kpi.is-bad { border-color: var(--color-danger); } .kpi.is-bad strong { color: var(--color-danger); }
.kpi.is-good { border-color: var(--color-green); }
.bar { display: grid; grid-template-columns: minmax(90px, 32%) 1fr auto; align-items: center; gap: var(--space-3); font-size: var(--text-sm); color: var(--color-gray-600); }
.bar + .bar { margin-top: var(--space-2); }
.bar i { height: 12px; border-radius: 6px; background: linear-gradient(var(--color-navy) 0 0) 0 / var(--v) 100% no-repeat var(--color-gray-100); }
.bar.is-bad i { background-image: linear-gradient(var(--color-danger) 0 0); }
.bar b { font-family: var(--font-mono); font-size: var(--text-xs); font-weight: 500; color: var(--color-navy); }
```

`linear-gradient` di sini hanya cara mengisi batang dengan satu warna, bukan efek gradien.

## 20. Alur langkah

Untuk proses bertahap seperti simulasi, pendaftaran, atau pembayaran. Di ponsel daftarnya digeser ke samping.

```html
<ol class="flow">
  <li class="ok"><span class="n">✓</span>Langkah selesai</li>
  <li class="on" aria-current="step"><span class="n">2</span>Langkah aktif</li>
  <li><span class="n">3</span>Langkah berikutnya</li>
</ol>
```

```css
.flow { list-style: none; display: grid; grid-template-columns: repeat(auto-fill, minmax(170px, 1fr)); gap: var(--space-2); }
.flow li { display: flex; align-items: center; gap: var(--space-2); padding: var(--space-2) var(--space-3); border: 1px solid var(--color-gray-200); border-radius: var(--radius-md); background: var(--color-white); font-size: var(--text-sm); line-height: 1.35; color: var(--color-gray-500); }
.flow .n { flex-shrink: 0; width: 22px; height: 22px; display: inline-flex; align-items: center; justify-content: center; border-radius: var(--radius-full); background: var(--color-gray-100); font-family: var(--font-mono); font-size: var(--text-xs); font-weight: 600; }
.flow .on { border-color: var(--color-red); box-shadow: 0 0 0 3px var(--color-red-soft); font-weight: 600; color: var(--color-navy); }
.flow .on .n { background: var(--color-red); color: var(--color-on-accent); }
.flow .ok { color: var(--color-gray-600); }
.flow .ok .n { background: var(--color-green); color: var(--color-on-status); }
@media (max-width: 768px) {
  .flow { display: flex; overflow-x: auto; padding: 3px; scroll-snap-type: x mandatory; }
  .flow li { flex: 0 0 150px; scroll-snap-align: start; }
}
```

## 21. Kartu unduhan

```html
<a href="#" class="card card-link download" download>
  <span class="file-type">PDF</span>
  <span class="download-text"><strong>Nama file</strong><small>2 halaman, 120 KB</small></span>
</a>
```

```css
.download { display: flex; align-items: center; gap: var(--space-4); padding: var(--space-4); }
.file-type { flex-shrink: 0; width: 44px; height: 52px; display: inline-flex; align-items: flex-end; justify-content: center; padding-bottom: var(--space-2); border-radius: var(--radius-sm); background: var(--color-navy); font-family: var(--font-mono); font-size: var(--text-xs); font-weight: 500; color: var(--color-white); }
.download-text { display: flex; flex-direction: column; gap: 2px; min-width: 0; }
.download-text strong { font-size: var(--text-base); font-weight: 600; line-height: 1.35; color: var(--color-navy); }
.download-text small { font-size: var(--text-sm); color: var(--color-gray-500); }
.download::after { content: '\2193'; flex-shrink: 0; width: 32px; height: 32px; margin-left: auto; display: inline-flex; align-items: center; justify-content: center; border-radius: var(--radius-full); background: var(--color-gray-100); font-weight: 600; color: var(--color-gray-600); transition: background var(--transition-fast), color var(--transition-fast); }
.download:hover::after { background: var(--color-red); color: var(--color-on-accent); }
```

Warna badge boleh memakai warna merek jenis file (Word `#2B579A`, Excel `#217346`) dengan teks `#FFFFFF` di kedua tema.

## 22. Sebelumnya dan berikutnya

```html
<nav class="pager" aria-label="Halaman sebelum dan sesudah">
  <a href="#"><small>Sebelumnya</small>← Halaman sebelumnya</a>
  <a href="#" class="next"><small>Berikutnya</small>Halaman berikutnya →</a>
</nav>
```

```css
.pager { display: flex; justify-content: space-between; gap: var(--space-3); margin-top: var(--section-gap); padding-top: var(--space-6); border-top: 1px solid var(--color-gray-200); }
.pager a { flex: 1; max-width: 50%; padding: var(--space-4) var(--space-6); background: var(--color-white); border: 1px solid var(--color-gray-200); border-radius: var(--radius-lg); font-size: var(--text-md); font-weight: 500; color: var(--color-navy); transition: border-color var(--transition-fast), box-shadow var(--transition-normal); }
.pager a:hover { border-color: var(--color-gray-300); box-shadow: var(--shadow-md); }
.pager small { display: block; margin-bottom: var(--space-1); font-size: var(--text-xs); letter-spacing: 0.05em; text-transform: uppercase; color: var(--color-gray-500); }
.pager .next { margin-left: auto; text-align: right; }
@media (max-width: 768px) { .pager { flex-direction: column; } .pager a { max-width: none; } .pager .next { margin-left: 0; } }
```

## 23. Footer

Selalu gelap di kedua tema, dengan garis atas aksen 3px. Warnanya sengaja ditulis langsung karena tidak ikut tema.

```html
<footer class="site-footer">
  <div class="wrap">
    <div class="footer-top">
      <div><a href="#" class="footer-title">NamaProject</a><p>Satu kalimat tentang project ini.</p></div>
      <nav aria-label="Navigasi footer"><a href="#">Beranda</a><a href="#">Menu satu</a><a href="#">Menu dua</a></nav>
    </div>
    <div class="footer-bottom"><span>Dibangun oleh tim kamu</span><span>2026</span></div>
  </div>
</footer>
```

```css
.site-footer { --f-bg: #0B1220; --f-fg: #F5F5F4; --f-muted: #9CA3AF; --f-line: rgba(255, 255, 255, 0.1); padding: var(--space-8) 0 var(--space-6); background: var(--f-bg); border-top: 3px solid var(--color-red); font-size: var(--text-sm); color: var(--f-muted); }
[data-theme="dark"] .site-footer { --f-bg: #000000; }
.footer-top { display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: var(--space-6); padding-bottom: var(--space-6); }
.footer-title { font-size: var(--text-md); font-weight: 700; }
.footer-top nav { display: flex; flex-wrap: wrap; gap: var(--space-1) var(--space-6); font-weight: 500; }
.site-footer a, .site-footer a:hover { color: var(--f-fg); }
.site-footer a:hover { text-decoration: underline; text-underline-offset: 3px; }
.footer-bottom { display: flex; justify-content: space-between; flex-wrap: wrap; gap: var(--space-2) var(--space-6); padding-top: var(--space-4); border-top: 1px solid var(--f-line); font-size: var(--text-xs); }
.main.with-sidebar ~ .site-footer { margin-left: var(--sidebar-width); }
@media (max-width: 768px) {
  .main.with-sidebar ~ .site-footer { margin-left: 0; }
  .footer-top { flex-direction: column; align-items: flex-start; gap: var(--space-4); }
}
```

## 24. Ikon

Ambil dari folder [`icon/`](icon), jangan menggambar ikon baru kalau yang cocok sudah ada. Isinya dua folder besar: `ui/` untuk antarmuka dan DevOps, `humanitarian/` untuk layanan kemanusiaan. Pilih kategorinya, atau cari lewat nama filenya (bahasa Inggris), misalnya `flood`, `water`, `download`.

| Letak file | Untuk | Cara pakai |
|---|---|---|
| `icon/ui/<kategori>/`, dan SVG yang langsung berada di `icon/humanitarian/<kategori>/` | Ikon kecil 18–20px: tombol, menu, status. Pilih akhiran `-line`; `-fill` hanya untuk keadaan aktif | Tempel isi SVG langsung, tambahkan `class="icon"`. Di React boleh memakai paket `@ifrc-go/icons`, kecuali untuk ikon tambahan dari `build-icons.mjs` |
| `icon/humanitarian/<kategori>/black/` | Ikon topik kemanusiaan 40px ke atas: kartu, bencana, layanan | Kelas `icon-ifrc`; warnanya mengikuti `color` dan mode gelap |
| `icon/humanitarian/<kategori>/colour/` | Ilustrasi dua warna, paling banyak satu kelompok per halaman | `<img>` di mode terang, `icon-ifrc` di mode gelap |
| `icon/humanitarian/<kategori>/white/` | Di luar web, misalnya slide berlatar gelap | Di web pakai `icon-ifrc` |

Di dalam `black/`, `colour/`, dan `white/`, awalan `IFRC-icons-` adalah ikon IFRC dan `PMI-icons-` adalah tambahan untuk layanan PMI. Untuk rilis aplikasi pakai `ui/devops/rocket-line` dan untuk pemantauan sistem `ui/devops/pulse-line`; `humanitarian/people/deploy` bergambar orang berangkat tugas.

| Kategori | Isi |
|---|---|
| **`ui/`** | |
| `navigation/`, `actions/`, `status/` | Panah dan menu; tambah, ubah, hapus, cari, unduh; peringatan, centang, notifikasi |
| `forms/`, `layout/`, `settings/`, `files/` | Checkbox dan kalender; tabel dan dashboard; pengaturan; file, folder, gambar |
| `account-security/`, `design/`, `media/`, `devops/` | Login, pengguna, kunci; alat gambar dan mode terang/gelap; play, pause, volume, video; server, database, git, pipeline, backup, firewall |
| `charts/`, `devices/` | Grafik batang, garis, lingkaran; laptop, ponsel, wifi, QR code |
| `communication/` | Telepon, email, media sosial |
| **`humanitarian/`** | |
| `disasters/`, `environment/` | Bencana dan cuaca; polusi dan lingkungan |
| `health/`, `relief/` | Kesehatan dan donor darah; pangan, air, hunian, perlindungan |
| `people/`, `volunteers/`, `transport/`, `equipment/` | Kelompok orang; relawan dan pelatihan; kendaraan dan logistik; peralatan lapangan |
| `communication/`, `operations/`, `finance/` | Wawancara, pengeras suara, siaran pers; rencana, analisis, koordinasi; dana dan donasi |
| `principles/`, `movement/` | Tujuh prinsip dasar; Perhimpunan Nasional, wilayah, lambang |

Padanan layanan PMI dan Gerakan. Semua ada dalam `black/`, `colour/`, dan `white/`; nama yang diawali `*` adalah ikon IFRC, sisanya `PMI-icons-`.

| Layanan | Ikon |
|---|---|
| Tujuh prinsip dasar | `principles/Seven-fundamental-principles`, `principles/*Humanity`, `principles/*Impartiality`, `principles/*Neutrality`, `principles/*Independence`, `principles/*Voluntary-service`, `principles/*Unity`, `principles/*Universality` |
| Pengembangan PMR dan relawan, pelatihan | `volunteers/Youth-and-volunteer-development`, `volunteers/Training`, `volunteers/Youth-volunteer-PMR`, `volunteers/Volunteer-corps-KSR`, `volunteers/Skilled-volunteer-TSR`, `volunteers/Community-action-team-SIBAT`, `volunteers/PMR-Mula`, `volunteers/PMR-Madya`, `volunteers/PMR-Wira` |
| Kegiatan dan kelengkapan organisasi | `volunteers/Jumbara`, `volunteers/Temu-Karya`, `volunteers/Member-card`, `volunteers/Certificate`, `volunteers/Uniform`, `movement/General-assembly`, `movement/Headquarters`, `finance/Fundraising-month` |
| Diseminasi, humas, umpan balik masyarakat | `communication/Dissemination`, `communication/Public-relations`, `communication/Community-feedback` |
| Pelayanan darah/UDD | `health/Blood-center`, `health/Blood-stock`, `health/Blood-type`, `health/*Blood-donation`, `transport/Blood-mobile-unit` |
| Golongan dan proses donor darah | `health/Blood-type-B`, `health/Blood-type-AB`, `health/Blood-type-O`, `health/Blood-rhesus`, `health/Platelets-and-plasma`, `health/Apheresis`, `health/Hemoglobin-check`, `health/Donor-chair`, `health/Blood-cooler-box`, `health/Donor-card` |
| Pelayanan kesehatan, rumah sakit, wabah | `health/Health-service`, `health/Hospital`, `health/Epidemic-preparedness`, `health/Dengue`, `health/Diarrhoea-cholera`, `health/Rabies` |
| Kesehatan masyarakat dan alat bantu | `health/Maternal-child-health`, `health/Nutrition`, `health/Elderly-home-care`, `health/Wheelchair`, `health/Oxygen-cylinder` |
| WASH dan promosi kebersihan | `relief/*Water-and-sanitation-WASH`, `relief/Hygiene-promotion` |
| Barang bantuan | `relief/Hygiene-kit`, `relief/Family-kit`, `relief/Baby-kit`, `relief/School-kit`, `relief/Kitchen-set`, `relief/Tarpaulin`, `relief/Jerrycan`, `relief/Mosquito-net`, `relief/Sleeping-mat`, `relief/Foldable-jerrycan`, `relief/Floor-mat` |
| Sandang dan perlengkapan diri | `relief/Clothing`, `relief/Underwear`, `relief/Sarong`, `relief/Towel`, `relief/Footwear`, `relief/Holy-book`, `relief/Face-mask`, `relief/Diapers`, `relief/School-bag` |
| Bantuan pangan | `relief/Food-package`, `relief/Rice`, `relief/Instant-noodles`, `relief/Biscuits`, `relief/Salted-eggs`, `relief/Shredded-meat-abon`, `relief/Canned-food`, `relief/Cooking-oil`, `relief/Ready-to-eat-meal`, `relief/Infant-formula` |
| Perlengkapan rumah tangga | `relief/Folding-bed`, `relief/Gas-stove`, `relief/Bucket`, `relief/Water-filter`, `relief/Solar-lamp`, `relief/Portable-radio` |
| Alat kebersihan | `relief/Cleaning-kit`, `relief/Broom-and-mop`, `relief/Brush-and-dustpan`, `relief/Floor-squeegee`, `relief/Disinfectant-liquid` |
| Perbaikan rumah dan mata pencaharian | `relief/Shelter-tool-kit`, `relief/Roofing-sheet`, `relief/Plywood`, `relief/Cement`, `relief/Nails`, `relief/Paint`, `relief/Seedlings`, `relief/Fertilizer`, `relief/Voucher` |
| Relief, RFL, shelter, dapur umum | `relief/Relief-distribution`, `relief/Restoring-family-links`, `relief/I-am-safe`, `relief/I-am-searching`, `relief/*Shelter`, `relief/Public-kitchen` |
| Dukungan psikososial (PSP) | `health/*PSS-psychosocial-support`, `relief/Trauma-healing` |
| IM, posko, pusat data dan informasi | `operations/Information-management`, `operations/Command-post`, `operations/Data-information-center` |
| Logistik, asesmen, pemetaan | `transport/*Logistics`, `operations/Warehouse`, `operations/Assessment`, `operations/Mapping` |
| Mobil | `transport/Double-cabin-pickup`, `transport/Water-tanker`, `transport/Relief-truck`, `transport/Tracked-vehicle-Hagglunds`, `transport/Mobile-kitchen`, `transport/Mobile-clinic` |
| Alat berat dan angkut | `transport/Excavator`, `transport/Forklift`, `transport/Trailer` |
| Ambulans darurat, transportasi, jenazah | `transport/Ambulance`, `transport/Patient-transport-ambulance`, `transport/Hearse` |
| Motor, motor roda tiga, perahu | `transport/Scooter`, `transport/Motorcycle`, `transport/Cargo-tricycle`, `transport/Rescue-boat` |
| Peralatan | `equipment/Water-pump`, `equipment/Water-treatment`, `equipment/Generator`, `equipment/Handheld-radio`, `equipment/Disinfectant-sprayer`, `equipment/Emergency-go-bag`, `equipment/Mud-pump`, `equipment/High-pressure-washer`, `equipment/Fogging-machine`, `equipment/Water-bladder`, `equipment/Tap-stand`, `equipment/Water-hose` |
| Alat kerja | `equipment/Hand-saw`, `equipment/Hammer`, `equipment/Hoe-and-shovel`, `equipment/Wheelbarrow`, `equipment/Tin-snips`, `equipment/Measuring-tape`, `equipment/Axe`, `equipment/Crowbar`, `equipment/Ladder`, `equipment/Toolbox` |
| Alat pelindung diri | `equipment/Safety-gloves`, `equipment/Safety-boots`, `equipment/Safety-goggles`, `equipment/Hazmat-suit` |
| Listrik dan komunikasi | `equipment/Floodlight`, `equipment/Solar-panel`, `equipment/Cable-reel`, `equipment/Satellite-phone`, `equipment/Satellite-internet`, `equipment/Radio-tower`, `equipment/GPS-device`, `equipment/Drone` |
| Sarana lapangan | `equipment/Platoon-tent`, `equipment/Family-tent`, `equipment/Field-kitchen-unit`, `equipment/Portable-toilet`, `equipment/Folding-table-and-chair` |
| Alat medis lapangan | `equipment/Spinal-board`, `equipment/Neck-collar`, `equipment/Splint`, `equipment/AED`, `equipment/Blood-pressure-monitor`, `equipment/Infrared-thermometer`, `equipment/Body-bag` |
| Pencarian dan penyelamatan | `equipment/Life-jacket`, `equipment/Rescue-rope`, `equipment/Chainsaw`, `equipment/Safety-helmet`, `equipment/Flashlight`, `equipment/Safety-harness`, `equipment/Carabiner`, `equipment/Hydraulic-cutter`, `equipment/Fire-extinguisher`, `equipment/Paddle`, `equipment/Outboard-motor`, `equipment/Diving-gear` |
| Prabencana | `disasters/Mitigation`, `disasters/*Disaster-Preparedness`, `disasters/Early-warning-system`, `disasters/Anticipatory-action`, `disasters/Risk-awareness`, `environment/Tree-planting` |
| Jenis bencana tambahan | `disasters/Coastal-erosion`, `disasters/Flash-flood`, `disasters/Liquefaction`, `disasters/Settlement-fire`, `disasters/Transport-accident`, `disasters/Civil-unrest`, `disasters/Technological-failure` |
| Saat bencana | `disasters/Victim-evacuation`, `health/*First-aid-CPR`, `relief/*Tent`, `relief/*Water-tank` |
| Pascabencana | `relief/Public-facility-rehabilitation`, `relief/Housing-reconstruction`, `relief/Reconstruction`, `relief/New-start`, `relief/*Livelihoods` |
| Perlindungan dan layanan ICRC | `people/Safeguarding`, `people/Detention-visit`, `disasters/Weapon-contamination`, `movement/International-humanitarian-law`, `health/Physical-rehabilitation`, `health/Dead-body-management` |

```html
<div class="stack">
  <p class="tags">
    <svg class="icon" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" viewBox="0 0 24 24" fill="currentColor">
        <g clip-path="url(#alert-line_svg__a)">
            <path d="m12.866 3 9.526 16.5a1 1 0 0 1-.866 1.5H2.474a1 1 0 0 1-.866-1.5L11.134 3a1 1 0 0 1 1.732 0Zm-8.66 16h15.588L12 5.5 4.206 19ZM11 16h2v2h-2v-2Zm0-7h2v5h-2V9Z"/>
        </g>
        <defs>
            <clipPath id="alert-line_svg__a">
                <path d="M0 0h24v24H0z"/>
            </clipPath>
        </defs>
    </svg>
    Ikon antarmuka, 18px
  </p>
  <p class="tags">
    <span class="icon-ifrc" style="--icon:url('/icon/humanitarian/disasters/black/IFRC-icons-black_Floods.svg')" aria-hidden="true"></span>
    Ikon topik, 40px
  </p>
  <p class="tags">
    <img class="icon-colour only-light" src="/icon/humanitarian/transport/colour/IFRC-icons-colour_Airdrop.svg" alt="">
    <span class="icon-ifrc only-dark" style="--icon:url('/icon/humanitarian/transport/black/IFRC-icons-black_Airdrop.svg')" aria-hidden="true"></span>
    Ikon dua warna, 40px
  </p>
</div>
```

```css
.icon-ifrc, .icon-colour { display: inline-block; width: 40px; height: 40px; flex-shrink: 0; }
.icon-ifrc { color: var(--color-navy); background-color: currentColor; -webkit-mask: var(--icon) center / contain no-repeat; mask: var(--icon) center / contain no-repeat; }
```

- Salin hanya file ikon yang dipakai ke project tujuan, lalu sesuaikan `/icon/...` dengan alamat folder aset di sana. Tulis dari akar situs, dan ganti spasi di nama file dengan `%20`.
- `icon-ifrc` memerlukan server web. Kalau HTML dibuka langsung dari disk (`file://`), browser memblokir mask dan ikonnya tidak tampil.
- Jangan menempelkan isi SVG berawalan `IFRC-icons-` atau `additional-icons_` ke HTML. Nama kelas di dalamnya (`.st0`, `.st1`) sama di semua file, sehingga warnanya saling menimpa.
- Ikon berawalan `PMI-icons-` dan ikon antarmuka yang tercantum di `build-icons.mjs` dibuat untuk panduan ini, bukan ikon resmi IFRC atau PMI. Ubah gambarnya di `build-icons.mjs`, lalu jalankan `node build-icons.mjs`; jangan mengedit SVG-nya langsung.
- Jangan memakai lambang palang merah, bulan sabit merah, atau logo IFRC sebagai ikon medis, hiasan, atau identitas project lain. Lambang itu dilindungi hukum.
- Ikon antarmuka selain yang tercantum di `build-icons.mjs` berasal dari [IFRCGo/go-icons](https://github.com/IFRCGo/go-icons) versi 2.0.2 (commit `7e43947`), lisensi MIT. Sertakan [`LICENSE-go-icons`](icon/LICENSE-go-icons) kalau menyalinnya. Ikon berawalan `IFRC-icons-` dan `additional-icons_` tidak menyertakan lisensi; pastikan izinnya sebelum dipakai di luar IFRC/PMI.
