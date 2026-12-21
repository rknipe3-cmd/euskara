// ══ LANGUAGE (English / Spanish) ══════════════════════════════════════════════
let LANG = (() => { try { return localStorage.getItem('eu_lang') || ((navigator.language || '').startsWith('es') ? 'es' : 'en'); } catch (e) { return 'en'; } })();
function L(s) {
  if (s == null) return '';
  s = String(s);
  const i = s.indexOf('|');
  if (i < 0) return s;
  return LANG === 'es' ? s.slice(i + 1) : s.slice(0, i);
}
const UI = {
  course:'Course|Curso', blitz:'Blitz|Blitz', cards:'Cards|Fichas', tables:'Tables|Tablas',
  sub:'Basque study tool|Herramienta para aprender euskera',
  weekOf:'Week {w} of {n}|Semana {w} de {n}', phase:'Phase|Fase', here:'you\'re here|estás aquí',
  dayHead:'Day {n} · week {w}, day {d}|Día {n} · semana {w}, día {d}', dayDone:'✓ Day {n} done|✓ Día {n} hecho', undo:'↶ undo|↶ deshacer', doneToast:'Day {n} done. Oso ondo!|Día {n} hecho. Oso ondo!',
  onSched:'on schedule|al día', ahead:'{n} days ahead|{n} días por delante', behind:'{n} days behind schedule|{n} días de retraso', dayOfN:'Day {n} of {t}|Día {n} de {t}',
  startsMon:'Week 1 starts Monday {d}. You can start the Blitz now.|La semana 1 empieza el lunes {d}. Puedes empezar el Blitz ya.',
  today:'Today|Hoy', blitzLine:'your daily vocabulary and drills|tu vocabulario y ejercicios diarios',
  listen:'Listening or speaking|Escuchar o hablar', weekPlan:'Week plan|Plan semanal',
  comingSoon:'Coming soon|Próximamente', comingTxt:'This lesson will be added as you get closer to it. Keep your daily Blitz going.|Esta lección se añadirá cuando te acerques a ella. Sigue con tu Blitz diario.',
  grammar:'Grammar|Gramática', vocab:'Vocabulary|Vocabulario', wordsN:'{n} words and phrases|{n} palabras y frases',
  studyCards:'Study in Cards|Estudiar en Fichas', inBlitz:'These words are also in your Blitz queue.|Estas palabras también están en tu Blitz.',
  dialogue:'Dialogue|Diálogo', playAll:'Play all|Reproducir todo', showT:'Show text|Mostrar texto', hideT:'Hide text|Ocultar texto', transl:'Translation|Traducción',
  listenFirst:'Listen first without the text. Answer the questions, then listen again reading along. Tap 🔍 on a line to see it word by word.|Escucha primero sin el texto. Responde y vuelve a escuchar leyendo. Toca 🔍 en una línea para verla palabra por palabra.',
  questions:'Questions|Preguntas', reading:'Reading|Lectura', note:'Note|Nota', writing:'Writing|Escritura', include:'Include|Incluye',
  checkFinish:'Check before you finish|Revisa antes de terminar', writeHere:'Write your answer here…|Escribe aquí tu respuesta…', words:'words|palabras',
  showModel:'Show model answer|Ver respuesta modelo', hideModel:'Hide model answer|Ocultar respuesta modelo', model:'model answer|respuesta modelo',
  speaking:'Speaking|Expresión oral', story:'Tell the story aloud, one or two sentences per picture.|Cuenta la historia en voz alta, una o dos frases por imagen.',
  showStory:'Show model story|Ver historia modelo', hideStory:'Hide model story|Ocultar historia modelo',
  quiz:'Review quiz|Test de repaso', qN:'{n} questions|{n} preguntas', retry:'retry|repetir',
  unreviewed:'Lesson content not yet checked by a native speaker.|Contenido aún no revisado por un hablante nativo.',
  theCourse:'The course|El curso',
  bootcamp:'Bootcamp · day {d} of {n}|Bootcamp · día {d} de {n}', dailyBlitz:'Daily Blitz|Blitz diario',
  cardsToday:'cards today · {r} review · {n} new|tarjetas hoy · {r} repaso · {n} nuevas', start:'Start Blitz|Empezar Blitz', allDone:'All done for today ✓|Todo hecho por hoy ✓',
  streak:'day streak|días seguidos', known:'words known|palabras sabidas', rotation:'in rotation|en rotación', target:'Towards A1 ({n} words)|Hacia el A1 ({n} palabras)',
  timer:'Timer|Temporizador', on:'on|sí', off:'off|no', more10:'+10 new words|+10 palabras nuevas',
  endsDrill:'Endings drill|Terminaciones', clsDrill:'Classify drill|Clasificar', parseDrill:'Parsing drill|Análisis',
  srsInfo:'Words you get right come back after 1, 3, 7, 14 and 30 days. Anything you miss comes back tomorrow. A word counts as <b>known</b> once it reaches the 7-day step.|Las palabras que aciertas vuelven a los 1, 3, 7, 14 y 30 días. Las que fallas vuelven mañana. Una palabra cuenta como <b>sabida</b> al llegar al paso de 7 días.',
  bootInfo:'<b>Bootcamp:</b> {a} new words a day for the first two weeks, then {b}.|<b>Bootcamp:</b> {a} palabras nuevas al día las dos primeras semanas, después {b}.',
  newWord:'New word|Palabra nueva', newEnd:'New ending|Terminación nueva', gotIt:'Got it →|Entendido →', next:'Next →|Siguiente →',
  whatMean:'What does it mean?|¿Qué significa?', listenMean:'Listen · what does it mean?|Escucha · ¿qué significa?', sayEu:'Say it in Basque|Dilo en euskera',
  applyEnd:'Add the ending|Añade la terminación', typeEu:'Type the Basque…|Escribe en euskera…', check:'Check|Comprobar',
  catAux:'naiz or dut?|¿naiz o dut?', catErg:'Does the subject take -k?|¿El sujeto lleva -k?', catCase:'Which ending?|¿Qué terminación?',
  parseQ:'What does the ending mark?|¿Qué marca la terminación?',
  done:'Blitz done|Blitz terminado', drillDone:'{d} done|{d} terminado', right:'right|bien', toReview:'to review|a repasar', min:'min|min', newN:'new words|palabras nuevas', back:'Back|Volver', stillDue:'still due|pendientes',
  progress:'Your progress|Tu progreso', backupTxt:'Progress is saved on this phone. Save a backup now and then (to Google Drive, email or Files) so you can restore it if you clear the browser or change phone.|El progreso se guarda en este móvil. Haz una copia de vez en cuando (en Google Drive, correo o Archivos) para recuperarla si borras el navegador o cambias de móvil.',
  backupDue:'<b>Time for a backup.</b> |<b>Toca hacer una copia.</b> ', lastBackup:'Last backup: {d}.|Última copia: {d}.', save:'💾 Save backup|💾 Guardar copia', restore:'📂 Restore|📂 Recuperar',
  restoreQ:'Replace your current progress with the backup from {d} ({n} items)?|¿Sustituir tu progreso actual por la copia del {d} ({n} elementos)?', restoreYes:'Yes, restore|Sí, recuperar',
  saved:'Backup saved|Copia guardada', restored:'Progress restored|Progreso recuperado', badFile:'That file isn\'t a backup from this app|Ese archivo no es una copia de esta app',
  deck:'Deck|Baraja', tapReveal:'tap to reveal|toca para ver', prev:'← Prev|← Anterior', shuffleL:'⟳ Shuffle|⟳ Mezclar', dirEu:'EU → {l}|EU → {l}', dirL:'{l} → EU|{l} → EU',
  tablesIntro:'Every grammar table from the lessons, in one place.|Todas las tablas de gramática de las lecciones, juntas.',
  endingsKey:'What the endings mark|Qué marcan las terminaciones',
  noAudio:'No recording for this one yet.|Aún no hay grabación para esto.', noAudioDlg:'Dialogue audio isn\'t recorded yet.|El audio del diálogo aún no está grabado.',
  week:'Week|Semana', wordByWord:'Word by word|Palabra por palabra',
  sayings:'Sayings and patterns|Refranes y patrones', sayingsSub:'Proverbs, surnames, word-building|Refranes, apellidos, formación de palabras',
  sayingsIntro:'Proverbs, famous lines and word patterns. Tap 🔍 for a breakdown. These are also in your Blitz and in Cards.|Refranes, frases célebres y patrones. Toca 🔍 para ver el análisis. También están en tu Blitz y en Fichas.',
  rootsHead:'Surnames and place names are vocabulary|Los apellidos y topónimos son vocabulario', sayDeck:'Sayings|Refranes', rootsDeck:'Roots|Raíces',
  useIt:'<strong>Use it:</strong> also write three sentences of your own using these earlier words. Producing words is what makes them stick.|<strong>Úsalas:</strong> escribe también tres frases tuyas con estas palabras anteriores. Producirlas es lo que hace que se queden.',
  otherWords:'⟳ other words|⟳ otras palabras',
};
function t(k, vars) {
  let s = L(UI[k] || k);
  if (vars) Object.keys(vars).forEach(v => { s = s.split('{' + v + '}').join(vars[v]); });
  return s;
}
function setLang(l) {
  LANG = l; try { localStorage.setItem('eu_lang', l); } catch (e) {}
  document.documentElement.lang = l;
  renderAll();
}

