# RC Style Guide

<p align="center">
  <a href="https://github.com/indrautomoputra/rc-style-guide/releases/latest"><img src="https://img.shields.io/github/v/release/indrautomoputra/rc-style-guide?label=Version&style=for-the-badge&color=EE2435&display_name=tag" alt="Version"></a>
  <a href="https://hits.sh/github.com/indrautomoputra/rc-style-guide/"><img src="https://hits.sh/github.com/indrautomoputra/rc-style-guide.svg?label=Visits&style=for-the-badge&color=FF8200" alt="Visits"></a>
  <a href="https://github.com/indrautomoputra/rc-style-guide/graphs/contributors"><img src="https://img.shields.io/github/contributors/indrautomoputra/rc-style-guide?label=Contributors&style=for-the-badge&color=00AB84" alt="Contributors"></a>
  <a href="https://github.com/indrautomoputra/rc-style-guide/stargazers"><img src="https://img.shields.io/github/stars/indrautomoputra/rc-style-guide?label=Stars&style=for-the-badge&color=8DCDE2" alt="Stars"></a>
</p>

[Contributing guide](CONTRIBUTING.en.md) · [Code of conduct](KODE_ETIK.en.md)

This package holds everything an AI (Claude, Cursor, Copilot, and others) needs to reproduce the elearning-im site style in another project. Copy `README.md`, `01-fondasi.md`, and `02-komponen.md` (or their English versions `README.en.md`, `01-fondasi.en.md`, and `02-komponen.en.md`) into the target project. The AI does not need to see the original repo.

