"""Põe o áudio "Dá like! ... dá like, por favor" sob a joinha do fecho. Uso: PY juntar_final.py <projeto> [audio.m4a]
Lê o segundo de ...joinha(t) em src/roteiro.ts e iguala o volume ao da voz. Parte sempre de public/audio-original.wav: pode repetir sem acumular."""
import os, re, shutil, subprocess, sys, wave
import numpy as np
if len(sys.argv) not in (2, 3): sys.exit("ERRO: uso: juntar_final.py <projeto> [audio]")
P = sys.argv[1]; X = sys.argv[2] if len(sys.argv) == 3 else os.path.join(os.path.dirname(os.path.abspath(__file__)), "../assets/da-like.m4a")
s = open(f"{P}/src/roteiro.ts").read(); J = re.findall(r"\.\.\.joinha\(\s*([\d.]+)\s*\)", s); D = re.search(r"CONFIG = \{duracao: ([\d.]+)", s)
if len(J) != 1 or not D: sys.exit("ERRO: o roteiro precisa de uma ...joinha(t) e de CONFIG.duracao")
t = float(J[0]) + .12; D = float(D[1]); O = f"{P}/public/audio-original.wav"
if not os.path.exists(O): shutil.copy(f"{P}/public/audio.wav", O)
def le(f):
    r = subprocess.run(["ffmpeg", "-v", "error", "-i", f, "-ac", "2", "-ar", "48000", "-f", "f32le", "-"], capture_output=True)
    if r.returncode or not r.stdout: sys.exit(f"ERRO: áudio não lido: {f}")
    return np.frombuffer(r.stdout, np.float32).reshape(-1, 2)
def nivel(x):
    m = x.mean(1); n = len(m) // 2400; e = np.sqrt((m[:n * 2400].reshape(n, 2400) ** 2).mean(1)); e = e[e > .01]
    return np.percentile(e, 80) if len(e) else sys.exit("ERRO: áudio sem som")
a, b = le(O), le(X)
if t + len(b) / 48000 > D: sys.exit(f"ERRO: o áudio acaba em {t + len(b) / 48000:.2f} s e o vídeo em {D} s; aumentar CONFIG.duracao")
b = b * min(nivel(a) / nivel(b) * 1.1, .95 / abs(b).max()); y = np.zeros((int(D * 48000), 2), np.float32); n = min(len(a), len(y)); y[:n] = a[:n]
i = int(t * 48000); y[i:i + len(b)] += b
w = wave.open(f"{P}/public/audio.wav", "wb"); w.setnchannels(2); w.setsampwidth(2); w.setframerate(48000); w.writeframes((np.clip(y, -1, 1) * 32767).astype("<i2").tobytes()); w.close()
print(f"FINAL OK: áudio de {t:.2f} a {t + len(b) / 48000:.2f} s; vídeo de {D} s")
