# Euskara: Basque study tool

A self-contained mobile web app for learning Basque (euskara batua), with explanations in **English or Spanish** (switch with EN / ES at the top). Works offline after the first visit.

Una app web para aprender euskera, con explicaciones en **inglés o español** (cambia con EN / ES arriba). Funciona sin conexión tras la primera visita.

## Features

**📚 Course.** A 21-week plan at 30 minutes a day, aiming for A1. Each week has a grammar note, about 50 words and phrases, a two-voice dialogue with questions, a reading, a writing task with a model answer, speaking questions and a review quiz. Every dialogue line and reading sentence has a word-by-word breakdown (tap 🔍) showing how each word is built: *Bilbon* = *Bilbo* + *-n* (in). Weeks 1 to 4 are written; later weeks show their outline until they're added.

**⚡ Blitz.** A 10-minute daily drill with spaced repetition (1, 3, 7, 14 and 30 days). It mixes Basque-to-meaning, typing, listening-only questions and three special question types:
- **Endings:** build the form (*Madril + in → Madrilen*, *ni + -k → nik*, *hartu → hartzen*)
- **Classify:** decide before you build (*naiz* or *dut*? does the subject take *-k*? which place ending?)
- **Parsing:** spot what an ending marks in a real sentence

The first two weeks are a bootcamp (20 new words a day), then 10 a day.

**🃏 Cards** for each week's vocabulary, and **📋 Tables** with every grammar table in one place.

Progress is saved on the device. Use **Save backup** on the Blitz tab to keep a copy, and **Restore** to load it on another phone.

## Audio

Clips are in `audio/`, listed in `audio/manifest.json`. They are recorded with two synthetic Basque voices, Maider and Antton, from HiTZ / Aholab (University of the Basque Country), in the Piper versions published by itzune on Hugging Face (Apache-2.0 licence). In dialogues, Ane uses Maider's voice and Liam uses Antton's.

To record clips after changing content (on a computer, from the repository folder):

1. `python3 tools/build.py` (rebuilds index.html from src/)
2. `node tools/extract_phrases.mjs` (updates phrases.json)
3. `pip install piper-tts` once, then `python3 tools/generate_audio.py --prune`

## Editing content

All content is in `src/`: `data_course.js` (lessons), `data_drills.js` (endings and classify questions) and `data_parse.js` (word-by-word breakdowns). Bilingual text is written `English|Español`. Run `python3 tools/build.py` after any change.

## Status

The lesson content has not yet been checked by a native speaker. Corrections are very welcome: open an issue or a pull request.
