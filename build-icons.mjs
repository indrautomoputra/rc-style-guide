// Membuat ikon tambahan: antarmuka dan padat di icon/ui/ (gaya go-icons) dan layanan PMI di icon/pmi/ (gaya ikon IFRC). Nama ditulis kategori/nama.
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import assert from 'node:assert/strict';

const p = (d) => `<path d="${d}"/>`;
const c = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}"/>`;
const r = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}"/>`;

// --- Antarmuka dan DevOps: kanvas 24, garis 2
const ui = {
  'navigation/home-line': p('M4 9.5 12 3l8 6.5V20H4V9.5ZM8 16h8'),
  'files/folder-line': p('M3 4h7l2 2h9v14H3V4Z'),
  'files/file-line': p('M4 3h11l5 5v13H4V3ZM14 3v6h6'),
  'files/file-text-line': p('M4 3h11l5 5v13H4V3ZM14 3v6h6M8 13h8M8 17h8'),
  'actions/save-line': p('M4 4h12l4 4v12H4V4ZM8 20v-7h8v7M8 4v4h6'),
  'actions/printer-line': p('M7 8V3h10v5M7 17H3V8h18v9h-4M7 14h10v7H7v-7Z'),
  'files/image-line': p('M3 4h18v16H3V4ZM3 17l5-4 4 3 4-5 5 5') + c(8.5, 8.5, 0.5),
  'files/camera-line': p('M3 6h4l2-3h6l2 3h4v14H3V6Z') + c(12, 13, 4),
  'actions/attachment-line': p('m14 8-6 6a2 2 0 0 0 2.8 2.8l7-7a4 4 0 0 0-5.6-5.6l-7 7a6 6 0 0 0 8.5 8.5l6-6'),
  'actions/bookmark-line': p('M5 3h14v18l-7-4.5L5 21V3Z'),
  'navigation/global-line': c(12, 12, 9) + p('M3 12h18') + '<ellipse cx="12" cy="12" rx="4" ry="9"/>',
  'design/sun-line': c(12, 12, 4) + p('M12 1v3M12 20v3M1 12h3M20 12h3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1'),
  'design/moon-line': p('M20 14.5A8.5 8.5 0 1 1 9.5 4 7 7 0 0 0 20 14.5Z'),
  'account-security/user-line': c(12, 7, 4) + p('M4 22a8 8 0 0 1 16 0'),
  'communication/social-whatsapp': p('m3 21 1.6-4.6A9 9 0 1 1 8 19.9L3 21ZM9 7.5v2c0 3 2.5 5.5 5.5 5.5h2M9 9.5l1.5 1M14.5 15l-1-1.5'),
  'devops/server-line': p('M3 3h18v7H3V3ZM3 14h18v7H3v-7ZM6 6.5h3M6 17.5h3'),
  'devops/database-line': '<ellipse cx="12" cy="6" rx="8" ry="3"/>' + p('M4 6v12c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3'),
  'devops/container-line': p('M2 6h20v12H2V6ZM7 9v6M12 9v6M17 9v6'),
  'devops/cpu-line': p('M5 5h14v14H5V5ZM9.5 9.5h5v5h-5v-5ZM9 2v3M15 2v3M9 19v3M15 19v3M2 9h3M2 15h3M19 9h3M19 15h3'),
  'devops/memory-line': p('M2 6h20v11H2V6ZM7 9.5v4M12 9.5v4M17 9.5v4M6 17v3M10 17v3M14 17v3M18 17v3'),
  'devops/network-line': p('M9 3h6v5H9V3ZM2 16h6v5H2v-5ZM16 16h6v5h-6v-5ZM12 8v4M5 16v-4h14v4'),
  'devops/cloud-line': p('M7 20h10a5 5 0 0 0 1.9-9.6 7 7 0 0 0-13.8 0A5 5 0 0 0 7 20Z'),
  'account-security/key-line': c(7.5, 16.5, 4.5) + p('M10.7 13.3 21 3M15.5 8.5l3 3'),
  'devops/git-branch-line': c(6, 5, 2.5) + c(6, 19, 2.5) + c(18, 7, 2.5) + p('M6 7.5v9M18 9.5a4 4 0 0 1-4 3.5h-4a4 4 0 0 0-4 3.5'),
  'devops/git-merge-line': c(6, 5, 2.5) + c(6, 19, 2.5) + c(18, 14, 2.5) + p('M6 7.5v9M6 7.5c.5 4 4 6.5 9.5 6.5'),
  'devops/git-commit-line': c(12, 12, 4) + p('M1 12h7M16 12h7'),
  'devops/git-pull-request-line': c(6, 5, 2.5) + c(6, 19, 2.5) + c(18, 19, 2.5) + p('M6 7.5v9M18 16.5V6h-6M15 2.5 11.5 6 15 9.5'),
  'devops/terminal-line': p('M3 4h18v16H3V4ZM7 9l3 3-3 3M12 15h5'),
  'devops/code-line': p('m7 7-5 5 5 5M17 7l5 5-5 5M14 4l-4 16'),
  'devops/bug-line': p('M7 10h10v5a5 5 0 0 1-10 0v-5ZM8 10V9a4 4 0 0 1 8 0v1M9.5 5.5 7.5 3M14.5 5.5l2-2.5M2 14h5M17 14h5M3.5 7 7 10.5M20.5 7 17 10.5M3.5 21l4.2-3.5M20.5 21l-4.2-3.5M12 14v6'),
  'devops/api-line': p('M8 4H5v6l-2 2 2 2v6h3M16 4h3v6l2 2-2 2v6h-3M8 12h2M11 12h2M14 12h2'),
  'devops/webhook-line': [0, 120, 240].map((s) => `<path transform="rotate(${s} 12 13.93)" d="M16 7a4 4 0 1 0-6 3.46L6.5 16.5"/>`).join(''),
  'devops/rocket-line': p('M12 2c4 3 5 7 5 11v3H7v-3c0-4 1-8 5-11ZM7 12l-4 4v4l4-4M17 12l4 4v4l-4-4M12 19v4') + c(12, 10, 1),
  'devops/pulse-line': p('M2 12h5l3-8 4 16 3-8h5'),
  'media/pause': p('M8 5v14M16 5v14').replace('/>', ' stroke-width="4"/>'),
  'media/stop': p('M6 6h12v12H6V6Z').replace('/>', ' fill="currentColor"/>'),
  'charts/bar-chart-line': p('M3 12h4v8H3v-8ZM10 4h4v16h-4V4ZM17 8h4v12h-4V8Z'),
  'charts/line-chart-line': p('M4 3v17h17M7 15l4-5 4 3 5-7'),
  'charts/pie-chart-line': p('M11 4a9 9 0 1 0 9 9h-9V4ZM15 2.500a7 7 0 0 1 6.5 6.500H15V2.500Z'),
  'devices/laptop-line': p('M4 4h16v12H4V4ZM1 20h22'),
  'devices/smartphone-line': p('M6 2h12v20H6V2ZM10.5 18.500h3'),
  'devices/wifi-line': p('M2 9a15 15 0 0 1 20 0M5.5 13a10 10 0 0 1 13 0M9 16.800a5 5 0 0 1 6 0') + c(12, 20, 0.5),
  'devices/qr-code-line': p('M3 3h7v7H3V3ZM14 3h7v7h-7V3ZM3 14h7v7H3v-7ZM14 14h3v3M21 13v4M14 21h3M20 20v2M6 6.500h1M17 6.500h1M6 17.500h1'),
  'account-security/user-add-line': c(10, 7, 4) + p('M2 22a8 8 0 0 1 11-7.400M18 14v8M14 18h8'),
  'actions/tag-line': p('M3 3h9l9 9-9 9-9-9V3Z') + c(7.5, 7.5, 0.5),
  'actions/flag-line': p('M5 22V3h15l-3 5 3 5H5'),
  'actions/sort-line': p('M7 4v16M3 16l4 4 4-4M17 20V4M13 8l4-4 4 4'),
  'settings/translate-line': p('M2 5h11M7.5 2v3M11 5c-1 4-4 8-8 10M5 9c1 2.5 3 4.5 6 6M12 22l5-11 5 11M14 18h6'),
  'files/file-excel-line': p('M4 3h11l5 5v13H4V3ZM14 3v6h6M9 12l6 6M15 12l-6 6'),
  'files/file-word-line': p('M4 3h11l5 5v13H4V3ZM14 3v6h6M7.5 12l2 6 2.5-5 2.5 5 2-6'),
  'files/file-zip-line': p('M4 3h11l5 5v13H4V3ZM14 3v6h6M8 5h2M10 7h2M8 9h2M10 11h2M8.5 14h3v4h-3v-4Z'),
  'files/folder-open-line': p('M20 10V6h-8l-2-2H3v16h16l3-10H7L3.5 20'),
  'media/volume-line': p('M3 9h4l6-5v16l-6-5H3V9ZM16.5 8.500a5 5 0 0 1 0 7M19 5.500a9 9 0 0 1 0 13'),
  'media/skip-forward-line': p('m5 5 10 7-10 7V5ZM19 5v14'),
  'media/skip-back-line': p('M19 5 9 12l10 7V5ZM5 5v14'),
  'media/video-line': p('M2 6h13v12H2V6ZM15 11l7-4v10l-7-4'),
  'communication/social-tiktok': p('M13 3v12.500a4 4 0 1 1-4-4M13 3c.5 3.5 3 5.5 6.5 5.5').replace('/>', ' stroke-width="3"/>'),
  'communication/social-telegram': p('M2.5 11 21.5 4 18 20l-6-4.500L8.5 19v-6L17 7.5'),
  'communication/social-facebook-line': p('M15.5 3H13a4 4 0 0 0-4 4v14M6 10.5h8'),
  'communication/social-instagram-line': p('M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4Z') + c(12, 12, 4) + c(17.300, 6.700, 0.600),
  'communication/social-linkedin-line': p('M5 3h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2ZM8 10.500V17M8 7v.5M12 17v-6.500M12 13.500a2.500 2.500 0 0 1 5 0V17'),
  'communication/social-youtube-line': p('M6 5h12a4 4 0 0 1 4 4v6a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V9a4 4 0 0 1 4-4ZM10 9v6l5-3-5-3Z'),
  'communication/social-threads-line': p('M17.500 8C16.500 5 14.500 3.500 12 3.500 7.500 3.500 4.500 7 4.500 12s3 8.500 7.500 8.500c3.500 0 6-2 6-5 0-2.500-2-4-5-4-2 0-3.500 1-3.500 2.500S10.500 16 12 16c2.500 0 4-2 4-5.500'),
  'communication/social-x': p('M3 3h5l13 18h-5L3 3ZM20 3l-7 7.700M11 13.3 4 21'),
  'devops/pipeline-line': p('M2 4h6v6H2V4ZM16 14h6v6h-6v-6ZM8 7h11v7M5 10v7h7M9.5 14l3 3-3 3'),
  'devops/backup-line': '<ellipse cx="10" cy="5.5" rx="7" ry="2.5"/>' + p('M3 5.500v12C3 19 6 20.2 10 20.200M17 5.500V10M3 11.500C3 13 6 14 10 14M18 22v-8M14.5 17l3.5-3.5 3.5 3.5'),
  'devops/restore-line': '<ellipse cx="10" cy="5.5" rx="7" ry="2.5"/>' + p('M3 5.500v12C3 19 6 20.2 10 20.200M17 5.500V10M3 11.500C3 13 6 14 10 14M18 13v8M14.5 18l3.5 3.5 3.5-3.5'),
  'devops/firewall-line': p('M3 4h18v16H3V4ZM3 9.300h18M3 14.700h18M9 4v5.300M15 4v5.300M12 9.300v5.400M9 14.700V20M15 14.700V20'),
  'devops/load-balancer-line': c(5, 12, 3) + p('M8 12h13M12 12V5h9M12 12v7h9M18.5 2.5 21 5l-2.5 2.500M18.5 9.5 21 12l-2.5 2.500M18.5 16.5 21 19l-2.5 2.5'),
  'devops/dns-line': c(12, 9, 7) + '<ellipse cx="12" cy="9" rx="3" ry="7"/>' + p('M5 9h14M12 16v5M5 21h14'),
  'devops/ssl-certificate-line': p('M10 19H3V4h18v7M6 8.500h8M6 13h4M13 16h8v6h-8v-6ZM15 16v-1.500a2 2 0 0 1 4 0V16'),
  'devops/package-line': p('m12 2.5 8.5 4.800v9.400L12 21.500l-8.5-4.800V7.300L12 2.500ZM3.5 7.3 12 12l8.5-4.700M12 12v9.5'),
  'devops/test-line': p('M8 3h8M10 3v6L4 20h16L14 9V3M7 15h10'),
  'devops/queue-line': p('M3 4h11v3H3V4ZM3 10.5h11v3H3v-3ZM3 17h11v3H3v-3ZM19 4v16M16 17l3 3 3-3'),
};

