"""Separa quem fala em cada trecho, sem rótulo prévio. Uso: PYVOZ separar_vozes.py <projeto> (lê e completa analise/frases.json; chamado por analisar.py)"""
import glob, json, os, sys, warnings, wave
warnings.filterwarnings("ignore")
import numpy as np, torch
from pyannote.audio import Inference, Model
P = sys.argv[1]; F = json.load(open(f"{P}/analise/frases.json"))
ck = glob.glob(os.path.expanduser("~/.cache/huggingface/hub/models--pyannote--wespeaker-voxceleb-resnet34-LM/snapshots/*/pytorch_model.bin"))
inf = Inference(Model.from_pretrained(ck[0] if ck else "pyannote/wespeaker-voxceleb-resnet34-LM"), window="whole")
A = np.frombuffer(wave.open(f"{P}/analise/a.wav").readframes(10**9), np.int16).astype(np.float32) / 32768
def emb(a, b):
    x = A[int(a * 16000):int(b * 16000)]
    if len(x) < 24000: x = np.tile(x, int(np.ceil(24000 / max(1, len(x)))))
    v = np.asarray(inf({"waveform": torch.tensor(x.copy())[None], "sample_rate": 16000})).ravel(); return v / np.linalg.norm(v)
E = np.array([emb(f["a"], f["b"]) for f in F]); d = np.array([f["b"] - f["a"] for f in F]); S = E @ E.T
longos = np.where(d >= min(.9, np.median(d)))[0]
# começa pelo par de trechos longos com vozes mais diferentes
i, j = min(((i, j) for i in longos for j in longos if i < j), key=lambda k: S[k])
q = np.where(S[:, i] >= S[:, j], 0, 1)
for _ in range(30):
    C = [sum((E[k] * min(d[k], 2) for k in longos if q[k] == g), np.zeros(E.shape[1])) for g in (0, 1)]; C = np.array([c / (np.linalg.norm(c) + 1e-9) for c in C]); n = (E @ C.T).argmax(1)
    if (n == q).all(): break
    q = n
# frase com duas vozes: parte na palavra em que o timbre muda, se os dois lados forem claros
N2 = []
for f in F:
    ws = f["ws"]; best = None
    for k in range(1, len(ws)):
        c = ws[k][1]
        if c - f["a"] < .6 or f["b"] - c < .6: continue
        u, v = emb(f["a"], c) @ C.T, emb(c, f["b"]) @ C.T; du, dv = u[0] - u[1], v[0] - v[1]
        if du * dv < 0 and min(abs(du), abs(dv)) > .15 and (best is None or abs(du) + abs(dv) > best[0]): best = (abs(du) + abs(dv), k)
    if best: k = best[1]; c = round(ws[k][1], 2); N2 += [dict(a=f["a"], b=round(c - .02, 2), ws=ws[:k]), dict(a=c, b=f["b"], ws=ws[k:])]
    else: N2.append(f)
if len(N2) != len(F): F = N2; E = np.array([emb(f["a"], f["b"]) for f in F]); d = np.array([f["b"] - f["a"] for f in F])
s = E @ C.T; q = s.argmax(1); principal = int(d[q == 1].sum() > d[q == 0].sum())
for k, f in enumerate(F): f["q"] = "p" if q[k] == principal else "s"; f["certeza"] = round(float(abs(s[k, 0] - s[k, 1])), 2)
json.dump(F, open(f"{P}/analise/frases.json", "w"), ensure_ascii=False); print("SEPARACAO OK")
