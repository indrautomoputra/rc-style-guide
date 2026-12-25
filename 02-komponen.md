# 02. Komponen

Setiap komponen punya HTML dan CSS yang bisa langsung disalin. Semuanya membutuhkan token dan CSS dasar dari [`01-fondasi.md`](01-fondasi.md). Salin hanya yang dipakai.

Urutan: [Header](#1-header) · [Pencarian](#2-pencarian) · [Sidebar](#3-sidebar) · [Breadcrumb](#4-breadcrumb) · [Navigasi bawah](#5-sebelumnya-dan-berikutnya) · [Footer](#6-footer) · [Hero](#7-hero-halaman-depan) · [Kepala halaman](#8-kepala-halaman-isi) · [Section bacaan](#9-section-bacaan) · [Teks bacaan](#10-teks-bacaan) · [Daftar isi](#11-daftar-isi-dan-lipatan) · [Kartu](#12-kartu) · [Chip](#13-chip-dan-badge) · [Tabel](#14-tabel) · [Langkah](#15-langkah-bernomor) · [Checklist](#16-checklist) · [Alur langkah](#17-alur-langkah) · [Kemajuan](#18-kemajuan-dan-angka) · [Unduhan](#19-kartu-unduhan) · [Tombol](#20-tombol) · [Form](#21-form) · [Pilihan](#22-pilihan-jawaban) · [Pesan](#23-pesan-dan-hasil) · [Ikon: cara pakai](#24-ikon-cara-pakai) · [Logo](#25-logo) · [Grafik](#26-grafik) · [Peta](#27-peta) · [Gerak](#28-gerak)

## 1. Header

Tetap di atas, tembus pandang dengan blur. Ini satu-satunya tempat efek blur dipakai.

```html
<a href="#main" class="skip-link" data-en="Skip to main content">Lompat ke konten utama</a>
<header class="site-header">
  <button type="button" id="nav-toggle" class="btn-icon nav-toggle" aria-label="Buka atau tutup menu" aria-controls="sidebar" aria-expanded="false">
    <svg class="icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M3 4h18v2H3V4Zm0 7h18v2H3v-2Zm0 7h18v2H3v-2Z"/></svg>
  </button>
  <a href="#" class="site-logo">NamaProject</a>
  <div class="site-tools">
    <div class="search">
      <input type="search" placeholder="Cari..." aria-label="Cari" data-en-placeholder="Search..." data-en-label="Search">
    </div>
    <button type="button" id="lang-toggle" class="btn-icon lang-toggle" aria-label="Ganti bahasa ke English" data-en-label="Switch language to Bahasa Indonesia"><span class="lang-flag" data-flag="id"><svg class="flag" viewBox="0 0 3 2" aria-hidden="true"><path fill="#CE1126" d="M0 0h3v1H0z"/><path fill="#fff" d="M0 1h3v1H0z"/></svg></span><span class="lang-flag" data-flag="en"><svg class="flag" viewBox="0 0 60 30" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><clipPath id="flag-uk"><path d="M30 15h30v15zv15H0zH0V0zV0h30z"/></clipPath><path fill="#012169" d="M0 0h60v30H0z"/><path stroke="#fff" stroke-width="6" d="M0 0l60 30M60 0L0 30"/><path stroke="#C8102E" stroke-width="4" clip-path="url(#flag-uk)" d="M0 0l60 30M60 0L0 30"/><path stroke="#fff" stroke-width="10" d="M30 0v30M0 15h60"/><path stroke="#C8102E" stroke-width="6" d="M30 0v30M0 15h60"/></svg></span></button>
    <button type="button" id="theme-toggle" class="btn-icon" aria-label="Ganti mode terang atau gelap" data-en-label="Toggle light or dark mode">
      <svg class="icon theme-moon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M20 14.5A8.5 8.5 0 1 1 9.5 4 7 7 0 0 0 20 14.5Z"/></g></svg>
      <svg class="icon theme-sun" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 1v3M12 20v3M1 12h3M20 12h3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1"/></g></svg>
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
}
```

Tombol `nav-toggle` membuka dan menutup sidebar di semua lebar layar. Halaman tanpa sidebar tidak memerlukannya.

Urutan alat di kanan: pencarian, tombol bahasa, lalu tombol tema. Tombol bahasa menampilkan bendera bahasa yang aktif; sekali klik langsung berganti antara Indonesia dan English. Tombol tema menampilkan mode yang aktif: matahari di mode terang, bulan di mode gelap. Pilihan disimpan di `localStorage`. Teks yang bisa diterjemahkan diberi terjemahan Inggris langsung di elemennya: `data-en` untuk isi teks, `data-en-label` untuk `aria-label`, dan `data-en-placeholder` untuk placeholder. Pasang `data-en` hanya pada elemen yang isinya teks saja, karena seluruh isinya diganti. Aplikasi satu bahasa boleh tidak memakai tombol ini.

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
  // Layar lebar: sidebar terbuka sejak awal, dan pilihan menutupnya diingat. Layar sempit: menu geser yang selalu mulai tertutup.
  const wide = matchMedia('(min-width: 769px)'), root = document.documentElement;
  const sync = () => navBtn.setAttribute('aria-expanded', String(wide.matches ? !root.classList.contains('sidebar-tutup') : sidebar.classList.contains('open')));
  const setOpen = (open) => { sidebar.classList.toggle('open', open); sync(); };
  navBtn.addEventListener('click', () => {
    if (!wide.matches) return setOpen(!sidebar.classList.contains('open'));
    const tutup = root.classList.toggle('sidebar-tutup');
    try { localStorage.setItem('sidebar', tutup ? 'tutup' : 'buka'); } catch {}
    sync();
  });
  wide.addEventListener('change', () => setOpen(false));
  sync();
  document.addEventListener('click', (e) => {
    if (!sidebar.contains(e.target) && !navBtn.contains(e.target)) setOpen(false);
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && sidebar.classList.contains('open')) { setOpen(false); navBtn.focus(); }
  });
}
```

### Dengan logo PMI

- Logo PMI di kiri, paling awal, dan menjadi tautan ke beranda.
- Pakai komponen Header di atas, dengan dua perubahan: logo teks `.site-logo` diganti Logo Utama PMI, dan nama project ditulis di sebelahnya dengan huruf yang tidak meniru logotype PMI. Tinggi header, latar, kotak cari, tombol bahasa, dan tombol tema tetap sama.
- Logo dipotong ke isinya dan tampil 73 x 28px di kotak putih kecil, sama di kedua tema (lihat Pengecualian untuk layar di bagian Logo). Potong dengan CSS (`overflow: hidden`), jangan mengedit file SVG.
- Alat di kanan header berurutan: cari, bahasa, tema, lalu avatar akun. Avatar akun resmi memakai avatar PMI. Klik avatar membuka menu akun (lihat Menu akun di bawah).
- Di ponsel, nama project disembunyikan dan kotak cari diganti ikon kaca pembesar, supaya avatar akun tetap muat di header. Ketuk ikonnya untuk membuka kotak cari selebar header dengan gerak singkat; tombol X atau Esc menutupnya. Ukuran logo tetap 73 x 28px.

**Contoh header**

```html
<header class="site-header site-header-pmi">
  <button type="button" class="btn-icon nav-toggle" aria-label="Buka atau tutup menu" aria-expanded="false">
    <svg class="icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M3 4h18v2H3V4Zm0 7h18v2H3v-2Zm0 7h18v2H3v-2Z"/></svg>
  </button>
  <a href="/" class="site-logo site-logo-pmi">
    <span class="logo-potong-pmi"><img src="/logo/pmi/logo-pmi-horizontal.svg" alt="Palang Merah Indonesia" width="166" height="96"></span>
    <span class="site-logo-nama">NamaProject</span>
  </a>
  <div class="site-tools">
    <button type="button" class="btn-icon cari-buka" aria-label="Buka pencarian" aria-expanded="false" data-en-label="Open search">
      <svg class="icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="m18.031 16.617 4.283 4.282-1.415 1.415-4.282-4.283A8.96 8.96 0 0 1 11 20c-4.968 0-9-4.032-9-9s4.032-9 9-9 9 4.032 9 9a8.96 8.96 0 0 1-1.969 5.617Zm-2.006-.742A6.977 6.977 0 0 0 18 11c0-3.868-3.133-7-7-7-3.868 0-7 3.132-7 7 0 3.867 3.132 7 7 7a6.977 6.977 0 0 0 4.875-1.975l.15-.15Z"/></svg>
    </button>
    <div class="search">
      <input type="search" placeholder="Cari..." aria-label="Cari" data-en-placeholder="Search..." data-en-label="Search">
      <button type="button" class="btn-icon cari-tutup" aria-label="Tutup pencarian" data-en-label="Close search">
        <svg class="icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" d="m13.057 11.996 4.716-4.716a.75.75 0 1 0-1.06-1.06l-4.717 4.716L7.28 6.22a.75.75 0 1 0-1.06 1.06l4.716 4.716-4.716 4.716a.75.75 0 1 0 1.06 1.06l4.716-4.715 4.716 4.716a.748.748 0 0 0 1.061 0 .75.75 0 0 0 0-1.061l-4.716-4.716Z" clip-rule="evenodd"/></svg>
      </button>
    </div>
    <button type="button" class="btn-icon lang-toggle" aria-label="Ganti bahasa ke English" data-en-label="Switch language to Bahasa Indonesia"><span class="lang-flag" data-flag="id"><svg class="flag" viewBox="0 0 3 2" aria-hidden="true"><path fill="#CE1126" d="M0 0h3v1H0z"/><path fill="#fff" d="M0 1h3v1H0z"/></svg></span><span class="lang-flag" data-flag="en"><svg class="flag" viewBox="0 0 60 30" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><clipPath id="flag-uk"><path d="M30 15h30v15zv15H0zH0V0zV0h30z"/></clipPath><path fill="#012169" d="M0 0h60v30H0z"/><path stroke="#fff" stroke-width="6" d="M0 0l60 30M60 0L0 30"/><path stroke="#C8102E" stroke-width="4" clip-path="url(#flag-uk)" d="M0 0l60 30M60 0L0 30"/><path stroke="#fff" stroke-width="10" d="M30 0v30M0 15h60"/><path stroke="#C8102E" stroke-width="6" d="M30 0v30M0 15h60"/></svg></span></button>
    <button type="button" class="btn-icon" aria-label="Ganti mode terang atau gelap" data-en-label="Toggle light or dark mode">
      <svg class="icon theme-moon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M20 14.5A8.5 8.5 0 1 1 9.5 4 7 7 0 0 0 20 14.5Z"/></g></svg>
      <svg class="icon theme-sun" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 1v3M12 20v3M1 12h3M20 12h3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1"/></g></svg>
    </button>
    <div class="akun-wrap">
      <button type="button" class="akun" aria-label="Akun PMI" aria-haspopup="menu" aria-expanded="false" aria-controls="menu-akun-contoh" data-en-label="PMI account"><img src="/logo/pmi/avatar-pmi.svg" alt=""></button>
      <div class="menu-akun" id="menu-akun-contoh" role="menu" aria-label="Menu akun" data-en-label="Account menu">
        <div class="menu-akun-kepala">
          <img src="/logo/pmi/avatar-pmi.svg" alt="" width="40" height="40">
          <div><strong>Nama Pengguna</strong><span>nama@contoh.or.id</span></div>
        </div>
        <a href="/profil" role="menuitem">Profil</a>
        <a href="/pengaturan" role="menuitem">Pengaturan</a>
        <hr>
        <button type="button" role="menuitem" class="menu-akun-keluar">Keluar</button>
      </div>
    </div>
  </div>
</header>
```

```css
/* header memakai .site-header (64px, blur); latarnya putih tembus pandang, di mode gelap ikut gelap */
.site-header-pmi { background: color-mix(in srgb, var(--color-white) 88%, transparent); }
/* logo dipotong ke isinya: 73 x 28px, proporsional dengan header 64px */
.logo-potong-pmi { display: block; box-sizing: content-box; width: 73px; aspect-ratio: 170.77 / 65.77; padding: 4px 6px; overflow: hidden; background: #FFFFFF; }
.site-logo-pmi .logo-potong-pmi img { width: 146.6%; max-width: none; height: auto; margin: -23.3% 0 0 -23.3%; }
/* avatar akun: foto profil di lingkaran, tombol pembuka menu akun. Akun resmi memakai avatar PMI */
.akun { flex-shrink: 0; width: 32px; height: 32px; margin-left: var(--space-1); padding: 0; overflow: hidden; border: 1px solid var(--color-gray-200); border-radius: var(--radius-full); background: #FFFFFF; cursor: pointer; }
.akun img { display: block; width: 100%; height: 100%; }
.akun:hover { box-shadow: 0 0 0 3px var(--color-gray-200); }
@media (max-width: 768px) {
  /* layar sempit: nama project disembunyikan supaya kotak cari tetap muat */
  .site-logo-nama { display: none; }
}
/* ponsel: kotak cari menjadi ikon; ketuk ikonnya untuk membuka kotak cari selebar header */
.site-header-pmi .cari-buka, .site-header-pmi .cari-tutup { display: none; }
@media (max-width: 768px) {
  .site-header-pmi .cari-buka { display: inline-flex; }
  .site-header-pmi .search { display: none; }
  .site-header-pmi.cari-terbuka .search { position: absolute; inset: 0; z-index: 2; display: flex; align-items: center; gap: var(--space-2); width: auto; padding: 0 var(--space-3); background: var(--color-white); animation: cari-muncul 180ms ease-out; }
  .site-header-pmi.cari-terbuka .search input { flex: 1; }
  .site-header-pmi.cari-terbuka .cari-tutup { display: inline-flex; }
}
@keyframes cari-muncul { from { opacity: 0; transform: scaleX(0.94); } }
```

```js
// Cari di ponsel: ikon membuka kotak cari selebar header; tombol X atau Esc menutupnya
for (const header of document.querySelectorAll('.site-header-pmi')) {
  const buka = header.querySelector('.cari-buka');
  const isian = header.querySelector('.search input');
  const setBuka = (terbuka) => {
    header.classList.toggle('cari-terbuka', terbuka);
    buka.setAttribute('aria-expanded', String(terbuka));
    (terbuka ? isian : buka).focus({ preventScroll: true });
  };
  buka.addEventListener('click', () => setBuka(true));
  header.querySelector('.cari-tutup').addEventListener('click', () => setBuka(false));
  header.querySelector('.search').addEventListener('keydown', (e) => { if (e.key === 'Escape') setBuka(false); });
}
```


### Menu akun

- Tombol avatar `.akun` membuka menu tepat di bawahnya, rata kanan, dengan gerak: menu memudar dan membesar dari pojok kanan atas sambil sedikit memantul (260ms), lalu isinya menyusul satu per satu. Avatar mengecil saat ditekan dan diberi cincin merah selama menu terbuka. Coba klik avatar di contoh header di atas.
- Isi berurutan: nama dan email pengguna, tautan akun, garis pemisah, lalu Keluar paling bawah dengan warna bahaya.
- Tutup menu saat pengguna menekan Esc atau klik di luar menu, dan kembalikan fokus ke tombol avatar. Ubah `aria-expanded` pada tombol saat menu terbuka.
- Menu tertutup memakai `visibility: hidden`, jadi tautannya tidak terjangkau tombol Tab. Saat `prefers-reduced-motion`, menu langsung muncul tanpa gerak.
- Di ponsel avatar tetap di header, dan menu akun terbuka dengan cara yang sama.

```css
/* menu terbuka dari tombol .akun: muncul memudar dan sedikit membesar dari pojok kanan atas */
.akun-wrap { position: relative; flex-shrink: 0; }
.menu-akun { width: min(100%, 260px); padding: var(--space-2); border: 1px solid var(--color-gray-200); border-radius: var(--radius-md); background: var(--color-white); box-shadow: var(--shadow-lg); }
.akun-wrap .menu-akun {
  position: absolute; top: calc(100% + var(--space-2)); right: 0; z-index: 200; width: 260px;
  transform-origin: top right; opacity: 0; transform: translateY(-10px) scale(0.9); visibility: hidden;
  transition: opacity 180ms ease, transform 180ms ease, visibility 180ms;
}
.akun-wrap.terbuka .menu-akun { opacity: 1; transform: none; visibility: visible; transition-timing-function: cubic-bezier(0.2, 0.9, 0.3, 1.2); transition-duration: 260ms; }
/* isi menu menyusul satu per satu */
.akun-wrap .menu-akun > * { opacity: 0; transform: translateY(-4px); transition: opacity 200ms ease, transform 200ms ease; }
.akun-wrap.terbuka .menu-akun > * { opacity: 1; transform: none; }
.akun-wrap.terbuka .menu-akun > :nth-child(2) { transition-delay: 40ms; }
.akun-wrap.terbuka .menu-akun > :nth-child(3) { transition-delay: 80ms; }
.akun-wrap.terbuka .menu-akun > :nth-child(n+4) { transition-delay: 120ms; }
/* avatar: mengecil saat ditekan, cincin saat menu terbuka */
.akun { transition: transform var(--transition-fast), box-shadow var(--transition-fast); }
.akun:active { transform: scale(0.9); }
.akun-wrap.terbuka .akun { box-shadow: 0 0 0 3px var(--color-red-soft), 0 0 0 4px var(--color-red); }
.menu-akun-kepala { display: flex; align-items: center; gap: var(--space-3); padding: var(--space-2) var(--space-3) var(--space-3); }
.menu-akun-kepala img { flex-shrink: 0; border: 1px solid var(--color-gray-200); border-radius: var(--radius-full); background: #FFFFFF; }
.menu-akun-kepala div { display: flex; flex-direction: column; min-width: 0; }
.menu-akun-kepala strong { font-size: var(--text-base); color: var(--color-navy); }
.menu-akun-kepala span { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: var(--text-xs); color: var(--color-gray-500); }
.menu-akun :is(a, button) { display: block; width: 100%; padding: var(--space-2) var(--space-3); border: 0; border-radius: var(--radius-sm); background: none; font: inherit; font-size: var(--text-base); text-align: left; color: var(--color-gray-700); text-decoration: none; cursor: pointer; }
.menu-akun :is(a, button):hover { background: var(--color-gray-100); color: var(--color-navy); }
.menu-akun hr { margin: var(--space-2) 0; border: 0; border-top: 1px solid var(--color-gray-200); }
.menu-akun .menu-akun-keluar { color: var(--color-danger); }
```

```js
// Menu akun: klik avatar membuka dan menutup menu; Esc atau klik di luar menutupnya
for (const wadah of document.querySelectorAll('.akun-wrap')) {
  const tombol = wadah.querySelector('.akun');
  const setBuka = (buka) => {
    wadah.classList.toggle('terbuka', buka);
    tombol.setAttribute('aria-expanded', String(buka));
  };
  tombol.addEventListener('click', () => setBuka(!wadah.classList.contains('terbuka')));
  document.addEventListener('click', (e) => { if (!wadah.contains(e.target)) setBuka(false); });
  wadah.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && wadah.classList.contains('terbuka')) { setBuka(false); tombol.focus(); }
  });
}
```

## 2. Pencarian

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

## 3. Sidebar

Menu aktif punya tiga tanda sekaligus: latar `red-soft`, batang 3px di tepi kiri, dan nomor berlatar aksen.

Tombol menu di header membuka dan menutup sidebar. Di layar lebar, sidebar terbuka sejak awal, isi halaman melebar saat sidebar ditutup, dan pilihannya disimpan di `localStorage` dengan kunci `sidebar`. Di ponsel, sidebar menjadi menu geser di atas isi yang selalu mulai tertutup.

Contoh pertama sama dengan sidebar situs panduan ini: judul grup, menu bernomor, dan menu tanpa nomor.

```html
<aside id="sidebar" class="sidebar">
  <nav aria-label="Navigasi utama" data-en-label="Main navigation">
    <ul class="side-nav">
      <li class="sep" data-en="Rules">Aturan</li>
      <li><a href="#"><span data-en="Required rules">Aturan wajib</span></a></li>
      <li><a href="#"><span data-en="Done checklist">Checklist selesai</span></a></li>
      <li class="sep" data-en="Foundations">Fondasi</li>
      <li><a href="#"><span class="num">02</span><span data-en="Tokens">Token</span></a></li>
      <li class="active"><a href="#" aria-current="page"><span class="num">03</span><span data-en="Typography">Tipografi</span></a></li>
      <li><a href="#"><span class="num">04</span><span data-en="Spacing">Spasi</span></a></li>
      <li class="sep" data-en="Library">Pustaka</li>
      <li><a href="#"><span data-en="All icons">Semua ikon</span></a></li>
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
  font-variant-numeric: tabular-nums; font-size: var(--text-xs); font-weight: 500; color: var(--color-gray-500); background: var(--color-gray-100);
}
.side-nav .active > a { background: var(--color-red-soft); color: var(--color-navy); font-weight: 600; }
.side-nav .active > a::before { content: ''; position: absolute; left: calc(var(--space-4) * -1); top: var(--space-2); bottom: var(--space-2); width: 3px; border-radius: 0 3px 3px 0; background: var(--color-red); }
.side-nav .active .num { background: var(--color-red); color: var(--color-on-accent); }
.side-nav .done:not(.active) .num { background: var(--color-green); color: var(--color-on-status); }
/* 25px = tengah chip nomor (12 + 26/2), supaya garis pohon lurus */
.side-nav .sub a { margin-left: 25px; padding-left: var(--space-4); min-height: 32px; font-size: var(--text-base); color: var(--color-gray-500); border-left: 1px solid var(--color-gray-200); border-radius: 0 var(--radius-sm) var(--radius-sm) 0; }
.side-nav .sub.active > a { background: transparent; color: var(--color-red); border-left: 2px solid var(--color-red); }
.side-nav .sub.active > a::before { display: none; }
/* Layar lebar: tombol menu menutup sidebar, lalu isi dan footer ikut melebar */
@media (min-width: 769px) {
  .sidebar { transition: transform var(--transition-slow), visibility var(--transition-slow); }
  .main.with-sidebar, .main.with-sidebar ~ .site-footer { transition: margin-left var(--transition-slow); }
  .sidebar-tutup .sidebar { transform: translateX(-100%); visibility: hidden; }
  .sidebar-tutup .main.with-sidebar { margin-left: max(0px, (100% - 1200px) / 2); }
  .sidebar-tutup .main.with-sidebar ~ .site-footer { margin-left: 0; }
}
@media (max-width: 768px) {
  /* visibility: menu yang tertutup tidak ikut terjangkau tombol Tab */
  .sidebar { transform: translateX(-100%); visibility: hidden; transition: transform var(--transition-normal), visibility var(--transition-normal); }
  .side-nav a, .side-nav .sub a { min-height: 44px; }
  .sidebar.open { transform: none; visibility: visible; box-shadow: var(--shadow-lg); }
}
```

Untuk materi yang dibaca berurutan, menu yang selesai diberi centang hijau (`.done`) dan pembahasan di dalamnya menjadi submenu (`.sub`):

```html
<aside class="sidebar">
  <nav aria-label="Materi pelatihan" data-en-label="Training material">
    <ul class="side-nav">
      <li class="sep" data-en="Training material">Materi pelatihan</li>
      <li class="done"><a href="#"><span class="num">✓</span><span data-en="Introduction">Pengantar</span><span class="visually-hidden" data-en=" (done)"> (selesai)</span></a></li>
      <li class="active"><a href="#" aria-current="page"><span class="num">02</span><span data-en="First aid">Pertolongan pertama</span></a></li>
      <li class="sub"><a href="#" data-en="Wound care">Perawatan luka</a></li>
      <li class="sub"><a href="#" data-en="Splinting">Pembidaian</a></li>
      <li><a href="#"><span class="num">03</span><span data-en="Evacuation">Evakuasi</span></a></li>
    </ul>
  </nav>