// --- Layanan PMI: kanvas 500, garis 16. merah: bidang yang hanya ada di versi dua warna. aksen: garis yang menjadi merah di versi itu.
const tetes = (x, y, s) => p(`M${x - s} ${y}C${x - s} ${y - 0.7 * s} ${x} ${y - 1.9 * s} ${x} ${y - 1.9 * s}S${x + s} ${y - 0.7 * s} ${x + s} ${y}A${s} ${s} 0 0 1 ${x - s} ${y}Z`);
const orang = (x, y, s, dasar) => c(x, y, s) + p(`M${x - 1.8 * s} ${dasar}V${y + 3.2 * s}a${1.8 * s} ${1.8 * s} 0 0 1 ${3.6 * s} 0V${dasar}Z`);
const ombak = (x, y, n) => p(`M${x} ${y}q20-24 40 0${'t40 0'.repeat(n - 1)}`);
const roda = (...xs) => xs.map((x) => c(x, 360, 34) + c(x, 360, 8)).join('');
const busur = p('M155 92c58-42 132-42 190 0');
const badan = 'M110 430v-45a80 80 0 0 1 80-80h120a80 80 0 0 1 80 80v45Z';
const hati = (x, y, s) => p(`M${x} ${y + s}C${x - 2 * s} ${y - 0.1 * s} ${x - 0.9 * s} ${y - 1.5 * s} ${x} ${y - 0.5 * s}C${x + 0.9 * s} ${y - 1.5 * s} ${x + 2 * s} ${y - 0.1 * s} ${x} ${y + s}Z`);
const perisai = 'M250 55l165 55v135c0 100-75 165-165 200-90-35-165-100-165-200V110Z';
const telapak = 'M60 335h85l55-22h105a23 23 0 0 1 0 46h-75M325 345l85-42a25 25 0 0 1 26 42L305 430H155l-30-20H60';
const telapakMerah = 'M75 350h85l55-22h105l25 25 90-40-110 132H170l-30-20H75Z';
const ambulans = (isi) => ({ merah: p('M80 150h250v190H80Z'), garis: p('M100 360H60V140h250v220M184 360h134M310 195h75l55 80v85h-38M345 230h22l32 48h-54Z') + roda(142, 360) + isi });
// Tujuh titik untuk tujuh prinsip, dihubungkan busur
const titik = (d) => `${(250 + 170 * Math.sin(d * Math.PI / 180)).toFixed(1)} ${(250 - 170 * Math.cos(d * Math.PI / 180)).toFixed(1)}`;
const tujuh = [...Array(7).keys()].map((i) => i * 360 / 7).map((d) => c(...titik(d).split(' '), 28) + p(`M${titik(d + 12)}A170 170 0 0 1 ${titik(d + 360 / 7 - 12)}`)).join('');
const darah = (isi) => ({ merah: tetes(270, 310, 125), garis: tetes(250, 310, 125) + isi });
const paket = (isi) => ({ merah: p('M95 205h340v240H95Z'), garis: p('M80 190h340v240H80ZM80 190l45-75h250l45 75M250 115v75') + isi });
// Jenjang PMR dibedakan dengan jumlah tanda: Mula 1, Madya 2, Wira 3
const pmr = (n) => ({ merah: p('M125 295h120l-60 70Z'), garis: c(185, 150, 60) + p('M105 135h175M60 430v-50a90 90 0 0 1 90-90h70a90 90 0 0 1 90 90v50ZM120 295l65 70 65-70M185 365l-25 50M185 365l25 50'), aksen: [...Array(n).keys()].map((i) => p(`M350 ${425 - i * 62}l50-40 50 40`)).join('') });
const karung = (isi) => ({ merah: p('M165 150c-60 90-70 205-30 300h260c40-95 30-210-30-300Z'), garis: p('M150 130c-60 90-70 210-30 305h260c40-95 30-215-30-305ZM150 130l-35-65h270l-35 65') + isi });
const putar = (sudut, merah, garis) => ({ merah: `<g transform="rotate(${sudut} 250 250)">${merah}</g>`, garis: `<g transform="rotate(${sudut} 250 250)">${garis}</g>` });
const geser = (d) => `<g transform="translate(15 15)">${p(d)}</g>`;
// Huruf digambar sebagai garis, bukan <text>, supaya tidak bergantung pada fon perangkat (lebar 100, tinggi y170-330)
// Setengah roda gigi (sisi -1 kiri, 1 kanan) dengan tepi retak zigzag; k = skala dari kanvas 56
const gigiBelah = (sisi, k = 1) => {
  const xy = (x, y) => `${+(x * k).toFixed(1)} ${+(y * k).toFixed(1)}`;
  const titikGigi = (sudut, jari) => { const a = sudut * Math.PI / 180; return xy(28 + sisi * jari * Math.cos(a), 28 + jari * Math.sin(a)); };
  const luar = [-67.5, -22.5, 22.5, 67.5].flatMap((t) => [titikGigi(t - 16, 15), titikGigi(t - 9, 21), titikGigi(t + 9, 21), titikGigi(t + 16, 15)]);
  return `<path transform="translate(${sisi * 3 * k} 0)" d="M${[titikGigi(-90, 15), ...luar, titikGigi(90, 15)].join('L')}L${xy(23, 39)}L${xy(28, 34)}A${6 * k} ${6 * k} 0 0 ${sisi < 0 ? 1 : 0} ${xy(28, 22)}L${xy(33, 18)}Z"/>`;
};
const huruf = {
  K: (x) => `M${x} 170v160M${x + 100} 170l-100 85M${x + 35} 225l65 105`,
  E: (x) => `M${x + 90} 170H${x}v160h90M${x} 250h75`,
  N: (x) => `M${x} 330V170l90 160V170`,
  A: (x) => `M${x} 330l50-160 50 160M${x + 20} 270h60`,
  1: (x) => `M${x + 30} 205l40-35v160`,
  2: (x) => `M${x + 5} 210a45 42 0 1 1 85 15L${x + 5} 330h95`,
  3: (x) => `M${x + 5} 170h90l-50 62a50 48 0 1 1-45 83`,
  4: (x) => `M${x + 70} 330V170L${x} 285h100`,
  5: (x) => `M${x + 90} 170H${x + 15}l-10 72a50 46 0 1 1-5 78`,
};
const label = (teks) => { const x0 = 250 - (teks.length * 130 - 30) / 2; return { merah: r(55, 125, 420, 280), garis: r(40, 110, 420, 280) + p([...teks].map((h, i) => huruf[h](x0 + i * 130)).join('')) }; };
const pmi = {
  'health/Blood-type': { merah: tetes(270, 310, 125), garis: tetes(250, 310, 125) + p('M200 375l50-125 50 125M218 335h64') },
  'health/Blood-stock': { merah: r(140, 70, 260, 350), garis: r(120, 60, 260, 350) + p('M120 235h260M155 410v35M345 410v35') + [190, 310].map((x) => tetes(x, 170, 28) + tetes(x, 345, 28)).join('') },
  'transport/Blood-mobile-unit': { merah: p('M80 215h330l50 60v65H80Z'), garis: p('M108 360H60V150h325l55 115v95h-46M176 360h148M60 265h110M330 265h110M335 150v115') + r(95, 185, 70, 45) + tetes(250, 290, 38) + roda(142, 360) },
  'health/Blood-center': { merah: r(195, 90, 150, 330), garis: p('M175 410V70h150v340M175 190H65v220h370V190H325M215 410v-95h70v95') + tetes(250, 220, 40) + [235, 320].map((y) => r(100, y, 40, 40) + r(360, y, 40, 40)).join('') },
  'transport/Ambulance': { merah: p('M80 150h250v190H80Z'), garis: p('M108 360H60V140h250v220M176 360h150M310 195h75l55 80v85h-44M345 230h22l32 48h-54ZM155 140v-35h60v35M185 190v100M142 215l86 50M228 215l-86 50') + roda(142, 360), aksen: p('M185 55v25M120 70l18 20M250 70l-18 20') },
  'people/Restoring-family-links': { garis: orang(110, 220, 34, 420) + orang(390, 220, 34, 420) + p('M200 310h95M270 280l30 30-30 30M300 375h-95M230 345l-30 30 30 30'), aksen: p('M110 140c70-85 210-85 280 0') },
  'volunteers/Youth-volunteer-PMR': { merah: p('M180 305h140l-70 75Z'), garis: p(badan + 'M182 175v15a68 68 0 0 0 136 0v-15M182 175a68 78 0 0 1 136 0M165 175h205M180 305l70 75 70-75M250 380l-28 50M250 380l28 50') },
  'volunteers/Volunteer-corps-KSR': { merah: p('M190 160a80 80 0 0 1 160 0Z'), garis: p(badan + 'M182 170v20a68 68 0 0 0 136 0v-20M170 165a80 85 0 0 1 160 0M145 168h210M250 80v50M190 305l60 85 60-85M250 390v40M110 400h70M320 400h70') },
  'volunteers/Skilled-volunteer-TSR': { merah: r(260, 340, 165, 110), garis: c(220, 145, 68) + p('M240 430H80v-45a80 80 0 0 1 80-80h120M190 305l30 50 30-50') + r(245, 330, 180, 110) + p('M300 330v-35h70v35M245 380h180M335 365v30') },
  'volunteers/Community-action-team-SIBAT': { merah: p('M110 205 250 85l140 120Z'), garis: p('M60 225 250 65l190 160') + c(250, 225, 32) + p('M195 440V340a55 55 0 0 1 110 0v100') + c(125, 275, 27) + c(375, 275, 27) + p('M75 440v-60a50 50 0 0 1 85-35M425 440v-60a50 50 0 0 0-85-35M55 440h390') },
  'relief/Public-kitchen': { merah: p('M130 250h280v100a50 50 0 0 1-50 50H180a50 50 0 0 1-50-50Z'), garis: p('M110 235h280v115a50 50 0 0 1-50 50H160a50 50 0 0 1-50-50ZM85 235h330M110 285H65v40h45M390 285h45v40h-45M140 440h220M190 200c-22-25 22-40 0-65M250 200c-22-25 22-40 0-65M310 200c-22-25 22-40 0-65'), aksen: busur },
  'operations/Command-post': { merah: p('M150 150h240l50 90H100Z'), garis: p('M125 140h250l50 90H75ZM105 230v210M395 230v210M60 440h380M170 440V330h160v110M150 330h200M250 140V55h75v45h-75M208 140l-20 90M292 140l20 90') },
  'movement/Headquarters': { merah: r(135, 190, 270, 230), garis: p('M115 430V170h270v260M75 430h350M250 170V60h85v55h-85M215 430v-80h70v80') + [150, 230, 310].map((x) => r(x, 215, 40, 45)).join('') + r(150, 305, 35, 45) + r(315, 305, 35, 45) },
  'operations/Warehouse': { merah: p('M80 220 250 120l170 100v30H80Z'), garis: p('M60 430V200L250 85l190 115v230ZM120 430V250h260v180M120 290h260') + r(165, 360, 85, 70) + r(250, 360, 85, 70) + p('M207 360v-35h86v35') },
  'transport/Rescue-boat': { merah: p('M100 300h350l-45 70H140Z'), garis: p('M75 285h365l-45 80H120ZM75 285v-50H40v100h62') + [190, 305].map((x) => c(x, 150, 30) + p(`M${x - 45} 285v-35a45 45 0 0 1 90 0v35`)).join('') + ombak(50, 410, 10) + ombak(90, 450, 8) },
  'transport/Relief-truck': { merah: p('M80 160h250v180H80Z'), garis: p('M108 360H60V180a40 40 0 0 1 40-40h170a40 40 0 0 1 40 40v180M176 360h150M310 205h75l55 75v80h-44M345 240h22l28 40h-50ZM60 300h250M140 140v160M225 140v160') + roda(142, 360) },
  'transport/Motorcycle': { merah: p('M210 235h130l-30 95h-80Z'), garis: c(115, 340, 62) + c(385, 340, 62) + c(115, 340, 12) + c(385, 340, 12) + p('M115 340l70-95h145M185 245l45 95h75l35-125M385 340 325 150h-50M95 225h110l30 20M325 185h45v35h-35M230 300h85') },
  'disasters/Settlement-fire': { merah: p('M265 255c8 55 70 70 70 130a65 60 0 0 1-130 0c0-38 25-48 25-80 14 8 20 18 25 28 8-25 6-50 10-78Z'), garis: p('M60 275 250 120l190 155M105 240v200h290V240M250 235c8 55 65 70 65 130a65 60 0 0 1-130 0c0-38 25-48 25-80 14 8 20 18 25 28 8-25 11-50 15-78Z'), aksen: p('M130 165c-24-30 24-50 0-85M250 85c-18-22 18-30 0-55M370 165c-24-30 24-50 0-85') },
  'health/Dengue': { merah: p('M105 350h310l-30 85H135Z'), garis: c(250, 84, 21) + p('M85 335h330l-35 105H120ZM238 105h24v135a12 12 0 0 1-24 0ZM238 155h24M238 200h24M250 62V25M238 120C170 75 100 80 75 105s60 60 163 35M262 120c68-45 138-40 163-15s-60 60-163 35M238 175l-60 25-15 70M262 175l60 25 15 70M238 215l-25 20-5 50M262 215l25 20 5 50') + ombak(130, 385, 6) },
  'disasters/Liquefaction': { merah: `<g transform="rotate(-16 250 230)">${p('M175 190 265 110l90 80Z')}</g>`, garis: `<g transform="rotate(-16 250 230)">${p('M135 205 250 95l115 110M165 180v130M335 180v110M220 225h60v55h-60Z')}</g>` + p('M40 300h80M395 300h65') + ombak(130, 330, 6) + ombak(50, 375, 10) + ombak(90, 420, 8) + c(52, 425, 10) + c(448, 425, 10) },
  // Layanan rutin dan pendukung
  'principles/Seven-fundamental-principles': { merah: hati(262, 262, 70), garis: hati(250, 250, 70) + tujuh },
  'volunteers/Youth-and-volunteer-development': { merah: r(270, 385, 45, 55) + r(340, 335, 45, 105) + r(410, 275, 45, 165), garis: orang(140, 190, 42, 430) + r(255, 375, 45, 55) + r(325, 325, 45, 105) + r(395, 265, 45, 165) + p('M250 260l65-65 40 40 80-95M380 135h60v60') },
  'volunteers/Training': { merah: p('M270 125 450 205l-180 80-180-80Z'), garis: p('M250 105 455 195l-205 90-205-90ZM125 235v110c60 55 190 55 250 0V235M455 195v135') + c(455, 350, 20) },
  'movement/Dissemination': { merah: r(195, 85, 260, 190), garis: r(180, 70, 260, 190) + p('M220 120h120M220 165h180M220 210h140M180 440a55 50 0 0 1 110 0M330 440a55 50 0 0 1 110 0') + c(235, 340, 28) + c(385, 340, 28) + orang(90, 190, 34, 440) },
  'communication/Public-relations': { merah: p('M140 290h260l-30 150H170Z'), garis: c(250, 105, 48) + p('M140 270v-10a75 75 0 0 1 75-75h70a75 75 0 0 1 75 75v10M110 270h280l-35 170H145ZM250 270v-45M215 350h70'), aksen: p('M150 70a70 70 0 0 0 0 80M110 40a115 115 0 0 0 0 140M350 70a70 70 0 0 1 0 80M390 40a115 115 0 0 1 0 140') },
  'communication/Community-feedback': { merah: p('M80 100h260v165H190l-60 55v-55H80Z'), garis: p('M60 80h260v170H175l-60 55v-55H60ZM105 140h170M105 190h110M355 190h85v175h-45v55l-60-55H215v-70M300 300l28 28 55-60') },
  'health/Health-service': { merah: r(125, 105, 280, 350), garis: p('M195 85h-85v355h280V85h-85M195 55h110v65H195ZM140 270h60l30-70 45 135 30-65h55M170 385h160') },
  'health/Hospital': { merah: r(195, 90, 150, 330), garis: p('M175 410V70h150v340M175 190H65v220h370V190H325M215 410v-90h70v90M225 120v100M275 120v100M225 170h50') + [235, 320].map((y) => r(100, y, 40, 40) + r(360, y, 40, 40)).join('') },
  'health/Epidemic-preparedness': { merah: c(265, 255, 60), garis: p(perisai) + c(250, 240, 55) + [0, 45, 90, 135, 180, 225, 270, 315].map((s) => `<path transform="rotate(${s} 250 240)" d="M250 185v-32M236 150h28"/>`).join('') },
  'health/Physical-rehabilitation': { merah: p('M205 75h125l-15 130h-95Z'), garis: p('M185 60h130l-18 135h-94ZM235 195h30v145h-30ZM215 340h70l90 55v45H215ZM193 120h114') },
  'health/Dead-body-management': { merah: '<rect x="65" y="260" width="400" height="125" rx="60"/>', garis: '<rect x="50" y="245" width="400" height="125" rx="60"/>' + p('M110 307h280M60 420h380M210 205l75-95a42 42 0 1 0-70 0l75 95') },
  'health/Hygiene-promotion': { merah: p(telapakMerah), garis: p('M80 100h160a80 80 0 0 1 80 80v25h-65v-20a20 20 0 0 0-20-20H80M165 100V60M115 60h100') + tetes(288, 275, 20) + p(telapak) },
  'relief/Relief-distribution': { merah: r(180, 120, 190, 165), garis: r(165, 105, 190, 165) + p('M165 155h190M235 155v45h50v-45') + p(telapak) },
  'people/Safeguarding': { merah: p('M204 365v-45a61 61 0 0 1 122 0v45Z'), garis: p(perisai) + orang(250, 180, 34, 350) },
  'people/Detention-visit': { merah: r(65, 105, 220, 335), garis: r(50, 90, 220, 340) + p('M50 150h220M105 90v340M215 90v340') + c(160, 235, 32) + p('M125 430v-85a35 35 0 0 1 70 0v85') + orang(375, 215, 38, 430) },
  // Data dan koordinasi
  'operations/Information-management': { merah: r(85, 95, 360, 240), garis: r(70, 80, 360, 240) + p('M250 320v100M150 420h200M125 275v-60M180 275V145M235 275v-80') + c(345, 200, 48) + p('M345 152v48h48') },
  'operations/Emergency-operations-center': { merah: r(75, 120, 380, 175), garis: r(60, 105, 380, 175) + p('M212 105V85a38 38 0 0 1 76 0v20M160 255c-30-35-42-52-42-70a42 42 0 0 1 84 0c0 18-12 35-42 70ZM230 195h42l20-45 34 85 22-40h47M40 440h420') + c(160, 185, 8) + [125, 250, 375].map((x) => c(x, 340, 26) + p(`M${x - 45} 440v-15a45 42 0 0 1 90 0v15`)).join(''), aksen: p('M170 75l-32-15M330 75l32-15') },
  'operations/Data-information-center': { merah: r(60, 200, 100, 85) + r(365, 200, 100, 85), garis: c(250, 150, 48) + p('M186 160v-10a64 64 0 0 1 128 0v10M314 160v30h-35M170 340v-30a70 70 0 0 1 70-70h20a70 70 0 0 1 70 70v30M40 340h420M85 340v100M415 340v100M95 270v70M405 270v70') + r(45, 185, 100, 85) + r(355, 185, 100, 85) },
  'operations/Assessment': { merah: c(335, 340, 70), garis: p('M165 80H80v350h145M255 80h85v140M165 50h90v60h-90ZM120 170l18 18 32-34M200 175h95M120 250l18 18 32-34M120 345h85M372 377l68 68') + c(320, 325, 73) },
  'operations/Mapping': { merah: p('M195 115l140 50v250l-140-50Z'), garis: p('M60 150l120-50 140 50 120-50v250l-120 50-140-50-120 50ZM180 100v250M320 150v250M115 290l120-65 45 85 105-90') + [[115, 290], [235, 225], [280, 310], [385, 220]].map(([x, y]) => c(x, y, 8)).join('') },
  // Siklus bencana
  'disasters/Mitigation': { merah: r(230, 210, 50, 220), garis: ombak(45, 290, 4) + ombak(45, 345, 4) + ombak(45, 400, 4) + r(220, 200, 50, 230) + p('M220 275h50M220 350h50M285 290l85-80 85 80M310 275v155h120V275M350 430v-75h40v75M220 430h235') },
  'disasters/Early-warning-system': { merah: p('M245 175l-90-45v130l90-45Z') + p('M285 175l90-45v130l-90-45Z'), garis: p('M225 160l-90-45v130l90-45ZM275 160l90-45v130l-90-45ZM225 145h50v70h-50ZM250 145v-35M250 215v225M250 290l-65 150M250 290l65 150M150 440h200M214 375h72') + c(250, 88, 22), aksen: p('M100 130a80 80 0 0 0 0 100M60 100a130 130 0 0 0 0 160M400 130a80 80 0 0 1 0 100M440 100a130 130 0 0 1 0 160') },
  'disasters/Anticipatory-action': { merah: c(355, 345, 85), garis: p('M215 280h-85a75 75 0 0 1-10-149 105 105 0 0 1 200-21 80 80 0 0 1 95 95M170 315l-35 55h55l-35 60M340 275v55l40 25') + c(340, 330, 90) },
  'disasters/Fallen-tree': { merah: c(322, 160, 70), garis: p('M240 190a55 55 0 0 1 20-105 60 60 0 0 1 100 5 55 55 0 0 1 15 100 55 55 0 0 1-70 25 55 55 0 0 1-65-25ZM245 195 110 362M280 218 145 385M110 362l-55-4M122 376l-55 42M145 385l5 45M230 440V320l95-78 95 78v120M300 440v-70h50v70M40 440h420') },
  'disasters/Drowning': { merah: c(180, 250, 55), garis: c(165, 235, 55) + p('M280 325 305 200 272 130a15 15 0 0 1 26-15l24 40V75a15 15 0 0 1 30 0v70l18-72a15 15 0 0 1 29 8l-17 74 30-38a15 15 0 0 1 23 19l-48 70-25 119') + ombak(50, 340, 10) + ombak(50, 390, 10) + ombak(50, 440, 10), aksen: p('M80 240l-30-18M95 180l-22-32M260 250l18-25') },
  'disasters/Industrial-accident': { merah: r(80, 140, 62, 175), garis: p('M60 440V120h60v170l90-60v60l90-60v60h140v150ZM40 440h420') + [105, 215, 325].map((x) => r(x, 340, 55, 55)).join(''), aksen: p('M340 45l18 48 48-22-22 47 52 18-52 18 22 40-48-20-18 42-18-46-44 20 20-44-46-18 48-18-20-44 44 20Z') },
  'disasters/Terror-attack': { merah: p('M245 170h40l-8 125h-24Z') + c(265, 355, 25), garis: p(`M${[...Array(24).keys()].map((i) => { const a = i * Math.PI / 12, j = i % 2 ? 150 : 205; return `${(250 + j * Math.sin(a)).toFixed(1)} ${(250 - j * Math.cos(a)).toFixed(1)}`; }).join('L')}ZM228 155h44l-10 130h-24Z`) + c(250, 340, 25) },
  'disasters/Sabotage': { merah: `<g transform="translate(16 16)">${gigiBelah(1, 9)}</g>`, garis: gigiBelah(-1, 9) + gigiBelah(1, 9) },
  'disasters/Landslide': { merah: p('M60 110 440 440H60Z'), garis: p('M60 100 445 440H45M60 100v340') + p('M260 190v-70l50-35 45 45-20 65Z') + c(375, 250, 28) + c(425, 340, 22) + c(410, 165, 16) },
  'disasters/Tsunami': { merah: p('M60 420C50 230 130 90 270 90c70 0 120 35 130 90-40-30-105-30-130 15-35 60-10 160 60 225Z'), garis: p('M55 420C45 230 120 80 265 80c75 0 130 40 135 100-45-35-110-30-135 20-30 60-5 150 60 220M325 420v-95l55-45 55 45v95Z') + ombak(50, 440, 10) },
  'disasters/Disaster': { merah: p('M165 285h220v160H165Z'), garis: p('M80 300 250 160l170 140M125 265v175h250V265M255 175l-25 60 35 45-30 55 25 50 -15 55M40 440h420'), aksen: p('M405 45l-45 80h55l-45 85') },
  'disasters/Emergency-response': { merah: p('M185 290a85 85 0 0 1 170 0v65H185Z'), garis: p('M165 275a85 85 0 0 1 170 0v65H165ZM125 340h250v60H125ZM250 215v60M220 245h60M80 440h340'), aksen: p('M250 125V65M125 180l-42-38M375 180l42-38M100 275H45M400 275h55') },
  'disasters/Prevention': { merah: p('M210 260l55-48 55 48v100H210Z'), garis: p(perisai) + p('M165 265l85-75 85 75M190 245v115h120V245M235 360v-55h30v55') },
  ...Object.fromEntries([1, 2, 3, 4, 5].map((n) => [`operations/Category-K${n}`, label('K' + n)])),
  'operations/ENA': { merah: geser('M375 225l95 165H280Z'), garis: p('M140 90H70v340h240v-35M310 280V90h-70M140 60h100v55H140ZM110 180l18 18 32-34M195 180h80M110 260l18 18 32-34M195 260h80M110 340h80M360 215l95 165H265ZM360 275v50M360 345v12') },
  'disasters/Emergency-alert': { merah: geser('M150 340c0-130 20-200 100-200s100 70 100 200l35 40H115Z'), garis: p('M150 340c0-130 20-200 100-200s100 70 100 200l35 40H115ZM215 420a35 35 0 0 0 70 0M250 140v-40'), aksen: p('M95 180l-40-30M405 180l40-30M80 270H35M420 270h45') },
  'disasters/Transition-to-recovery': { merah: r(335, 300, 110, 100), garis: p('M50 400 130 260l80 140M130 260v140M215 330h70M260 305l25 25-25 25M300 300l75-65 75 65M320 285v115h110V285M40 400h420') },
  'operations/Initial-report': { merah: geser('M270 90h180v130H360l-45 45v-45h-45Z'), garis: r(80, 110, 150, 300) + p('M135 370h40M270 90h180v130H360l-45 45v-45h-45Z'), aksen: p('M360 115v50M360 185v12') },
  'operations/Monitoring': { merah: c(385, 345, 55), garis: r(60, 90, 320, 220) + p('M220 310v70M140 380h120M100 260l60-60 50 35 70-80M410 370l50 50') + c(370, 330, 55) },
  'operations/Mobilization': { merah: geser('M330 220h70v-50l85 85-85 85v-50h-70Z'), garis: orang(120, 160, 40, 430) + orang(235, 160, 40, 430) + p('M330 220h70v-50l85 85-85 85v-50h-70Z') },
  'movement/Emblem-protection': { merah: p('M225 160h50v60h60v50h-60v60h-50v-60h-60v-50h60Z'), garis: p(perisai) },
  'disasters/Safe-school': { merah: geser('M60 220L250 90l190 130Z'), garis: p('M60 220L250 90l190 130M95 200v230h310V200M210 430v-90h80v90M50 430h400') + r(130, 250, 50, 50) + r(320, 250, 50, 50) },
  'health/Road-first-aid-post': { merah: p('M230 225h40v40h40v40h-40v40h-40v-40h-40v-40h40Z'), garis: p('M60 300L250 120l190 180M100 262v130h300V262M40 392h420M170 470l20-50M330 470l-20-50') },
  'disasters/Disaster-ready-village': { merah: p('M350 70h80l-20 30 20 30h-80Z'), garis: p('M60 290l90-80 90 80v140H60ZM260 290l90-80 90 80v140H260ZM40 430h420M350 210V70M130 430v-60h40v60M330 430v-60h40v60') },
  'people/Social-service': { merah: geser('M255 80a40 40 0 1 1 0 80a40 40 0 1 1 0-80Z'), garis: p(telapak) + orang(255, 120, 40, 290) },
  'communication/Call-center-24h': { merah: geser('M250 180a60 60 0 1 1 0 120a60 60 0 1 1 0-120Z'), garis: p('M110 280v-40a140 140 0 0 1 280 0v40M390 380v20a50 50 0 0 1-50 50h-60M250 205v35l25 20') + r(80, 270, 60, 110) + r(360, 270, 60, 110) },
  'operations/PMER': { merah: p('M165 330h30v-60h-30ZM235 330h30v-100h-30ZM305 330h30v-140h-30Z'), garis: p('M250 90a160 160 0 1 1-139 80M111 170h-50M111 170v50M150 330h200') },
  'operations/Assets': { merah: geser('M300 300h110l50 50-50 50H300Z'), garis: r(60, 120, 280, 300) + p('M60 210h280M170 120v90M300 300h110l50 50-50 50H300Z') + c(330, 350, 10) },
  'operations/Deactivation': { merah: c(265, 280, 110), garis: p('M190 145a140 140 0 1 0 120 0'), aksen: p('M250 70v170') },
  'people/Operation-director': { merah: c(265, 125, 38), garis: orang(250, 110, 38, 260) + p('M250 260v40M120 300h260M120 300v40M380 300v40M250 300v40') + r(70, 340, 100, 80) + r(200, 340, 100, 80) + r(330, 340, 100, 80) },
  'people/Person-in-charge': { merah: c(385, 365, 60), garis: orang(200, 170, 48, 430) + c(370, 350, 60), aksen: p('M340 350l22 22 40-42') },
  'people/Field-coordinator': { merah: geser('M370 230c-40-50-60-75-60-100a60 60 0 0 1 120 0c0 25-20 50-60 100Z'), garis: orang(180, 190, 48, 430) + p('M370 230c-40-50-60-75-60-100a60 60 0 0 1 120 0c0 25-20 50-60 100ZM300 430h140') + c(370, 130, 20) },
  'people/Assessment-coordinator': { merah: r(300, 185, 150, 200), garis: orang(170, 170, 45, 430) + r(285, 170, 150, 200) + p('M315 230l18 18 32-34M315 300l18 18 32-34M385 245h25M385 315h25') },
  'people/Data-collection-team': { merah: r(315, 185, 150, 220), garis: orang(170, 190, 45, 430) + r(300, 170, 150, 220) + p('M330 230h90M330 280h90M330 330h50') },
  'people/Analysis-team': { merah: r(235, 105, 230, 190), garis: orang(130, 240, 40, 440) + r(220, 90, 230, 190) + p('M260 250v-40M310 250v-90M360 250v-60M410 250v-110') },
  'people/Reporting-team': { merah: geser('M240 90h150l50 50v260H240Z'), garis: orang(130, 240, 40, 440) + p('M240 90h150l50 50v260H240ZM270 170h120M270 220h120M270 270h80M270 320h120') },
  'people/PGI': { garis: p(perisai) + orang(195, 190, 28, 330) + orang(305, 190, 28, 330), aksen: hati(250, 385, 22) },
  'people/Gender': { merah: c(215, 295, 75), garis: c(200, 280, 75) + c(310, 200, 75) + p('M200 355v85M160 400h80M363 147l75-75M388 72h50v50') },
  'people/Breastfeeding-mother': { merah: c(320, 275, 34), garis: orang(200, 130, 42, 430) + c(305, 260, 34) + p('M150 300c40 45 140 60 200 15') },
  'people/Toddler': { merah: c(395, 400, 40), garis: orang(220, 200, 52, 430) + c(380, 385, 40) },
  'people/Children': { merah: c(185, 235, 36) + c(345, 235, 36), garis: orang(170, 220, 36, 430) + orang(330, 220, 36, 430) + p('M235 340h30') },
  'people/Isolated-community': { merah: geser('M210 270l40-36 40 36v75h-80Z'), garis: p('M180 270l70-62 70 62M200 255v90h100v-90M110 345h280') + ombak(40, 400, 10), aksen: p('M405 110l45 45M450 110l-45 45') },
  'people/Discrimination': { merah: c(405, 225, 34), garis: orang(110, 210, 34, 430) + orang(220, 210, 34, 430) + orang(390, 210, 34, 430), aksen: p('M310 110v330') },
  'people/Inclusive-service': { merah: p(telapakMerah), garis: p(telapak) + orang(170, 150, 26, 270) + orang(250, 130, 28, 270) + orang(330, 150, 26, 270) },
  'health/Health-promotion': { merah: geser('M140 220l170-90v260l-170-90Z'), garis: p('M80 220h60l170-90v260l-170-90H80ZM140 220v80M115 300l25 95h40l-20-95'), aksen: hati(405, 260, 35) },
  'disasters/Risk-awareness': { merah: p('M335 85l115 200H220Z'), garis: p('M320 65l120 205H200ZM320 135v65M320 220v20') + orang(130, 250, 38, 440) },
  'disasters/Victim-evacuation': { merah: p('M225 300v-25a30 30 0 0 1 30-30h105v55Z'), garis: c(95, 120, 30) + c(405, 120, 30) + p('M95 165v135l-35 135M95 300l35 135M95 200l50 85M405 165v135l-35 135M405 300l35 135M405 200l-50 85M130 285h240M215 285v-25a30 30 0 0 1 30-30h95v55') + c(180, 250, 22) },
  'disasters/Weapon-contamination': { merah: p('M125 345a140 95 0 0 1 280 0Z'), garis: p('M110 330a140 95 0 0 1 280 0M75 330h350v55H75ZM250 235v-45M205 190h90M40 430h420'), aksen: p('M130 185l-40-40M370 185l40-40M250 140V75') },
  // Pemulihan
  'health/Trauma-healing': { merah: hati(345, 150, 52), garis: orang(145, 170, 45, 430) + orang(355, 290, 34, 430) + hati(335, 140, 52) },
  'disasters/Public-facility-rehabilitation': { merah: p('M70 200 215 105l145 95Z'), garis: p('M50 185 200 80l150 105ZM85 185v185M155 185v185M225 185v185M45 375h220M45 420h220M445 440 335 330M280 335l75-75 40 40-75 75Z') },
  'disasters/Housing-reconstruction': { merah: r(120, 325, 290, 125), garis: p('M55 230 250 70l195 160M105 190v245h290V190M105 375h290M105 315h290M180 315v60M320 315v60M250 375v60M105 255h145v60') },
  'disasters/Reconstruction': { merah: r(245, 315, 190, 125), garis: p('M130 440V70M75 440h370M50 130h390M130 70l-80 60M130 70l310 60M350 130v60M310 190h80v45h-80ZM230 440V300h190v140M130 220l40 50-40 50 40 50-40 50') + [270, 340].map((x) => r(x, 345, 38, 40)).join('') },
  'disasters/New-start': { merah: p('M165 330a100 100 0 0 1 200 0Z'), garis: p('M150 320a100 100 0 0 1 200 0M45 320h410M250 175v-70M140 215l-50-50M360 215l50-50M100 280H45M400 280h55M210 320 110 440M290 320l100 120M250 350v28M250 405v35') },
  'environment/Tree-planting': { merah: p('M215 240c-80 0-115-50-115-105 75 0 115 45 115 105Z') + p('M215 200c0-65 45-115 115-115 0 75-45 115-115 115Z'), garis: p('M200 375V190M200 240c-80 0-115-50-115-105 75 0 115 45 115 105ZM200 200c0-65 45-115 115-115 0 75-45 115-115 115ZM60 430c10-75 270-75 280 0ZM405 130v160M370 130h70M365 290h80v60a40 45 0 0 1-80 0Z') },
  'movement/International-humanitarian-law': { merah: p('M415 75H155a40 40 0 0 0-40 40v270h300Z'), garis: p('M400 55H140a40 40 0 0 0-40 40v305a40 40 0 0 0 40 40h260ZM100 400a40 40 0 0 1 40-40h260M250 95v210M205 305h90M180 135h140M180 135l-38 80h76ZM320 135l-38 80h76Z') },
  // Kendaraan dan peralatan
  'transport/Double-cabin-pickup': { merah: p('M60 250h340l60 20v85H60Z'), garis: p('M100 360H45V235h140l30-95h110l65 90 50 15q15 5 15 20v95h-53M184 360h134M185 235h205M275 140v220M185 235v125M300 270h25M210 270h25') + roda(142, 360) },
  'transport/Water-tanker': { merah: '<rect x="70" y="165" width="250" height="145" rx="55"/>', garis: '<rect x="50" y="150" width="245" height="145" rx="55"/>' + p('M100 360H60v-30h250M310 360V205h75l55 75v80h-38M345 240h22l28 40h-50ZM184 360h134M145 150v-35h55v35') + tetes(172, 238, 28) + roda(142, 360) },
  'transport/Patient-transport-ambulance': ambulans(p('M95 190v110M95 275h175v25M270 275v-10a30 30 0 0 0-30-30h-75') + c(130, 238, 14)),
  'transport/Hearse': ambulans(p('M90 235l40-35 145 15v40l-145 15ZM130 200v70')),
  'transport/Scooter': { merah: p('M90 290c10-40 50-55 100-55h110l15 60-40 60H175a60 60 0 0 0-85-65Z'), garis: c(115, 360, 48) + c(385, 360, 48) + c(115, 360, 8) + c(385, 360, 8) + p('M58 310c10-60 60-80 120-80h100l20 65h45M85 225h205M175 360h110c35 0 55-30 60-65M385 312 335 140h-60M335 140l20-50M345 170l65 70-40 25M60 265H35') },
  'transport/Cargo-tricycle': { merah: r(60, 225, 190, 100), garis: r(40, 205, 190, 105) + p('M100 205v105M165 205v105M230 290h60l75-65M250 235h80M395 315 350 160h-55M350 160l15-35M350 195l70 70') + c(135, 365, 45) + c(135, 365, 8) + c(395, 360, 48) + c(395, 360, 8) },
  'transport/Tracked-vehicle-Hagglunds': { merah: r(65, 165, 170, 130) + p('M285 295V165h105l60 70v60Z'), garis: r(45, 145, 170, 130) + p('M265 275V145h110l70 75v55ZM215 235h50M85 185h90v40H85ZM305 185h55l35 40h-90Z') + [38, 258].map((x) => `<rect x="${x}" y="295" width="190" height="85" rx="42"/>` + [50, 95, 140].map((d) => c(x + d, 337, 9)).join('')).join('') },
  'equipment/Water-pump': { merah: r(275, 235, 155, 120), garis: c(170, 285, 78) + c(170, 285, 22) + p('M92 285V160H45M150 208V90H45M45 75v100M248 260h12M248 310h12M300 220v120M340 220v120M380 220v120M285 220v-45h110v45M130 355v65M380 340v80M80 420h350') + r(260, 220, 160, 120) + tetes(45, 250, 18) },
  'equipment/Generator': { merah: r(80, 185, 200, 195), garis: r(60, 165, 380, 195) + p('M260 165v195M120 165v-55h260v55M100 360v50M400 360v50M300 215h100M300 262h100M300 310h100M175 190l-45 80h65l-45 70') },
  'equipment/Water-treatment': { merah: r(320, 165, 140, 220), garis: r(55, 145, 140, 220) + r(305, 145, 140, 220) + ombak(65, 215, 3) + ombak(65, 265, 3) + ombak(65, 315, 3) + tetes(375, 275, 34) + p('M195 255h85M250 225l30 30-30 30M125 145V90h250v55M90 365v55M160 365v55M340 365v55M410 365v55M40 420h420') },
  'equipment/Handheld-radio': { merah: r(185, 185, 160, 270), garis: r(170, 170, 160, 270) + p('M210 170V50M275 170v-35h35v35M210 310h80M210 350h80M210 390h80') + r(207, 207, 86, 60), aksen: p('M165 45a70 70 0 0 0 0 85M125 20a120 120 0 0 0 0 135M255 45a70 70 0 0 1 0 60') },
  'equipment/Disinfectant-sprayer': { merah: p('M105 270h170v110a50 50 0 0 1-50 50h-70a50 50 0 0 1-50-50Z'), garis: '<rect x="85" y="150" width="170" height="280" rx="45"/>' + p('M140 150v-45h60v45M85 260h170M255 370h60V250M290 250h50M315 250l45-125M335 115l50 20'), aksen: p('M385 90l30-40M410 110l55-15M410 145l45 20') },
  'equipment/Emergency-go-bag': { merah: p('M140 445V235a130 130 0 0 1 260 0v210Z'), garis: p('M120 430V220a130 130 0 0 1 260 0v210ZM205 98V55h90v43M170 225h160M170 290h160v140H170ZM210 358l30 30 55-60M120 310H80v90h40M380 310h40v90h-40') },
  // Donor darah
  'health/Blood-type-B': darah(p('M208 250h48a31 31 0 0 1 0 62h-48ZM208 312h54a32 32 0 0 1 0 64h-54Z')),
  'health/Blood-type-AB': darah(p('M160 375l34-118 34 118M172 335h44M262 258h26a27 27 0 0 1 0 55h-26ZM262 313h32a31 31 0 0 1 0 62h-32Z')),
  'health/Blood-type-O': darah('<ellipse cx="250" cy="312" rx="44" ry="60"/>'),
  'health/Blood-rhesus': darah(p('M180 375V258h34a29 29 0 0 1 0 58h-34M208 316l34 59M275 245v130M275 330a28 28 0 0 1 56 0v45')),
  'health/Platelets-and-plasma': { merah: '<rect x="85" y="130" width="150" height="240" rx="30"/>', garis: [65, 285].map((x) => `<rect x="${x}" y="110" width="150" height="240" rx="30"/>` + p(`M${x + 45} 110V70h60v40M${x + 52} 350v60M${x + 98} 350v60`)).join('') + p('M65 190h150') + tetes(140, 285, 32) + c(325, 180, 10) + c(385, 205, 10) + c(340, 245, 10) + c(395, 275, 10) + c(335, 305, 10) },
  'health/Apheresis': { merah: r(205, 90, 250, 350), garis: r(185, 70, 250, 350) + r(220, 105, 180, 85) + c(310, 305, 70) + c(310, 305, 20) + p('M240 160l35-25 35 20 50-30M185 350H95v-70') + tetes(95, 235, 40) },
  'health/Hemoglobin-check': { merah: r(265, 105, 180, 320), garis: r(245, 85, 180, 320) + r(280, 120, 110, 85) + p('M245 300h-75v50h75M285 255h100M285 300h100M285 345h100') + tetes(95, 330, 45) },
  'health/Donor-chair': { merah: p('M100 115l75 165h165l85 65-20 30-85-60H155L70 135Z'), garis: p('M85 100l75 165h165l85 65-22 32-83-62H140L50 120ZM235 300v115M140 420h190M190 265v-60h120') + tetes(390, 190, 42) },
  'health/Blood-cooler-box': { merah: r(90, 205, 360, 225), garis: p('M70 185h360v235H70ZM50 125h400v60H50ZM165 125V75h170v50') + tetes(170, 325, 45) + p('M330 250v110M282 277l96 56M378 277l-96 56') },
  'health/Donor-card': { merah: r(70, 130, 400, 270), garis: r(50, 110, 400, 270) + tetes(145, 275, 48) + p('M240 190h165M240 245h165M240 300h100') },
  // Barang bantuan
  'relief/Hygiene-kit': paket('<rect x="145" y="315" width="120" height="70" rx="22"/>' + c(170, 270, 14) + c(220, 255, 18) + p('M325 395V240h35v55h-35')),
  'relief/Family-kit': paket(c(175, 262, 24) + c(325, 262, 24) + c(250, 300, 18) + p('M135 395v-45a40 40 0 0 1 80 0v45M285 395v-45a40 40 0 0 1 80 0v45M250 340v55')),
  'relief/Baby-kit': paket(p('M205 300h90v80a22 22 0 0 1-22 22h-46a22 22 0 0 1-22-22ZM195 300h110M228 300c0-28 12-28 12-55h20c0 27 12 27 12 55M205 345h40')),
  'relief/School-kit': paket(p('M250 275c-30-20-75-22-110-15v115c35-7 80-5 110 15 30-20 75-22 110-15V260c-35-7-80-5-110 15ZM250 275v115')),
  'relief/Kitchen-set': { merah: p('M85 245h240v115a45 45 0 0 1-45 45H130a45 45 0 0 1-45-45Z'), garis: p('M70 230h230v130a45 45 0 0 1-45 45H115a45 45 0 0 1-45-45ZM40 230h290M105 230a80 65 0 0 1 160 0M185 165v-30M410 205v215') + '<ellipse cx="410" cy="145" rx="38" ry="58"/>' },
  'relief/Tarpaulin': { merah: p('M140 150h260l50 200H90Z'), garis: p('M120 130h260l50 200H70ZM120 130 65 65M380 130l55-65M70 330l-30 100M430 330l30 100M205 130l-25 200M295 130l25 200') },
  'relief/Jerrycan': { merah: p('M130 450V230l80-80h200v300Z'), garis: p('M110 430V210l80-80h200v300ZM225 130V75h130v55M128 190l-40-40 45-45 40 40') + tetes(250, 325, 55) },
  'relief/Mosquito-net': { merah: r(140, 350, 240, 55), garis: p('M250 45v40M185 85h130M185 85C175 200 105 250 70 395M315 85c10 115 80 165 115 310M222 85c0 110-20 170-35 250M278 85c0 110 20 170 35 250M165 190h170M120 280h260M50 395h400M90 395v50M410 395v50M125 395v-55h250v55') },
  'relief/Sleeping-mat': { merah: p('M85 350l85-110h200v110Z'), garis: p('M360 385H50v-35l100-130h210M50 350h225M150 220l100 130') + c(360, 300, 82) + c(360, 300, 42) + c(360, 300, 8) },
  // Pencarian dan penyelamatan
  'equipment/Life-jacket': { merah: p('M170 90h55c0 60 45 90 45 90s45-30 45-90h55v70c0 40 45 40 45 70v220H125V230c0-30 45-30 45-70Z'), garis: p('M150 70h55c0 60 45 90 45 90s45-30 45-90h55v70c0 40 45 40 45 70v220H105V210c0-30 45-30 45-70ZM250 160v78M250 282v48M250 374v56M105 260h117M278 260h117M105 352h117M278 352h117') + r(222, 238, 56, 44) + r(222, 330, 56, 44) },
  'equipment/Rescue-rope': { merah: '<ellipse cx="225" cy="310" rx="150" ry="125"/>', garis: '<ellipse cx="205" cy="295" rx="150" ry="125"/><ellipse cx="205" cy="295" rx="108" ry="85"/><ellipse cx="205" cy="295" rx="62" ry="45"/><rect x="345" y="60" width="90" height="170" rx="45"/>' + p('M330 225l40-20M435 120v50') },
  'equipment/Chainsaw': { merah: r(70, 225, 180, 150), garis: r(50, 205, 180, 150) + p('M85 205v-60h110v60M230 248h175a35 35 0 0 1 0 70H230M265 248v-22M310 248v-22M355 248v-22M400 248v-22M265 340v-22M310 340v-22M355 340v-22M400 340v-22') + c(140, 280, 35) },
  'equipment/Safety-helmet': { merah: p('M110 310a150 160 0 0 1 300 0Z'), garis: p('M90 300a160 170 0 0 1 320 0M45 300h410v50H45ZM210 135v165M290 135v165M120 350c20 100 240 100 260 0') },
  'equipment/Flashlight': { merah: p('M60 225h220l70-40v160l-70-40H60Z'), garis: p('M45 205h225l75-45v180l-75-45H45ZM270 205v90M130 205v-25h60v25M130 250h60'), aksen: p('M385 250h75M380 185l65-45M380 315l65 45') },
  // Kendaraan
  'transport/Mobile-kitchen': ambulans(p('M110 235h150v45a22 22 0 0 1-22 22H132a22 22 0 0 1-22-22ZM92 235h186M160 208c-10-12 10-20 0-34M210 208c-10-12 10-20 0-34')),
  'transport/Mobile-clinic': ambulans(p('M85 255h45l25-60 38 110 25-50h70')),
  'transport/Excavator': { merah: p('M100 350V230h110l50 65h45v55Z'), garis: p('M80 340V210h115l55 70h45v60M225 250 290 100l125 70-20 105M345 275h105l-25 80h-55ZM110 240h65v45h-65Z') + '<rect x="50" y="340" width="260" height="85" rx="42"/>' + [105, 155, 205, 255].map((x) => c(x, 382, 9)).join('') },
  'transport/Forklift': { merah: r(385, 285, 75, 85), garis: p('M72 355H60V245h110V120h105l45 235h-18M176 370h46M170 245h125M350 75v330h110') + r(370, 270, 80, 110) + c(125, 370, 42) + c(125, 370, 8) + c(262, 370, 36) + c(262, 370, 8) },
  'transport/Trailer': { merah: r(70, 225, 310, 100), garis: r(50, 205, 310, 100) + r(85, 115, 100, 90) + r(185, 85, 115, 120) + p('M360 290h80v35M400 290v115M380 405h40M50 305v45h62M188 350h34M298 350h62v-45') + c(150, 365, 34) + c(150, 365, 8) + c(260, 365, 34) + c(260, 365, 8) },
  // Kesehatan
  'health/Maternal-child-health': { merah: p('M155 250c0 130 45 175 115 175s115-45 115-175Z'), garis: p('M250 45v35M250 185v45M250 135l22-22M125 230h250M140 230c0 135 40 180 110 180s110-45 110-180M205 395v-20a45 45 0 0 1 90 0v20') + c(250, 133, 52) + c(250, 290, 34) },
  'health/Nutrition': { merah: p('M270 190c-40-40-140-20-140 90 0 100 70 165 110 165 20 0 20-10 30-10s10 10 30 10c40 0 110-65 110-165 0-110-100-130-140-90Z'), garis: p('M250 170c-40-40-145-20-145 90 0 100 75 170 115 170 20 0 20-10 30-10s10 10 30 10c40 0 115-70 115-170 0-110-105-130-145-90ZM250 170c0-40-10-70-35-95M255 120c10-45 45-65 95-60 0 45-40 70-95 60ZM155 270a50 50 0 0 1 40-55') },
  'health/Elderly-home-care': { merah: hati(345, 260, 30), garis: p('M45 225 250 65l205 160M95 190v245h310V190M150 435v-85a52 52 0 0 1 104 0v85M290 435V345a20 20 0 0 1 40 0') + c(202, 245, 34) + hati(340, 255, 30) },
  'health/Wheelchair': { merah: c(230, 330, 80), garis: c(210, 320, 100) + c(210, 320, 12) + c(385, 400, 25) + p('M105 90h50l35 150h135l50 135M172 165h120M372 350h60') },
  'health/Oxygen-cylinder': { merah: '<rect x="140" y="170" width="170" height="280" rx="60"/>', garis: '<rect x="120" y="150" width="170" height="280" rx="60"/>' + p('M205 150V95M165 95h130M232 285a16 16 0 1 1 29 10l-29 35h34M410 180v90a60 60 0 0 1-60 60h-60') + c(340, 95, 40) + p('M340 95l15-15M380 110l30 70') + '<ellipse cx="180" cy="295" rx="26" ry="34"/>' },
  'health/Diarrhoea-cholera': { merah: p('M165 205h225l-25 245H185Z'), garis: p('M115 70h270l-30 360H145ZM205 320c-20-55 25-95 70-75M235 375c55 15 85-30 60-75') + ombak(125, 180, 6) + c(310, 245, 10) + c(195, 375, 10) },
  'health/Rabies': { merah: p('M190 195h130l70 60-45 50-30 115H195l-30-115-45-50Z'), garis: p('M130 85l60 80h120l60-80 35 160-60 50-30 115H185l-30-115-60-50ZM225 290h50l-25 32ZM195 360l27 25 28-25 28 25 27-25') + c(200, 235, 9) + c(300, 235, 9), aksen: tetes(250, 455, 16) },
  // Bencana
  'disasters/Coastal-erosion': { merah: p('M465 240H265l-25 45 30 40-40 45 30 80h205Z'), garis: p('M450 220H250l-30 45 35 40-45 45 35 85h205M280 150l80-70 80 70M305 130v90M415 130v90M345 220v-45h32v45') + ombak(35, 320, 4) + ombak(35, 372, 4) + ombak(35, 424, 4) + c(185, 235, 11) + c(160, 275, 8) },
  'disasters/Flash-flood': { merah: '<rect x="200" y="260" width="190" height="50" rx="25"/>', garis: p('M45 250 165 80l75 105 55-65 160 130M240 185l-25 45M250 245l-25-40M300 245l30-35') + '<rect x="180" y="245" width="190" height="50" rx="25"/>' + ombak(50, 340, 10) + ombak(50, 390, 10) + ombak(50, 440, 10) },
  'disasters/Transport-accident': { merah: p('M60 320h175v65H60Z'), garis: [40, 285].map((x) => p(`M${x} 375v-75h35l25-65h55l25 65h35v75M${x + 72} 375h31M${x + 35} 300h105`) + c(x + 38, 378, 26) + c(x + 137, 378, 26)).join(''), aksen: p('M250 220v-90M210 235l-60-70M290 235l60-70') },
  'disasters/Civil-unrest': { merah: r(75, 80, 115, 95) + r(345, 80, 115, 95), garis: orang(125, 285, 32, 440) + orang(375, 285, 32, 440) + orang(250, 245, 38, 440) + r(60, 60, 115, 95) + r(325, 60, 115, 95) + p('M117 155v75M382 155v75M117 82v30M117 122v14M382 82v30M382 122v14') },
  'disasters/Technological-failure': { merah: p('M165 75l95 160H70Z'), garis: p('M50 440V290l95 60v-60l95 60v-60l95 60h115v90ZM355 350V150h60v200M150 55l95 160H55ZM150 110v50M150 178v14M120 395h40M220 395h40M320 395h40'), aksen: p('M385 120c-26-28 26-45 0-80') },
  // Organisasi dan RFL
  'volunteers/Jumbara': { merah: p('M265 210 385 440H145Z'), garis: p('M30 425h440M130 425l120-245 120 245M250 180V60h90v55h-90M250 300l-50 125M250 300l50 125M38 425v-12a42 42 0 0 1 84 0v12M378 425v-12a42 42 0 0 1 84 0v12') + c(80, 335, 28) + c(420, 335, 28) },
  'volunteers/Temu-Karya': { merah: [[135, 225, 34], [385, 225, 34], [265, 195, 42]].map(([x, y, s]) => p(`M${x - s} ${y - 8}a${s} ${s} 0 0 1 ${2 * s} 0Z`)).join(''), garis: [[115, 220, 34], [385, 220, 34], [250, 190, 42]].map(([x, y, s]) => orang(x, y, s, 430) + p(`M${x - 1.4 * s} ${y - 6}h${2.8 * s}`)).join(''), aksen: busur },
  'volunteers/PMR-Mula': pmr(1),
  'volunteers/PMR-Madya': pmr(2),
  'volunteers/PMR-Wira': pmr(3),
  'volunteers/Member-card': { merah: r(70, 130, 400, 290), garis: r(50, 110, 400, 290) + p('M205 150h90M95 355v-25a50 50 0 0 1 100 0v25ZM245 220h160M245 275h160M245 330h100M215 110 180 45M285 110l35-65') + c(145, 225, 32) },
  'volunteers/Certificate': { merah: c(355, 330, 50), garis: p('M275 355H50V80h400v275h-35M110 145h280M110 205h280M110 265h130M315 375l-15 75 45-28 45 28-15-75') + c(345, 320, 55) },
  'volunteers/Uniform': { merah: p('M195 95l-110 60 35 100 50-20v220h190V235l50 20 35-100-110-60a70 55 0 0 1-140 0Z'), garis: p('M180 75 60 140l35 105 60-20v210h190V225l60 20 35-105-120-65a70 55 0 0 1-140 0ZM250 130v305M280 215h40v45h-40Z') },
  'movement/General-assembly': { merah: '<ellipse cx="265" cy="325" rx="195" ry="75"/>', garis: '<ellipse cx="250" cy="310" rx="195" ry="75"/>' + [[110, 165], [250, 120], [390, 165]].map(([x, y]) => c(x, y, 32)).join('') + p('M65 250v-5a45 45 0 0 1 90 0M200 215v-12a50 50 0 0 1 100 0v12M345 245a45 45 0 0 1 90 0v5M215 285h70v45h-70ZM250 385v50M150 435h200') },
  'finance/Fundraising-month': { merah: r(90, 120, 340, 320), garis: r(70, 100, 340, 320) + p('M70 180h340M155 65v70M325 65v70') + hati(240, 305, 62) },
  'people/I-am-safe': { merah: p('M285 95h180v130H285Z'), garis: orang(145, 190, 48, 430) + p('M265 75h185v135H345l-45 45v-45h-35ZM310 140l30 30 60-60') },
  'people/I-am-searching': { merah: p('M285 95h180v130H285Z'), garis: orang(145, 190, 48, 430) + p('M265 75h185v135H345l-45 45v-45h-35ZM372 152l32 32') + c(350, 130, 28) },
  // Barang bantuan: sandang, alas tidur, pangan
  'relief/Clothing': { merah: p('M170 215h200v235H170Z'), garis: p('M190 70 65 125l40 105 45-20v220h200V210l45 20 40-105-125-55a60 50 0 0 1-120 0Z') },
  'relief/Underwear': { merah: p('M155 355h230v30c-45 5-75 30-80 70h-70c-5-40-35-65-80-70Z'), garis: p('M160 50h35c0 70 110 70 110 0h35v65c0 30 25 40 25 70v95H135v-95c0-30 25-40 25-70ZM135 335h230v30c-45 5-75 30-80 75h-70c-5-45-35-70-80-75Z') },
  'relief/Sarong': { merah: p('M110 110h270v330H110Z'), garis: p('M90 80h270v320H90ZM360 130h50v320H140v-50M170 80v320M280 80v320M90 180h270M90 300h270') },
  'relief/Holy-book': { merah: p('M265 170c40-30 110-35 170-20v170c-60-15-130-10-170 20Z'), garis: p('M250 150c-40-30-110-35-175-20v170c65-15 135-10 175 20 40-30 110-35 175-20V130c-65-15-135-10-175 20ZM250 150v170M140 345l220 100M360 345 140 445') },
  'relief/Floor-mat': { merah: p('M125 140h280l65 230H60Z'), garis: p('M110 120h280l65 230H45ZM88 197h324M66 274h368M203 120l-21 230M297 120l21 230M60 350v45M130 350v45M210 350v45M290 350v45M370 350v45M440 350v45') },
  'relief/Towel': { merah: r(150, 120, 240, 300), garis: p('M55 100h390M130 100v300h240V100M130 320h240M130 355h240M160 400v35M205 400v35M250 400v35M295 400v35M340 400v35') },
  'relief/Footwear': { merah: '<rect x="110" y="95" width="130" height="350" rx="65"/>', garis: [90, 280].map((x) => `<rect x="${x}" y="75" width="130" height="350" rx="65"/>` + p(`M${x + 65} 140 ${x + 5} 250M${x + 65} 140l60 110`)).join('') },
  'relief/Folding-bed': { merah: r(65, 215, 400, 45), garis: r(50, 200, 400, 45) + r(70, 155, 95, 45) + p('M95 245l100 160M195 245 95 405M305 245l100 160M405 245 305 405') },
  'relief/Diapers': { merah: p('M95 155h340v60c-90 10-120 90-125 190h-90C215 295 185 225 95 215Z'), garis: p('M80 135h340v60c-90 10-120 90-125 190h-90C200 285 170 205 80 195ZM80 165h60M360 165h60M205 350h90') },
  'relief/Infant-formula': { merah: r(140, 150, 260, 300), garis: r(120, 130, 260, 300) + r(100, 80, 300, 50) + c(250, 285, 72) + c(225, 275, 7) + c(275, 275, 7) + p('M222 308a30 22 0 0 0 56 0M250 213c0-5 5 25 25 20') },
  'relief/Rice': karung([[250, 265, 0], [205, 305, -40], [295, 305, 40]].map(([x, y, s]) => `<ellipse cx="${x}" cy="${y}" rx="15" ry="32" transform="rotate(${s} ${x} ${y})"/>`).join('')),
  'relief/Instant-noodles': { merah: p('M155 220h225l-30 220H185Z'), garis: p('M130 200h240l-30 230H160ZM110 155h280v45H110ZM310 155l75-105M350 155l85-90') + ombak(170, 290, 4) + ombak(170, 345, 4) },
  'relief/Biscuits': { merah: '<rect x="95" y="130" width="350" height="280" rx="30"/>', garis: '<rect x="75" y="110" width="350" height="280" rx="30"/><rect x="115" y="150" width="270" height="200" rx="15"/>' + [175, 250, 325].map((x) => c(x, 210, 9) + c(x, 290, 9)).join('') },
  'relief/Salted-eggs': { merah: p('M70 260h400l-35 140H105Z'), garis: [135, 250, 365].map((x) => p(`M${x - 45} 240c0-65 20-120 45-120s45 55 45 120`)).join('') + p('M50 240h400l-35 150H85ZM68 315h364') },
  'relief/Shredded-meat-abon': { merah: p('M155 145h220l25 300H130Z'), garis: p('M140 65h220l30 365H110ZM135 125h230') + ombak(170, 220, 4) + ombak(170, 275, 4) + ombak(170, 330, 4) },
  'relief/Canned-food': { merah: p('M150 220c0 22 54 40 120 40s120-18 120-40v150c0 22-54 40-120 40s-120-18-120-40Z'), garis: '<ellipse cx="250" cy="110" rx="120" ry="40"/>' + p('M130 110v280c0 22 54 40 120 40s120-18 120-40V110M130 195c0 22 54 40 120 40s120-18 120-40M130 350c0 22 54 40 120 40s120-18 120-40M185 305c30-38 75-38 105 0-30 38-75 38-105 0ZM290 305l30-25v50Z') },
  'relief/Cooking-oil': { merah: p('M150 300h240v145H150Z'), garis: p('M200 55h100v50H200ZM210 105v50c-60 30-80 60-80 110v165h240V265c0-50-20-80-80-110v-50') + tetes(250, 335, 48) },
  'relief/Ready-to-eat-meal': { merah: p('M75 145h190v260H75Z'), garis: p('M55 125h390v260H55ZM255 125v260M255 250h190') + c(350, 188, 32) + ombak(95, 215, 3) + ombak(95, 265, 3) + ombak(95, 315, 3) + p('M290 320c30-32 65-32 95 0-30 32-65 32-95 0ZM385 320l28-20v40Z') },
  'relief/Food-package': { merah: r(90, 250, 360, 195), garis: r(70, 230, 360, 200) + p('M110 230v-75h20V95h45v60h20v75M225 230V140h75v90M225 175h75M330 230V110h70v120M330 150h70M190 330h120') },
  // Rumah tangga, kebersihan, hunian, mata pencaharian
  'relief/Gas-stove': { merah: r(70, 280, 250, 120), garis: r(50, 260, 250, 120) + p('M80 260v-35h190v35M75 380v40M275 380v40M385 190v-45h40v45M385 168h-50v130h-35') + c(110, 320, 16) + c(240, 320, 16) + '<rect x="355" y="190" width="100" height="230" rx="35"/>', aksen: p('M125 195c-22-25 22-40 0-65M175 195c-22-25 22-40 0-65M225 195c-22-25 22-40 0-65') },
  'relief/Foldable-jerrycan': { merah: '<rect x="100" y="190" width="340" height="260" rx="60"/>', garis: '<rect x="80" y="170" width="340" height="260" rx="60"/>' + p('M165 170v-65h170v65M80 265l50 35-50 35M420 265l-50 35 50 35') + tetes(250, 330, 48) },
  'relief/Bucket': { merah: p('M120 200h300l-40 245H160Z'), garis: p('M100 180h300l-40 250H140ZM100 180a150 130 0 0 1 300 0') + ombak(130, 250, 6) },
  'relief/Water-filter': { merah: r(160, 250, 220, 180), garis: r(140, 60, 220, 165) + r(140, 225, 220, 185) + ombak(150, 125, 5) + p('M360 345h55v40M120 410h260v30H120Z') + c(200, 180, 9) + c(250, 180, 9) + c(300, 180, 9) + tetes(250, 335, 38) + tetes(415, 430, 13) },
  'relief/Solar-lamp': { merah: r(195, 160, 140, 215), garis: r(180, 145, 140, 220) + p('M160 105h180v40H160ZM150 365h200v55H150ZM180 105a70 60 0 0 1 140 0M262 185l-40 70h56l-35 65'), aksen: p('M130 195l-50-30M120 255H55M130 315l-50 30M370 195l50-30M380 255h65M370 315l50 30') },
  'relief/Portable-radio': { merah: r(80, 210, 380, 220), garis: r(60, 190, 380, 220) + c(165, 300, 68) + c(165, 300, 20) + r(275, 230, 130, 45) + c(300, 345, 18) + c(380, 345, 18) + p('M380 190 280 60') },
  'relief/Cleaning-kit': paket(p('M185 225v90M150 400l14-85h42l14 85ZM270 310h95l-14 90h-67ZM275 310a42 48 0 0 1 85 0')),
  'relief/Broom-and-mop': { merah: p('M125 300h90l25 145H100Z'), garis: p('M150 55v225M105 280h90l28 150H77ZM130 340l-8 90M170 340l8 90M355 55v235M295 290h120M310 290c-25 60 0 90-20 140M340 290v140M370 290v140M400 290c25 60 0 90 20 140') },
  'relief/Brush-and-dustpan': { merah: p('M90 230h170l30 195H60Z'), garis: p('M75 210h170l32 200H43ZM160 210V75M70 350h180M315 190h135v50H315ZM382 190V75M330 240v80M365 240v80M400 240v80M435 240v80') },
  'relief/Floor-squeegee': { merah: r(105, 340, 320, 45), garis: p('M250 55v265M190 320l60-70 60 70') + r(85, 320, 330, 50) + p('M110 370v45h280v-45') },
  'relief/Disinfectant-liquid': { merah: p('M140 260h260v185H140Z'), garis: p('M195 50h110v60H195ZM205 110c-65 40-85 75-85 125v195h260V235c0-50-20-85-85-125') + r(160, 265, 180, 115) + c(205, 330, 16) + c(250, 305, 12) + c(295, 335, 18) },
  'relief/Face-mask': { merah: p('M140 200c60-10 90-40 130-40s70 30 130 40v120c-40 60-80 80-130 80s-90-20-130-80Z'), garis: p('M120 180c60-10 90-40 130-40s70 30 130 40v120c-40 60-80 80-130 80s-90-20-130-80ZM120 195c-95-10-95 110 0 95M380 195c95-10 95 110 0 95M165 220h170M165 265h170M185 310h130') },
  'relief/Shelter-tool-kit': paket(p('M190 400V290M150 290v-42h85v42ZM270 265l110 20v30l-110 55ZM295 358v18M325 343v18M355 328v18')),
  'relief/Roofing-sheet': { merah: r(90, 180, 350, 240), garis: ombak(70, 155, 9) + ombak(70, 410, 9) + p('M70 155v255M430 155v255M150 155v255M230 155v255M310 155v255M390 155v255') },
  'relief/Cement': { merah: p('M125 155h300l-15 260H140Z'), garis: p('M105 70h290l15 60-15 265 15 45H90l15-45L90 130ZM90 130h320M105 395h290M165 205h170v130H165ZM165 270h170M250 205v65M210 270v65M290 270v65') },
  'relief/Nails': { merah: p('M240 135h40v245l-20 45-20-45Z'), garis: [125, 250, 375].map((x) => p(`M${x - 42} 110h84M${x - 14} 110v245l14 55 14-55V110`)).join('') },
  'relief/Paint': { merah: r(95, 220, 230, 220), garis: r(75, 200, 230, 230) + p('M60 155h260v45H60ZM75 155a115 100 0 0 1 230 0M115 200v65a22 22 0 0 0 44 0v-65M395 60v140M355 200h80v50h-80ZM362 250v90h66v-90') },
  'relief/Plywood': { merah: p('M210 145h255L325 245H70Z'), garis: p('M50 225 190 125h260L310 225ZM50 225v45h260v-45M310 270l140-100v-45M50 270v45h260v-45M310 315l140-100v-45M50 315v45h260v-45M310 360l140-100v-45') },
  'relief/Seedlings': { merah: p('M180 310h180l-25 145H205Z'), garis: p('M160 290h180l-25 145H185ZM250 290V130M250 225c-70 0-105-45-105-100 70 0 105 40 105 100ZM250 190c0-60 40-110 110-110 0 70-45 110-110 110Z') },
  'relief/Fertilizer': karung(p('M250 375v-95M250 310c-50 0-72-30-72-65 47 0 72 25 72 65ZM250 285c0-42 28-72 75-72 0 47-30 72-75 72Z')),
  'relief/School-bag': { merah: p('M150 450V230a120 120 0 0 1 240 0v220Z'), garis: p('M130 430V210a120 120 0 0 1 240 0v220ZM205 98V52h90v46M130 245h95M275 245h95M225 222h50v50h-50ZM170 320h160v110H170ZM130 300H92v95h38M370 300h38v95h-38') },
  'finance/Voucher': { merah: p('M70 165h400v60a40 40 0 0 0 0 80v60H70v-60a40 40 0 0 0 0-80Z'), garis: p('M50 145h400v60a40 40 0 0 0 0 80v60H50v-60a40 40 0 0 0 0-80ZM335 165v30M335 230v30M335 295v30M130 300V190h34a29 29 0 0 1 0 58h-34M162 248l30 52M225 340V228M225 256a27 27 0 1 1 0 38') },
  // Alat kerja
  'equipment/Hand-saw': { merah: p('M205 210l265 20v30L205 345Z'), garis: p('M185 180l270 25v35L185 330ZM185 165v185H105a60 60 0 0 1-60-60v-65a60 60 0 0 1 60-60ZM230 316v28M270 303v28M310 290v28M350 276v28M390 263v28M430 249v28') + '<rect x="90" y="215" width="50" height="85" rx="22"/>' },
  'equipment/Hammer': putar(35, p('M160 110h130c50 0 75 20 100 60h-75v40H160Z'), p('M145 90h130c50 0 75 20 100 60h-75v45H145ZM215 195h50v255h-50ZM190 90v105')),
  'equipment/Hoe-and-shovel': { merah: `<g transform="rotate(35 250 250)">${p('M215 320h90v55a45 60 0 0 1-90 0Z')}</g>`, garis: `<g transform="rotate(35 250 250)">${p('M250 50v250M215 50h70M205 300h90v60a45 65 0 0 1-90 0Z')}</g><g transform="rotate(-35 250 250)">${p('M250 60v385M250 75H145c-25 25-35 60-35 105h55c5-35 35-55 85-55')}</g>` },
  'equipment/Wheelbarrow': { merah: p('M85 165h290l-55 140H165Z'), garis: p('M65 145h300l-60 150H145ZM110 385l65-90M305 295l45 120h45M325 245l70-45h70') + c(115, 385, 48) + c(115, 385, 10) },
  'equipment/Tin-snips': { merah: c(250, 240, 30), garis: p('M262 225 200 55c-35 60-30 110 25 185M238 225 300 55c35 60 30 110-25 185M232 262c-60 50-90 100-90 180h45c0-60 25-100 63-150M268 262c60 50 90 100 90 180h-45c0-60-25-100-63-150') + c(250, 240, 24) },
  'equipment/Measuring-tape': { merah: p('M95 150h185a90 90 0 0 1 90 90v150H95Z'), garis: p('M75 130h185a90 90 0 0 1 90 90v150H75ZM350 325h95v45h-95M445 310v90M385 325v22M415 325v22') + c(205, 245, 68) + c(205, 245, 22) },
  'equipment/Axe': putar(35, p('M275 95h45c25 0 50-15 70-30v180c-20-15-45-30-70-30h-45Z'), p('M225 50h45v400h-45ZM270 80h45c25 0 50-15 70-30v180c-20-15-45-30-70-30h-45')),
  'equipment/Crowbar': putar(35, p('M240 170h40v250h-40Z'), p('M225 400V125a62 62 0 0 1 124 0v35h-42v-32a20 20 0 0 0-40 0v272l20 50h-42Z')),
  'equipment/Ladder': { merah: p('M205 70h100l65 370H150Z'), garis: p('M195 55 130 445M305 55l65 390M183 125h134M171 200h158M158 275h184M146 350h208') },
  'equipment/Toolbox': { merah: r(80, 220, 380, 210), garis: r(60, 200, 380, 215) + p('M165 200v-75h170v75M60 290h150M290 290h150') + r(210, 262, 80, 56) },
  // Alat pelindung diri
  'equipment/Safety-gloves': { merah: p('M185 385h220v65H185Z'), garis: p('M170 435V305L97 232a27 27 0 0 1 40-36l33 34V110a25 25 0 0 1 50 0v100M220 210V80a25 25 0 0 1 50 0v130M270 210V100a25 25 0 0 1 50 0v115M320 215v-70a25 25 0 0 1 50 0v290H170M170 365h200') },
  'equipment/Safety-boots': { merah: p('M175 170h130v120l110 50c30 15 40 40 40 70H175Z'), garis: p('M155 60h135v205l115 55c30 15 40 40 40 70H155ZM140 390h320v45H140ZM155 110h135M245 265h45M225 310h65') },
  'equipment/Safety-goggles': { merah: p('M105 210h335v70c0 35-25 55-55 55h-60c-30 0-35-50-55-50s-25 50-55 50h-60c-30 0-50-20-50-55Z'), garis: p('M80 175h340a30 30 0 0 1 30 30v65a55 55 0 0 1-55 55h-65c-35 0-50-50-80-50s-45 50-80 50h-65a55 55 0 0 1-55-55v-65a30 30 0 0 1 30-30ZM50 225H20M450 225h30M115 250l40-35M305 250l40-35') },
  'equipment/Hazmat-suit': { merah: p('M185 200h170v110H185Z'), garis: p('M250 45a80 80 0 0 0-80 80v50L85 235v130h55v-70h20v150h80v-95h20v95h80V295h20v70h55V235l-85-60v-50a80 80 0 0 0-80-80ZM250 195v105M85 330h55M360 330h55') + '<rect x="200" y="95" width="100" height="60" rx="25"/>' },
  'equipment/Safety-harness': { merah: r(140, 245, 250, 50), garis: p('M150 235C125 130 160 55 200 55s50 55 50 103M350 235c25-105-10-180-50-180s-50 55-50 103M250 206v29M125 235h250v50H125ZM222 235v50M278 235v50') + c(250, 182, 24) + '<ellipse cx="185" cy="365" rx="55" ry="78"/><ellipse cx="315" cy="365" rx="55" ry="78"/>' },
  'equipment/Carabiner': { merah: p('M175 170h55v170h-55Z'), garis: p('M205 55h85a90 90 0 0 1 90 90c0 15-3 25-8 38l-82 220a60 60 0 0 1-56 42h-14a70 70 0 0 1-70-70V110a55 55 0 0 1 55-55ZM215 105h70a45 45 0 0 1 42 60l-82 215c-8 20-45 15-45-15V120a15 15 0 0 1 15-15ZM150 180h50M150 310h50') },
  // Evakuasi dan air
  'equipment/Hydraulic-cutter': { merah: r(70, 225, 190, 80), garis: r(50, 205, 190, 85) + p('M90 205v-55h110v55M240 215c70-95 150-100 215-50-70 5-130 30-165 75M240 280c70 95 150 100 215 50-70-5-130-30-165-75M50 250H25') + c(268, 248, 20) },
  'equipment/Fire-extinguisher': { merah: '<rect x="185" y="190" width="170" height="260" rx="50"/>', garis: '<rect x="165" y="170" width="170" height="265" rx="50"/>' + p('M230 170v-40h45v40M205 130h105l50-40M205 95h90M230 130v-35M205 115c-95 10-105 110-95 200M85 315h50l12 80H73ZM205 260h90v80h-90Z') },
  'equipment/Water-hose': { merah: c(205, 255, 140), garis: c(190, 240, 140) + c(190, 240, 92) + c(190, 240, 44) + p('M190 380h160M350 355h45l45-18v86l-45-18h-45Z'), aksen: p('M455 345l30-20M460 380h30M455 415l30 20') },
  'equipment/Water-bladder': { merah: p('M85 390c-30-60 0-145 60-165 90-30 170-30 260 0 60 20 80 105 50 165Z'), garis: p('M65 370c-30-60 0-145 60-165 85-30 165-30 250 0 60 20 90 105 60 165ZM215 182v-50h70v50M25 410h450') + tetes(250, 320, 40) },
  'equipment/Tap-stand': { merah: tetes(110, 300, 22) + tetes(190, 300, 22) + tetes(310, 300, 22) + tetes(390, 300, 22), garis: p('M250 80v360M165 440h170M80 160h340M110 160v60M190 160v60M310 160v60M390 160v60M90 125h40M170 125h40M290 125h40M370 125h40M110 125v35M190 125v35M310 125v35M390 125v35') + [110, 190, 310, 390].map((x) => tetes(x, 290, 16)).join('') },
  'equipment/Mud-pump': { merah: r(185, 75, 160, 105), garis: r(165, 55, 160, 110) + p('M205 165h80v150h-80ZM180 315h130v75H180ZM215 315v75M275 315v75M285 200h135v65M200 55V30h90v25') + ombak(25, 350, 3) + ombak(335, 350, 3) + ombak(45, 435, 10) + tetes(420, 310, 16) + c(80, 395, 8) + c(395, 395, 8) },
  'equipment/High-pressure-washer': { merah: r(75, 215, 175, 165), garis: r(55, 195, 175, 165) + p('M80 195v-85H40M85 240h115M230 320h95v-55M285 150h145v45H345v70h-40v-70h-20Z') + c(95, 390, 30) + c(190, 390, 30), aksen: p('M450 172h40M445 135l35-20M445 210l35 20') },
  'equipment/Fogging-machine': { merah: r(75, 215, 165, 110), garis: r(55, 195, 165, 115) + r(220, 225, 170, 50) + p('M90 195v-50h95v50M105 310v75h55v-75M260 225v50'), aksen: p('M415 220c-25-30 30-50 5-85M415 285c30 30-25 50 5 85M430 250h50') },
  'equipment/Paddle': { merah: `<g transform="rotate(35 250 250)">${p('M225 315h70v85a35 35 0 0 1-70 0Z')}</g>`, garis: [35, -35].map((s) => `<g transform="rotate(${s} 250 250)">${p('M250 45v250M215 45h70M210 295h80v100a40 45 0 0 1-80 0Z')}</g>`).join('') },
  'equipment/Outboard-motor': { merah: p('M165 120h160a45 45 0 0 1 45 45v55H165Z'), garis: p('M145 100h165a45 45 0 0 1 45 45v65H145ZM145 150H50M205 210h85v150h-85ZM290 360h30v35H205v-35M145 180h-30v100h90') + '<ellipse cx="345" cy="340" rx="16" ry="36"/><ellipse cx="345" cy="415" rx="16" ry="36"/>' + ombak(30, 330, 4) + ombak(385, 330, 2) },
  'equipment/Diving-gear': { merah: '<rect x="85" y="200" width="280" height="150" rx="60"/>', garis: p('M125 180h160a60 60 0 0 1 60 60v30a60 60 0 0 1-60 60h-30c-10-60-90-60-100 0h-30a60 60 0 0 1-60-60v-30a60 60 0 0 1 60-60ZM345 240h30M65 240H35M430 75v260a65 65 0 0 1-65 65H250M390 75h40M250 375v50M110 250l35-30') },
  // Listrik dan komunikasi
  'equipment/Floodlight': { merah: r(145, 85, 240, 130), garis: r(130, 70, 240, 130) + p('M210 70v130M290 70v130M250 200v240M250 290 150 440M250 290l100 150'), aksen: p('M95 100 45 75M95 135H35M95 170l-50 25M405 100l50-25M405 135h60M405 170l50 25') },
  'equipment/Solar-panel': { merah: p('M130 190h270l55 170H75Z'), garis: p('M115 170h270l60 180H55ZM95 230h310M75 290h350M205 170l-25 180M295 170l25 180M250 350v80M170 430h160'), aksen: c(400, 85, 30) + p('M400 35V20M400 150v-15M335 85h15M450 85h15') },
  'equipment/Cable-reel': { merah: r(160, 155, 210, 185), garis: r(105, 85, 40, 300) + r(355, 85, 40, 300) + p('M145 140h210M145 330h210M145 178h210M145 216h210M145 254h210M145 292h210M125 385v45M375 385v45M70 430h360M395 235h55') },
  'equipment/Drone': { merah: r(205, 225, 120, 75), garis: r(190, 205, 120, 75) + p('M190 230l-85-45M310 230l85-45M105 185v-35M395 185v-35M205 280l-40 90h-40M295 280l40 90h40') + '<ellipse cx="105" cy="135" rx="75" ry="16"/><ellipse cx="395" cy="135" rx="75" ry="16"/>' + c(250, 310, 28) },
  'equipment/Satellite-phone': { merah: r(125, 210, 170, 240), garis: r(105, 190, 170, 245) + '<rect x="105" y="50" width="50" height="140" rx="25"/>' + r(137, 222, 106, 60) + [325, 360, 395].map((y) => p(`M140 ${y}h20M180 ${y}h20M220 ${y}h20`)).join(''), aksen: p('M215 130a75 75 0 0 1 60 60M225 80a125 125 0 0 1 105 105M235 30a175 175 0 0 1 145 150') },
  'equipment/Satellite-internet': { merah: `<g transform="rotate(-25 220 190)">${r(105, 135, 250, 140)}</g>`, garis: `<g transform="rotate(-25 220 190)">${r(90, 115, 250, 140) + p('M215 115v140M90 185h250')}</g>` + p('M235 265v130M150 440l85-45 85 45M235 395v45'), aksen: p('M355 95a60 60 0 0 1 35 55M375 45a110 110 0 0 1 65 100') },
  // Terminal internet satelit berpanel datar (Starlink): panel di atas satu tiang, router, dan satelit
  'equipment/Starlink': { merah: '<g transform="rotate(-12 189 224)"><path d="M104 84h170a20 20 0 0 1 20 20v240a20 20 0 0 1-20 20H104a20 20 0 0 1-20-20V104a20 20 0 0 1 20-20Z"/></g>' + p('M345 345h115v65h-115Z'), garis: '<g transform="rotate(-12 175 210)"><path d="M90 70h170a20 20 0 0 1 20 20v240a20 20 0 0 1-20 20H90a20 20 0 0 1-20-20V90a20 20 0 0 1 20-20Z"/></g>' + p('M200 350v90M120 440h160M280 440h65v-45M330 330h115v65h-115ZM355 362h60M395 55h40v40h-40ZM350 63h35v24h-35ZM445 63h35v24h-35ZM385 75h10M435 75h10'), aksen: p('M320 165a50 50 0 0 1 40 40M330 120a95 95 0 0 1 75 75') },
  'equipment/Radio-tower': { merah: p('M250 170l60 160H190Z'), garis: p('M250 165 145 440M250 165l105 275M212 265h76M185 335h130M212 265l103 70M288 265l-103 70M185 335l170 105M315 335 145 440') + c(250, 135, 24), aksen: p('M195 85a75 75 0 0 0 0 100M150 50a130 130 0 0 0 0 170M305 85a75 75 0 0 1 0 100M350 50a130 130 0 0 1 0 170') },
  'equipment/GPS-device': { merah: r(185, 120, 160, 180), garis: '<rect x="130" y="55" width="240" height="390" rx="45"/>' + r(170, 100, 160, 180) + p('M250 255c-38-45-48-58-48-78a48 48 0 0 1 96 0c0 20-10 33-48 78Z') + c(250, 178, 10) + c(250, 360, 35) },
  // Tenda dan sarana lapangan
  'equipment/Platoon-tent': { merah: p('M150 140h230l85 100H240Z'), garis: p('M40 420V230l90-110 90 110v190ZM130 120h240l90 110v190H220M220 230h240M130 270v150M130 270l-35 150M130 270l35 150') + r(265, 285, 55, 55) + r(360, 285, 55, 55) },
  'relief/Family-tent': { merah: p('M165 170h190l95 270H75Z'), garis: p('M45 420 150 150h200l105 270ZM250 150l-75 270M250 150l75 270M250 150v-65M150 150 60 200M350 150l90 50') },
  'equipment/Field-kitchen-unit': { merah: p('M65 205 265 85l200 120v40H65Z'), garis: p('M45 185 250 60l205 125v45H45ZM75 230v215M425 230v215M170 320h160v45a32 32 0 0 1-32 32h-96a32 32 0 0 1-32-32ZM145 320h210M195 397v48M305 397v48M140 445h220M225 300c-12-14 12-24 0-40M275 300c-12-14 12-24 0-40') },
  'equipment/Portable-toilet': { merah: r(185, 145, 160, 300), garis: r(120, 100, 260, 330) + p('M100 100l30-50h240l30 50ZM200 175h100M200 205h100M110 430v25M390 430v25') + r(165, 135, 170, 295) + c(305, 290, 9) },
  'equipment/Folding-table-and-chair': { merah: r(60, 200, 270, 35), garis: r(45, 180, 270, 35) + p('M85 215l185 220M275 215 90 435M365 110l20 195h80M385 305l70 130M455 305l-75 130') },
  // Alat medis lapangan
  'equipment/Spinal-board': { merah: '<rect x="185" y="60" width="160" height="400" rx="60"/>', garis: '<rect x="165" y="45" width="170" height="410" rx="60"/>' + r(210, 85, 80, 55) + p('M165 190h170M165 260h170M165 335h170M195 370v45M305 370v45') },
  'equipment/Neck-collar': { merah: p('M105 200c60 60 260 60 320 0l25 130c-80 85-290 85-370 0Z'), garis: p('M90 175c60 60 260 60 320 0l25 135c-80 85-290 85-370 0ZM90 175c70-65 250-65 320 0M205 270h90v45h-90ZM350 212l18 140') },
  'equipment/Splint': { merah: r(145, 150, 60, 215) + r(320, 150, 60, 215), garis: p('M40 220h90M190 220h115M365 220h60a35 35 0 0 1 0 70h-60M40 290h90M190 290h115M50 165h80M190 165h115M365 165h85v28M50 345h80M190 345h115M365 345h85v-28M50 165v28M50 345v-28') + r(130, 135, 60, 235) + r(305, 135, 60, 235) },
  'equipment/AED': { merah: hati(262, 262, 85), garis: '<rect x="60" y="110" width="380" height="310" rx="35"/>' + p('M180 110V65h140v45M262 205l-38 60h52l-32 60') + hati(250, 250, 85) },
  'equipment/Blood-pressure-monitor': { merah: r(65, 285, 210, 140), garis: c(345, 155, 92) + c(345, 155, 10) + p('M345 155l38-42M275 155h15M400 155h15M345 247v63a55 55 0 0 1-55 55h-30M50 315h210M150 265v-55') + r(50, 265, 210, 140) + '<ellipse cx="150" cy="160" rx="40" ry="52"/>' },
  'equipment/Infrared-thermometer': { merah: p('M165 240h80l-28 200H140Z'), garis: p('M90 90h265v125H235l-30 225H115l25-225H90ZM220 280h50a30 30 0 0 0 30-30v-35M355 115h30v70h-30') + r(130, 120, 110, 60), aksen: p('M410 150h60M405 110l45-25M405 190l45 25') },
  'equipment/Body-bag': { merah: '<rect x="75" y="200" width="380" height="160" rx="75"/>', garis: '<rect x="55" y="180" width="390" height="165" rx="78"/>' + p('M130 262h240M130 180v-40h75v40M295 180v-40h75v40M130 345v40h75v-40M295 345v40h75v-40') },
  // Tujuh prinsip dasar, versi kedua. Versi IFRC tetap dipakai; busur merah menyamakan keduanya sebagai satu seri.
  'principles/Humanity-v2': { merah: orang(264, 164, 36, 297), garis: orang(250, 150, 36, 285) + p(telapak), aksen: busur },
  'principles/Impartiality-v2': { merah: r(215, 385, 100, 60) + r(350, 325, 100, 120), garis: [[115, 430], [250, 370], [385, 310]].map(([x, y]) => c(x, 150, 26) + p(`M${x - 32} ${y}V227a32 32 0 0 1 64 0V${y}Z`) + (y < 430 ? r(x - 50, y, 100, 430 - y) : '')).join('') + p('M45 430h410'), aksen: busur },
  'principles/Neutrality-v2': { merah: orang(264, 229, 38, 442), garis: orang(250, 215, 38, 430) + p('M45 130h120v85h-55l-30 30v-30H45ZM455 130H335v85h55l30 30v-30h35ZM72 172h66M362 172h66'), aksen: busur },
  'principles/Independence-v2': { merah: '<rect x="60" y="230" width="150" height="110" rx="55"/><rect x="320" y="230" width="150" height="110" rx="55"/>', garis: '<rect x="45" y="215" width="150" height="110" rx="55"/><rect x="305" y="215" width="150" height="110" rx="55"/>' + p('M120 270h105M275 270h105'), aksen: busur + p('M250 205v-50M212 215l-28-42M288 215l28-42M250 335v50M212 325l-28 42M288 325l28 42') },
  'principles/Voluntary-service-v2': { merah: hati(284, 352, 40), garis: p('M170 440V330l-70-68a27 27 0 0 1 40-36l30 30V160a25 25 0 0 1 50 0v75M220 235V135a25 25 0 0 1 50 0v100M270 235V150a25 25 0 0 1 50 0v90M320 240v-55a25 25 0 0 1 50 0v255H162') + hati(272, 340, 40), aksen: busur },
  'principles/Unity-v2': { merah: p('M70 248 264 135l192 113Z'), garis: p('M45 230 250 115l205 115ZM85 230v210h330V230') + orang(155, 310, 20, 440) + orang(250, 290, 24, 440) + orang(345, 310, 20, 440), aksen: busur },
  'principles/Universality-v2': { merah: c(264, 357, 92), garis: c(250, 345, 92) + '<ellipse cx="250" cy="345" rx="40" ry="92"/>' + p('M158 345h184') + [-54, 0, 54].map((s) => `<g transform="rotate(${s} 250 345)">${c(250, 158, 20) + p('M212 231a38 38 0 0 1 76 0Z')}</g>`).join(''), aksen: busur },
};

