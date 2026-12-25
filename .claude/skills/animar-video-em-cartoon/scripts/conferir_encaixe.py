"""Confere o encaixe entre som, fala e gesto no roteiro pronto. Uso: PY conferir_encaixe.py <projeto> (depois de preparar_dados.py)
VOZ SEM BOCA: som de voz em que ninguém mexe a boca. GESTO x FALA: legenda ou palavra em cima de escarrada ou cuspida.
GESTO SEM SOM e SOM SEM GESTO: o que o relatório ouviu e o roteiro não tem, ou o contrário."""
import json, os, re, sys, wave
import numpy as np
sys.dont_write_bytecode = True
from roteiro_leg import gestos, ler
if len(sys.argv) != 2: sys.exit("ERRO: uso: conferir_encaixe.py <projeto>")
P = sys.argv[1]; L = ler(P); G = gestos(P); s = open(f"{P}/src/roteiro.ts").read(); W = json.load(open(f"{P}/src/palavras.json"))
if not W: sys.exit("ERRO: src/palavras.json vazio; rodar preparar_dados.py")
x = np.frombuffer(wave.open(f"{P}/analise/a.wav").readframes(10**9), np.int16) / 32768; n = 0; o = []
num = lambda nome: [float(v) for v in re.findall(r"[\d.]+", (re.search(nome + r"[^=\n]*= \[([^\]]*)\]", s) or ["", ""])[1])]
bat = num("BATIDAS"); J = re.search(r"JOGADA[^=\n]*= (.*)", s); J = J[1] if J else ""; toq = re.search(r"toques: \[([^\]]*)\]", J); toq = [float(v) for v in re.findall(r"[\d.]+", toq[1])] if toq else []
solta = re.search(r"jogada\(\s*([\d.]+)|solta: ([\d.]+)", J); solta = float(solta[1] or solta[2]) if solta else None
# 1. voz sem boca
def viz(t, dep):
    k = [w for w in W if (w[1] >= t - .05 if dep else w[2] <= t + .1)]
    return f'"{(k[0] if dep else k[-1])[0]}" ({(k[0] if dep else k[-1])[3]})' if k else "nada"
T = []
for i in range(0, len(x) - 800, 320):
    y = x[i:i + 800]; e = np.sqrt((y ** 2).mean()); y = y - y.mean(); c = np.correlate(y, y, "full")[799:]; T.append((i / 16000 + .025, e, c[40:200].max() / (c[0] + 1e-9)))
boca = lambda t: any(a - .05 <= t < b + .05 for _, a, b, _ in W) or any(a - .05 <= t <= b + .15 for _, a, b in G) or any(abs(t - b) < .1 for b in bat + toq)
at = []
def fecha():
    global at, n
    if at and at[-1][0] - at[0][0] >= .1 and np.percentile([k[1] for k in at], 75) > .5: n += 1; a, b = at[0][0], at[-1][0]; o.append((a, f"VOZ SEM BOCA {a:.2f}-{b:.2f}: entre {viz(a, 0)} e {viz(b, 1)}"))
    at = []
for t, e, v in T:
    if e > .05 and v > .3 and not boca(t):
        if at and t - at[-1][0] > .07: fecha()
        at.append((t, v))
fecha()
# 2. gesto em cima de fala do pedreiro
for g, a, b in G:
    for u, v, q, tx in L:
        if q == "p" and min(b, v) - max(a, u) > .12: n += 1; o.append((a, f'GESTO x FALA: {g} {a:.2f}-{b:.2f} com a legenda "{tx}" ({u:.2f}-{v:.2f}); dividir ou encurtar a legenda, ou corrigir o segundo do gesto'))
    if g == "escarrada":
        k = [e for t, e, _ in T if a <= t <= b]
        if k and np.mean(np.array(k) > .02) < .5: n += 1; o.append((a, f"GESTO SEM SOM: escarrada {a:.2f}-{b:.2f} sem ruído no áudio"))
# 3. o que o relatório ouviu e não virou gesto
R = f"{P}/analise/relatorio.json"
if os.path.exists(R):
    R = json.load(open(R)); perto = lambda t, l, d: any(abs(t - k) <= d for k in l)
    for a, b in R["gestos"]["escarra"]:
        if not any(g == "escarrada" and u < b and v > a for g, u, v in G): n += 1; o.append((a, f"SOM SEM GESTO: possível escarrada {a:.2f}-{b:.2f}"))
    for t in R["gestos"]["batidas"]:
        if not perto(t, bat + toq, .08): n += 1; o.append((t, f"SOM SEM GESTO: batida de metal {t:.2f}"))
    for q in R.get("quedas", []):
        if not (solta and solta < q[0] < solta + 1.2): n += 1; o.append((q[0], f"SOM SEM GESTO: metal caindo {q}"))
        elif toq and not perto(q[0], toq, .05): n += 1; o.append((q[0], f"FORA DE TEMPO: a colher toca o chão em {toq[0]} e o som é em {q[0]}"))
for _, l in sorted(o): print(l)
print(f"ENCAIXE OK: {n} pontos a resolver" if n else "ENCAIXE OK: nenhum ponto a resolver")
