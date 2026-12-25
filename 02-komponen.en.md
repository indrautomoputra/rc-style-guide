# 02. Components

Every component has HTML and CSS you can copy straight away. All of them need the tokens and base CSS from [`01-fondasi.en.md`](01-fondasi.en.md). Copy only what you use.

Order: [Header](#1-header) · [Search](#2-search) · [Sidebar](#3-sidebar) · [Breadcrumb](#4-breadcrumb) · [Bottom navigation](#5-previous-and-next) · [Footer](#6-footer) · [Hero](#7-home-hero) · [Page header](#8-page-header) · [Reading section](#9-reading-section) · [Body text](#10-body-text) · [Contents](#11-contents-and-accordion) · [Cards](#12-cards) · [Chips](#13-chips-and-badges) · [Tables](#14-tables) · [Steps](#15-numbered-steps) · [Checklist](#16-checklist) · [Step flow](#17-step-flow) · [Progress](#18-progress-and-stats) · [Downloads](#19-download-cards) · [Buttons](#20-buttons) · [Forms](#21-forms) · [Choices](#22-choices) · [Messages](#23-messages-and-results) · [Icons: how to use](#24-icons-how-to-use) · [Logo](#25-logo) · [Charts](#26-charts) · [Maps](#27-maps) · [Motion](#28-motion)

## 1. Header

Stays at the top, translucent with blur. This is the only place the blur effect is used.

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

The `nav-toggle` button opens and closes the sidebar at every screen width. Pages without a sidebar do not need it.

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

### With the PMI logo

- The PMI logo goes on the left, first, and links to the home page.
- Use the Header component above with two changes: the text logo `.site-logo` is replaced by the PMI primary logo, and the project name is written next to it in a typeface that does not imitate the PMI logotype. Header height, background, search box, language button and theme button stay the same.
- The logo is cropped to its content and shows at 73 x 28px in a small white box, the same in both themes (see Screen exception in the Logo section). Crop with CSS (`overflow: hidden`); do not edit the SVG file.
- Tools on the right of the header go in this order: search, language, theme, then the account avatar. An official account uses the PMI avatar. Clicking the avatar opens the account menu (see Account menu below).
- On phones the project name is hidden and the search box becomes a magnifier icon, so the account avatar still fits in the header. Tapping the icon opens a header-wide search box with a short motion; the X button or Esc closes it. The logo stays 73 x 28px.

**Header example**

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


### Account menu

- The `.akun` avatar button opens the menu right below it, aligned right, with motion: the menu fades in and grows from the top-right corner with a slight bounce (260ms), then its items follow one by one. The avatar shrinks when pressed and gets a red ring while the menu is open. Try clicking the avatar in the header example above.
- Order: user name and email, account links, a divider, then Sign out last in the danger colour.
- Close the menu on Esc or a click outside it, and return focus to the avatar button. Update `aria-expanded` on the button while the menu is open.
- A closed menu uses `visibility: hidden`, so its links are not reachable with Tab. With `prefers-reduced-motion` the menu appears without motion.
- On phones the avatar stays in the header, and the account menu opens the same way.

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

## 2. Search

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

## 3. Sidebar

The active menu item has three markers at once: a `red-soft` background, a 3px bar on the left edge, and a number on an accent background.

The menu button in the header opens and closes the sidebar. On wide screens the sidebar starts open, the page content widens when it is closed, and the choice is stored in `localStorage` under the key `sidebar`. On phones the sidebar becomes a slide-in menu over the content that always starts closed.

The first example matches the sidebar of this guide's site: group titles, numbered items, and unnumbered items.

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

For material read in order, finished items get a green tick (`.done`) and the topics inside become submenu items (`.sub`):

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

## 5. Previous and next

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

### Numbered pagination

- Use it for long lists and tables. For reading order between pages, use `.pager` above.
- Show at most seven items: arrow, first page, pages around the current one, an ellipsis, last page, arrow.
- The current page has `aria-current="page"`. Arrows without text get an `aria-label`.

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

### With the PMI and IFRC logos

- The footer may be dark. The logo still shows on its own white box; do not use a white logo, `invert()` or a transparent logo.
- Put all logos in one white strip at the same file height (56px), so they balance with the footer text (see Screen exception in the Logo section). Each file's clear space blends into the strip. The PMI logo goes on the left. The IFRC logo may match the PMI logo's height because PMI is an IFRC member; sponsor logos stay smaller.
- State the relationship in words, for example "a member of IFRC" or "supported by", instead of only placing logos side by side.

**Footer example**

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

## 7. Home hero

Text on the left, one photo on the right. On phones the photo moves to the top. Figures use the `kpi` cards from section 18, three at most. Remove them if no figure matters.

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

## 8. Page header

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
.eyebrow { margin-bottom: var(--space-2); font-variant-numeric: tabular-nums; font-size: var(--text-xs); font-weight: 500; letter-spacing: 0.06em; text-transform: uppercase; color: var(--color-gray-500); }
.page-head h1 { max-width: 18ch; margin-bottom: var(--space-4); font-size: clamp(2rem, 4vw, var(--text-4xl)); font-weight: 700; line-height: 1.08; letter-spacing: -0.04em; }
.page-lead { max-width: 52ch; font-size: var(--text-xl); line-height: 1.6; color: var(--color-gray-500); }
.page-meta { margin-top: var(--space-4); font-size: var(--text-base); color: var(--color-gray-500); }
```

## 9. Reading section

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

## 10. Body text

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
.prose pre { margin: var(--space-6) 0; padding: var(--space-4) var(--space-6); overflow-x: auto; border-radius: var(--radius-md); background: var(--color-red-soft); font-size: var(--text-lg); line-height: 1.6; color: var(--color-navy); }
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
  font-family: var(--font-mono); font-size: var(--text-base); line-height: 1.6; tab-size: 2; color: var(--c-fg);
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

## 11. Contents and accordion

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

### Tabs

- Use them to switch between a few equal parts of one page, at most five. If the content is a reading order, use pages or normal sections.
- The active tab has a red underline. Only the active tab is reachable with the Tab key; the left and right arrows switch tabs.
- On phones the tab list scrolls sideways; do not wrap it to a second line.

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

## 12. Cards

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
.card-no { font-variant-numeric: tabular-nums; font-size: var(--text-base); font-weight: 500; line-height: 1.6; color: var(--color-gray-500); transition: transform var(--transition-normal), color var(--transition-fast); }
.card-link:hover .card-no { color: var(--color-red); transform: translateX(3px); }
.card-short { display: flex; flex-direction: column; gap: var(--space-1); padding: var(--space-4) var(--space-6); }
.card-short strong { font-size: var(--text-lg); font-weight: 600; color: var(--color-navy); }
.card-short span { font-size: var(--text-base); color: var(--color-gray-500); }
.tags { display: flex; flex-wrap: wrap; align-items: center; gap: var(--space-2); margin-top: var(--space-3); }
@media (max-width: 768px) { .card { padding: var(--space-4); } .card-topic { gap: var(--space-3); } }
```

## 13. Chips and badges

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

## 14. Tables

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

## 15. Numbered steps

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
.steps > li::before { content: counter(step); position: absolute; left: 0; top: 0; width: 30px; height: 30px; display: flex; align-items: center; justify-content: center; border: 1px solid var(--color-gray-300); border-radius: 50%; background: var(--color-white); font-size: var(--text-base); font-weight: 600; color: var(--color-navy); }
.steps > li:not(:last-child)::after { content: ''; position: absolute; left: 15px; top: 34px; bottom: 4px; width: 1px; background: var(--color-gray-200); }
.steps strong { font-weight: 600; color: var(--color-navy); }
```

## 16. Checklist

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

## 17. Step flow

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

## 18. Progress and stats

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

`linear-gradient` here is only a way to fill the bar with one colour, not a gradient effect.

## 19. Download cards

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

The badge colour may use the file type's brand colour (Word `#2B579A`, Excel `#217346`) with `#FFFFFF` text in both themes.

## 20. Buttons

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

A destructive button (delete) uses `btn-ghost` with `--color-danger` text, not a solid red button.

### Tooltip

- Use it for a short hint, one sentence at most, such as what a field means or the name of an icon button. Never put important information in a tooltip.
- It appears on hover and on keyboard focus. Connect it with `role="tooltip"` and `aria-describedby` so screen readers read it too.
- Its width follows the text up to 240px, then it wraps.
- Touch screens do not show it, so icon buttons still need an `aria-label`, and anything users must read goes on the page itself.
- Chart tooltips use `.tip` in the Charts component.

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

## 21. Forms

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

Field text is 16px so iPhone does not zoom the screen by itself when the field is tapped.

### Login form

- The login page is where the logo is largest. Use the PMI primary logo with its full clear space, at least 166px; there is no exception here.
- The logo goes above the heading and form, centred, and is not a link.
- Do not place the logo on a background photo or illustration; if the page uses a photo, keep the logo on a white card.
- Order: email, password with an eye button, a row with "Remember me" and "Forgot password?", Cloudflare Turnstile verification, then the Sign in button.
- The eye button uses `aria-pressed`; its label stays "Show password".
- "Remember me" is unchecked by default.
- Keep the login error generic: "Wrong email or password". Do not say which part is wrong.
- Always verify the Turnstile token on the server with `siteverify` before checking the password. The secret key stays on the server; the site key may be in the HTML.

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

### File upload

- Always state the file types and maximum size inside the box.
- After a file is chosen, show its name. If a file is rejected, give the reason with `.field-error` below the box.
- Check the type and size again on the server; `accept` only helps the user choose.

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

## 22. Choices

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

## 23. Messages and results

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

### Error pages

- The full example is [404.html](404.html), one HTML file with no outside libraries. GitHub Pages uses it as this site's error page; copy the file for other projects and adjust the logo paths and the home button.
- An error page may use a full scene: a PMI post at night with a command tent, PMI vehicles, a volunteer waving under the flag, and roadside food stalls. The scene uses the fixed IFRC palette, so it looks the same in light and dark themes.
- The message card sits in the top-left corner on desktop so the scene shows in full, and at the top centre on phones. The horizontal PMI logo stays on a white strip.
- A light mini game may keep users from leaving right away: a PMI truck catches parachuted relief boxes dropped by a helicopter. A box that hits the ground costs a life. The game only starts after the user presses "Mainkan game". Background music starts when the page opens, or on the first click if the browser blocks it. It stays quiet and there is always a button to turn it off; the choice is kept in `localStorage`.
- The game is decoration only: the error message and the back button stay visible without playing, and the best score is just kept in `localStorage`. With `prefers-reduced-motion`, the clouds, satellite, flag and volunteer stay still.
- Logos on vehicles and the post may have their clear space cropped, since they act as stickers on a white body. The logo itself must never be animated, "broken" or tilted as an error-page joke.
- Write one sentence of explanation and one button back to the home page.

```html
<iframe class="contoh-galat" src="404.html" title="Contoh halaman galat 404 PMI" loading="lazy"></iframe>
```

```css
.contoh-galat { display: block; width: 100%; height: 560px; border: 0; border-radius: var(--radius-lg); }
```

### Empty state

- Use it when a list, table or page has no data yet. For empty search results, use `.search-empty` in the Search component.
- Content: one grey line icon, a title naming what is missing, one sentence of explanation, and one button to create the first item. Leave the button out if the user may not create data.
- Do not use the PMI logo as an empty-state illustration.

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

### Confirmation dialog

- Use it only for actions that are hard to undo, such as deleting data or leaving without saving. For ordinary information, use a message or a toast.
- The title is a question naming the action. Button labels name the action ("Delete"), not "Yes" or "OK".
- Open it with `showModal()`. Esc and `method="dialog"` close it without extra JS. For destructive actions, start focus on Cancel.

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

### Toast

- Use it to report a successful action, such as "Report saved." Input errors are still shown next to the field, not in a toast.
- One toast at a time. It disappears after 5 seconds and pauses while the pointer or focus is on it.
- The `.toast-wadah` container with `role="status"` is already on the page before the message is added, so screen readers announce it.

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

### Loading state

- Use grey skeletons for content whose shape is known, such as cards, lists and tables. Use a spinner for short actions whose result shape is unknown.
- Show it only when loading takes longer than about 300ms, so the screen does not flicker.
- A button that is processing is disabled and its text changes, for example to "Saving…". Set `aria-busy="true"` on the container being loaded.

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

## 24. Icons: how to use

The full list of every icon, with search and filters, is in Library → [All icons](demo.html#semua-ikon) in the demo. This section explains how to use them.

Take them from the [`icon/`](icon) folder; do not draw a new icon if a fitting one exists. It holds four main folders by source: `go-ifrc/` (interface, go-icons), `sims-ifrc/` (humanitarian services, official IFRC icons), `pmi/` (PMI services made for this guide, same style as `sims-ifrc/`), and `ui/` (interface and DevOps made for this guide, same style as `go-ifrc/`). Pick a category, or search by file name (English), for example `flood`, `water`, `download`.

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
| `disasters/`, `environment/` | Hazard types and the disaster cycle, from prevention, preparedness and emergency response to rehabilitation and reconstruction; pollution and environment |
| `health/`, `relief/` | Health, blood donation and hygiene promotion; relief kits, food, water, shelter |
| `people/`, `volunteers/`, `transport/`, `equipment/` | Groups of people, protection, dignity and RFL; volunteers and training; vehicles and logistics; field equipment |
| `communication/`, `operations/`, `finance/` | Interviews, loudspeakers, press releases, community engagement; planning, analysis, coordination; funds and donations |
| `principles/`, `movement/` | Seven Fundamental Principles; National Societies, IFRC regions, emblems, dissemination |

Mapping of PMI and Movement services. All are in `black/`, `colour/`, and `white/`; names starting with `*` are IFRC icons, the rest are `PMI-icons-` in `icon/pmi/`.

| Service | Icons |
|---|---|
| Seven Fundamental Principles | `principles/Seven-fundamental-principles`, `principles/*Humanity`, `principles/*Impartiality`, `principles/*Neutrality`, `principles/*Independence`, `principles/*Voluntary-service`, `principles/*Unity`, `principles/*Universality`, and a second version: `principles/Humanity-v2`, `principles/Impartiality-v2`, `principles/Neutrality-v2`, `principles/Independence-v2`, `principles/Voluntary-service-v2`, `principles/Unity-v2`, `principles/Universality-v2`. The default is the IFRC version (`*`); use `-v2` if the surrounding icons have red fills. Do not mix both in one view |
| Red Cross Youth (PMR) and volunteer development, training; KSR is the Volunteer Corps, TSR the Skilled Volunteers, SIBAT the Community-Based Action Team; PMR Mula, Madya, and Wira are the primary, junior high, and senior high school levels | `volunteers/Youth-and-volunteer-development`, `volunteers/Training`, `volunteers/Youth-volunteer-PMR`, `volunteers/Volunteer-corps-KSR`, `volunteers/Skilled-volunteer-TSR`, `volunteers/Community-action-team-SIBAT`, `volunteers/PMR-Mula`, `volunteers/PMR-Madya`, `volunteers/PMR-Wira` |
| Organisational activities and items: Jumbara (PMR jamboree), Temu Karya (volunteer gathering), General Assembly (Musyawarah), Headquarters (Markas), PMI Fundraising Month (Bulan Dana) | `volunteers/Jumbara`, `volunteers/Temu-Karya`, `volunteers/Member-card`, `volunteers/Certificate`, `volunteers/Uniform`, `movement/General-assembly`, `movement/Headquarters`, `finance/Fundraising-month` |
| Dissemination (of IHL and the Fundamental Principles), public relations, community engagement and accountability (CEA) feedback | `movement/Dissemination`, `communication/Public-relations`, `communication/Community-feedback` |
| Blood services / Blood Donor Unit (UDD) | `health/Blood-center`, `health/Blood-stock`, `health/Blood-type`, `health/*Blood-donation`, `transport/Blood-mobile-unit` |
| Blood groups and the donation process | `health/Blood-type-B`, `health/Blood-type-AB`, `health/Blood-type-O`, `health/Blood-rhesus`, `health/Platelets-and-plasma`, `health/Apheresis`, `health/Hemoglobin-check`, `health/Donor-chair`, `health/Blood-cooler-box`, `health/Donor-card` |
| Health services, hospitals, outbreaks | `health/Health-service`, `health/Hospital`, `health/Epidemic-preparedness`, `health/Dengue`, `health/Diarrhoea-cholera`, `health/Rabies` |
| Community health and assistive devices | `health/Maternal-child-health`, `health/Nutrition`, `health/Elderly-home-care`, `health/Wheelchair`, `health/Oxygen-cylinder` |
| WASH and hygiene promotion | `relief/*Water-and-sanitation-WASH`, `health/Hygiene-promotion` |
| Relief items | `relief/Hygiene-kit`, `relief/Family-kit`, `relief/Baby-kit`, `relief/School-kit`, `relief/Kitchen-set`, `relief/Tarpaulin`, `relief/Jerrycan`, `relief/Mosquito-net`, `relief/Sleeping-mat`, `relief/Foldable-jerrycan`, `relief/Floor-mat` |
| Clothing and personal items | `relief/Clothing`, `relief/Underwear`, `relief/Sarong`, `relief/Towel`, `relief/Footwear`, `relief/Holy-book`, `relief/Face-mask`, `relief/Diapers`, `relief/School-bag` |
| Food assistance | `relief/Food-package`, `relief/Rice`, `relief/Instant-noodles`, `relief/Biscuits`, `relief/Salted-eggs`, `relief/Shredded-meat-abon`, `relief/Canned-food`, `relief/Cooking-oil`, `relief/Ready-to-eat-meal`, `relief/Infant-formula` |
| Household items | `relief/Folding-bed`, `relief/Gas-stove`, `relief/Bucket`, `relief/Water-filter`, `relief/Solar-lamp`, `relief/Portable-radio` |
| Cleaning tools | `relief/Cleaning-kit`, `relief/Broom-and-mop`, `relief/Brush-and-dustpan`, `relief/Floor-squeegee`, `relief/Disinfectant-liquid` |
| Home repair and livelihoods | `relief/Shelter-tool-kit`, `relief/Roofing-sheet`, `relief/Plywood`, `relief/Cement`, `relief/Nails`, `relief/Paint`, `relief/Seedlings`, `relief/Fertilizer`, `finance/Voucher` |
| Relief distribution, Restoring Family Links (RFL), shelter, public kitchen | `relief/Relief-distribution`, `people/Restoring-family-links`, `people/I-am-safe`, `people/I-am-searching`, `relief/*Shelter`, `relief/Family-tent`, `relief/Public-kitchen` |
| Psychosocial Support (PSS) | `health/*PSS-psychosocial-support`, `health/Trauma-healing` |
| Information management (IM), emergency operations post (Posko), emergency operations centre (EOC), data and information centre (Pusdatin) | `operations/Information-management`, `operations/Command-post`, `operations/Emergency-operations-center`, `operations/Data-information-center` |
| Logistics, assessment, mapping | `transport/*Logistics`, `operations/Warehouse`, `operations/Assessment`, `operations/Mapping` |
| Cars | `transport/Double-cabin-pickup`, `transport/Water-tanker`, `transport/Relief-truck`, `transport/Tracked-vehicle-Hagglunds`, `transport/Mobile-kitchen`, `transport/Mobile-clinic` |
| Heavy and haulage equipment | `transport/Excavator`, `transport/Forklift`, `transport/Trailer` |
| Emergency ambulance, patient transport, hearse | `transport/Ambulance`, `transport/Patient-transport-ambulance`, `transport/Hearse` |
| Motorbikes, tricycles, boats | `transport/Scooter`, `transport/Motorcycle`, `transport/Cargo-tricycle`, `transport/Rescue-boat` |
| Equipment | `equipment/Water-pump`, `equipment/Water-treatment`, `equipment/Generator`, `equipment/Handheld-radio`, `equipment/Disinfectant-sprayer`, `equipment/Emergency-go-bag`, `equipment/Mud-pump`, `equipment/High-pressure-washer`, `equipment/Fogging-machine`, `equipment/Water-bladder`, `equipment/Tap-stand`, `equipment/Water-hose` |
| Work tools | `equipment/Hand-saw`, `equipment/Hammer`, `equipment/Hoe-and-shovel`, `equipment/Wheelbarrow`, `equipment/Tin-snips`, `equipment/Measuring-tape`, `equipment/Axe`, `equipment/Crowbar`, `equipment/Ladder`, `equipment/Toolbox` |
| Personal protective equipment | `equipment/Safety-gloves`, `equipment/Safety-boots`, `equipment/Safety-goggles`, `equipment/Hazmat-suit` |
| Power and communications | `equipment/Floodlight`, `equipment/Solar-panel`, `equipment/Cable-reel`, `equipment/Satellite-phone`, `equipment/Satellite-internet`, `equipment/Starlink`, `equipment/Radio-tower`, `equipment/GPS-device`, `equipment/Drone` |
| Field facilities | `equipment/Platoon-tent`, `equipment/Field-kitchen-unit`, `equipment/Portable-toilet`, `equipment/Folding-table-and-chair` |
| Field medical equipment | `equipment/Spinal-board`, `equipment/Neck-collar`, `equipment/Splint`, `equipment/AED`, `equipment/Blood-pressure-monitor`, `equipment/Infrared-thermometer`, `equipment/Body-bag` |
| Search and rescue | `equipment/Life-jacket`, `equipment/Rescue-rope`, `equipment/Chainsaw`, `equipment/Safety-helmet`, `equipment/Flashlight`, `equipment/Safety-harness`, `equipment/Carabiner`, `equipment/Hydraulic-cutter`, `equipment/Fire-extinguisher`, `equipment/Paddle`, `equipment/Outboard-motor`, `equipment/Diving-gear` |
| Before a disaster | `disasters/Mitigation`, `disasters/*Disaster-Preparedness`, `disasters/Early-warning-system`, `disasters/Anticipatory-action`, `disasters/Risk-awareness`, `environment/Tree-planting` |
| Additional hazard types | `disasters/Coastal-erosion`, `disasters/Flash-flood`, `disasters/Liquefaction`, `disasters/Settlement-fire`, `disasters/Transport-accident`, `disasters/Civil-unrest`, `disasters/Technological-failure`, `disasters/Landslide`, `disasters/Tsunami`, `disasters/Fallen-tree`, `disasters/Drowning`, `disasters/Industrial-accident`, `disasters/Terror-attack`, `disasters/Sabotage` |
| During a disaster | `disasters/Victim-evacuation`, `health/*First-aid-CPR`, `relief/*Tent`, `relief/*Water-tank` |
| After a disaster | `disasters/Public-facility-rehabilitation`, `disasters/Housing-reconstruction`, `disasters/Reconstruction`, `disasters/New-start`, `disasters/*Early-recovery`, `relief/*Livelihoods` |
| Protection and ICRC services (detention visits, weapon contamination, IHL, physical rehabilitation, management of the dead) | `people/Safeguarding`, `people/Detention-visit`, `disasters/Weapon-contamination`, `movement/International-humanitarian-law`, `health/Physical-rehabilitation`, `health/Dead-body-management` |

- Copy only the icon files you use into the target project, then change `/icon/...` to the asset folder path there. Write it from the site root.
- `icon-ifrc` needs a web server. If the HTML is opened straight from disk (`file://`), the browser blocks the mask and the icon does not show.
- Do not paste the content of SVGs prefixed `IFRC-icons-` or `additional-icons_` into HTML. The class names inside them (`.st0`, `.st1`) are the same in every file, so their colours override each other.
- The icons in `icon/pmi/` were made for this guide; they are not official IFRC or PMI icons. Change a drawing in `build-icons.mjs`, then run `node build-icons.mjs`; do not edit the SVG directly. The rules for adding icons are in [`CONTRIBUTING.md`](https://github.com/indrautomoputra/rc-style-guide/blob/main/CONTRIBUTING.md).
- `icon/ui/humanitarian/` holds solid icons for hazard types missing from `go-ifrc/humanitarian/`: `landslide`, `tsunami`, `coastal-erosion`, `fallen-tree`, `drowning`, `industrial-accident`, `civil-unrest`, `terror-attack`, `sabotage`, `flash-flood`, `liquefaction`, `settlement-fire`, `transport-accident`, `technological-failure`, `weapon-contamination`. Use them at small sizes (map markers, legends, labels); they may sit next to `go-ifrc/humanitarian/` icons because the style matches. They were made for this guide and are not official IFRC or PMI icons; change the drawings in the `padat` object in `build-icons.mjs`.
- Do not use the red cross, red crescent, or IFRC logo as a medical icon, decoration, or another project's identity. Those emblems are protected by law.
- Icons that contain those emblems: `sims-ifrc/movement/*Red-Cross-NS`, `sims-ifrc/movement/*Red-Crescent-NS`, `sims-ifrc/principles/*Independence`, plus `appeals`, `appeals-two`, `dref`, `sims`, and `red-cross-national-society` in `go-ifrc/humanitarian/`. Use them only to refer to the Movement or a National Society. `go-main` is the IFRC GO logo, so only use it to link there.
- Medical icons that contain a plus sign (`clinic`, `evac`, `emergency-response-unit`, `healthadvice`, `case-management`, `recovery` in `go-ifrc/humanitarian/`) must not be coloured red on a white background, because they would look like the red cross emblem.
- The icons in `icon/go-ifrc/` come from [IFRCGo/go-icons](https://github.com/IFRCGo/go-icons) version 2.0.2 (commit `7e43947`), MIT licence. Include [`LICENSE-go-icons`](icon/LICENSE-go-icons) if you copy them. Icons prefixed `IFRC-icons-` and `additional-icons_` come without a licence; make sure you have permission before using them outside IFRC/PMI.

## 25. Logo

PMI and IFRC logo rules for screens. This section can be sent to partners or donors who place the PMI logo. It is a summary, not an official guideline: the rules that apply are PMI's Guidelines for the Use of PMI's Organisational Identity (PMI Central Board Decree No. 010/KEP/PP-PMI/I/2024) and the [IFRC Brand System](https://brand.ifrc.org/ifrc-brand-system/basics/logo).

Both logos contain the red cross emblem, protected by Indonesian Law No. 1 of 2018 on Red Cross Affairs and the 1949 Geneva Conventions. Place them only on projects owned by PMI or official joint projects with PMI.

### Choose a logo

Use the files in the [`logo/`](logo) folder. Each file already contains the white background and clear space, so do not crop (except in the header, see Screen exception), recolour, or redraw them. The PMI primary logo is the first choice; the initial logo is for narrow or upright spaces. For profile pictures, use the avatar files below.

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

For social media profile pictures, apps, and official avatars: PMI uses the initial logo, IFRC uses the square logo. The avatar files are square with a white background, and the logo stays whole even when a platform crops it to a circle. Avatars are for official accounts only; personal accounts may not use the PMI logo as a profile picture.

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

### Logo elements

Each logo has three elements that may not be separated or changed. The white background is part of the logo, not decoration. The IFRC wordmark is in English only.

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

### Clear space

Clear space differs between PMI and IFRC.

- **PMI:** clear space is as wide as the red cross in the logo, on all four sides. The guidelines mark it with grey "+" crosses the size of that red cross, touching the outside of the logo.
- **IFRC:** x is the height of the emblems. The white container sits x/2 from the emblems and wordmark, then a square clear space of x lies outside the white container, marked with a cross at each corner.

Clear space stays free of text, images, and other logos. The official files already include it, so do not crop them, except in the header (see Screen exception).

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

Minimum PMI logo size: primary logo 3 cm, initial logo 1 cm. On screen, the file is at least 166px and 82px wide. Minimum IFRC logo size: horizontal 10 mm, square 8 mm.

**Screen exception.** The size and clear-space rules in the PMI guidelines are written for print. Applied as they are to a web header and footer, the logo becomes too large and out of proportion with everything else. So in the header the clear space is cropped and the logo shows at 73 x 28px; in the footer the logo is 56px tall. Outside the header and footer, the guidelines apply in full.

### Logo colours

The logos use only three colours: red, black, and white. The emblem is always red on white.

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

PMI's guidelines give the logo red as RGB 226, 10, 22 (CMYK 0, 100, 100, 0; Pantone 185 C). For screens, use `#E10A16` from the official SVG file; the RGB value in the guidelines is a print reference. IFRC red is CMYK 0, 98, 85, 0 (RGB 238, 36, 53) and its black is CMYK 50, 50, 50, 100. Use the files as they are; do not recolour them.

### Black and grayscale versions

Only for cases where full colour is impossible, such as newspapers, photocopies, or one-colour printing. On screen always use the colour version. The black PMI logo is 100% black and still on white. The grayscale IFRC logos come from the official 2024 IFRC package.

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

### Do and don't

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

Also not allowed: setting the lettering in capitals or changing its typeface, separating the emblem from the lettering, changing the emblem, turning the emblem white, adding an outline, translating the IFRC acronym, and using the emblem as decoration, a pattern, or an icon.

### With partner logos

As the organiser, the PMI logo is leftmost, largest, and seen first. Partner or sponsor logos are aligned to its right and smaller. The IFRC logo may be equal because PMI is an IFRC member. Event logos may not contain parts of the PMI logo; place them beside the PMI logo. PMI units and components do not make their own logos. For the IFRC logo, also follow IFRC's co-branding rules and the brand guidelines of partners and donors.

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

On a partner and sponsor page:

- Put partner logos in a grid of equal boxes. Set a maximum height, not width, so wide and square logos look balanced.
- Partner logos use the partner's own files. Do not recolour a partner logo to match the page.

### Logo in code

The parts above are for designers. This part is for developers who put the logo in an app, website or email. Header, footer, login form and error page examples with the logo are in their own components: Header, Footer, Forms, and Messages and results.

**Rules**

- Copy files from the `logo/` folder as they are into the project's assets, for example `public/logo/`. Do not paste the SVG markup into HTML and edit it, and do not change its colours with `fill` in CSS.
- If you optimise SVGs (SVGO or similar), make sure the `viewBox`, colours and white background stay. Compare the result with the original file before using it.
- Place the logo with `<img>`, not `background-image`. With `<img>` the logo has alternative text and page CSS does not reach it.
- Alternative text: `alt="Palang Merah Indonesia"` or `alt="IFRC"`. If the organisation name is already written right next to it, use `alt=""` so screen readers do not read it twice.
- Always set `width` and `height` attributes to the file's ratio, so the page does not shift when the logo loads. Size it with `width` in CSS and `height: auto`.
- Never go below the minimum size: PMI primary logo 166px, PMI initial logo 82px. The only exceptions are the web header and footer (see Screen exception). Do not force the PMI logo to the 20px height of the text logo `.site-logo` in the Header section.
- Do not use `object-fit: cover`, `border-radius`, `filter`, `opacity`, `mix-blend-mode` or shadows on the logo. `border-radius` is allowed only on the avatar files, which are made to be cropped to a circle. In dark mode the logo stays the same because it carries its own white background; do not flip it with `invert()`.
- Do not give the header logo `loading="lazy"`, because it is seen first. A footer logo may have it.
- Keep all logos in one component or one constant, so a new official file only needs changing in one place.
- Favicons, app icons and email have their own rules; see below.

**Component example (React)**

This component keeps all logos in one place. On ordinary pages it refuses sizes below the minimum; for the header and footer, use `tempat="header"` or `tempat="footer"` so the size follows the exceptions in the Header and Footer sections. The `w` and `h` numbers are the file's `viewBox`. The 120px IFRC minimum is an estimate from 10 mm; the IFRC page gives no pixel value.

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

**Print and PDF**

The letterhead follows the 2024 PMI organisation identity guideline (Pedoman Penggunaan Identitas Organisasi PMI), section Media Korespondensi. The size is A4 (210 x 297 mm).

- **First sheet:** the PMI primary logo at the top right, with a red accent band 20 mm high to its left. The band stops at the edge of the logo's clear space.
- **Next sheets:** plain paper with the PMI primary logo in the same place, without the band or the address. Make one `.cetak-halaman` for each sheet.
- **The address** goes at the bottom left of the first sheet, not beside the logo. The office or unit name is red, and the address is that of the local office.
- **The space below the logo** must stay free of any graphic, including a letterhead line.
- **The letter text** starts 40 mm from the top, with a 25 mm left margin and a 20 mm right margin.
- **Fonts:** Trebuchet MS for the text, Arial Narrow for the address. This is for letters only; app screens still use Inter.
- Use the SVG file so it stays sharp on paper. If the PDF tool does not support SVG, use a PNG of at least 300 dpi (about 565px for 47.6 mm wide).
- Decrees (Surat Keputusan) and organisation regulations use the PMI emblem, not this letterhead. Charters and certificates also have their own format. See the PMI guideline.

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

**Favicon, app icon and manifest**

PNG files are ready in `logo/pmi/png/` and `logo/ifrc/png/`, made from the avatar files: 32px for the favicon, 180px for the iPhone icon, and 192px and 512px for the manifest. Do not make icons from a logo you cropped yourself.

- SVG favicon for modern browsers, 32px PNG as a fallback.
- `theme-color` and `background_color` are white, so the app's splash screen does not put the logo on another colour.
- Partner accounts and apps do not use the PMI icon.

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

- The layout follows the PMI guideline: the message, then the signature, then the PMI primary logo at the very bottom. Do not put a logo or a red line at the top of the email.
- Signature order: name, office or unit, job title, office address, office and personal phone, then email address. Automatic emails from a system use the office or unit name as the sender.
- The font is Trebuchet MS, with Arial as the fallback.
- The logo cell has no `padding`, because the logo file already carries clear space that lines it up with the text.
- Many email apps do not show SVG and drop CSS in `<head>`. Use tables, styles written on the elements, and PNG.
- Use `logo-pmi-email-332.png`, shown at 166 x 96px (twice the size so it stays sharp). Set `width`, `height` and `alt`, because many apps hide images until the reader allows them.
- In a real email the image address must be complete (`https://...`), not `/logo/...`.
- Some email apps flip colours in dark mode. A PNG with a white background still shows as a white box; do not use a transparent PNG.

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

**Mobile app splash screen**

- Use the PMI initial logo in the middle of a white screen. Do not use a red or gradient background.
- Android adaptive icons are cropped to a circle or other shape by the system. Use the avatar file, because its content already fits inside a circle with its clear space.
- Do not add animation that changes the logo's shape, such as spinning, bouncing or breaking up the cross.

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

**Link preview image**

The image shown when a link is shared on WhatsApp or social media. `og-pmi-1200x630.png` in `logo/pmi/png/` has the PMI primary logo in the middle of a white background. For a specific page, make your own image with the logo top left on a white area, not on a photo.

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

**Storing assets**

- Keep logos in the project repo (for example `public/logo/`) or on your own CDN. Do not load the logo straight from pmi.or.id or another site, because the address can change.
- Keep the file names from the `logo/` folder, so they are easy to match when the official files are updated.
- If files are cached for a long time, add a version to the name or address (`logo-pmi-horizontal.svg?v=2024`), so a new logo is used right away.
- Do not bake the PMI logo into another image, such as a banner with the logo already on it. Place the logo as its own element so it can be replaced.
## 26. Charts

Decide the question being answered first, then the shape. The title says what it shows, the caption below gives the unit and period. All figures here are sample data.

| Question | Shape |
|---|---|
| How much right now? | A single figure (`kpi`, section 18), optionally with a small line |
| How has it changed? | Line; area for a single quantity such as stock; columns if there are few periods |
| Which is the largest? | Horizontal bars, sorted from largest |
| How do two things compare by region? | Grouped columns |
| Has the target been reached? | Bars with a target line, or `progress` (section 18) |
| Up or down? | Diverging |
| What share? | Composition; stacked columns for several regions; donut for a single total |
| What are the age and sex? | Population pyramid |
| How is it distributed? | Histogram |
| Are two measures related? | Scatter |
| When is it busiest? | Heatmap |
| When does each stage run? | Timeline |
| How many remain at each stage? | Horizontal bars, ordered by stage |
| Where? | Map (section 27) |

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

## 27. Maps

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

### Map rules

- **Markers** differ by icon and colour together. Take the icons from `icon/go-ifrc/humanitarian/`. Red for active events, orange for standby, navy for facilities.
- **Many markers:** from about 50 points, group them with the `Leaflet.markercluster` plugin.
- **Choropleth maps:** at most five classes, with their limits written in the legend, and areas without data labelled too. Use a ratio, for example per 1,000 people, if population sizes differ a lot.
- **Administrative boundaries** come from an official source, for example Indonesia's Geospatial Information Agency (BIG). Do not draw them yourself.
- **The red cross, red crescent, and red crystal emblems** are not used as markers, unless the location really belongs to a National Society.
- **Personal data:** do not show the homes, names, or contacts of aid recipients. Aggregate by village or district.
- **The OpenStreetMap servers** suit light use and come with no service guarantee. For busy apps or emergency response, use another tile provider or your own server; just change the address in `L.tileLayer`.
- **A map that says "Access blocked"** means the browser did not send the page address. Do not use `Referrer-Policy: no-referrer`, and open it through a web server, not `file://`.

## 28. Motion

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
