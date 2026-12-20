#!/usr/bin/env python3
"""Records every phrase in phrases.json with the Basque Piper voices.

    pip install piper-tts
    python3 tools/generate_audio.py

Voices: Maider (default) and Antton, the HiTZ / Aholab (UPV/EHU) Basque voices
adapted for Piper by itzune (huggingface.co/itzune/maider-tts, itzune/antton-tts).
They are downloaded to tools/voices/ the first time.

A phrase can pick a voice with a prefix: '@antton|Kaixo, Ane!'.
Clips go to audio/<key>.mp3 (ffmpeg needed) or .wav, listed in audio/manifest.json.
Already-recorded phrases are skipped; --force re-records, --prune removes unused clips.
"""
import argparse, json, shutil, subprocess, sys, unicodedata, urllib.request, wave
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
AUDIO = ROOT / "audio"
MANIFEST = AUDIO / "manifest.json"
VOICE_DIR = Path(__file__).resolve().parent / "voices"
REPOS = {"maider": "itzune/maider-tts", "antton": "itzune/antton-tts"}
DEFAULT = "maider"


def norm(t):
    return " ".join(unicodedata.normalize("NFC", str(t)).split())


def key_for(t):
    """FNV-1a 32-bit of the normalised text. Must match audioKey() in src/app.js."""
    h = 0x811C9DC5
    for b in norm(t).encode("utf-8"):
        h = ((h ^ b) * 0x01000193) & 0xFFFFFFFF
    return f"{h:08x}"


def split_voice(p):
    if p.startswith("@") and "|" in p:
        v, t = p[1:].split("|", 1)
        return v, t
    return DEFAULT, p


def speakable(t):
    return norm(t).replace("...", ",").replace("…", ",").replace(" / ", ", ").replace("/", ", ")


def fetch_voice(name):
    """Downloads the voice's .onnx and .onnx.json from Hugging Face if missing."""
    d = VOICE_DIR / name
    have = list(d.glob("*.onnx"))
    if have:
        return have[0]
    d.mkdir(parents=True, exist_ok=True)
    repo = REPOS[name]
    with urllib.request.urlopen(f"https://huggingface.co/api/models/{repo}", timeout=60) as r:
        files = [s["rfilename"] for s in json.load(r).get("siblings", [])]
    onnx = [f for f in files if f.endswith(".onnx")]
    if not onnx:
        sys.exit(f"No .onnx file found in {repo}: {files}")
    for f in (onnx[0], onnx[0] + ".json"):
        if f not in files:
            sys.exit(f"Missing {f} in {repo}")
        print(f"Downloading {repo}/{f} …")
        urllib.request.urlretrieve(f"https://huggingface.co/{repo}/resolve/main/{f}", d / Path(f).name)
    return d / Path(onnx[0]).name


def synth(voice, text, path):
    with wave.open(str(path), "wb") as w:
        if hasattr(voice, "synthesize_wav"):
            voice.synthesize_wav(text, w)
        else:
            voice.synthesize(text, w)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--force", action="store_true")
    ap.add_argument("--prune", action="store_true")
    ap.add_argument("--limit", type=int)
    args = ap.parse_args()
    try:
        from piper import PiperVoice
    except ImportError:
        sys.exit("Install Piper first: pip install piper-tts")

    phrases = json.loads((ROOT / "phrases.json").read_text("utf-8"))
    AUDIO.mkdir(exist_ok=True)
    man = json.loads(MANIFEST.read_text("utf-8")) if MANIFEST.exists() else {}
    files = man.setdefault("files", {})
    if args.prune:
        keep = {key_for(p) for p in phrases}
        for k in [k for k in files if k not in keep]:
            (AUDIO / files.pop(k)).unlink(missing_ok=True)
    todo = [p for p in phrases if args.force or key_for(p) not in files][: args.limit]
    voices = {}
    ff = shutil.which("ffmpeg")
    for i, p in enumerate(todo, 1):
        v, text = split_voice(p)
        if v not in voices:
            voices[v] = PiperVoice.load(str(fetch_voice(v)))
        k = key_for(p)
        wav = AUDIO / f"{k}.wav"
        synth(voices[v], speakable(text), wav)
        name = wav.name
        if ff:
            mp3 = AUDIO / f"{k}.mp3"
            subprocess.run([ff, "-y", "-loglevel", "error", "-i", str(wav), "-ac", "1", "-b:a", "48k", str(mp3)], check=True)
            wav.unlink()
            name = mp3.name
        files[k] = name
        print(f"[{i}/{len(todo)}] {v:7} {p[:70]}")
    man["voices"] = REPOS
    MANIFEST.write_text(json.dumps(man, ensure_ascii=False, indent=1) + "\n", "utf-8")
    print(f"Recorded {len(todo)}. {len(files)} clips in total.")


if __name__ == "__main__":
    main()