</aside>
```

## 4. Breadcrumb

```html
<nav class="breadcrumb" aria-label="Breadcrumb">
  <a href="#">Beranda</a><span class="slash" aria-hidden="true">/</span><span aria-current="page">Halaman ini</span>
</nav>
```

```css
.breadcrumb { display: flex; flex-wrap: wrap; margin-bottom: var(--space-6); font-size: var(--text-base); }
.breadcrumb a { color: var(--color-gray-500); }
.breadcrumb a:hover { color: var(--color-navy); }
.breadcrumb [aria-current] { color: var(--color-gray-700); font-weight: 500; }
.breadcrumb .slash { margin: 0 var(--space-2); color: var(--color-gray-300); }
```

## 5. Sebelumnya dan berikutnya

```html
<nav class="pager" aria-label="Halaman sebelum dan sesudah">
  <a href="#"><small>Sebelumnya</small>← Halaman sebelumnya</a>
  <a href="#" class="next"><small>Berikutnya</small>Halaman berikutnya →</a>
</nav>
```

```css
.pager { display: flex; justify-content: space-between; gap: var(--space-3); margin-top: var(--section-gap); padding-top: var(--space-6); border-top: 1px solid var(--color-gray-200); }
.pager a { flex: 1; max-width: 50%; padding: var(--space-4) var(--space-6); background: var(--color-white); border: 1px solid var(--color-gray-200); border-radius: var(--radius-lg); font-size: var(--text-lg); font-weight: 500; color: var(--color-navy); transition: border-color var(--transition-fast), box-shadow var(--transition-normal); }
.pager a:hover { border-color: var(--color-gray-300); box-shadow: var(--shadow-md); }
.pager small { display: block; margin-bottom: var(--space-1); font-size: var(--text-xs); letter-spacing: 0.05em; text-transform: uppercase; color: var(--color-gray-500); }
.pager .next { margin-left: auto; text-align: right; }
@media (max-width: 768px) { .pager { flex-direction: column; } .pager a { max-width: none; } .pager .next { margin-left: 0; } }
```

### Paginasi bernomor

- Pakai untuk daftar dan tabel yang panjang. Untuk urutan baca antarhalaman, pakai `.pager` di atas.
- Tampilkan paling banyak tujuh item: panah, halaman pertama, halaman di sekitar halaman aktif, titik-titik, halaman terakhir, panah.
- Halaman aktif memakai `aria-current="page"`. Panah tanpa teks diberi `aria-label`.

```html
<nav class="paginasi" aria-label="Halaman daftar">
  <a href="#" aria-label="Halaman sebelumnya"><svg class="icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7.828 11H20v2H7.828l5.364 5.364-1.414 1.414L4 12l7.778-7.778 1.414 1.414L7.828 11Z"/></svg></a>
  <a href="#">1</a>
  <a href="#" aria-current="page">2</a>
  <a href="#">3</a>
  <span aria-hidden="true">…</span>
  <a href="#">12</a>
  <a href="#" aria-label="Halaman berikutnya"><svg class="icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="m16.172 11-5.364-5.364 1.414-1.414L20 12l-7.778 7.778-1.414-1.414L16.172 13H4v-2h12.172Z"/></svg></a>
</nav>
```

```css
.paginasi { display: flex; flex-wrap: wrap; justify-content: center; align-items: center; gap: var(--space-1); }
.paginasi :is(a, span) { display: inline-flex; align-items: center; justify-content: center; min-width: 40px; height: 40px; padding: 0 var(--space-2); border-radius: var(--radius-full); font-size: var(--text-base); font-weight: 500; font-variant-numeric: tabular-nums; color: var(--color-gray-600); }
.paginasi a:hover { background: var(--color-gray-100); color: var(--color-navy); }
.paginasi [aria-current="page"], .paginasi [aria-current="page"]:hover { background: var(--color-navy); color: var(--color-white); }
```

## 6. Footer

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
.site-footer { --f-bg: #011E41; --f-fg: #F5F5F4; --f-muted: #9CA3AF; --f-line: rgba(255, 255, 255, 0.1); padding: var(--space-8) 0 var(--space-6); background: var(--f-bg); border-top: 3px solid var(--color-red); font-size: var(--text-base); color: var(--f-muted); }
[data-theme="dark"] .site-footer { --f-bg: #000000; }
.footer-top { display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: var(--space-6); padding-bottom: var(--space-6); }
.footer-title { font-size: var(--text-lg); font-weight: 700; }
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

### Dengan logo PMI dan IFRC

- Footer boleh gelap. Logo tetap tampil di atas kotak putihnya sendiri; jangan pakai logo putih, `invert()`, atau logo yang dibuat transparan.
- Taruh semua logo dalam satu pita putih dengan tinggi file yang sama (56px), supaya seimbang dengan teks footer (lihat Pengecualian untuk layar di bagian Logo). Bidang kosong tiap file menyatu dengan pita. Logo PMI di kiri. Logo IFRC boleh setinggi logo PMI karena PMI anggota IFRC; logo sponsor tetap lebih kecil.
- Tulis keterangan hubungan dengan kalimat, misalnya "anggota IFRC" atau "didukung oleh", jangan hanya menjejerkan logo.

**Contoh footer**

```html
<footer class="site-footer logo-footer">
  <div class="wrap">
    <div class="logo-footer-atas">
      <div class="logo-footer-logo">
        <img src="/logo/pmi/logo-pmi-horizontal.svg" alt="Palang Merah Indonesia" width="97" height="56">
        <img src="/logo/ifrc/logo-ifrc-horizontal.svg" alt="IFRC" width="124" height="56">
      </div>
      <p>Palang Merah Indonesia adalah anggota Federasi Internasional Perhimpunan Palang Merah dan Bulan Sabit Merah (IFRC).</p>
    </div>
    <div class="footer-bottom"><span>© 2026 Palang Merah Indonesia</span><span>Kebijakan privasi</span></div>
  </div>
</footer>
```

```css
.logo-footer { border-radius: var(--radius-lg); }
.logo-footer-atas { display: flex; flex-wrap: wrap; align-items: center; gap: var(--space-4) var(--space-6); padding-bottom: var(--space-6); }
/* satu pita putih untuk semua logo: bidang kosong tiap file menyatu, tinggi file sama */
.logo-footer-logo { display: flex; flex-wrap: wrap; align-items: center; background: #FFFFFF; border-radius: var(--radius-md); }
.logo-footer-logo img { display: block; width: auto; height: 56px; }
.logo-footer-atas p { flex: 1 1 240px; margin: 0; }
```

## 7. Hero halaman depan

Teks di kiri, satu foto di kanan. Di ponsel foto naik ke atas. Angka memakai kartu `kpi` dari bagian 18, paling banyak tiga. Hapus kalau tidak ada angka yang penting.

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
.eyebrow-pill { align-self: flex-start; margin-bottom: var(--space-6); padding: var(--space-1) var(--space-3); border: 1px solid var(--color-gray-200); border-radius: var(--radius-full); background: var(--color-white); font-size: var(--text-base); font-weight: 500; color: var(--color-gray-600); }
.hero h1 { margin-bottom: var(--space-4); font-size: clamp(var(--text-3xl), 4.4vw, 3.5rem); font-weight: 700; line-height: 1.05; letter-spacing: -0.045em; }
.hero h1 em { font-style: normal; color: var(--color-red); }
.lead { max-width: 44ch; margin-bottom: var(--space-6); font-size: var(--text-xl); line-height: 1.6; color: var(--color-gray-500); }
.hero .kpis { grid-template-columns: repeat(3, minmax(0, 1fr)); margin-top: var(--space-8); } /* dasar .kpi ada di bagian 18 */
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

## 8. Kepala halaman isi

`eyebrow` hanya keterangan posisi di atas `<h1>`, misalnya "Modul 02 / 08". Jangan dipakai sebagai judul bagian, dan hapus kalau tidak memberi informasi baru.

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
.eyebrow { margin-bottom: var(--space-2); font-variant-numeric: tabular-nums; font-size: var(--text-xs); font-weight: 500; letter-spacing: 0.06em; text-transform: uppercase; color: var(--color-gray-500); }
.page-head h1 { max-width: 18ch; margin-bottom: var(--space-4); font-size: clamp(2rem, 4vw, var(--text-4xl)); font-weight: 700; line-height: 1.08; letter-spacing: -0.04em; }
.page-lead { max-width: 52ch; font-size: var(--text-xl); line-height: 1.6; color: var(--color-gray-500); }
.page-meta { margin-top: var(--space-4); font-size: var(--text-base); color: var(--color-gray-500); }
```

## 9. Section bacaan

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
.sec { padding: calc(var(--section-gap) / 2) 0; }
.sec-head { margin-bottom: var(--space-4); }
.sec-num { display: block; margin-bottom: var(--space-2); font-variant-numeric: tabular-nums; font-size: var(--text-xs); font-weight: 500; letter-spacing: 0.04em; color: var(--color-gray-500); }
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
  .sec-num { margin-bottom: var(--space-3); font-size: var(--text-base); }
}
```

## 10. Teks bacaan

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
.prose code { overflow-wrap: anywhere; font-family: var(--font-mono); font-size: 0.875em; }
.prose :not(pre) > code { padding: 2px var(--space-2); border-radius: 4px; background: var(--color-gray-100); color: var(--color-gray-800); }
.prose pre { margin: var(--space-6) 0; padding: var(--space-4) var(--space-6); overflow-x: auto; border-radius: var(--radius-md); background: var(--color-red-soft); font-size: var(--text-lg); line-height: 1.6; color: var(--color-navy); }
.prose img { margin: var(--space-6) 0; border: 1px solid var(--color-gray-200); border-radius: var(--radius-md); }
```

`pre` biasa berlatar merah muda, hanya untuk rumus. Kode program memakai `<pre class="code">`, yang tampil seperti code editor: latar gelap di kedua tema.

```html
<pre class="code" tabindex="0"><code><span class="c-com">// Hitung persentase</span>
<span class="c-key">const</span> hasil = <span class="c-fn">hitung</span>(<span class="c-num">3</span>, <span class="c-str">'selesai'</span>);</code></pre>
```

```css
/* Warna ditulis langsung karena editor tetap gelap di kedua tema */
.code, .prose pre.code {
  --c-bg: #1E1E1E; --c-fg: #D4D4D4; color-scheme: dark;
  padding: var(--space-4) var(--space-6); overflow: auto; border-radius: var(--radius-md); background: var(--c-bg);
  font-family: var(--font-mono); font-size: var(--text-base); line-height: 1.6; tab-size: 2; color: var(--c-fg);
}
.c-com { color: #7CB668; } .c-str { color: #CE9178; } .c-num { color: #B5CEA8; }
.c-key { color: #C586C0; } .c-tag { color: #569CD6; } .c-attr { color: #9CDCFE; } .c-fn { color: #DCDCAA; } .c-sel { color: #D7BA7D; }
```

| Kelas | Untuk |
|---|---|
| `c-com`, `c-str`, `c-num` | Komentar; teks dalam tanda kutip; angka dan kode warna |
| `c-key`, `c-fn` | Kata kunci seperti `const` dan `@media`; nama fungsi |
| `c-tag`, `c-attr`, `c-sel` | Tag HTML; atribut HTML dan properti CSS; selektor CSS |

Kalau project sudah memakai pewarna kode (Prism, Shiki, highlight.js), pakai itu dengan tema gelap. Tanpa pewarna, cukup latar dan teksnya.

## 11. Daftar isi dan lipatan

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
.fold summary { display: flex; align-items: center; gap: var(--space-3); padding: var(--space-4) var(--space-6); list-style: none; cursor: pointer; font-size: var(--text-lg); font-weight: 600; color: var(--color-navy); }
.fold summary::-webkit-details-marker { display: none; }
.fold summary small { font-size: var(--text-base); font-weight: 400; color: var(--color-gray-500); }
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

### Tab

- Pakai untuk berpindah antara beberapa bagian setara dalam satu halaman, paling banyak lima. Kalau isinya urutan baca, pakai halaman atau section biasa.
- Tab aktif bergaris merah di bawah. Hanya tab aktif yang bisa difokus dengan tombol Tab; panah kiri dan kanan berpindah tab.
- Di ponsel daftar tab bergeser ke samping, jangan diturunkan ke baris kedua.

```html
<div class="tabs">
  <div class="tab-list" role="tablist" aria-label="Data relawan">
    <button type="button" role="tab" aria-selected="true">Ringkasan</button>
    <button type="button" role="tab" aria-selected="false" tabindex="-1">Kegiatan</button>
    <button type="button" role="tab" aria-selected="false" tabindex="-1">Dokumen</button>
  </div>
  <div class="tab-panel" role="tabpanel">Ringkasan data relawan.</div>
  <div class="tab-panel" role="tabpanel" hidden>Daftar kegiatan yang diikuti.</div>
  <div class="tab-panel" role="tabpanel" hidden>Sertifikat dan dokumen lain.</div>
</div>
```

```css
.tab-list { display: flex; gap: var(--space-1); overflow-x: auto; border-bottom: 1px solid var(--color-gray-200); }
.tab-list [role="tab"] { flex-shrink: 0; padding: var(--space-3) var(--space-4); border: 0; background: none; font: inherit; font-size: var(--text-base); font-weight: 500; color: var(--color-gray-600); cursor: pointer; }
.tab-list [role="tab"]:hover { color: var(--color-navy); }
.tab-list [aria-selected="true"] { box-shadow: inset 0 -2px 0 var(--color-red); color: var(--color-navy); font-weight: 600; }
.tab-panel { padding-top: var(--space-4); font-size: var(--text-lg); color: var(--color-gray-700); }
```

