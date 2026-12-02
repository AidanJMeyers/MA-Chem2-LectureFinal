// Validate a chapter module or a practice-final module without the browser.
//   node scripts/check_data.mjs src/chapters/ch14_kinetics.jsx
//   node scripts/check_data.mjs src/data/examA.js
// Bundles the file with esbuild (React external), imports it, and checks the
// data contract the components expect. Exit code 1 on any error.
import { buildSync } from 'esbuild';
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL, fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const file = process.argv[2];
if (!file) { console.error('usage: node scripts/check_data.mjs <file>'); process.exit(2); }
const abs = path.resolve(ROOT, file);
const out = path.join(ROOT, 'node_modules', '.check', path.basename(file).replace(/\.\w+$/, '') + '.mjs');
fs.mkdirSync(path.dirname(out), { recursive: true });

try {
  buildSync({
    entryPoints: [abs], bundle: true, outfile: out, format: 'esm', platform: 'node',
    jsx: 'automatic', loader: { '.js': 'jsx', '.jsx': 'jsx' },
    external: ['react', 'react/jsx-runtime', 'react-dom'],
    define: { 'import.meta.env.BASE_URL': '"/"' }, logLevel: 'silent'
  });
} catch (e) {
  console.error('SYNTAX / BUNDLE ERROR');
  for (const m of e.errors || []) console.error(`  ${m.location ? m.location.file + ':' + m.location.line + ':' + m.location.column : ''} ${m.text}`);
  process.exit(1);
}

const mod = await import(pathToFileURL(out).href + '?t=' + Date.now());
const errors = [];
const warn = [];
const TYPES = new Set(['mcq', 'diagram', 'tf', 'math', 'fillblank', 'short', 'essay']);

function checkQ(q, where) {
  const t = q.type || 'mcq';
  if (!TYPES.has(t)) errors.push(`${where}: unknown type ${t}`);
  if (!q.q || typeof q.q !== 'string') errors.push(`${where}: missing q text`);
  if (!q.explanation && !['short', 'essay'].includes(t)) errors.push(`${where}: missing explanation`);
  if (!['E', 'M', 'H'].includes(q.difficulty)) warn.push(`${where}: difficulty should be E/M/H`);
  if (t === 'mcq' || t === 'diagram') {
    if (!Array.isArray(q.choices) || q.choices.length < 2) errors.push(`${where}: choices missing`);
    else if (!Number.isInteger(q.correct) || q.correct < 0 || q.correct >= q.choices.length) errors.push(`${where}: correct index ${q.correct} out of range`);
    else if (new Set(q.choices.map(String)).size !== q.choices.length) warn.push(`${where}: duplicate choices`);
  }
  if (t === 'tf' && ![0, 1].includes(q.correct)) errors.push(`${where}: tf correct must be 0 (True) or 1 (False)`);
  if (t === 'fillblank' && !(Array.isArray(q.correct) || typeof q.correct === 'string')) errors.push(`${where}: fillblank correct must be string or array`);
  if (t === 'math' && (typeof q.correct !== 'number' || Number.isNaN(q.correct))) errors.push(`${where}: math correct must be a number`);
  if ((t === 'short' || t === 'essay') && (!q.answer || !Array.isArray(q.keyPoints) || !q.keyPoints.length)) errors.push(`${where}: short/essay need answer + keyPoints[]`);
}

function imgExists(src, where) {
  const p = path.join(ROOT, 'public', 'images', src);
  if (!fs.existsSync(p)) errors.push(`${where}: image not found public/images/${src}`);
}

const d = mod.default;
const counts = {};
if (d && Array.isArray(d.blocks)) {
  // chapter module
  for (const k of ['id', 'label', 'title', 'subtitle', 'objective']) if (d[k] === undefined) errors.push(`chapter.${k} missing`);
  const ids = new Set();
  d.blocks.forEach((b, i) => {
    const w = `block[${i}] ${b.id}`;
    if (!b.id || !b.title || !b.content) errors.push(`${w}: id/title/content required`);
    if (ids.has(b.id)) errors.push(`${w}: duplicate id`); ids.add(b.id);
    if (!b.images || !b.images.length) warn.push(`${w}: no anchor image`);
    (b.images || []).forEach((im, j) => { if (!im.src || !im.alt) errors.push(`${w} img[${j}]: src/alt required`); else imgExists(im.src, `${w} img[${j}]`); });
  });
  const kr = d.keyReview || {};
  for (const k of ['vocab', 'laws', 'methods', 'mnemonics']) if (!Array.isArray(kr[k]) || !kr[k].length) errors.push(`keyReview.${k} missing/empty`);
  (kr.mnemonics || []).forEach((m, i) => { if (!m.name || !m.mnemonic) errors.push(`mnemonic[${i}]: name + mnemonic required`); });
  if (!Array.isArray(d.questions) || !d.questions.length) errors.push('questions missing');
  (d.questions || []).forEach((q, i) => { checkQ(q, `Q${i + 1}`); counts[q.type || 'mcq'] = (counts[q.type || 'mcq'] || 0) + 1; });
  const src = {};
  (d.questions || []).forEach((q) => { const s = (q.source || 'new').replace(/\s*·.*$/, ''); src[s] = (src[s] || 0) + 1; });
  console.log(`chapter ${d.id} "${d.title}": ${d.blocks.length} blocks, ${d.questions.length} questions`, counts);
  console.log('  by source:', src);
  console.log(`  keyReview: ${kr.vocab?.length} vocab, ${kr.laws?.length} laws, ${kr.methods?.length} methods, ${kr.mnemonics?.length} mnemonics, ${kr.diagrams?.length || 0} diagrams`);
} else if (Array.isArray(mod.exam)) {
  if (!mod.examConfig) errors.push('examConfig missing');
  mod.exam.forEach((q, i) => {
    checkQ(q, `exam Q${i + 1}`);
    if (!q.section) errors.push(`exam Q${i + 1}: section missing`);
    if (!q.chapter) errors.push(`exam Q${i + 1}: chapter missing`);
    counts[q.type || 'mcq'] = (counts[q.type || 'mcq'] || 0) + 1;
  });
  const by = {};
  mod.exam.forEach((q) => { by[q.chapter] = (by[q.chapter] || 0) + 1; });
  console.log(`exam "${mod.examConfig?.title}": ${mod.exam.length} questions`, counts);
  console.log('  by chapter:', by);
} else {
  errors.push('module exports neither a chapter (default with blocks) nor exam/examConfig');
}

for (const w of warn) console.log('WARN  ' + w);
for (const e of errors) console.log('ERROR ' + e);
console.log(errors.length ? `FAIL (${errors.length} errors)` : 'OK');
process.exit(errors.length ? 1 : 0);
