"""Gera src/palavras.json (boca), src/rms.json e src/voz.json (pulso da voz). Quem fala cada palavra vem de LEG. Uso: PY preparar_dados.py <projeto>
Palavra acertada à mão em palavras_brutas.json leva o dono como quarto item, ["Foi,", 1.66, 1.86, "s"]: fica como está e pode cair por cima da fala do outro."""
import json, sys, wave
import numpy as np
sys.dont_write_bytecode = True
from roteiro_leg import gestos, ler
P = sys.argv[1]; L = ler(P); G = gestos(P); A = np.frombuffer(wave.open(f"{P}/analise/a.wav").readframes(10**9), np.int16) / 32768
vol = lambda t, d: float(np.sqrt((A[int(t * 16000):int((t + d) * 16000) + 1] ** 2).mean())) if int(t * 16000) < len(A) else 0.
def comeco(a, b):
    """O Whisper começa a palavra dentro do silêncio: a boca só abre quando a voz soa."""
    lim = max(.012, .12 * max(vol(t, .05) for t in np.arange(a, b, .05))); t = a
    while t < b and vol(t, .03) < lim: t += .01
    return round(float(t), 2) if b - t >= .06 else a
W = sorted(json.load(open(f"{P}/analise/palavras_brutas.json")), key=lambda w: w[1]); out = [w[:4] for w in W if len(w) > 3]; W = [w for w in W if len(w) == 3]
for i, (w, a, b) in enumerate(W):
    if i + 1 < len(W): b = min(b, W[i + 1][1])
    if b - a <= .02: continue
    a = comeco(a, b); m = (a + b) / 2; q = min(L, key=lambda l: max(l[0] - m, m - l[1], 0))[2]
    if q == "p":
        for g, x, y in G:
            if a < y and b > x:  # a palavra não passa por cima do gesto: fica com o lado maior que sobra
                a0, b0 = a, b; a, b = (a, x) if x - a >= b - y else (y, b)
                print(f'ENCAIXE: "{w}" {a0:.2f}-{b0:.2f} cruza a {g} {x:.2f}-{y:.2f}: ' + (f"ficou {a:.2f}-{b:.2f}" if b - a > .04 else "saiu da boca <<< conferir o segundo do gesto ou da palavra"))
        if b - a <= .04: continue
    out.append([w, a, b, q])
out.sort(key=lambda w: w[1])
json.dump(out, open(f"{P}/src/palavras.json", "w"), ensure_ascii=False)
n = 16000 / 30
R = [round(float(np.sqrt((A[int(i * n):int((i + 1) * n)] ** 2).mean())), 3) for i in range(int(len(A) / n))]
json.dump(R, open(f"{P}/src/rms.json", "w"))
# pulso da voz a 60 por segundo, sem o ruído de fundo e relativo ao mais alto em volta (0 a 1): fala baixa mexe a boca tanto quanto a alta
F = np.fft.rfft(A); f = np.fft.rfftfreq(len(A), 1 / 16000); F[(f < 350) | (f > 3800)] = 0; B = np.fft.irfft(F, len(A)); n = int(len(A) / 16000 * 60)
v = np.array([np.sqrt((B[max(0, int((i / 60 - .012) * 16000)):int((i / 60 + .022) * 16000)] ** 2).mean()) for i in range(n)])
v = np.convolve(np.maximum(0, v - np.percentile(v, 8) * 1.25), [.25, .5, .25], "same"); m = np.array([max(v[max(0, i - 13):i + 14].max(), .003) for i in range(n)])
json.dump([round(float(x), 2) for x in (v / m) ** .7], open(f"{P}/src/voz.json", "w"))
sem = [f"{a:.1f}s {t}" for a, b, q, t in L if not any(a - .2 <= w[1] < b + .2 for w in out)]
for x in sem: print("SUSPEITO: legenda sem palavra na transcrição (a boca não vai mexer):", x)
print(f"DADOS OK: {len(out)} palavras, {len(R)} quadros")