```js
// Tab: klik atau panah kiri/kanan berpindah tab. Tab ke-n memegang panel ke-n, jadi tidak perlu id.
document.querySelectorAll('.tabs').forEach((tabs) => {
  const tombol = [...tabs.querySelectorAll('[role="tab"]')];
  const panel = [...tabs.querySelectorAll('[role="tabpanel"]')];
  const pilih = (i, fokus) => {
    tombol.forEach((t, j) => { t.setAttribute('aria-selected', i === j); t.tabIndex = i === j ? 0 : -1; panel[j].hidden = i !== j; });
    if (fokus) tombol[i].focus();
  };
  tombol.forEach((t, i) => {
    t.addEventListener('click', () => pilih(i));
    t.addEventListener('keydown', (e) => {
      const arah = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
      if (arah) { e.preventDefault(); pilih((i + arah + tombol.length) % tombol.length, true); }
    });
  });
});
```

## 12. Kartu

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
.card-no { font-variant-numeric: tabular-nums; font-size: var(--text-base); font-weight: 500; line-height: 1.6; color: var(--color-gray-500); transition: transform var(--transition-normal), color var(--transition-fast); }
.card-link:hover .card-no { color: var(--color-red); transform: translateX(3px); }
.card-short { display: flex; flex-direction: column; gap: var(--space-1); padding: var(--space-4) var(--space-6); }
.card-short strong { font-size: var(--text-lg); font-weight: 600; color: var(--color-navy); }
.card-short span { font-size: var(--text-base); color: var(--color-gray-500); }
.tags { display: flex; flex-wrap: wrap; align-items: center; gap: var(--space-2); margin-top: var(--space-3); }
@media (max-width: 768px) { .card { padding: var(--space-4); } .card-topic { gap: var(--space-3); } }
```

## 13. Chip dan badge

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

## 14. Tabel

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

Baris yang bisa diklik: kursor `pointer`, hover latar `gray-50`, terpilih latar `gray-100`.

## 15. Langkah bernomor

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
.steps > li::before { content: counter(step); position: absolute; left: 0; top: 0; width: 30px; height: 30px; display: flex; align-items: center; justify-content: center; border: 1px solid var(--color-gray-300); border-radius: 50%; background: var(--color-white); font-size: var(--text-base); font-weight: 600; color: var(--color-navy); }
.steps > li:not(:last-child)::after { content: ''; position: absolute; left: 15px; top: 34px; bottom: 4px; width: 1px; background: var(--color-gray-200); }
.steps strong { font-weight: 600; color: var(--color-navy); }
```

## 16. Checklist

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

## 17. Alur langkah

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
.flow li { display: flex; align-items: center; gap: var(--space-2); padding: var(--space-2) var(--space-3); border: 1px solid var(--color-gray-200); border-radius: var(--radius-md); background: var(--color-white); font-size: var(--text-base); line-height: 1.35; color: var(--color-gray-500); }
.flow .n { flex-shrink: 0; width: 22px; height: 22px; display: inline-flex; align-items: center; justify-content: center; border-radius: var(--radius-full); background: var(--color-gray-100); font-variant-numeric: tabular-nums; font-size: var(--text-xs); font-weight: 600; }
.flow .on { border-color: var(--color-red); box-shadow: 0 0 0 3px var(--color-red-soft); font-weight: 600; color: var(--color-navy); }
.flow .on .n { background: var(--color-red); color: var(--color-on-accent); }
.flow .ok { color: var(--color-gray-600); }
.flow .ok .n { background: var(--color-green); color: var(--color-on-status); }
@media (max-width: 768px) {
  .flow { display: flex; overflow-x: auto; padding: 3px; scroll-snap-type: x mandatory; }
  .flow li { flex: 0 0 150px; scroll-snap-align: start; }
}
```

## 18. Kemajuan dan angka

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
/* Kartu angka mengikuti kartu di bagian 12; di dalam kartu lain menjadi kotak abu tanpa garis */
.kpis { display: grid; grid-template-columns: repeat(auto-fit, minmax(110px, 1fr)); gap: var(--space-3); }
.kpi { padding: var(--space-4); border: 1px solid var(--color-gray-200); border-radius: var(--radius-lg); background: var(--color-white); }
.card .kpi { border: none; border-radius: var(--radius-md); background: var(--color-gray-50); }
.kpi strong { display: block; margin-bottom: var(--space-1); font-size: var(--text-2xl); line-height: 1.1; color: var(--color-navy); }
.kpi span { display: block; font-size: var(--text-base); line-height: 1.4; color: var(--color-gray-500); }
.kpi.is-bad strong { color: var(--color-danger); } .kpi.is-good strong { color: var(--color-green); }
@media (max-width: 768px) { .kpi { padding: var(--space-3); } }
/* subgrid: semua baris memakai lebar kolom yang sama, jadi panjang batang bisa dibandingkan */
.bars { display: grid; grid-template-columns: minmax(90px, 32%) 1fr auto; gap: var(--space-2) var(--space-3); }
.bar { display: grid; grid-column: 1 / -1; grid-template-columns: subgrid; align-items: center; font-size: var(--text-base); color: var(--color-gray-600); }
.bar i { height: 12px; border-radius: 6px; background: linear-gradient(var(--color-navy) 0 0) 0 / var(--v) 100% no-repeat var(--color-gray-100); }
.bar.is-bad i { background-image: linear-gradient(var(--color-danger) 0 0); }
.bar b { text-align: right; font-variant-numeric: tabular-nums; font-size: var(--text-xs); font-weight: 500; color: var(--color-navy); }
```

`linear-gradient` di sini hanya cara mengisi batang dengan satu warna, bukan efek gradien.

## 19. Kartu unduhan

```html
<a href="#" class="card card-link download" download>
  <span class="file-type">PDF</span>
  <span class="download-text"><strong>Nama file</strong><small>2 halaman, 120 KB</small></span>
</a>
```

```css
.download { display: flex; align-items: center; gap: var(--space-4); padding: var(--space-4); }
.file-type { flex-shrink: 0; width: 44px; height: 52px; display: inline-flex; align-items: flex-end; justify-content: center; padding-bottom: var(--space-2); border-radius: var(--radius-sm); background: var(--color-navy); font-variant-numeric: tabular-nums; font-size: var(--text-xs); font-weight: 500; color: var(--color-white); }
.download-text { display: flex; flex-direction: column; gap: 2px; min-width: 0; }
.download-text strong { font-size: var(--text-base); font-weight: 600; line-height: 1.35; color: var(--color-navy); }
.download-text small { font-size: var(--text-base); color: var(--color-gray-500); }
.download::after { content: '\2193'; flex-shrink: 0; width: 32px; height: 32px; margin-left: auto; display: inline-flex; align-items: center; justify-content: center; border-radius: var(--radius-full); background: var(--color-gray-100); font-weight: 600; color: var(--color-gray-600); transition: background var(--transition-fast), color var(--transition-fast); }
.download:hover::after { background: var(--color-red); color: var(--color-on-accent); }
```

Warna badge boleh memakai warna merek jenis file (Word `#2B579A`, Excel `#217346`) dengan teks `#FFFFFF` di kedua tema.

## 20. Tombol

| Varian | Kapan |
|---|---|
| `btn-primary` | Aksi utama, satu per kelompok |
| `btn-ghost` | Aksi kedua |
| `btn-icon` | Tombol ikon di header |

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
  font-size: var(--text-lg); font-weight: 600; white-space: nowrap; cursor: pointer;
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

Tombol yang merusak (hapus) memakai `btn-ghost` dengan teks `--color-danger`, bukan tombol merah penuh.

### Tooltip

- Pakai untuk keterangan singkat, paling banyak satu kalimat, misalnya arti sebuah isian atau nama tombol ikon. Jangan menyimpan informasi penting di tooltip.
- Tooltip muncul saat kursor di atas tombol dan saat tombol mendapat fokus keyboard. Hubungkan dengan `role="tooltip"` dan `aria-describedby`, supaya pembaca layar ikut membacakannya.
- Lebarnya mengikuti teks sampai 240px, lalu turun baris.
- Di layar sentuh tooltip tidak tampil, jadi tombol ikon tetap wajib punya `aria-label`, dan keterangan yang harus dibaca tulis langsung di halaman.
- Tooltip grafik memakai `.tip` di komponen Grafik.

```html
<p class="tooltip-contoh">Golongan darah
  <span class="tooltip-wrap">
    <button type="button" class="btn-icon" aria-label="Info golongan darah" aria-describedby="tip-goldar">
      <svg class="icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 22C6.477 22 2 17.523 2 12S6.477 2 12 2s10 4.477 10 10-4.477 10-10 10Zm0-2a8 8 0 1 0 0-16.001A8 8 0 0 0 12 20ZM11 7h2v2h-2V7Zm0 4h2v6h-2v-6Z"/></svg>
    </button>
    <span class="tooltip" role="tooltip" id="tip-goldar">Lihat di kartu donor atau hasil tes laboratorium Anda.</span>
  </span>
</p>
```

```css
.tooltip-contoh { display: inline-flex; align-items: center; gap: var(--space-1); margin: 0; font-weight: 500; color: var(--color-gray-700); }
.tooltip-wrap { position: relative; display: inline-flex; }
/* lebar mengikuti teks sampai 240px, lalu turun baris */
.tooltip { position: absolute; bottom: calc(100% + 6px); left: 50%; z-index: 10; width: max-content; max-width: 240px; padding: var(--space-2) var(--space-3); border-radius: var(--radius-sm); background: var(--color-navy); font-size: var(--text-xs); line-height: 1.45; text-align: center; color: var(--color-white); pointer-events: none; opacity: 0; transform: translate(-50%, 4px); transition: opacity var(--transition-fast), transform var(--transition-fast); }
.tooltip::after { content: ''; position: absolute; top: 100%; left: 50%; translate: -50% 0; border: 5px solid transparent; border-top-color: var(--color-navy); }
.tooltip-wrap:is(:hover, :focus-within) .tooltip { opacity: 1; transform: translate(-50%, 0); }
/* layar sentuh tidak punya hover: nama tombol sudah dibacakan lewat aria-label */
@media (hover: none) { .tooltip { display: none; } }
```

## 21. Form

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
.field { display: flex; flex-direction: column; gap: var(--space-2); font-size: var(--text-base); font-weight: 500; color: var(--color-gray-600); }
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

### Form login

- Halaman login adalah tempat logo tampil paling besar. Pakai Logo Utama PMI lengkap dengan bidang kosongnya, minimal 166px; tidak ada pengecualian di sini.
- Logo di atas judul dan form, di tengah, dan bukan tautan.
- Jangan taruh logo di atas foto atau ilustrasi latar; kalau halaman memakai foto, logo tetap di kartu putih.
- Urutan: email, kata sandi dengan tombol mata, baris "Ingat saya" dan "Lupa kata sandi?", verifikasi Cloudflare Turnstile, lalu tombol Masuk.
- Tombol mata memakai `aria-pressed`; labelnya tetap "Tampilkan kata sandi".
- "Ingat saya" tidak dicentang secara bawaan.
- Pesan galat login dibuat umum: "Email atau kata sandi salah". Jangan memberi tahu bagian mana yang salah.
- Token Turnstile wajib diperiksa di server lewat `siteverify` sebelum kata sandi diperiksa. Secret key hanya ada di server; site key boleh di HTML.

```html
<div class="login-pmi">
  <img class="login-pmi-logo" src="/logo/pmi/logo-pmi-horizontal.svg" alt="Palang Merah Indonesia" width="250" height="145">
  <h2 class="login-pmi-judul">Masuk ke NamaProject</h2>
  <form class="login-pmi-form" method="post" action="/masuk">
    <label class="field">Email <input type="email" name="email" placeholder="nama@contoh.id" autocomplete="username" required></label>
    <label class="field">Kata sandi
      <span class="sandi">
        <input type="password" name="sandi" autocomplete="current-password" required>
        <button type="button" class="btn-icon sandi-lihat" aria-label="Tampilkan kata sandi" aria-pressed="false" data-en-label="Show password">
          <svg class="icon mata-buka" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 3c5.392 0 9.878 3.88 10.819 9-.94 5.12-5.427 9-10.82 9-5.391 0-9.877-3.88-10.818-9C2.12 6.88 6.608 3 12 3Zm0 16a9.005 9.005 0 0 0 8.777-7 9.005 9.005 0 0 0-17.554 0A9.005 9.005 0 0 0 12 19Zm0-2.5a4.5 4.5 0 1 1 0-9 4.5 4.5 0 0 1 0 9Zm0-2a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z"/></svg>
          <svg class="icon mata-tutup" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.882 19.297A10.95 10.95 0 0 1 12 21c-5.392 0-9.878-3.88-10.82-9a10.982 10.982 0 0 1 3.34-6.066L1.393 2.808l1.415-1.415 19.799 19.8-1.415 1.414-3.31-3.31ZM5.935 7.35A8.965 8.965 0 0 0 3.223 12a9.006 9.006 0 0 0 13.2 5.838l-2.027-2.028A4.5 4.5 0 0 1 8.19 9.604L5.935 7.35Zm6.979 6.978-3.242-3.242a2.5 2.5 0 0 0 3.24 3.24l.002.002Zm7.893 2.264-1.431-1.43a8.934 8.934 0 0 0 1.4-3.162A9.006 9.006 0 0 0 9.553 5.338L7.974 3.76C9.22 3.27 10.58 3 12 3c5.392 0 9.878 3.88 10.819 9a10.946 10.946 0 0 1-2.012 4.592Zm-9.084-9.084a4.5 4.5 0 0 1 4.769 4.769l-4.77-4.77Z"/></svg>
        </button>
      </span>
    </label>
    <div class="login-pmi-baris">
      <label><input type="checkbox" name="ingat"> Ingat saya</label>
      <a href="/lupa-sandi">Lupa kata sandi?</a>
    </div>
    <div class="cf-turnstile login-pmi-captcha" data-sitekey="SITE_KEY_ANDA" data-language="id" data-size="flexible"></div>
    <button type="submit" class="btn btn-primary">Masuk</button>
  </form>
</div>
```

```css
.login-pmi { display: flex; flex-direction: column; align-items: center; gap: var(--space-4); max-width: 360px; margin: 0 auto; padding: var(--space-6); background: var(--color-white); border: 1px solid var(--color-gray-200); border-radius: var(--radius-lg); }
/* ukuran penuh: file lengkap dengan bidang kosong, di atas minimum 166px */
.login-pmi-logo { display: block; width: 200px; height: auto; }
.login-pmi-judul { margin: 0; font-size: var(--text-lg); color: var(--color-navy); }
.login-pmi-form { display: flex; flex-direction: column; gap: var(--space-3); width: 100%; }
.login-pmi-form .btn { width: 100%; }
/* tombol mata di dalam isian kata sandi */
.sandi { position: relative; display: block; }
.sandi input { padding-right: 48px; }
.sandi-lihat { position: absolute; top: 4px; right: 4px; }
.sandi-lihat .mata-tutup, .sandi-lihat[aria-pressed="true"] .mata-buka { display: none; }
.sandi-lihat[aria-pressed="true"] .mata-tutup { display: block; }
.login-pmi-baris { display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: var(--space-2); font-size: var(--text-base); }
.login-pmi-baris label { display: inline-flex; align-items: center; gap: var(--space-2); color: var(--color-gray-600); cursor: pointer; }
/* tempat widget Turnstile (65px); sebelum skripnya termuat, kotak garis putus-putus menandai tempatnya */
.login-pmi-captcha { min-height: 65px; }
.login-pmi-captcha:empty { display: flex; align-items: center; justify-content: center; border: 1px dashed var(--color-gray-300); border-radius: var(--radius-sm); font-size: var(--text-xs); color: var(--color-gray-500); }
.login-pmi-captcha:empty::before { content: 'Cloudflare Turnstile'; }
```

```js
// Tombol mata: tampilkan atau sembunyikan kata sandi; label tetap, statusnya lewat aria-pressed
for (const tombol of document.querySelectorAll('.sandi-lihat')) {
  tombol.addEventListener('click', () => {
    const isian = tombol.previousElementSibling;
    const lihat = isian.type === 'password';
    isian.type = lihat ? 'text' : 'password';
    tombol.setAttribute('aria-pressed', String(lihat));
  });
}
```

```text
<!-- di <head> halaman login: skrip widget Cloudflare Turnstile -->
<script src="https://challenges.cloudflare.com/turnstile/v0/api.js" async defer></script>

# di server, sebelum memeriksa kata sandi:
POST https://challenges.cloudflare.com/turnstile/v0/siteverify
  secret   = TURNSTILE_SECRET (dari variabel lingkungan, jangan di repo)
  response = isian cf-turnstile-response dari form
Tolak login kalau hasilnya tidak "success": true.
```

### Unggah file

- Selalu tulis jenis file dan ukuran maksimal di dalam kotak.
- Setelah file dipilih, tampilkan nama file. Kalau file ditolak, tulis alasannya dengan `.field-error` di bawah kotak.
- Periksa jenis dan ukuran file lagi di server; `accept` hanya membantu pengguna memilih.

```html
<label class="unggah">
  <input type="file" accept=".pdf,.jpg,.png" multiple>
  <svg class="icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M3 19h18v2H3v-2ZM13 5.828V17h-2V5.828L4.929 11.9l-1.414-1.414L12 2l8.485 8.485-1.414 1.414L13 5.83v-.002Z"/></svg>
  <span class="unggah-judul">Pilih file atau tarik ke sini</span>
  <span class="unggah-ket">PDF, JPG, atau PNG, maksimal 5 MB</span>
</label>
```

```css
/* input menutupi seluruh kotak, jadi klik dan tarik-lepas file bekerja tanpa JS */
.unggah { position: relative; display: flex; flex-direction: column; align-items: center; gap: var(--space-1); padding: var(--space-6) var(--space-4); border: 1px dashed var(--color-gray-400); border-radius: var(--radius-md); background: var(--color-white); text-align: center; }
.unggah:hover { border-color: var(--color-navy); background: var(--color-gray-50); }
.unggah:focus-within { outline: 2px solid var(--color-red); outline-offset: 3px; }
.unggah input { position: absolute; inset: 0; opacity: 0; cursor: pointer; }
.unggah .icon { width: 28px; height: 28px; margin-bottom: var(--space-2); color: var(--color-gray-500); }
.unggah-judul { font-size: var(--text-lg); font-weight: 600; color: var(--color-navy); }
.unggah-ket { font-size: var(--text-base); color: var(--color-gray-500); }
```

## 22. Pilihan jawaban