// --- Padat: kanvas 56, bentuk isi satu warna untuk penanda peta, legenda, dan label (gaya go-ifrc/humanitarian)
const garisTebal = (d, w) => `<path d="${d}" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
// Menggeser dan mengecilkan gambar supaya tetap di area 6–50
const muat = (x, y, skala, isi) => `<g transform="translate(${x} ${y}) scale(${skala})">${isi}</g>`;
const padat = {
  // Longsor: gambar dari pemberi tugas
  'humanitarian/landslide': '<g transform="translate(4.2 1.9) scale(.87)">' + p('M4 14v37a1 1 0 0 0 1 1h44.2a1 1 0 0 0 .63-1.77Z') + '<g transform="translate(26 32) rotate(39.3)">' + p('M-9-3.5v-11.5L0-23l9 8v11.5Z') + c(-19, -8, 4.5) + c(17.5, -7.5, 4) + c(16, -18, 2.8) + '</g></g>',
  'humanitarian/tsunami': p('M6 50V30C6 15 17 6 30 6c9 0 16 5 18 13-4-3-10-3-13 0-4 4-3 11 2 14-5 3-9 8-9 17Z') + p('M32 50V41l9-7 9 7v9Z'),
  'humanitarian/coastal-erosion': muat(0.4, 0.4, 0.93, p('M6 50V24h27l-2 6c-7 3-9 8-3 12l-3 8Z') + p('M13 21v-8l8-7 8 7v8Z') + c(39, 28, 3.500) + garisTebal('M34 39q4-5 7.500 0t7.500 0', 5) + garisTebal('M32 48q4.500-5 9 0t9 0', 5)),
  'humanitarian/fallen-tree': muat(2.1, 1.1, 0.97, c(31, 19, 8.500) + c(41, 24, 8) + c(41, 13, 8) + garisTebal('M11 40 32 20', 7) + garisTebal('M11 40 6 33M11 40 8 47M11 40 18 45', 4) + p('M24 50v-9l12-8 12 8v9Z')),
  'humanitarian/drowning': muat(2.3, 1.5, 0.9, c(20, 25, 8.500) + garisTebal('M32 35 41 20', 6) + garisTebal('M41 20 36 10M41 20 43 7M41 20 49 12', 4) + garisTebal('M8 39q5-5 10 0t10 0 10 0 10 0', 5) + garisTebal('M8 48q5-5 10 0t10 0 10 0 10 0', 5)),
  'humanitarian/industrial-accident': muat(1.4, 2.5, 0.95, '<path fill-rule="evenodd" d="M6 50V9h9v22l12-7v7l12-7v7h11v19ZM14 38v6h7v-6ZM28 38v6h7v-6Z"/>' + p('M34 4l2.5 6 6.500-2.500-2.500 6 6 2.500-6 2.500 1 3-5-1.500-2.500 2-2-4.500-6.500 1 3.500-5-3.500-4.500 6.500.5Z')),
  'humanitarian/civil-unrest': c(12, 17, 6) + p('M6 50V34a6 8 0 0 1 12 0v16Z') + c(44, 17, 6) + p('M38 50V34a6 8 0 0 1 12 0v16Z') + p('M31 7 22 30h5l-2 18 9-25h-5l5-16Z'),
  'humanitarian/terror-attack': muat(2.9, 1.6, 0.88, '<path fill-rule="evenodd" d="M28 5l6 8 10-3-1 11 9 5-8 8 5 10-11 1-3 10-8-7-9 6-2-11-11-3 7-9-6-9 11-2 1-11ZM24.500 16l1.5 16h4l1.5-16ZM28 35a3.500 3.500 0 1 0 0 7 3.500 3.500 0 0 0 0-7Z"/>'),
  'humanitarian/sabotage': muat(1.7, 1.7, 0.94, gigiBelah(-1) + gigiBelah(1)),
  // Banjir bandang: air turun dari celah gunung lalu menjadi gelombang
  'humanitarian/flash-flood': muat(1.7, 0.3, 0.94, p('M6 33 20 8l7 11-6 7 5 7Z') + p('M50 33 37 12l-6 8-4 6 6 7Z') + garisTebal('M9 40q4.750-5 9.500 0t9.500 0 9.500 0 9.500 0', 4.5) + garisTebal('M9 48q4.750-5 9.500 0t9.500 0 9.500 0 9.500 0', 4.5)),
  // Likuefaksi: rumah miring yang tenggelam di antara tanah yang mencair
  'humanitarian/liquefaction': '<g transform="rotate(-18 28 22)">' + p('M12 21 28 7l16 14h-4v9H16V21Z') + '</g>' + garisTebal('M9 37.5q4.750-5 9.500 0t9.500 0 9.500 0 9.500 0', 4.5) + c(19, 47.5, 2.5) + c(37, 47.5, 2.5),
  'humanitarian/settlement-fire': '<path fill-rule="evenodd" d="M6 33 28 16l22 17h-5v17H11V33ZM28 26c1 6 7 8 7 14a7 7 0 0 1-14 0c0-3 2-4 3-7 1 1 2 2 2 3 2-3 2.500-6 2-10Z"/>' + p('M14 21c-5-4-4-9 1-14 0 4 5 6 3 11Z') + p('M42 21c5-4 4-9-1-14 0 4-5 6-3 11Z'),
  'humanitarian/transport-accident': [1, -1].map((k) => `<g transform="translate(28 0) scale(${k} 1)"><path fill-rule="evenodd" d="M-22 44V25h11l5 8h4v11h-4a5 5 0 0 1-10 0ZM-18 29v5h7l-3-5Z"/></g>`).join('') + p('M28 5l3 7 7-3-3 7 5 4-12 5-12-5 5-4-3-7 7 3Z'),
  // Kegagalan teknologi: menara pendingin dan tanda bahaya
  'humanitarian/technological-failure': p('M6 50c5-12 5-20 3-30h17c-1 5-1.500 9-.5 13L16 50Z') + garisTebal('M12 13q3-5 6-1t7-2', 4.5) + '<path fill-rule="evenodd" d="M35 22 50 50H20ZM33 31l.8 9h2.400l.8-9ZM35 42a2 2 0 1 0 0 4 2 2 0 0 0 0-4Z"/>',
  // Kontaminasi senjata: bom yang belum meledak, tertancap di tanah
  'humanitarian/weapon-contamination': muat(1.4, 4, 0.92, '<g transform="rotate(25 28 40)">' + p('M20 40V27c0-5 3-9 8-12 5 3 8 7 8 12v13Z') + p('M19 3l9 5 9-5v9l-9 5-9-5Z') + '</g>' + p('M6 43h44v7H6Z')),
};

const tulis = (file, isi) => {
  assert(!/NaN|undefined/.test(isi), `Gambar rusak: ${file}`);
  const url = new URL(file, import.meta.url);
  mkdirSync(new URL('.', url), { recursive: true });
  writeFileSync(url, isi + '\n');
};

for (const [nama, isi] of Object.entries(ui)) {
  tulis(`icon/ui/${nama}.svg`, `<svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true" viewBox="0 0 24 24" fill="currentColor">\n    <g fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round">${isi}</g>\n</svg>`);
}
for (const [nama, isi] of Object.entries(padat)) {
  tulis(`icon/ui/${nama}.svg`, `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 56 56" aria-hidden="true" fill="currentColor">\n    ${isi}\n</svg>`);
}
// Tanpa <style>, jadi aman ditempel langsung ke HTML
const garis = (warna, isi) => (isi ? `\n    <g fill="none" stroke="${warna}" stroke-width="16" stroke-miterlimit="10">${isi}</g>` : '');
const bungkus = (isi) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 500 500">${isi}\n</svg>`;
for (const [kunci, { merah, garis: g, aksen }] of Object.entries(pmi)) {
  const [kategori, nama] = kunci.split('/');
  for (const [folder, warna] of [['black', '#000000'], ['white', '#FFFFFF']]) tulis(`icon/pmi/${kategori}/${folder}/PMI-icons-${folder}_${nama}.svg`, bungkus(garis(warna, g + (aksen ?? ''))));
  tulis(`icon/pmi/${kategori}/colour/PMI-icons-colour_${nama}.svg`, bungkus((merah ? `\n    <g fill="#F5333F">${merah}</g>` : '') + garis('#011E41', g) + garis('#F5333F', aksen)));
}
// Jalur desainer: SVG berwarna hasil ekspor CorelDraw/Illustrator di icon/pmi-masuk/<kategori>/<Nama-Ikon>.svg
const masuk = 'icon/pmi-masuk';
let jumlahMasuk = 0;
for (const kategori of existsSync(masuk) ? readdirSync(masuk) : []) {
  for (const f of readdirSync(`${masuk}/${kategori}`).filter((f) => f.endsWith('.svg'))) {
    const nama = f.slice(0, -4);
    const svg = readFileSync(`${masuk}/${kategori}/${f}`, 'utf8');
    const di = `${masuk}/${kategori}/${f}`;
    assert.ok(/^[A-Za-z0-9-]+$/.test(nama), `${di}: nama file hanya huruf, angka, dan tanda hubung`);
    assert.ok(!pmi[`${kategori}/${nama}`], `${di}: nama sudah dipakai ikon lain`);
    assert.match(svg, /viewBox="0 0 500 500"/, `${di}: kanvas harus 500x500 (viewBox="0 0 500 500")`);
    assert.doesNotMatch(svg, /<(style|image|text|linearGradient|radialGradient|filter|mask)\b|rgb\(|opacity/i, `${di}: jangan memakai <style>, gambar, teks, gradien, filter, atau transparansi; ekspor dengan atribut presentasi`);
    const warna = [...new Set((svg.match(/#[0-9a-f]{3}(?:[0-9a-f]{3})?\b/gi) ?? []).map((w) => w.toUpperCase()))];
    const salah = warna.filter((w) => !['#011E41', '#F5333F'].includes(w));
    assert.ok(!salah.length, `${di}: warna di luar navy #011E41 dan merah #F5333F: ${salah.join(', ')}`);
    tulis(`icon/pmi/${kategori}/colour/PMI-icons-colour_${nama}.svg`, svg);
    for (const [folder, w] of [['black', '#000000'], ['white', '#FFFFFF']]) tulis(`icon/pmi/${kategori}/${folder}/PMI-icons-${folder}_${nama}.svg`, svg.replace(/#011E41|#F5333F/gi, w));
    jumlahMasuk++;
  }
}
console.log(`${Object.keys(ui).length} ikon ui, ${Object.keys(padat).length} ikon padat, ${Object.keys(pmi).length} ikon pmi x 3 warna, ${jumlahMasuk} ikon dari jalur desainer`);