**Demo:** [indrautomoputra.github.io/rc-style-guide](https://indrautomoputra.github.io/rc-style-guide/)

[Bahasa Indonesia](README.md) · English

```text
git clone https://github.com/indrautomoputra/rc-style-guide.git
```

| File | Contents |
|---|---|
| `README.en.md` | How to use, required rules, workflow, checklist |
| [`SKILL.md`](SKILL.md) | Entry point when this folder is installed as an AI agent skill |
| [`01-fondasi.en.md`](01-fondasi.en.md) | Colours, fonts, spacing, radius, shadows, grid, dark mode, base CSS, interface writing |
| [`02-komponen.en.md`](02-komponen.en.md) | Copy-ready HTML and CSS for every component |
| [`icon/`](icon) | SVG icons in four main folders, each split by category: `go-ifrc/` (interface, from go-icons), `sims-ifrc/` (humanitarian services, official IFRC icons), `pmi/` (PMI services, made for this guide), and `ui/` (interface and DevOps, made for this guide) |
| [`logo/`](logo) | Official PMI logos (primary and initial) in `pmi/`, official IFRC logos in `ifrc/`. The `png/` folders hold the favicon and app icons (PMI and IFRC), plus the email logo and link preview image (PMI). Usage rules are in section 25 of `02-komponen.en.md`, which can also be sent to partners and donors |
| [`CONTRIBUTING.en.md`](CONTRIBUTING.en.md) | Rules for adding icons: canvas, stroke width, colours, names, and how to submit |
| [`demo.html`](demo.html) | The style guide viewable in a browser: rules, tokens, every component with its code, and the full icon library. Generated automatically, do not edit |
| `*.en.md` | English versions of README, 01-fondasi, 02-komponen, and CONTRIBUTING, used by the demo when EN is active. Every content change is written in both versions; their code blocks must be identical, or the build fails |
| `build-demo.mjs` | Run `node build-demo.mjs` after changing a `.md` file or the contents of `icon/` |
| `index.html` | GitHub Pages front page, opens `demo.html` straight away |
| `404.html` | The GitHub Pages error page, and the full Error pages example in section 23 of `02-komponen.en.md`: a PMI post scene and a catch-the-relief mini game, in one HTML file |
| [`icon/rc-style-guide.svg`](icon/rc-style-guide.svg) | This guide's icon, used in the header and browser tab |
| `demo-aset/` | Map snapshots for `demo.html` when opened without a web server |
| `build-icons.mjs` | Generates the icons in `icon/pmi/` and `icon/ui/`. Also turns designer SVGs in `icon/pmi-masuk/` into three colours. Run `node build-icons.mjs` after changing a drawing |
| `nama-ikon-id.json` | Indonesian icon and category names for the demo, used when ID is active, when searching, and for the Topic filter |

## Sample icons

This is only a small selection. Every icon can be searched in the "All icons" section of `demo.html`: download this repo, then open the file in a browser.

**Humanitarian services** (`icon/sims-ifrc/` and `icon/pmi/`), available in colour, black, and white:

![Sample humanitarian service icons](icon/contoh-humanitarian.svg)

**Interface and DevOps** (`icon/go-ifrc/` and `icon/ui/`), coloured by the text colour:

![Sample interface and DevOps icons](icon/contoh-ui.svg)

## How to use

1. Copy `README.md`, `01-fondasi.md`, and `02-komponen.md` into `docs/ui-style/` in the target project.
   If you need icons, also copy the files you use from `icon/`.
2. Paste one of the prompts below into the AI.
3. So the AI always remembers, add this line to `CLAUDE.md`, `AGENTS.md`, or the project's AI rules:

```text
Semua pekerjaan UI wajib mengikuti docs/ui-style/README.md, 01-fondasi.md, dan 02-komponen.md.
```

### Prompt: new project

```text
Baca docs/ui-style/README.md, 01-fondasi.md, dan 02-komponen.md sampai selesai sebelum menulis kode.
Bangun [HALAMAN/FITUR] dengan gaya itu. Stack: [HTML biasa / React / Vue / Tailwind / ...].
Warna aksen: [pakai merah bawaan / ganti ke #......].
Ikuti "Aturan wajib" dan "Langkah kerja". Terakhir, periksa semua butir "Checklist selesai"
dan laporkan mana yang lolos, mana yang belum, dan mana yang tidak kamu periksa.
```

### Prompt: restyling an existing project

```text
Baca docs/ui-style/README.md, 01-fondasi.md, dan 02-komponen.md sampai selesai.
Ubah tampilan [HALAMAN] ke gaya itu tanpa mengubah fungsi, isi teks, atau alur data.
Sebelum mengedit, buat tabel: komponen yang ada sekarang -> komponen di panduan.
Pakai ulang komponen dan token project ini kalau ada; ganti nilainya, jangan membuat sistem kedua.
Kerjakan satu halaman dulu, lalu tunjukkan hasilnya sebelum lanjut ke halaman lain.
```

### Prompt: checking the result

```text
Bandingkan UI [HALAMAN] dengan docs/ui-style/. Daftar setiap penyimpangan: file:baris,
nilai sekarang, nilai yang benar. Periksa mode terang, mode gelap, dan lebar 375px. Jangan edit dulu.
```

## The style in five sentences

1. Warm white background, warm grey text, bold and tight navy headings.
2. One accent colour, used sparingly: active menu, emphasis, focus ring. Errors and warnings use `--color-danger`, not the accent.
3. Cards are separated by a thin 1px border, not shadows. Shadows only appear on hover.
4. Buttons are pill-shaped; numbers and small labels use the mono font.
5. Just enough white space, no decoration without a purpose.

## Required rules

1. **Use tokens, not raw values.** Colours, fonts, radius, shadows, and spacing of 4px and up come from `01-fondasi.md`. What may be written directly: 1–3px borders, 1–3px micro gaps, fixed component sizes stated in `02-komponen.md`, the footer and code block colours given there, and third-party brand colours.
2. **Token names are roles, not colours.** `--color-white` means "card surface" and becomes almost black in dark mode. `--color-navy` means "main ink" and becomes almost white. Do not write per-component dark mode rules when the tokens already cover it.
3. **The primary button is navy, not the accent colour.** The accent is only for markers.
4. **Text on the accent uses `--color-on-accent`, text on danger or green uses `--color-on-status`,** not `#FFFFFF`. In dark mode that text must be dark.
5. **The faintest text is `--color-gray-500`.** `--color-gray-400` and lighter are only for borders and decoration because their contrast is too low.
6. **Status must never be shown by colour alone.** Add text or a symbol (✓, ✗, "Done").
7. **Keyboard focus must always be visible.** Never remove `outline` without a replacement.
8. **Use the right HTML element:** `<a>` to go to another page, `<button>` for actions, `<details>` for accordions.

## Don't

- Gradients, glass effects (except the header), heavy shadows, or coloured borders on ordinary cards.
- More than one primary button in a group.
- All-caps headings. Capitals are only for 12px small labels and table headers.
- Lines or dashes as decoration in front of headings, or a divider in every section. Spacing and heading size already separate them.
- Emoji as icons. Use SVGs from `icon/` or the characters → ← ↓ ✓ ✗.
- A third font, or weights above 700.
- Animations that repeat, bounce, or spin. Motion is only for hover, theme switching, accordions, and newly appearing content, at most 500ms. Exception: an icon or image gallery in the hero may change all at once every few seconds, as long as it stops when the tab is hidden and when `prefers-reduced-motion` is on (see [`02-komponen.en.md`](02-komponen.en.md#28-motion) section 28).
- Copying the PMI/IFRC logo, name, or photos of the original site into another project. Copy the style, not the identity. Exception: a PMI project or an official joint project with PMI uses the files in `logo/` following the Logo section.

## Workflow

1. **Get to know the project.** Find the stack, global CSS file, tokens, and existing components.
2. **Install the foundation.** Copy the token block and base CSS from `01-fondasi.md`, load the fonts, then add the theme script to `<head>`.
3. **Choose the accent.** If it is not the default red, follow "Changing the accent colour".
4. **Build the layout** from the skeleton in `01-fondasi.md` section 7, then fill it with components from `02-komponen.md`.
5. **Components not in the guide** are built from the closest pattern (see "Building new components").
6. **Check** with the checklist below, in a browser, not only from the code.

### Notes per stack

**Plain HTML/CSS.** Copy as is.

**React, Vue, Svelte.** Load the tokens and base CSS once in the global entry. One component per block in `02-komponen.md`; class names may stay the same. Variants become props, for example `<Button variant="primary">`. Put `data-theme` on `<html>`, not on a component. In server-rendered frameworks the theme script must be in the initial HTML so the screen does not flash.

**Tailwind v4.** Load the token block after Tailwind, outside `@layer`. Tokens that share a name with Tailwind defaults (`gray-*`, `white`, `text-*`, `radius-*`) replace Tailwind's values directly. Note that `text-base` becomes 14px. Add the following names:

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

For shadows use `shadow-[var(--shadow-md)]`. Tailwind's default spacing is already in multiples of 4px; use only steps 1, 2, 3, 4, 6, 8, 12, 16.

**Component libraries (shadcn/ui, MUI, and others).** Map the tokens to that library's theme variables. Do not override component styles one by one.

## Building new components

Derive them from these recipes, do not invent a new style:

| Need | Recipe |
|---|---|
| Content container | `white` background, 1px `gray-200` border, `lg` radius, `space-6` padding |
| Container inside a card | `gray-50` background, no border, `md` radius, `space-4` padding |
| Selectable row | at least 44px tall, 1px `gray-200` border, `md` radius, `gray-50` background on hover |
| Selected | `navy` border, `gray-100` background |
| Active/in progress | `red` border, plus `box-shadow: 0 0 0 3px` `red-soft` |
| Correct / wrong | `green` + `green-soft` / `danger` + `danger-soft` border and background |
| Disabled | `opacity` 0.3–0.55, `default` cursor |
| Small label | `text-xs`, capitals, 600, 0.04em letter spacing, `gray-500` (source or status labels may use a `gray-100` or `red-soft` background like a chip) |
| Dialog or popover | `white` background, `gray-200` border, `lg` radius, `shadow-lg` |
| Empty or loading | `gray-500` text, centred, `space-6` padding, no illustration |

## Done checklist

- [ ] No raw colour codes in component CSS apart from the footer, code blocks, and third-party brands.
- [ ] Padding, margin, and gap use `--space-*` (except 1–3px and sizes stated in the guide).
- [ ] Every `var(--...)` used is actually defined.
- [ ] Only one primary button per group, and it is navy.
- [ ] Light and dark mode both checked in a browser; no white flash on load.
- [ ] Text contrast at least 4.5:1 (3:1 for text 24px and up) in both modes.
- [ ] At 375px, 768px, and 1280px wide the page cannot be scrolled sideways.
- [ ] Every action can be reached with Tab and its focus is visible.
- [ ] Main touch targets at least 44px; secondary controls at least 32px.
- [ ] There is a skip-link, one `<h1>`, and heading levels do not skip.
- [ ] Transitions and animations are off when `prefers-reduced-motion` is on.
- [ ] The original site's identity (logo, name, photos) is not copied, except the official logo for a PMI project.

## Contributing

Want to contribute a new icon? Follow [`CONTRIBUTING.en.md`](CONTRIBUTING.en.md). Icons can be drawn in CorelDraw, Illustrator, Inkscape, or Figma, or written as code. Submit them through a pull request from a new branch (`fitur/<topic>` or `perbaikan/<topic>`), not straight to `main`; only the maintainers merge into `main`. In short:

| | Humanitarian services | Interface |
|---|---|---|
| Canvas | 500 × 500 | 24 × 24 |
| Stroke width | 16 | 2 |
| Main colour | Navy `#011E41` | Follows the text colour |
| Second colour | Red `#F5333F` | None |

## Sources

### Colours and icons

| Source | Used for |
|---|---|
| [IFRC Brand System: Colour](https://brand.ifrc.org/ifrc-brand-system/basics/colour) | Colour palette, see [`01-fondasi.en.md`](01-fondasi.en.md) section 10 |
| [IFRC Brand System: Icons](https://brand.ifrc.org/ifrc-brand-system/basics/icons) | Official IFRC icons, prefixed `IFRC-icons-` and `additional-icons_` |
| [SIMS Learning: Logos and Icons](https://learn-sims.org/style-guidance/logos-and-icons/) | Official IFRC icons and guidance on using logos and emblems |
| [IFRCGo/go-icons](https://github.com/IFRCGo/go-icons) | Interface icons in `icon/go-ifrc/`, MIT licence |

The icons in `icon/pmi/` and `icon/ui/` were made for this guide; they are not official IFRC or PMI icons.

### Fonts and maps

| Source | Used for |
|---|---|
| [Inter](https://rsms.me/inter/) and [Geist Mono](https://vercel.com/font) | Text font and code font, loaded from Google Fonts |
| [Leaflet](https://leafletjs.com/) | Interactive maps |
| [OpenStreetMap](https://www.openstreetmap.org/copyright) | Base map, © OpenStreetMap contributors |

### This guide

The source code and documentation are at [github.com/indrautomoputra/rc-style-guide](https://github.com/indrautomoputra/rc-style-guide).

<p align="center">
  <strong>Contributors</strong><br>
  <a href="https://github.com/indrautomoputra/rc-style-guide/graphs/contributors"><img src="https://contrib.rocks/image?repo=indrautomoputra/rc-style-guide" alt="Contributors"></a>
</p>
