// Merakit demo.html dari README.md, 01-fondasi.md, dan 02-komponen.md, supaya demo tidak pernah beda dari panduan.
import { readFileSync, writeFileSync } from 'node:fs';
import assert from 'node:assert/strict';

const read = (f) => readFileSync(new URL(f, import.meta.url), 'utf8').replaceAll('\r\n', '\n');
const blocks = (md, lang) => [...md.matchAll(new RegExp('^```' + lang + '\\n([\\s\\S]*?)^```$', 'gm'))].map((m) => m[1]);
const sections = (md) => md.split(/^## /m).slice(1).map((s) => {
  const [judul, ...isi] = s.split('\n');
  return { judul, isi: isi.join('\n') };
});

const readme = read('README.md');
const fondasi = read('01-fondasi.md');
const komponen = read('02-komponen.md');
const css = [...blocks(fondasi, 'css'), ...blocks(komponen, 'css')].join('\n');
const head = blocks(fondasi, 'text')[0];

const defined = new Set([...css.matchAll(/(--[\w-]+)\s*:/g)].map((m) => m[1]));
const missing = [...css.matchAll(/var\((--[\w-]+)\)/g)].map((m) => m[1]).filter((v) => !defined.has(v) && !['--v', '--icon'].includes(v)); // keduanya diisi lewat style di HTML
assert.deepEqual(missing, [], 'Token dipakai tetapi tidak didefinisikan');

