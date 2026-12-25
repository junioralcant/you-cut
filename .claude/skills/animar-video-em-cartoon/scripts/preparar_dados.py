"""Gera src/palavras.json (boca) e src/rms.json. Quem fala cada palavra vem de LEG. Uso: PY preparar_dados.py <projeto>"""
import json, sys, wave
import numpy as np
sys.dont_write_bytecode = True
from roteiro_leg import gestos, ler
P = sys.argv[1]; L = ler(P); G = gestos(P); W = sorted(json.load(open(f"{P}/analise/palavras_brutas.json")), key=lambda w: w[1]); out = []
for i, (w, a, b) in enumerate(W):
    if i + 1 < len(W): b = min(b, W[i + 1][1])
    if b - a <= .02: continue
    m = (a + b) / 2; q = min(L, key=lambda l: max(l[0] - m, m - l[1], 0))[2]
    if q == "p":
        for g, x, y in G:
            if a < y and b > x:  # a palavra não passa por cima do gesto: fica com o lado maior que sobra
                a0, b0 = a, b; a, b = (a, x) if x - a >= b - y else (y, b)
                print(f'ENCAIXE: "{w}" {a0:.2f}-{b0:.2f} cruza a {g} {x:.2f}-{y:.2f}: ' + (f"ficou {a:.2f}-{b:.2f}" if b - a > .04 else "saiu da boca <<< conferir o segundo do gesto ou da palavra"))
        if b - a <= .04: continue
    out.append([w, a, b, q])
json.dump(out, open(f"{P}/src/palavras.json", "w"), ensure_ascii=False)
A = np.frombuffer(wave.open(f"{P}/analise/a.wav").readframes(10**9), np.int16) / 32768; n = 16000 / 30
R = [round(float(np.sqrt((A[int(i * n):int((i + 1) * n)] ** 2).mean())), 3) for i in range(int(len(A) / n))]
json.dump(R, open(f"{P}/src/rms.json", "w"))
sem = [f"{a:.1f}s {t}" for a, b, q, t in L if not any(a - .2 <= w[1] < b + .2 for w in out)]
for x in sem: print("SUSPEITO: legenda sem palavra na transcrição (a boca não vai mexer):", x)
print(f"DADOS OK: {len(out)} palavras, {len(R)} quadros")