Untuk kuis, opsi tunggal, atau pilihan paket. Setelah dijawab, semua tombol dinonaktifkan lalu diberi kelas status.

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
.question small { display: block; margin-bottom: var(--space-1); font-variant-numeric: tabular-nums; font-size: var(--text-xs); font-weight: 500; color: var(--color-gray-500); }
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
.key { flex-shrink: 0; width: 26px; height: 26px; display: inline-flex; align-items: center; justify-content: center; border-radius: var(--radius-sm); background: var(--color-gray-100); font-variant-numeric: tabular-nums; font-size: var(--text-xs); font-weight: 600; color: var(--color-gray-500); }
.option-mark { margin-left: auto; font-size: var(--text-base); font-weight: 600; color: var(--color-navy); white-space: nowrap; }
.option.is-correct, .option.is-correct:hover { border-color: var(--color-green); background: var(--color-green-soft); color: var(--color-navy); }
.option.is-correct .key { background: var(--color-green); color: var(--color-on-status); }
.option.is-wrong, .option.is-wrong:hover { border-color: var(--color-danger); background: var(--color-danger-soft); }
.option.is-wrong .key { background: var(--color-danger); color: var(--color-on-status); }
```

## 23. Pesan dan hasil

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

### Halaman galat

- Contoh lengkapnya ada di [404.html](404.html), satu file HTML tanpa library luar. GitHub Pages memakainya sebagai halaman galat situs ini; salin file itu untuk project lain dan sesuaikan alamat logo dan tombol beranda.
- Halaman galat boleh memakai pemandangan penuh: posko PMI di malam hari dengan tenda komando, kendaraan PMI, relawan yang melambai di bawah bendera, dan warung di tepi jalan. Pemandangan memakai palet IFRC yang tetap, jadi sama di tema terang dan gelap.
- Kartu pesan diletakkan di pojok kiri atas di desktop supaya pemandangan terlihat penuh, dan di atas tengah di ponsel. Logo PMI horizontal tetap di atas pita putih.
- Boleh ada mini game ringan supaya pengguna tidak langsung pergi: truk PMI menangkap dus bantuan berparasut yang dijatuhkan helikopter. Dus yang jatuh ke tanah mengurangi satu nyawa. Game baru berjalan setelah pengguna menekan "Mainkan game". Musik latar menyala saat halaman dibuka, atau di klik pertama kalau browser memblokirnya. Volumenya pelan dan selalu ada tombol untuk mematikannya; pilihannya disimpan di `localStorage`.
- Game hanya hiasan: pesan galat dan tombol kembali tetap terlihat tanpa harus main, dan skor terbaik cukup disimpan di `localStorage`. Dengan `prefers-reduced-motion`, awan, satelit, bendera, dan relawan diam.
- Logo di kendaraan dan posko boleh dipotong bidang kosongnya karena dianggap stiker di badan putih. Logo sendiri tidak boleh dianimasikan, dibuat "rusak", atau dimiringkan sebagai lelucon halaman galat.
- Tulis satu kalimat penjelasan dan satu tombol kembali ke beranda.

```html
<iframe class="contoh-galat" src="404.html" title="Contoh halaman galat 404 PMI" loading="lazy"></iframe>
```

```css
.contoh-galat { display: block; width: 100%; height: 560px; border: 0; border-radius: var(--radius-lg); }
```

### Halaman kosong

- Pakai saat daftar, tabel, atau halaman belum berisi data. Untuk hasil pencarian kosong, pakai `.search-empty` di komponen Pencarian.
- Isi: satu ikon garis abu-abu, judul yang menyebut apa yang belum ada, satu kalimat penjelasan, dan satu tombol untuk membuat data pertama. Tanpa tombol kalau pengguna tidak boleh membuat data.
- Jangan memakai logo PMI sebagai ilustrasi halaman kosong.

```html
<div class="kosong">
  <svg class="icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M4 3h11l5 5v13H4V3ZM14 3v6h6M8 13h8M8 17h8"/></g></svg>
  <h3 class="kosong-judul">Belum ada laporan</h3>
  <p class="kosong-teks">Laporan kegiatan yang Anda buat akan tampil di sini.</p>
  <a href="/laporan/baru" class="btn btn-primary">Buat laporan</a>
</div>
```

```css
.kosong { display: flex; flex-direction: column; align-items: center; gap: var(--space-2); padding: var(--space-6) var(--space-4); border: 1px dashed var(--color-gray-300); border-radius: var(--radius-md); text-align: center; }
.kosong .icon { width: 40px; height: 40px; margin-bottom: var(--space-2); color: var(--color-gray-400); }
.kosong-judul { margin: 0; font-size: var(--text-lg); color: var(--color-navy); }
.kosong-teks { max-width: 36ch; text-wrap: balance; margin: 0 0 var(--space-3); font-size: var(--text-base); color: var(--color-gray-500); }
```

### Dialog konfirmasi

- Pakai hanya untuk tindakan yang sulit dibatalkan, misalnya hapus data atau keluar tanpa menyimpan. Untuk informasi biasa, pakai pesan atau notifikasi singkat.
- Judul berupa pertanyaan yang menyebut tindakannya. Label tombol menyebut tindakan ("Hapus"), bukan "Ya" atau "OK".
- Buka dengan `showModal()`. Tombol Esc dan `method="dialog"` menutupnya tanpa JS tambahan. Untuk tindakan merusak, fokus awal di tombol Batal.

```html
<dialog class="dialog" open>
  <h2 class="dialog-judul">Hapus laporan ini?</h2>
  <p>Laporan "Donor darah Maret" akan dihapus dan tidak bisa dikembalikan.</p>
  <form method="dialog" class="dialog-aksi">
    <button class="btn btn-ghost" value="batal" autofocus>Batal</button>
    <button class="btn btn-ghost btn-bahaya" value="hapus">Hapus</button>
  </form>
</dialog>
```

```css
.dialog { width: min(calc(100% - var(--space-8)), 420px); padding: var(--space-6); border: 0; border-radius: var(--radius-lg); background: var(--color-white); color: var(--color-gray-700); box-shadow: var(--shadow-lg); }
/* di project dibuka dengan showModal(); tanpa modal (seperti di demo) dialog ikut alur halaman */
.dialog:not(:modal) { position: static; margin: 0 auto; }
.dialog::backdrop { background: rgba(12, 10, 9, 0.5); }
.dialog-judul { margin: 0 0 var(--space-2); font-size: var(--text-xl); color: var(--color-navy); }
.dialog p { margin: 0; font-size: var(--text-lg); line-height: 1.6; }
.dialog-aksi { display: flex; justify-content: flex-end; flex-wrap: wrap; gap: var(--space-3); margin-top: var(--space-6); }
.btn-ghost.btn-bahaya { color: var(--color-danger); }
```

### Notifikasi singkat

- Pakai untuk memberi tahu hasil tindakan yang berhasil, misalnya "Laporan tersimpan." Kesalahan isian tetap ditulis di dekat isiannya, bukan di notifikasi.
- Satu notifikasi dalam satu waktu. Hilang sendiri setelah 5 detik, dan berhenti menghitung saat kursor atau fokus ada di atasnya.
- Wadah `.toast-wadah` dengan `role="status"` sudah ada di halaman sebelum pesannya dimasukkan, supaya pembaca layar membacakannya.

```html
<div class="toast" role="status">
  <svg class="icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="m10 15.171 9.192-9.192 1.415 1.414L10 18l-6.364-6.364 1.414-1.414 4.95 4.95Z"/></svg>
  <span>Laporan tersimpan.</span>
  <button type="button" class="toast-aksi">Urungkan</button>
</div>
```

```css
.toast { display: inline-flex; align-items: center; gap: var(--space-3); max-width: 100%; padding: var(--space-3) var(--space-4); border-radius: var(--radius-md); background: var(--color-navy); font-size: var(--text-base); color: var(--color-white); box-shadow: var(--shadow-lg); }
.toast .icon { flex-shrink: 0; width: 20px; height: 20px; }
.toast-aksi { margin-left: var(--space-2); padding: 0; border: 0; background: none; font: inherit; font-weight: 600; color: inherit; text-decoration: underline; text-underline-offset: 3px; cursor: pointer; }
/* wadah tetap di halaman: bawah tengah di ponsel, bawah kanan di layar lebar */
.toast-wadah { position: fixed; inset: auto var(--space-4) var(--space-4); z-index: 50; display: flex; justify-content: center; pointer-events: none; }
.toast-wadah .toast { pointer-events: auto; }
@media (min-width: 769px) { .toast-wadah { justify-content: flex-end; } }
```

### Status memuat

- Kerangka abu-abu (skeleton) untuk isi yang bentuknya sudah diketahui, seperti kartu, daftar, dan tabel. Spinner untuk tindakan singkat yang bentuk hasilnya belum diketahui.
- Tampilkan hanya kalau memuat lebih dari sekitar 300ms, supaya layar tidak berkedip.
- Tombol yang sedang memproses dinonaktifkan dan teksnya berganti, misalnya "Menyimpan…". Pasang `aria-busy="true"` pada wadah yang sedang dimuat.

```html
<div class="stack">
  <p class="memuat" role="status"><span class="spinner" aria-hidden="true"></span>Memuat data…</p>
  <div class="skeleton-kartu" aria-hidden="true">
    <span class="skeleton" style="width: 40%"></span>
    <span class="skeleton"></span>
    <span class="skeleton" style="width: 75%"></span>
  </div>
</div>
```

```css
.memuat { display: flex; align-items: center; gap: var(--space-3); margin: 0; font-size: var(--text-base); color: var(--color-gray-500); }
.spinner { flex-shrink: 0; width: 20px; height: 20px; border: 2px solid var(--color-gray-200); border-top-color: var(--color-navy); border-radius: var(--radius-full); animation: spinner-putar 0.8s linear infinite; }
@keyframes spinner-putar { to { rotate: 360deg; } }
.skeleton-kartu { display: flex; flex-direction: column; gap: var(--space-3); padding: var(--space-6); border: 1px solid var(--color-gray-200); border-radius: var(--radius-lg); background: var(--color-white); }
.skeleton { display: block; height: 12px; border-radius: var(--radius-sm); background: var(--color-gray-100); animation: skeleton-denyut 1.5s ease-in-out infinite; }
@keyframes skeleton-denyut { 50% { opacity: 0.5; } }
```

## 24. Ikon: cara pakai

Daftar lengkap semua ikon, dengan pencarian dan filter, ada di Pustaka → [Semua ikon](demo.html#semua-ikon) pada demo. Bagian ini menjelaskan cara memakainya.

Ambil dari folder [`icon/`](icon), jangan menggambar ikon baru kalau yang cocok sudah ada. Isinya empat folder besar menurut sumbernya: `go-ifrc/` (antarmuka, go-icons), `sims-ifrc/` (layanan kemanusiaan, ikon resmi IFRC), `pmi/` (layanan PMI buatan panduan ini, gaya sama dengan `sims-ifrc/`), dan `ui/` (antarmuka dan DevOps buatan panduan ini, gaya sama dengan `go-ifrc/`). Pilih kategorinya, atau cari lewat nama filenya (bahasa Inggris), misalnya `flood`, `water`, `download`.

```html
<div class="ikon-contoh">
  <figure>
    <div class="ikon-layar">
      <button type="button" class="btn btn-primary">
        <svg class="icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="m18.031 16.617 4.283 4.282-1.415 1.415-4.282-4.283A8.96 8.96 0 0 1 11 20c-4.968 0-9-4.032-9-9s4.032-9 9-9 9 4.032 9 9a8.96 8.96 0 0 1-1.969 5.617Zm-2.006-.742A6.977 6.977 0 0 0 18 11c0-3.868-3.133-7-7-7-3.868 0-7 3.132-7 7 0 3.867 3.132 7 7 7a6.977 6.977 0 0 0 4.875-1.975l.15-.15Z"/></svg>
        Cari lokasi
      </button>
    </div>
    <figcaption><strong>Tombol dan menu, 18px</strong><code>go-ifrc/</code> <code>ui/</code></figcaption>
  </figure>
  <figure>
    <div class="ikon-layar">
      <span class="ikon-penanda"><svg viewBox="0 0 56 56" fill="currentColor" aria-hidden="true"><g transform="translate(4.2 1.9) scale(.87)"><path d="M4 14v37a1 1 0 0 0 1 1h44.2a1 1 0 0 0 .63-1.77Z"/><g transform="translate(26 32) rotate(39.3)"><path d="M-9-3.5v-11.5L0-23l9 8v11.5Z"/><circle cx="-19" cy="-8" r="4.5"/><circle cx="17.5" cy="-7.5" r="4"/><circle cx="16" cy="-18" r="2.8"/></g></g></svg></span>
      Longsor, 3 lokasi
    </div>
    <figcaption><strong>Penanda peta dan legenda, 20px</strong><code>go-ifrc/humanitarian/</code> <code>ui/humanitarian/</code></figcaption>
  </figure>
  <figure>
    <div class="ikon-layar">
      <div class="card card-topic">
        <span class="icon-ifrc" style="--icon:url('/icon/sims-ifrc/disasters/black/IFRC-icons-black_Floods.svg')" aria-hidden="true"></span>
        <div><h3>Banjir</h3><p>Panduan siaga dan evakuasi.</p></div>
      </div>
    </div>
    <figcaption><strong>Kartu topik, 40px</strong><code>sims-ifrc/…/black/</code> <code>pmi/…/black/</code></figcaption>
  </figure>
  <figure>
    <div class="ikon-layar">
      <img class="icon-colour ikon-besar only-light" src="/icon/pmi/relief/colour/PMI-icons-colour_Family-kit.svg" alt="">
      <span class="icon-ifrc ikon-besar only-dark" style="--icon:url('/icon/pmi/relief/black/PMI-icons-black_Family-kit.svg')" aria-hidden="true"></span>
    </div>
    <figcaption><strong>Ilustrasi dua warna, 80px</strong><code>…/colour/</code>, di mode gelap <code>…/black/</code></figcaption>
  </figure>
