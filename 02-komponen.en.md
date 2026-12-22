# 02. Components

Every component has HTML and CSS you can copy straight away. All of them need the tokens and base CSS from [`01-fondasi.en.md`](01-fondasi.en.md). Copy only what you use.

Order: [Buttons](#1-buttons) · [Header](#2-header) · [Search](#3-search) · [Sidebar](#4-sidebar) · [Breadcrumb](#5-breadcrumb) · [Hero](#6-home-hero) · [Page header](#7-page-header) · [Cards](#8-cards) · [Chips](#9-chips-and-badges) · [Reading section](#10-reading-section) · [Body text](#11-body-text) · [Contents](#12-contents-and-accordion) · [Steps](#13-numbered-steps) · [Checklist](#14-checklist) · [Tables](#15-tables) · [Forms](#16-forms) · [Choices](#17-choices) · [Messages](#18-messages-and-results) · [Progress](#19-progress-and-stats) · [Step flow](#20-step-flow) · [Downloads](#21-download-cards) · [Bottom navigation](#22-previous-and-next) · [Footer](#23-footer) · [Icons: how to use](#24-icons-how-to-use) · [Charts](#25-charts) · [Maps](#26-maps) · [Motion](#27-motion)

## 1. Buttons

| Variant | When |
|---|---|
| `btn-primary` | Main action, one per group |
| `btn-ghost` | Secondary action |
| `btn-icon` | Icon button in the header |

```html
<div class="actions">
  <a href="#" class="btn btn-primary">Aksi utama</a>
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
.btn-icon {
  display: inline-flex; align-items: center; justify-content: center; width: 36px; height: 36px; flex-shrink: 0;
  border: none; border-radius: var(--radius-full); background: transparent; color: var(--color-gray-600); cursor: pointer;
  transition: background var(--transition-fast), color var(--transition-fast), transform var(--transition-fast);
}
.btn-icon:hover { background: var(--color-gray-100); color: var(--color-navy); }
.btn-icon:active { transform: scale(0.94); }
@media (max-width: 768px) { .actions .btn { flex: 1; } }
```

A destructive button (delete) uses `btn-ghost` with `--color-danger` text, not a solid red button.

## 2. Header

Stays at the top, translucent with blur. This is the only place the blur effect is used.

```html
<a href="#main" class="skip-link" data-en="Skip to main content">Lompat ke konten utama</a>
<header class="site-header">
  <button type="button" id="nav-toggle" class="btn-icon nav-toggle" aria-label="Buka atau tutup menu" aria-controls="sidebar" aria-expanded="false">
    <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h16"/></svg>
  </button>
  <a href="#" class="site-logo">NamaProject</a>
  <div class="site-tools">
    <div class="search">
      <input type="search" placeholder="Cari..." aria-label="Cari" data-en-placeholder="Search..." data-en-label="Search">
    </div>
    <button type="button" id="lang-toggle" class="btn-icon lang-toggle" aria-label="Ganti bahasa ke English" data-en-label="Switch language to Bahasa Indonesia"><span class="lang-flag" data-flag="id"><svg class="flag" viewBox="0 0 3 2" aria-hidden="true"><path fill="#CE1126" d="M0 0h3v1H0z"/><path fill="#fff" d="M0 1h3v1H0z"/></svg></span><span class="lang-flag" data-flag="en"><svg class="flag" viewBox="0 0 60 30" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><clipPath id="flag-uk"><path d="M30 15h30v15zv15H0zH0V0zV0h30z"/></clipPath><path fill="#012169" d="M0 0h60v30H0z"/><path stroke="#fff" stroke-width="6" d="M0 0l60 30M60 0L0 30"/><path stroke="#C8102E" stroke-width="4" clip-path="url(#flag-uk)" d="M0 0l60 30M60 0L0 30"/><path stroke="#fff" stroke-width="10" d="M30 0v30M0 15h60"/><path stroke="#C8102E" stroke-width="6" d="M30 0v30M0 15h60"/></svg></span></button>
    <button type="button" id="theme-toggle" class="btn-icon" aria-label="Ganti mode terang atau gelap" data-en-label="Toggle light or dark mode">
      <svg class="icon theme-moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>
      <svg class="icon theme-sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/></svg>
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
/* ikon di kiri nama: <img src="..." alt=""> sebelum teks */
.site-logo { display: inline-flex; align-items: center; gap: var(--space-2); white-space: nowrap; flex-shrink: 0; }
.site-logo, .site-logo:hover { font-size: var(--text-xl); font-weight: 700; letter-spacing: -0.03em; color: var(--color-navy); }
.site-logo img, .site-logo svg { height: 20px; width: auto; display: block; } /* setinggi huruf kapital; logo tanpa teks: 32px */
.site-tools { display: flex; align-items: center; gap: var(--space-1); margin-left: auto; min-width: 0; }
.nav-toggle { display: none; }
/* tombol bahasa: bendera bahasa yang aktif, klik langsung berganti. Warna bendera boleh ditulis langsung, seperti logo */
.flag { width: 21px; height: 14px; flex-shrink: 0; border-radius: 2px; box-shadow: 0 0 0 1px var(--color-gray-200); }
.lang-flag { display: none; }
html[lang="id"] .lang-flag[data-flag="id"], html[lang="en"] .lang-flag[data-flag="en"] { display: inline-flex; }
/* tema: ikon menunjukkan mode yang aktif, seperti bendera bahasa: matahari di mode terang, bulan di mode gelap */
.theme-moon, [data-theme="dark"] .theme-sun { display: none; }
[data-theme="dark"] .theme-moon { display: block; }
@media (max-width: 768px) {
  .site-header { padding: 0 var(--space-3); }
  .site-logo, .site-logo:hover { font-size: var(--text-lg); } /* beri ruang untuk kotak cari di layar sempit */
  .site-tools { gap: var(--space-1); }
  .nav-toggle { display: inline-flex; }
}
```

Pages without a sidebar do not need `nav-toggle`.

Order of the tools on the right: search, language button, then theme button. The language button shows the flag of the active language; one click switches between Indonesian and English. The theme button shows the active mode: a sun in light mode, a moon in dark mode. The choice is stored in `localStorage`. Translatable text carries its English translation right on the element: `data-en` for the text content, `data-en-label` for `aria-label`, and `data-en-placeholder` for the placeholder. Put `data-en` only on elements that contain text alone, because their whole content is replaced. Single-language apps may leave this button out.

```js
const themeBtn = document.getElementById('theme-toggle');
themeBtn?.addEventListener('click', () => {
  const root = document.documentElement;
  const apply = () => {
    const dark = root.getAttribute('data-theme') !== 'dark';
    root.classList.add('theme-switching');
    if (dark) root.setAttribute('data-theme', 'dark'); else root.removeAttribute('data-theme');
    root.offsetWidth; // paksa warna baru dihitung selagi transisi dimatikan
    root.classList.remove('theme-switching');
    try { localStorage.setItem('theme', dark ? 'dark' : 'light'); } catch {}
  };
  // Browser tanpa View Transitions langsung berganti tanpa memudar
  if (document.startViewTransition && !matchMedia('(prefers-reduced-motion: reduce)').matches) document.startViewTransition(apply).ready.catch(() => {}); // klik cepat membatalkan pudaran sebelumnya
  else apply();
});

// Bahasa: teks asli disimpan saat pertama berganti, jadi bahasa Indonesia tetap ditulis biasa di HTML
const langBtn = document.getElementById('lang-toggle');
const setLang = (lang) => {
  const en = lang === 'en';
  document.documentElement.lang = lang;
  for (const [kunci, ambil, pasang] of [
    ['', (el) => el.textContent, (el, v) => { el.textContent = v; }],
    ['Label', (el) => el.getAttribute('aria-label'), (el, v) => el.setAttribute('aria-label', v)],
    ['Placeholder', (el) => el.placeholder, (el, v) => { el.placeholder = v; }],
  ]) {
    for (const el of document.querySelectorAll(`[data-en${kunci && '-' + kunci.toLowerCase()}]`)) {
      el.dataset['id' + (kunci || 'Text')] ??= ambil(el);
      pasang(el, en ? el.dataset['en' + kunci] : el.dataset['id' + (kunci || 'Text')]);
    }
  }
  try { localStorage.setItem('lang', lang); } catch {}
  document.dispatchEvent(new CustomEvent('langchange', { detail: lang }));
};
langBtn?.addEventListener('click', () => setLang(document.documentElement.lang === 'en' ? 'id' : 'en'));
try { if (localStorage.getItem('lang') === 'en') setLang('en'); } catch {}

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

## 3. Search

Results show inside `.search` as a `<div class="search-results">` containing `<a class="search-item">`. Render only when there is a search term. If nothing is found, show `<p class="search-empty">Tidak ditemukan</p>`.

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
  border: 1px solid var(--color-gray-300); border-radius: var(--radius-full);
  background: var(--color-white) no-repeat 12px center / 15px url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23999' stroke-width='2' stroke-linecap='round'%3E%3Ccircle cx='11' cy='11' r='7'/%3E%3Cpath d='M20 20l-3.5-3.5'/%3E%3C/svg%3E");
  font-family: inherit; font-size: var(--text-base); color: var(--color-gray-800);
  transition: border-color var(--transition-fast), box-shadow var(--transition-fast);
}
.search input::placeholder { color: var(--color-gray-500); opacity: 1; }
.search input:focus-visible { outline-offset: 1px; border-radius: var(--radius-full); }
.search input:hover { border-color: var(--color-gray-500); }
.search-results {
  position: absolute; top: calc(100% + var(--space-2)); right: 0; z-index: 200; width: max(100%, 320px); max-height: 360px; overflow-y: auto;
  padding: var(--space-2); background: var(--color-white); border: 1px solid var(--color-gray-200); border-radius: var(--radius-lg); box-shadow: var(--shadow-lg);
}
.search-item { display: block; padding: var(--space-2) var(--space-3); border-radius: var(--radius-sm); font-size: var(--text-base); line-height: 1.5; color: var(--color-gray-700); }
.search-item:hover, .search-item:focus { background: var(--color-gray-50); color: var(--color-navy); }
.search-empty { padding: var(--space-6); text-align: center; font-size: var(--text-base); color: var(--color-gray-500); }
@media (max-width: 768px) {
  .search { width: 140px; }
  .search input { font-size: var(--text-lg); padding: 0 var(--space-2) 0 32px; background-position: 10px center; } /* 16px: iPhone tidak memperbesar layar; padding kecil agar muat di layar sempit */
  .search-results { position: fixed; top: calc(var(--header-height) + var(--space-1)); left: var(--space-2); right: var(--space-2); width: auto; max-height: 60vh; }
}
```

## 4. Sidebar

The active menu item has three markers at once: a `red-soft` background, a 3px bar on the left edge, and a number on an accent background.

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

## 6. Home hero

Text on the left, one photo on the right. On phones the photo moves to the top. Figures use the `kpi` cards from section 19, three at most. Remove them if no figure matters.

```html
<section class="hero">
  <div class="wrap hero-grid">
    <div class="hero-text">
      <p class="eyebrow-pill">Label pembuka</p>
      <h1><em>Frasa penting</em> di judul hero.</h1>
      <p class="lead">Satu kalimat pengantar tentang manfaat utama halaman ini.</p>
      <div class="actions">
        <a href="#" class="btn btn-primary">Aksi utama</a>
        <a href="#" class="btn btn-ghost">Aksi kedua</a>
      </div>
      <div class="kpis">
        <div class="kpi"><strong>8</strong><span>Angka satu</span></div>
        <div class="kpi"><strong>4</strong><span>Angka dua</span></div>
        <div class="kpi"><strong>40</strong><span>Angka tiga</span></div>
      </div>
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
.hero .kpis { grid-template-columns: repeat(3, minmax(0, 1fr)); margin-top: var(--space-8); } /* dasar .kpi ada di bagian 19 */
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

## 7. Page header

`eyebrow` is only a position hint above the `<h1>`, for example "Module 02 / 08". Do not use it as a section title, and remove it if it adds no new information.

```html
<header class="page-head">
  <p class="eyebrow">Label 02 / 08</p>
  <h1>Judul halaman isi</h1>
  <p class="page-lead">Satu atau dua kalimat yang menjelaskan apa yang akan didapat pembaca.</p>
  <p class="page-meta">Keterangan tambahan</p>
</header>
```

```css
.page-head { margin-bottom: var(--space-6); }
.eyebrow { margin-bottom: var(--space-2); font-family: var(--font-mono); font-size: var(--text-xs); font-weight: 500; letter-spacing: 0.06em; text-transform: uppercase; color: var(--color-gray-500); }
.page-head h1 { max-width: 18ch; margin-bottom: var(--space-4); font-size: clamp(2rem, 4vw, var(--text-4xl)); font-weight: 700; line-height: 1.08; letter-spacing: -0.04em; }
.page-lead { max-width: 52ch; font-size: var(--text-xl); line-height: 1.6; color: var(--color-gray-500); }
.page-meta { margin-top: var(--space-4); font-size: var(--text-sm); color: var(--color-gray-500); }
```

## 8. Cards

A clickable card is one whole `<a>`; do not put another link or button inside it. A card that is not clickable must not have a hover effect.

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

## 9. Chips and badges

`level` shows levels 1–3 through the number of filled bars. The text is required.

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

## 10. Reading section

A section has a number, a title, and content. From 1200px the title moves to the left column and sticks while scrolling. Add `data-kind` only when the content really is special.

| `data-kind` | Look | For |
|---|---|---|
| (empty) | No box | Ordinary content |
| `example` | White box | Examples, tasks |
| `warning` | Pink box | When to stop or ask for help |
| `summary` | Navy box | Summary, once per page |
| `aside` | Dashed border | Notes for particular readers |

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
.sec { padding: calc(var(--section-gap) / 2) 0; }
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

## 11. Body text

Wrap article content or rendered Markdown in `.prose`. Links inside body text are navy and underlined, so the page is not full of accent colour.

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
.prose code { overflow-wrap: anywhere; font-family: var(--font-mono); font-size: 0.875em; }
.prose :not(pre) > code { padding: 2px var(--space-2); border-radius: 4px; background: var(--color-gray-100); color: var(--color-gray-800); }
.prose pre { margin: var(--space-6) 0; padding: var(--space-4) var(--space-6); overflow-x: auto; border-radius: var(--radius-md); background: var(--color-red-soft); font-size: var(--text-md); line-height: 1.6; color: var(--color-navy); }
.prose img { margin: var(--space-6) 0; border: 1px solid var(--color-gray-200); border-radius: var(--radius-md); }
```

A plain `pre` has a pink background and is only for formulas. Program code uses `<pre class="code">`, which looks like a code editor: a dark background in both themes.

```html
<pre class="code" tabindex="0"><code><span class="c-com">// Hitung persentase</span>
<span class="c-key">const</span> hasil = <span class="c-fn">hitung</span>(<span class="c-num">3</span>, <span class="c-str">'selesai'</span>);</code></pre>
```

```css
/* Warna ditulis langsung karena editor tetap gelap di kedua tema */
.code, .prose pre.code {
  --c-bg: #1E1E1E; --c-fg: #D4D4D4; color-scheme: dark;
  padding: var(--space-4) var(--space-6); overflow: auto; border-radius: var(--radius-md); background: var(--c-bg);
  font-family: var(--font-mono); font-size: var(--text-sm); line-height: 1.6; tab-size: 2; color: var(--c-fg);
}
.c-com { color: #7CB668; } .c-str { color: #CE9178; } .c-num { color: #B5CEA8; }
.c-key { color: #C586C0; } .c-tag { color: #569CD6; } .c-attr { color: #9CDCFE; } .c-fn { color: #DCDCAA; } .c-sel { color: #D7BA7D; }
```

| Class | For |
|---|---|
| `c-com`, `c-str`, `c-num` | Comments; quoted text; numbers and colour codes |
| `c-key`, `c-fn` | Keywords such as `const` and `@media`; function names |
| `c-tag`, `c-attr`, `c-sel` | HTML tags; HTML attributes and CSS properties; CSS selectors |

If the project already uses a code highlighter (Prism, Shiki, highlight.js), use it with a dark theme. Without a highlighter, the background and text are enough.

## 12. Contents and accordion

Use `<details>` for everything that can be collapsed.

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

## 13. Numbered steps

Numbers in circles, joined by a thin line.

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

Rows inside one card. The whole row is clickable because it uses `<label>`.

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

## 15. Tables

The wrapper scrolls, not the page. `tabindex="0"` makes it scrollable with the keyboard.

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
.table-wrap { width: fit-content; max-width: 100%; overflow-x: auto; background: var(--color-white); border: 1px solid var(--color-gray-200); border-radius: var(--radius-md); }
.table-wrap table { width: auto; border-collapse: collapse; font-size: var(--text-base); }
.table-wrap th { padding: var(--space-3) var(--space-4); text-align: left; white-space: nowrap; background: var(--color-gray-50); border-bottom: 1px solid var(--color-gray-200); font-size: var(--text-xs); font-weight: 600; letter-spacing: 0.04em; text-transform: uppercase; color: var(--color-gray-500); }
.table-wrap td { padding: var(--space-3) var(--space-4); vertical-align: top; border-bottom: 1px solid var(--color-gray-200); }
.table-wrap tr:last-child td { border-bottom: none; }
.table-wrap td:first-child { font-weight: 500; color: var(--color-navy); }
.prio-high, .prio-mid, .prio-low { font-weight: 600; }
.prio-high { color: var(--color-danger); } .prio-mid { color: var(--color-orange); } .prio-low { color: var(--color-green); }
@media (max-width: 768px) { .table-wrap th, .table-wrap td { padding: var(--space-3); } }
```

Clickable rows: `pointer` cursor, `gray-50` background on hover, `gray-100` background when selected.

## 16. Forms

The label is always above the field. The error message sits below it and is linked with `aria-describedby`.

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

Field text is 16px so iPhone does not zoom the screen by itself when the field is tapped.

## 17. Choices

For quizzes, single options, or plan choices. Once answered, all buttons are disabled and given a status class.

```html
<div class="card">
  <p class="question"><small>Pertanyaan 1</small>Teks pertanyaan ditulis di sini?</p>
  <div class="options" role="group" aria-label="Pilihan jawaban">
    <button type="button" class="option is-correct" disabled><span class="key">A</span>Jawaban yang benar <span class="option-mark">✓ Benar</span></button>
    <button type="button" class="option is-wrong" disabled><span class="key">B</span>Jawaban yang dipilih tetapi salah <span class="option-mark">✗ Salah</span></button>
    <button type="button" class="option" disabled><span class="key">C</span>Jawaban lain</button>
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

## 18. Messages and results

| Class | For |
|---|---|
| `note` | Neutral explanation |
| `note note-bad` / `note note-good` | Results or warnings |
| `note note-strong` | Final recommendation, one per screen |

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

## 19. Progress and stats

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
/* Kartu angka mengikuti kartu di bagian 8; di dalam kartu lain menjadi kotak abu tanpa garis */
.kpis { display: grid; grid-template-columns: repeat(auto-fit, minmax(110px, 1fr)); gap: var(--space-3); }
.kpi { padding: var(--space-4); border: 1px solid var(--color-gray-200); border-radius: var(--radius-lg); background: var(--color-white); }
.card .kpi { border: none; border-radius: var(--radius-md); background: var(--color-gray-50); }
.kpi strong { display: block; margin-bottom: var(--space-1); font-size: var(--text-2xl); line-height: 1.1; color: var(--color-navy); }
.kpi span { display: block; font-size: var(--text-sm); line-height: 1.4; color: var(--color-gray-500); }
.kpi.is-bad strong { color: var(--color-danger); } .kpi.is-good strong { color: var(--color-green); }
@media (max-width: 768px) { .kpi { padding: var(--space-3); } }
/* subgrid: semua baris memakai lebar kolom yang sama, jadi panjang batang bisa dibandingkan */
.bars { display: grid; grid-template-columns: minmax(90px, 32%) 1fr auto; gap: var(--space-2) var(--space-3); }
.bar { display: grid; grid-column: 1 / -1; grid-template-columns: subgrid; align-items: center; font-size: var(--text-sm); color: var(--color-gray-600); }
.bar i { height: 12px; border-radius: 6px; background: linear-gradient(var(--color-navy) 0 0) 0 / var(--v) 100% no-repeat var(--color-gray-100); }
.bar.is-bad i { background-image: linear-gradient(var(--color-danger) 0 0); }
.bar b { text-align: right; font-family: var(--font-mono); font-size: var(--text-xs); font-weight: 500; color: var(--color-navy); }
```

`linear-gradient` here is only a way to fill the bar with one colour, not a gradient effect.

## 20. Step flow

For staged processes such as simulations, registration, or payment. On phones the list scrolls sideways.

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

## 21. Download cards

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

The badge colour may use the file type's brand colour (Word `#2B579A`, Excel `#217346`) with `#FFFFFF` text in both themes.

## 22. Previous and next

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

Always dark in both themes, with a 3px accent line on top. Its colours are deliberately written directly because they do not follow the theme.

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
.site-footer { --f-bg: #011E41; --f-fg: #F5F5F4; --f-muted: #9CA3AF; --f-line: rgba(255, 255, 255, 0.1); padding: var(--space-8) 0 var(--space-6); background: var(--f-bg); border-top: 3px solid var(--color-red); font-size: var(--text-sm); color: var(--f-muted); }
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

## 24. Icons: how to use

The full list of every icon, with search and filters, is in Library → [All icons](demo.html#semua-ikon) in the demo. This section explains how to use them.

Take them from the [`icon/`](icon) folder; do not draw a new icon if a fitting one exists. It holds four main folders by source: `go-ifrc/` (interface, go-icons), `sims-ifrc/` (humanitarian services, official IFRC icons), `pmi/` (PMI services made for this guide, same style as `sims-ifrc/`), and `ui/` (interface and DevOps made for this guide, same style as `go-ifrc/`). Pick a category, or search by file name (English), for example `flood`, `water`, `download`.

| File location | For | How to use |
|---|---|---|
| `icon/go-ifrc/<category>/`, `icon/ui/<category>/` | Small icons, usually 18–20px: buttons, menus, status. For 24–32px still use these icons and change their width and height. Pick the `-line` suffix; `-fill` is only for the active state. The solid icons in `go-ifrc/humanitarian/` are also only for small sizes | Paste the SVG content directly and add `class="icon"`. In React you may use the `@ifrc-go/icons` package, except for icons in `icon/ui/` |
| `icon/sims-ifrc/<category>/black/`, `icon/pmi/<category>/black/` | Humanitarian topic icons at 40px and up: cards, disasters, services | Class `icon-ifrc`; the colour follows `color` and dark mode |
| `.../<category>/colour/` | Two-colour illustrations, at most one group per page | `<img>` in light mode, `icon-ifrc` in dark mode |
| `.../<category>/white/` | Outside the web, for example dark-background slides | On the web use `icon-ifrc` |

Inside `black/`, `colour/`, and `white/`, the `IFRC-icons-` prefix marks IFRC icons and `PMI-icons-` (in `icon/pmi/`) marks additions for PMI services; `additional-icons_` are IFRC additions that exist only in `colour/`. For app releases use `ui/devops/rocket-line` and for system monitoring `ui/devops/pulse-line`; `go-ifrc/humanitarian/deploy` shows a person setting off on deployment.

| Category | Contents |
|---|---|
| **`go-ifrc/`, `ui/`** | |
| `navigation/`, `actions/`, `status/` | Arrows and menus; add, edit, delete, search, download; warnings, checks, notifications |
| `forms/`, `layout/`, `settings/`, `files/` | Checkboxes and calendars; tables and dashboards; settings; files, folders, images |
| `account-security/`, `design/`, `media/`, `devops/` | Login, users, locks; drawing tools and light/dark mode; play, pause, volume, video; servers, databases, git, pipelines, backups, firewalls |
| `charts/`, `devices/` | Bar, line, and pie charts; laptops, phones, wifi, QR codes |
| `communication/` | Phone, email, social media |
| `humanitarian/` | Small solid versions for humanitarian topics: map labels, menus, filters. Do not mix them with IFRC-style icons |
| **`sims-ifrc/`, `pmi/`** | |
| `disasters/`, `environment/` | Disasters and weather; pollution and environment |
| `health/`, `relief/` | Health and blood donation; food, water, shelter, protection |
| `people/`, `volunteers/`, `transport/`, `equipment/` | Groups of people; volunteers and training; vehicles and logistics; field equipment |
| `communication/`, `operations/`, `finance/` | Interviews, loudspeakers, press releases; planning, analysis, coordination; funds and donations |
| `principles/`, `movement/` | Seven Fundamental Principles; National Societies, IFRC regions, emblems |

Mapping of PMI and Movement services. All are in `black/`, `colour/`, and `white/`; names starting with `*` are IFRC icons, the rest are `PMI-icons-` in `icon/pmi/`.

| Service | Icons |
|---|---|
| Seven Fundamental Principles | `principles/Seven-fundamental-principles`, `principles/*Humanity`, `principles/*Impartiality`, `principles/*Neutrality`, `principles/*Independence`, `principles/*Voluntary-service`, `principles/*Unity`, `principles/*Universality`, and a second version: `principles/Humanity-v2`, `principles/Impartiality-v2`, `principles/Neutrality-v2`, `principles/Independence-v2`, `principles/Voluntary-service-v2`, `principles/Unity-v2`, `principles/Universality-v2`. The default is the IFRC version (`*`); use `-v2` if the surrounding icons have red fills. Do not mix both in one view |
| Red Cross Youth (PMR) and volunteer development, training; KSR is the Volunteer Corps, TSR the Skilled Volunteers, SIBAT the Community-Based Action Team; PMR Mula, Madya, and Wira are the primary, junior high, and senior high school levels | `volunteers/Youth-and-volunteer-development`, `volunteers/Training`, `volunteers/Youth-volunteer-PMR`, `volunteers/Volunteer-corps-KSR`, `volunteers/Skilled-volunteer-TSR`, `volunteers/Community-action-team-SIBAT`, `volunteers/PMR-Mula`, `volunteers/PMR-Madya`, `volunteers/PMR-Wira` |
| Organisational activities and items: Jumbara (PMR jamboree), Temu Karya (volunteer gathering), General Assembly (Musyawarah), Headquarters (Markas), PMI Fundraising Month (Bulan Dana) | `volunteers/Jumbara`, `volunteers/Temu-Karya`, `volunteers/Member-card`, `volunteers/Certificate`, `volunteers/Uniform`, `movement/General-assembly`, `movement/Headquarters`, `finance/Fundraising-month` |
| Dissemination (of IHL and the Fundamental Principles), public relations, community engagement and accountability (CEA) feedback | `communication/Dissemination`, `communication/Public-relations`, `communication/Community-feedback` |
| Blood services / Blood Donor Unit (UDD) | `health/Blood-center`, `health/Blood-stock`, `health/Blood-type`, `health/*Blood-donation`, `transport/Blood-mobile-unit` |
| Blood groups and the donation process | `health/Blood-type-B`, `health/Blood-type-AB`, `health/Blood-type-O`, `health/Blood-rhesus`, `health/Platelets-and-plasma`, `health/Apheresis`, `health/Hemoglobin-check`, `health/Donor-chair`, `health/Blood-cooler-box`, `health/Donor-card` |
| Health services, hospitals, outbreaks | `health/Health-service`, `health/Hospital`, `health/Epidemic-preparedness`, `health/Dengue`, `health/Diarrhoea-cholera`, `health/Rabies` |
| Community health and assistive devices | `health/Maternal-child-health`, `health/Nutrition`, `health/Elderly-home-care`, `health/Wheelchair`, `health/Oxygen-cylinder` |
| WASH and hygiene promotion | `relief/*Water-and-sanitation-WASH`, `relief/Hygiene-promotion` |
| Relief items | `relief/Hygiene-kit`, `relief/Family-kit`, `relief/Baby-kit`, `relief/School-kit`, `relief/Kitchen-set`, `relief/Tarpaulin`, `relief/Jerrycan`, `relief/Mosquito-net`, `relief/Sleeping-mat`, `relief/Foldable-jerrycan`, `relief/Floor-mat` |
| Clothing and personal items | `relief/Clothing`, `relief/Underwear`, `relief/Sarong`, `relief/Towel`, `relief/Footwear`, `relief/Holy-book`, `relief/Face-mask`, `relief/Diapers`, `relief/School-bag` |
| Food assistance | `relief/Food-package`, `relief/Rice`, `relief/Instant-noodles`, `relief/Biscuits`, `relief/Salted-eggs`, `relief/Shredded-meat-abon`, `relief/Canned-food`, `relief/Cooking-oil`, `relief/Ready-to-eat-meal`, `relief/Infant-formula` |
| Household items | `relief/Folding-bed`, `relief/Gas-stove`, `relief/Bucket`, `relief/Water-filter`, `relief/Solar-lamp`, `relief/Portable-radio` |
| Cleaning tools | `relief/Cleaning-kit`, `relief/Broom-and-mop`, `relief/Brush-and-dustpan`, `relief/Floor-squeegee`, `relief/Disinfectant-liquid` |
| Home repair and livelihoods | `relief/Shelter-tool-kit`, `relief/Roofing-sheet`, `relief/Plywood`, `relief/Cement`, `relief/Nails`, `relief/Paint`, `relief/Seedlings`, `relief/Fertilizer`, `relief/Voucher` |
| Relief distribution, Restoring Family Links (RFL), shelter, public kitchen | `relief/Relief-distribution`, `relief/Restoring-family-links`, `relief/I-am-safe`, `relief/I-am-searching`, `relief/*Shelter`, `relief/Public-kitchen` |
| Psychosocial Support (PSS) | `health/*PSS-psychosocial-support`, `relief/Trauma-healing` |
| Information management (IM), emergency operations post (Posko), data and information centre (Pusdatin) | `operations/Information-management`, `operations/Command-post`, `operations/Data-information-center` |
| Logistics, assessment, mapping | `transport/*Logistics`, `operations/Warehouse`, `operations/Assessment`, `operations/Mapping` |
| Cars | `transport/Double-cabin-pickup`, `transport/Water-tanker`, `transport/Relief-truck`, `transport/Tracked-vehicle-Hagglunds`, `transport/Mobile-kitchen`, `transport/Mobile-clinic` |
| Heavy and haulage equipment | `transport/Excavator`, `transport/Forklift`, `transport/Trailer` |
| Emergency ambulance, patient transport, hearse | `transport/Ambulance`, `transport/Patient-transport-ambulance`, `transport/Hearse` |
| Motorbikes, tricycles, boats | `transport/Scooter`, `transport/Motorcycle`, `transport/Cargo-tricycle`, `transport/Rescue-boat` |
| Equipment | `equipment/Water-pump`, `equipment/Water-treatment`, `equipment/Generator`, `equipment/Handheld-radio`, `equipment/Disinfectant-sprayer`, `equipment/Emergency-go-bag`, `equipment/Mud-pump`, `equipment/High-pressure-washer`, `equipment/Fogging-machine`, `equipment/Water-bladder`, `equipment/Tap-stand`, `equipment/Water-hose` |
| Work tools | `equipment/Hand-saw`, `equipment/Hammer`, `equipment/Hoe-and-shovel`, `equipment/Wheelbarrow`, `equipment/Tin-snips`, `equipment/Measuring-tape`, `equipment/Axe`, `equipment/Crowbar`, `equipment/Ladder`, `equipment/Toolbox` |
| Personal protective equipment | `equipment/Safety-gloves`, `equipment/Safety-boots`, `equipment/Safety-goggles`, `equipment/Hazmat-suit` |
| Power and communications | `equipment/Floodlight`, `equipment/Solar-panel`, `equipment/Cable-reel`, `equipment/Satellite-phone`, `equipment/Satellite-internet`, `equipment/Radio-tower`, `equipment/GPS-device`, `equipment/Drone` |
| Field facilities | `equipment/Platoon-tent`, `equipment/Family-tent`, `equipment/Field-kitchen-unit`, `equipment/Portable-toilet`, `equipment/Folding-table-and-chair` |
| Field medical equipment | `equipment/Spinal-board`, `equipment/Neck-collar`, `equipment/Splint`, `equipment/AED`, `equipment/Blood-pressure-monitor`, `equipment/Infrared-thermometer`, `equipment/Body-bag` |
| Search and rescue | `equipment/Life-jacket`, `equipment/Rescue-rope`, `equipment/Chainsaw`, `equipment/Safety-helmet`, `equipment/Flashlight`, `equipment/Safety-harness`, `equipment/Carabiner`, `equipment/Hydraulic-cutter`, `equipment/Fire-extinguisher`, `equipment/Paddle`, `equipment/Outboard-motor`, `equipment/Diving-gear` |
| Before a disaster | `disasters/Mitigation`, `disasters/*Disaster-Preparedness`, `disasters/Early-warning-system`, `disasters/Anticipatory-action`, `disasters/Risk-awareness`, `environment/Tree-planting` |
| Additional hazard types | `disasters/Coastal-erosion`, `disasters/Flash-flood`, `disasters/Liquefaction`, `disasters/Settlement-fire`, `disasters/Transport-accident`, `disasters/Civil-unrest`, `disasters/Technological-failure` |
| During a disaster | `disasters/Victim-evacuation`, `health/*First-aid-CPR`, `relief/*Tent`, `relief/*Water-tank` |
| After a disaster | `relief/Public-facility-rehabilitation`, `relief/Housing-reconstruction`, `relief/Reconstruction`, `relief/New-start`, `relief/*Livelihoods` |
| Protection and ICRC services (detention visits, weapon contamination, IHL, physical rehabilitation, management of the dead) | `people/Safeguarding`, `people/Detention-visit`, `disasters/Weapon-contamination`, `movement/International-humanitarian-law`, `health/Physical-rehabilitation`, `health/Dead-body-management` |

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
    <span class="icon-ifrc" style="--icon:url('/icon/sims-ifrc/disasters/black/IFRC-icons-black_Floods.svg')" aria-hidden="true"></span>
    Ikon topik, 40px
  </p>
  <p class="tags">
    <img class="icon-colour only-light" src="/icon/sims-ifrc/transport/colour/IFRC-icons-colour_Airdrop.svg" alt="">
    <span class="icon-ifrc only-dark" style="--icon:url('/icon/sims-ifrc/transport/black/IFRC-icons-black_Airdrop.svg')" aria-hidden="true"></span>
    Ikon dua warna, 40px
  </p>
</div>
```

```css
.icon-ifrc, .icon-colour { display: inline-block; width: 40px; height: 40px; flex-shrink: 0; }
.icon-ifrc { color: var(--color-navy); background-color: currentColor; -webkit-mask: var(--icon) center / contain no-repeat; mask: var(--icon) center / contain no-repeat; }
```

- Copy only the icon files you use into the target project, then change `/icon/...` to the asset folder path there. Write it from the site root.
- `icon-ifrc` needs a web server. If the HTML is opened straight from disk (`file://`), the browser blocks the mask and the icon does not show.
- Do not paste the content of SVGs prefixed `IFRC-icons-` or `additional-icons_` into HTML. The class names inside them (`.st0`, `.st1`) are the same in every file, so their colours override each other.
- The icons in `icon/pmi/` were made for this guide; they are not official IFRC or PMI icons. Change a drawing in `build-icons.mjs`, then run `node build-icons.mjs`; do not edit the SVG directly. The rules for adding icons are in [`CONTRIBUTING.md`](https://github.com/indrautomoputra/rc-style-guide/blob/main/CONTRIBUTING.md).
- Do not use the red cross, red crescent, or IFRC logo as a medical icon, decoration, or another project's identity. Those emblems are protected by law.
- Icons that contain those emblems: `sims-ifrc/movement/*Red-Cross-NS`, `sims-ifrc/movement/*Red-Crescent-NS`, `sims-ifrc/principles/*Independence`, plus `appeals`, `appeals-two`, `dref`, `sims`, and `red-cross-national-society` in `go-ifrc/humanitarian/`. Use them only to refer to the Movement or a National Society. `go-main` is the IFRC GO logo, so only use it to link there.
- Medical icons that contain a plus sign (`clinic`, `evac`, `emergency-response-unit`, `healthadvice`, `case-management`, `recovery` in `go-ifrc/humanitarian/`) must not be coloured red on a white background, because they would look like the red cross emblem.
- The icons in `icon/go-ifrc/` come from [IFRCGo/go-icons](https://github.com/IFRCGo/go-icons) version 2.0.2 (commit `7e43947`), MIT licence. Include [`LICENSE-go-icons`](icon/LICENSE-go-icons) if you copy them. Icons prefixed `IFRC-icons-` and `additional-icons_` come without a licence; make sure you have permission before using them outside IFRC/PMI.

## 25. Charts

Decide the question being answered first, then the shape. The title says what it shows, the caption below gives the unit and period. All figures here are sample data.

| Question | Shape |
|---|---|
| How much right now? | A single figure (`kpi`, section 19), optionally with a small line |
| How has it changed? | Line; area for a single quantity such as stock; columns if there are few periods |
| Which is the largest? | Horizontal bars, sorted from largest |
| How do two things compare by region? | Grouped columns |
| Has the target been reached? | Bars with a target line, or `progress` (section 19) |
| Up or down? | Diverging |
| What share? | Composition; stacked columns for several regions; donut for a single total |
| What are the age and sex? | Population pyramid |
| How is it distributed? | Histogram |
| Are two measures related? | Scatter |
| When is it busiest? | Heatmap |
| When does each stage run? | Timeline |
| How many remain at each stage? | Horizontal bars, ordered by stage |
| Where? | Map (section 26) |

| Colour | For |
|---|---|
| `--color-gray-500` and one `--color-red` | Default: one data point highlighted, the rest neutral |
| `--color-chart-1`, `-2`, `-3` | Two or three equal series. Use them in order, and one series keeps one colour across all charts. A fourth part uses `--color-gray-500` |
| `--color-seq-1` to `-5` | Low to high values: heatmaps and choropleth maps |
| `--color-danger`, `--color-orange`, `--color-green` | Only when the meaning really is bad, attention, or good |

### Change over time

```html
<div class="chart-grid">
  <figure class="card chart">
    <figcaption><strong>Garis: donor per bulan</strong><span>Jumlah orang, Januari–Juni</span></figcaption>
    <ul class="chart-legend"><li style="--c:var(--color-chart-1)">Donor lama</li><li style="--c:var(--color-chart-2)">Donor baru</li></ul>
    <div class="chart-plot">
      <div class="chart-y" aria-hidden="true"><span>300</span><span>200</span><span>100</span><span>0</span></div>
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        <polyline style="stroke:var(--color-chart-1)" points="8.33,60 25,50 41.67,53.33 58.33,30 75,20 91.67,10"/>
        <polyline style="stroke:var(--color-chart-2)" points="8.33,70 25,63.33 41.67,56.67 58.33,60 75,50 91.67,45"/>
      </svg>
      <div class="chart-hits">
        <span tabindex="0" role="img" aria-label="Januari: donor lama 120, donor baru 90" data-tip="Januari: donor lama 120, donor baru 90" style="--a:60%;--b:70%"></span>
        <span tabindex="0" role="img" aria-label="Februari: donor lama 150, donor baru 110" data-tip="Februari: donor lama 150, donor baru 110" style="--a:50%;--b:63.33%"></span>
        <span tabindex="0" role="img" aria-label="Maret: donor lama 140, donor baru 130" data-tip="Maret: donor lama 140, donor baru 130" style="--a:53.33%;--b:56.67%"></span>
        <span tabindex="0" role="img" aria-label="April: donor lama 210, donor baru 120" data-tip="April: donor lama 210, donor baru 120" style="--a:30%;--b:60%"></span>
        <span tabindex="0" role="img" aria-label="Mei: donor lama 240, donor baru 150" data-tip="Mei: donor lama 240, donor baru 150" style="--a:20%;--b:50%"></span>
        <span class="is-last" tabindex="0" role="img" aria-label="Juni: donor lama 270, donor baru 165" data-tip="Juni: donor lama 270, donor baru 165" style="--a:10%;--b:45%"></span>
      </div>
    </div>
    <div class="chart-x" aria-hidden="true"><span>Jan</span><span>Feb</span><span>Mar</span><span>Apr</span><span>Mei</span><span>Jun</span></div>
    <details class="chart-data">
      <summary>Lihat sebagai tabel</summary>
      <div class="table-wrap" tabindex="0" role="region" aria-label="Donor per bulan">
        <table>
          <thead><tr><th>Bulan</th><th>Donor lama</th><th>Donor baru</th></tr></thead>
          <tbody>
            <tr><td>Januari</td><td>120</td><td>90</td></tr>
            <tr><td>Februari</td><td>150</td><td>110</td></tr>
            <tr><td>Maret</td><td>140</td><td>130</td></tr>
            <tr><td>April</td><td>210</td><td>120</td></tr>
            <tr><td>Mei</td><td>240</td><td>150</td></tr>
            <tr><td>Juni</td><td>270</td><td>165</td></tr>
          </tbody>
        </table>
      </div>
    </details>
  </figure>
  <figure class="card chart">
    <figcaption><strong>Area: stok darah</strong><span>Jumlah kantong di akhir bulan</span></figcaption>
    <div class="chart-plot">
      <div class="chart-y" aria-hidden="true"><span>600</span><span>400</span><span>200</span><span>0</span></div>
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        <polygon style="fill:var(--color-chart-1)" points="8.33,100 8.33,46.67 25,31.67 41.67,36.67 58.33,51.67 75,25 91.67,13.33 91.67,100"/>
        <polyline style="stroke:var(--color-chart-1)" points="8.33,46.67 25,31.67 41.67,36.67 58.33,51.67 75,25 91.67,13.33"/>
      </svg>
      <div class="chart-hits">
        <span tabindex="0" role="img" aria-label="Januari: stok 320" data-tip="Januari: stok 320" style="--a:46.67%"></span>
        <span tabindex="0" role="img" aria-label="Februari: stok 410" data-tip="Februari: stok 410" style="--a:31.67%"></span>
        <span tabindex="0" role="img" aria-label="Maret: stok 380" data-tip="Maret: stok 380" style="--a:36.67%"></span>
        <span tabindex="0" role="img" aria-label="April: stok 290" data-tip="April: stok 290" style="--a:51.67%"></span>
        <span tabindex="0" role="img" aria-label="Mei: stok 450" data-tip="Mei: stok 450" style="--a:25%"></span>
        <span class="is-last" tabindex="0" role="img" aria-label="Juni: stok 520" data-tip="Juni: stok 520" style="--a:13.33%"></span>
      </div>
    </div>
    <div class="chart-x" aria-hidden="true"><span>Jan</span><span>Feb</span><span>Mar</span><span>Apr</span><span>Mei</span><span>Jun</span></div>
  </figure>
  <figure class="card chart">
    <figcaption><strong>Kolom: April paling banyak kejadian</strong><span>Jumlah kejadian, Januari–Juni</span></figcaption>
    <div class="chart-plot">
      <div class="chart-y" aria-hidden="true"><span>30</span><span>20</span><span>10</span><span>0</span></div>
      <div class="chart-hits chart-cols">
        <span tabindex="0" role="img" aria-label="Januari: 12 kejadian" data-tip="Januari: 12 kejadian"><i style="--v:40%"></i></span>
        <span tabindex="0" role="img" aria-label="Februari: 18 kejadian" data-tip="Februari: 18 kejadian"><i style="--v:60%"></i></span>
        <span tabindex="0" role="img" aria-label="Maret: 15 kejadian" data-tip="Maret: 15 kejadian"><i style="--v:50%"></i></span>
        <span class="is-focus" tabindex="0" role="img" aria-label="April: 27 kejadian" data-tip="April: 27 kejadian"><b>27</b><i style="--v:90%"></i></span>
        <span tabindex="0" role="img" aria-label="Mei: 9 kejadian" data-tip="Mei: 9 kejadian"><i style="--v:30%"></i></span>
        <span tabindex="0" role="img" aria-label="Juni: 6 kejadian" data-tip="Juni: 6 kejadian"><i style="--v:20%"></i></span>
      </div>
    </div>
    <div class="chart-x" aria-hidden="true"><span>Jan</span><span>Feb</span><span>Mar</span><span>Apr</span><span>Mei</span><span>Jun</span></div>
  </figure>
  <figure class="card chart">
    <figcaption><strong>Garis kecil: tren di bawah angka</strong><span>Dipakai di dalam kartu angka</span></figcaption>
    <div class="kpis">
      <div class="kpi"><strong>270</strong><span>Donor lama, Juni</span><svg class="spark" viewBox="0 0 100 100" preserveAspectRatio="none" role="img" aria-label="Naik dari 120 pada Januari"><polyline points="0,95 20,77 40,83 60,41 80,23 100,5"/></svg></div>
      <div class="kpi"><strong>6</strong><span>Kejadian, Juni</span><svg class="spark" viewBox="0 0 100 100" preserveAspectRatio="none" role="img" aria-label="Turun dari 27 pada April"><polyline points="0,69.29 20,43.57 40,56.43 60,5 80,82.14 100,95"/></svg></div>
    </div>
  </figure>
</div>
```

### Comparison

```html
<div class="chart-grid">
  <figure class="card chart">
    <figcaption><strong>Batang: Maros paling terdampak</strong><span>Jumlah warga, urut dari terbesar</span></figcaption>
    <div class="bars">
      <div class="bar is-focus"><span>Maros</span><i style="--v:100%"></i><b>260</b></div>
      <div class="bar"><span>Gowa</span><i style="--v:73.08%"></i><b>190</b></div>
      <div class="bar"><span>Pangkep</span><i style="--v:53.85%"></i><b>140</b></div>
      <div class="bar"><span>Takalar</span><i style="--v:30.77%"></i><b>80</b></div>
      <div class="bar"><span>Barru</span><i style="--v:11.54%"></i><b>30</b></div>
    </div>
  </figure>
  <figure class="card chart">
    <figcaption><strong>Kolom berkelompok: permintaan darah</strong><span>Jumlah kantong per wilayah</span></figcaption>
    <ul class="chart-legend"><li style="--c:var(--color-chart-1)">Diminta</li><li style="--c:var(--color-chart-2)">Terpenuhi</li></ul>
    <div class="chart-plot">
      <div class="chart-y" aria-hidden="true"><span>120</span><span>80</span><span>40</span><span>0</span></div>
      <div class="chart-hits chart-cols">
        <span class="is-group" tabindex="0" role="img" aria-label="Maros: diminta 80, terpenuhi 60" data-tip="Maros: diminta 80, terpenuhi 60"><i style="--v:66.67%;--c:var(--color-chart-1)"></i><i style="--v:50%;--c:var(--color-chart-2)"></i></span>
        <span class="is-group" tabindex="0" role="img" aria-label="Gowa: diminta 95, terpenuhi 70" data-tip="Gowa: diminta 95, terpenuhi 70"><i style="--v:79.17%;--c:var(--color-chart-1)"></i><i style="--v:58.33%;--c:var(--color-chart-2)"></i></span>
        <span class="is-group" tabindex="0" role="img" aria-label="Takalar: diminta 45, terpenuhi 50" data-tip="Takalar: diminta 45, terpenuhi 50"><i style="--v:37.5%;--c:var(--color-chart-1)"></i><i style="--v:41.67%;--c:var(--color-chart-2)"></i></span>
        <span class="is-group" tabindex="0" role="img" aria-label="Pangkep: diminta 60, terpenuhi 30" data-tip="Pangkep: diminta 60, terpenuhi 30"><i style="--v:50%;--c:var(--color-chart-1)"></i><i style="--v:25%;--c:var(--color-chart-2)"></i></span>
      </div>
    </div>
    <div class="chart-x" aria-hidden="true"><span>Maros</span><span>Gowa</span><span>Takalar</span><span>Pangkep</span></div>
  </figure>
  <figure class="card chart">
    <figcaption><strong>Target: barang yang sudah disalurkan</strong><span>Garis tegak menandai target</span></figcaption>
    <div class="bars">
      <div class="bar has-target"><span>Selimut</span><i style="--v:90%;--t:100%"></i><b>900 / 1.000</b></div>
      <div class="bar has-target"><span>Terpal</span><i style="--v:42%;--t:80%"></i><b>420 / 800</b></div>
      <div class="bar has-target"><span>Paket kebersihan</span><i style="--v:61%;--t:60%"></i><b>610 / 600</b></div>
    </div>
  </figure>
  <figure class="card chart">
    <figcaption><strong>Naik-turun: perubahan jumlah relawan</strong><span>Persen dibanding tahun lalu</span></figcaption>
    <div class="diverge">
      <div><span>Maros</span><i class="up" style="--v:40%"></i><b>+24%</b></div>
      <div><span>Gowa</span><i class="up" style="--v:20%"></i><b>+12%</b></div>
      <div><span>Pangkep</span><i class="down" style="--v:13.33%"></i><b>−8%</b></div>
      <div><span>Takalar</span><i class="down" style="--v:30%"></i><b>−18%</b></div>
    </div>
  </figure>
</div>
```

### Part of a whole

```html
<div class="chart-grid">
  <figure class="card chart">
    <figcaption><strong>Komposisi: golongan darah pendonor</strong><span>Persen dari 1.200 pendonor</span></figcaption>
    <ul class="chart-legend"><li style="--c:var(--color-chart-1)">O 38%</li><li style="--c:var(--color-chart-2)">A 27%</li><li style="--c:var(--color-chart-3)">B 26%</li><li style="--c:var(--color-gray-500)">AB 9%</li></ul>
    <div class="share" role="img" aria-label="O 38 persen, A 27 persen, B 26 persen, AB 9 persen"><i style="--v:38;--c:var(--color-chart-1)"></i><i style="--v:27;--c:var(--color-chart-2)"></i><i style="--v:26;--c:var(--color-chart-3)"></i><i style="--v:9;--c:var(--color-gray-500)"></i></div>
  </figure>
  <figure class="card chart">
    <figcaption><strong>Donat: golongan darah pendonor</strong><span>Persen dari 1.200 pendonor</span></figcaption>
    <ul class="chart-legend"><li style="--c:var(--color-chart-1)">O 38%</li><li style="--c:var(--color-chart-2)">A 27%</li><li style="--c:var(--color-chart-3)">B 26%</li><li style="--c:var(--color-gray-500)">AB 9%</li></ul>
    <div class="donut">
      <svg viewBox="0 0 42 42" role="img" aria-label="O 38 persen, A 27 persen, B 26 persen, AB 9 persen">
        <circle cx="21" cy="21" r="15.915" style="stroke:var(--color-chart-1)" stroke-dasharray="37 63" stroke-dashoffset="25"/>
        <circle cx="21" cy="21" r="15.915" style="stroke:var(--color-chart-2)" stroke-dasharray="26 74" stroke-dashoffset="-13"/>
        <circle cx="21" cy="21" r="15.915" style="stroke:var(--color-chart-3)" stroke-dasharray="25 75" stroke-dashoffset="-40"/>
        <circle cx="21" cy="21" r="15.915" style="stroke:var(--color-gray-500)" stroke-dasharray="8 92" stroke-dashoffset="-66"/>
      </svg>
      <p><strong>1.200</strong>pendonor</p>
    </div>
  </figure>
  <figure class="card chart">
    <figcaption><strong>Kolom bertumpuk: jenis bantuan</strong><span>Jumlah paket per wilayah</span></figcaption>
    <ul class="chart-legend"><li style="--c:var(--color-chart-1)">Pangan</li><li style="--c:var(--color-chart-2)">Hunian</li><li style="--c:var(--color-chart-3)">Kesehatan</li></ul>
    <div class="chart-plot">
      <div class="chart-y" aria-hidden="true"><span>120</span><span>80</span><span>40</span><span>0</span></div>
      <div class="chart-hits chart-cols">
        <span class="is-stack" tabindex="0" role="img" aria-label="Maros: pangan 40, hunian 25, kesehatan 15" data-tip="Maros: pangan 40, hunian 25, kesehatan 15"><i style="--v:12.5%;--c:var(--color-chart-3)"></i><i style="--v:20.83%;--c:var(--color-chart-2)"></i><i style="--v:33.33%;--c:var(--color-chart-1)"></i></span>
        <span class="is-stack" tabindex="0" role="img" aria-label="Gowa: pangan 55, hunian 30, kesehatan 10" data-tip="Gowa: pangan 55, hunian 30, kesehatan 10"><i style="--v:8.33%;--c:var(--color-chart-3)"></i><i style="--v:25%;--c:var(--color-chart-2)"></i><i style="--v:45.83%;--c:var(--color-chart-1)"></i></span>
        <span class="is-stack" tabindex="0" role="img" aria-label="Takalar: pangan 20, hunian 15, kesehatan 10" data-tip="Takalar: pangan 20, hunian 15, kesehatan 10"><i style="--v:8.33%;--c:var(--color-chart-3)"></i><i style="--v:12.5%;--c:var(--color-chart-2)"></i><i style="--v:16.67%;--c:var(--color-chart-1)"></i></span>
        <span class="is-stack" tabindex="0" role="img" aria-label="Pangkep: pangan 35, hunian 20, kesehatan 20" data-tip="Pangkep: pangan 35, hunian 20, kesehatan 20"><i style="--v:16.67%;--c:var(--color-chart-3)"></i><i style="--v:16.67%;--c:var(--color-chart-2)"></i><i style="--v:29.17%;--c:var(--color-chart-1)"></i></span>
      </div>
    </div>
    <div class="chart-x" aria-hidden="true"><span>Maros</span><span>Gowa</span><span>Takalar</span><span>Pangkep</span></div>
  </figure>
  <figure class="card chart">
    <figcaption><strong>Piramida penduduk: warga mengungsi</strong><span>Jumlah orang menurut usia</span></figcaption>
    <ul class="chart-legend"><li style="--c:var(--color-chart-1)">Laki-laki</li><li style="--c:var(--color-chart-2)">Perempuan</li></ul>
    <div class="pyramid">
      <div tabindex="0" role="img" aria-label="Usia 60+: laki-laki 12, perempuan 18" data-tip="Usia 60+: laki-laki 12, perempuan 18"><i style="--v:20%"></i><span>60+</span><i style="--v:30%"></i></div>
      <div tabindex="0" role="img" aria-label="Usia 40–59: laki-laki 30, perempuan 33" data-tip="Usia 40–59: laki-laki 30, perempuan 33"><i style="--v:50%"></i><span>40–59</span><i style="--v:55%"></i></div>
      <div tabindex="0" role="img" aria-label="Usia 20–39: laki-laki 42, perempuan 48" data-tip="Usia 20–39: laki-laki 42, perempuan 48"><i style="--v:70%"></i><span>20–39</span><i style="--v:80%"></i></div>
      <div tabindex="0" role="img" aria-label="Usia 5–19: laki-laki 54, perempuan 51" data-tip="Usia 5–19: laki-laki 54, perempuan 51"><i style="--v:90%"></i><span>5–19</span><i style="--v:85%"></i></div>
      <div tabindex="0" role="img" aria-label="Usia 0–4: laki-laki 24, perempuan 27" data-tip="Usia 0–4: laki-laki 24, perempuan 27"><i style="--v:40%"></i><span>0–4</span><i style="--v:45%"></i></div>
    </div>
  </figure>
</div>
```

### Distribution and schedule

```html
<div class="chart-grid">
  <figure class="card chart">
    <figcaption><strong>Histogram: usia pendonor</strong><span>Jumlah orang per kelompok usia</span></figcaption>
    <div class="chart-plot">
      <div class="chart-y" aria-hidden="true"><span>30</span><span>20</span><span>10</span><span>0</span></div>
      <div class="chart-hits chart-cols is-hist">
        <span tabindex="0" role="img" aria-label="Usia 17–24: 4 orang" data-tip="Usia 17–24: 4 orang"><i style="--v:13.33%"></i></span>
        <span tabindex="0" role="img" aria-label="Usia 25–31: 11 orang" data-tip="Usia 25–31: 11 orang"><i style="--v:36.67%"></i></span>
        <span tabindex="0" role="img" aria-label="Usia 32–38: 23 orang" data-tip="Usia 32–38: 23 orang"><i style="--v:76.67%"></i></span>
        <span tabindex="0" role="img" aria-label="Usia 39–45: 28 orang" data-tip="Usia 39–45: 28 orang"><i style="--v:93.33%"></i></span>
        <span tabindex="0" role="img" aria-label="Usia 46–52: 17 orang" data-tip="Usia 46–52: 17 orang"><i style="--v:56.67%"></i></span>
        <span tabindex="0" role="img" aria-label="Usia 53–59: 8 orang" data-tip="Usia 53–59: 8 orang"><i style="--v:26.67%"></i></span>
        <span tabindex="0" role="img" aria-label="Usia 60+: 3 orang" data-tip="Usia 60+: 3 orang"><i style="--v:10%"></i></span>
      </div>
    </div>
    <div class="chart-x" aria-hidden="true"><span>17–24</span><span>25–31</span><span>32–38</span><span>39–45</span><span>46–52</span><span>53–59</span><span>60+</span></div>
  </figure>
  <figure class="card chart">
    <figcaption><strong>Sebar: curah hujan dan warga terdampak</strong><span>Mendatar: hujan (mm). Tegak: warga. Besar titik: rumah rusak</span></figcaption>
    <div class="chart-plot">
      <div class="chart-y" aria-hidden="true"><span>300</span><span>200</span><span>100</span><span>0</span></div>
      <div class="chart-dots">
        <span tabindex="0" role="img" aria-label="Barru: hujan 24 mm, 30 warga, 20 rumah rusak" data-tip="Barru: hujan 24 mm, 30 warga, 20 rumah rusak" style="--x:12%;--y:10%;--s:12px"></span>
        <span tabindex="0" role="img" aria-label="Takalar: hujan 50 mm, 80 warga, 35 rumah rusak" data-tip="Takalar: hujan 50 mm, 80 warga, 35 rumah rusak" style="--x:25%;--y:26.67%;--s:15px"></span>
        <span tabindex="0" role="img" aria-label="Pangkep: hujan 90 mm, 140 warga, 55 rumah rusak" data-tip="Pangkep: hujan 90 mm, 140 warga, 55 rumah rusak" style="--x:45%;--y:46.67%;--s:19px"></span>
        <span tabindex="0" role="img" aria-label="Gowa: hujan 120 mm, 190 warga, 62 rumah rusak" data-tip="Gowa: hujan 120 mm, 190 warga, 62 rumah rusak" style="--x:60%;--y:63.33%;--s:20px"></span>
        <span tabindex="0" role="img" aria-label="Maros: hujan 164 mm, 260 warga, 85 rumah rusak" data-tip="Maros: hujan 164 mm, 260 warga, 85 rumah rusak" style="--x:82%;--y:86.67%;--s:24px"></span>
      </div>
    </div>
    <div class="chart-x is-scale" aria-hidden="true"><span>0</span><span>50</span><span>100</span><span>150</span><span>200</span></div>
  </figure>
  <figure class="card chart">
    <figcaption><strong>Peta panas: jam panggilan darurat</strong><span>Rata-rata jumlah panggilan</span></figcaption>
    <table class="heat">
      <thead><tr><th scope="col">Hari</th><th scope="col">00–06</th><th scope="col">06–12</th><th scope="col">12–18</th><th scope="col">18–24</th></tr></thead>
      <tbody>
        <tr><th scope="row">Senin</th><td data-seq="1">2</td><td data-seq="2">9</td><td data-seq="3">14</td><td data-seq="2">6</td></tr>
        <tr><th scope="row">Rabu</th><td data-seq="1">1</td><td data-seq="3">12</td><td data-seq="4">17</td><td data-seq="2">8</td></tr>
        <tr><th scope="row">Jumat</th><td data-seq="1">3</td><td data-seq="2">10</td><td data-seq="5">21</td><td data-seq="3">13</td></tr>
        <tr><th scope="row">Minggu</th><td data-seq="1">5</td><td data-seq="4">16</td><td data-seq="5">24</td><td data-seq="3">11</td></tr>
      </tbody>
    </table>
  </figure>
  <figure class="card chart">
    <figcaption><strong>Linimasa: tahapan operasi</strong><span>Lima minggu. Garis merah menandai hari ini</span></figcaption>
    <div class="gantt" style="--now:0.46">
      <div><span>Asesmen</span><i style="--x:0%;--v:20%" role="img" aria-label="Minggu 1"></i></div>
      <div><span>Evakuasi</span><i style="--x:10%;--v:30%" role="img" aria-label="Pertengahan minggu 1 sampai minggu 2"></i></div>
      <div><span>Distribusi</span><i style="--x:20%;--v:60%" role="img" aria-label="Minggu 2 sampai 4"></i></div>
      <div><span>Pemulihan</span><i style="--x:60%;--v:40%" role="img" aria-label="Minggu 4 sampai 5"></i></div>
    </div>
    <div class="chart-x gantt-x" aria-hidden="true"><span>M1</span><span>M2</span><span>M3</span><span>M4</span><span>M5</span></div>
  </figure>
</div>
```

### Chart CSS and script

```css
.chart { position: relative; min-width: 0; margin: 0; }
.chart-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(320px, 100%), 1fr)); gap: var(--space-3); }
.chart figcaption { display: flex; flex-direction: column; margin-bottom: var(--space-3); font-size: var(--text-sm); color: var(--color-gray-500); }
.chart figcaption strong { font-size: var(--text-lg); font-weight: 600; line-height: 1.35; color: var(--color-navy); }
.chart-legend { list-style: none; display: flex; flex-wrap: wrap; gap: var(--space-1) var(--space-4); margin-bottom: var(--space-3); font-size: var(--text-sm); color: var(--color-gray-600); }
.chart-legend li { display: flex; align-items: center; gap: var(--space-2); }
.chart-legend li::before { content: ''; flex-shrink: 0; width: 12px; height: 12px; border-radius: 3px; background: var(--c); }
/* Kerangka bersumbu: garis, area, kolom, histogram, sebar */
.chart-plot { --y: 36px; position: relative; height: 200px; margin-top: var(--space-6); }
.chart-y { position: absolute; inset: 0; display: flex; flex-direction: column; justify-content: space-between; font-size: var(--text-xs); font-variant-numeric: tabular-nums; color: var(--color-gray-500); }
.chart-y span { display: flex; align-items: center; height: 0; }
.chart-y span::after { content: ''; position: absolute; left: var(--y); right: 0; height: 1px; background: var(--color-gray-200); }
.chart-plot > svg, .chart-hits, .chart-dots { position: absolute; inset: 0 0 0 var(--y); width: calc(100% - var(--y)); height: 100%; }
.chart-plot > svg { overflow: visible; }
.chart-plot polyline, .spark polyline { fill: none; stroke: var(--color-gray-500); stroke-width: 2; stroke-linejoin: round; stroke-linecap: round; vector-effect: non-scaling-stroke; }
.chart-plot polygon { opacity: 0.12; }
.chart-x { display: flex; margin: var(--space-2) 0 0 36px; font-size: var(--text-xs); text-align: center; color: var(--color-gray-500); }
.chart-x span { flex: 1; min-width: 0; }
.chart-x.is-scale { justify-content: space-between; } .chart-x.is-scale span { flex: none; display: flex; justify-content: center; width: 0; }
/* Titik sorot pada garis */
.chart-hits { display: flex; }
.chart-hits > span { position: relative; flex: 1; min-width: 0; }
.chart-hits > span:hover, .chart-hits > span:focus-visible { background: linear-gradient(var(--color-gray-300) 0 0) center / 1px 100% no-repeat; }
.chart-hits > span[style*="--a"]::before, .chart-hits > span[style*="--b"]::after { content: ''; position: absolute; left: 50%; top: var(--a); width: 8px; height: 8px; border-radius: 50%; background: var(--color-chart-1); box-shadow: 0 0 0 2px var(--color-white); transform: translate(-50%, -50%); opacity: 0; }
.chart-hits > span[style*="--b"]::after { top: var(--b); background: var(--color-chart-2); }
.chart-hits > span:is(:hover, :focus-visible, .is-last)::before, .chart-hits > span:is(:hover, :focus-visible, .is-last)::after { opacity: 1; }
/* Kolom */
.chart-cols > span { display: flex; flex-direction: column; align-items: center; justify-content: flex-end; }
.chart-cols > span:is(:hover, :focus-visible) { background: var(--color-gray-100); }
.chart-cols i { width: 60%; max-width: 24px; height: var(--v); flex-shrink: 0; border-radius: 4px 4px 0 0; background: var(--c, var(--color-gray-500)); }
.chart-cols b { font-size: var(--text-sm); font-weight: 600; line-height: 1.4; color: var(--color-navy); }
.chart-cols .is-focus i { background: var(--color-red); }
.chart-cols .is-group { flex-direction: row; align-items: flex-end; justify-content: center; gap: 2px; }
.chart-cols .is-group i { width: 30%; max-width: 20px; }
.chart-cols .is-stack i + i { border-top: 2px solid var(--color-white); border-radius: 0; }
.chart-cols.is-hist { gap: 2px; } .chart-cols.is-hist i { width: 100%; max-width: none; }
.chart-dots > span { position: absolute; left: var(--x); bottom: var(--y); width: var(--s, 10px); height: var(--s, 10px); border: 1px solid var(--color-white); border-radius: 50%; background: var(--color-chart-1); transform: translate(-50%, 50%); }
.chart-dots > span::after { content: ''; position: absolute; inset: -8px; border-radius: 50%; }
.spark { display: block; width: 100%; height: 32px; margin-top: var(--space-2); overflow: visible; }
/* Batang: dasar .bar ada di bagian 19 */
.bar.is-focus i { background-image: linear-gradient(var(--color-red) 0 0); }
.bar.has-target i { position: relative; }
.bar.has-target i::after { content: ''; position: absolute; left: var(--t); top: -4px; bottom: -4px; width: 2px; background: var(--color-red); transform: translateX(-100%); }
.diverge > div { display: grid; grid-template-columns: minmax(70px, 25%) 1fr 48px; align-items: center; gap: var(--space-3); min-height: 28px; font-size: var(--text-sm); color: var(--color-gray-600); }
.diverge i { width: var(--v); height: 12px; background: var(--color-chart-1); }
.diverge .up { margin-left: 50%; border-radius: 0 4px 4px 0; }
.diverge .down { margin-left: calc(50% - var(--v)); border-radius: 4px 0 0 4px; background: var(--color-chart-2); }
.diverge b { font-family: var(--font-mono); font-size: var(--text-xs); font-weight: 500; text-align: right; color: var(--color-navy); }
/* Bagian dari keseluruhan */
.share { display: flex; gap: 2px; height: 24px; }
.share i { flex: var(--v) 0 0; border-radius: 4px; background: var(--c); }
.donut { position: relative; width: 180px; max-width: 100%; margin: 0 auto; }
.donut circle { fill: none; stroke-width: 5; }
.donut p, .card .donut p { position: absolute; inset: 0; display: flex; flex-direction: column; align-items: center; justify-content: center; font-size: var(--text-sm); line-height: 1.4; color: var(--color-gray-500); }
.donut strong { font-size: var(--text-2xl); line-height: 1.1; color: var(--color-navy); }
.pyramid > div { display: grid; grid-template-columns: 1fr 52px 1fr; align-items: center; min-height: 28px; font-size: var(--text-xs); text-align: center; color: var(--color-gray-600); }
.pyramid > div:is(:hover, :focus-visible) { background: var(--color-gray-100); }
.pyramid i { width: var(--v); height: 18px; border-radius: 0 4px 4px 0; background: var(--color-chart-2); }
.pyramid i:first-child { justify-self: end; border-radius: 4px 0 0 4px; background: var(--color-chart-1); }
/* Peta panas dan linimasa */
.heat { width: 100%; table-layout: fixed; border-collapse: separate; border-spacing: 2px; font-size: var(--text-xs); text-align: center; }
.heat th { padding: var(--space-1) 0; font-weight: 500; color: var(--color-gray-500); }
.heat th:first-child { text-align: left; }
.heat td { height: 32px; border-radius: 4px; font-variant-numeric: tabular-nums; color: var(--color-navy); }
.heat [data-seq="1"] { background: var(--color-seq-1); } .heat [data-seq="2"] { background: var(--color-seq-2); } .heat [data-seq="3"] { background: var(--color-seq-3); }
.heat [data-seq="4"] { background: var(--color-seq-4); color: var(--color-white); } .heat [data-seq="5"] { background: var(--color-seq-5); color: var(--color-white); }
.gantt { --label: 110px; position: relative; }
.gantt > div { display: grid; grid-template-columns: var(--label) 1fr; align-items: center; min-height: 32px; font-size: var(--text-sm); line-height: 1.3; color: var(--color-gray-600); }
.gantt i { width: var(--v); height: 14px; margin-left: var(--x); border-radius: 4px; background: var(--color-gray-500); }
.gantt::after { content: ''; position: absolute; top: 0; bottom: 0; left: calc(var(--label) + (100% - var(--label)) * var(--now, 0)); width: 2px; background: var(--color-red); }
.chart-x.gantt-x { margin-left: 110px; }
.chart-data { margin-top: var(--space-4); font-size: var(--text-sm); }
.chart-data summary { min-height: 32px; cursor: pointer; color: var(--color-gray-600); }
.tip { position: absolute; z-index: 10; max-width: 100%; padding: var(--space-2) var(--space-3); border-radius: var(--radius-sm); background: var(--color-navy); font-size: var(--text-sm); line-height: 1.5; color: var(--color-white); pointer-events: none; transition: opacity var(--transition-fast); }
```

```js
// Keterangan saat data di grafik disorot, disentuh, atau difokus dengan Tab
document.querySelectorAll('.chart').forEach((root) => {
  const tip = document.createElement('div');
  tip.className = 'tip';
  tip.hidden = true;
  tip.setAttribute('aria-hidden', 'true'); // pembaca layar sudah mendapat aria-label
  root.append(tip);
  const hide = () => { tip.hidden = true; };
  const show = (e) => {
    const el = e.target.closest('[data-tip]');
    if (!el) return hide();
    tip.textContent = el.dataset.tip;
    tip.hidden = false;
    const r = root.getBoundingClientRect(), b = el.getBoundingClientRect();
    tip.style.left = Math.max(0, Math.min(b.left - r.left + (b.width - tip.offsetWidth) / 2, r.width - tip.offsetWidth)) + 'px';
    tip.style.top = b.top - r.top - tip.offsetHeight - 8 + 'px';
  };
  root.addEventListener('pointerover', show);
  root.addEventListener('focusin', show);
  root.addEventListener('pointerleave', hide);
  root.addEventListener('focusout', hide);
  root.addEventListener('keydown', (e) => { if (e.key === 'Escape') hide(); });
});
```

How to calculate: the `y` position in `points`, `--a`, and `--b` is `100 - value / maximum * 100`. Column height and bar length `--v` is `value / maximum * 100%`. On a donut, the first `stroke-dasharray` number is the percentage minus 1 for the gap.

- The axis of columns, bars, and areas always starts at 0. Line charts need not, as long as the axis figures are visible.
- One chart, one value axis. Two different measures become two charts, not left and right axes.
- Line charts have at most three series. Anything more is grouped into "Other" or split into several small charts.
- Donuts have at most four parts, with the total written in the middle. If the values are similar, use bars.
- Two or more series must have a legend. One series does not need one; the title already explains it.
- Write figures only on the data that matters. The rest appear on hover; also provide the table, as in the line example.
- Text, figures, and legends use the text colour, not the series colour.
- Do not use 3D charts, gradients, shadows, radar charts, or speedometers.
- If there is no data, write "No data yet" where the chart would be. Missing data breaks the line; do not draw it as 0.
- Using Chart.js, ECharts, or Recharts: take colours from the tokens, 2px lines, columns at most 24px wide, and 1px `--color-gray-200` gridlines.

## 26. Maps

Use [Leaflet](https://leafletjs.com/) 1.9.4 with an OpenStreetMap base map. Add it to `<head>`, before the guide's CSS:

```text
<link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css" integrity="sha256-p4NxAoJBhIIN+hmNHrzRCf9tD/miZyoHS5obTRR9BMY=" crossorigin="">
<script defer src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js" integrity="sha256-20nQCchB9co0qIjJZRGuk2/Z9VM+kNiyxNV1lvTlZBo=" crossorigin=""></script>
```

### Layout

| Part | On desktop | On phones |
|---|---|---|
| Title, update time, filters | Top, card width | Top, filters drop below the title |
| Location list | Left, 300px, scrolls on its own | Below the map |
| Map | Right, fills the remaining width, 480px tall | Card width, 320px tall |
| Zoom buttons | Top right of the map | Same |
| Scale | Bottom left of the map | Same |
| OpenStreetMap attribution | Bottom right of the map, must be visible | Same |
| Legend and location count | Below the map, not covering it | At the very bottom |

The list and the map always show the same locations. Choosing in the list pans the map and opens its details; choosing a marker highlights its row. The list also stands in for the map for keyboard and screen reader users.

```html
<section class="card map-app" aria-label="Peta kejadian">
  <header class="map-head">
    <div><h3>Peta kejadian</h3><p>Data contoh, bukan kejadian sebenarnya. Diperbarui 1 Juni 2026, 09.00 WITA</p></div>
    <form class="map-filter">
      <label class="field">Status
        <select name="status"><option value="">Semua</option><option value="aktif">Aktif</option><option value="siaga">Siaga</option><option value="fasilitas">Fasilitas</option></select>
      </label>
      <button type="reset" class="btn btn-ghost">Tampilkan semua</button>
    </form>
  </header>
  <div class="map-body">
    <ul class="map-list">
      <li><button type="button" data-status="aktif" data-lat="-5.005" data-lng="119.572"><span class="map-dot"><i style="--icon:url('/icon/go-ifrc/humanitarian/flood.svg')"></i></span><span><strong>Banjir Maros</strong><small>Aktif, 260 warga terdampak</small></span></button></li>
      <li><button type="button" data-status="aktif" data-lat="-5.135" data-lng="119.425"><span class="map-dot"><i style="--icon:url('/icon/go-ifrc/humanitarian/emergency.svg')"></i></span><span><strong>Kebakaran Makassar</strong><small>Aktif, 40 warga terdampak</small></span></button></li>
      <li><button type="button" data-status="siaga" data-lat="-5.415" data-lng="119.445"><span class="map-dot"><i style="--icon:url('/icon/go-ifrc/humanitarian/tornado.svg')"></i></span><span><strong>Angin kencang Takalar</strong><small>Siaga, 80 warga berisiko</small></span></button></li>
      <li><button type="button" data-status="siaga" data-lat="-5.25" data-lng="119.86"><span class="map-dot"><i style="--icon:url('/icon/go-ifrc/humanitarian/risks.svg')"></i></span><span><strong>Rawan longsor Malino</strong><small>Siaga, 120 warga berisiko</small></span></button></li>
      <li><button type="button" data-status="fasilitas" data-lat="-5.215" data-lng="119.47"><span class="map-dot"><i style="--icon:url('/icon/go-ifrc/humanitarian/shelter.svg')"></i></span><span><strong>Pengungsian Gowa</strong><small>Fasilitas, daya tampung 300</small></span></button></li>
      <li><button type="button" data-status="fasilitas" data-lat="-4.84" data-lng="119.55"><span class="map-dot"><i style="--icon:url('/icon/go-ifrc/humanitarian/stocks.svg')"></i></span><span><strong>Gudang Pangkep</strong><small>Fasilitas, 900 paket bantuan</small></span></button></li>
    </ul>
    <div class="map-view" role="region" aria-label="Peta"></div>
  </div>
  <footer class="map-foot">
    <ul class="chart-legend"><li style="--c:var(--color-danger)">Aktif</li><li style="--c:var(--color-orange)">Siaga</li><li style="--c:var(--color-navy)">Fasilitas</li></ul>
    <p class="map-status" role="status">6 lokasi ditampilkan</p>
  </footer>
</section>
```

```css
.map-app, .card.map-app { padding: 0; overflow: hidden; }
.map-head, .map-foot { display: flex; align-items: flex-end; justify-content: space-between; flex-wrap: wrap; gap: var(--space-3) var(--space-6); padding: var(--space-4) var(--space-6); }
.map-head > div { flex: 1 1 260px; }
.map-head h3 { margin-bottom: var(--space-1); }
.map-filter { display: flex; align-items: flex-end; gap: var(--space-3); }
.map-filter select { min-width: 130px; }
.map-body { display: grid; grid-template-columns: 300px minmax(0, 1fr); height: 480px; border-top: 1px solid var(--color-gray-200); border-bottom: 1px solid var(--color-gray-200); }
.map-list { list-style: none; overflow-y: auto; border-right: 1px solid var(--color-gray-200); }
.map-list li + li { border-top: 1px solid var(--color-gray-200); }
.map-list button { display: flex; align-items: center; gap: var(--space-3); width: 100%; min-height: 64px; padding: var(--space-3) var(--space-4); border: none; background: transparent; text-align: left; cursor: pointer; }
.map-list button:hover { background: var(--color-gray-50); }
.map-list button[aria-pressed="true"] { background: var(--color-gray-100); box-shadow: inset 3px 0 0 var(--color-navy); }
.map-list button:focus-visible { outline-offset: -2px; }
.map-list strong { display: block; font-size: var(--text-base); font-weight: 600; line-height: 1.4; color: var(--color-navy); }
.map-list small { display: block; font-size: var(--text-sm); line-height: 1.4; color: var(--color-gray-500); }
/* isolation: lapisan Leaflet (z-index sampai 1000) tidak menutupi header dan menu */
.map-view { isolation: isolate; min-width: 0; height: 100%; background: var(--color-gray-100); }
.map-view.leaflet-container { font-family: var(--font-body); }
.map-dot { flex-shrink: 0; width: 32px; height: 32px; display: grid; place-items: center; border: 2px solid var(--color-white); border-radius: var(--radius-full); background: var(--color-navy); color: var(--color-white); }
[data-status="aktif"] .map-dot { background: var(--color-danger); color: var(--color-on-status); }
[data-status="siaga"] .map-dot { background: var(--color-orange); color: var(--color-on-status); }
.map-dot i { width: 18px; height: 18px; background: currentColor; -webkit-mask: var(--icon) center / contain no-repeat; mask: var(--icon) center / contain no-repeat; }
.map-view .map-dot { box-shadow: var(--shadow-md); }
.map-view .is-active .map-dot { outline: 3px solid var(--color-navy); outline-offset: 1px; }
.map-status, .card .map-status { font-size: var(--text-sm); color: var(--color-gray-500); }
.map-foot .chart-legend { margin: 0; }
/* Peta dasar dibuat lebih tenang supaya penanda menonjol; di mode gelap warnanya dibalik */
.map-view .leaflet-tile-pane { filter: saturate(0.45) brightness(1.03); }
[data-theme="dark"] .map-view .leaflet-tile-pane { filter: invert(1) hue-rotate(180deg) saturate(0.4) brightness(0.85) contrast(0.9); }
.map-view .leaflet-bar { overflow: hidden; border: 1px solid var(--color-gray-300); border-radius: var(--radius-md); box-shadow: var(--shadow-md); }
.map-view .leaflet-bar a { width: 36px; height: 36px; line-height: 36px; border-color: var(--color-gray-200); background: var(--color-white); color: var(--color-navy); }
.map-view .leaflet-bar a:hover { background: var(--color-gray-100); }
.map-view .leaflet-bar a.leaflet-disabled { background: var(--color-gray-50); color: var(--color-gray-400); }
.map-view .leaflet-popup-content-wrapper, .map-view .leaflet-popup-tip { background: var(--color-white); color: var(--color-gray-700); box-shadow: var(--shadow-lg); }
.map-view .leaflet-popup-content-wrapper { border-radius: var(--radius-md); }
.map-view .leaflet-popup-content { margin: var(--space-3) var(--space-8) var(--space-3) var(--space-4); font-size: var(--text-sm); line-height: 1.5; }
.map-view .leaflet-popup-content strong { display: block; font-size: var(--text-base); font-weight: 600; color: var(--color-navy); }
.map-view .leaflet-popup a.leaflet-popup-close-button { width: 32px; height: 32px; line-height: 32px; color: var(--color-gray-500); }
.map-view .leaflet-control-attribution, .map-view .leaflet-control-scale-line { background: color-mix(in srgb, var(--color-white) 88%, transparent); color: var(--color-gray-600); }
.map-view .leaflet-control-scale-line { border-color: var(--color-gray-500); text-shadow: none; }
.map-view .leaflet-control-attribution a { color: var(--color-gray-700); text-decoration: underline; }
/* Wilayah berwarna menurut nilai, dipasang lewat gayaWilayah() */
.map-area { stroke: var(--color-white); fill: var(--color-gray-400); }
.map-area.seq-1 { fill: var(--color-seq-1); } .map-area.seq-2 { fill: var(--color-seq-2); } .map-area.seq-3 { fill: var(--color-seq-3); }
.map-area.seq-4 { fill: var(--color-seq-4); } .map-area.seq-5 { fill: var(--color-seq-5); }
@media (max-width: 1024px) { .map-body { grid-template-columns: 240px minmax(0, 1fr); } }
@media (max-width: 768px) {
  .map-head, .map-foot { padding: var(--space-4); }
  .map-filter { flex: 1 1 100%; flex-wrap: wrap; } .map-filter .field, .map-filter .btn { flex: 1 1 130px; }
  .map-body { display: flex; flex-direction: column; height: auto; }
  .map-view { order: -1; height: 320px; }
  .map-list { max-height: 260px; border-right: none; border-top: 1px solid var(--color-gray-200); }
}
```

```js
// Membuat peta dari daftar .map-list, jadi lokasi cukup ditulis sekali. Panggil setelah Leaflet dimuat: buatPeta(document.querySelector('.map-app'))
function buatPeta(app) {
  const wadah = app.querySelector('.map-view'), form = app.querySelector('.map-filter'), status = app.querySelector('.map-status');
  const peta = L.map(wadah, { zoomControl: false, scrollWheelZoom: false });
  L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19, attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
  }).addTo(peta);
  L.control.zoom({ position: 'topright', zoomInTitle: 'Perbesar', zoomOutTitle: 'Perkecil' }).addTo(peta);
  L.control.scale({ position: 'bottomleft', imperial: false }).addTo(peta);
  // Roda mouse baru memperbesar peta setelah peta diklik, supaya halaman tetap bisa digulir
  peta.on('click', () => peta.scrollWheelZoom.enable());
  wadah.addEventListener('mouseleave', () => peta.scrollWheelZoom.disable());

  const lokasi = [...app.querySelectorAll('.map-list button')].map((tombol) => {
    const isi = document.createElement('div');
    isi.append(tombol.querySelector('strong').cloneNode(true), tombol.querySelector('small').textContent);
    const ikon = document.createElement('div');
    ikon.dataset.status = tombol.dataset.status;
    ikon.append(tombol.querySelector('.map-dot').cloneNode(true));
    const penanda = L.marker([tombol.dataset.lat, tombol.dataset.lng], {
      icon: L.divIcon({ html: ikon, className: '', iconSize: [32, 32], popupAnchor: [0, -14] }),
      title: tombol.querySelector('strong').textContent, keyboard: false, // keyboard memakai daftar
    }).bindPopup(isi);
    penanda.on('popupopen popupclose', (e) => {
      const aktif = e.type === 'popupopen';
      tombol.setAttribute('aria-pressed', aktif);
      penanda.getElement()?.classList.toggle('is-active', aktif);
      const daftar = tombol.closest('.map-list'), baris = tombol.parentElement;
      if (aktif) daftar.scrollTop = baris.offsetTop - daftar.offsetTop - (daftar.clientHeight - baris.offsetHeight) / 2;
    });
    tombol.setAttribute('aria-pressed', 'false');
    tombol.addEventListener('click', () => { peta.setView(penanda.getLatLng(), Math.max(peta.getZoom(), 12)); penanda.openPopup(); });
    return { tombol, penanda };
  });

  const saring = () => {
    peta.closePopup();
    const pilih = form.elements.status.value;
    const tampil = lokasi.filter(({ tombol, penanda }) => {
      const cocok = !pilih || tombol.dataset.status === pilih;
      tombol.parentElement.hidden = !cocok;
      if (cocok) penanda.addTo(peta); else penanda.remove();
      return cocok;
    });
    status.textContent = tampil.length ? `${tampil.length} lokasi ditampilkan` : 'Tidak ada lokasi yang cocok';
    if (tampil.length) peta.fitBounds(L.latLngBounds(tampil.map(({ penanda }) => penanda.getLatLng())), { padding: [40, 40], maxZoom: 13 });
  };
  form.addEventListener('change', saring);
  form.addEventListener('submit', (e) => e.preventDefault());
  form.addEventListener('reset', () => setTimeout(saring)); // nilai form baru kosong setelah event ini
  new ResizeObserver(() => peta.invalidateSize()).observe(wadah);
  saring();
  return peta;
}

// Peta wilayah: L.geoJSON(data, { style: (f) => gayaWilayah(f.properties.nilai, [50, 100, 150, 200]) }).addTo(peta)
function gayaWilayah(nilai, batas) {
  const kelas = nilai == null ? '' : ` seq-${batas.filter((b) => nilai > b).length + 1}`;
  return { className: `map-area${kelas}`, weight: 1.5, opacity: 1, fillOpacity: 0.75 };
}
```

### Map rules

- **Markers** differ by icon and colour together. Take the icons from `icon/go-ifrc/humanitarian/`. Red for active events, orange for standby, navy for facilities.
- **Many markers:** from about 50 points, group them with the `Leaflet.markercluster` plugin.
- **Choropleth maps:** at most five classes, with their limits written in the legend, and areas without data labelled too. Use a ratio, for example per 1,000 people, if population sizes differ a lot.
- **Administrative boundaries** come from an official source, for example Indonesia's Geospatial Information Agency (BIG). Do not draw them yourself.
- **The red cross, red crescent, and red crystal emblems** are not used as markers, unless the location really belongs to a National Society.
- **Personal data:** do not show the homes, names, or contacts of aid recipients. Aggregate by village or district.
- **The OpenStreetMap servers** suit light use and come with no service guarantee. For busy apps or emergency response, use another tile provider or your own server; just change the address in `L.tileLayer`.
- **A map that says "Access blocked"** means the browser did not send the page address. Do not use `Referrer-Policy: no-referrer`, and open it through a web server, not `file://`.

## 27. Motion

Motion shows newly appearing content, not decoration. What already works without extra classes: hero text rises in turn when the page opens, charts grow once when scrolled into view, accordions open smoothly, and the theme fades. For cards or images, add the `reveal` class.

```html
<div class="grid" style="--cols:3">
  <div class="card reveal"><h3>Pertama</h3><p>Muncul lebih dulu.</p></div>
  <div class="card reveal"><h3>Kedua</h3><p>Menyusul 60ms kemudian.</p></div>
  <div class="card reveal"><h3>Ketiga</h3><p>Menyusul 120ms kemudian.</p></div>
</div>
```

```css
@keyframes rise { from { opacity: 0; transform: translateY(16px); } }
.hero-text > *, .hero-media { animation: rise var(--transition-enter) backwards; }
.hero-text > :nth-child(2) { animation-delay: 60ms; }
.hero-text > :nth-child(3), .hero-media { animation-delay: 120ms; }
.hero-text > :nth-child(4) { animation-delay: 180ms; }
.hero-text > :nth-child(5) { animation-delay: 240ms; }
/* Kotak yang muncul di atas halaman */
@starting-style { .tip, .search-results { opacity: 0; } }
.search-results { transition: opacity var(--transition-fast); }
```

```js
// Isi muncul dan grafik tumbuh sekali saat terlihat. Tanpa JS, semuanya langsung tampil.
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const waiting = new Set();
  const enter = (selector, from, threshold, step = 0) => {
    const groups = new Map();
    const seen = new IntersectionObserver((entries) => {
      entries.filter((e) => e.isIntersecting).forEach(({ target }, i) => {
        seen.unobserve(target);
        for (const anim of groups.get(target)) {
          anim.effect.updateTiming({ delay: Math.min(i, 5) * step });
          anim.play();
          waiting.delete(anim);
        }
      });
    }, { threshold });
    document.querySelectorAll(selector).forEach((el) => {
      const anim = el.animate(from, { duration: 500, easing: 'cubic-bezier(0.2, 0, 0, 1)', fill: 'backwards' });
      anim.pause();
      waiting.add(anim);
      const box = from.clipPath ? el.parentElement : el; // elemen yang terpotong habis tidak pernah dianggap terlihat
      groups.set(box, [...(groups.get(box) ?? []), anim]);
      seen.observe(box);
    });
  };
  const full = 'inset(-24px)';
  enter('.reveal', { opacity: [0, 1], transform: ['translateY(16px)', 'none'] }, 0, 60);
  enter('.chart-cols', { clipPath: ['inset(100% -24px -24px)', full] }, 0.3);
  enter('.chart-plot > svg, .chart-hits:not(.chart-cols), .chart-dots, .spark, .bar i, .gantt i, .pyramid i + i', { clipPath: ['inset(-24px 100% -24px -24px)', full] }, 0.3);
  enter('.pyramid i:first-child', { clipPath: ['inset(-24px -24px -24px 100%)', full] }, 0.3);
  enter('.donut svg, .heat', { opacity: [0, 1], transform: ['scale(0.94)', 'none'] }, 0.3);
  addEventListener('beforeprint', () => waiting.forEach((anim) => anim.finish())); // isi yang belum digulir tetap tercetak
}
```

- Each piece of content moves only once; it does not repeat when scrolling up and down.
- Only `opacity`, `transform`, and `clip-path` are animated, so the layout is not recalculated.
- Do not put `reveal` on body text, forms, tables, or error messages. Readers must not wait for content.
- Do not use motion that loops, bounces, spins, or parallax.
- Users who turn on reduced motion on their device see the end result straight away.