// ══ HELPERS ═══════════════════════════════════════════════════════════════════
function todayStr(d) {
  d = d || new Date();
  return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
}
function parseDay(s) { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); }
function addDays(s, n) { const d = parseDay(s); d.setDate(d.getDate() + n); return todayStr(d); }
function daysBetween(a, b) { return Math.round((parseDay(b) - parseDay(a)) / 86400000); }
function fmtDay(s) { return parseDay(s).toLocaleDateString(LANG === 'es' ? 'es-ES' : 'en-GB', {day: 'numeric', month: 'short'}); }
function store(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
function load(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } }
function escH(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
function shuffle(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
function normAns(s) { return String(s).replace(/[’‘`´]/g, "'").toLowerCase().normalize('NFC').replace(/[.,!?¿¡;:]/g, '').replace(/\s+/g, ' ').trim(); }
function stripAcc(s) { return s.normalize('NFD').replace(/[\u0300-\u036f]/g, ''); }
function toastMsg(msg) {
  let el = document.getElementById('toast');
  if (!el) { el = document.createElement('div'); el.id = 'toast'; el.className = 'toast'; document.body.appendChild(el); }
  el.textContent = msg; el.style.display = 'block';
  clearTimeout(el._h); el._h = setTimeout(() => { el.style.display = 'none'; }, 2600);
}

// ══ AUDIO ═════════════════════════════════════════════════════════════════════
// Clips live in audio/, listed in audio/manifest.json (made by tools/generate_audio.py).
// Text may carry a voice prefix '@antton|Kaixo'; the whole string is the key.
let AUDIO_MANIFEST = null, _manifestLoad = null, _currentAudio = null, _euVoice = null;
function normText(t) { return String(t ?? '').normalize('NFC').replace(/\s+/g, ' ').trim(); }
function audioKey(t) {
  const bytes = new TextEncoder().encode(normText(t));
  let h = 0x811c9dc5;
  for (const b of bytes) { h ^= b; h = Math.imul(h, 0x01000193) >>> 0; }
  return h.toString(16).padStart(8, '0');
}
function splitVoice(txt) { const m = /^@([^|]+)\|([\s\S]*)$/.exec(String(txt)); return m ? {voice: m[1], text: m[2]} : {voice: null, text: String(txt)}; }
function loadManifest() {
  if (!_manifestLoad) _manifestLoad = fetch('./audio/manifest.json').then(r => r.ok ? r.json() : null).then(m => (AUDIO_MANIFEST = m)).catch(() => null);
  return _manifestLoad;
}
loadManifest();
function loadVoices() {
  if (!('speechSynthesis' in window)) return;
  _euVoice = speechSynthesis.getVoices().find(v => /^eu/i.test(v.lang)) || null;
}
if ('speechSynthesis' in window) { speechSynthesis.onvoiceschanged = loadVoices; loadVoices(); }
function hasClip(txt) { return !!(AUDIO_MANIFEST && AUDIO_MANIFEST.files && AUDIO_MANIFEST.files[audioKey(txt)]); }
function playQuiet(txt) {
  return new Promise(res => {
    if (!hasClip(txt)) return res(false);
    if (_currentAudio) _currentAudio.pause();
    const a = new Audio('./audio/' + AUDIO_MANIFEST.files[audioKey(txt)]);
    _currentAudio = a; a.onended = () => res(true); a.onerror = () => res(false);
    a.play().catch(() => res(false));
  });
}
async function speak(txt) {
  await loadManifest();
  if (hasClip(txt)) { playQuiet(txt); return; }
  const sv = splitVoice(txt);
  if (_euVoice) {   // only ever a Basque voice, never a Spanish or English one
    const u = new SpeechSynthesisUtterance(normText(sv.text)); u.voice = _euVoice; u.lang = _euVoice.lang; u.rate = .9;
    speechSynthesis.cancel(); speechSynthesis.speak(u); return;
  }
  toastMsg(t('noAudio'));
}
function spkBtn(txt) {
  const e = String(txt).replace(/\\/g, '\\\\').replace(/'/g, "\\'").replace(/"/g, '&quot;');
  return `<button class="spk" onclick="event.stopPropagation();speak('${e}')">🔊</button>`;
}
function lineText(l) { const v = DIALOGUE_VOICES[l.s]; return v && v !== DEFAULT_VOICE ? '@' + v + '|' + l.eu : l.eu; }

// ══ NAVIGATION ════════════════════════════════════════════════════════════════
function showPage(id) {
  document.querySelectorAll('.page').forEach(p => p.classList.toggle('active', p.id === 'page-' + id));
  document.querySelectorAll('.nvb').forEach(b => b.classList.toggle('active', b.dataset.p === id));
  if (id === 'blitz' && !BS) renderBlitz();
  window.scrollTo(0, 0);
}
function goTab(id) { showPage(id); }
function renderChrome() {
  document.getElementById('sub').textContent = t('sub');
  document.querySelectorAll('.nvb').forEach(b => { b.querySelector('.nl').textContent = t(b.dataset.p === 'plan' ? 'course' : b.dataset.p); });
  document.querySelectorAll('.lgb').forEach(b => b.classList.toggle('on', b.dataset.l === LANG));
}
function renderAll() { renderChrome(); renderCourse(); renderBlitz(); renderCards(); renderTables(); }

// ══ DAILY BLITZ ═══════════════════════════════════════════════════════════════
const SRS_INTERVALS = [1, 3, 7, 14, 30];
const BOOTCAMP_DAYS = 14, BOOTCAMP_NEW = 20, DAILY_NEW = 10, KNOWN_TARGET = 800;
const BLITZ_KEY = 'eu_blitz_v1';
let BZ = null, BS = null, _bzPool = null;

function bzLoad() {
  BZ = load(BLITZ_KEY, null) || {start: null, srs: {}, intro: {}, streak: {n: 0, last: null}, timer: true};
  BZ.srs = BZ.srs || {}; BZ.intro = BZ.intro || {}; BZ.streak = BZ.streak || {n: 0, last: null};
  if (BZ.timer === undefined) BZ.timer = true;
}
function bzSave() { store(BLITZ_KEY, BZ); }

function parseItems() {
  const out = [], seen = new Set();
  LESSONS.forEach(Ls => [...Ls.dialogue.lines.map(l => l.eu), ...Ls.reading.eu].forEach(sent => {
    (PARSE[sent] || []).forEach(tk => {
      if (!TAG_LABEL[tk[3]]) return;
      const k = tk[0] + '|' + tk[3];
      if (seen.has(k)) return; seen.add(k);
      out.push({id: 'p:' + audioKey(k), kind: 'parse', t: tk, sent});
    });
  }));
  return out;
}
function blitzPool() {
  if (_bzPool) return _bzPool;
  const items = [], seen = new Set();
  const ends = ENDS.map(e => ({id: 'e:' + audioKey(e.p + '|' + e.a), kind: 'end', e}));
  const cls = CLASSIFY.map(c => ({id: 'c:' + audioKey(c.cat + '|' + c.q), kind: 'cls', c}));
  const parses = parseItems();
  let ei = 0, ci = 0, pi = 0, n = 0;
  LESSONS.forEach(Ls => Ls.vocab.forEach(c => {
    const id = 'v:' + audioKey(c.f);
    if (seen.has(id)) return; seen.add(id);
    items.push({id, kind: 'vocab', f: c.f, g: c.g, n: c.n || '', w: Ls.w});
    n++;
    if (n % 5 === 0 && ei < ends.length) items.push(ends[ei++]);
    if (n % 6 === 0 && ci < cls.length) items.push(cls[ci++]);
    if (n % 8 === 0 && pi < parses.length) items.push(parses[pi++]);
  }) || (Ls.w === 2 && [...ROOTS, ...SAYINGS].forEach(c => {
    const id = 'v:' + audioKey(c.f);
    if (!seen.has(id)) { seen.add(id); items.push({id, kind: 'vocab', f: c.f, g: c.g, n: c.n || '', w: 2}); }
  })));
  while (ei < ends.length) items.push(ends[ei++]);
  while (ci < cls.length) items.push(cls[ci++]);
  while (pi < parses.length) items.push(parses[pi++]);
  return (_bzPool = items);
}
function bzNewPerDay() { return !BZ.start || daysBetween(BZ.start, todayStr()) < BOOTCAMP_DAYS ? BOOTCAMP_NEW : DAILY_NEW; }
function bzStats() {
  const td = todayStr(), pool = blitzPool();
  let due = 0, known = 0, active = 0;
  pool.forEach(it => { const s = BZ.srs[it.id]; if (!s) return; active++; if (s.d <= td) due++; if (it.kind === 'vocab' && s.b >= 3) known++; });
  const unseen = pool.filter(it => !BZ.srs[it.id]).length;
  const newLeft = Math.min(Math.max(0, bzNewPerDay() - (BZ.intro[td] || 0)), unseen);
  return {due, known, active, newLeft, unseen};
}

function renderBlitz() {
  const el = document.getElementById('page-blitz');
  if (!BZ) bzLoad();
  if (BS && !BS.done) return renderBlitzCard(el);
  if (BS && BS.done) return renderBlitzDone(el);
  const st = bzStats(), td = todayStr();
  const bootDay = BZ.start ? daysBetween(BZ.start, td) + 1 : 1, inBoot = bootDay <= BOOTCAMP_DAYS;
  const alive = BZ.streak.last === td || BZ.streak.last === addDays(td, -1);
  const total = st.due + st.newLeft;
  el.innerHTML = `<div class="bz-hero">
    <div class="bz-mode">${inBoot ? t('bootcamp', {d: bootDay, n: BOOTCAMP_DAYS}) : t('dailyBlitz')}</div>
    <div class="bz-big">${total}</div>
    <div class="bz-cap">${t('cardsToday', {r: st.due, n: st.newLeft})}</div>
    <button class="bz-go" onclick="startBlitz()" ${total ? '' : 'disabled'}>${total ? t('start') : t('allDone')}</button></div>
  <div class="ws"><div class="wb"><div class="wn">${alive ? BZ.streak.n : 0}🔥</div><div class="wl">${t('streak')}</div></div>
    <div class="wb"><div class="wn">${st.known}</div><div class="wl">${t('known')}</div></div>
    <div class="wb"><div class="wn">${st.active}</div><div class="wl">${t('rotation')}</div></div></div>
  <div class="sl">${t('target', {n: KNOWN_TARGET})}</div><div class="prb" style="height:6px"><div class="prf" style="width:${Math.min(100, st.known / KNOWN_TARGET * 100)}%"></div></div>
  <div class="bz-row"><button class="dbt${BZ.timer ? ' on' : ''}" onclick="BZ.timer=!BZ.timer;bzSave();renderBlitz()">⏱ ${t('timer')} ${BZ.timer ? t('on') : t('off')}</button>
    ${!total && st.unseen ? `<button class="dbt" onclick="startBlitz(10)">${t('more10')}</button>` : ''}</div>
  <div class="bz-row"><button class="dbt" onclick="startBlitz(0,'end')">${t('endsDrill')}</button><button class="dbt" onclick="startBlitz(0,'cls')">${t('clsDrill')}</button><button class="dbt" onclick="startBlitz(0,'parse')">${t('parseDrill')}</button></div>
  <div class="rub" style="margin-top:.9rem">${t('srsInfo')}${inBoot ? '<br><br>' + t('bootInfo', {a: BOOTCAMP_NEW, b: DAILY_NEW}) : ''}</div>` + backupHtml();
}

const DRILL_NAMES = {end: 'endsDrill', cls: 'clsDrill', parse: 'parseDrill'};
function startBlitz(extra, mode) {
  if (!BZ) bzLoad();
  const td = todayStr(), pool = blitzPool();
  if (!BZ.start) { BZ.start = td; bzSave(); }
  let reviews, fresh;
  if (mode) { reviews = []; fresh = shuffle(pool.filter(it => it.kind === mode)).slice(0, 15); }
  else {
    reviews = shuffle(pool.filter(it => BZ.srs[it.id] && BZ.srs[it.id].d <= td));
    fresh = pool.filter(it => !BZ.srs[it.id]).slice(0, extra || bzStats().newLeft);
  }
  const q = reviews.map(it => ({it, fmt: pickFormat(it)})), tests = [];
  fresh.forEach(it => {
    if (mode) { q.push({it, fmt: pickFormat(it), practice: true}); return; }
    if (it.kind === 'cls' || it.kind === 'parse') { q.push({it, fmt: it.kind, isNew: true}); return; }
    q.push({it, fmt: 'intro'});
    tests.push({it, fmt: it.kind === 'end' ? 'end' : 'ie', isNew: true, at: q.length + 2});
  });
  tests.reverse().forEach(tc => q.splice(Math.min(tc.at, q.length), 0, tc));
  BS = {q, i: 0, right: 0, wrong: 0, answered: {}, state: 'ask', val: '', mode: mode || null, newCount: mode ? 0 : fresh.length, t0: Date.now()};
  renderBlitz();
}
function pickFormat(it) {
  if (it.kind !== 'vocab') return it.kind;
  const opts = ['ie', 'ie', 'ei'];
  if (hasClip(it.f)) opts.push('hear', 'hear');
  if (it.f.length > 40) return hasClip(it.f) && Math.random() < .5 ? 'hear' : 'ie';
  const s = BZ.srs[it.id];
  if (s && s.b >= 2 && Math.random() < .6) return 'ei';   // words you know: make you produce them
  return opts[Math.floor(Math.random() * opts.length)];
}
function mcOptions(it) {
  const pool = blitzPool().filter(x => x.kind === 'vocab' && x.id !== it.id && L(x.g) !== L(it.g));
  const picks = [];
  [...shuffle(pool.filter(x => x.w === it.w)), ...shuffle(pool)].forEach(x => { if (picks.length < 3 && !picks.includes(L(x.g))) picks.push(L(x.g)); });
  return shuffle([L(it.g), ...picks]);
}
let _bzTimer = null;
function bzClearTimer() { if (_bzTimer) { clearInterval(_bzTimer); _bzTimer = null; } }
function bzStartTimer(secs) {
  bzClearTimer(); if (!BZ.timer) return;
  const end = Date.now() + secs * 1000;
  _bzTimer = setInterval(() => {
    const bar = document.getElementById('bz-tb'), left = Math.max(0, end - Date.now());
    if (bar) bar.style.width = (left / (secs * 1000) * 100) + '%';
    if (left <= 0) { bzClearTimer(); bzAnswer(null, true); }
  }, 100);
}
const CAT_HEAD = {aux: 'catAux', erg: 'catErg', case: 'catCase'};

function renderBlitzCard(el) {
  const c = BS.q[BS.i], it = c.it, n = BS.q.length, done = BS.state !== 'ask';
  if (!c.opts) {
    if (c.fmt === 'ie' || c.fmt === 'hear') c.opts = mcOptions(it);
    if (c.fmt === 'cls') { c.opts = it.c.o.map(L); c.ans = it.c.a; }
    if (c.fmt === 'parse') {
      const right = it.t[3], others = shuffle(Object.keys(TAG_LABEL).filter(k => k !== right)).slice(0, 3);
      const keys = shuffle([right, ...others]);
      c.opts = keys.map(k => L(TAG_LABEL[k])); c.ans = keys.indexOf(right);
    }
  }
  let h = `<div class="bz-top"><button class="shu" onclick="quitBlitz()">✕</button><div class="prb" style="flex:1;margin:0"><div class="prf" style="width:${BS.i / n * 100}%"></div></div><span class="bz-ct">${BS.i + 1}/${n}</span></div>`;
  if (BZ.timer && !done && c.fmt !== 'intro') h += `<div class="bz-tbar"><div id="bz-tb" class="bz-tbf"></div></div>`;
  h += '<div class="bz-card">';
  if (c.fmt === 'intro') {
    if (it.kind === 'end') h += `<div class="cch">${t('newEnd')}</div><div class="bz-ir">${escH(it.e.a)}</div><div class="bz-en">${escH(it.e.p)} · ${escH(L(it.e.g))}</div><div class="cno">${escH(L(it.e.r))}</div>`;
    else h += `<div class="cch">${t('newWord')}</div><div class="bz-ir">${escH(it.f)} ${spkBtn(it.f)}</div><div class="bz-en">${escH(L(it.g))}</div>${it.n ? `<div class="cno">${escH(L(it.n))}</div>` : ''}`;
    h += `</div><button class="bz-go" onclick="bzNext()">${t('gotIt')}</button>`;
    el.innerHTML = h; if (it.kind === 'vocab') playQuiet(it.f); return;
  }
  if (c.fmt === 'ie' || c.fmt === 'hear' || c.fmt === 'cls' || c.fmt === 'parse') {
    if (c.fmt === 'hear') h += `<div class="cch">${t('listenMean')}</div><button class="bz-hear" onclick="playQuiet(BS.q[BS.i].it.f)">🔊</button>${done ? `<div class="bz-ir" style="margin-top:.6rem">${escH(it.f)}</div>` : ''}`;
    else if (c.fmt === 'ie') h += `<div class="cch">${t('whatMean')}</div><div class="bz-ir">${escH(it.f)} ${spkBtn(it.f)}</div>`;
    else if (c.fmt === 'cls') h += `<div class="cch">${t(CAT_HEAD[it.c.cat])}</div><div class="bz-en" style="font-size:1.1rem">${escH(L(it.c.q))}</div>`;
    else {
      const sent = escH(it.sent).replace(escH(it.t[0]), `<b style="color:var(--or)">${escH(it.t[0])}</b>`);
      h += `<div class="cch">${t('parseQ')}</div><div class="bz-ir">${escH(it.t[0])}</div><div class="cno" style="margin-top:.5rem">${sent}</div>`;
    }
    h += '</div><div class="bz-opts">';
    const ans = (c.fmt === 'ie' || c.fmt === 'hear') ? c.opts.indexOf(L(it.g)) : c.ans;
    c.opts.forEach((o, i) => {
      const cls = done ? (i === ans ? ' ok' : (i === BS.pick ? ' bad' : ' dim')) : '';
      h += `<button class="bz-opt${cls}" onclick="bzAnswer(${i})" ${done ? 'disabled' : ''}>${escH(o)}</button>`;
    });
    h += '</div>';
    if (done && c.fmt === 'cls') h += `<div class="qre ${BS.ok ? 'cor' : 'wrg'}"><div class="wans" style="justify-content:center">${escH(it.c.eu)} ${spkBtn(it.c.eu)}</div><div class="cno">${escH(L(it.c.ex))}</div></div>`;
    if (done && c.fmt === 'parse') h += `<div class="qre ${BS.ok ? 'cor' : 'wrg'}"><div class="wans" style="justify-content:center">${escH(it.t[0])} = ${escH(it.t[1])}</div><div class="cno">${escH(L(it.t[2]))}${it.t[4] ? ' · ' + escH(L(it.t[4])) : ''}</div></div>`;
  } else {
    const isEnd = c.fmt === 'end', target = isEnd ? it.e.a : it.f;
    h += `<div class="cch">${isEnd ? t('applyEnd') : t('sayEu')}</div><div class="bz-en" style="font-size:1.15rem">${escH(isEnd ? it.e.p : L(it.g))}</div>${isEnd ? `<div class="cno">${escH(L(it.e.g))}</div>` : ''}</div>`;
    h += `<input id="bz-in" class="winput${done ? (BS.ok ? ' cor' : ' wrg') : ''}" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="${t('typeEu')}" value="${escH(BS.val)}" ${done ? 'readonly' : ''} oninput="BS.val=this.value" onkeydown="if(event.key==='Enter'){event.preventDefault();${done ? 'bzNext()' : 'bzAnswer(null)'}}">`;
    if (!done) h += `<button class="qck" onclick="bzAnswer(null)">${t('check')}</button>`;
    else h += `<div class="qre ${BS.ok ? 'cor' : 'wrg'}"><div class="wans" style="justify-content:center">${escH(target)} ${isEnd ? '' : spkBtn(target)}</div>${isEnd ? `<div class="cno">${escH(L(it.e.r))}</div>` : (it.n ? `<div class="cno">${escH(L(it.n))}</div>` : '')}</div>`;
  }
  if (done) h += `<button class="bz-go" onclick="bzNext()">${t('next')}</button>`;
  el.innerHTML = h;
  if (!done) {
    if (c.fmt === 'hear' || c.fmt === 'ie') playQuiet(it.f);
    const inp = document.getElementById('bz-in'); if (inp) inp.focus();
    bzStartTimer(c.fmt === 'ie' || c.fmt === 'hear' ? 8 : (c.fmt === 'cls' || c.fmt === 'parse') ? 12 : 20);
  }
}
function bzAnswer(pick, timedOut) {
  if (!BS || BS.state !== 'ask') return;
  bzClearTimer();
  const c = BS.q[BS.i], it = c.it;
  let ok = false;
  if (c.fmt === 'ie' || c.fmt === 'hear') { BS.pick = pick; ok = !timedOut && c.opts[pick] === L(it.g); }
  else if (c.fmt === 'cls' || c.fmt === 'parse') { BS.pick = pick; ok = !timedOut && pick === c.ans; }
  else if (!timedOut) {
    const inp = document.getElementById('bz-in'); if (inp) BS.val = inp.value;
    const u = normAns(BS.val), answers = c.fmt === 'end' ? [it.e.a, ...(it.e.alt || [])] : [it.f];
    ok = answers.map(normAns).some(a => a === u || stripAcc(a) === stripAcc(u));
  }
  BS.ok = ok; BS.state = 'shown'; ok ? BS.right++ : BS.wrong++;
  if (!BS.answered[it.id] && !c.practice) {
    BS.answered[it.id] = true;
    const td = todayStr(), s = BZ.srs[it.id] || {b: 0};
    if (ok) { s.b = Math.min((s.b || 0) + 1, 5); s.d = addDays(td, SRS_INTERVALS[s.b - 1]); }
    else { s.b = 0; s.d = addDays(td, 1); s.l = (s.l || 0) + 1; }
    if (c.isNew) BZ.intro[td] = (BZ.intro[td] || 0) + 1;
    BZ.srs[it.id] = s; bzSave();
  }
  if (!ok) BS.q.push({it, fmt: it.kind === 'vocab' ? 'ie' : it.kind, practice: true});
  renderBlitz();
  if (c.fmt === 'ei') playQuiet(it.f);
  if (ok && (c.fmt === 'ie' || c.fmt === 'hear')) setTimeout(() => { if (BS && BS.state === 'shown' && BS.q[BS.i] === c) bzNext(); }, 900);
}
function bzNext() {
  bzClearTimer();
  BS.i++; BS.state = 'ask'; BS.val = ''; BS.pick = null;
  if (BS.i >= BS.q.length) {
    BS.done = true;
    const td = todayStr(), st = bzStats();
    if (!BS.mode && st.due === 0 && st.newLeft === 0 && BZ.streak.last !== td) {
      BZ.streak.n = BZ.streak.last === addDays(td, -1) ? BZ.streak.n + 1 : 1; BZ.streak.last = td; bzSave();
    }
  }
  renderBlitz();
}
function quitBlitz() { bzClearTimer(); BS = null; renderBlitz(); }
function renderBlitzDone(el) {
  const tot = BS.right + BS.wrong, pct = tot ? Math.round(BS.right / tot * 100) : 0, mins = Math.max(1, Math.round((Date.now() - BS.t0) / 60000)), st = bzStats();
  el.innerHTML = `<div class="bz-hero"><div class="bz-mode">${BS.mode ? t('drillDone', {d: t(DRILL_NAMES[BS.mode])}) : t('done')}</div><div class="bz-big">${pct}%</div>
    <div class="bz-cap">${BS.right} ${t('right')} · ${BS.wrong} ${t('toReview')} · ${mins} ${t('min')}${BS.newCount ? ` · ${BS.newCount} ${t('newN')}` : ''}</div>
    <button class="bz-go" onclick="BS=null;renderBlitz()">${t('back')}</button></div>
  <div class="ws"><div class="wb"><div class="wn">${BZ.streak.last === todayStr() ? BZ.streak.n : '–'}🔥</div><div class="wl">${t('streak')}</div></div>
    <div class="wb"><div class="wn">${st.known}</div><div class="wl">${t('known')}</div></div><div class="wb"><div class="wn">${st.due}</div><div class="wl">${t('stillDue')}</div></div></div>`;
}

// ══ COURSE ════════════════════════════════════════════════════════════════════
let CRS = {w: null, open: {}, ans: {}, showT: {}, showEn: {}, showM: {}, pz: {}};
// Course progress: which day you're on, saved on the device (and in backups).
const PROG_KEY = 'eu_course_v1', LAST_DAY = WEEKS * 7;
let PROG = load(PROG_KEY, null) || {day: 1, done: {}};
function progWeek() { return Math.min(WEEKS, Math.ceil(PROG.day / 7)); }
function courseWeekToday() { return progWeek(); }
function courseDone() {
  const d = PROG.day;
  PROG.done[d] = todayStr(); PROG.day = Math.min(d + 1, LAST_DAY); store(PROG_KEY, PROG);
  CRS.w = progWeek(); CRS.open = {}; renderCourse(); window.scrollTo(0, 0); toastMsg(t('doneToast', {n: d}));
}
function courseUndo() { if (PROG.day <= 1) return; PROG.day--; delete PROG.done[PROG.day]; store(PROG_KEY, PROG); CRS.w = progWeek(); renderCourse(); }
function paceHtml() {
  const td = todayStr(); if (td < COURSE_START) return '';
  const diff = (PROG.day - 1) - daysBetween(COURSE_START, td);
  return `<div class="cw-exam">${t('dayOfN', {n: PROG.day, t: LAST_DAY})} · ${diff === 0 ? t('onSched') : diff > 0 ? t('ahead', {n: diff}) : t('behind', {n: -diff})}</div>`;
}
function courseWeekNav(d) { CRS.w = Math.max(1, Math.min(WEEKS, CRS.w + d)); CRS.open = {}; renderCourse(); window.scrollTo(0, 0); }
function toggleSec(k) { CRS.open[k] = !CRS.open[k]; renderCourse(); }
function toggleKey(o, k) { CRS[o][k] = !CRS[o][k]; renderCourse(); }
function openSec(k) { CRS.open[k] = true; renderCourse(); const e = document.getElementById('sec-' + k); if (e) e.scrollIntoView({behavior: 'smooth'}); }
function mcqHtml(id, qs) {
  const ans = CRS.ans[id] || {};
  let score = 0, done = 0, h = '';
  qs.forEach((q, qi) => {
    const a = ans[qi];
    if (a !== undefined) { done++; if (a === q.a) score++; }
    h += `<div class="mq"><div class="mqq">${qi + 1}. ${escH(L(q.q))}</div><div class="mqo">`;
    q.o.forEach((o, oi) => {
      const cls = a !== undefined ? (oi === q.a ? ' ok' : (oi === a ? ' bad' : ' dim')) : '';
      h += `<button class="bz-opt sm${cls}" onclick="mcqPick('${id}',${qi},${oi})" ${a !== undefined ? 'disabled' : ''}>${escH(L(o))}</button>`;
    });
    h += '</div>' + (a !== undefined && q.ex ? `<div class="cno" style="margin:.3rem 0 0">${escH(L(q.ex))}</div>` : '') + '</div>';
  });
  if (done === qs.length) h += `<div class="qre ${score / qs.length >= .7 ? 'cor' : 'wrg'}">${score} / ${qs.length} <button class="shu" style="margin-left:.6rem" onclick="delete CRS.ans['${id}'];renderCourse()">⟳ ${t('retry')}</button></div>`;
  return h;
}
function mcqPick(id, qi, oi) { (CRS.ans[id] = CRS.ans[id] || {})[qi] = oi; renderCourse(); }
function parseBtn(txt) {
  if (!PARSE[txt]) return '';
  const k = audioKey(txt);
  return `<button class="spk" title="${t('wordByWord')}" onclick="CRS.pz['${k}']=!CRS.pz['${k}'];renderCourse()">🔍</button>`;
}
function parseHtml(txt) {
  const toks = PARSE[txt]; if (!toks || !CRS.pz[audioKey(txt)]) return '';
  return `<div class="pz">${toks.map(tk => `<div class="pz-r"><span class="vga">${escH(tk[0])}</span><span class="pz-b">${tk[1] && tk[1].toLowerCase() !== tk[0].toLowerCase() ? `<span class="pz-s">${escH(tk[1])}</span> · ` : ''}${escH(L(tk[2]))}${TAG_LABEL[tk[3]] ? ` <span class="pz-m">${escH(L(TAG_LABEL[tk[3]]))}</span>` : ''}${tk[4] ? `<span class="pz-n">${escH(L(tk[4]))}</span>` : ''}</span></div>`).join('')}</div>`;
}
async function playLines(w) {
  const Ls = LESSONS.find(x => x.w === w); if (!Ls) return;
  await loadManifest();
  if (!hasClip(lineText(Ls.dialogue.lines[0]))) { toastMsg(t('noAudioDlg')); return; }
  for (let i = 0; i < Ls.dialogue.lines.length; i++) {
    document.querySelectorAll('.dl-line').forEach(e => e.classList.toggle('on', +e.dataset.i === i));
    await playQuiet(lineText(Ls.dialogue.lines[i]));
    await new Promise(r => setTimeout(r, 350));
  }
  document.querySelectorAll('.dl-line').forEach(e => e.classList.remove('on'));
}
function secHtml(k, icon, title, sub, body) {
  const open = !!CRS.open[k];
  return `<div class="dc" id="sec-${k}"><div class="dh" onclick="toggleSec('${k}')"><div class="dn">${icon}</div><div class="dl">${title}${sub ? `<div style="font-size:.66rem;color:var(--t3)">${sub}</div>` : ''}</div><div class="dm">${open ? '▾' : '▸'}</div></div>${open ? `<div class="db cs-body">${body}</div>` : ''}</div>`;
}
function tableHtml(s) {
  let h = `<div class="lsec"><div class="lsec-head">${escH(L(s.h))}</div><div class="lsec-body">${escH(L(s.body))}</div><table class="ltable"><thead><tr>${s.rows[0].map(c => `<th>${escH(L(c))}</th>`).join('')}</tr></thead><tbody>`;
  s.rows.slice(1).forEach(r => { h += `<tr>${r.map((c, ci) => `<td>${ci === 0 ? `<span class="vga">${escH(c)}</span>${c && /[a-z]{2}/i.test(c) && !/\|/.test(c) && !c.trim().startsWith('-') ? ' ' + spkBtn(c) : ''}` : escH(L(c))}</td>`).join('')}</tr>`; });
  return h + '</tbody></table></div>';
}
function renderCourse() {
  const el = document.getElementById('page-plan');
  if (CRS.w === null) CRS.w = progWeek();
  const w = CRS.w, o = COURSE_OUTLINE[w - 1], Ls = LESSONS.find(x => x.w === w);
  const isNow = w === progWeek(), dIdx = (PROG.day - 1) % 7, dp = DAY_PLAN[dIdx];
  let h = `<div class="cw-nav"><button class="nbt" onclick="courseWeekNav(-1)" ${w === 1 ? 'disabled' : ''}>←</button>
    <div style="flex:1;text-align:center"><div class="cw-k">${t('weekOf', {w, n: WEEKS})} · ${t('phase')} ${o.phase}${isNow ? ' · ' + t('here') : ''}</div><div class="cw-t">${escH(o.eu)}</div><div class="cw-s">${escH(L(o.topic))}</div></div>
    <button class="nbt" onclick="courseWeekNav(1)" ${w === WEEKS ? 'disabled' : ''}>→</button></div>` + paceHtml();
  if (isNow) {
    h += `<div class="sl">${t('dayHead', {n: PROG.day, w, d: dIdx + 1})}</div><div class="td">
      <div class="brow" onclick="goTab('blitz')"><div class="bpil pb">10m</div><div class="btx"><b>Blitz</b>: ${t('blitzLine')} →</div></div>
      <div class="brow"${Ls && dp.sec ? ` onclick="openSec('${dp.sec}')"` : ''}><div class="bpil pg">${dp.sec ? '15m' : '·'}</div><div class="btx"><b>${escH(L(dp.task))}</b>: ${escH(L(dp.note))}${Ls && dp.sec ? ' →' : ''}</div></div>
      ${dp.sec ? `<div class="brow"><div class="bpil pt">5m</div><div class="btx"><b>${t('listen')}</b>: ${escH(L(LISTENING_NOTE))}</div></div>` : ''}
      <div class="bz-row" style="margin:.3rem 0 .1rem"><button class="bz-go" style="margin:0;flex:1" onclick="courseDone()">${t('dayDone', {n: PROG.day})}</button>${PROG.day > 1 ? `<button class="dbt" onclick="courseUndo()">${t('undo')}</button>` : ''}</div></div>`;
  }
  if (!Ls) {
    h += `<div class="lcard"><div class="lcard-title">${t('comingSoon')}</div><div class="btx">${escH(L(o.grammar))}.<br><br>${t('comingTxt')}</div></div>` + sayingsSecHtml() + outlineHtml(w);
    el.innerHTML = h; return;
  }
  h += `<div class="sl">${t('weekPlan')}</div><div class="wkp">${DAY_PLAN.map((d, i) => { const n = (w - 1) * 7 + i + 1, done = n < PROG.day; return `<div class="wkd${n === PROG.day ? ' on' : ''}${done ? ' dn' : ''}"${d.sec ? ` onclick="openSec('${d.sec}')"` : ''}><div>${done ? '✓ ' : ''}${escH(L(d.d))}</div><div>${escH(L(d.task))}</div></div>`; }).join('')}</div>`;
  h += `<div class="sl">${escH(Ls.title)} · ${escH(L(Ls.sub))}</div>`;
  // Grammar
  const g = Ls.grammar;
  let gb = `<div class="btx" style="margin:.5rem 0 .7rem">${L(g.intro)}</div>` + g.sections.map(tableHtml).join('');
  if (g.note) gb += `<div class="pno">${escH(L(g.note))}</div>`;
  h += secHtml('grammar', '📖', t('grammar'), escH(L(g.title)), gb);
  // Vocabulary
  let vb = `<div class="bz-row" style="margin:.5rem 0"><button class="dbt on" onclick="CARD.dk=${w};CARD.i=0;CARD.flip=false;renderCards();goTab('cards')">${t('studyCards')}</button></div><div class="cno" style="margin-bottom:.5rem">${t('inBlitz')}</div><div class="vl">`;
  Ls.vocab.forEach(c => vb += `<div class="vli"><span class="vga">${escH(c.f)}</span> ${spkBtn(c.f)}<span class="ven">${escH(L(c.g))}${c.n ? ' · ' + escH(L(c.n)) : ''}</span></div>`);
  h += secHtml('vocab', '🗂', t('vocab'), t('wordsN', {n: Ls.vocab.length}), vb + '</div>');
  // Dialogue
  const D = Ls.dialogue, dk = 'd' + w;
  let db = `<div class="cno" style="margin:.5rem 0">${escH(L(D.setting))}</div>
    <div class="bz-row"><button class="dbt on" onclick="playLines(${w})">▶ ${t('playAll')}</button><button class="dbt${CRS.showT[dk] ? ' on' : ''}" onclick="toggleKey('showT','${dk}')">${CRS.showT[dk] ? t('hideT') : t('showT')}</button><button class="dbt${CRS.showEn[dk] ? ' on' : ''}" onclick="toggleKey('showEn','${dk}')">${t('transl')}</button></div>
    <div class="cno">${t('listenFirst')}</div><div class="cno">${escH(L(VOICE_NOTE))}</div><div class="dlg">`;
  D.lines.forEach((l, i) => db += `<div class="dl-line" data-i="${i}"><div class="dl-s">${escH(l.s)}</div><div>${CRS.showT[dk] ? `<span class="vga">${escH(l.eu)}</span> ${spkBtn(lineText(l))} ${parseBtn(l.eu)}${parseHtml(l.eu)}` : spkBtn(lineText(l))}${CRS.showEn[dk] ? `<div class="ven">${escH(L(l.g))}</div>` : ''}</div></div>`);
  db += `</div><div class="sl">${t('questions')}</div>${mcqHtml(dk, D.questions)}`;
  h += secHtml('dialogue', '🎧', t('dialogue') + ': ' + escH(D.title), escH(L(D.en)), db);
  // Reading
  const R = Ls.reading, rk = 'r' + w;
  let rb = `<div class="bz-row" style="margin:.5rem 0"><button class="dbt${CRS.showEn[rk] ? ' on' : ''}" onclick="toggleKey('showEn','${rk}')">${t('transl')}</button></div><div class="rd">`;
  R.eu.forEach((s, i) => rb += `<p><span class="vga">${escH(s)}</span> ${spkBtn(s)} ${parseBtn(s)}${CRS.showEn[rk] ? `<br><span class="ven">${escH(L(R.tr[i]))}</span>` : ''}${parseHtml(s)}</p>`);
  rb += `</div>${R.note ? `<div class="pno"><strong>${t('note')}:</strong> ${escH(L(R.note))}</div>` : ''}<div class="sl">${t('questions')}</div>${mcqHtml(rk, R.questions)}`;
  h += secHtml('reading', '📰', t('reading') + ': ' + escH(R.title), escH(L(R.en)), rb);
  // Writing
  const W = Ls.writing, wk = 'w' + w, draft = load('eu_draft_' + w, ''), wc = draft.trim() ? draft.trim().split(/\s+/).length : 0;
  let wb = `<div class="btx" style="margin:.5rem 0"><b>${escH(L(W.type))}</b> · ${escH(L(W.words))}<br>${escH(L(W.task))}</div>
    <div class="lsec-head">${t('include')}</div><ul class="cl">${W.points.map(p => `<li>${escH(L(p))}</li>`).join('')}</ul>
    <textarea class="winput" rows="6" placeholder="${t('writeHere')}" oninput="store('eu_draft_${w}',this.value);document.getElementById('wc${w}').textContent=(this.value.trim()?this.value.trim().split(/\\s+/).length:0)+' ${t('words')}'">${escH(draft)}</textarea>
    <div class="cno" id="wc${w}" style="margin:-.4rem 0 .6rem">${wc} ${t('words')}</div>
    <div class="lsec-head">${t('checkFinish')}</div><ul class="cl">${W.checklist.map(p => `<li>${escH(L(p))}</li>`).join('')}</ul>
    <button class="dbt${CRS.showM[wk] ? ' on' : ''}" onclick="toggleKey('showM','${wk}')">${CRS.showM[wk] ? t('hideModel') : t('showModel')}</button>`;
  wb += useItHtml(w);
  if (CRS.showM[wk]) wb += `<div class="mdl"><div class="vga">${escH(W.model)} ${spkBtn(W.model)}</div><div class="ven" style="margin-top:.5rem">${escH(L(W.modelTr))}</div></div>`;
  h += secHtml('writing', '✍️', t('writing'), escH(L(W.type)), wb);
  // Speaking
  const S = Ls.speaking;
  let sb = `<div class="btx" style="margin:.5rem 0">${escH(L(S.intro))}</div>`;
  S.questions.forEach((q, i) => {
    const mk = 's' + w + '_' + i;
    sb += `<div class="sq"><div><span class="vga">${escH(q.eu)}</span> ${spkBtn(q.eu)}</div><div class="ven">${escH(L(q.g))}</div><button class="shu" onclick="toggleKey('showM','${mk}')">${CRS.showM[mk] ? '▾' : '▸'} ${t('model')}</button>${CRS.showM[mk] ? `<div><span class="vga" style="color:var(--gn)">${escH(q.model)}</span> ${spkBtn(q.model)}</div>` : ''}</div>`;
  });
  if (S.story) {
    const sk = 'st' + w;
    sb += `<div class="lsec-head" style="margin-top:.8rem">${escH(L(S.story.title))}</div><ol class="cl">${S.story.pictures.map(p => `<li>${escH(L(p))}</li>`).join('')}</ol><div class="cno">${t('story')}</div>
      <button class="dbt${CRS.showM[sk] ? ' on' : ''}" onclick="toggleKey('showM','${sk}')">${CRS.showM[sk] ? t('hideStory') : t('showStory')}</button>`;
    if (CRS.showM[sk]) sb += `<div class="mdl"><div class="vga">${escH(S.story.model)} ${spkBtn(S.story.model)}</div><div class="ven" style="margin-top:.5rem">${escH(L(S.story.modelTr))}</div></div>`;
  }
  h += secHtml('speaking', '🗣', t('speaking'), '', sb);
  h += secHtml('quiz', '✅', t('quiz'), t('qN', {n: Ls.quiz.length}), '<div style="margin-top:.5rem">' + mcqHtml('q' + w, Ls.quiz) + '</div>');
  h += sayingsSecHtml() + `<div class="cno" style="text-align:center;margin:1rem 0 .3rem">${t('unreviewed')}</div>` + outlineHtml(w);
  el.innerHTML = h;
}
function useItHtml(w) {
  CRS.useIt = CRS.useIt || {};
  if (!CRS.useIt[w]) {
    const prev = LESSONS.filter(x => x.w < w).flatMap(x => x.vocab);
    const src = (prev.length ? prev : LESSONS.find(x => x.w === w).vocab).filter(c => c.f.length <= 22 && !/[?]/.test(c.f));
    CRS.useIt[w] = shuffle(src).slice(0, 5);
  }
  return `<div class="pno" style="margin:.2rem 0 .7rem">${t('useIt')}<div class="ui-w">${CRS.useIt[w].map(c => `<span class="ui-c"><span class="vga">${escH(c.f)}</span> <span class="ven" style="display:inline">${escH(L(c.g))}</span></span>`).join('')}</div><button class="shu" onclick="CRS.useIt[${w}]=null;renderCourse()">${t('otherWords')}</button></div>`;
}
function sayingsSecHtml() {
  let b = `<div class="cno" style="margin:.5rem 0">${t('sayingsIntro')}</div>`;
  SAYINGS.forEach(c => b += `<p style="margin:.4rem 0 .6rem"><span class="vga">${escH(c.f)}</span> ${spkBtn(c.f)} ${parseBtn(c.f)}<br><span class="ven">${escH(L(c.g))}${c.n ? ' · ' + escH(L(c.n)) : ''}</span>${parseHtml(c.f)}</p>`);
  b += `<div class="lsec-head" style="margin-top:.8rem">${t('rootsHead')}</div><div class="vl">`;
  ROOTS.forEach(c => b += `<div class="vli"><span class="vga">${escH(c.f)}</span> ${spkBtn(c.f)}<span class="ven">${escH(L(c.g))} · ${escH(L(c.n))}</span></div>`);
  b += '</div>' + PATTERN_TABLES.map(tableHtml).join('');
  return secHtml('sayings', '📜', t('sayings'), t('sayingsSub'), b);
}
function outlineHtml(cur) {
  return `<div class="sl">${t('theCourse')}</div><div class="co">` + COURSE_OUTLINE.map(o => `<div class="co-r${o.w === cur ? ' on' : ''}" onclick="CRS.w=${o.w};CRS.open={};renderCourse();window.scrollTo(0,0)"><span class="co-w">${o.w}</span><span class="co-t">${escH(L(o.topic))}<span class="ven">${escH(L(o.grammar))}</span></span><span class="co-s">${LESSONS.some(x => x.w === o.w) ? '●' : '○'}</span></div>`).join('') + '</div>';
}

// ══ CARDS ═════════════════════════════════════════════════════════════════════
let CARD = {dk: null, i: 0, flip: false, dir: 'eu', order: null};
function renderCards() {
  const el = document.getElementById('page-cards');
  if (CARD.dk === null) CARD.dk = Math.min(courseWeekToday(), LESSONS[LESSONS.length - 1].w);
  const special = {say: SAYINGS, roots: ROOTS};
  const Ls = LESSONS.find(x => x.w === CARD.dk) || LESSONS[0];
  const deckCards = special[CARD.dk] || Ls.vocab;
  const cards = CARD.order || deckCards, c = cards[CARD.i % cards.length];
  const front = CARD.dir === 'eu' ? `<div class="bz-ir">${escH(c.f)}</div>` : `<div class="bz-en" style="font-size:1.2rem">${escH(L(c.g))}</div>`;
  const backS = CARD.dir === 'eu' ? `<div class="bz-en">${escH(L(c.g))}</div>` : `<div class="bz-ir">${escH(c.f)}</div>`;
  const lang = LANG === 'es' ? 'ES' : 'EN';
  el.innerHTML = `<div class="sl">${t('deck')}</div><div class="bz-row" style="margin-top:0">${LESSONS.map(x => `<button class="dbt${x.w === CARD.dk ? ' on' : ''}" onclick="CARD.dk=${x.w};CARD.i=0;CARD.flip=false;CARD.order=null;renderCards()">${t('week')} ${x.w}: ${escH(L(COURSE_OUTLINE[x.w - 1].topic))}</button>`).join('')}${[['say', 'sayDeck'], ['roots', 'rootsDeck']].map(([k, l]) => `<button class="dbt${CARD.dk === k ? ' on' : ''}" onclick="CARD.dk='${k}';CARD.i=0;CARD.flip=false;CARD.order=null;renderCards()">📜 ${t(l)}</button>`).join('')}</div>
    <div class="bz-row"><button class="dbt${CARD.dir === 'eu' ? ' on' : ''}" onclick="CARD.dir='eu';CARD.flip=false;renderCards()">${t('dirEu', {l: lang})}</button><button class="dbt${CARD.dir !== 'eu' ? ' on' : ''}" onclick="CARD.dir='l';CARD.flip=false;renderCards()">${t('dirL', {l: lang})}</button><button class="dbt" onclick="CARD.order=shuffle(({say:SAYINGS,roots:ROOTS})[CARD.dk]||LESSONS.find(x=>x.w===CARD.dk).vocab);CARD.i=0;CARD.flip=false;renderCards()">${t('shuffleL')}</button></div>
    <div class="bz-card" style="margin-top:.8rem;cursor:pointer" onclick="CARD.flip=!CARD.flip;renderCards();if(CARD.flip)playQuiet(${JSON.stringify(c.f).replace(/"/g, '&quot;')})">
      <div class="cch">${CARD.i % cards.length + 1} / ${cards.length}</div>${front}${CARD.flip ? `<div style="margin-top:.6rem">${backS}${c.n ? `<div class="cno">${escH(L(c.n))}</div>` : ''}</div>` : `<div class="cno" style="margin-top:.8rem">${t('tapReveal')}</div>`}</div>
    <div class="bz-row" style="justify-content:space-between"><button class="dbt" onclick="CARD.i=(CARD.i-1+${cards.length})%${cards.length};CARD.flip=false;renderCards()">${t('prev')}</button>${spkBtn(c.f)}<button class="dbt on" onclick="CARD.i=(CARD.i+1)%${cards.length};CARD.flip=false;renderCards()">${t('next')}</button></div>`;
  if (CARD.dir === 'eu' && !CARD.flip) playQuiet(c.f);
}

// ══ TABLES ════════════════════════════════════════════════════════════════════
function renderTables() {
  const el = document.getElementById('page-tables');
  let h = `<div class="btx" style="margin-bottom:.6rem">${t('tablesIntro')}</div>`;
  h += `<div class="lsec"><div class="lsec-head">${t('endingsKey')}</div><table class="ltable"><tbody>${Object.keys(TAG_LABEL).map(k => `<tr><td>${escH(L(TAG_LABEL[k]))}</td></tr>`).join('')}</tbody></table></div>`;
  LESSONS.forEach(Ls => { h += `<div class="sl">${t('week')} ${Ls.w} · ${escH(L(Ls.grammar.title))}</div>` + Ls.grammar.sections.map(tableHtml).join(''); });
  el.innerHTML = h;
}

// ══ BACKUP ════════════════════════════════════════════════════════════════════
if (navigator.storage && navigator.storage.persist) navigator.storage.persisted().then(p => { if (!p) navigator.storage.persist(); }).catch(() => {});
function backupData() {
  const data = {};
  try { for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (k.startsWith('eu_') && k !== 'eu_lastbackup') data[k] = localStorage.getItem(k); } } catch (e) {}
  return {app: 'euskara', version: 1, saved: new Date().toISOString(), data};
}
async function saveBackup() {
  const name = 'euskara-backup-' + todayStr() + '.json', blob = new Blob([JSON.stringify(backupData())], {type: 'application/json'});
  const file = new File([blob], name, {type: 'application/json'});
  try {
    if (navigator.canShare && navigator.canShare({files: [file]})) await navigator.share({files: [file], title: 'Euskara backup'});
    else { const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 2000); }
    store('eu_lastbackup', todayStr()); toastMsg(t('saved')); renderBlitz();
  } catch (e) { if (e && e.name !== 'AbortError') toastMsg('Error'); }
}
let _restoreData = null;
function restoreBackup(input) {
  const f = input.files && input.files[0]; if (!f) return;
  const r = new FileReader();
  r.onload = () => {
    try {
      const b = JSON.parse(r.result); if (b.app !== 'euskara' || !b.data) throw 0;
      _restoreData = b;
      const n = b.data[BLITZ_KEY] ? Object.keys(JSON.parse(b.data[BLITZ_KEY]).srs || {}).length : 0;
      document.getElementById('bk-confirm').innerHTML = `<div class="pno">${t('restoreQ', {d: (b.saved || '').slice(0, 10), n})} <button class="dbt on" onclick="applyRestore()">${t('restoreYes')}</button></div>`;
    } catch (e) { toastMsg(t('badFile')); }
    input.value = '';
  };
  r.readAsText(f);
}
function applyRestore() {
  if (!_restoreData) return;
  Object.entries(_restoreData.data).forEach(([k, v]) => localStorage.setItem(k, v));
  _restoreData = null; bzLoad(); BS = null; renderAll(); toastMsg(t('restored'));
}
function backupHtml() {
  const last = load('eu_lastbackup', null), days = last ? daysBetween(last, todayStr()) : null;
  const stale = BZ && Object.keys(BZ.srs).length > 0 && (days === null || days >= 7);
  return `<div class="sl">${t('progress')}</div><div class="rub">${stale ? t('backupDue') : ''}${t('backupTxt')}${last ? '<br>' + t('lastBackup', {d: fmtDay(last)}) : ''}
    <div class="bz-row"><button class="dbt on" onclick="saveBackup()">${t('save')}</button><label class="dbt" style="cursor:pointer">${t('restore')}<input type="file" accept="application/json,.json" style="display:none" onchange="restoreBackup(this)"></label></div><div id="bk-confirm"></div></div>`;
}

// ══ START ═════════════════════════════════════════════════════════════════════
if ('serviceWorker' in navigator) window.addEventListener('load', () => navigator.serviceWorker.register('./sw.js').catch(() => {}));
document.documentElement.lang = LANG;
bzLoad();
renderAll();
