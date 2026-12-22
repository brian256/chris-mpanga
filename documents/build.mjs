// Builds the blank templates and the watermarked samples:
//   node documents/build.mjs
// Needs Playwright with Chromium and pdftoppm (Poppler).
// The sample PDFs land in documents/out/, which git ignores. The site gets
// pictures of their pages, so it never offers a file to download.
import { execFileSync } from 'node:child_process';
import { mkdirSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import { acceptance, agreement, workOrder } from './documents.mjs';

const { chromium } = createRequire(import.meta.url)('playwright');
const root = fileURLToPath(new URL('..', import.meta.url));
const out = `${root}documents/out/`;
const site = `${root}site/samples/`;

const escape = (text) => text.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const rich = (text) => escape(text).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');

const toMarkdown = (doc) => {
  const row = (cells) => `| ${cells.join(' | ')} |`;
  const table = (head, rows) => [row(head), row(head.map(() => '---')), ...rows.map(row)].join('\n');
  let n = 0;
  const block = (b) =>
    ({
      heading: () => `## ${++n}. ${b.text}`,
      text: () => b.text,
      notice: () => `> **${b.text}**`,
      list: () => b.items.map((item) => `- ${item}`).join('\n'),
      facts: () => table(['', ''], b.rows),
      grid: () => table(b.head, b.rows),
    })[b.type]();
  return [
    `# ${doc.title}`,
    '<!-- Built from documents/documents.mjs. Change the wording there. -->',
    '> **Draft for review.** This is a working template, not legal advice. A Ugandan\n> advocate must review it before anyone signs. Do not commit completed copies to\n> this public repository.',
    doc.purpose,
    doc.refs.map(([label, value]) => `**${label}:** ${value}`).join('  '),
    ...doc.blocks.map(block),
  ].join('\n\n') + '\n';
};

const toHtml = (doc) => {
  const cells = (tag, list) => list.map((c) => `<${tag}>${rich(c)}</${tag}>`).join('');
  let n = 0;
  const block = (b) =>
    ({
      heading: () => `<h2>${++n}. ${rich(b.text)}</h2>`,
      text: () => `<p>${rich(b.text)}</p>`,
      notice: () => `<p class="notice">${rich(b.text)}</p>`,
      list: () => `<ul>${b.items.map((i) => `<li>${rich(i)}</li>`).join('')}</ul>`,
      facts: () => `<table class="facts">${b.rows.map(([k, v]) => `<tr><th>${rich(k)}</th><td>${rich(v)}</td></tr>`).join('')}</table>`,
      grid: () => `<table class="grid"><tr>${cells('th', b.head)}</tr>${b.rows.map((r) => `<tr>${cells('td', r)}</tr>`).join('')}</table>`,
    })[b.type]();
  return `<!doctype html><html lang="en"><meta charset="utf-8"><title>Sample ${doc.title}</title>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Figtree:wght@400;600;700;800&family=Young+Serif&display=block">
<style>
  @page{size:A4;margin:13mm 17mm 16mm}
  *{box-sizing:border-box}
  body{margin:0;color:#43182F;font:10pt/1.42 Figtree,'Segoe UI',sans-serif;-webkit-print-color-adjust:exact}
  .top{display:flex;justify-content:space-between;align-items:flex-end;gap:10mm;padding-bottom:5mm;border-bottom:1.2mm solid #A33A1C}
  h1{margin:0;font:400 28pt/1.05 'Young Serif',Georgia,serif}
  .from{font:400 13pt/1.2 'Young Serif',Georgia,serif;text-align:right}
  .from small{display:block;font:9pt/1.4 Figtree,sans-serif}
  .refs{display:flex;gap:10mm;margin:4mm 0 0}
  .refs strong{display:block;font-size:9pt}
  h2{margin:4.4mm 0 1.4mm;font:400 14pt/1.2 'Young Serif',Georgia,serif;break-after:avoid}
  p{margin:0 0 2mm} ul{margin:0 0 2mm;padding-left:5mm} li{margin-bottom:1mm}
  p,li,tr{break-inside:avoid}
  table{width:100%;border-collapse:collapse;margin:0 0 3mm}
  th,td{padding:1.35mm 2.5mm;text-align:left;vertical-align:top;border-bottom:.25mm solid #D9BFC9}
  .facts th{width:46mm;font-weight:700;padding-left:0}
  .grid tr:first-child th{background:#FCE3D0;font-weight:700;border:0}
  .notice{margin:3mm 0;padding:3mm 4mm;border:.5mm solid #A33A1C;font-weight:600}
  .notice,p:has(+ .notice){break-after:avoid}
  .grid{break-inside:avoid}
  .mark{position:fixed;inset:0;display:grid;place-items:center;pointer-events:none}
  .mark div{transform:rotate(-52deg);text-align:center;color:#A33A1C;opacity:.17;font:800 118pt/.9 Figtree,sans-serif;white-space:nowrap}
  .mark span{display:block;font-size:21pt;line-height:1.6}
</style>
<div class="mark"><div>SAMPLE<span>Sample only. Not an agreement. Not for signing.</span></div></div>
<div class="top"><div><h1>${doc.title}</h1><p style="margin:2mm 0 0">${doc.purpose}</p></div><div class="from">Chris Mpanga<small>+256 775 887 644<br>chrisinkla@gmail.com</small></div></div>
<div class="refs">${doc.refs.map(([k, v]) => `<div><strong>${k}</strong>${rich(v)}</div>`).join('')}</div>
${doc.blocks.map(block).join('\n')}</html>`;
};

const footer = (title) => `<div style="width:100%;margin:0 17mm;display:flex;justify-content:space-between;font:8pt sans-serif;color:#A33A1C">
<b>SAMPLE ${title.toUpperCase()}. All names and figures are made up. Draft wording, not yet reviewed by an advocate.</b>
<span><span class="pageNumber"></span> of <span class="totalPages"></span></span></div>`;

mkdirSync(out, { recursive: true });
mkdirSync(site, { recursive: true });
readdirSync(site).filter((f) => f.endsWith('.jpg')).forEach((f) => rmSync(site + f));

const browser = await chromium.launch();
const pages = {};
for (const make of [workOrder, agreement]) {
  const blank = make((sample, empty) => empty);
  writeFileSync(`${root}templates/${blank.template}`, toMarkdown(blank));

  const doc = make((sample) => sample);
  const pdf = `${out}sample-${doc.file}.pdf`;
  const tab = await browser.newPage();
  await tab.setContent(toHtml(doc), { waitUntil: 'networkidle' });
  await tab.pdf({ path: pdf, preferCSSPageSize: true, printBackground: true, displayHeaderFooter: true, headerTemplate: '<span></span>', footerTemplate: footer(doc.title) });
  await tab.close();

  execFileSync('pdftoppm', ['-r', '150', '-jpeg', '-jpegopt', 'quality=78', pdf, `${site}${doc.file}`]);
  pages[doc.file] = readdirSync(site).filter((f) => f.startsWith(`${doc.file}-`) && f.endsWith('.jpg')).sort();
  console.log(doc.file, pages[doc.file].length, 'pages');
}
await browser.close();

// The same wording as plain HTML, so screen readers get more than pictures.
const spoken = (doc) => {
  const say = (b) =>
    ({
      heading: () => `<h3>${rich(b.text)}</h3>`,
      text: () => `<p>${rich(b.text)}</p>`,
      notice: () => `<p>${rich(b.text)}</p>`,
      list: () => `<ul>${b.items.map((i) => `<li>${rich(i)}</li>`).join('')}</ul>`,
      facts: () => `<ul>${b.rows.map((r) => `<li>${rich(r.join(': '))}</li>`).join('')}</ul>`,
      grid: () => `<ul>${b.rows.map((r) => `<li>${rich(r.filter(Boolean).join(': '))}</li>`).join('')}</ul>`,
    })[b.type]();
  return doc.blocks.map(say).join('');
};
const data = Object.fromEntries([workOrder, agreement].map((make) => {
  const doc = make((sample) => sample);
  return [doc.file, { title: doc.title, pages: pages[doc.file], text: spoken(doc) }];
}));
writeFileSync(`${root}site/approve/wording.js`, `// Built by documents/build.mjs.\nconst ACCEPTANCE = ${JSON.stringify(acceptance, null, 2)};\n`);
writeFileSync(`${site}pages.js`, `// Built by documents/build.mjs.\nconst SAMPLES = ${JSON.stringify(data, null, 1)};\n`);
