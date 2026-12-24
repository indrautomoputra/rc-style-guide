# 01. Foundations

Install this part once, before building any component.

## 1. The `<head>` section

The theme script must come before the CSS so the screen does not flash white in dark mode.

```text
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<script>try{if(localStorage.getItem('theme')==='dark')document.documentElement.setAttribute('data-theme','dark');if(localStorage.getItem('sidebar')==='tutup')document.documentElement.classList.add('sidebar-tutup')}catch(e){}</script>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;450;500;600;650;700&family=Geist+Mono:wght@400;500&display=swap" rel="stylesheet">
```

The default theme is light. The user's choice is stored in `localStorage` under the key `theme`. The same line adds the `sidebar-tutup` class if the user last closed the sidebar, so it does not flash open and then close.

## 2. Tokens

Copy in full. Every component depends on these names.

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

### Colour roles

| Token | Used for | Not used for |
|---|---|---|
| `--color-bg` | Page background, sidebar | Cards |
| `--color-white` | Surfaces: cards, inputs, tables | Text on the accent |
| `--color-navy` | Headings, bold text, primary button, dark blocks | Borders |
| `--color-red` | Active menu, emphasis, focus ring | Primary button, large backgrounds |
| `--color-red-soft` | Active menu background | Text |
| `--color-danger`, `--color-danger-soft` | Errors, warnings, delete | Ordinary emphasis |
| `--color-on-accent` | Text on the accent | Text on navy (use `--color-white`) |
| `--color-on-status` | Text on danger or green | Text on the accent |
| `--color-gray-50` | Table headers, boxes inside cards, row hover | |
| `--color-gray-100` | Chips, numbers, icon button hover | |
| `--color-gray-200` | Standard borders and dividers | |
| `--color-gray-300` | Borders on hover, secondary button border | Text |
| `--color-gray-400` | Choice borders on hover, decoration | Text |
| `--color-gray-500` | Faintest text: captions, labels, placeholders. Input and checkbox borders (contrast at least 3:1). The header search box may have a `gray-300` border that turns `gray-500` on hover, because the magnifier icon already identifies it | |
| `--color-gray-600` | Secondary text, menus | |
| `--color-gray-700` | Body text | |
| `--color-gray-800` | Input and code text | |
| `--color-green`, `--color-green-soft` | Correct, done, progress | Decoration |
| `--color-orange` | Medium priority, attention | Decoration |
| `--color-chart-*`, `--color-seq-*` | Charts and maps, see [`02-komponen.en.md`](02-komponen.en.md#26-charts) section 26 | Text, buttons, status |
| `--ifrc-*` | Colour fields by theme: the five IFRC secondary palettes, see section 10 | Text, buttons, status |

Rough colour share on one screen: 90% neutral, 8% navy, 2% accent.

### Changing the accent colour

Change only the values, not the token names. Example for a blue accent:

| Token | Light | Dark |
|---|---|---|
| `--color-red` | brand colour, contrast at least 4.5:1 against `#FAFAF9` | a lighter version, at least 4.5:1 against `#0C0C0C` |
| `--color-red-soft` | accent at alpha 0.08 | accent at alpha 0.12 |
| `--color-on-accent` | `#FFFFFF` if the contrast is 4.5:1, otherwise `#0C0C0C` | same |

Do not change `--color-danger`, `--color-danger-soft`, `--color-on-status`, and `--color-callout-critical-bg`. The error and warning status components already use them, so they stay red whatever the accent. If the accent is green, a correct status must still have the ✓ symbol so it is not confused with the active menu.

## 3. Typography

Inter for all text, including small labels and numbers (use `font-variant-numeric: tabular-nums` so figures line up). Geist Mono only for code.

| Role | Size | Weight | Line height | Letter spacing |
|---|---|---|---|---|
| Hero title | `clamp(var(--text-3xl), 4.4vw, 3.5rem)` | 700 | 1.05 | -0.045em |
| Page title | `clamp(2rem, 4vw, var(--text-4xl))` | 700 | 1.08 | -0.04em |
| Section title | `--text-2xl` | 650–700 | 1.2–1.25 | -0.02 to -0.03em |
| Section title in the left column | `--text-xl` | 650 | 1.25 | -0.02em |
| Subtitle | `--text-xl` | 600 | 1.4 | -0.02em |
| Card title | `--text-xl` | 600 | 1.35 | -0.02em |
| Page intro | `--text-xl` | 400, `gray-500` | 1.6 | |
| Reading text | `--text-lg` (16px) | 400, `gray-700` | 1.75 | |
| UI text, menus, card body | `--text-base` (14px) | 400–500 | 1.35–1.55 | |
| Caption | `--text-base` | 400–500 | 1.5 | |
| Small label, table header | `--text-xs`, capitals | 500–600 | | 0.04–0.06em |

- Maximum reading width `68ch`, intro `52ch`, page title `18ch`.
- Numbers that change or are compared use `font-variant-numeric: tabular-nums`.
- Heading levels differ by size and weight; their colour is always navy. Small accent-coloured or all-caps text is not a heading.
- One word or phrase in the hero title may be in the accent colour, no more.

## 4. Spacing

Scale 4, 8, 12, 16, 24, 32, 48, 64px. There is no 20px or 40px.

| Situation | Token |
|---|---|
| Icon to text | `space-2` or `space-3` |
| Between cards in a grid | `space-3` |
| Between form fields | `space-3` / `space-4` |
| Card title to body | `space-2` |
| Card padding | `space-6` (phone `space-4`) |
| Padding of a box inside a card | `space-4` or `space-6` |
| Table cell padding | `space-3 space-4` |
| Section title to content | `--section-head-gap` |
| Between sections | `--section-gap` |
| Page edge | `--gutter` |

## 5. Radius, shadow, motion

| Radius | For |
|---|---|
| 4–5px (direct) | Inline code, number chips, checkboxes |
| `--radius-sm` 6px | Menus, small cells, square badges |
| `--radius-md` 10px | Inputs, tables, answer choices, boxes inside cards |
| `--radius-lg` 14px | Cards |
| `--radius-full` | Buttons, chips, search |
| 24px (phone 18px) | Hero photo only |

| Shadow | For |
|---|---|
| no shadow | Cards at rest |
| `--shadow-md` | Cards on hover |
| `--shadow-lg` | Popovers, slide-in menu on phones, primary button hover |

- Hover on a clickable card: `gray-300` border, `shadow-md`, `translateY(-2px)`.
- When pressed: button `scale(0.97)`, card `scale(0.99)`, icon button `scale(0.94)`.
- The number on a card moves 3px to the right on hover.

| Motion | Duration | Token |
|---|---|---|
| Colour on hover and focus | 150ms | `--transition-fast` |
| Position and shadow, slide-in menu | 220ms | `--transition-normal` |
| Theme switch, opening an accordion | 300ms | `--transition-slow` |
| Newly appearing content, growing charts | 500ms | `--transition-enter` |

How to use motion when content appears is in [`02-komponen.en.md`](02-komponen.en.md#28-motion) section 28.

## 6. Base CSS

Place it right after the tokens.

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

## 7. Layout and grid

There are two page skeletons.

**A. Home page:** no sidebar, content centred at 1120px wide.

**B. Work or reading page:** fixed 64px header, a 272px sidebar that can be closed, content at most 1200px.

The `<body>` structure below must be followed. The header, sidebar, and footer contents are in [`02-komponen.en.md`](02-komponen.en.md). `id="main"` is the skip-link target, and the footer must come right after `<main>` so it also shifts away from the sidebar.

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

| Width | What changes |
|---|---|
| ≥ 1200px | Reading sections become two columns: a sticky 220px title, then the content |
| ≤ 1024px | Content padding shrinks, 5-column grids become 3 |
| ≤ 768px | The sidebar becomes a slide-in menu, `--section-gap` 24px, `--gutter` 16px, main cards 1 column |
| ≤ 420px | Small grids still at 2 columns become 1 |

Number of columns on desktop: summary cards 2, short cards 3, short steps 5. Always use `minmax(0, 1fr)` so long text does not push the grid off the screen.

## 8. Dark mode

Components that use tokens are correct automatically. What you need to handle yourself:

- **Logos, coloured icons, and charts as images:** provide two versions and show the one matching the theme. Except the PMI and IFRC logos: one version only, on a white background (section 25 in 02-komponen.en.md).
- **Navy blocks** (primary button, Summary) flip to light with dark text. That is intentional.
- **The footer and code blocks** stay dark in both themes, so their colours deliberately do not use theme tokens.

```css
.only-dark { display: none !important; }
[data-theme="dark"] .only-light { display: none !important; }
[data-theme="dark"] .only-dark { display: block !important; }
```

## 9. Icons and images

- Icons: take them from the `icon/` folder, see [`02-komponen.en.md`](02-komponen.en.md#24-icons-how-to-use) section 24. Interface icons show at 18–20px (up to 32px), card icons at 40px.
- If nothing fits, draw a line SVG: `viewBox="0 0 24 24"`, `stroke="currentColor"`, round caps. `stroke-width="2"` for sizes up to 32px, `1.5` for 40px card icons.
- Decorative icons get `aria-hidden="true"`. A button that contains only an icon must have an `aria-label`.
- Photos: one large photo in the hero, duotone allowed (accent + navy). Do not use small photos inside cards.
- Charts and maps: neutral colours for ordinary data, the accent only for highlighted data. See [`02-komponen.en.md`](02-komponen.en.md#26-charts) sections 26 and 27.

## 10. IFRC palette

Official colours from the [IFRC Brand System](https://brand.ifrc.org/ifrc-brand-system/basics/colour): one group of primary colours and five groups of secondary colours by content theme. RGB and HEX for screens, CMYK for print.

### Primary colours

The main colours. When in doubt, use this group.

| Colour | Token | HEX | RGB | CMYK (%) |
|---|---|---|---|---|
| IFRC red | `--ifrc-red` | `#EE2435` | 238, 36, 53 | 0, 98, 85, 0 |
| Black | `--ifrc-black` | `#000000` | 0, 0, 0 | 50, 50, 50, 100 |
| White | `--ifrc-white` | `#FFFFFF` | 255, 255, 255 | 0, 0, 0, 0 |
| IFRC dark blue | `--ifrc-navy` | `#011E41` | 1, 30, 65 | 100, 87, 42, 52 |

### Secondary colours: Climate and environment

For climate and environment material.

| Colour | Token | HEX | RGB | CMYK (%) |
|---|---|---|---|---|
| Dark green | `--ifrc-green-dark` | `#009775` | 0, 151, 117 | 100, 0, 68, 1 |
| Medium green | `--ifrc-green` | `#00AB84` | 0, 171, 132 | 96, 0, 68, 0 |
| Light green | `--ifrc-green-light` | `#47D7AC` | 71, 215, 172 | 55, 0, 45, 0 |

### Secondary colours: Health and wellbeing

For health and wellbeing material.

| Colour | Token | HEX | RGB | CMYK (%) |
|---|---|---|---|---|
| Dark blue | `--ifrc-blue-dark` | `#0F3A50` | 15, 58, 80 | 81, 28, 0, 69 |
| Medium blue | `--ifrc-blue` | `#8DCDE2` | 141, 205, 226 | 38, 9, 0, 11 |
| Light blue | `--ifrc-blue-light` | `#CCF5FC` | 204, 245, 252 | 19, 3, 0, 1 |

### Secondary colours: Migration and identity

For migration and identity material.

| Colour | Token | HEX | RGB | CMYK (%) |
|---|---|---|---|---|
| Medium orange | `--ifrc-orange` | `#FF8200` | 255, 130, 0 | 0, 49, 100, 0 |
| Light orange | `--ifrc-orange-light` | `#FFB25B` | 255, 178, 91 | 0, 30, 64, 0 |
| IFRC dark blue | `--ifrc-navy` | `#011E41` | 1, 30, 65 | 100, 87, 42, 52 |

### Secondary colours: Values, power and inclusion

For values, power, and inclusion material.

| Colour | Token | HEX | RGB | CMYK (%) |
|---|---|---|---|---|
| Dark purple | `--ifrc-purple-dark` | `#2E1A47` | 46, 26, 71 | 25, 63, 0, 27 |
| Medium purple | `--ifrc-purple` | `#512D6D` | 81, 45, 109 | 76, 100, 0, 18 |
| Light purple | `--ifrc-purple-light` | `#958DBE` | 149, 141, 190 | 50, 46, 0, 0 |

### Secondary colours: Disasters and crises

For disaster and crisis material.

| Colour | Token | HEX | RGB | CMYK (%) |
|---|---|---|---|---|
| IFRC dark blue | `--ifrc-navy` | `#011E41` | 1, 30, 65 | 100, 87, 42, 52 |
| Dark red | `--ifrc-red-dark` | `#D22730` | 210, 39, 48 | 0, 96, 82, 1 |
| IFRC red | `--ifrc-red` | `#EE2435` | 238, 36, 53 | 0, 98, 85, 0 |

### Using the palette in interfaces

Interfaces already use it through the ordinary tokens: `--color-navy` is IFRC navy, while `--color-red` and `--color-danger` are IFRC dark red. The main red `#EE2435` has only 4.25:1 contrast on white, so it is not used for small text. In dark mode the ordinary tokens switch to lighter versions, while `--ifrc-*` stay the same.

| Background | Text colour on it |
|---|---|
| `--ifrc-red-dark`, `--ifrc-navy`, `--ifrc-blue-dark`, `--ifrc-purple-dark`, `--ifrc-purple`, `--ifrc-black` | `--ifrc-white` |
| `--ifrc-red` | White, only for text 24px and up |
| `--ifrc-green`, `--ifrc-green-light`, `--ifrc-blue`, `--ifrc-blue-light`, `--ifrc-orange`, `--ifrc-orange-light`, `--ifrc-purple-light`, `--ifrc-white` | `--ifrc-navy` |
| `--ifrc-green-dark` | `--ifrc-navy`, only for text 24px and up |

- `--ifrc-*` is for colour fields: covers, opening blocks, illustrations, and print material. Buttons, menus, text, and status keep using `--color-*`.
- One page uses one theme; do not mix several themes.
- Charts with several series keep using `--color-chart-*`, because those colours have been tested for colour blindness. Single-series charts may use a theme colour with at least 3:1 contrast against the background.

## 11. Interface writing

The words on buttons, messages and titles shape how official the product feels. These rules cover on-screen text, not the content itself.

- **Address:** "you". In the Indonesian version, use "Anda" with a capital A.
- **Capitals:** only at the start of a sentence and for proper names, including titles and buttons: "Create report", not "Create Report".
- **Buttons:** a verb, plus a noun when needed: "Save", "Create report", "Download certificate". Not "OK", "Yes", "Submit" or "Click here".
- **One term per thing:** pick one and use it on every screen, for example "Sign in" and "Sign out", not a mix of "Login", "Log in" and "Sign in".
- **Error messages:** say what happened and what to do, without blame and without exclamation marks: "Email is empty." not "Error! Field required!".
- **Success messages:** short and naming the result: "Report saved."
- **Abbreviations:** spell them out the first time on a page, for example "Blood Donor Unit (UDD)".
- **Numbers and time:** "24 December 2026", "2:30 pm", "1,250 volunteers", "2.5 kg". The Indonesian version uses Indonesian conventions.

| Avoid | Use |
|---|---|
| Submit | Send |
| Data saved successfully! | Data saved. |
| An error occurred. | Data not saved. Check your connection, then try again. |
| Are you sure? | Delete this report? |
| Click here to download | Download the guide (PDF, 2 MB) |
