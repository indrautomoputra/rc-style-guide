// Merakit demo.html dari blok kode di 01-fondasi.md dan 02-komponen.md, supaya demo tidak pernah beda dari panduan.
import { readFileSync, writeFileSync } from 'node:fs';
import assert from 'node:assert/strict';

const read = (f) => readFileSync(new URL(f, import.meta.url), 'utf8').replaceAll('\r\n', '\n');
const blocks = (md, lang) => [...md.matchAll(new RegExp('^```' + lang + '\\n([\\s\\S]*?)^```$', 'gm'))].map((m) => m[1]);

const fondasi = read('01-fondasi.md');
const komponen = read('02-komponen.md');
const css = [...blocks(fondasi, 'css'), ...blocks(komponen, 'css')].join('\n');
const head = blocks(fondasi, 'text')[0];

const html = {};
for (const part of komponen.split(/^## /m).slice(1)) {
  html[part.match(/^\d+\. (.+)/)[1]] = blocks(part, 'html').join('\n');
}
const { Header, Sidebar, Footer, ...isi } = html;
assert(head && Header && Sidebar && Footer, 'Blok head, Header, Sidebar, atau Footer tidak ditemukan');

const defined = new Set([...css.matchAll(/(--[\w-]+)\s*:/g)].map((m) => m[1]));
const missing = [...css.matchAll(/var\((--[\w-]+)\)/g)].map((m) => m[1]).filter((v) => !defined.has(v) && v !== '--v'); // --v diisi lewat style di HTML
assert.deepEqual(missing, [], 'Token dipakai tetapi tidak didefinisikan');

const main = Object.entries(isi).filter(([, h]) => h)
  .map(([nama, h]) => `<p class="demo-label">${nama}</p>\n${h}`).join('\n');

writeFileSync(new URL('demo.html', import.meta.url), `<!DOCTYPE html>
<!-- Dibuat oleh build-demo.mjs. Jangan diedit langsung. -->
<html lang="id">
<head>
${head}<title>Demo panduan UI</title>
<style>
${css}
.demo-label { margin: var(--space-12) 0 var(--space-4); font-family: var(--font-mono); font-size: var(--text-xs); color: var(--color-gray-500); }
</style>
</head>
<body>
${Header}${Sidebar}<main id="main" class="main with-sidebar">
${main}</main>
${Footer}<script>
${blocks(komponen, 'js').join('\n')}</script>
</body>
</html>
`);
