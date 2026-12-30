// Merakit demo.html dari README.md, 01-fondasi.md, 02-komponen.md, CONTRIBUTING.md, dan isi icon/, supaya demo tidak pernah beda dari panduan.
// Juga membuat icon/contoh-*.svg, lembar contoh yang tampil di README.md.
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import assert from 'node:assert/strict';

// Blok HTML lencana dan avatar di README hanya untuk GitHub
const read = (f) => readFileSync(new URL(f, import.meta.url), 'utf8').replaceAll('\r\n', '\n').replace(/\n*<p align="center">[\s\S]*?<\/p>\n*/g, '\n\n');
const blocks = (md, lang) => [...md.matchAll(new RegExp('^```' + lang + '\\n([\\s\\S]*?)^```$', 'gm'))].map((m) => m[1]);
const sections = (md) => md.split(/^## /m).slice(1).map((s) => {
  const [judul, ...isi] = s.split('\n');
  return { judul, isi: isi.join('\n') };
});

const readme = read('README.md');
const fondasi = read('01-fondasi.md');
const komponen = read('02-komponen.md');
// Versi Inggris: bagian ke-n harus pasangan bagian ke-n versi Indonesia, dengan blok kode yang sama
const slugEn = new Map(); // judul Inggris -> id bagian di demo (dari judul Indonesia), untuk tautan di teks Inggris
const duaBahasa = (idMd, enMd, nama) => {
  const a = sections(idMd), b = sections(enMd);
  assert.equal(b.length, a.length, `Jumlah bagian ${nama}.en.md berbeda dari ${nama}.md`);
  return a.map((s, i) => {
    assert.deepEqual(blocks(b[i].isi, '\\w+'), blocks(s.isi, '\\w+'), `Blok kode bagian "${s.judul}" di ${nama}.en.md berbeda`);
    const sub = (t) => t.split(/^```[\s\S]*?^```$/m).map((p) => p.match(/^### /gm)?.length ?? 0); // pencarian di demo memasangkan subjudul ID dan EN menurut urutan
    assert.deepEqual(sub(b[i].isi), sub(s.isi), `Jumlah subjudul bagian "${s.judul}" di ${nama}.en.md berbeda`);
    slugEn.set(slug(b[i].judul), slug(s.judul));
    return { ...s, isiEn: b[i].isi };
  });
};
const css = [...blocks(fondasi, 'css'), ...blocks(komponen, 'css')].join('\n');
const head = blocks(fondasi, 'text')[0];

const defined = new Set([...css.matchAll(/(--[\w-]+)\s*:/g)].map((m) => m[1]));
const missing = [...css.matchAll(/var\((--[\w-]+)\)/g)].map((m) => m[1]).filter((v) => !defined.has(v) && !['--v', '--icon', '--a', '--b', '--c', '--x', '--t', '--s'].includes(v)); // semuanya diisi lewat style di HTML
assert.deepEqual(missing, [], 'Token dipakai tetapi tidak didefinisikan');

// --- Markdown ke HTML. shortcut: hanya sintaks yang dipakai panduan ini, ganti dengan pustaka kalau butuh daftar bertingkat.
const esc = (s) => s.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
const slug = (s) => s.toLowerCase().replace(/[^\p{L}\p{N} -]/gu, '').trim().replaceAll(' ', '-');
const inline = (s) => esc(s).split(/(`[^`]+`)/).map((p) => (p.startsWith('`') ? `<code>${p.slice(1, -1)}</code>` : p)).join('')
  .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
  .replace(/\[(.+?)\]\((.+?)\)/g, (_, teks, url) => `<a href="${url.replace(/^0[12]-\w+(\.en)?\.md(?=#)/, '').replace(/^(https.*\/)?CONTRIBUTING(\.en)?\.md$/, '#kontribusi-ikon').replace(/^#(.+)$/, (h, id) => '#' + (slugEn.get(id) ?? id))}"${url.endsWith(".svg") ? " download" : ""}>${teks}</a>`);
const baris = (l) => l.split('|').slice(1, -1).map((c) => inline(c.trim()));

// Tabel palet tampil sebagai kartu warna. HEX dan RGB di tabel harus sama dengan token di :root.
const palet = (l) => `<div class="reveal demo-tokens demo-palet">${l.map((x) => {
  const [nama, token, hex, rgb, cmyk] = x.split('|').slice(1, -1).map((c) => c.trim().replaceAll('`', ''));
  assert(fondasi.includes(`${token}: ${hex};`), `Warna ${token} di tabel palet berbeda dari :root`);
  assert.equal(rgb, hex.match(/\w\w/g).map((h) => parseInt(h, 16)).join(', '), `RGB ${token} tidak cocok dengan ${hex}`);
  return `<div><i class="demo-box" style="background:var(${token})"></i><strong>${esc(nama)}</strong><code>${token}</code><small>HEX ${hex}<br>RGB ${rgb}<br>CMYK ${cmyk}</small></div>`;
}).join('')}</div>`;

// Contoh yang hanya tampil di demo, dipasang tepat di bawah subjudul (kunci: judul Indonesia dan Inggris)
const contohSub = {};
const sisip = (judul) => (contohSub[judul] ? `<div class="reveal demo-contoh">${contohSub[judul]}</div>` : '');

function teks(md) {
  return md.trim().split(/\n{2,}/).filter(Boolean).map((b) => {
    const l = b.split('\n');
    if (b.startsWith('### ')) return `<h4>${inline(b.slice(4))}</h4>${sisip(b.slice(4))}`;
    if (b.startsWith('#### ')) return `<h5>${inline(b.slice(5))}</h5>${sisip(b.slice(5))}`;
    if (b.startsWith('- [ ] ')) return `<ul class="checklist">${l.map((x) => `<li><label><input type="checkbox"> <span>${inline(x.slice(6))}</span></label></li>`).join('')}</ul>`;
    if (b.startsWith('- ')) return `<ul>${l.map((x) => `<li>${inline(x.slice(2))}</li>`).join('')}</ul>`;
    if (/^\d+\. /.test(b)) return `<ol>${l.map((x) => `<li>${inline(x.replace(/^\d+\. /, ''))}</li>`).join('')}</ol>`;
    if (/^\| (Warna|Colour) \| Token \| HEX/.test(b)) return palet(l.slice(2));
    if (/^\| (Layanan|Service) \| (Ikon|Icons) \|/.test(b)) return padanan(l);
    if (b.startsWith('|')) {
      return `<div class="table-wrap" tabindex="0" role="region" aria-label="Tabel panduan"><table><thead><tr>${baris(l[0]).map((c) => `<th>${c}</th>`).join('')}</tr></thead><tbody>${l.slice(2).map((r) => `<tr>${baris(r).map((c) => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
    }
    return `<p>${inline(b)}</p>${sisip(b.match(/^\*\*([^*]+)\*\*$/)?.[1])}`;
  }).join('\n');
}

// Teks penjelasan tampil dalam dua bahasa; CSS menyembunyikan yang tidak aktif
const prosa = (id, en) => (id.trim() ? `<div class="prose"${en == null ? '' : ' data-lang="id"'}>${teks(id)}</div>` : '') + (en?.trim() ? `<div class="prose" data-lang="en">${teks(en)}</div>` : '');

// --- Tampilan token, dibaca dari blok CSS
const nilai = (blok) => Object.fromEntries([...blok.matchAll(/(--[\w-]+):\s*([^;]+);/g)].map((m) => [m[1], m[2]]));
const terang = nilai(css.match(/:root \{[\s\S]*?\n\}/)[0]);
const gelap = nilai(css.match(/\[data-theme="dark"\] \{[\s\S]*?\n\}/)[0]);
const token = (awalan) => Object.keys(terang).filter((k) => k.startsWith(awalan));
const daftar = (awalan, contoh) => `<div class="reveal demo-tokens">${token(awalan).map((k) => `<div>${contoh(k)}<code>${k}</code><small>${terang[k]}</small></div>`).join('')}</div>`;
const tampilan = {
  '2. Token': `<div class="reveal demo-tokens">${token('--color-').map((k) => `<div><i class="demo-box" style="background:var(${k})"></i><code>${k}</code><small><span data-en="Light">Terang</span> ${terang[k]}<br><span data-en="Dark">Gelap</span> ${gelap[k] ?? terang[k]}</small></div>`).join('')}</div>`,
  '3. Tipografi': `<div class="reveal demo-type">${token('--text-').reverse().map((k) => `<div><span style="font-size:var(${k})">Contoh teks</span><code>${k} · ${terang[k]}</code></div>`).join('')}<div><span style="font-family:var(--font-mono)">Geist Mono 0123</span><code>--font-mono</code></div></div>`,
  '4. Spasi': `<div class="reveal demo-type">${token('--space-').map((k) => `<div><i class="demo-bar" style="width:var(${k})"></i><code>${k} · ${terang[k]}</code></div>`).join('')}</div>`,
  '5. Radius, bayangan, gerak': daftar('--radius-', (k) => `<i class="demo-box" style="border-radius:var(${k})"></i>`) + daftar('--shadow-', (k) => `<i class="demo-box" style="box-shadow:var(${k})"></i>`),
};
// Palet IFRC ikut tampil di bagian Token; isinya diambil dari bagian 10 supaya hanya ditulis sekali
const readmeS = duaBahasa(readme, read('README.en.md'), 'README');
const fondasiS = duaBahasa(fondasi, read('01-fondasi.en.md'), '01-fondasi');
const komponenS = duaBahasa(komponen, read('02-komponen.en.md'), '02-komponen');
const palet10 = fondasiS.find((s) => s.judul === '10. Palet IFRC'), ambilPalet = (t) => t.match(/### Primary colours[\s\S]*?(?=\n### (Memakai|Using))/)[0];
tampilan['2. Token'] = `<div class="prose"><h4 data-en="Interface tokens">Token antarmuka</h4></div>${tampilan['2. Token']}${prosa(ambilPalet(palet10.isi), ambilPalet(palet10.isiEn))}`;
for (const j of Object.keys(tampilan)) assert(fondasi.includes(`\n## ${j}\n`), `Bagian "${j}" tidak ada di 01-fondasi.md`);

// --- Contoh hidup
// Ikon ditanam sebagai data URI karena browser memblokir mask dari file://
const tanam = (s) => s.replace(/(?<=['"])\/((?:icon|logo)\/[^'"]+\.(svg|png))/g, (_, p, ext) => `data:image/${ext === 'svg' ? 'svg+xml' : 'png'};base64,${readFileSync(new URL(p, import.meta.url)).toString('base64')}`);
const tanpaId = (s) => s.replace(/ (id|aria-controls)="(nav-toggle|theme-toggle|lang-toggle|sidebar)"/g, '').replace(/ autofocus(?=[ >])/g, '').replace(/^<a [^>]*skip-link.*\n/m, '');
const bingkai = { '3. Sidebar': 'demo-frame demo-frame-sidebar reveal', '2. Pencarian': 'demo-stage-search' };
// Contoh sidebar tampil di dalam halaman tiruan: header bagian 1 di atas, hero di kanan. Judul hero diisi skrip dari menu aktif.
const halamanTiruan = (sidebar) => `${blocks(komponen, 'html')[0].replace('<div class="site-tools">', '<div class="site-tools" inert>')}${sidebar}<div class="demo-isi" inert>
<div class="demo-isi-hero"><div><p class="eyebrow-pill" data-en="Volunteer guide">Panduan relawan</p><strong class="demo-isi-judul"></strong><p data-en="One sentence about what readers will find on this page.">Satu kalimat tentang apa yang akan ditemukan pembaca di halaman ini.</p><div class="actions"><span class="btn btn-primary" data-en="Start reading">Mulai membaca</span><span class="btn btn-ghost" data-en="Download">Unduh</span></div></div><span class="demo-isi-gambar"><img src="/icon/pmi/disasters/colour/PMI-icons-colour_Victim-evacuation.svg" alt=""></span></div>
<div class="demo-isi-kartu"><div class="card"><i></i><i></i></div><div class="card"><i></i><i></i></div></div>
</div>`;
const panggung = (judul, asli, html = judul === '3. Sidebar' ? halamanTiruan(asli) : asli) => `<div class="demo-stage ${bingkai[judul] ?? (html.includes('class="site-header') ? 'demo-frame demo-frame-header' : null) ?? (html.includes('reveal') ? '' : 'reveal')}">\n${tanam(tanpaId(html))}</div>`;
// Pewarna kode. shortcut: regex untuk contoh di panduan ini saja, ganti dengan Shiki kalau butuh bahasa atau sintaks lain.
const POLA = {
  css: /(?<com>\/\*[\s\S]*?\*\/)|(?<key>@[\w-]+)|(?<sel>(?<=^|[{}]\s*|\*\/\s*)[^\s{}@/;][^{};]*(?=\s*\{))|(?<str>'[^'\n]*'|"[^"\n]*")|(?<attr>--[\w-]+|[\w-]+(?=:\s))|(?<num>#[\da-f]{3,8}\b|(?<![\w-])-?\d*\.?\d+(?:[a-z]+|%)?)|(?<fn>[\w-]+(?=\())/gi,
  html: /(?<com><!--[\s\S]*?-->)|(?<tag><\/?[a-z][\w-]*|\/?>)|(?<attr>[\w:-]+(?==["']))|(?<str>"[^"]*")/gi,
  js: /(?<com>\/\/.*)|(?<str>'[^'\n]*'|`[^`]*`)|(?<key>\b(?:const|let|if|else|return|for|of|new|try|catch|function|true|false|null)\b)|(?<num>\b\d+\b)|(?<fn>[\w$]+(?=\())/g,
  get jsx() { return this.js; }, // jsx hanya ditampilkan, tidak dijalankan di demo
};
function warnai(lang, s) {
  let hasil = '', i = 0;
  for (const m of POLA[lang] ? s.matchAll(POLA[lang]) : []) {
    const jenis = Object.keys(m.groups).find((k) => m.groups[k] !== undefined);
    hasil += `${esc(s.slice(i, m.index))}<span class="c-${jenis}">${esc(m[0])}</span>`;
    i = m.index + m[0].length;
  }
  hasil += esc(s.slice(i));
  assert.equal(hasil.replace(/<\/?span[^>]*>/g, ''), esc(s), 'Pewarna mengubah isi kode');
  return hasil;
}
const NAMA = { html: 'HTML', css: 'CSS', js: 'JavaScript', jsx: 'React', json: 'JSON' };
const kode = (blok, isi) => {
  const lang = blok === 'text' ? 'html' : blok; // satu-satunya blok text yang tampil adalah isi <head>
  return `<details class="fold demo-code"><summary><span data-en="${NAMA[lang]} code">Kode ${NAMA[lang]}</span></summary><pre class="code" tabindex="0"><code>${warnai(lang, isi)}</code></pre></details>`;
};

// Terjemahan Inggris untuk judul dan teks antarmuka demo. Isi panduan tetap berbahasa Indonesia.
const inggris = {
  'Bagian <head>': 'The <head> section', Token: 'Tokens', Tipografi: 'Typography', Spasi: 'Spacing', 'Radius, bayangan, gerak': 'Radius, shadow, motion',
  'CSS dasar': 'Base CSS', 'Layout dan grid': 'Layout and grid', 'Mode gelap': 'Dark mode', 'Ikon dan gambar': 'Icons and images', 'Palet IFRC': 'IFRC palette', 'Gaya bahasa antarmuka': 'Interface writing',
  Tombol: 'Buttons', Header: 'Header', Pencarian: 'Search', Sidebar: 'Sidebar', Breadcrumb: 'Breadcrumb', 'Hero halaman depan': 'Home hero',
  'Kepala halaman isi': 'Page header', Kartu: 'Cards', 'Chip dan badge': 'Chips and badges', 'Section bacaan': 'Reading section', 'Teks bacaan': 'Body text',
  'Daftar isi dan lipatan': 'Contents and accordion', 'Langkah bernomor': 'Numbered steps', Checklist: 'Checklist', Tabel: 'Tables', Form: 'Forms',
  'Pilihan jawaban': 'Choices', 'Pesan dan hasil': 'Messages and results', 'Kemajuan dan angka': 'Progress and stats', 'Alur langkah': 'Step flow',
  'Kartu unduhan': 'Download cards', 'Sebelumnya dan berikutnya': 'Previous and next', Footer: 'Footer', 'Ikon: cara pakai': 'Icons: how to use', Grafik: 'Charts', Peta: 'Maps', Gerak: 'Motion', Logo: 'Logo',
  'Aturan wajib': 'Required rules', Jangan: "Don't", 'Membuat komponen baru': 'Building new components', 'Checklist selesai': 'Done checklist',
  'Semua ikon': 'All icons', 'Kontribusi ikon': 'Contributing icons', Sumber: 'Sources',
  Aturan: 'Rules', Fondasi: 'Foundations', Komponen: 'Components', Pustaka: 'Library',
};
const en = (id) => { const v = inggris[id.replaceAll('`', '')]; assert(v, `Terjemahan Inggris belum ada untuk "${id}" di build-demo.mjs`); return v; };
// Judul bernomor: nomornya tetap, labelnya diterjemahkan
const enJudul = (judul) => { const [, no, label] = judul.match(/^(\d+\. )?(.+)/); return (no ?? '') + en(label); };

const potong = (t) => t.split(/^(```\w+\n[\s\S]*?^```)$/m);
function bagian({ judul, isi, isiEn }, hidup) {
  const en = isiEn == null ? null : potong(isiEn);
  const badan = potong(isi).map((p, i) => {
    const m = p.match(/^```(\w+)\n([\s\S]*?)```$/);
    if (!m) return prosa(p, en?.[i]);
    return (hidup && m[1] === 'html' ? panggung(judul, m[2]) : '') + kode(m[1], m[2]);
  }).filter(Boolean).join('\n');
  return `<section class="demo-sec" id="${slug(judul)}">\n<h3 data-en="${esc(enJudul(judul))}">${esc(judul.replaceAll("`", ""))}</h3>\n${tampilan[judul] ?? ''}${badan}\n</section>`;
}

// --- Pustaka ikon: satu kotak per ikon. Gambarnya baru dipasang saat kategori dibuka; ribuan <img> sekaligus membuat halaman macet.
const berkas = ['go-ifrc', 'sims-ifrc', 'pmi', 'ui'].flatMap((besar) => readdirSync(new URL(`icon/${besar}/`, import.meta.url), { recursive: true })
  .map((f) => `${besar}/${f.replaceAll('\\', '/')}`).filter((f) => f.endsWith('.svg') && !f.includes('/eps/')).sort((a, b) => a.localeCompare(b)));
// Sumber ikon dari folder besarnya: go-ifrc, sims-ifrc, atau pmi dan ui (dibuat untuk panduan ini)
const sumberIkon = (f) => ({ 'go-ifrc': 'go', 'sims-ifrc': 'sims' })[f.split('/')[0]] ?? 'baru';
const labelSumber = { sims: 'SIMS', go: 'GO', baru: 'PMI' };
const pustaka = {};
// Demo dikelompokkan menurut jenis pakai, bukan folder: ikon antarmuka GO dan buatan sendiri satu gaya, jadi kategorinya digabung
const grupIkon = [
  ['pmi', 'PMI', 'Ikon layanan PMI, detail dan berwarna dengan gaya yang sama seperti SIMS. Untuk infografis, kartu, dan peta, ukuran 40px ke atas.'],
  ['sims-ifrc', 'SIMS', 'Ikon resmi IFRC, detail dan berwarna. Untuk infografis, kartu, dan peta, ukuran 40px ke atas.'],
  ['antarmuka', 'Antarmuka', 'Ikon garis sederhana untuk tombol, menu, status, DevOps, dan penanda peta, ukuran 18–24px. Warnanya mengikuti teks.'],
];
const ketEn = [
  'PMI service icons, detailed and in colour, in the same style as SIMS. For infographics, cards, and maps, 40px and up.',
  'Official IFRC icons, detailed and in colour. For infographics, cards, and maps, 40px and up.',
  'Simple line icons for buttons, menus, status, DevOps, and map markers, 18–24px. Colour follows the text.',
];
assert.equal(ketEn.length, grupIkon.length, 'Jumlah terjemahan keterangan grup ikon tidak sama dengan grupIkon');
const kategoriDemo = (k) => k.replace(/^(go-ifrc|ui)\//, 'antarmuka/');
for (const f of berkas) {
  const [, kategori, warna, berkasIkon] = f.match(/^(.+?\/.+?)\/(?:(black|white|colour)\/)?([^/]+)\.svg$/);
  assert(/^[\w./-]+$/.test(f), `Nama file ikon hanya boleh huruf biasa, angka, - dan _: ${f}`);
  assert(warna || /^(go-ifrc|ui)\//.test(f), `Ikon padat harus di icon/go-ifrc/ atau icon/ui/, bukan ${f}`);
  assert(f.startsWith('pmi/') === berkasIkon.startsWith('PMI-'), `Awalan PMI-icons- hanya untuk icon/pmi/: ${f}`);
  const nama = berkasIkon.replace(/^(IFRC|PMI|additional)-icons(-(black|white|colour))?[-_ ]/, '').trim();
  const ikon = ((pustaka[kategoriDemo(kategori)] ??= {})[(berkasIkon.startsWith('PMI-') ? 'PMI ' : '') + nama] ??= { nama, versi: {}, sumber: sumberIkon(f) });
  assert(!ikon.versi[warna ?? 'mono'], `Nama ikon kembar: ${f}`);
  ikon.versi[warna ?? 'mono'] = f;
}
// Isi SVG ditanam supaya ikon tampil juga saat demo.html dibuka di panel pratinjau atau dikirim tanpa folder icon/
const isiIkon = JSON.stringify(Object.fromEntries(berkas.map((f) => [f, readFileSync(new URL(`icon/${f}`, import.meta.url), 'utf8')
  .replace(/<\?xml[\s\S]*?\?>|<!--[\s\S]*?-->/g, '').replace(/\s+/g, ' ').replaceAll('> <', '><').trim()]))).replaceAll('</', '<\\/');
const jumlahIkon = Object.values(pustaka).reduce((n, k) => n + Object.keys(k).length, 0);
// Nama Indonesia: PMI dan SIMS lewat kamus utuh (wajib ada), antarmuka diterjemahkan per kata
const kamusId = JSON.parse(readFileSync(new URL('nama-ikon-id.json', import.meta.url), 'utf8'));
const namaId = (nama, sumber) => {
  if (sumber === 'go' || nama === nama.toLowerCase() && !kamusId.utuh[nama]) {
    // Frasa berkata ganda (kunci ber-tanda hubung di kamus) diterjemahkan utuh dulu supaya urutannya wajar
    const frasa = Object.keys(kamusId.kata).filter((k) => k.includes('-')).sort((x, y) => y.length - x.length);
    let teksAsal = nama;
    for (const f of frasa) teksAsal = teksAsal.replace(new RegExp(`(^|-)${f}(?=-|$)`), (_, p) => p + kamusId.kata[f].replaceAll(' ', '\u00a0'));
    const kata = teksAsal.split(/[-_ ]/), gaya = { line: 'garis', fill: 'padat' }[kata.at(-1)];
    const v = (gaya ? kata.slice(0, -1) : kata).map((k) => kamusId.kata[k] ?? k).join(' ') + (gaya ? ` (${gaya})` : '');
    return (v[0].toUpperCase() + v.slice(1)).replaceAll('\u00a0', ' ');
  }
  const [, dasar, varian] = nama.match(/^(.+?)(?:-(?:v)?(\d+)|-copy)?$/);
  const v = kamusId.utuh[nama] ?? kamusId.utuh[dasar];
  assert(v, `Nama Indonesia belum ada untuk ikon "${nama}" di nama-ikon-id.json`);
  return kamusId.utuh[nama] || !varian ? v : `${v} ${varian}`;
};
{ const ada = new Set(Object.values(pustaka).flatMap(Object.values).map((i) => i.nama));
  for (const [t, { ikon }] of Object.entries(kamusId.topik)) for (const n of ikon) assert(ada.has(n), `Topik ${t}: ikon "${n}" tidak ada di pustaka`); }
// Topik dari kamus; nama yang tidak ada di pustaka dianggap salah ketik
// Ikon layanan tanpa topik masuk "lainnya" supaya tidak ada yang hilang dari filter
const topikIkon = (nama, sumber, versi) => Object.keys(kamusId.topik).filter((t) => kamusId.topik[t].ikon.includes(nama)).join(' ') || (sumber === 'go' || versi.mono ? 'antarmuka' : 'lainnya');
// Di kategori Bantuan, paket (kit, paket pangan, perlengkapan dapur) tampil paling awal
const paketDulu = (kategori, { nama }) => kategori.endsWith('/relief') && /(^|-)(kit|package|set)$/i.test(nama);
const kotak = ({ nama, versi, sumber }) => `<button type="button" class="demo-ikon" data-sumber="${sumber}" data-topik="${topikIkon(nama, sumber, versi)}" title="Sumber: ${labelSumber[sumber]}" data-nama="${esc((nama + ' ' + namaId(nama, sumber)).toLowerCase().replace(/[-_]/g, ' '))}"${Object.entries(versi).map(([v, f]) => ` data-${v}="${esc(f)}"`).join('')}><span data-en="${esc(nama)}">${esc(namaId(nama, sumber))}</span><small class="demo-sumber-${sumber}">${labelSumber[sumber]}</small></button>`;
tampilan['Semua ikon'] = `<div class="demo-pustaka">
<p data-en="${jumlahIkon} icons from the icon/ folder. Open a category or search by name, then click an icon to copy its file path.">${jumlahIkon} ikon dari folder icon/. Buka kategori atau cari namanya, lalu klik ikon untuk menyalin letak filenya.</p>
<form class="demo-saring">
<label class="field"><span data-en="Search icons">Cari ikon</span><input type="search" id="ikon-cari" placeholder="Misalnya darah atau blood" data-en-placeholder="E.g. blood or darah" autocomplete="off"></label>
<label class="field"><span data-en="Colour">Warna</span><select id="ikon-warna"><option value="colour" data-en="Colour">Berwarna</option><option value="black" data-en="Black">Hitam</option><option value="white" data-en="White">Putih</option></select></label>
<label class="field"><span data-en="Topic">Topik</span><select id="ikon-topik"><option value="" data-en="All">Semua</option>${Object.entries(kamusId.topik).sort(([a, x], [b, y]) => (a === 'lainnya') - (b === 'lainnya') || x.id.localeCompare(y.id, 'id')).map(([k, t]) => `<option value="${k}" data-en="${t.en}">${t.id}</option>`).join('')}</select></label>
<label class="field"><span data-en="Source">Sumber</span><select id="ikon-sumber"><option value="" data-en="All">Semua</option><option value="sims" data-en="SIMS (official IFRC icons)">SIMS (ikon resmi IFRC)</option><option value="go" data-en="GO (go-icons)">GO (go-icons)</option><option value="baru" data-en="PMI">PMI</option></select></label>
<p id="ikon-status" role="status"></p>
</form>
${grupIkon.map(([awal, judul, ket], g) => `<section class="demo-grup" data-grup="${awal}"><h4 data-en="${judul === 'Antarmuka' ? 'Interface' : judul}">${judul}</h4><p data-en="${esc(ketEn[g])}">${ket}</p>\n${Object.entries(pustaka).filter(([k]) => k === awal || k.startsWith(awal + '/')).sort(([a], [b]) => (kamusId.kategori[a.split('/').pop()] ?? a).localeCompare(kamusId.kategori[b.split('/').pop()] ?? b, 'id')).map(([kategori, isi], i) => `<details class="fold demo-kategori"${g || i ? '' : ' open'} data-kategori="${kategori.replace(/[-/]/g, ' ')} ${(kamusId.kategori[kategori.split('/').pop()] ?? '').toLowerCase()}"><summary><span data-en="${kategori.split('/').pop()}">${kamusId.kategori[kategori.split('/').pop()] ?? kategori.split('/').pop()}</span> <small></small></summary><div class="demo-rak">${Object.values(isi).sort((a, b) => paketDulu(kategori, b) - paketDulu(kategori, a)).map(kotak).join('\n')}</div></details>`).join('\n')}</section>`).join('\n')}
</div>
`;

// Contoh gerak yang diulang terus, hanya di demo. Durasinya sama dengan token; sisanya jeda supaya mudah diamati.
const temaMini = (nilai, kelas) => `<div class="demo-mini ${kelas}" style="${['bg', 'white', 'navy', 'gray-200', 'gray-500'].map((k) => `--color-${k}:${nilai[`--color-${k}`] ?? terang[`--color-${k}`]}`).join(';')}"><div class="card"><strong data-en="Title">Judul</strong><span data-en="Card body">Isi kartu</span></div></div>`;
const garisBantu = '<div class="chart-y"><span></span><span></span><span></span></div>';
tampilan['28. Gerak'] = `<div class="demo-gerak">
<div class="demo-gerak-atas"><p data-en="The examples here repeat so they are easy to watch. In an app, each motion runs once.">Contoh di bagian ini diulang terus supaya mudah diamati. Di aplikasi, setiap gerak cukup berjalan sekali.</p><button type="button" class="btn btn-ghost" id="gerak-tombol">Jalankan</button></div>
<div class="grid" style="--cols:3">
${[
  ['Disorot|Hover', 'Kartu terangkat, 220ms|Card lifts, 220ms', '<div class="card demo-g-sorot"><strong data-en="Card">Kartu</strong></div>'],
  ['Ganti tema|Theme switch', 'Halaman memudar, 300ms|Page fades, 300ms', temaMini(terang, '') + temaMini(gelap, 'demo-g-tema')],
  ['Lipatan|Accordion', 'Isi membuka, 300ms|Content opens, 300ms', '<div class="card demo-g-lipat"><strong><span data-en="Contents">Daftar isi</span><i></i></strong><div><span data-en="First part">Bagian pertama</span><span data-en="Second part">Bagian kedua</span></div></div>'],
  ['Menu geser|Slide-in menu', 'Masuk dari kiri, 220ms|Enters from the left, 220ms', '<div class="demo-g-menu"><span data-en="Home">Beranda</span><span data-en="Guide">Panduan</span><span data-en="Contact">Kontak</span></div>'],
  ['Grafik garis|Line chart', 'Tergambar dari kiri, 500ms|Draws from the left, 500ms', `<div class="chart-plot">${garisBantu}<svg viewBox="0 0 100 100" preserveAspectRatio="none" class="demo-g-garis"><polyline points="0,75 25,50 50,62 75,28 100,12"/></svg></div>`],
  ['Grafik kolom|Column chart', 'Tumbuh dari bawah, 500ms|Grows from the bottom, 500ms', `<div class="chart-plot">${garisBantu}<div class="chart-hits chart-cols demo-g-kolom">${[45, 70, 55, 90, 35].map((v) => `<span><i style="--v:${v}%"></i></span>`).join('')}</div></div>`],
].map(([nama, ket, isi]) => `<figure class="card"><div class="demo-layar" aria-hidden="true">${isi}</div><figcaption><strong data-en="${nama.split('|')[1]}">${nama.split('|')[0]}</strong><span data-en="${ket.split('|')[1]}">${ket.split('|')[0]}</span></figcaption></figure>`).join('\n')}
</div>
</div>
`;

// Tabel padanan layanan: setiap nama ikon tampil bersama gambarnya. Gambarnya dipasang skrip halaman dari #isi-ikon.
function padanan(l) {
  const ubin = (kode) => {
    const [, kategori, ifrc, nama] = kode.match(/^([\w-]+)\/(\*?)(.+)$/);
    const f = `${ifrc ? 'sims-ifrc' : 'pmi'}/${kategori}/colour/${ifrc ? 'IFRC' : 'PMI'}-icons-colour_${nama}.svg`;
    assert(berkas.includes(f), `Tabel padanan layanan: ikon ${kode} tidak ada (${f})`);
    return `<span class="demo-padanan-ikon"><img data-padanan="${esc(f)}" alt="" width="48" height="48"><code>${esc(kode).replace(/[/-]/g, '$&<wbr>')}</code></span>`;
  };
  const isi = (sel) => sel.trim().split(/(`[\w-]+\/[^`]+`)/).map((p) => (/^`[\w-]+\//.test(p) ? ubin(p.slice(1, -1)) : p.replace(/^[,.\s]+|[,\s]+$/g, '') && `<span class="demo-padanan-ket">${inline(p.replace(/^[,.\s]+|[,\s]+$/g, ''))}</span>`)).join('');
  return `<div class="reveal demo-padanan" tabindex="0" role="region" aria-label="Padanan layanan">${l.slice(2).map((r) => { const [nama, ikon] = r.split('|').slice(1, -1); return `<section><h5>${inline(nama.trim())}</h5><div>${isi(ikon)}</div></section>`; }).join('')}</div>`;
}

// --- Contoh untuk bagian yang isinya hanya teks. T('Indonesia|English') menulis teks dua bahasa.
const T = (t, tag = 'span', atribut = '') => { const [a, b] = t.split('|'); return `<${tag}${atribut}${b ? ` data-en="${esc(b)}"` : ''}>${esc(a)}</${tag}>`; };
const pasangSub = (id, enJ, html) => { contohSub[id] = contohSub[enJ] = tanam(html); };
const sampel = (isi, ket, kode) => `<figure class="demo-sampel"><div>${isi}</div><figcaption>${T(ket)}${kode ? `<code>${kode}</code>` : ''}</figcaption></figure>`;
const rak = (...isi) => `<div class="demo-rak-sampel">${isi.join('')}</div>`;
const menuAktif = `<ul class="side-nav"><li class="active"><a><span class="num">02</span>${T('Menu aktif|Active item')}</a></li></ul>`;
const cat = (jenis, tebal, isi) => `<div class="note ${jenis}">${T(tebal, 'strong')} ${T(isi)}</div>`;

pasangSub('Peran warna', 'Colour roles', `<div class="demo-porsi" aria-hidden="true"><i></i><i></i><i></i></div><p class="demo-ket">${T('90% netral, 8% navy, 2% aksen|90% neutral, 8% navy, 2% accent')}</p>` + rak(
  sampel(`<span class="btn btn-primary">${T('Simpan|Save')}</span>`, 'Tombol utama|Primary button', '--color-navy'),
  sampel(menuAktif, 'Menu aktif|Active menu item', '--color-red, --color-red-soft'),
  sampel(`<div class="card card-short">${T('Judul kartu|Card title', 'strong')}${T('Keterangan|Description')}</div>`, 'Kartu dan garis tepi|Card and border', '--color-white, --color-gray-200'),
  sampel(cat('note-bad', 'Salah.|Error.', 'Email belum diisi.|Email is empty.'), 'Salah dan peringatan|Errors and warnings', '--color-danger-soft'),
  sampel(cat('note-good', 'Berhasil.|Done.', 'Data tersimpan.|Data saved.'), 'Benar dan selesai|Correct and done', '--color-green-soft'),
  sampel(`<strong style="color:var(--color-orange)">${T('Sedang|Medium')}</strong>`, 'Prioritas sedang|Medium priority', '--color-orange')));
const aksen = (kelas, ket) => sampel(`<div class="${kelas}">${menuAktif}${cat('note-bad', 'Salah.|Error.', 'Tetap merah.|Stays red.')}</div>`, ket);
pasangSub('Mengganti warna aksen', 'Changing the accent colour', rak(aksen('', 'Aksen bawaan, merah|Default accent, red'), aksen('demo-aksen-biru', 'Aksen diganti biru|Accent changed to blue')));

const daftarLatar = [['red-dark', 'white'], ['navy', 'white'], ['blue-dark', 'white'], ['purple-dark', 'white'], ['purple', 'white'], ['black', 'white'], ['red', 'white', 1], ['green-dark', 'navy', 1], ['green', 'navy'], ['green-light', 'navy'], ['blue', 'navy'], ['blue-light', 'navy'], ['orange', 'navy'], ['orange-light', 'navy'], ['purple-light', 'navy'], ['white', 'navy']];
pasangSub('Memakai palet di antarmuka', 'Using the palette in interfaces', `<div class="demo-latar">${daftarLatar.map(([l, t, besar]) => `<div style="background:var(--ifrc-${l});color:var(--ifrc-${t})"><span${besar ? ' class="besar"' : ''} data-en="${besar ? '24px+ only' : 'Sample text'}">${besar ? 'Hanya 24px+' : 'Contoh teks'}</span><small>--ifrc-${l}</small></div>`).join('')}</div>`);

const kotakTata = (t, kelas) => T(t, 'div', ` class="${kelas}"`);
tampilan['7. Layout dan grid'] = `<div class="reveal demo-contoh demo-dua"><figure><div class="demo-tata demo-tata-a">${[['Header|Header', 'th'], ['Hero|Hero', 'hero'], ['Judul section|Section title', 'judul'], ['Kartu|Card', 'k'], ['Kartu|Card', 'k'], ['Footer|Footer', 'tf']].map((x) => kotakTata(...x)).join('')}</div><figcaption>${T('A. Halaman depan: tanpa sidebar, isi 1120px di tengah|A. Home page: no sidebar, 1120px content in the centre')}</figcaption></figure><figure><div class="demo-tata demo-tata-b">${[['Header 64px|Header 64px', 'th'], ['Sidebar 272px|Sidebar 272px', 'ts'], ['Breadcrumb|Breadcrumb', 'tb'], ['Kepala halaman|Page header', 'tk'], ['Section bacaan|Reading section', 'tm'], ['Sebelumnya dan berikutnya|Previous and next', 'tp'], ['Footer|Footer', 'tf']].map((x) => kotakTata(...x)).join('')}</div><figcaption>${T('B. Halaman kerja: sidebar bisa ditutup, isi paling lebar 1200px|B. Work page: sidebar can be closed, content up to 1200px')}</figcaption></figure></div>`;

// Kedua tema tampil sekaligus: token terang ditulis langsung, token gelap datang dari [data-theme="dark"]
const layarTema = (atribut) => `<div class="demo-tema" ${atribut}><div class="card"><img src="/logo/pmi/logo-pmi-horizontal.svg" alt="" width="110">${T('Laporan kegiatan|Activity report', 'strong')}${T('Kartu, teks, dan garis ikut berganti. Logo tetap di atas putih.|Cards, text, and borders change. The logo stays on white.', 'p')}<span class="btn btn-primary">${T('Buat laporan|Create report')}</span></div>${T('Footer tetap gelap|The footer stays dark', 'div', ' class="demo-tema-kaki"')}</div>`;
tampilan['8. Mode gelap'] = tanam(`<div class="reveal demo-contoh demo-dua"><figure>${layarTema(`style="${Object.entries(terang).filter(([k]) => /^--(color|shadow)-/.test(k)).map(([k, v]) => `${k}:${v}`).join(';')}"`)}<figcaption>${T('Terang|Light')}</figcaption></figure><figure>${layarTema('data-theme="dark"')}<figcaption>${T('Gelap|Dark')}</figcaption></figure></div>`);

const garis = (px, tebal) => `<svg width="${px}" height="${px}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${tebal}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 11l8-7 8 7v9H4zM10 20v-6h4v6"/></svg>`;
tampilan['9. Ikon dan gambar'] = `<div class="reveal demo-contoh">${rak(
  sampel(garis(20, 2), 'Antarmuka, 18–20px|Interface, 18–20px', 'stroke-width="2"'),
  sampel(garis(40, 1.5), 'Kartu, 40px|Card, 40px', 'stroke-width="1.5"'),
  sampel(`<span class="btn btn-ghost">${garis(18, 2)}${T('Beranda|Home')}</span>`, 'Ada teks: ikon hanya hiasan|With text: icon is decorative', 'aria-hidden="true"'),
  sampel(`<span class="btn-icon">${garis(20, 2)}</span>`, 'Hanya ikon: wajib diberi nama|Icon only: needs a name', 'aria-label="Beranda"'))}</div>`;

const nilaiKata = (benar, isi) => `<figure class="demo-kata"><figcaption class="${benar ? 'ya' : 'tidak'}">${benar ? T('✓ Pakai|✓ Use') : T('✗ Hindari|✗ Avoid')}</figcaption>${isi}</figure>`;
const dialogMini = (judul, isi, a, b) => `<div class="card">${T(judul, 'strong')}${T(isi, 'p')}<div class="dialog-aksi"><span class="btn btn-ghost">${T(a)}</span><span class="btn btn-ghost btn-bahaya">${T(b)}</span></div></div>`;
tampilan['11. Gaya bahasa antarmuka'] = `<div class="reveal demo-contoh demo-dua">${nilaiKata(false, dialogMini('Apakah Anda yakin?|Are you sure?', 'Tindakan ini tidak bisa dibatalkan!|This cannot be undone!', 'Tidak|No', 'Ya|Yes') + `<div class="note note-bad">${T('Error! Field wajib diisi!|Error! Field required!')}</div>` + `<span class="btn btn-primary">${T('Submit')}</span>`)}${nilaiKata(true, dialogMini('Hapus laporan ini?|Delete this report?', 'Laporan yang dihapus tidak bisa dikembalikan.|A deleted report cannot be restored.', 'Batal|Cancel', 'Hapus|Delete') + `<div class="note note-bad">${T('Email belum diisi.|Email is empty.')}</div>` + `<span class="btn btn-primary">${T('Kirim laporan|Send report')}</span>`)}</div>`;

pasangSub('Menu akun', 'Account menu', `<div class="demo-tengah">${komponen.match(/<div class="menu-akun" id="menu-akun-contoh"[\s\S]*?\n      <\/div>/)[0].replace(/ (id="menu-akun-contoh"|role="\w+")/g, '')}</div>`);
pasangSub('Favicon, ikon aplikasi, dan manifest', 'Favicon, app icon and manifest', rak(
  sampel('<div class="demo-tab"><img src="/logo/pmi/avatar-pmi.svg" alt="" width="16" height="16">NamaProject<i>×</i></div>', 'Favicon di tab browser|Favicon in a browser tab', 'avatar-pmi.svg'),
  sampel('<div class="demo-apl"><img src="/logo/pmi/png/ikon-pmi-180.png" alt="" width="60" height="60"><small>NamaProject</small></div>', 'Ikon di layar utama iPhone|iPhone home screen icon', 'ikon-pmi-180.png'),
  sampel('<div class="demo-apl bulat"><img src="/logo/pmi/png/ikon-pmi-192.png" alt="" width="60" height="60"><small>NamaProject</small></div>', 'Ikon di Android, dari manifest|Android icon, from the manifest', 'ikon-pmi-192.png')));

const gbr = (warna, nama, px, kategori = 'disasters') => `<img class="demo-ubin-${warna}" src="/icon/pmi/${kategori}/${warna}/PMI-icons-${warna}_${nama}.svg" alt="" width="${px}" height="${px}">`;
const satu = (f, px) => `<span class="icon-ifrc" style="--icon:url('/icon/${f}.svg');width:${px}px;height:${px}px" aria-hidden="true"></span>`;
const kanvas = (isi, tepi) => `<span class="demo-kanvas" style="--tepi:${tepi}%">${isi}</span>`;
pasangSub('Ukuran dan warna', 'Size and colour', rak(
  sampel(kanvas(gbr('colour', 'Flash-flood', 160), 8), 'Layanan: garis 16, area 40–460|Service: 16 stroke, area 40–460', '0 0 500 500'),
  sampel(kanvas(satu('ui/devops/server-line', 160), 8.33), 'Antarmuka: garis 2, area 2–22|Interface: 2 stroke, area 2–22', '0 0 24 24')));
pasangSub('Ikon padat', 'Solid icons', rak(
  sampel(kanvas(satu('ui/humanitarian/flash-flood', 160), 10.7), 'Area gambar 6–50|Drawing area 6–50', '0 0 56 56'),
  sampel(satu('ui/humanitarian/flash-flood', 26) + satu('ui/humanitarian/flash-flood', 20), 'Tetap dikenali di 26px dan 20px|Still recognisable at 26px and 20px')));
pasangSub('Cara memakai warna kedua', 'Using the second colour', rak(
  sampel(gbr('colour', 'Flash-flood', 96), 'Garis navy dengan bidang merah|Navy lines with a red area', 'colour'),
  sampel(gbr('black', 'Flash-flood', 96), 'Bidang merah hilang|The red area is gone', 'black'),
  sampel(gbr('white', 'Flash-flood', 96), 'Bidang merah hilang|The red area is gone', 'white')));
pasangSub('Bentuk', 'Shape', rak(
  sampel(gbr('colour', 'Flash-flood', 48), 'Layanan: terbaca di 40px|Service: readable at 40px'),
  sampel(satu('ui/devops/server-line', 18), 'Antarmuka: terbaca di 18px|Interface: readable at 18px')));
pasangSub('Lambang yang dilindungi', 'Protected emblems', rak(
  sampel(gbr('colour', 'Health-service', 72, 'health'), '✓ Layanan kesehatan tanpa lambang|✓ Health service without an emblem'),
  sampel(gbr('colour', 'Blood-stock', 72, 'health'), '✓ Darah digambar sebagai tetes|✓ Blood drawn as a drop')));

// Lembar contoh untuk README. Awalan kelas mencegah gaya antar-ikon IFRC saling menimpa.
function lembar(file, judul, daftarIkon) {
  const kolom = 8, lebar = 104, tinggi = 104, baris = Math.ceil(daftarIkon.length / kolom);
  const isi = daftarIkon.map(([f, label], i) => {
    const svg = read(`icon/${f}.svg`);
    const [, atribut, dalam] = svg.match(/<svg([^>]*)>([\s\S]*)<\/svg>/);
    const x = (i % kolom) * lebar, y = Math.floor(i / kolom) * tinggi;
    return `<svg x="${x + 26}" y="${y + 18}" width="52" height="52" viewBox="${atribut.match(/viewBox="([^"]+)"/)[1]}"${/fill="currentColor"/.test(atribut) ? ' fill="#011E41"' : ''}>${dalam.replace(/\bst(\d+)\b/g, `i${i}-$1`).replaceAll('currentColor', '#011E41').trim()}</svg>\n<text x="${x + lebar / 2}" y="${y + 88}">${esc(label)}</text>`;
  }).join('\n');
  const tujuan = new URL(`icon/${file}`, import.meta.url);
  const baru = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${kolom * lebar} ${baris * tinggi}" role="img" aria-label="${judul}">\n<rect width="100%" height="100%" rx="12" fill="#FFFFFF"/>\n<g font-family="system-ui, sans-serif" font-size="11" fill="#374151" text-anchor="middle">\n${isi}\n</g>\n</svg>\n`;
  // Tulis hanya kalau isinya berubah, supaya git tidak mencatat file yang sama (CRLF di Windows)
  if (read(`icon/${file}`) !== baru) writeFileSync(tujuan, baru);
}
const warnaIkon = (asal, kategori, nama) => `${asal === 'PMI' ? 'pmi' : 'sims-ifrc'}/${kategori}/colour/${asal}-icons-colour_${nama}`;
lembar('contoh-humanitarian.svg', 'Contoh ikon kemanusiaan', [
  [warnaIkon('IFRC', 'disasters', 'Floods'), 'Banjir'],
  [warnaIkon('IFRC', 'disasters', 'Earthquake-destruction'), 'Gempa'],
  [warnaIkon('IFRC', 'disasters', 'Volcano-eruption'), 'Gunung meletus'],
  [warnaIkon('PMI', 'disasters', 'Victim-evacuation'), 'Evakuasi'],
  [warnaIkon('IFRC', 'health', 'Blood-donation'), 'Donor darah'],
  [warnaIkon('PMI', 'health', 'Wheelchair'), 'Kursi roda'],
  [warnaIkon('PMI', 'transport', 'Excavator'), 'Ekskavator'],
  [warnaIkon('PMI', 'transport', 'Mobile-kitchen'), 'Dapur keliling'],
  [warnaIkon('PMI', 'relief', 'Rice'), 'Beras'],
  [warnaIkon('PMI', 'relief', 'Hygiene-kit'), 'Hygiene kit'],
  [warnaIkon('PMI', 'relief', 'School-bag'), 'Tas sekolah'],
  [warnaIkon('PMI', 'relief', 'Solar-lamp'), 'Lampu surya'],
  [warnaIkon('PMI', 'relief', 'Family-tent'), 'Tenda keluarga'],
  [warnaIkon('PMI', 'equipment', 'Wheelbarrow'), 'Gerobak'],
  [warnaIkon('PMI', 'equipment', 'Satellite-phone'), 'Telepon satelit'],
  [warnaIkon('PMI', 'equipment', 'AED'), 'AED'],
]);
lembar('contoh-ui.svg', 'Contoh ikon antarmuka dan DevOps', [
  ['go-ifrc/actions/search-line', 'search'], ['go-ifrc/actions/download-line', 'download'], ['go-ifrc/actions/edit-line', 'edit'], ['go-ifrc/status/alert-line', 'alert'],
  ['go-ifrc/navigation/menu-line', 'menu'], ['go-ifrc/settings/settings-line', 'settings'], ['go-ifrc/account-security/lock-line', 'lock'], ['go-ifrc/forms/calendar-line', 'calendar'],
  ['ui/devops/server-line', 'server'], ['ui/devops/database-line', 'database'], ['ui/devops/git-branch-line', 'git-branch'], ['ui/devops/pipeline-line', 'pipeline'],
  ['ui/devops/rocket-line', 'rocket'], ['ui/devops/firewall-line', 'firewall'], ['ui/charts/bar-chart-line', 'bar-chart'], ['ui/devices/laptop-line', 'laptop'],
]);

// --- Contoh untuk grup Aturan. Teksnya dibaca dari README; di sini hanya gambar contohnya, urutannya sama dengan README.
const dwi = (t, tag = 'span', atribut = '') => { const [a, b] = t.split('|'); return `<${tag}${atribut}${b ? ` data-en="${esc(b)}"` : ''}>${esc(a)}</${tag}>`; };
const btn = (jenis, teks, gaya = '') => dwi(teks, 'span', ` class="btn ${jenis}"${gaya && ` style="${gaya}"`}`);
const kartu = (gaya = '') => `<div class="card"${gaya && ` style="${gaya}"`}>${dwi('Judul kartu|Card title', 'strong')}${dwi('Isi kartu|Card body')}</div>`;
const kodeMini = (t) => `<code>${esc(t).replaceAll('\n', '<br>')}</code>`;
const temaKecil = (n) => { const v = (k) => n[`--color-${k}`] ?? terang[`--color-${k}`]; return `<div class="card" style="background:${v('white')};border-color:${v('gray-200')};outline:12px solid ${v('bg')}"><strong style="color:${v('navy')}">--color-navy</strong><span style="color:${v('gray-500')}">--color-white</span></div>`; };
const aksenGelap = (warna) => dwi('Teks|Text', 'span', ` class="chip" style="background:${gelap['--color-red']};color:${warna};font-size:16px;padding:6px 20px"`);
const contohAturan = {
  'Aturan wajib': [
    [kodeMini('color: var(--color-navy);\npadding: var(--space-4);'), kodeMini('color: #011E41;\npadding: 18px;')],
    [temaKecil(terang), temaKecil(gelap), 'Mode terang|Light mode', 'Mode gelap|Dark mode'],
    [btn('btn-primary', 'Simpan|Save'), btn('', 'Simpan|Save', 'background:var(--color-red);color:var(--color-on-accent)')],
    [aksenGelap(gelap['--color-on-accent']), aksenGelap('#FFFFFF')],
    [dwi('Diperbarui kemarin|Updated yesterday', 'span', ' style="color:var(--color-gray-500)"'), dwi('Diperbarui kemarin|Updated yesterday', 'span', ' style="color:var(--color-gray-300)"')],
    [`${dwi('✓ Selesai|✓ Done', 'span', ' class="chip chip-done"')}${dwi('✗ Gagal|✗ Failed', 'span', ' class="chip" style="background:var(--color-danger-soft);color:var(--color-danger)"')}`, '<i class="aturan-titik" style="background:var(--color-green)"></i><i class="aturan-titik" style="background:var(--color-danger)"></i>'],
    [btn('btn-ghost', 'Kirim|Send', 'outline:2px solid var(--color-red);outline-offset:3px'), btn('btn-ghost', 'Kirim|Send')],
    [kodeMini('<a href="/panduan">\n<button type="submit">'), kodeMini('<div onclick="buka()">\n<span onclick="kirim()">')],
  ],
  Jangan: [
    [kartu(), kartu('background:linear-gradient(135deg,var(--color-red-soft),var(--color-gray-200));border-left:4px solid var(--color-red);box-shadow:0 14px 28px rgba(0,0,0,.4)'), 'Kartu penuh hiasan|Heavily decorated cards'],
    [btn('btn-primary', 'Simpan|Save') + btn('btn-ghost', 'Batal|Cancel'), btn('btn-primary', 'Simpan|Save') + btn('btn-primary', 'Batal|Cancel'), 'Dua tombol utama berdampingan|Two primary buttons side by side'],
    [dwi('Cara mendaftar|How to register', 'strong'), dwi('CARA MENDAFTAR|HOW TO REGISTER', 'strong'), 'Judul huruf kapital semua|All-caps headings'],
    [dwi('Cara mendaftar|How to register', 'strong'), `<div class="aturan-hias">${dwi('— Cara mendaftar —|— How to register —', 'strong')}</div>`, 'Garis hiasan pada judul|Decorative lines on headings'],
    ['<span class="icon-ifrc" style="--icon:url(\'/icon/pmi/health/black/PMI-icons-black_Wheelchair.svg\')"></span>', '<span style="font-size:36px;line-height:1">♿</span>', 'Emoji sebagai ikon|Emoji as icons'],
    [dwi('Relawan siaga|Volunteers ready', 'strong'), dwi('Relawan siaga|Volunteers ready', 'strong', ' style="font-family:Georgia,serif;font-weight:900"'), 'Font ketiga atau terlalu tebal|A third font or extra-heavy weight'],
    [dwi('Muncul sekali, 500ms|Appears once, 500ms', 'span', ' class="chip"'), dwi('↻ Berputar terus|↻ Spins forever', 'span', ' class="chip"'), 'Animasi yang berulang terus|Endless animation'],
    [`<div class="aturan-merek"><i></i>${dwi('Aplikasi Anda|Your app', 'strong')}</div>`, `<div class="aturan-merek"><img src="/logo/pmi/logo-pmi-vertical.svg" alt="">${dwi('Toko Contoh|Example Shop', 'strong')}</div>`, "Menyalin identitas situs lain|Copying another site's identity"],
  ],
  'Membuat komponen baru': [
    kartu(),
    `<div class="card">${dwi('Kotak di dalam kartu|Box inside a card', 'span', ' style="display:block;padding:var(--space-4);border-radius:var(--radius-md);background:var(--color-gray-50)"')}</div>`,
    dwi('Baris pilihan|Selectable row', 'span', ' class="option"'),
    dwi('Baris terpilih|Selected row', 'span', ' class="option" aria-pressed="true"'),
    dwi('Sedang berjalan|In progress', 'span', ' class="option" style="border-color:var(--color-red);box-shadow:0 0 0 3px var(--color-red-soft)"'),
    dwi('✓ Benar|✓ Correct', 'span', ' class="option is-correct"') + dwi('✗ Salah|✗ Wrong', 'span', ' class="option is-wrong"'),
    btn('btn-primary', 'Nonaktif|Disabled', 'opacity:.5;cursor:default'),
    dwi('Label kecil|Small label', 'span', ' style="font-size:var(--text-xs);font-weight:600;letter-spacing:.04em;text-transform:uppercase;color:var(--color-gray-500)"'),
    kartu('box-shadow:var(--shadow-lg)'),
    dwi('Belum ada data|No data yet', 'span', ' style="padding:var(--space-6);color:var(--color-gray-500)"'),
  ],
};
const duaTeks = (a, b) => `<div data-lang="id">${a}</div><div data-lang="en">${b}</div>`;
for (const [judul, contoh] of Object.entries(contohAturan)) {
  const s = readmeS.find((x) => x.judul === judul);
  const butir = (md) => (judul === 'Membuat komponen baru' ? md.split('\n').filter((l) => l.startsWith('|')).slice(2).map((l) => l.split('|').slice(1, -1).map((c) => c.trim())) : md.trim().split('\n').map((l) => l.replace(/^(- |\d+\. )/, '')));
  const id = butir(s.isi), en = butir(s.isiEn);
  assert(id.length === contoh.length && en.length === contoh.length, `Jumlah contoh "${judul}" di build-demo.mjs berbeda dari README`);
  const layar = (isi) => `<div class="aturan-layar" aria-hidden="true">${tanam(isi)}</div>`;
  tampilan[judul] = `${judul === 'Membuat komponen baru' ? prosa(s.isi.trim().split('\n')[0], s.isiEn.trim().split('\n')[0]) : ''}<div class="demo-aturan${judul === 'Membuat komponen baru' ? ' demo-resep' : ''}">\n${contoh.map((c, i) => {
    if (judul === 'Membuat komponen baru') return `<div class="aturan-butir">${layar(c)}<strong>${duaTeks(inline(id[i][0]), inline(en[i][0]))}</strong><div class="aturan-resep">${duaTeks(inline(id[i][1]), inline(en[i][1]))}</div></div>`;
    const [ya, tidak, a, b] = c;
    // Aturan wajib sudah punya judul tebal di README; butir "Jangan" memakai judul pendek dari sini
    const pisah = (t) => t.match(/^\*\*(.+?)\*\*\s*(.*)$/).slice(1);
    const wajib = judul === 'Aturan wajib', [ji, ti] = wajib ? pisah(id[i]) : [a.split('|')[0], id[i]], [je, te] = wajib ? pisah(en[i]) : [a.split('|')[1], en[i]];
    const label = wajib && a ? [dwi(a), dwi(b)] : [dwi('✓ Benar|✓ Right', 'span', ' class="aturan-ya"'), dwi('✗ Salah|✗ Wrong', 'span', ' class="aturan-tidak"')];
    return `<div class="aturan-butir"><strong>${duaTeks(`${i + 1}. ${inline(ji.replace(/[.,:]$/, ''))}`, `${i + 1}. ${inline(je.replace(/[.,:]$/, ''))}`)}</strong><div class="aturan-banding"><div>${layar(ya)}${label[0]}</div><div>${layar(tidak)}${label[1]}</div></div><details><summary>${dwi('Penjelasan|Explanation')}</summary>${duaTeks(inline(ti), inline(te))}</details></div>`;
  }).join('\n')}\n</div>`;
  s.isi = s.isiEn = ''; // sudah tampil sebagai kartu contoh
}
const aturan = readmeS.filter((s) => ['Aturan wajib', 'Jangan', 'Membuat komponen baru', 'Checklist selesai'].includes(s.judul));
assert.equal(aturan.length, 4, 'Bagian aturan di README.md berubah nama');
// Satu bagian di demo, jadi judulnya turun satu tingkat
const kontribusi = { judul: 'Kontribusi ikon', ...Object.fromEntries([['isi', 'CONTRIBUTING.md'], ['isiEn', 'CONTRIBUTING.en.md']].map(([k, f]) => [k, read(f).replace(/^# .*\n/, '').replace(/^### /gm, '#### ').replace(/^## /gm, '### ')])) };
const grup = [['Aturan', aturan, false], ['Fondasi', fondasiS, false], ['Komponen', komponenS, true], ['Pustaka', [{ judul: 'Semua ikon', isi: '' }, kontribusi, readmeS.find((s) => s.judul === 'Sumber')], false]];

const menu = grup.map(([nama, isi]) => `<li class="sep" data-en="${en(nama)}">${nama}</li>\n` + isi.map(({ judul }) => {
  const [, no, label] = judul.match(/^(?:(\d+)\. )?(.+)/);
  return `<li><a href="#${slug(judul)}">${no ? `<span class="num">${no.padStart(2, '0')}</span>` : ''}<span data-en="${esc(en(label))}">${esc(label.replaceAll("`", ""))}</span></a></li>`;
}).join('\n')).join('\n');

// Alamat dan hash Leaflet diambil dari panduan supaya hanya ditulis sekali
const leaflet = (atribut) => komponen.match(new RegExp(`${atribut}="(https://unpkg.com/leaflet[^"]+)" integrity="([^"]+)"`)).slice(1).map((v, i) => `${[atribut, 'integrity'][i]}: '${v}'`).join(', ');
const potret = (tema) => `url(data:image/jpeg;base64,${readFileSync(new URL(`demo-aset/peta-${tema}.jpg`, import.meta.url)).toString('base64')}) center / cover`;
const header = tanam(blocks(sections(komponen).find((s) => s.judul === '1. Header').isi, 'html')[0]
  .replace('<div class="search">', '<div class="search" id="demo-cari">').replace('NamaProject', readFileSync(new URL('icon/rc-style-guide.svg', import.meta.url), 'utf8').replace('<svg ', '<svg aria-hidden="true" ').replace('fill="#011E41"', 'fill="var(--color-navy)"').replace('fill="#FF8200"', 'fill="var(--ifrc-orange)"').replace('fill="#D22730"', 'fill="var(--ifrc-red-dark)"').replace(/\s+/g, ' ').trim() + 'RC Style Guide'));

// Hero memakai komponen bagian 7; sisi fotonya diisi ikon buatan sendiri karena repo ini tidak punya foto
const ikonHero = ['disasters/Flash-flood', 'transport/Rescue-boat', 'disasters/Victim-evacuation', 'health/Blood-stock', 'relief/Family-tent', 'relief/Rice', 'transport/Mobile-kitchen', 'relief/Hygiene-kit', 'transport/Water-tanker', 'equipment/Satellite-phone', 'relief/School-bag', 'transport/Excavator']
  .map((i) => `<span><img src="/icon/pmi/${i.replace('/', '/colour/PMI-icons-colour_')}.svg" data-f="pmi/${i.replace('/', '/colour/PMI-icons-colour_')}.svg" alt=""></span>`).join('');
const hero = tanam(`<section class="hero">
<div class="hero-grid">
<div class="hero-text">
<p class="eyebrow-pill" data-en="Modern minimalist UI guide">Panduan UI modern minimalis</p>
<h1><em>Red Cross</em> Style Guide</h1>
<p class="lead" data-en="Tokens, copy-ready components, and an icon library so every app looks consistent.">Token, komponen siap salin, dan pustaka ikon supaya tampilan setiap aplikasi seragam.</p>
<div class="actions"><a href="#1-header" class="btn btn-primary" data-en="View components">Lihat komponen</a><a href="#semua-ikon" class="btn btn-ghost" data-en="Find icons">Cari ikon</a><a href="https://github.com/indrautomoputra/rc-style-guide" class="btn btn-ghost">GitHub</a></div>
<div class="kpis"><div class="kpi"><strong>${sections(komponen).length}</strong><span data-en="Components">Komponen</span></div><div class="kpi"><strong>${jumlahIkon.toLocaleString('id-ID')}</strong><span data-en="Icons">Ikon</span></div><div class="kpi"><strong>${komponen.split('<figure class="card chart">').length - 1}</strong><span data-en="Charts">Grafik</span></div></div>
</div>
<div class="hero-media demo-hero" role="img" aria-label="Contoh ikon kemanusiaan">${ikonHero}</div>
</div>
</section>`);

writeFileSync(new URL('demo.html', import.meta.url), `<!DOCTYPE html>
<!-- Dibuat oleh build-demo.mjs. Jangan diedit langsung. -->
<html lang="id">
<head>
${head}<title>RC Style Guide</title>
<meta name="description" content="Token, komponen siap salin, dan pustaka ikon supaya tampilan setiap aplikasi seragam.">
<meta property="og:title" content="RC Style Guide">
<meta property="og:description" content="Token, komponen siap salin, dan pustaka ikon supaya tampilan setiap aplikasi seragam.">
<meta property="og:type" content="website">
<meta property="og:image" content="https://indrautomoputra.github.io/rc-style-guide/demo-aset/og.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="RC Style Guide">
<meta name="twitter:card" content="summary_large_image">
${tanam('<link rel="icon" type="image/svg+xml" href="/icon/rc-style-guide.svg">')}
<style>
${css}
/* Hanya untuk halaman demo */
@media (prefers-reduced-motion: no-preference) { .sidebar { scroll-behavior: smooth; } }
.demo-group { margin-top: var(--space-12); padding-top: var(--space-6); border-top: 1px solid var(--color-gray-200); font-size: clamp(2rem, 4vw, var(--text-4xl)); font-weight: 700; line-height: 1.08; letter-spacing: -0.04em; }
.main > .hero { padding-top: 0; }
.demo-hero { display: grid; grid-template-columns: repeat(3, 1fr); gap: var(--space-3); padding: var(--space-4); }
/* Warna ikon tetap, jadi latarnya juga tetap di kedua tema */
.demo-hero span { display: grid; place-items: center; border-radius: var(--radius-lg); background: #FFFFFF; }
.demo-hero img { width: 100%; max-width: 64px; padding: var(--space-1); transition: opacity 300ms ease; }
@media (max-width: 768px) { .demo-hero { grid-template-columns: repeat(4, 1fr); gap: var(--space-2); padding: var(--space-3); } .demo-hero span:nth-child(n+9) { display: none; } .demo-hero img { max-width: 56px; } }
/* Footer situs: isinya sejajar dengan kolom isi */
.site-footer p { margin: 0; }
@media (min-width: 769px) { body > .site-footer .wrap { max-width: 1200px; margin: 0; padding: 0 var(--space-16); } .sidebar-tutup body > .site-footer .wrap { margin: 0 auto; } }
.demo-sec { padding-top: var(--space-8); }
/* Halaman ini panjang: bagian di luar layar tidak dihitung ulang tiap frame. Dipasang setelah dimuat, jadi tinggi asli tiap bagian sudah diingat dan tautan menu tetap mendarat tepat. */
.demo-sec { contain-intrinsic-size: auto 1500px; }
.demo-siap .demo-sec { content-visibility: auto; overflow-clip-margin: 32px; }
.demo-group + .demo-sec { padding-top: var(--space-4); }
.demo-sec > h3 { margin-bottom: var(--space-3); font-size: var(--text-2xl); font-weight: 650; line-height: 1.25; letter-spacing: -0.03em; }
.demo-sec > .prose h4, .demo-grup > h4 { font-size: var(--text-xl); font-weight: 600; line-height: 1.4; letter-spacing: -0.02em; }
.demo-sec > .prose h5 { margin: var(--space-6) 0 var(--space-2); font-size: var(--text-lg); font-weight: 600; color: var(--color-navy); }
.demo-sec > * + * { margin-top: var(--space-4); }
html[lang="en"] :is(.prose, .demo-aturan div)[data-lang="id"], html:not([lang="en"]) :is(.prose, .demo-aturan div)[data-lang="en"] { display: none; }
.demo-aturan { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 380px), 1fr)); gap: var(--space-4); align-items: start; }
.demo-resep { grid-template-columns: repeat(auto-fill, minmax(min(100%, 260px), 1fr)); align-items: stretch; }
.aturan-butir { padding: var(--space-4); background: var(--color-white); border: 1px solid var(--color-gray-200); border-radius: var(--radius-lg); font-size: var(--text-base); line-height: 1.6; color: var(--color-gray-700); }
.aturan-butir > strong { display: block; font-size: var(--text-lg); font-weight: 600; line-height: 1.4; color: var(--color-navy); }
.demo-resep .aturan-butir > strong { margin-top: var(--space-3); }
.aturan-banding { display: grid; grid-template-columns: 1fr 1fr; gap: var(--space-3); margin-top: var(--space-3); }
.aturan-banding > div { min-width: 0; }
.aturan-banding > div > span { display: block; margin-top: var(--space-2); font-weight: 600; }
.aturan-ya { color: var(--color-green); }
.aturan-tidak { color: var(--color-danger); }
.aturan-layar { display: flex; flex-wrap: wrap; align-items: center; justify-content: center; align-content: center; gap: var(--space-2); min-height: 128px; padding: var(--space-3); overflow: hidden; background: var(--color-bg); border: 1px dashed var(--color-gray-300); border-radius: var(--radius-md); pointer-events: none; }
.aturan-layar strong { font-size: var(--text-lg); font-weight: 700; color: var(--color-navy); text-align: center; }
.aturan-layar .card { padding: var(--space-4); }
.aturan-layar .card > strong { display: block; font-size: var(--text-base); text-align: left; }
.aturan-layar .btn { height: 36px; padding: 0 var(--space-4); font-size: var(--text-base); }
.aturan-layar code { font-size: var(--text-xs); overflow-wrap: anywhere; }
.aturan-titik { width: 14px; height: 14px; border-radius: 50%; }
.aturan-hias { padding-bottom: var(--space-2); border-bottom: 2px solid var(--color-red); }
.aturan-merek { display: flex; align-items: center; gap: var(--space-2); }
.aturan-merek i { width: 28px; height: 28px; border-radius: var(--radius-sm); background: var(--color-navy); }
.aturan-merek img { width: 44px; }
.aturan-butir details { margin-top: var(--space-3); }
.aturan-butir summary { width: fit-content; cursor: pointer; color: var(--color-gray-500); }
.aturan-butir summary:hover { color: var(--color-navy); }
.aturan-butir details > div { margin-top: var(--space-2); }
.aturan-butir > :is(details, .aturan-resep) code { padding: 1px 5px; border-radius: 4px; background: var(--color-gray-100); font-size: var(--text-xs); overflow-wrap: anywhere; }
.demo-sec > .prose { font-size: var(--text-lg); line-height: 1.75; color: var(--color-gray-700); }
.demo-sec > .prose > :is(p, ul, ol) { max-width: 68ch; }
.demo-sec > .prose .table-wrap, .demo-sec > .prose .checklist { margin: var(--space-4) 0; }
.demo-sec > .prose .checklist li { margin: 0; padding: 0; }
.demo-stage, .demo-type, .demo-tokens { padding: var(--space-6); border: 1px dashed var(--color-gray-300); border-radius: var(--radius-lg); }
/* transform membuat elemen position: fixed tetap di dalam bingkai */
.search-item small { display: block; font-size: var(--text-xs); color: var(--color-gray-500); }
.demo-cari-pratinjau { display: flex; flex-wrap: wrap; gap: var(--space-1); margin-top: var(--space-1); }
.demo-cari-pratinjau img { width: 28px; height: 28px; }
.demo-stage-search { --header-height: 64px; min-height: 180px; transform: translateZ(0); }
@media (min-width: 769px) { .demo-stage-search .search-results { right: auto; left: 0; } }
/* Potret Leaflet untuk panel pratinjau dan file:// */
.demo-stage .map-view:not(.leaflet-container) { background: ${potret('terang')}; }
[data-theme="dark"] .demo-stage .map-view:not(.leaflet-container) { background: ${potret('gelap')}; }
.demo-frame { position: relative; overflow: hidden; padding: 0; transform: translateZ(0); }
.demo-frame-header { height: 120px; overflow: visible; z-index: 2; transition: height 260ms cubic-bezier(0.2, 0.9, 0.3, 1); }
/* bingkai ikut memanjang saat menu akun terbuka, jadi menu tidak meluber ke blok kode di bawahnya */
.demo-frame-header:has(.akun-wrap.terbuka) { height: 300px; }
.demo-frame-header .site-header { border-radius: var(--radius-lg) var(--radius-lg) 0 0; }
.demo-kursor { position: absolute; left: -3px; top: -2px; z-index: 300; width: 22px; height: 22px; pointer-events: none; opacity: 0; background: no-repeat center / contain url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 22 22'%3E%3Cpath d='M3 2l15 9.5-6.5 1.6L8.3 20z' fill='%23111' stroke='%23fff' stroke-width='1.5' stroke-linejoin='round'/%3E%3C/svg%3E"); transition: translate 800ms cubic-bezier(0.4, 0, 0.2, 1), opacity 200ms, scale 120ms; }
.demo-kursor.tampil { opacity: 1; }
.demo-kursor.klik { scale: 0.85; }
.demo-kursor.klik::before { content: ''; position: absolute; left: -9px; top: -10px; width: 24px; height: 24px; border-radius: 50%; background: var(--color-red); animation: demo-riak 450ms ease-out forwards; }
@keyframes demo-riak { from { opacity: 0.45; scale: 0.3; } to { opacity: 0; scale: 1.8; } }
/* contoh kecil diletakkan di tengah panggung */
.demo-stage:has(> :is(.login-pmi, .toast, .tooltip-contoh, .email-contoh, .dialog)) { display: grid; justify-items: center; }
/* tooltip contoh ditampilkan terus supaya terlihat tanpa hover */
.demo-stage:has(> .tooltip-contoh) { padding-top: 88px; }
.demo-stage .tooltip-contoh .tooltip { opacity: 1; transform: translate(-50%, 0); }
/* Halaman tiruan: sidebar dan isi menempati baris yang sama. Bingkai lebar: isi bergeser saat sidebar dibuka. Bingkai sempit: sidebar menjadi laci di atas isi. */
.demo-frame-sidebar { display: grid; grid-template-columns: minmax(0, 1fr); container-type: inline-size; }
.demo-frame-sidebar .site-header { position: relative; z-index: 3; }
.demo-frame-sidebar .sidebar { grid-area: 2 / 1; position: relative; top: 0; z-index: 2; transform: none; visibility: visible; transition: transform var(--transition-slow), visibility var(--transition-slow); }
.demo-frame-sidebar.tutup .sidebar { transform: translateX(-100%); visibility: hidden; }
.demo-isi { grid-area: 2 / 1; display: grid; align-content: start; gap: var(--space-6); margin-left: var(--sidebar-width); padding: var(--space-8); transition: margin-left var(--transition-slow); }
.demo-frame-sidebar.tutup .demo-isi { margin-left: 0; }
.demo-isi-hero { display: grid; grid-template-columns: minmax(0, 1.5fr) minmax(0, 1fr); gap: var(--space-6); }
.demo-isi-hero > div { display: grid; align-content: center; justify-items: start; gap: var(--space-3); }
.demo-isi-hero p { margin: 0; color: var(--color-gray-500); }
.demo-isi-judul { font-size: var(--text-3xl); font-weight: 700; line-height: 1.1; letter-spacing: -0.04em; color: var(--color-navy); }
/* ikon berwarna selalu di atas putih, di kedua tema */
.demo-isi-gambar { display: grid; place-items: center; padding: var(--space-4); border: 1px solid var(--color-gray-200); border-radius: var(--radius-lg); background: #FFFFFF; }
.demo-isi-gambar img { width: 100%; max-width: 140px; }
.demo-isi-kartu { display: grid; grid-template-columns: 1fr 1fr; gap: var(--space-3); }
.demo-isi i { display: block; height: 10px; border-radius: var(--radius-full); background: var(--color-gray-100); }
.demo-isi i:last-child { width: 60%; margin-top: var(--space-3); }
@container (max-width: 760px) { .demo-isi { padding: var(--space-6); } .demo-isi-hero { grid-template-columns: minmax(0, 1fr); } .demo-isi-gambar { display: none; } }
@container (max-width: 520px) { .demo-isi { margin-left: 0; } .demo-frame-sidebar .sidebar { width: min(var(--sidebar-width), 80%); box-shadow: var(--shadow-lg); } }
.demo-contoh { margin: var(--space-4) 0 var(--space-6); padding: var(--space-6); border: 1px dashed var(--color-gray-300); border-radius: var(--radius-lg); font-size: var(--text-base); line-height: 1.55; }
.demo-contoh :is(figure, p, ul) { margin: 0; padding: 0; }
.demo-contoh .side-nav { width: 100%; }
.demo-contoh .side-nav li { margin: 0; padding: 0; }
.demo-contoh .side-nav a { color: var(--color-navy); text-decoration: none; }
.demo-contoh .side-nav .active > a::before { left: 0; }
.demo-contoh img { margin: 0; border: 0; border-radius: var(--radius-sm); }
.demo-contoh figcaption { color: var(--color-gray-500); }
.demo-contoh figcaption code { display: block; width: fit-content; margin-top: var(--space-1); font-family: var(--font-mono); font-size: var(--text-xs); }
.demo-rak-sampel { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(170px, 100%), 1fr)); gap: var(--space-6) var(--space-4); }
.demo-sampel > div { display: flex; align-items: center; justify-content: center; gap: var(--space-4); min-height: 112px; margin-bottom: var(--space-2); padding: var(--space-4); border-radius: var(--radius-md); background: var(--color-bg); box-shadow: inset 0 0 0 1px var(--color-gray-200); color: var(--color-navy); }
.demo-sampel > div > :is(div, ul) { min-width: 0; }
.demo-sampel .side-nav + .note { margin-top: var(--space-3); }
.demo-porsi { display: flex; height: 28px; overflow: hidden; border: 1px solid var(--color-gray-200); border-radius: var(--radius-sm); }
.demo-porsi i { flex: 90; background: var(--color-bg); }
.demo-porsi i:nth-child(2) { flex: 8; background: var(--color-navy); }
.demo-porsi i:nth-child(3) { flex: 2; background: var(--color-red); }
.demo-contoh .demo-ket { margin: var(--space-2) 0 var(--space-6); color: var(--color-gray-500); }
.demo-aksen-biru { --color-red: #1D4ED8; --color-red-soft: rgba(29, 78, 216, 0.08); }
[data-theme="dark"] .demo-aksen-biru { --color-red: #7AA7FF; --color-red-soft: rgba(122, 167, 255, 0.12); }
.demo-latar { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(150px, 100%), 1fr)); gap: var(--space-2); }
.demo-latar > div { display: flex; flex-direction: column; justify-content: space-between; min-height: 88px; padding: var(--space-3); border: 1px solid var(--color-gray-200); border-radius: var(--radius-md); font-weight: 600; }
.demo-latar .besar { font-size: 24px; line-height: 1.1; }
.demo-latar small { font-family: var(--font-mono); font-size: var(--text-xs); font-weight: 400; }
.demo-latar > div:has(.besar) small { width: fit-content; padding: 0 var(--space-1); border-radius: 4px; background: var(--ifrc-white); color: var(--ifrc-navy); }
.demo-dua { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: var(--space-6); }
@media (max-width: 768px) { .demo-dua { grid-template-columns: minmax(0, 1fr); } .demo-contoh { padding: var(--space-4); } }
.demo-dua > figure > figcaption { margin-top: var(--space-2); }
.demo-tata { display: grid; gap: var(--space-1); height: 260px; padding: var(--space-2); border-radius: var(--radius-md); background: var(--color-gray-100); font-size: var(--text-xs); font-weight: 500; color: var(--color-gray-600); }
.demo-tata > div { display: grid; place-items: center; min-width: 0; text-align: center; border: 1px solid var(--color-gray-200); border-radius: var(--radius-sm); background: var(--color-white); }
.demo-tata-a { grid-template: 24px 1fr 24px 60px 32px / 10% 1fr 1fr 10%; }
.demo-tata-a :is(.th, .tf) { grid-column: 1 / -1; }
.demo-tata-a :is(.hero, .judul) { grid-column: 2 / 4; }
.demo-tata-a .k:nth-child(4) { grid-column: 2; }
.demo-tata-b { grid-template: 24px 20px 40px 1fr 24px 32px / 28% 1fr; }
.demo-tata-b .th { grid-column: 1 / -1; }
.demo-tata-b .ts { grid-row: 2 / -1; }
.demo-tata-b > :is(.tb, .tk, .tm, .tp, .tf) { grid-column: 2; }
.demo-tata .tf { background: #011E41; color: #FFFFFF; }
.demo-tema { overflow: hidden; border: 1px solid var(--color-gray-200); border-radius: var(--radius-md); background: var(--color-bg); color: var(--color-gray-700); }
.demo-tema .card { display: grid; justify-items: start; gap: var(--space-3); margin: var(--space-4); }
.demo-tema .card strong { font-size: var(--text-lg); color: var(--color-navy); }
.demo-tema .card img { background: #FFFFFF; }
.demo-tema-kaki { padding: var(--space-3) var(--space-4); background: #011E41; color: #FFFFFF; }
.demo-kata { display: grid; align-content: start; justify-items: start; gap: var(--space-3); }
.demo-kata > :is(.card, .note) { width: 100%; }
.demo-kata .card strong { font-size: var(--text-lg); color: var(--color-navy); }
.demo-contoh .demo-kata figcaption { margin: 0; font-weight: 600; }
.demo-contoh .demo-kata .ya { color: var(--color-green); }
.demo-contoh .demo-kata .tidak { color: var(--color-danger); }
.demo-tengah { display: grid; justify-items: center; }
.demo-contoh .menu-akun a { text-decoration: none; }
.demo-tab { display: flex; align-items: center; gap: var(--space-2); padding: var(--space-2) var(--space-3); border-radius: var(--radius-md) var(--radius-md) 0 0; background: var(--color-white); border: 1px solid var(--color-gray-200); border-bottom: 0; font-size: var(--text-xs); }
.demo-tab i { margin-left: var(--space-6); font-style: normal; color: var(--color-gray-500); }
.demo-apl { display: grid; justify-items: center; gap: var(--space-1); }
.demo-contoh .demo-apl img { border-radius: 14px; box-shadow: var(--shadow-md); }
.demo-contoh .demo-apl.bulat img { border-radius: 50%; }
.demo-kanvas { position: relative; display: block; line-height: 0; background: repeating-linear-gradient(0deg, var(--color-gray-200) 0 1px, transparent 1px 16px), repeating-linear-gradient(90deg, var(--color-gray-200) 0 1px, transparent 1px 16px); }
.demo-kanvas::after { content: ''; position: absolute; inset: var(--tepi); border: 1px dashed var(--color-red); }
.demo-contoh :is(.demo-ubin-colour, .demo-ubin-black) { background: #FFFFFF; }
.demo-contoh .demo-ubin-white { background: #011E41; }
.demo-contoh .demo-kanvas img { border-radius: 0; }
/* ratusan ikon: digulir di dalam kotak supaya halaman tidak memanjang */
.demo-padanan { max-height: 640px; margin: var(--space-4) 0; padding: 0 var(--space-4); overflow-y: auto; border: 1px solid var(--color-gray-200); border-radius: var(--radius-lg); }
.demo-padanan section { padding: var(--space-4) 0; }
.demo-padanan section + section { border-top: 1px solid var(--color-gray-200); }
.demo-padanan img:not([src]) { visibility: hidden; }
.demo-padanan h5 { margin: 0 0 var(--space-3); font-size: var(--text-lg); font-weight: 600; color: var(--color-navy); }
.demo-padanan section > div { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(112px, 100%), 1fr)); gap: var(--space-3) var(--space-2); }
@media (max-width: 768px) { .demo-padanan section > div { grid-template-columns: repeat(auto-fill, minmax(88px, 1fr)); } }
.demo-padanan-ikon { display: flex; flex-direction: column; align-items: center; gap: var(--space-1); min-width: 0; text-align: center; line-height: 1.4; }
.prose .demo-padanan img { width: 56px; height: 56px; margin: 0; padding: var(--space-1); background: #FFFFFF; }
.prose .demo-padanan code { max-width: 100%; padding: 0; background: none; font-size: var(--text-xs); color: var(--color-gray-600); }
.demo-padanan-ket { grid-column: 1 / -1; font-size: var(--text-base); color: var(--color-gray-500); }
.demo-code, .demo-code[open] summary { border-color: #3C3C3C; }
.demo-code { overflow: hidden; background: #252526; }
.demo-code summary, .demo-code summary:hover { font-size: var(--text-base); font-weight: 500; color: #D4D4D4; }
.demo-code summary:hover { background: #2D2D2D; }
.demo-code summary::after { border-color: #A0A0A0; }
.demo-code :focus-visible { outline-color: #FFFFFF; outline-offset: -3px; }
.demo-code pre { max-height: 420px; border-radius: 0; }
.demo-tokens { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(130px, 100%), 1fr)); gap: var(--space-4); }
@media (min-width: 769px) { .demo-tokens { grid-template-columns: repeat(4, 1fr); } }
.demo-tokens code, .demo-type code { display: block; font-family: var(--font-mono); font-size: var(--text-xs); color: var(--color-gray-700); overflow-wrap: anywhere; }
.demo-tokens small { display: block; font-size: var(--text-xs); line-height: 1.5; color: var(--color-gray-500); }
.demo-palet { margin: var(--space-4) 0; }
.demo-palet .demo-box { height: 120px; }
.demo-palet strong { display: block; font-size: var(--text-base); line-height: 1.5; color: var(--color-navy); }
.prose .demo-palet code { padding: 0; background: none; }
.demo-palet small { margin-top: var(--space-1); }
.demo-box { display: block; height: 64px; margin-bottom: var(--space-2); border: 1px solid var(--color-gray-200); border-radius: var(--radius-md); background: var(--color-white); }
.demo-type > div { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: var(--space-1) var(--space-4); padding: var(--space-3) 0; border-bottom: 1px solid var(--color-gray-200); line-height: 1.2; color: var(--color-navy); }
.demo-type > div:first-child { padding-top: 0; }
.demo-type > div:last-child { padding-bottom: 0; border-bottom: 0; }
.demo-bar { height: 16px; border-radius: 2px; background: var(--color-navy); }
.demo-saring { position: sticky; top: var(--header-height); z-index: 1; display: flex; flex-wrap: wrap; align-items: flex-end; gap: var(--space-3) var(--space-4); margin-top: var(--space-4); padding: var(--space-4) 0; background: var(--color-bg); }
.demo-saring .field { flex: 1 1 180px; min-width: 0; }
.demo-saring .field:first-child { flex: 2 1 260px; }
@media (max-width: 768px) { .demo-saring .field { flex-basis: 140px; } .demo-saring .field:first-child { flex-basis: 100%; } }
.demo-saring select { width: 100%; }
.demo-saring p { flex-basis: 100%; min-height: 1.6em; font-size: var(--text-base); color: var(--color-gray-500); overflow-wrap: anywhere; }
.demo-kategori { margin-top: var(--space-3); }
.demo-grup { margin-top: var(--space-8); }
.demo-grup > h4 { margin: 0; }
.demo-grup > p { margin: var(--space-1) 0 0; color: var(--color-gray-500); font-size: var(--text-base); }
.demo-grup:not(:has(.demo-kategori:not([hidden]))) { display: none; }
.demo-kategori summary small { font-weight: 400; color: var(--color-gray-500); }
.demo-rak { display: grid; grid-template-columns: repeat(auto-fill, minmax(112px, 1fr)); gap: var(--space-2); padding: var(--space-4); }
@media (max-width: 768px) { .demo-rak { grid-template-columns: repeat(auto-fill, minmax(96px, 1fr)); padding: var(--space-3); } }
.demo-ikon { display: flex; flex-direction: column; align-items: center; gap: var(--space-2); min-width: 0; padding: var(--space-2); border: 1px solid var(--color-gray-200); border-radius: var(--radius-md); background: var(--color-white); font-size: var(--text-base); line-height: 1.35; color: var(--color-gray-600); cursor: pointer; }
.demo-ikon:hover { border-color: var(--color-navy); }
.demo-ikon img { transition: transform var(--transition-normal); }
.demo-ikon:hover img { transform: scale(1.06); }
.demo-ikon span { max-width: 100%; overflow-wrap: anywhere; }
.demo-ikon img { display: block; width: 100%; height: 72px; object-fit: contain; border-radius: var(--radius-sm); }
/* Warna ikon tetap, jadi latarnya juga tetap di kedua tema */
.demo-ikon img:is([data-v="colour"], [data-v="black"]) { padding: var(--space-1); background: #FFFFFF; }
.demo-ikon img[data-v="white"] { padding: var(--space-1); background: #011E41; }
.demo-ikon img[data-v="mono"] { padding: var(--space-6) 0; }
[data-theme="dark"] .demo-ikon img[data-v="mono"], [data-theme="dark"] .demo-cari-pratinjau img.mono { filter: invert(1); }
/* Bagian 28. Satu putaran 3 detik: 500ms = 16.67%, 300ms = 10%, 220ms = 7.33%. Tanpa .is-jalan yang tampil adalah hasil akhir. */
.demo-gerak-atas { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: var(--space-3); margin-bottom: var(--space-4); }
.demo-gerak-atas p { flex: 1 1 280px; color: var(--color-gray-600); }
.demo-gerak figure { margin: 0; }
.demo-gerak figcaption { display: flex; flex-direction: column; margin-top: var(--space-4); font-size: var(--text-base); color: var(--color-gray-500); }
.demo-gerak figcaption strong { font-size: var(--text-lg); font-weight: 600; color: var(--color-navy); }
.demo-layar { position: relative; display: grid; align-items: center; height: 152px; padding: var(--space-4); overflow: hidden; border: 1px solid var(--color-gray-200); border-radius: var(--radius-md); background: var(--color-gray-50); font-size: var(--text-base); color: var(--color-gray-500); }
.demo-layar .card { padding: var(--space-4); }
.demo-layar .card > strong { display: flex; align-items: center; justify-content: space-between; font-size: var(--text-lg); color: var(--color-navy); }
.demo-layar .chart-plot { --y: 0px; height: 104px; margin: 0; }
.demo-layar polyline { stroke: var(--color-chart-1); }
.demo-mini { position: absolute; inset: 0; display: grid; align-items: center; padding: var(--space-4); background: var(--color-bg); color: var(--color-gray-500); }
.demo-g-tema { opacity: 0; }
.demo-g-lipat { align-self: start; }
.demo-g-lipat > div { height: 56px; overflow: hidden; }
.demo-g-lipat span { display: block; padding-top: var(--space-2); line-height: 20px; }
.demo-g-lipat i { width: 8px; height: 8px; border: solid var(--color-gray-500); border-width: 0 1.5px 1.5px 0; transform: translateY(2px) rotate(-135deg); }
.demo-g-menu { position: absolute; inset: 0 40% 0 0; padding: var(--space-4); background: var(--color-white); border-right: 1px solid var(--color-gray-200); box-shadow: var(--shadow-lg); color: var(--color-gray-700); }
.demo-g-menu span { display: block; line-height: 36px; }
/* !important: tombol Jalankan tetap berfungsi walau perangkat meminta pengurangan gerak */
.is-jalan .reveal { animation: putar-muncul 3s infinite both !important; }
.is-jalan .reveal:nth-child(2) { animation-delay: 60ms !important; }
.is-jalan .reveal:nth-child(3) { animation-delay: 120ms !important; }
.is-jalan .demo-g-sorot { animation: putar-sorot 3s ease infinite !important; }
.is-jalan .demo-g-tema { animation: putar-tema 3s cubic-bezier(0.4, 0, 0.2, 1) infinite !important; }
.is-jalan .demo-g-lipat > div { animation: putar-lipat 3s cubic-bezier(0.4, 0, 0.2, 1) infinite !important; }
.is-jalan .demo-g-lipat i { animation: putar-panah 3s ease infinite !important; }
.is-jalan .demo-g-menu { animation: putar-menu 3s ease infinite !important; }
.is-jalan .demo-g-garis { animation: putar-garis 3s cubic-bezier(0.2, 0, 0, 1) infinite !important; }
.is-jalan .demo-g-kolom { animation: putar-kolom 3s cubic-bezier(0.2, 0, 0, 1) infinite !important; }
@keyframes putar-muncul { 0% { opacity: 0; transform: translateY(16px); animation-timing-function: cubic-bezier(0.2, 0, 0, 1); } 16.67%, 88% { opacity: 1; transform: none; } 95%, 100% { opacity: 0; transform: none; } }
@keyframes putar-sorot { 0%, 20%, 77.33%, 100% { transform: none; border-color: var(--color-gray-200); box-shadow: none; } 27.33%, 70% { transform: translateY(-2px); border-color: var(--color-gray-300); box-shadow: var(--shadow-md); } }
@keyframes putar-tema { 0%, 20%, 80%, 100% { opacity: 0; } 30%, 70% { opacity: 1; } }
@keyframes putar-lipat { 0%, 15%, 85%, 100% { height: 0; opacity: 0; } 25%, 75% { height: 56px; opacity: 1; } }
@keyframes putar-panah { 0%, 15%, 82.33%, 100% { transform: translateY(-2px) rotate(45deg); } 22.33%, 75% { transform: translateY(2px) rotate(-135deg); } }
@keyframes putar-menu { 0%, 15%, 82.33%, 100% { transform: translateX(-110%); } 22.33%, 75% { transform: none; } }
@keyframes putar-garis { 0%, 5% { opacity: 1; clip-path: inset(-24px 100% -24px -24px); } 21.67%, 88% { opacity: 1; clip-path: inset(-24px); } 95%, 100% { opacity: 0; clip-path: inset(-24px); } }
@keyframes putar-kolom { 0%, 5% { opacity: 1; clip-path: inset(100% -24px -24px); } 21.67%, 88% { opacity: 1; clip-path: inset(-24px); } 95%, 100% { opacity: 0; clip-path: inset(-24px); } }
.demo-grup:not([data-grup="antarmuka"]) .demo-ikon small { display: none; } /* label sumber hanya perlu di Antarmuka yang campuran */
.demo-ikon small { padding: 0 var(--space-1); border-radius: var(--radius-sm); font-size: var(--text-xs); font-weight: 600; text-transform: uppercase; letter-spacing: 0.04em; }
.demo-sumber-sims { background: var(--color-gray-100); color: var(--color-navy); }
.demo-sumber-go { box-shadow: inset 0 0 0 1px var(--color-gray-300); color: var(--color-gray-600); }
.demo-sumber-baru { background: var(--color-red-soft); color: var(--color-red); }
.demo-ikon[hidden], .demo-kategori[hidden] { display: none; }
</style>
</head>
<body>
${header}<aside id="sidebar" class="sidebar"><nav aria-label="Isi panduan" data-en-label="Guide contents"><ul class="side-nav">
${menu}
</ul></nav></aside>
<main id="main" class="main with-sidebar">
${hero}
${grup.map(([nama, isi, hidup]) => `<h2 class="demo-group" data-en="${en(nama)}">${nama}</h2>\n${isi.map((s) => bagian(s, hidup)).join('\n')}`).join('\n')}
</main>
<footer class="site-footer">
  <div class="wrap">
    <div class="footer-top">
      <div><a href="#main" class="footer-title">RC Style Guide</a><p data-en="Tokens, copy-ready components, and an icon library so every app looks consistent.">Token, komponen siap salin, dan pustaka ikon supaya tampilan setiap aplikasi seragam.</p></div>
      <nav aria-label="Navigasi footer" data-en-label="Footer navigation"><a href="https://github.com/indrautomoputra/rc-style-guide">GitHub</a><a href="https://github.com/indrautomoputra/rc-style-guide/releases" data-en="Version history">Riwayat versi</a><a href="https://github.com/indrautomoputra/rc-style-guide/blob/main/CONTRIBUTING.md" data-en="Contributing guide">Panduan kontribusi</a><a href="https://github.com/indrautomoputra/rc-style-guide/issues" data-en="Report an issue">Laporkan masalah</a></nav>
    </div>
    <div class="footer-bottom"><span data-en="This guide is not an official IFRC or PMI publication. Icons made for this guide are not official IFRC or PMI icons.">Panduan ini bukan terbitan resmi IFRC atau PMI. Ikon buatan panduan ini bukan ikon resmi IFRC atau PMI.</span><a href="#main" data-en="Back to top">Kembali ke atas</a></div>
  </div>
</footer>
<script type="application/json" id="isi-ikon">${isiIkon}</script>
<script>
${blocks(komponen, 'js').join('\n')}
// Pencarian di header: judul bagian, subjudul, dan isi pembahasan. Kata Indonesia dan Inggris sama-sama dicocokkan; judul hasil mengikuti bahasa aktif
const indo = () => document.documentElement.lang !== 'en';
const kotakCari = document.getElementById('demo-cari'), inputCari = kotakCari.querySelector('input');
// Satu entri per bagian dan per subjudul; kode dan pustaka ikon tidak ikut
const entri = [...document.querySelectorAll('.demo-sec')].flatMap((sec) => {
  const h3 = sec.querySelector('h3'), judul = { id: h3.textContent, en: h3.dataset.en };
  const susun = (lang) => {
    const daftar = [{ el: sec, judul: judul[lang], teks: '' }];
    for (const anak of sec.children) {
      if (anak.dataset.lang && anak.dataset.lang !== lang || !anak.matches('.prose, .demo-stage, .demo-tokens, .demo-type, .demo-aturan')) continue;
      for (const n of anak.matches('.prose') ? anak.children : [anak]) {
        if (n.tagName === 'H4') daftar.push({ el: n, judul: lang === 'en' && n.dataset.en || n.textContent, teks: '' });
        else daftar.at(-1).teks += ' ' + n.textContent;
      }
    }
    return daftar;
  };
  const en = susun('en');
  return susun('id').map((id, i) => {
    const semuaJudul = (id.judul + ' ' + en[i].judul).toLowerCase();
    return { id, en: en[i], induk: i ? judul : null, semuaJudul, semuaTeks: [semuaJudul, judul.id, judul.en, id.teks, en[i].teks].join(' ').toLowerCase() };
  });
});
entri.forEach((e, i) => { for (const l of ['id', 'en']) e[l].el.id ||= 'cari-' + l + '-' + i; });
function tampilCari() {
  kotakCari.querySelector('.search-results')?.remove();
  const kata = inputCari.value.trim().toLowerCase();
  if (!kata) return;
  const kataIkon = kata.replace(/[-_/]/g, ' ').split(' ').filter(Boolean), kataTeks = kata.split(' ').filter(Boolean), bahasa = indo() ? 'id' : 'en';
  const hasil = entri.filter((e) => kataTeks.every((k) => e.semuaTeks.includes(k)));
  const diJudul = hasil.filter((e) => kataTeks.every((k) => e.semuaJudul.includes(k)));
  // Tidak ada judul yang memuat semua kata, misalnya "layar galat": judul yang memuat salah satunya ikut tampil di akhir
  if (!diJudul.length) hasil.push(...entri.filter((e) => !hasil.includes(e) && kataTeks.some((k) => k.length > 2 && e.semuaJudul.includes(k))));
  const kotak = document.createElement('div');
  kotak.className = 'search-results';
  const tampilkan = (e) => {
    const item = Object.assign(document.createElement('a'), { className: 'search-item', href: '#' + e[bahasa].el.id, textContent: e[bahasa].judul });
    if (e.induk) item.append(Object.assign(document.createElement('small'), { textContent: e.induk[bahasa] }));
    kotak.append(item);
  };
  diJudul.forEach(tampilkan);
  // ikon juga ikut dicari: satu baris hasil yang membuka pustaka ikon dengan kata yang sama
  const cocok = [...document.querySelectorAll('.demo-ikon')].filter((t) => kataIkon.every((k) => t.dataset.nama.includes(k))), nIkon = cocok.length;
  if (nIkon) {
    const item = Object.assign(document.createElement('a'), { className: 'search-item', href: '#', textContent: (indo() ? 'Ikon: ' + nIkon + ' cocok' : 'Icons: ' + nIkon + ' found') });
    item.addEventListener('click', (e) => {
      e.preventDefault();
      const cari = document.getElementById('ikon-cari');
      cari.value = inputCari.value.trim();
      document.getElementById('ikon-topik').value = document.getElementById('ikon-sumber').value = '';
      cari.dispatchEvent(new Event('input'));
      document.querySelector('.demo-pustaka').scrollIntoView({ behavior: 'smooth' });
    });
    const pratinjau = document.createElement('span');
    pratinjau.className = 'demo-cari-pratinjau';
    for (const t of cocok.slice(0, 8)) pratinjau.append(Object.assign(new Image(), { alt: '', className: t.dataset.mono ? 'mono' : '', src: 'data:image/svg+xml,' + encodeURIComponent(isiIkon[t.dataset[t.dataset.mono ? 'mono' : 'colour']]) }));
    item.append(pratinjau);
    kotak.append(item);
  }
  hasil.filter((e) => !diJudul.includes(e)).forEach(tampilkan); // yang hanya cocok di isi tampil paling akhir
  if (!hasil.length && !nIkon) kotak.append(Object.assign(document.createElement('p'), { className: 'search-empty', textContent: indo() ? 'Tidak ditemukan' : 'Not found' }));
  kotakCari.append(kotak);
}
inputCari.addEventListener('input', tampilCari);
inputCari.addEventListener('keydown', (e) => { if (e.key === 'Escape') { inputCari.value = ''; tampilCari(); } });
document.addEventListener('click', (e) => {
  if (e.target.closest('.search-item')) { inputCari.value = ''; tampilCari(); }
  else if (!kotakCari.contains(e.target)) kotakCari.querySelector('.search-results')?.remove();
});
document.addEventListener('langchange', tampilCari);

// Hanya untuk halaman demo: tautan contoh tidak ke mana-mana, menu mengikuti posisi gulir
document.addEventListener('click', (e) => {
  if (e.target.closest('.demo-stage a')) e.preventDefault();
  if (e.target.closest('#sidebar a') && sidebar.classList.contains('open')) navBtn.click();
});
// Hanya untuk demo: kursor tiruan mengklik contoh berulang-ulang, berhenti begitu pengguna menyentuh contohnya
const tidur = (ms) => new Promise((r) => setTimeout(r, ms));
function kursorDemo(bingkai, putaran, saatDisentuh = () => {}) {
  if (!bingkai || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const kursor = document.createElement('span');
  kursor.className = 'demo-kursor';
  kursor.setAttribute('aria-hidden', 'true');
  bingkai.append(kursor);
  let terlihat = false;
  const k = {
    jalan: true,
    ke(x, y) { kursor.style.translate = x + 'px ' + y + 'px'; },
    keTengah(el) { const b = bingkai.getBoundingClientRect(), a = el.getBoundingClientRect(); k.ke(a.left - b.left + a.width / 2, a.top - b.top + a.height / 2); },
    tampil(ya) { kursor.classList.toggle('tampil', ya); },
    async klik(el) { kursor.classList.add('klik'); el.click(); await tidur(450); kursor.classList.remove('klik'); },
  };
  new IntersectionObserver(([e]) => { terlihat = e.isIntersecting; }).observe(bingkai);
  bingkai.addEventListener('pointerdown', () => {
    if (!k.jalan) return;
    k.jalan = false; kursor.remove();
    saatDisentuh();
  }, { capture: true });
  (async () => { while (k.jalan) { if (terlihat) await putaran(k, bingkai); else await tidur(600); } })();
}
{
  const wadah = document.querySelector('.site-header-pmi .akun-wrap'), tombol = wadah?.querySelector('.akun');
  kursorDemo(wadah?.closest('.demo-stage'), async (k, bingkai) => {
    if (!tombol.offsetWidth || wadah.classList.contains('terbuka')) return tidur(600);
    k.ke(bingkai.offsetWidth * 0.5, 100); await tidur(50);
    k.tampil(true); await tidur(350);
    k.keTengah(tombol); await tidur(900); if (!k.jalan) return;
    await k.klik(tombol); await tidur(2400); if (!k.jalan) return;
    await k.klik(tombol); k.tampil(false); await tidur(1800);
  }, () => { if (wadah.classList.contains('terbuka')) tombol.click(); }); // tutup dulu, klik pengguna yang membukanya
}
// Contoh sidebar: klik memindahkan menu aktif dan judul hero; tombol menu membuka dan menutup sidebar
for (const bingkai of document.querySelectorAll('.demo-frame-sidebar')) {
  const tautan = [...bingkai.querySelectorAll('.side-nav a')];
  const judul = () => { const a = bingkai.querySelector('[aria-current]'); bingkai.querySelector('.demo-isi-judul').textContent = (a.querySelector('[data-en]') ?? a).textContent; };
  judul();
  document.addEventListener('langchange', judul);
  const tombol = bingkai.querySelector('.nav-toggle'), laci = () => bingkai.clientWidth <= 520; // sama dengan @container di CSS
  const buka = (ya) => { bingkai.classList.toggle('tutup', !ya); tombol.setAttribute('aria-expanded', String(ya)); };
  buka(true);
  tombol.addEventListener('click', () => buka(bingkai.classList.contains('tutup')));
  bingkai.addEventListener('click', (e) => {
    const pilih = e.target.closest('.side-nav a');
    if (!pilih) return;
    for (const a of tautan) {
      a.parentElement.classList.toggle('active', a === pilih);
      if (a === pilih) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    }
    judul();
    if (laci()) buka(false);
  });
  let giliran = 0;
  kursorDemo(bingkai, async (k) => {
    const tertutup = bingkai.classList.contains('tutup');
    if (tertutup || (!laci() && giliran++ % 3 === 2)) { // setelah dua menu, sidebar ditutup lalu dibuka lagi
      k.tampil(true); k.keTengah(tombol); await tidur(900); if (!k.jalan) return;
      await k.klik(tombol); return tidur(tertutup ? 700 : 1500);
    }
    const berikut = tautan[(tautan.findIndex((a) => a.hasAttribute('aria-current')) + 1) % tautan.length];
    k.tampil(true); k.keTengah(berikut); await tidur(900); if (!k.jalan) return;
    await k.klik(berikut); await tidur(1300);
  });
}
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
// Peta hidup hanya lewat http(s): server OpenStreetMap menolak file://. Selain itu yang tampil adalah potret peta dari demo-aset/.
if (location.protocol.startsWith('http')) {
  const css = Object.assign(document.createElement('link'), { rel: 'stylesheet', ${leaflet('href')}, crossOrigin: '' });
  const js = Object.assign(document.createElement('script'), { ${leaflet('src')}, crossOrigin: '', onload: () => buatPeta(document.querySelector('.map-app')) });
  css.onload = () => document.head.append(js);
  document.head.prepend(css);
}
// Bagian 28: contoh gerak berputar terus sampai dihentikan; pengguna yang mengurangi gerak memulainya sendiri
const contohGerak = document.getElementById('28-gerak'), tombolGerak = document.getElementById('gerak-tombol');
const aturGerak = (jalan) => { contohGerak.classList.toggle('is-jalan', jalan); tombolGerak.textContent = document.documentElement.lang === 'en' ? (jalan ? 'Stop' : 'Play') : (jalan ? 'Hentikan' : 'Jalankan'); };
tombolGerak.addEventListener('click', () => aturGerak(!contohGerak.classList.contains('is-jalan')));
aturGerak(!matchMedia('(prefers-reduced-motion: reduce)').matches);
document.addEventListener('langchange', () => aturGerak(contohGerak.classList.contains('is-jalan')));
// Pustaka ikon: saring menurut nama, kategori, dan warna; klik untuk menyalin letak file
const pustaka = document.querySelector('.demo-pustaka');
addEventListener('load', () => setTimeout(() => document.documentElement.classList.add('demo-siap'), 500));
const kategoriIkon = [...pustaka.querySelectorAll('.demo-kategori')];
const cariIkon = document.getElementById('ikon-cari'), warnaIkon = document.getElementById('ikon-warna'), statusIkon = document.getElementById('ikon-status'), sumberIkon = document.getElementById('ikon-sumber'), topikIkon = document.getElementById('ikon-topik');
const isiIkon = JSON.parse(document.getElementById('isi-ikon').textContent);
// Hero: semua ikon berganti bersamaan tiap 3 detik, beruntun 60ms supaya terlihat mengalir; berhenti bila tab tersembunyi atau pengguna mengurangi gerak
{
  const kolam = Object.keys(isiIkon).filter((f) => f.startsWith('pmi/') && f.includes('/colour/'));
  const sel = [...document.querySelectorAll('.demo-hero img')];
  const tenang = matchMedia('(prefers-reduced-motion: reduce)');
  setInterval(() => {
    if (document.hidden || tenang.matches) return;
    const lama = new Set(sel.map((i) => i.dataset.f));
    const baru = kolam.filter((f) => !lama.has(f)).sort(() => Math.random() - 0.5);
    sel.forEach((img, n) => setTimeout(() => {
      img.style.opacity = 0;
      setTimeout(() => { img.dataset.f = baru[n]; img.src = 'data:image/svg+xml,' + encodeURIComponent(isiIkon[baru[n]]); img.style.opacity = 1; }, 300);
    }, n * 60));
  }, 3000);
}
// Tabel padanan layanan: gambar baru dipasang saat barisnya hampir terlihat
const amatiPadanan = new IntersectionObserver((daftar) => {
  for (const { isIntersecting, target } of daftar) if (isIntersecting) {
    target.src = 'data:image/svg+xml,' + encodeURIComponent(isiIkon[target.dataset.padanan]);
    amatiPadanan.unobserve(target);
  }
}, { rootMargin: '400px' });
document.querySelectorAll('[data-padanan]').forEach((i) => amatiPadanan.observe(i));
function pasang(kategori) {
  if (!kategori.open) return;
  for (const t of kategori.querySelectorAll('.demo-ikon:not([hidden])')) {
    const v = t.dataset.mono ? 'mono' : warnaIkon.value;
    let img = t.querySelector('img');
    if (img?.dataset.v === v) continue;
    if (!img) { img = new Image(); img.alt = ''; t.prepend(img); }
    img.dataset.v = v;
    img.src = 'data:image/svg+xml,' + encodeURIComponent(isiIkon[t.dataset[v]]);
  }
}
function saring() {
  const kata = cariIkon.value.toLowerCase().replace(/[-_/]/g, ' ').split(' ').filter(Boolean);
  let total = 0;
  const adaTopik = new Set(), adaSumber = new Set();
  for (const kategori of kategoriIkon) {
    let n = 0;
    for (const t of kategori.querySelectorAll('.demo-ikon')) {
      const teks = kategori.dataset.kategori + ' ' + t.dataset.nama;
      const dasar = (t.dataset.mono || t.dataset[warnaIkon.value]) && kata.every((k) => teks.includes(k));
      const topik = t.dataset.topik.split(' '), okSumber = !sumberIkon.value || t.dataset.sumber === sumberIkon.value, okTopik = !topikIkon.value || topik.includes(topikIkon.value);
      // hitung pilihan yang masih punya hasil, supaya filter saling terkait
      if (dasar && okSumber) topik.forEach((x) => adaTopik.add(x));
      if (dasar && okTopik) adaSumber.add(t.dataset.sumber);
      t.hidden = !(dasar && okSumber && okTopik);
      if (!t.hidden) n++;
    }
    kategori.hidden = !n;
    kategori.querySelector('small').textContent = n;
    total += n;
  }
  statusIkon.textContent = total ? total + (indo() ? ' ikon' + (kata.length ? ' cocok' : '') : ' icons' + (kata.length ? ' found' : '')) : indo() ? 'Tidak ada ikon yang cocok. Coba kata lain.' : 'No matching icons. Try another word.';
  for (const o of topikIkon.options) o.disabled = !!o.value && !adaTopik.has(o.value);
  for (const o of sumberIkon.options) o.disabled = !!o.value && !adaSumber.has(o.value);
  kategoriIkon.forEach(pasang);
  return kata.length || topikIkon.value ? total : 0;
}
cariIkon.addEventListener('input', () => {
  const cocok = saring();
  // Hasil yang terlalu banyak tidak dibuka otomatis supaya halaman tetap ringan
  kategoriIkon.forEach((k, i) => { k.open = cocok ? cocok <= 150 && !k.hidden : i === 0; });
});
warnaIkon.addEventListener('change', saring);
document.addEventListener('langchange', saring);
// Urutkan topik menurut abjad bahasa yang aktif; Lainnya tetap paling bawah
const urutTopik = () => { const pilih = document.getElementById('ikon-topik'); pilih.append(...[...pilih.options].slice(1).sort((a, b) => (a.value === 'lainnya') - (b.value === 'lainnya') || a.textContent.localeCompare(b.textContent))); };
document.addEventListener('langchange', urutTopik);
urutTopik(); // bahasa tersimpan sudah dipasang sebelum skrip ini berjalan
sumberIkon.addEventListener('change', () => cariIkon.dispatchEvent(new Event('input')));
topikIkon.addEventListener('change', () => cariIkon.dispatchEvent(new Event('input')));
pustaka.addEventListener('toggle', (e) => { if (e.target.matches('.demo-kategori')) pasang(e.target); }, true);
pustaka.querySelector('form').addEventListener('submit', (e) => e.preventDefault());
pustaka.addEventListener('click', async (e) => {
  const t = e.target.closest('.demo-ikon');
  if (!t) return;
  const letak = 'icon/' + (t.dataset.mono ?? t.dataset[warnaIkon.value]);
  try { await navigator.clipboard.writeText(letak); statusIkon.textContent = (indo() ? 'Tersalin: ' : 'Copied: ') + letak; } catch { statusIkon.textContent = letak; }
});
saring();
</script>
</body>
</html>
`);
