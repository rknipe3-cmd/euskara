// How much of each lesson's dialogue and reading reuses earlier vocabulary?
// Run from the repository root:  node tools/check_recycling.mjs
// Aim for at least a third of each new lesson's words to come from earlier weeks.
import fs from 'node:fs';
import vm from 'node:vm';

const src = ['data_course.js', 'data_drills.js', 'data_parse.js', 'data_sayings.js'].map(f => fs.readFileSync('src/' + f, 'utf8')).join('\n');
const ctx = {}; vm.createContext(ctx); vm.runInContext(src.replace(/^const /gm, 'var '), ctx);
const { LESSONS } = ctx;
const words = s => String(s).toLowerCase().normalize('NFC').replace(/[^\p{L}\s'-]/gu, ' ').split(/\s+/).filter(w => w.length > 1);

const known = new Set();
for (const L of [...LESSONS].sort((a, b) => a.w - b.w)) {
  const text = [...L.dialogue.lines.map(l => l.eu), ...L.reading.eu].flatMap(words);
  const reused = text.filter(w => known.has(w));
  const pct = text.length ? Math.round(reused.length / text.length * 100) : 0;
  console.log(`Week ${L.w}: ${pct}% of ${text.length} words come from earlier weeks${L.w === 1 ? ' (first week)' : ''}`);
  L.vocab.forEach(c => words(c.f).forEach(w => known.add(w)));
  text.forEach(w => known.add(w));
}
