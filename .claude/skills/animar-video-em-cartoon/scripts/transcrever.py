"""Transcreve analise/a.wav por trechos, cortando nas pausas. Uso: PY transcrever.py <projeto>
Gera analise/palavras_brutas.json: [[palavra, inicio, fim], ...]"""
import json, sys, wave
import numpy as np, mlx_whisper
P = sys.argv[1]
A = np.frombuffer(wave.open(f"{P}/analise/a.wav").readframes(10**9), np.int16).astype(np.float32) / 32768
e = np.array([np.sqrt((A[i:i + 1600] ** 2).mean()) for i in range(0, len(A), 1600)])
fim, cortes = len(e), [0]
while fim - cortes[-1] > 120:
    a = cortes[-1] + 50
    cortes.append(a + int(np.argmin(e[a:a + 70])))
cortes.append(fim)
W = []
for a, b in zip(cortes, cortes[1:]):
    if e[a:b].max() < .01: continue
    r = mlx_whisper.transcribe(A[a * 1600:b * 1600], path_or_hf_repo="mlx-community/whisper-large-v3-turbo", language="pt", word_timestamps=True, condition_on_previous_text=False)
    w = [[x["word"].strip(), round(a / 10 + float(x["start"]), 2), round(a / 10 + float(x["end"]), 2)] for s in r["segments"] for x in s["words"]]
    W += w
    print(f"\n[{a/10:.1f}-{b/10:.1f}] " + " ".join(f"{x[0]}@{x[1]}" for x in w))
if not W: sys.exit("ERRO: nenhuma palavra encontrada")
json.dump(W, open(f"{P}/analise/palavras_brutas.json", "w"), ensure_ascii=False)
print(f"\nTRANSCRICAO OK: {len(W)} palavras")