</div>
```

```css
.icon-ifrc, .icon-colour { display: inline-block; width: 40px; height: 40px; flex-shrink: 0; }
.icon-ifrc { color: var(--color-navy); background-color: currentColor; -webkit-mask: var(--icon) center / contain no-repeat; mask: var(--icon) center / contain no-repeat; }
.ikon-besar { width: 80px; height: 80px; }
.ikon-penanda { display: grid; place-items: center; width: 36px; height: 36px; flex-shrink: 0; border: 3px solid var(--color-red); border-radius: var(--radius-full); background: var(--color-white); color: var(--color-red); }
.ikon-penanda svg { width: 20px; height: 20px; }
/* susunan contoh di panduan ini */
.ikon-contoh { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 340px), 1fr)); gap: var(--space-6); }
.ikon-contoh figure { margin: 0; min-width: 0; }
.ikon-layar { display: flex; align-items: center; justify-content: center; gap: var(--space-3); min-height: 160px; padding: var(--space-4); border-radius: var(--radius-md); background: var(--color-gray-50); color: var(--color-gray-700); }
.ikon-contoh figcaption { margin-top: var(--space-3); font-size: var(--text-base); color: var(--color-gray-500); }
.ikon-contoh figcaption strong { display: block; font-weight: 600; color: var(--color-navy); }
.ikon-contoh figcaption code { font-family: var(--font-mono); font-size: var(--text-xs); }
```

| Letak file | Untuk | Cara pakai |
|---|---|---|
| `icon/go-ifrc/<kategori>/`, `icon/ui/<kategori>/` | Ikon kecil, biasanya 18–20px: tombol, menu, status. Untuk 24–32px tetap pakai ikon ini dan ubah lebar serta tingginya. Pilih akhiran `-line`; `-fill` hanya untuk keadaan aktif. Ikon padat di `go-ifrc/humanitarian/` juga hanya untuk ukuran kecil | Tempel isi SVG langsung, tambahkan `class="icon"`. Di React boleh memakai paket `@ifrc-go/icons`, kecuali untuk ikon di `icon/ui/` |
| `icon/sims-ifrc/<kategori>/black/`, `icon/pmi/<kategori>/black/` | Ikon topik kemanusiaan 40px ke atas: kartu, bencana, layanan | Kelas `icon-ifrc`; warnanya mengikuti `color` dan mode gelap |
| `.../<kategori>/colour/` | Ilustrasi dua warna, paling banyak satu kelompok per halaman | `<img>` di mode terang, `icon-ifrc` di mode gelap |
| `.../<kategori>/white/` | Di luar web, misalnya slide berlatar gelap | Di web pakai `icon-ifrc` |

Di dalam `black/`, `colour/`, dan `white/`, awalan `IFRC-icons-` adalah ikon IFRC dan `PMI-icons-` (di `icon/pmi/`) adalah tambahan untuk layanan PMI; `additional-icons_` adalah tambahan IFRC yang hanya ada di `colour/`. Untuk rilis aplikasi pakai `ui/devops/rocket-line` dan untuk pemantauan sistem `ui/devops/pulse-line`; `go-ifrc/humanitarian/deploy` bergambar orang berangkat tugas.

| Kategori | Isi |
|---|---|
| **`go-ifrc/`, `ui/`** | |
| `navigation/`, `actions/`, `status/` | Panah dan menu; tambah, ubah, hapus, cari, unduh; peringatan, centang, notifikasi |
| `forms/`, `layout/`, `settings/`, `files/` | Checkbox dan kalender; tabel dan dashboard; pengaturan; file, folder, gambar |
| `account-security/`, `design/`, `media/`, `devops/` | Login, pengguna, kunci; alat gambar dan mode terang/gelap; play, pause, volume, video; server, database, git, pipeline, backup, firewall |
| `charts/`, `devices/` | Grafik batang, garis, lingkaran; laptop, ponsel, wifi, QR code |
| `communication/` | Telepon, email, media sosial |
| `humanitarian/` | Versi kecil dan padat untuk topik kemanusiaan: label peta, menu, filter. Jangan dicampur dengan ikon bergaya IFRC |
| **`sims-ifrc/`, `pmi/`** | |
| `disasters/`, `environment/` | Jenis bencana dan siklus bencana, dari pencegahan, kesiapsiagaan, tanggap darurat, sampai rehabilitasi dan rekonstruksi; polusi dan lingkungan |
| `health/`, `relief/` | Kesehatan, donor darah, dan promosi kebersihan; paket bantuan, pangan, air, hunian |
| `people/`, `volunteers/`, `transport/`, `equipment/` | Kelompok orang, perlindungan, martabat, dan RFL; relawan dan pelatihan; kendaraan dan logistik; peralatan lapangan |
| `communication/`, `operations/`, `finance/` | Wawancara, pengeras suara, siaran pers, pelibatan masyarakat; rencana, analisis, koordinasi; dana dan donasi |
| `principles/`, `movement/` | Tujuh prinsip dasar; Perhimpunan Nasional, wilayah, lambang, diseminasi |

Padanan layanan PMI dan Gerakan. Semua ada dalam `black/`, `colour/`, dan `white/`; nama yang diawali `*` adalah ikon IFRC, sisanya `PMI-icons-` di `icon/pmi/`.

| Layanan | Ikon |
|---|---|
| Tujuh prinsip dasar | `principles/Seven-fundamental-principles`, `principles/*Humanity`, `principles/*Impartiality`, `principles/*Neutrality`, `principles/*Independence`, `principles/*Voluntary-service`, `principles/*Unity`, `principles/*Universality`, dan versi kedua: `principles/Humanity-v2`, `principles/Impartiality-v2`, `principles/Neutrality-v2`, `principles/Independence-v2`, `principles/Voluntary-service-v2`, `principles/Unity-v2`, `principles/Universality-v2`. Bawaannya versi IFRC (`*`); pakai `-v2` kalau ikon di sekitarnya berisian merah. Jangan mencampur keduanya dalam satu tampilan |
| Pengembangan PMR dan relawan, pelatihan | `volunteers/Youth-and-volunteer-development`, `volunteers/Training`, `volunteers/Youth-volunteer-PMR`, `volunteers/Volunteer-corps-KSR`, `volunteers/Skilled-volunteer-TSR`, `volunteers/Community-action-team-SIBAT`, `volunteers/PMR-Mula`, `volunteers/PMR-Madya`, `volunteers/PMR-Wira` |
| Kegiatan dan kelengkapan organisasi | `volunteers/Jumbara`, `volunteers/Temu-Karya`, `volunteers/Member-card`, `volunteers/Certificate`, `volunteers/Uniform`, `movement/General-assembly`, `movement/Headquarters`, `finance/Fundraising-month` |
| Diseminasi, humas, umpan balik masyarakat | `movement/Dissemination`, `communication/Public-relations`, `communication/Community-feedback` |
| Pelayanan darah/UDD | `health/Blood-center`, `health/Blood-stock`, `health/Blood-type`, `health/*Blood-donation`, `transport/Blood-mobile-unit` |
| Golongan dan proses donor darah | `health/Blood-type-B`, `health/Blood-type-AB`, `health/Blood-type-O`, `health/Blood-rhesus`, `health/Platelets-and-plasma`, `health/Apheresis`, `health/Hemoglobin-check`, `health/Donor-chair`, `health/Blood-cooler-box`, `health/Donor-card` |
| Pelayanan kesehatan, rumah sakit, wabah | `health/Health-service`, `health/Hospital`, `health/Epidemic-preparedness`, `health/Dengue`, `health/Diarrhoea-cholera`, `health/Rabies` |
| Kesehatan masyarakat dan alat bantu | `health/Maternal-child-health`, `health/Nutrition`, `health/Elderly-home-care`, `health/Wheelchair`, `health/Oxygen-cylinder` |
| WASH dan promosi kebersihan | `relief/*Water-and-sanitation-WASH`, `health/Hygiene-promotion` |
| Barang bantuan | `relief/Hygiene-kit`, `relief/Family-kit`, `relief/Baby-kit`, `relief/School-kit`, `relief/Kitchen-set`, `relief/Tarpaulin`, `relief/Jerrycan`, `relief/Mosquito-net`, `relief/Sleeping-mat`, `relief/Foldable-jerrycan`, `relief/Floor-mat` |
| Sandang dan perlengkapan diri | `relief/Clothing`, `relief/Underwear`, `relief/Sarong`, `relief/Towel`, `relief/Footwear`, `relief/Holy-book`, `relief/Face-mask`, `relief/Diapers`, `relief/School-bag` |
| Bantuan pangan | `relief/Food-package`, `relief/Rice`, `relief/Instant-noodles`, `relief/Biscuits`, `relief/Salted-eggs`, `relief/Shredded-meat-abon`, `relief/Canned-food`, `relief/Cooking-oil`, `relief/Ready-to-eat-meal`, `relief/Infant-formula` |
| Perlengkapan rumah tangga | `relief/Folding-bed`, `relief/Gas-stove`, `relief/Bucket`, `relief/Water-filter`, `relief/Solar-lamp`, `relief/Portable-radio` |
| Alat kebersihan | `relief/Cleaning-kit`, `relief/Broom-and-mop`, `relief/Brush-and-dustpan`, `relief/Floor-squeegee`, `relief/Disinfectant-liquid` |
| Perbaikan rumah dan mata pencaharian | `relief/Shelter-tool-kit`, `relief/Roofing-sheet`, `relief/Plywood`, `relief/Cement`, `relief/Nails`, `relief/Paint`, `relief/Seedlings`, `relief/Fertilizer`, `finance/Voucher` |
| Relief, RFL, shelter, dapur umum | `relief/Relief-distribution`, `people/Restoring-family-links`, `people/I-am-safe`, `people/I-am-searching`, `relief/*Shelter`, `relief/Family-tent`, `relief/Public-kitchen` |
| Dukungan psikososial (PSP) | `health/*PSS-psychosocial-support`, `health/Trauma-healing` |
| IM, posko, EOC (pusat operasi darurat), pusat data dan informasi | `operations/Information-management`, `operations/Command-post`, `operations/Emergency-operations-center`, `operations/Data-information-center` |
| Logistik, asesmen, pemetaan | `transport/*Logistics`, `operations/Warehouse`, `operations/Assessment`, `operations/Mapping` |
| Mobil | `transport/Double-cabin-pickup`, `transport/Water-tanker`, `transport/Relief-truck`, `transport/Tracked-vehicle-Hagglunds`, `transport/Mobile-kitchen`, `transport/Mobile-clinic` |
| Alat berat dan angkut | `transport/Excavator`, `transport/Forklift`, `transport/Trailer` |
| Ambulans darurat, transportasi, jenazah | `transport/Ambulance`, `transport/Patient-transport-ambulance`, `transport/Hearse` |
| Motor, motor roda tiga, perahu | `transport/Scooter`, `transport/Motorcycle`, `transport/Cargo-tricycle`, `transport/Rescue-boat` |
| Peralatan | `equipment/Water-pump`, `equipment/Water-treatment`, `equipment/Generator`, `equipment/Handheld-radio`, `equipment/Disinfectant-sprayer`, `equipment/Emergency-go-bag`, `equipment/Mud-pump`, `equipment/High-pressure-washer`, `equipment/Fogging-machine`, `equipment/Water-bladder`, `equipment/Tap-stand`, `equipment/Water-hose` |
| Alat kerja | `equipment/Hand-saw`, `equipment/Hammer`, `equipment/Hoe-and-shovel`, `equipment/Wheelbarrow`, `equipment/Tin-snips`, `equipment/Measuring-tape`, `equipment/Axe`, `equipment/Crowbar`, `equipment/Ladder`, `equipment/Toolbox` |
| Alat pelindung diri | `equipment/Safety-gloves`, `equipment/Safety-boots`, `equipment/Safety-goggles`, `equipment/Hazmat-suit` |
| Listrik dan komunikasi | `equipment/Floodlight`, `equipment/Solar-panel`, `equipment/Cable-reel`, `equipment/Satellite-phone`, `equipment/Satellite-internet`, `equipment/Starlink`, `equipment/Radio-tower`, `equipment/GPS-device`, `equipment/Drone` |
| Sarana lapangan | `equipment/Platoon-tent`, `equipment/Field-kitchen-unit`, `equipment/Portable-toilet`, `equipment/Folding-table-and-chair` |
| Alat medis lapangan | `equipment/Spinal-board`, `equipment/Neck-collar`, `equipment/Splint`, `equipment/AED`, `equipment/Blood-pressure-monitor`, `equipment/Infrared-thermometer`, `equipment/Body-bag` |
| Pencarian dan penyelamatan | `equipment/Life-jacket`, `equipment/Rescue-rope`, `equipment/Chainsaw`, `equipment/Safety-helmet`, `equipment/Flashlight`, `equipment/Safety-harness`, `equipment/Carabiner`, `equipment/Hydraulic-cutter`, `equipment/Fire-extinguisher`, `equipment/Paddle`, `equipment/Outboard-motor`, `equipment/Diving-gear` |
| Prabencana | `disasters/Mitigation`, `disasters/*Disaster-Preparedness`, `disasters/Early-warning-system`, `disasters/Anticipatory-action`, `disasters/Risk-awareness`, `environment/Tree-planting` |
| Jenis bencana tambahan | `disasters/Coastal-erosion`, `disasters/Flash-flood`, `disasters/Liquefaction`, `disasters/Settlement-fire`, `disasters/Transport-accident`, `disasters/Civil-unrest`, `disasters/Technological-failure`, `disasters/Landslide`, `disasters/Tsunami`, `disasters/Fallen-tree`, `disasters/Drowning`, `disasters/Industrial-accident`, `disasters/Terror-attack`, `disasters/Sabotage` |
| Saat bencana | `disasters/Victim-evacuation`, `health/*First-aid-CPR`, `relief/*Tent`, `relief/*Water-tank` |
| Pascabencana | `disasters/Public-facility-rehabilitation`, `disasters/Housing-reconstruction`, `disasters/Reconstruction`, `disasters/New-start`, `disasters/*Early-recovery`, `relief/*Livelihoods` |
| Perlindungan dan layanan ICRC | `people/Safeguarding`, `people/Detention-visit`, `disasters/Weapon-contamination`, `movement/International-humanitarian-law`, `health/Physical-rehabilitation`, `health/Dead-body-management` |

- Salin hanya file ikon yang dipakai ke project tujuan, lalu sesuaikan `/icon/...` dengan alamat folder aset di sana. Tulis dari akar situs.
- `icon-ifrc` memerlukan server web. Kalau HTML dibuka langsung dari disk (`file://`), browser memblokir mask dan ikonnya tidak tampil.
- Jangan menempelkan isi SVG berawalan `IFRC-icons-` atau `additional-icons_` ke HTML. Nama kelas di dalamnya (`.st0`, `.st1`) sama di semua file, sehingga warnanya saling menimpa.
- Ikon di `icon/pmi/` dibuat untuk panduan ini, bukan ikon resmi IFRC atau PMI. Ubah gambarnya di `build-icons.mjs`, lalu jalankan `node build-icons.mjs`; jangan mengedit SVG-nya langsung. Aturan menambah ikon ada di [`CONTRIBUTING.md`](https://github.com/indrautomoputra/rc-style-guide/blob/main/CONTRIBUTING.md).
- `icon/ui/humanitarian/` berisi ikon padat untuk jenis bencana yang belum ada di `go-ifrc/humanitarian/`: `landslide`, `tsunami`, `coastal-erosion`, `fallen-tree`, `drowning`, `industrial-accident`, `civil-unrest`, `terror-attack`, `sabotage`, `flash-flood`, `liquefaction`, `settlement-fire`, `transport-accident`, `technological-failure`, `weapon-contamination`. Pakai untuk ukuran kecil (penanda peta, legenda, label), boleh berdampingan dengan ikon `go-ifrc/humanitarian/` karena gayanya sama. Ikon ini buatan panduan ini, bukan ikon resmi IFRC atau PMI; ubah gambarnya di objek `padat` pada `build-icons.mjs`.
- Jangan memakai lambang palang merah, bulan sabit merah, atau logo IFRC sebagai ikon medis, hiasan, atau identitas project lain. Lambang itu dilindungi hukum.
- Ikon yang memuat lambang itu: `sims-ifrc/movement/*Red-Cross-NS`, `sims-ifrc/movement/*Red-Crescent-NS`, `sims-ifrc/principles/*Independence`, serta `appeals`, `appeals-two`, `dref`, `sims`, dan `red-cross-national-society` di `go-ifrc/humanitarian/`. Pakai hanya untuk menyebut Gerakan atau Perhimpunan Nasional. `go-main` adalah logo IFRC GO, jadi hanya untuk menautkan ke sana.
- Ikon medis yang memuat tanda tambah (`clinic`, `evac`, `emergency-response-unit`, `healthadvice`, `case-management`, `recovery` di `go-ifrc/humanitarian/`) jangan diberi warna merah di atas latar putih, karena akan menyerupai lambang palang merah.
- Ikon di `icon/go-ifrc/` berasal dari [IFRCGo/go-icons](https://github.com/IFRCGo/go-icons) versi 2.0.2 (commit `7e43947`), lisensi MIT. Sertakan [`LICENSE-go-icons`](icon/LICENSE-go-icons) kalau menyalinnya. Ikon berawalan `IFRC-icons-` dan `additional-icons_` tidak menyertakan lisensi; pastikan izinnya sebelum dipakai di luar IFRC/PMI.

## 25. Logo

Aturan logo PMI dan IFRC untuk layar. Bagian ini boleh dikirim ke mitra atau donor yang memasang logo PMI. Ini ringkasan, bukan pedoman resmi: yang berlaku tetap Pedoman Penggunaan Identitas Organisasi PMI (SK Pengurus Pusat PMI Nomor 010/KEP/PP-PMI/I/2024) dan [IFRC Brand System](https://brand.ifrc.org/ifrc-brand-system/basics/logo).

Kedua logo memuat lambang palang merah yang dilindungi UU Nomor 1 Tahun 2018 tentang Kepalangmerahan dan Konvensi Jenewa 1949. Pasang hanya di project milik PMI atau project resmi bersama PMI.

### Pilih logo

Pakai file dari folder [`logo/`](logo). Setiap file sudah berisi latar putih dan bidang kosong, jadi jangan dipotong (kecuali di header, lihat Pengecualian untuk layar), diwarnai ulang, atau dibuat ulang. Logo Utama PMI adalah pilihan pertama; Logo Inisial untuk ruang sempit atau tegak. Untuk foto profil, pakai file avatar di bawah.

```html
<div class="logo-grid">
  <figure class="logo-card">
    <div class="logo-card-preview"><img src="/logo/pmi/logo-pmi-horizontal.svg" alt="Palang Merah Indonesia"></div>
    <figcaption><strong>Logo Utama PMI</strong><small>Pilihan pertama · minimal 166px</small><a href="/logo/pmi/logo-pmi-horizontal.svg" download>Unduh SVG</a></figcaption>
  </figure>
  <figure class="logo-card">
    <div class="logo-card-preview"><img src="/logo/pmi/logo-pmi-vertical.svg" alt="PMI"></div>
    <figcaption><strong>Logo Inisial PMI</strong><small>Ruang sempit atau tegak · minimal 82px</small><a href="/logo/pmi/logo-pmi-vertical.svg" download>Unduh SVG</a></figcaption>
  </figure>
  <figure class="logo-card">
    <div class="logo-card-preview"><img src="/logo/ifrc/logo-ifrc-horizontal.svg" alt="IFRC"></div>
    <figcaption><strong>Logo IFRC mendatar</strong><small>Paket resmi IFRC 2024</small><a href="/logo/ifrc/logo-ifrc-horizontal.svg" download>Unduh SVG</a></figcaption>
  </figure>
  <figure class="logo-card">
    <div class="logo-card-preview"><img src="/logo/ifrc/logo-ifrc-square.svg" alt="IFRC"></div>
    <figcaption><strong>Logo IFRC persegi</strong><small>Paket resmi IFRC 2024</small><a href="/logo/ifrc/logo-ifrc-square.svg" download>Unduh SVG</a></figcaption>
  </figure>
</div>
```

```css
.logo-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 200px), 1fr)); gap: var(--space-4); }
.logo-card { display: flex; flex-direction: column; margin: 0; overflow: hidden; background: var(--color-white); border: 1px solid var(--color-gray-200); border-radius: var(--radius-lg); }
/* latar putih bagian dari logo, jadi logo tidak pernah diberi filter, bayangan, atau transparansi, juga di mode gelap */
.logo-card-preview { display: grid; place-items: center; height: 160px; padding: var(--space-4); background: #FFFFFF; border-bottom: 1px solid var(--color-gray-200); }
.logo-card-preview img { display: block; width: auto; height: auto; max-width: 100%; max-height: 128px; }
.logo-card figcaption { display: flex; flex-direction: column; gap: var(--space-1); padding: var(--space-4); }
.logo-card strong { font-size: var(--text-base); font-weight: 600; color: var(--color-navy); }
.logo-card small { font-size: var(--text-base); color: var(--color-gray-500); }
.logo-card a { margin-top: var(--space-2); font-size: var(--text-base); font-weight: 600; }
```

### Avatar

Untuk foto profil akun media sosial, aplikasi, dan avatar resmi: PMI memakai Logo Inisial, IFRC memakai logo persegi. File avatar berukuran persegi dengan latar putih, dan logonya tetap utuh walaupun dipotong lingkaran oleh platform. Avatar hanya untuk akun resmi; akun pribadi tidak boleh memakai logo PMI sebagai foto profil.

```html
<div class="logo-avatar-grid">
  <figure class="logo-avatar">
    <img src="/logo/pmi/avatar-pmi.svg" alt="PMI">
    <figcaption><strong>Avatar PMI</strong><small>Logo Inisial</small><a href="/logo/pmi/avatar-pmi.svg" download>Unduh SVG</a></figcaption>
  </figure>
  <figure class="logo-avatar">
    <img src="/logo/ifrc/avatar-ifrc.svg" alt="IFRC">
    <figcaption><strong>Avatar IFRC</strong><small>Logo persegi</small><a href="/logo/ifrc/avatar-ifrc.svg" download>Unduh SVG</a></figcaption>
  </figure>
</div>
```

```css
.logo-avatar-grid { display: flex; flex-wrap: wrap; gap: var(--space-8); }
.logo-avatar { display: flex; align-items: center; gap: var(--space-4); margin: 0; }
/* lingkaran putih juga di mode gelap; logo di file avatar sudah muat utuh di dalam lingkaran */
.logo-avatar img { display: block; width: 80px; height: 80px; border-radius: var(--radius-full); background: #FFFFFF; box-shadow: 0 0 0 1px var(--color-gray-200); }
.logo-avatar figcaption { display: flex; flex-direction: column; gap: var(--space-1); }
.logo-avatar strong { font-size: var(--text-base); font-weight: 600; color: var(--color-navy); }
.logo-avatar small { font-size: var(--text-base); color: var(--color-gray-500); }
.logo-avatar a { margin-top: var(--space-2); font-size: var(--text-base); font-weight: 600; }
```

### Elemen logo

Setiap logo terdiri dari tiga elemen yang tidak boleh dipisahkan atau diubah. Latar putih termasuk bagian logo, bukan hiasan. Wordmark IFRC hanya dalam bahasa Inggris.

```html
<div class="logo-elemen-grid">
  <figure class="logo-elemen">
    <div class="logo-elemen-logo">
      <span class="logo-elemen-label logo-elemen-atas" style="left:15.9%;width:26.6%">Logogram</span>
      <span class="logo-elemen-label logo-elemen-atas" style="left:47.8%;width:36.3%">Logotype</span>
      <img src="/logo/pmi/logo-pmi-horizontal.svg" alt="Palang Merah Indonesia">
      <span class="logo-elemen-label logo-elemen-bawah" style="left:0;width:100%">Latar putih</span>
    </div>
  </figure>
  <figure class="logo-elemen logo-elemen-tegak">
    <div class="logo-elemen-logo">
      <span class="logo-elemen-label logo-elemen-atas" style="left:27%;width:46%">Logogram</span>
      <img src="/logo/pmi/logo-pmi-vertical.svg" alt="PMI">
      <span class="logo-elemen-label logo-elemen-bawah" style="left:28.4%;width:43.8%">Logotype</span>
      <span class="logo-elemen-label logo-elemen-kanan" style="top:0;height:100%">Latar putih</span>
    </div>
  </figure>
  <figure class="logo-elemen">
    <div class="logo-elemen-logo">
      <span class="logo-elemen-label logo-elemen-atas" style="left:7.2%;width:29.8%">Lambang</span>
      <span class="logo-elemen-label logo-elemen-atas" style="left:42%;width:50.6%">Wordmark</span>
      <div class="logo-potong logo-potong-ifrc-h"><img src="/logo/ifrc/logo-ifrc-horizontal.svg" alt="IFRC"></div>
      <span class="logo-elemen-label logo-elemen-bawah" style="left:0;width:100%">Latar putih</span>
    </div>
  </figure>
  <figure class="logo-elemen logo-elemen-tegak">
    <div class="logo-elemen-logo">
      <span class="logo-elemen-label logo-elemen-atas" style="left:15.9%;width:67.4%">Lambang</span>
      <div class="logo-potong logo-potong-ifrc-p"><img src="/logo/ifrc/logo-ifrc-square.svg" alt="IFRC"></div>
      <span class="logo-elemen-label logo-elemen-bawah" style="left:15.9%;width:67.4%">Wordmark</span>
      <span class="logo-elemen-label logo-elemen-kanan" style="top:0;height:100%">Latar putih</span>
    </div>
  </figure>
</div>
```

```css
.logo-elemen-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 300px), 1fr)); gap: var(--space-4); }
.logo-elemen { display: grid; place-items: center; margin: 0; padding: 72px var(--space-6); background: var(--color-gray-50); border-radius: var(--radius-lg); }
.logo-elemen-logo { position: relative; width: 100%; max-width: 340px; }
.logo-elemen-tegak .logo-elemen-logo { max-width: 150px; margin-right: 88px; }
.logo-elemen-logo img { display: block; width: 100%; height: auto; }
/* diagram IFRC hanya menampilkan wadah putih, tanpa bidang kosong transparan di file */
.logo-potong { overflow: hidden; }
.logo-potong-ifrc-h { aspect-ratio: 652.43 / 193.44; }
.logo-potong-ifrc-h img { width: 129.04%; max-width: none; margin: -14.31% 0 0 -14.52%; }
.logo-potong-ifrc-p { aspect-ratio: 369.08 / 352.26; }
.logo-potong-ifrc-p img { width: 164.69%; max-width: none; margin: -32.62% 0 0 -32.34%; }
/* label dan garis kurung di luar logo; letak dan lebarnya diukur dari viewBox file resmi, diisi lewat style */
.logo-elemen-label { position: absolute; display: flex; flex-direction: column; align-items: center; gap: var(--space-1); font-size: var(--text-xs); font-weight: 600; line-height: 1.3; text-align: center; color: var(--color-gray-700); }
.logo-elemen-label::after { content: ''; align-self: stretch; height: 8px; border: 1px solid var(--color-gray-300); border-bottom: 0; }
.logo-elemen-atas { bottom: calc(100% + 6px); }
.logo-elemen-bawah { top: calc(100% + 6px); flex-direction: column-reverse; }
.logo-elemen-bawah::after { border: 1px solid var(--color-gray-300); border-top: 0; }
.logo-elemen-kanan { left: calc(100% + 6px); flex-direction: row-reverse; justify-content: flex-end; width: 80px; text-align: left; }
.logo-elemen-kanan::after { align-self: stretch; width: 8px; height: auto; border: 1px solid var(--color-gray-300); border-left: 0; }
```

### Bidang kosong

Aturan bidang kosong PMI dan IFRC berbeda.

- **PMI:** bidang kosong selebar palang merah pada logo, di keempat sisi. Pedoman menandainya dengan palang "+" abu-abu seukuran palang merah itu, yang menempel di sisi luar logo.
- **IFRC:** x adalah tinggi lambang. Wadah putih berjarak x/2 dari lambang dan tulisan, lalu bidang kosong berbentuk kotak selebar x di luar wadah putih, ditandai palang di setiap sudut.

Bidang kosong bersih dari tulisan, gambar, dan logo lain. File resmi sudah memuatnya, jadi jangan dipotong, kecuali di header (lihat Pengecualian untuk layar).

```html
<div class="logo-ruang-grid">
  <figure class="logo-ruang">
    <div class="logo-ruang-box"><img src="/logo/pmi/logo-pmi-horizontal.svg" alt="Palang Merah Indonesia"><svg viewBox="0 0 250.35 145.35" aria-hidden="true"><polygon points="131.25,13.26 144.51,13.26 144.51,26.53 131.25,26.53 131.25,39.79 117.99,39.79 117.99,26.53 104.72,26.53 104.72,13.26 117.99,13.26 117.99,0 131.25,0"/><polygon points="131.25,118.83 144.51,118.83 144.51,132.09 131.25,132.09 131.25,145.35 117.99,145.35 117.99,132.09 104.72,132.09 104.72,118.83 117.99,118.83 117.99,105.56 131.25,105.56"/><polygon points="26.53,66.04 39.79,66.04 39.79,79.31 26.53,79.31 26.53,92.57 13.26,92.57 13.26,79.31 0,79.31 0,66.04 13.26,66.04 13.26,52.78 26.53,52.78"/><polygon points="237.09,66.04 250.35,66.04 250.35,79.31 237.09,79.31 237.09,92.57 223.82,92.57 223.82,79.31 210.56,79.31 210.56,66.04 223.82,66.04 223.82,52.78 237.09,52.78"/></svg></div>
    <figcaption>PMI mendatar</figcaption>
  </figure>
  <figure class="logo-ruang logo-ruang-tegak">
    <div class="logo-ruang-box"><img src="/logo/pmi/logo-pmi-vertical.svg" alt="PMI"><svg viewBox="0 -0.05 146.29 184.08" aria-hidden="true"><polygon points="79.74,157.67 92.92,157.67 92.92,170.85 79.74,170.85 79.74,184.03 66.56,184.03 66.56,170.85 53.38,170.85 53.38,157.67 66.56,157.67 66.56,144.5 79.74,144.5"/><polygon points="133.11,85.4 146.29,85.4 146.29,98.58 133.11,98.58 133.11,111.76 119.93,111.76 119.93,98.58 106.75,98.58 106.75,85.4 119.93,85.4 119.93,72.22 133.11,72.22"/><polygon points="26.36,85.4 39.54,85.4 39.54,98.58 26.36,98.58 26.36,111.76 13.18,111.76 13.18,98.58 0,98.58 0,85.4 13.18,85.4 13.18,72.22 26.36,72.22"/><polygon points="79.74,13.13 92.92,13.13 92.92,26.31 79.74,26.31 79.74,39.49 66.56,39.49 66.56,26.31 53.38,26.31 53.38,13.13 66.56,13.13 66.56,-0.05 79.74,-0.05"/></svg></div>
    <figcaption>PMI tegak</figcaption>
  </figure>
  <figure class="logo-ruang">
    <div class="logo-ruang-box"><img src="/logo/ifrc/logo-ifrc-horizontal.svg" alt="IFRC"><svg viewBox="0 0 841.89 380.21" aria-hidden="true"><rect class="bingkai" x="0.5" y="0.5" width="840.89" height="379.21"/><polygon points="32.77,2.91 61.96,2.91 61.96,32.1 91.15,32.1 91.15,61.28 61.96,61.28 61.96,90.47 32.77,90.47 32.77,61.28 3.58,61.28 3.58,32.1 32.77,32.1"/><polygon points="779.93,2.91 809.12,2.91 809.12,32.1 838.31,32.1 838.31,61.28 809.12,61.28 809.12,90.47 779.93,90.47 779.93,61.28 750.74,61.28 750.74,32.1 779.93,32.1"/><polygon points="32.77,289.74 61.96,289.74 61.96,318.93 91.15,318.93 91.15,348.11 61.96,348.11 61.96,377.3 32.77,377.3 32.77,348.11 3.58,348.11 3.58,318.93 32.77,318.93"/><polygon points="779.93,289.74 809.12,289.74 809.12,318.93 838.31,318.93 838.31,348.11 809.12,348.11 809.12,377.3 779.93,377.3 779.93,348.11 750.74,348.11 750.74,318.93 779.93,318.93"/><polygon points="111.76,95.81 126.35,95.81 126.35,110.41 140.94,110.41 140.94,125 126.35,125 126.35,139.59 111.76,139.59 111.76,125 97.16,125 97.16,110.41 111.76,110.41"/><polygon points="715.54,95.81 730.13,95.81 730.13,110.41 744.73,110.41 744.73,125 730.13,125 730.13,139.59 715.54,139.59 715.54,125 700.95,125 700.95,110.41 715.54,110.41"/><polygon points="111.76,240.61 126.35,240.61 126.35,255.2 140.94,255.2 140.94,269.79 126.35,269.79 126.35,284.39 111.76,284.39 111.76,269.79 97.16,269.79 97.16,255.2 111.76,255.2"/><polygon points="715.54,240.61 730.13,240.61 730.13,255.2 744.73,255.2 744.73,269.79 730.13,269.79 730.13,284.39 715.54,284.39 715.54,269.79 700.95,269.79 700.95,255.2 715.54,255.2"/><line class="ukur" x1="120" y1="141.69" x2="120" y2="238.98"/><text x="96" y="200.33499999999998">x</text><text x="149.375" y="129.86374999999998">x/2</text></svg></div>
    <figcaption>IFRC mendatar</figcaption>
  </figure>
  <figure class="logo-ruang logo-ruang-tegak">
    <div class="logo-ruang-box"><img src="/logo/ifrc/logo-ifrc-square.svg" alt="IFRC"><svg viewBox="0 0 607.83 593.02" aria-hidden="true"><rect class="bingkai" x="0.5" y="0.5" width="606.83" height="592.02"/><polygon points="41.6,5.92 77.77,5.92 77.77,42.1 113.95,42.1 113.95,78.28 77.77,78.28 77.77,114.46 41.6,114.46 41.6,78.28 5.42,78.28 5.42,42.1 41.6,42.1"/><polygon points="530.06,5.92 566.23,5.92 566.23,42.1 602.41,42.1 602.41,78.28 566.23,78.28 566.23,114.46 530.06,114.46 530.06,78.28 493.88,78.28 493.88,42.1 530.06,42.1"/><polygon points="41.6,478.56 77.77,478.56 77.77,514.74 113.95,514.74 113.95,550.92 77.77,550.92 77.77,587.1 41.6,587.1 41.6,550.92 5.42,550.92 5.42,514.74 41.6,514.74"/><polygon points="530.06,478.56 566.23,478.56 566.23,514.74 602.41,514.74 602.41,550.92 566.23,550.92 566.23,587.1 530.06,587.1 530.06,550.92 493.88,550.92 493.88,514.74 530.06,514.74"/><polygon points="140.47,123.39 158.56,123.39 158.56,141.48 176.65,141.48 176.65,159.57 158.56,159.57 158.56,177.66 140.47,177.66 140.47,159.57 122.38,159.57 122.38,141.48 140.47,141.48"/><polygon points="449.26,123.39 467.35,123.39 467.35,141.48 485.44,141.48 485.44,159.57 467.35,159.57 467.35,177.66 449.26,177.66 449.26,159.57 431.17,159.57 431.17,141.48 449.26,141.48"/><polygon points="140.47,415.36 158.56,415.36 158.56,433.45 176.65,433.45 176.65,451.54 158.56,451.54 158.56,469.63 140.47,469.63 140.47,451.54 122.38,451.54 122.38,433.45 140.47,433.45"/><polygon points="449.26,415.36 467.35,415.36 467.35,433.45 485.44,433.45 485.44,451.54 467.35,451.54 467.35,469.63 449.26,469.63 449.26,451.54 431.17,451.54 431.17,433.45 449.26,433.45"/><line class="ukur" x1="160" y1="181.52" x2="160" y2="302.11"/><text x="136" y="251.815">x</text><text x="185.66500000000002" y="165.60125">x/2</text></svg></div>
    <figcaption>IFRC persegi</figcaption>
  </figure>