// --- Markdown ke HTML. shortcut: hanya sintaks yang dipakai panduan ini, ganti dengan pustaka kalau butuh daftar bertingkat.
const esc = (s) => s.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
const slug = (s) => s.toLowerCase().replace(/[^\p{L}\p{N} -]/gu, '').trim().replaceAll(' ', '-');
const inline = (s) => esc(s).split(/(`[^`]+`)/).map((p) => (p.startsWith('`') ? `<code>${p.slice(1, -1)}</code>` : p)).join('')
  .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
  .replace(/\[(.+?)\]\((.+?)\)/g, (_, teks, url) => `<a href="${url.replace(/^0[12]-\w+\.md(?=#)/, '')}">${teks}</a>`);
const baris = (l) => l.split('|').slice(1, -1).map((c) => inline(c.trim()));

function teks(md) {
  return md.trim().split(/\n{2,}/).filter(Boolean).map((b) => {
    const l = b.split('\n');
    if (b.startsWith('### ')) return `<h3>${inline(b.slice(4))}</h3>`;
    if (b.startsWith('- [ ] ')) return `<ul class="checklist">${l.map((x) => `<li><label><input type="checkbox"> <span>${inline(x.slice(6))}</span></label></li>`).join('')}</ul>`;
    if (b.startsWith('- ')) return `<ul>${l.map((x) => `<li>${inline(x.slice(2))}</li>`).join('')}</ul>`;
    if (/^\d+\. /.test(b)) return `<ol>${l.map((x) => `<li>${inline(x.replace(/^\d+\. /, ''))}</li>`).join('')}</ol>`;
    if (b.startsWith('|')) {
      return `<div class="table-wrap" tabindex="0" role="region" aria-label="Tabel panduan"><table><thead><tr>${baris(l[0]).map((c) => `<th>${c}</th>`).join('')}</tr></thead><tbody>${l.slice(2).map((r) => `<tr>${baris(r).map((c) => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
    }
    return `<p>${inline(b)}</p>`;
  }).join('\n');
}

// --- Tampilan token, dibaca dari blok CSS
const nilai = (blok) => Object.fromEntries([...blok.matchAll(/(--[\w-]+):\s*([^;]+);/g)].map((m) => [m[1], m[2]]));
const terang = nilai(css.match(/:root \{[\s\S]*?\n\}/)[0]);
const gelap = nilai(css.match(/\[data-theme="dark"\] \{[\s\S]*?\n\}/)[0]);
const token = (awalan) => Object.keys(terang).filter((k) => k.startsWith(awalan));
const daftar = (awalan, contoh) => `<div class="demo-tokens">${token(awalan).map((k) => `<div>${contoh(k)}<code>${k}</code><small>${terang[k]}</small></div>`).join('')}</div>`;
const tampilan = {
  '2. Token': `<div class="demo-tokens">${token('--color-').map((k) => `<div><i class="demo-box" style="background:var(${k})"></i><code>${k}</code><small>Terang ${terang[k]}<br>Gelap ${gelap[k] ?? terang[k]}</small></div>`).join('')}</div>`,
  '3. Tipografi': `<div class="demo-type">${token('--text-').reverse().map((k) => `<div><span style="font-size:var(${k})">Contoh teks</span><code>${k} · ${terang[k]}</code></div>`).join('')}<div><span style="font-family:var(--font-mono)">JetBrains Mono 0123</span><code>--font-mono</code></div></div>`,
  '4. Spasi': `<div class="demo-type">${token('--space-').map((k) => `<div><i class="demo-bar" style="width:var(${k})"></i><code>${k} · ${terang[k]}</code></div>`).join('')}</div>`,
  '5. Radius, bayangan, gerak': daftar('--radius-', (k) => `<i class="demo-box" style="border-radius:var(${k})"></i>`) + daftar('--shadow-', (k) => `<i class="demo-box" style="box-shadow:var(${k})"></i>`),
};
for (const j of Object.keys(tampilan)) assert(fondasi.includes(`\n## ${j}\n`), `Bagian "${j}" tidak ada di 01-fondasi.md`);

// --- Contoh hidup
// Ikon ditanam sebagai data URI karena browser memblokir mask dari file://
const tanam = (s) => s.replace(/(?<=['"])\/(icon\/[^'"]+\.svg)/g, (_, p) => `data:image/svg+xml;base64,${readFileSync(new URL(p, import.meta.url)).toString('base64')}`);
const tanpaId = (s) => s.replace(/ (id|aria-controls)="(nav-toggle|theme-toggle|sidebar)"/g, '').replace(/^<a [^>]*skip-link.*\n/m, '');
const bingkai = { '2. Header': 'demo-frame demo-frame-header', '4. Sidebar': 'demo-frame demo-frame-sidebar', '3. Pencarian': 'demo-stage-search' };
const panggung = (judul, html) => `<div class="demo-stage ${bingkai[judul] ?? ''}">\n${tanam(tanpaId(html))}</div>`;
const NAMA = { html: 'HTML', css: 'CSS', js: 'JavaScript', text: 'HTML' };
const kode = (lang, isi) => `<details class="fold demo-code"><summary>Kode ${NAMA[lang]}</summary><pre tabindex="0"><code>${esc(isi)}</code></pre></details>`;

function bagian({ judul, isi }, hidup) {
  const badan = isi.split(/^(```\w+\n[\s\S]*?^```)$/m).map((p) => {
    const m = p.match(/^```(\w+)\n([\s\S]*?)```$/);
    if (!m) return p.trim() && `<div class="prose">${teks(p)}</div>`;
    return (hidup && m[1] === 'html' ? panggung(judul, m[2]) : '') + kode(m[1], m[2]);
  }).filter(Boolean).join('\n');
  return `<section class="demo-sec" id="${slug(judul)}">\n<h2>${esc(judul)}</h2>\n${tampilan[judul] ?? ''}${badan}\n</section>`;
}

const aturan = sections(readme).filter((s) => ['Aturan wajib', 'Jangan', 'Membuat komponen baru', 'Checklist selesai'].includes(s.judul));
assert.equal(aturan.length, 4, 'Bagian aturan di README.md berubah nama');
const grup = [['Aturan', aturan, false], ['Fondasi', sections(fondasi), false], ['Komponen', sections(komponen), true]];

const menu = grup.map(([nama, isi]) => `<li class="sep">${nama}</li>\n` + isi.map(({ judul }) => {
  const [, no, label] = judul.match(/^(?:(\d+)\. )?(.+)/);
  return `<li><a href="#${slug(judul)}">${no ? `<span class="num">${no.padStart(2, '0')}</span>` : ''}${esc(label)}</a></li>`;
}).join('\n')).join('\n');

const header = blocks(sections(komponen).find((s) => s.judul === '2. Header').isi, 'html')[0]
  .replace(/ *<div class="search">[\s\S]*?<\/div>\n/, '').replace('NamaProject', 'Panduan UI');

writeFileSync(new URL('demo.html', import.meta.url), `<!DOCTYPE html>
<!-- Dibuat oleh build-demo.mjs. Jangan diedit langsung. -->
<html lang="id">
<head>
${head}<title>Panduan UI modern minimalis</title>
<style>
${css}
/* Hanya untuk halaman demo */
.demo-group { margin-top: var(--space-16); font-family: var(--font-mono); font-size: var(--text-sm); color: var(--color-red); }
.demo-sec { padding: var(--space-8) 0; border-top: 1px solid var(--color-gray-200); }
.demo-group + .demo-sec { margin-top: var(--space-4); }
.demo-sec > h2 { margin-bottom: var(--space-4); }
.demo-sec > * + * { margin-top: var(--space-4); }
.demo-sec > .prose { font-size: var(--text-lg); }
.demo-sec > .prose .table-wrap, .demo-sec > .prose .checklist { margin: var(--space-4) 0; }
.demo-sec > .prose .checklist li { margin: 0; padding: 0; }
.demo-stage { padding: var(--space-6); border: 1px dashed var(--color-gray-300); border-radius: var(--radius-lg); }
/* transform membuat elemen position: fixed tetap di dalam bingkai */
.demo-stage-search { --header-height: 64px; min-height: 180px; transform: translateZ(0); }
@media (min-width: 769px) { .demo-stage-search .search-results { right: auto; left: 0; } }
.demo-frame { position: relative; overflow: hidden; padding: 0; transform: translateZ(0); }
.demo-frame-header { height: 120px; }
.demo-frame-sidebar { --header-height: 0px; height: 340px; }
.demo-frame-sidebar .sidebar { transform: none; visibility: visible; }
.demo-code pre { max-height: 420px; overflow: auto; padding: var(--space-4) var(--space-6); font-family: var(--font-mono); font-size: var(--text-sm); line-height: 1.6; color: var(--color-gray-800); }
.demo-tokens { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(200px, 100%), 1fr)); gap: var(--space-4); }
.demo-tokens code, .demo-type code { display: block; font-family: var(--font-mono); font-size: var(--text-xs); color: var(--color-gray-700); overflow-wrap: anywhere; }
.demo-tokens small { display: block; font-size: var(--text-xs); line-height: 1.5; color: var(--color-gray-500); }
.demo-box { display: block; height: 64px; margin-bottom: var(--space-2); border: 1px solid var(--color-gray-200); border-radius: var(--radius-md); background: var(--color-white); }
.demo-type > div { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: var(--space-1) var(--space-4); padding: var(--space-3) 0; border-bottom: 1px solid var(--color-gray-200); line-height: 1.2; color: var(--color-navy); }
.demo-bar { height: 16px; border-radius: 2px; background: var(--color-navy); }
</style>
</head>
<body>
${header}<aside id="sidebar" class="sidebar"><nav aria-label="Isi panduan"><ul class="side-nav">
${menu}
</ul></nav></aside>
<main id="main" class="main with-sidebar">
<header class="page-head">
<p class="eyebrow">Panduan gaya</p>
<h1>UI modern minimalis</h1>
<p class="page-lead">Aturan, fondasi, dan semua komponen beserta kodenya. Ganti tema lewat tombol di kanan atas.</p>
</header>
${grup.map(([nama, isi, hidup]) => `<p class="demo-group">${nama}</p>\n${isi.map((s) => bagian(s, hidup)).join('\n')}`).join('\n')}
</main>
<script>
${blocks(komponen, 'js').join('\n')}
// Hanya untuk halaman demo: tautan contoh tidak ke mana-mana, menu mengikuti posisi gulir
document.addEventListener('click', (e) => {
  if (e.target.closest('.demo-stage a')) e.preventDefault();
  if (e.target.closest('#sidebar a') && sidebar.classList.contains('open')) navBtn.click();
});
const amati = new IntersectionObserver((daftar) => {
  for (const { isIntersecting, target } of daftar) {
    if (!isIntersecting) continue;
    for (const a of sidebar.querySelectorAll('a')) {
      const aktif = a.hash === '#' + target.id;
      a.parentElement.classList.toggle('active', aktif);
      if (aktif) { a.setAttribute('aria-current', 'true'); sidebar.scrollTop = a.offsetTop - sidebar.clientHeight / 2; } else a.removeAttribute('aria-current');
    }
  }
}, { rootMargin: '-20% 0px -75% 0px' });
document.querySelectorAll('.demo-sec').forEach((s) => amati.observe(s));
</script>
</body>
</html>
`);
