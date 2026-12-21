// Lists every Basque phrase the app can speak and writes them to phrases.json.
// Run from the repository root after editing content:  node tools/extract_phrases.mjs
// Then record new phrases with:  python3 tools/generate_audio.py
import fs from 'node:fs';
import vm from 'node:vm';

const src = ['data_course.js', 'data_drills.js', 'data_parse.js', 'data_sayings.js'].map(f => fs.readFileSync('src/' + f, 'utf8')).join('\n');
const ctx = {};
vm.createContext(ctx);
vm.runInContext(src.replace(/^const /gm, 'var '), ctx);
const { LESSONS, CLASSIFY, DIALOGUE_VOICES, DEFAULT_VOICE, SAYINGS, ROOTS, PATTERN_TABLES } = ctx;

const set = new Set();
const norm = t => String(t ?? '').normalize('NFC').replace(/\s+/g, ' ').trim();
const add = t => { const k = norm(t); if (k) set.add(k); };
const firstCellSpeakable = c => c && /[a-z]{2}/i.test(c) && !c.includes('|') && !c.trim().startsWith('-');

for (const L of LESSONS) {
  L.vocab.forEach(c => add(c.f));
  L.dialogue.lines.forEach(l => { const v = DIALOGUE_VOICES[l.s]; add(v && v !== DEFAULT_VOICE ? '@' + v + '|' + l.eu : l.eu); });
  L.reading.eu.forEach(add);
  L.speaking.questions.forEach(q => { add(q.eu); add(q.model); });
  if (L.speaking.story) add(L.speaking.story.model);
  add(L.writing.model);
  L.grammar.sections.forEach(s => s.rows.slice(1).forEach(r => { if (firstCellSpeakable(r[0])) add(r[0]); }));
}
CLASSIFY.forEach(c => add(c.eu));
[...SAYINGS, ...ROOTS].forEach(c => add(c.f));

const list = [...set].sort((a, b) => a.localeCompare(b, 'eu'));
fs.writeFileSync('phrases.json', JSON.stringify(list, null, 1) + '\n');
console.log(`Wrote ${list.length} phrases to phrases.json`);
