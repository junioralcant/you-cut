"""Compara cada legenda com uma nova transcrição do trecho. Uso: PY conferir_legendas.py <projeto> [parte/total]"""
import difflib, re, sys, unicodedata, wave
import numpy as np, mlx_whisper
sys.dont_write_bytecode = True
from roteiro_leg import ler
P = sys.argv[1]; k, n = map(int, (sys.argv[2] if len(sys.argv) > 2 else "1/1").split("/"))
A = np.frombuffer(wave.open(f"{P}/analise/a.wav").readframes(10**9), np.int16).astype(np.float32) / 32768
e = np.array([np.sqrt((A[i:i + 320] ** 2).mean()) for i in range(0, len(A) - 320, 160)])
def nor(s): return re.findall(r"\w+", unicodedata.normalize("NFD", s.lower()).encode("ascii", "ignore").decode())
L = ler(P); T = L[len(L) * (k - 1) // n:len(L) * k // n]; ruins = 0
for a, b, q, t in T:
    x = A[int(max(0, a - .15) * 16000):int((b + .15) * 16000)]
    r = mlx_whisper.transcribe(x, path_or_hf_repo="mlx-community/whisper-large-v3-turbo", language="pt", condition_on_previous_text=False)["text"].strip()
    v = difflib.SequenceMatcher(None, nor(t), nor(r)).ratio(); mudo = e[int(a * 100):int(b * 100)].max(initial=0) < .012
    m = "SUSPEITO" if v < .8 else "ok"; m = "SEM SOM" if mudo else m; ruins += m != "ok"
    print(f"{m:8} {v:.2f} {a:6.2f}-{b:6.2f} {q} | {t} || {r}")
print(f"CONFERENCIA OK: {len(T)} legendas, {ruins} para revisar")