</div>
```

```css
.logo-ruang-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 300px), 1fr)); gap: var(--space-4); }
.logo-ruang { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: var(--space-3); margin: 0; padding: var(--space-8) var(--space-6) var(--space-4); background: var(--color-gray-50); border-radius: var(--radius-lg); }
.logo-ruang-box { position: relative; width: 100%; max-width: 340px; }
.logo-ruang-tegak .logo-ruang-box { max-width: 180px; }
.logo-ruang-box img, .logo-ruang-box svg { display: block; width: 100%; height: auto; }
/* penanda bidang kosong digambar di atas logo dengan viewBox yang sama dengan file resmi */
.logo-ruang-box svg { position: absolute; inset: 0; height: 100%; fill: #A8A29E; fill-opacity: 0.45; }
.logo-ruang-box .bingkai { fill: none; stroke: #A8A29E; stroke-width: 2; }
.logo-ruang-box .ukur { stroke: #E10A16; stroke-width: 4; }
.logo-ruang-box text { font: 600 28px var(--font-body); fill: #E10A16; fill-opacity: 1; }
.logo-ruang figcaption { font-size: var(--text-base); color: var(--color-gray-500); }
```

Ukuran terkecil logo PMI: Logo Utama 3 cm, Logo Inisial 1 cm. Di layar, lebar file minimal 166px dan 82px. Ukuran terkecil logo IFRC: mendatar 10 mm, persegi 8 mm.

**Pengecualian untuk layar.** Aturan ukuran dan bidang kosong di pedoman PMI ditulis untuk media cetak. Kalau diterapkan apa adanya di header dan footer web, logo jadi terlalu besar dan tidak proporsional dengan elemen lain. Karena itu, di header bidang kosongnya dipotong dan logo tampil 73 x 28px; di footer logo setinggi 56px. Di luar header dan footer, aturan pedoman berlaku penuh.

### Warna logo

Logo hanya memakai tiga warna: merah, hitam, dan putih. Lambang selalu merah di atas putih.

```html
<div class="logo-warna">
  <div><strong>PMI</strong><span><i style="background:#E10A16"></i>Merah <code>#E10A16</code></span><span><i style="background:#000000"></i>Hitam <code>#000000</code></span><span><i style="background:#FFFFFF"></i>Putih <code>#FFFFFF</code></span></div>
  <div><strong>IFRC</strong><span><i style="background:#EE2435"></i>Merah <code>#EE2435</code></span><span><i style="background:#000000"></i>Hitam <code>#000000</code></span><span><i style="background:#FFFFFF"></i>Putih <code>#FFFFFF</code></span></div>
</div>
```

```css
.logo-warna { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 240px), 1fr)); gap: var(--space-4); }
.logo-warna > div { display: flex; flex-direction: column; gap: var(--space-2); padding: var(--space-4); border: 1px solid var(--color-gray-200); border-radius: var(--radius-lg); }
.logo-warna strong { color: var(--color-navy); }
.logo-warna span { display: flex; align-items: center; gap: var(--space-3); font-size: var(--text-base); color: var(--color-gray-700); }
.logo-warna i { width: 32px; height: 32px; flex-shrink: 0; border: 1px solid var(--color-gray-200); border-radius: var(--radius-sm); }
```

Pedoman PMI menulis merah logo sebagai RGB 226, 10, 22 (CMYK 0, 100, 100, 0; Pantone 185 C). Untuk layar, pakai `#E10A16` dari file SVG resmi; angka RGB di pedoman untuk acuan cetak. Merah IFRC adalah CMYK 0, 98, 85, 0 (RGB 238, 36, 53) dan hitamnya CMYK 50, 50, 50, 100. Pakai file apa adanya, jangan diwarnai ulang.

### Versi hitam dan grayscale

Hanya untuk keadaan ketika warna penuh tidak mungkin, misalnya surat kabar, fotokopi, atau cetak satu warna. Di layar selalu pakai versi berwarna. Logo PMI hitam memakai hitam 100% dan tetap di atas putih. Logo IFRC grayscale diambil dari paket resmi IFRC 2024.

```html
<div class="logo-grid">
  <figure class="logo-card">
    <div class="logo-card-preview"><img src="/logo/pmi/logo-pmi-horizontal-hitam.svg" alt="Palang Merah Indonesia, hitam"></div>
    <figcaption><strong>Logo Utama PMI hitam</strong><small>Hitam 100% di atas putih</small><a href="/logo/pmi/logo-pmi-horizontal-hitam.svg" download>Unduh SVG</a></figcaption>
  </figure>
  <figure class="logo-card">
    <div class="logo-card-preview"><img src="/logo/pmi/logo-pmi-vertical-hitam.svg" alt="PMI, hitam"></div>
    <figcaption><strong>Logo Inisial PMI hitam</strong><small>Hitam 100% di atas putih</small><a href="/logo/pmi/logo-pmi-vertical-hitam.svg" download>Unduh SVG</a></figcaption>
  </figure>
  <figure class="logo-card">
    <div class="logo-card-preview"><img src="/logo/ifrc/logo-ifrc-horizontal-grayscale.svg" alt="IFRC, grayscale"></div>
    <figcaption><strong>Logo IFRC grayscale</strong><small>Lambang abu-abu #6C6C6C</small><a href="/logo/ifrc/logo-ifrc-horizontal-grayscale.svg" download>Unduh SVG</a></figcaption>
  </figure>
  <figure class="logo-card">
    <div class="logo-card-preview"><img src="/logo/ifrc/logo-ifrc-square-grayscale.svg" alt="IFRC, grayscale"></div>
    <figcaption><strong>Logo IFRC persegi grayscale</strong><small>Lambang abu-abu #6C6C6C</small><a href="/logo/ifrc/logo-ifrc-square-grayscale.svg" download>Unduh SVG</a></figcaption>
  </figure>
</div>
```

### Benar dan salah

```html
<div class="logo-cek">
  <figure class="logo-cek-ok"><div class="logo-cek-img"><img src="/logo/pmi/logo-pmi-horizontal.svg" alt=""></div><figcaption>Di atas putih</figcaption></figure>
  <figure class="logo-cek-ok"><div class="logo-cek-img logo-cek-foto"><img src="/logo/pmi/logo-pmi-horizontal.svg" alt=""></div><figcaption>Di atas foto, di dalam ruang putih</figcaption></figure>
  <figure class="logo-cek-salah"><div class="logo-cek-img"><img class="logo-salah-regang" src="/logo/pmi/logo-pmi-horizontal.svg" alt=""></div><figcaption>Diregangkan</figcaption></figure>
  <figure class="logo-cek-salah"><div class="logo-cek-img"><img class="logo-salah-warna" src="/logo/pmi/logo-pmi-horizontal.svg" alt=""></div><figcaption>Warna diubah</figcaption></figure>
  <figure class="logo-cek-salah"><div class="logo-cek-img"><img class="logo-salah-bayangan" src="/logo/pmi/logo-pmi-horizontal.svg" alt=""></div><figcaption>Diberi bayangan</figcaption></figure>
  <figure class="logo-cek-salah"><div class="logo-cek-img logo-cek-navy"><img class="logo-salah-latar" src="/logo/pmi/logo-pmi-horizontal.svg" alt=""></div><figcaption>Latar putih dihilangkan</figcaption></figure>
  <figure class="logo-cek-salah"><div class="logo-cek-img logo-cek-foto"><img class="logo-salah-pudar" src="/logo/pmi/logo-pmi-horizontal.svg" alt=""></div><figcaption>Dibuat transparan</figcaption></figure>
  <figure class="logo-cek-salah"><div class="logo-cek-img logo-cek-kolom"><img src="/logo/pmi/logo-pmi-horizontal.svg" alt=""><span>KOTA BANDUNG</span></div><figcaption>Ditambah tulisan</figcaption></figure>
</div>
```

```css
.logo-cek { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 220px), 1fr)); gap: var(--space-4); }
.logo-cek figure { margin: 0; }
.logo-cek-img { display: grid; place-items: center; height: 120px; padding: var(--space-4); overflow: hidden; background: var(--color-gray-50); border-radius: var(--radius-md); }
.logo-cek-img img { display: block; width: 75%; height: auto; }
.logo-cek figcaption { margin-top: var(--space-2); font-size: var(--text-base); color: var(--color-gray-700); }
.logo-cek-ok figcaption::before { content: '\2713  '; font-weight: 700; color: var(--color-green); }
.logo-cek-salah figcaption::before { content: '\2717  '; font-weight: 700; color: var(--color-danger); }
/* contoh foto dan latar warna: warna merek ditulis langsung */
.logo-cek-foto { background: linear-gradient(135deg, #5B6B4E, #A8946A 55%, #3E4A5C); }
.logo-cek-foto img { width: 60%; }
.logo-cek-navy { background: #011E41; }
.logo-cek-kolom { align-content: center; gap: var(--space-1); background: #FFFFFF; }
.logo-cek-kolom span { font-size: var(--text-xs); font-weight: 700; color: #000000; }
.logo-cek-kolom img { width: 65%; }
.logo-salah-regang { transform: scale(1.3, 0.75); }
.logo-salah-warna { filter: hue-rotate(200deg); }
.logo-salah-bayangan { filter: drop-shadow(6px 6px 4px rgba(0, 0, 0, 0.45)); }
.logo-salah-latar { mix-blend-mode: multiply; }
.logo-salah-pudar { opacity: 0.4; }
```

Juga dilarang: mengubah tulisan menjadi kapital atau mengganti hurufnya, memisahkan lambang dari tulisan, mengubah bentuk lambang, membuat lambang berwarna putih, memberi garis tepi, menerjemahkan tulisan IFRC, dan memakai lambang sebagai hiasan, motif, atau ikon.

### Bersama logo mitra

Sebagai penyelenggara, logo PMI paling kiri, paling besar, dan paling dulu terlihat. Logo mitra atau sponsor disejajarkan di kanannya dan lebih kecil. Logo IFRC boleh setara karena PMI anggota IFRC. Logo kegiatan tidak boleh memuat unsur logo PMI; pasang di samping logo PMI. Satuan, unit, dan komponen PMI tidak membuat logo sendiri. Untuk logo IFRC, ikuti juga aturan co-branding IFRC dan pedoman merek mitra atau donor.

```html
<div class="logo-mitra">
  <img class="logo-mitra-pmi" src="/logo/pmi/logo-pmi-horizontal.svg" alt="Palang Merah Indonesia">
  <div class="logo-mitra-pendukung">
    <span class="logo-mitra-label">Didukung oleh</span>
    <span class="logo-mitra-lain">Logo mitra</span>
    <span class="logo-mitra-lain">Logo mitra</span>
  </div>
</div>
```

```css
.logo-mitra { display: flex; flex-wrap: wrap; align-items: center; justify-content: center; gap: var(--space-4) var(--space-6); padding: var(--space-6); background: #FFFFFF; border: 1px solid var(--color-gray-200); border-radius: var(--radius-lg); }
.logo-mitra-pmi { display: block; width: 220px; height: auto; }
.logo-mitra-pendukung { display: flex; flex-wrap: wrap; align-items: center; justify-content: center; gap: var(--space-2) var(--space-3); }
.logo-mitra-label { flex-basis: 100%; text-align: center; font-size: var(--text-base); color: #57534E; }
/* logo mitra di kanan dan lebih kecil dari logo PMI */
.logo-mitra-lain { display: grid; place-items: center; width: 112px; height: 56px; border: 1px dashed #D6D3D1; border-radius: var(--radius-sm); font-size: var(--text-xs); color: #57534E; }
```

Di halaman mitra dan sponsor:

- Logo mitra dalam grid dengan kotak berukuran sama. Atur tinggi maksimum, bukan lebar, supaya logo yang memanjang dan yang persegi tampak seimbang.
- Logo mitra memakai file dari mitra sendiri. Jangan mewarnai ulang logo mitra supaya serasi dengan halaman.

### Logo di kode

Bagian di atas untuk desainer. Bagian ini untuk developer yang memasang logo di aplikasi, situs, atau email. Contoh header, footer, form login, dan halaman galat dengan logo ada di komponennya masing-masing: Header, Footer, Form, serta Pesan dan hasil.

**Kaidah**

- Salin file dari folder `logo/` apa adanya ke aset project, misalnya `public/logo/`. Jangan menempel isi SVG ke dalam HTML lalu mengubahnya, dan jangan mengganti warna lewat `fill` di CSS.
- Kalau SVG dioptimasi (SVGO atau sejenisnya), pastikan `viewBox`, warna, dan latar putihnya tetap. Bandingkan hasilnya dengan file asli sebelum dipakai.
- Pasang logo dengan `<img>`, bukan `background-image`. Dengan `<img>`, logo punya teks alternatif dan tidak terkena CSS halaman.
- Teks alternatif: `alt="Palang Merah Indonesia"` atau `alt="IFRC"`. Kalau nama organisasi sudah tertulis tepat di sebelahnya, pakai `alt=""` supaya pembaca layar tidak membacanya dua kali.
- Selalu isi atribut `width` dan `height` sesuai rasio file, supaya halaman tidak bergeser saat logo dimuat. Atur ukuran dengan `width` di CSS dan `height: auto`.
- Jangan pernah di bawah ukuran minimum: Logo Utama PMI 166px, Logo Inisial PMI 82px. Pengecualiannya hanya header dan footer web (lihat Pengecualian untuk layar). Jangan paksa logo PMI ke tinggi 20px seperti logo teks `.site-logo` di bagian Header.
- Jangan pakai `object-fit: cover`, `border-radius`, `filter`, `opacity`, `mix-blend-mode`, atau bayangan pada logo. `border-radius` hanya boleh pada file avatar, yang memang dibuat untuk dipotong lingkaran. Di mode gelap logo tetap sama karena sudah membawa latar putih; jangan dibalik warnanya dengan `invert()`.
- Logo di header jangan diberi `loading="lazy"`, karena ia terlihat paling awal. Logo di footer boleh.
- Simpan semua logo di satu komponen atau satu konstanta, supaya kalau file resmi berganti cukup diubah di satu tempat.
- Favicon, ikon aplikasi, dan email punya aturan sendiri; lihat di bawah.

**Contoh komponen (React)**

Komponen ini menyimpan semua logo di satu tempat. Di halaman biasa ia menolak ukuran di bawah minimum; untuk header dan footer, pakai `tempat="header"` atau `tempat="footer"` supaya ukurannya mengikuti pengecualian di bagian Header dan Footer. Angka `w` dan `h` adalah `viewBox` file. Minimum logo IFRC 120px adalah perkiraan dari 10 mm; halaman IFRC tidak memberi angka dalam piksel.

```jsx
// Logo.jsx: satu tempat untuk semua logo resmi di project
const LOGO = {
  pmi: { src: '/logo/pmi/logo-pmi-horizontal.svg', alt: 'Palang Merah Indonesia', w: 250.35, h: 145.35, min: 166 },
  pmiInisial: { src: '/logo/pmi/logo-pmi-vertical.svg', alt: 'Palang Merah Indonesia', w: 146.29, h: 184.08, min: 82 },
  ifrc: { src: '/logo/ifrc/logo-ifrc-horizontal.svg', alt: 'IFRC', w: 841.89, h: 380.21, min: 120 },
};

// tempat: 'umum' (ukuran minimum berlaku), 'header' (73 x 28px), atau 'footer' (tinggi 56px)
export function Logo({ jenis = 'pmi', lebar, tempat = 'umum' }) {
  const l = LOGO[jenis];
  if (tempat === 'header') {
    // header selalu Logo Utama PMI, dipotong ke isinya oleh CSS .logo-potong-pmi; pasang di dalam .site-logo-pmi
    const p = LOGO.pmi;
    return <span className="logo-potong-pmi"><img src={p.src} alt={p.alt} width="166" height="96" /></span>;
  }
  if (tempat === 'footer') {
    return <img src={l.src} alt={l.alt} width={Math.round(56 * l.w / l.h)} height="56" loading="lazy" />;
  }
  const w = Math.max(lebar ?? l.min, l.min); // di luar header dan footer tidak pernah di bawah ukuran minimum
  return <img src={l.src} alt={l.alt} width={w} height={Math.round(w * l.h / l.w)} />;
}
```

**Cetak dan PDF**

Kop surat mengikuti Pedoman Penggunaan Identitas Organisasi PMI 2024, bagian Media Korespondensi. Ukurannya A4 (210 x 297 mm).

- **Lembar pertama:** Logo Utama PMI di kanan atas, dengan pita aksen merah setinggi 20 mm di sebelah kirinya. Pita berhenti di tepi bidang kosong logo.
- **Lembar berikutnya:** kertas polos dengan Logo Utama PMI di tempat yang sama, tanpa pita dan tanpa alamat. Buat satu `.cetak-halaman` untuk setiap lembar.
- **Alamat** di kiri bawah lembar pertama, bukan di samping logo. Nama markas atau unit berwarna merah, dan alamatnya disesuaikan dengan wilayah masing-masing.
- **Bidang kosong di bawah logo** harus bersih dari unsur grafis apa pun, termasuk garis kop.
- **Isi surat** mulai 40 mm dari atas, dengan margin kiri 25 mm dan kanan 20 mm.
- **Huruf:** Trebuchet MS untuk isi, Arial Narrow untuk alamat. Ini khusus surat; tampilan aplikasi tetap memakai Inter.
- Pakai file SVG supaya tajam di kertas. Kalau pembuat PDF tidak mendukung SVG, pakai PNG minimal 300 dpi (sekitar 565px untuk lebar 47,6 mm).
- Surat Keputusan dan Peraturan Organisasi memakai Lambang PMI, bukan kop ini. Piagam dan sertifikat juga punya format sendiri. Lihat pedoman PMI.

```html
<div class="cetak-contoh">
  <div class="cetak-bingkai">
    <div class="cetak-halaman">
      <div class="cetak-pita"></div>
      <img class="cetak-logo" src="/logo/pmi/logo-pmi-horizontal.svg" alt="Palang Merah Indonesia" width="250" height="145">
      <div class="cetak-isi">
        <p>Kota Contoh, 8 Mei 2026</p>
        <table class="cetak-perihal">
          <tr><td>No</td><td>: 001/PMI/V/2026</td></tr>
          <tr><td>Lampiran</td><td>: 1 (satu) berkas</td></tr>
          <tr><td>Perihal</td><td>: <strong>Undangan rapat koordinasi relawan</strong></td></tr>
        </table>
        <p>Kepada Yth.<br><strong>Pengurus PMI Kecamatan</strong><br>Di Kota Contoh</p>
        <p>Dengan hormat,</p>
        <p>Isi surat yang dibuat oleh sistem ditulis di sini, rata kiri dan kanan, dengan huruf Trebuchet MS.</p>
        <p>Kalau surat lebih dari satu lembar, lembar berikutnya memakai kertas polos dengan Logo Utama PMI saja.</p>
      </div>
      <div class="cetak-alamat"><strong>Markas PMI Kota Contoh</strong>, Jl. Contoh No. 1, Kota Contoh 12345<br>Telepon: 021 000 0000, email: kota@contoh.id, website: contoh.id</div>
    </div>
  </div>
  <div class="cetak-bingkai">
    <div class="cetak-halaman">
      <img class="cetak-logo" src="/logo/pmi/logo-pmi-horizontal.svg" alt="Palang Merah Indonesia" width="250" height="145">
      <div class="cetak-isi">
        <p>Atas perhatian dan kerja sama Saudara, kami ucapkan terima kasih.</p>
        <p>Pengurus<br><strong>PALANG MERAH INDONESIA</strong><br>Kota Contoh<br>Ketua,</p>
        <p class="cetak-nama"><strong>Nama Lengkap</strong></p>
      </div>
    </div>
  </div>
</div>
```

```css
/* semua ukuran memakai --mm: di layar kertas A4 mengecil mengikuti lebar bingkai, di kertas 1 mm sungguhan */
.cetak-contoh { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 320px), 1fr)); gap: var(--space-6); width: 100%; }
.cetak-bingkai { container-type: inline-size; }
.cetak-halaman {
  --mm: calc(100cqw / 210);
  position: relative; box-sizing: border-box; width: calc(210 * var(--mm)); height: calc(297 * var(--mm)); overflow: hidden;
  padding: calc(40 * var(--mm)) calc(20 * var(--mm)) calc(25 * var(--mm)) calc(25 * var(--mm));
  background: #FFFFFF; color: #1C1917; box-shadow: var(--shadow-md);
  font: calc(3.88 * var(--mm)) / 1.35 'Trebuchet MS', Arial, sans-serif; /* 11pt */
}
/* pita berhenti tepat di tepi bidang kosong logo */
.cetak-pita {
  position: absolute; top: 0; left: 0; width: calc(162.4 * var(--mm)); height: calc(20 * var(--mm));
  background: linear-gradient(to right, #E10A16 0 44.9%, #EA6745 0 70.3%, #F89C80 0 87.3%, #FFCDBE 0);
  -webkit-print-color-adjust: exact; print-color-adjust: exact; /* tanpa ini browser tidak mencetak warna latar */
}
.cetak-logo { position: absolute; top: 0; right: 0; width: calc(47.6 * var(--mm)); height: auto; }
.cetak-isi p { margin: 0 0 1.35em; font: inherit; color: inherit; max-width: none; text-align: justify; }
.cetak-perihal { margin: 0 0 1.35em; border-collapse: collapse; font: inherit; color: inherit; }
.cetak-perihal td { padding: 0 calc(8 * var(--mm)) 0 0; border: 0; vertical-align: top; }
.cetak-isi .cetak-nama { margin-top: calc(18 * var(--mm)); }
.cetak-alamat { position: absolute; left: calc(7 * var(--mm)); bottom: calc(6 * var(--mm)); font: calc(3.53 * var(--mm)) / 1.15 'Arial Narrow', Arial, sans-serif; } /* 10pt */
.cetak-alamat strong { font-weight: 400; color: #E10A16; }
@page surat { size: A4; margin: 0; }
@media print {
  .cetak-contoh { display: block; }
  .cetak-bingkai { container-type: normal; }
  .cetak-halaman { --mm: 1mm; page: surat; break-inside: avoid; box-shadow: none; }
}
```

**Favicon, ikon aplikasi, dan manifest**

File PNG sudah tersedia di `logo/pmi/png/` dan `logo/ifrc/png/`, dibuat dari file avatar: 32px untuk favicon, 180px untuk ikon iPhone, serta 192px dan 512px untuk manifest. Jangan membuat ikon dari logo yang dipotong sendiri.

- Favicon SVG untuk browser modern, PNG 32px sebagai cadangan.
- `theme-color` dan `background_color` putih, supaya layar pembuka aplikasi tidak menempelkan logo di atas warna lain.
- Akun dan aplikasi milik mitra tidak memakai ikon PMI.

```text
<!-- di <head> -->
<link rel="icon" href="/logo/pmi/avatar-pmi.svg" type="image/svg+xml">
<link rel="icon" href="/logo/pmi/png/ikon-pmi-32.png" sizes="32x32" type="image/png">
<link rel="apple-touch-icon" href="/logo/pmi/png/ikon-pmi-180.png">
<link rel="manifest" href="/manifest.webmanifest">
<meta name="theme-color" content="#FFFFFF">
```

```json
{
  "name": "NamaProject",
  "short_name": "NamaProject",
  "start_url": "/",
  "display": "standalone",
  "background_color": "#FFFFFF",
  "theme_color": "#FFFFFF",
  "icons": [
    { "src": "/logo/pmi/png/ikon-pmi-192.png", "sizes": "192x192", "type": "image/png" },
    { "src": "/logo/pmi/png/ikon-pmi-512.png", "sizes": "512x512", "type": "image/png" }
  ]
}
```

**Email**

- Susunannya mengikuti pedoman PMI: isi email, lalu tanda tangan, lalu Logo Utama PMI paling bawah. Jangan menaruh logo atau garis merah di atas email.
- Urutan tanda tangan: nama, markas atau unit, jabatan, alamat kantor, telepon kantor dan pribadi, lalu alamat email. Email otomatis dari sistem memakai nama markas atau unit sebagai pengirim.
- Hurufnya Trebuchet MS, dengan Arial sebagai cadangan.
- Sel logo tidak diberi `padding`, karena file logo sudah membawa bidang kosong yang membuatnya sejajar dengan teks.
- Banyak aplikasi email tidak menampilkan SVG dan membuang CSS di `<head>`. Pakai tabel, gaya yang ditulis langsung di elemen, dan PNG.
- Pakai `logo-pmi-email-332.png`, ditampilkan 166 x 96px (dua kali lipat supaya tajam). Isi `width`, `height`, dan `alt`, karena banyak aplikasi menyembunyikan gambar sampai pengguna mengizinkan.
- Di email sungguhan alamat gambar harus lengkap (`https://...`), bukan `/logo/...`.
- Beberapa aplikasi email membalik warna di mode gelap. PNG berlatar putih tetap tampil sebagai kotak putih; jangan pakai PNG transparan.

```html
<table class="email-contoh" role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;margin:0 auto;background:#FFFFFF;border:1px solid #E7E5E4;border-collapse:collapse;">
  <tr>
    <td style="padding:24px 24px 0;border:0;font-family:'Trebuchet MS',Arial,sans-serif;font-size:15px;line-height:1.6;color:#1C1917;">
      Halo Siti,<br><br>
      Pendaftaran relawan Anda sudah kami terima. Kami akan menghubungi Anda paling lambat tiga hari kerja.<br><br>
      Salam,
    </td>
  </tr>
  <tr>
    <td style="padding:24px 24px 0;border:0;font-family:'Trebuchet MS',Arial,sans-serif;font-size:13px;line-height:1.5;color:#1C1917;">
      <strong>Nama Lengkap</strong><br>
      <strong>Markas PMI Kota Contoh</strong><br>
      Staf Bidang Relawan<br>
      Jl. Contoh No. 1, Kota Contoh 12345<br>
      T. 021 000 0000 HP. 0800 0000 0000<br>
      E. nama@contoh.id
    </td>
  </tr>
  <tr>
    <td style="padding:0;border:0;">
      <img src="/logo/pmi/png/logo-pmi-email-332.png" alt="Palang Merah Indonesia" width="166" height="96" style="display:block;border:0;">
    </td>
  </tr>
</table>
```

**Layar pembuka aplikasi mobile**

- Pakai Logo Inisial PMI di tengah layar putih. Jangan pakai latar merah atau gradasi.
- Ikon Android (adaptive icon) dipotong menjadi lingkaran atau bentuk lain oleh sistem. Pakai file avatar, karena isinya sudah muat di dalam lingkaran bersama bidang kosongnya.
- Jangan menambah animasi yang mengubah bentuk logo, misalnya memutar, memantul, atau memecah palang.

```html
<div class="pembuka-contoh">
  <figure>
    <div class="pembuka-layar"><img src="/logo/pmi/logo-pmi-vertical.svg" alt="PMI" width="146" height="184"></div>
    <figcaption>Layar pembuka: Logo Inisial di tengah layar putih</figcaption>
  </figure>
  <figure>
    <div class="pembuka-layar pembuka-beranda">
      <div class="pembuka-ikon"><img src="/logo/pmi/avatar-pmi.svg" alt="" width="56" height="56"><span>PMI</span></div>
    </div>
    <figcaption>Ikon di layar utama: file avatar dipotong lingkaran</figcaption>
  </figure>
</div>
```

```css
.pembuka-contoh { display: flex; flex-wrap: wrap; justify-content: center; gap: var(--space-8); }
.pembuka-contoh figure { margin: 0; width: 200px; }
.pembuka-contoh figcaption { margin-top: var(--space-3); font-size: var(--text-base); color: var(--color-gray-500); text-align: center; }
/* layar pembuka selalu putih, juga di mode gelap */
.pembuka-layar { display: grid; place-items: center; box-sizing: border-box; aspect-ratio: 9 / 19; border: 6px solid #1C1917; border-radius: 28px; background: #FFFFFF; overflow: hidden; }
.pembuka-layar > img { display: block; width: 110px; height: auto; }
.pembuka-beranda { background: #DCE6EE; }
.pembuka-ikon { display: grid; justify-items: center; gap: var(--space-1); font-size: 12px; color: #1C1917; }
.pembuka-ikon img { display: block; border-radius: var(--radius-full); background: #FFFFFF; }
```

**Gambar pratinjau tautan**

Gambar yang muncul saat tautan dibagikan di WhatsApp atau media sosial. `og-pmi-1200x630.png` di `logo/pmi/png/` berisi Logo Utama PMI di tengah latar putih. Untuk halaman tertentu, buat gambar sendiri dengan logo di pojok kiri atas di atas bidang putih, jangan di atas foto.

```html
<div class="tautan-contoh">
  <img src="/logo/pmi/png/og-pmi-1200x630.png" alt="Logo Palang Merah Indonesia" width="1200" height="630" loading="lazy">
  <div class="tautan-teks">
    <strong>Daftar jadi relawan PMI</strong>
    <span>Isi formulir pendaftaran relawan di markas terdekat.</span>
    <small>contoh.pmi.or.id</small>
  </div>
</div>
```

```css
/* tiruan kartu tautan di aplikasi obrolan; warnanya milik aplikasi itu, jadi tidak memakai token */
.tautan-contoh { max-width: 360px; margin: 0 auto; padding: 4px; border-radius: 12px; background: #D9FDD3; color: #1C1917; }
.tautan-contoh img { display: block; width: 100%; height: auto; border-radius: 8px 8px 0 0; }
.tautan-teks { display: grid; gap: 2px; padding: 10px 12px; border-radius: 0 0 8px 8px; background: #CFF3C9; font-size: 14px; line-height: 1.4; }
.tautan-teks small { font-size: 12px; color: #57534E; }
```

```text
<meta property="og:image" content="https://contoh.pmi.or.id/logo/pmi/png/og-pmi-1200x630.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="Logo Palang Merah Indonesia">
```

**Penyimpanan aset**

- Simpan logo di repo project (misalnya `public/logo/`) atau di CDN sendiri. Jangan memasang logo langsung dari situs pmi.or.id atau situs lain, karena alamatnya bisa berubah.
- Pakai nama file dari folder `logo/` apa adanya, supaya mudah dicocokkan saat file resmi diperbarui.
- Kalau file diberi cache lama, tambahkan versi di nama atau alamatnya (`logo-pmi-horizontal.svg?v=2024`), supaya logo baru langsung terpakai.
- Jangan simpan logo PMI di dalam gambar lain, misalnya banner yang sudah ditempeli logo. Pasang logo sebagai elemen sendiri supaya bisa diganti.
## 26. Grafik

Tentukan dulu pertanyaan yang dijawab, baru bentuknya. Judul menyebut isinya, keterangan di bawahnya menyebut satuan dan periode. Semua angka di sini adalah data contoh.

| Pertanyaan | Bentuk |
|---|---|
| Berapa sekarang? | Satu angka (`kpi`, bagian 18), boleh dengan garis kecil |
| Bagaimana perubahannya? | Garis; area untuk satu jumlah seperti stok; kolom kalau periodenya sedikit |
| Mana yang paling besar? | Batang mendatar, urut dari terbesar |
| Bagaimana dua hal dibandingkan per wilayah? | Kolom berkelompok |
| Sudah mencapai target? | Batang dengan garis target, atau `progress` (bagian 18) |
| Naik atau turun? | Naik-turun |
| Berapa bagiannya? | Komposisi; kolom bertumpuk untuk beberapa wilayah; donat untuk satu jumlah |
| Bagaimana usia dan jenis kelaminnya? | Piramida penduduk |
| Bagaimana sebarannya? | Histogram |
| Apakah dua ukuran berhubungan? | Sebar |
| Kapan paling ramai? | Peta panas |
| Kapan tiap tahap berjalan? | Linimasa |
| Berapa yang tersisa di tiap tahap? | Batang mendatar, urut menurut tahap |
| Di mana? | Peta (bagian 27) |

| Warna | Untuk |
|---|---|
| `--color-gray-500` dan satu `--color-red` | Bawaan: satu data ditonjolkan, sisanya netral |
| `--color-chart-1`, `-2`, `-3` | Dua atau tiga seri yang setara. Pakai berurutan, dan satu seri tetap satu warna di semua grafik. Bagian keempat memakai `--color-gray-500` |
| `--color-seq-1` sampai `-5` | Nilai sedikit ke banyak: peta panas dan peta wilayah |
| `--color-danger`, `--color-orange`, `--color-green` | Hanya kalau artinya memang buruk, perhatian, atau baik |

### Perubahan waktu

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

### Perbandingan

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

### Bagian dari keseluruhan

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

### Sebaran dan jadwal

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

### CSS dan skrip grafik

```css
.chart { position: relative; min-width: 0; margin: 0; }
.chart-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(320px, 100%), 1fr)); gap: var(--space-3); }
.chart figcaption { display: flex; flex-direction: column; margin-bottom: var(--space-3); font-size: var(--text-base); color: var(--color-gray-500); }
.chart figcaption strong { font-size: var(--text-lg); font-weight: 600; line-height: 1.35; color: var(--color-navy); }
.chart-legend { list-style: none; display: flex; flex-wrap: wrap; gap: var(--space-1) var(--space-4); margin-bottom: var(--space-3); font-size: var(--text-base); color: var(--color-gray-600); }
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
.chart-cols b { font-size: var(--text-base); font-weight: 600; line-height: 1.4; color: var(--color-navy); }
.chart-cols .is-focus i { background: var(--color-red); }
.chart-cols .is-group { flex-direction: row; align-items: flex-end; justify-content: center; gap: 2px; }
.chart-cols .is-group i { width: 30%; max-width: 20px; }
.chart-cols .is-stack i + i { border-top: 2px solid var(--color-white); border-radius: 0; }
.chart-cols.is-hist { gap: 2px; } .chart-cols.is-hist i { width: 100%; max-width: none; }
.chart-dots > span { position: absolute; left: var(--x); bottom: var(--y); width: var(--s, 10px); height: var(--s, 10px); border: 1px solid var(--color-white); border-radius: 50%; background: var(--color-chart-1); transform: translate(-50%, 50%); }
.chart-dots > span::after { content: ''; position: absolute; inset: -8px; border-radius: 50%; }
.spark { display: block; width: 100%; height: 32px; margin-top: var(--space-2); overflow: visible; }
/* Batang: dasar .bar ada di bagian 18 */
.bar.is-focus i { background-image: linear-gradient(var(--color-red) 0 0); }
.bar.has-target i { position: relative; }
.bar.has-target i::after { content: ''; position: absolute; left: var(--t); top: -4px; bottom: -4px; width: 2px; background: var(--color-red); transform: translateX(-100%); }
.diverge > div { display: grid; grid-template-columns: minmax(70px, 25%) 1fr 48px; align-items: center; gap: var(--space-3); min-height: 28px; font-size: var(--text-base); color: var(--color-gray-600); }
.diverge i { width: var(--v); height: 12px; background: var(--color-chart-1); }
.diverge .up { margin-left: 50%; border-radius: 0 4px 4px 0; }
.diverge .down { margin-left: calc(50% - var(--v)); border-radius: 4px 0 0 4px; background: var(--color-chart-2); }
.diverge b { font-variant-numeric: tabular-nums; font-size: var(--text-xs); font-weight: 500; text-align: right; color: var(--color-navy); }
/* Bagian dari keseluruhan */
.share { display: flex; gap: 2px; height: 24px; }
.share i { flex: var(--v) 0 0; border-radius: 4px; background: var(--c); }
.donut { position: relative; width: 180px; max-width: 100%; margin: 0 auto; }
.donut circle { fill: none; stroke-width: 5; }
.donut p, .card .donut p { position: absolute; inset: 0; display: flex; flex-direction: column; align-items: center; justify-content: center; font-size: var(--text-base); line-height: 1.4; color: var(--color-gray-500); }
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
.gantt > div { display: grid; grid-template-columns: var(--label) 1fr; align-items: center; min-height: 32px; font-size: var(--text-base); line-height: 1.3; color: var(--color-gray-600); }
.gantt i { width: var(--v); height: 14px; margin-left: var(--x); border-radius: 4px; background: var(--color-gray-500); }
.gantt::after { content: ''; position: absolute; top: 0; bottom: 0; left: calc(var(--label) + (100% - var(--label)) * var(--now, 0)); width: 2px; background: var(--color-red); }
.chart-x.gantt-x { margin-left: 110px; }
.chart-data { margin-top: var(--space-4); font-size: var(--text-base); }
.chart-data summary { min-height: 32px; cursor: pointer; color: var(--color-gray-600); }
.tip { position: absolute; z-index: 10; max-width: 100%; padding: var(--space-2) var(--space-3); border-radius: var(--radius-sm); background: var(--color-navy); font-size: var(--text-base); line-height: 1.5; color: var(--color-white); pointer-events: none; transition: opacity var(--transition-fast); }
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

Cara menghitung: posisi `y` pada `points`, `--a`, dan `--b` adalah `100 - nilai / maksimum * 100`. Tinggi kolom dan panjang batang `--v` adalah `nilai / maksimum * 100%`. Pada donat, angka pertama `stroke-dasharray` adalah persennya dikurangi 1 untuk celah.

- Sumbu kolom, batang, dan area selalu mulai dari 0. Grafik garis boleh tidak, asal angka sumbunya terlihat.
- Satu grafik satu sumbu nilai. Dua ukuran berbeda menjadi dua grafik, bukan sumbu kiri dan kanan.
- Grafik garis paling banyak tiga seri. Selebihnya digabung menjadi "Lainnya" atau dipecah menjadi beberapa grafik kecil.
- Donat paling banyak empat bagian, dan totalnya ditulis di tengah. Kalau nilainya mirip, pakai batang.
- Dua seri atau lebih wajib punya legenda. Satu seri tidak perlu; judulnya sudah menjelaskan.
- Tulis angka hanya di data yang penting. Sisanya muncul saat disorot, dan sediakan tabelnya seperti pada contoh garis.
- Teks, angka, dan legenda memakai warna teks, bukan warna seri.
- Jangan memakai grafik 3D, gradien, bayangan, radar, atau speedometer.
- Kalau datanya kosong, tulis "Belum ada data" di tempat grafik. Data yang hilang memutus garis, jangan digambar sebagai 0.
- Memakai Chart.js, ECharts, atau Recharts: ambil warna dari token, garis 2px, kolom paling lebar 24px, dan garis bantu 1px `--color-gray-200`.

## 27. Peta

Pakai [Leaflet](https://leafletjs.com/) 1.9.4 dengan peta dasar OpenStreetMap. Pasang di `<head>`, sebelum CSS panduan:

```text
<link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css" integrity="sha256-p4NxAoJBhIIN+hmNHrzRCf9tD/miZyoHS5obTRR9BMY=" crossorigin="">
<script defer src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js" integrity="sha256-20nQCchB9co0qIjJZRGuk2/Z9VM+kNiyxNV1lvTlZBo=" crossorigin=""></script>
```

### Tata letak

| Bagian | Di desktop | Di ponsel |
|---|---|---|
| Judul, waktu pembaruan, saringan | Atas, selebar kartu | Atas, saringan turun ke bawah judul |
| Daftar lokasi | Kiri, 300px, digulir sendiri | Di bawah peta |
| Peta | Kanan, mengisi sisa lebar, tinggi 480px | Selebar kartu, tinggi 320px |
| Tombol zoom | Kanan atas peta | Sama |
| Skala | Kiri bawah peta | Sama |
| Atribusi OpenStreetMap | Kanan bawah peta, wajib terlihat | Sama |
| Legenda dan jumlah lokasi | Di bawah peta, tidak menutupinya | Paling bawah |

Daftar dan peta selalu menampilkan lokasi yang sama. Memilih di daftar akan menggeser peta dan membuka keterangannya; memilih penanda akan menandai barisnya. Daftar ini juga menjadi pengganti peta untuk pengguna keyboard dan pembaca layar.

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
.map-list small { display: block; font-size: var(--text-base); line-height: 1.4; color: var(--color-gray-500); }
/* isolation: lapisan Leaflet (z-index sampai 1000) tidak menutupi header dan menu */
.map-view { isolation: isolate; min-width: 0; height: 100%; background: var(--color-gray-100); }
.map-view.leaflet-container { font-family: var(--font-body); }
.map-dot { flex-shrink: 0; width: 32px; height: 32px; display: grid; place-items: center; border: 2px solid var(--color-white); border-radius: var(--radius-full); background: var(--color-navy); color: var(--color-white); }
[data-status="aktif"] .map-dot { background: var(--color-danger); color: var(--color-on-status); }
[data-status="siaga"] .map-dot { background: var(--color-orange); color: var(--color-on-status); }
.map-dot i { width: 18px; height: 18px; background: currentColor; -webkit-mask: var(--icon) center / contain no-repeat; mask: var(--icon) center / contain no-repeat; }
.map-view .map-dot { box-shadow: var(--shadow-md); }
.map-view .is-active .map-dot { outline: 3px solid var(--color-navy); outline-offset: 1px; }
.map-status, .card .map-status { font-size: var(--text-base); color: var(--color-gray-500); }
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
.map-view .leaflet-popup-content { margin: var(--space-3) var(--space-8) var(--space-3) var(--space-4); font-size: var(--text-base); line-height: 1.5; }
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

### Aturan peta

- **Penanda** dibedakan lewat ikon dan warna sekaligus. Ambil ikonnya dari `icon/go-ifrc/humanitarian/`. Merah untuk kejadian aktif, oranye untuk siaga, navy untuk fasilitas.
- **Banyak penanda:** mulai sekitar 50 titik, gabungkan dengan plugin `Leaflet.markercluster`.
- **Peta wilayah:** paling banyak lima kelas, batasnya ditulis di legenda, dan wilayah tanpa data ikut diberi keterangan. Pakai rasio, misalnya per 1.000 penduduk, kalau jumlah penduduknya jauh berbeda.
- **Batas wilayah** diambil dari sumber resmi, misalnya Badan Informasi Geospasial. Jangan menggambar sendiri.
- **Lambang** palang merah dan bulan sabit merah tidak dipakai sebagai penanda, kecuali lokasi itu memang milik Perhimpunan Nasional.
- **Data pribadi:** jangan menampilkan titik rumah, nama, atau kontak penerima bantuan. Gabungkan per desa atau kecamatan.
- **Server OpenStreetMap** cocok untuk pemakaian ringan dan tidak ada jaminan layanan. Untuk aplikasi ramai atau tanggap darurat, pakai penyedia ubin lain atau server sendiri; cukup ganti alamat di `L.tileLayer`.
- **Peta bertuliskan "Access blocked"** berarti browser tidak mengirim alamat halaman. Jangan memakai `Referrer-Policy: no-referrer`, dan buka lewat server web, bukan `file://`.

## 28. Gerak

Gerak menunjukkan isi yang baru muncul, bukan hiasan. Yang sudah berjalan tanpa kelas tambahan: teks hero naik bergantian saat halaman dibuka, grafik tumbuh sekali saat digulir, lipatan membuka halus, dan tema memudar. Untuk kartu atau gambar, tambahkan kelas `reveal`.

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

- Setiap isi bergerak sekali saja, tidak mengulang saat digulir naik turun.
- Yang digerakkan hanya `opacity`, `transform`, dan `clip-path`, supaya tata letak tidak ikut dihitung ulang.
- Jangan memberi `reveal` pada teks bacaan, form, tabel, dan pesan galat. Pembaca tidak boleh menunggu isinya.
- Jangan memakai gerak yang berulang terus, memantul, berputar, atau paralaks.
- Pengguna yang mengaktifkan pengurangan gerak di perangkatnya langsung melihat hasil akhir.
