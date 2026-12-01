// Convert USER-GUIDE.md to a Word file. Handles only the Markdown this guide uses:
// # headings, paragraphs, - and 1. lists (nested by indent), | tables, ---, **bold**, *italic*, `code`, [text](#anchor|url).
// Usage: node tools/md2docx.js USER-GUIDE.md World-Country-Dashboard-User-Guide-v<version>.docx   (needs the "docx" npm package)
const fs = require('fs');
const D = require('docx');
const [, , inPath, outPath] = process.argv;
const lines = fs.readFileSync(inPath, 'utf8').replace(/\r/g, '').split('\n');

const FONT = 'Aptos', HFONT = 'Aptos Display', MONO = 'Consolas';
const PAGE_W = 12240, MARG_LR = 1123, CONTENT_W = PAGE_W - 2 * MARG_LR;
const slug = s => s.toLowerCase().replace(/[^\w\- ]/g, '').trim().replace(/ /g, '-');

// Collect heading anchors so links can be checked.
const anchors = new Set(lines.filter(l => /^#{1,3} /.test(l)).map(l => slug(stripMd(l.replace(/^#+ /, '')))));
function stripMd(s) { return s.replace(/\*\*|\*|`/g, '').replace(/\[([^\]]+)\]\([^)]+\)/g, '$1'); }
const problems = [];

// Inline Markdown -> runs. fmt carries bold/italic down into nested spans.
function inline(s, fmt = {}) {
  const out = [];
  let buf = '';
  const flush = () => { if (buf) out.push(new D.TextRun({ text: buf, bold: fmt.b, italics: fmt.i, font: FONT })); buf = ''; };
  for (let i = 0; i < s.length;) {
    if (s[i] === '`') {
      const j = s.indexOf('`', i + 1);
      if (j > i) { flush(); out.push(new D.TextRun({ text: s.slice(i + 1, j), font: MONO, size: 20, bold: fmt.b, italics: fmt.i })); i = j + 1; continue; }
    }
    if (s.startsWith('**', i)) {
      const j = s.indexOf('**', i + 2);
      if (j > i) { flush(); out.push(...inline(s.slice(i + 2, j), { ...fmt, b: true })); i = j + 2; continue; }
    }
    if (s[i] === '*' && s[i + 1] !== ' ') {
      const j = findClosingStar(s, i + 1);
      if (j > i) { flush(); out.push(...inline(s.slice(i + 1, j), { ...fmt, i: true })); i = j + 1; continue; }
    }
    if (s[i] === '[') {
      const m = /^\[([^\]]+)\]\(([^)]+)\)/.exec(s.slice(i));
      if (m) {
        flush();
        const kids = inline(m[1], fmt).map(r => r); // runs
        const styled = [new D.TextRun({ text: stripMd(m[1]), style: 'Hyperlink', font: FONT, bold: fmt.b, italics: fmt.i })];
        if (m[2].startsWith('#')) {
          const a = m[2].slice(1);
          if (!anchors.has(a)) problems.push(`Link to missing heading: ${m[2]}`);
          out.push(new D.InternalHyperlink({ anchor: bm(a), children: styled }));
        } else {
          out.push(new D.ExternalHyperlink({ link: m[2], children: styled }));
        }
        i += m[0].length; continue;
      }
    }
    buf += s[i++];
  }
  flush();
  return out;
}
// Closing single * that isn't part of ** (so *italic with **bold** inside* still works).
function findClosingStar(s, from) {
  for (let k = from; k < s.length; k++) {
    if (s[k] === '`') { const e = s.indexOf('`', k + 1); if (e > k) { k = e; continue; } }
    if (s.startsWith('**', k)) { const e = s.indexOf('**', k + 2); if (e > k) { k = e + 1; continue; } }
    if (s[k] === '*' && s[k - 1] !== ' ') return k;
  }
  return -1;
}
// Word bookmark names: letters/digits/underscore, start with a letter, max 40 chars.
const bm = a => ('h_' + a.replace(/[^A-Za-z0-9]/g, '_')).slice(0, 40);

const children = [];
let numInstance = 0;
const P = (runs, opts = {}) => new D.Paragraph({ children: runs, spacing: { after: 120 }, ...opts });

let i = 0;
let titleDone = false;
while (i < lines.length) {
  const l = lines[i];
  if (!l.trim()) { i++; continue; }

  // Headings
  const h = /^(#{1,3}) (.*)$/.exec(l);
  if (h) {
    const text = h[2], a = slug(stripMd(text));
    const level = h[1].length;
    const runs = [new D.Bookmark({ id: bm(a), children: inline(text) })];
    if (level === 1 && !titleDone) { children.push(new D.Paragraph({ style: 'Title', children: runs })); titleDone = true; }
    else children.push(new D.Paragraph({ heading: level === 1 || level === 2 ? D.HeadingLevel.HEADING_1 : D.HeadingLevel.HEADING_2, children: runs }));
    i++; continue;
  }

  // Horizontal rule
  if (/^---+$/.test(l.trim())) {
    children.push(new D.Paragraph({ children: [], spacing: { before: 120, after: 120 }, border: { bottom: { style: D.BorderStyle.SINGLE, size: 6, color: 'BFBFBF', space: 1 } } }));
    i++; continue;
  }

  // Tables
  if (l.startsWith('|')) {
    const rows = [];
    while (i < lines.length && lines[i].startsWith('|')) {
      const cells = lines[i].trim().replace(/^\||\|$/g, '').split('|').map(c => c.trim());
      if (!cells.every(c => /^:?-+:?$/.test(c))) rows.push(cells);
      i++;
    }
    const n = rows[0].length;
    // Column widths from text length, with a floor so short columns stay readable.
    const len = Array.from({ length: n }, (_, c) => Math.max(...rows.map(r => Math.min(stripMd(r[c] || '').length, 90))));
    const w = len.map(x => Math.max(x, 8));
    const tot = w.reduce((a, b) => a + b, 0);
    const widths = w.map(x => Math.floor(CONTENT_W * x / tot));
    widths[n - 1] += CONTENT_W - widths.reduce((a, b) => a + b, 0);
    const border = { style: D.BorderStyle.SINGLE, size: 4, color: 'BFBFBF' };
    children.push(new D.Table({
      width: { size: CONTENT_W, type: D.WidthType.DXA }, columnWidths: widths,
      rows: rows.map((r, ri) => new D.TableRow({
        tableHeader: ri === 0, cantSplit: true,
        children: r.map((c, ci) => new D.TableCell({
          width: { size: widths[ci], type: D.WidthType.DXA },
          borders: { top: border, bottom: border, left: border, right: border },
          shading: ri === 0 ? { type: D.ShadingType.CLEAR, color: 'auto', fill: 'E8EEF4' } : undefined,
          margins: { top: 60, bottom: 60, left: 100, right: 100 },
          children: [new D.Paragraph({ children: inline(c, ri === 0 ? { b: true } : {}), spacing: { after: 0 } })],
        })),
      })),
    }));
    children.push(new D.Paragraph({ children: [], spacing: { after: 60 } }));
    continue;
  }

  // Lists: a run of lines starting with - or N. at any indent, plus indented continuation paragraphs.
  if (/^\s*(- |\d+\. )/.test(l)) {
    const instance = ++numInstance;
    const stack = []; // indents of the open list levels
    let lastLevel = 0, lastContentIndent = 0;
    while (i < lines.length) {
      const x = lines[i];
      if (!x.trim()) {
        // A blank line ends the list unless the next line is still part of it.
        const nx = lines[i + 1] || '';
        if (/^\s*(- |\d+\. )/.test(nx) || (/^\s+\S/.test(nx) && !/^\s*\|/.test(nx))) { i++; continue; }
        break;
      }
      const m = /^(\s*)(- |(\d+)\. )(.*)$/.exec(x);
      if (m) {
        const ind = m[1].length;
        while (stack.length && stack[stack.length - 1] > ind) stack.pop();
        if (!stack.length || stack[stack.length - 1] < ind) stack.push(ind);
        const level = stack.length - 1;
        const numbered = !!m[3];
        children.push(new D.Paragraph({
          numbering: { reference: numbered ? 'num' : 'bul', level, instance },
          children: inline(m[4]), spacing: { after: 60 },
        }));
        lastLevel = level; lastContentIndent = ind + m[2].length;
        i++;
      } else if (/^\s+\S/.test(x)) {
        // Continuation paragraph inside a list item: indent to match the item's text.
        children.push(new D.Paragraph({ children: inline(x.trim()), indent: { left: 720 * (lastLevel + 1) }, spacing: { before: 60, after: 60 } }));
        i++;
      } else break;
    }
    children.push(new D.Paragraph({ children: [], spacing: { after: 0 } }));
    continue;
  }

  // Ordinary paragraph: join following non-structural lines.
  const parts = [l.trim()];
  i++;
  while (i < lines.length && lines[i].trim() && !/^(#|\||---|\s*(- |\d+\. ))/.test(lines[i])) parts.push(lines[i++].trim());
  children.push(P(inline(parts.join(' '))));
}

// Numbering: bullets and numbers, three levels each.
const lvl = (fmt, text, k) => ({ level: k, format: fmt, text, alignment: D.AlignmentType.LEFT,
  style: { paragraph: { indent: { left: 720 * (k + 1) - 360 + 360, hanging: 360 } } } });
const bulletChars = ['•', '◦', '▪'];
const doc = new D.Document({
  creator: 'World Country Dashboard project',
  title: 'World Country Dashboard: User Guide',
  styles: {
    default: { document: { run: { font: FONT, size: 22 } } },
    paragraphStyles: [
      { id: 'Title', name: 'Title', basedOn: 'Normal', next: 'Normal', run: { font: HFONT, size: 48, bold: true, color: '1F3864' }, paragraph: { spacing: { before: 0, after: 200 }, keepNext: true } },
      { id: 'Heading1', name: 'Heading 1', basedOn: 'Normal', next: 'Normal', quickFormat: true, run: { font: HFONT, size: 32, bold: true, color: '1F3864' }, paragraph: { spacing: { before: 320, after: 120 }, keepNext: true, outlineLevel: 0 } },
      { id: 'Heading2', name: 'Heading 2', basedOn: 'Normal', next: 'Normal', quickFormat: true, run: { font: HFONT, size: 26, bold: true, color: '2F5496' }, paragraph: { spacing: { before: 240, after: 80 }, keepNext: true, outlineLevel: 1 } },
    ],
  },
  numbering: { config: [
    { reference: 'bul', levels: [0, 1, 2].map(k => lvl(D.LevelFormat.BULLET, bulletChars[k], k)) },
    { reference: 'num', levels: [lvl(D.LevelFormat.DECIMAL, '%1.', 0), lvl(D.LevelFormat.BULLET, bulletChars[1], 1), lvl(D.LevelFormat.BULLET, bulletChars[2], 2)] },
  ] },
  sections: [{
    properties: { page: { size: { width: PAGE_W, height: 15840 }, margin: { top: 1008, bottom: 1008, left: MARG_LR, right: MARG_LR, header: 432, footer: 432 } } },
    footers: { default: new D.Footer({ children: [new D.Paragraph({ alignment: D.AlignmentType.CENTER, children: [
      new D.TextRun({ text: 'World Country Dashboard: User Guide  ·  page ', size: 18, color: '808080' }),
      new D.TextRun({ children: [D.PageNumber.CURRENT], size: 18, color: '808080' }),
    ] })] }) },
    children,
  }],
});
D.Packer.toBuffer(doc).then(b => {
  fs.writeFileSync(outPath, b);
  console.log(`Wrote ${outPath} (${b.length} bytes, ${children.length} blocks)`);
  if (problems.length) console.log('PROBLEMS:\n' + problems.join('\n'));
});
