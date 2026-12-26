"""Tempo de cada palavra falada -> src/legendas.json, com a grafia de <projeto>/tela.txt.
Uso: legendas.py <projeto> [audio]   (padrao: audio/voz.mp3). Lista onde a fala difere do texto."""
import difflib, json, os, re, subprocess, sys, unicodedata
import numpy as np
from faster_whisper import WhisperModel
if len(sys.argv) not in (2, 3): sys.exit(__doc__)
P = sys.argv[1]; A = os.path.join(P, sys.argv[2] if len(sys.argv) == 3 else "audio/voz.mp3")
for f in (A, f"{P}/tela.txt"):
    if not os.path.isfile(f): sys.exit(f"ERRO: falta {f}")
tela = open(f"{P}/tela.txt", encoding="utf-8").read().split()
pcm = np.frombuffer(subprocess.run(["ffmpeg", "-v", "error", "-i", A, "-ac", "1", "-ar", "16000", "-f", "f32le", "-"], capture_output=True, check=True).stdout, np.float32)
segs, _ = WhisperModel("medium", compute_type="int8").transcribe(pcm, language="pt", word_timestamps=True)
F = [(w.word.strip(), w.start, w.end) for s in segs for w in s.words]
if not F: sys.exit("ERRO: nenhuma fala encontrada")
lim = lambda x: re.sub(r"[^a-z0-9]", "", unicodedata.normalize("NFD", x.lower()).encode("ascii", "ignore").decode())
T = [None] * len(tela); dif = []
for op, a, b, c, d in difflib.SequenceMatcher(None, [lim(x) for x in tela], [lim(x[0]) for x in F], autojunk=False).get_opcodes():
    if op == "equal":
        for k in range(b - a): T[a + k] = F[c + k][1]
        continue
    dif.append(f"{F[min(c, len(F) - 1)][1]:6.2f}s  texto: {' '.join(tela[a:b]) or '-'}  |  ouvido: {' '.join(x[0] for x in F[c:d]) or '-'}")
    i = F[c][1] if c < len(F) else F[-1][2]; f = F[d - 1][2] if d > c else i
    n = sum(len(x) for x in tela[a:b]) or 1; ac = 0
    for k in range(a, b): T[k] = i + (f - i) * ac / n; ac += len(tela[k])
for i, p in enumerate(tela):  # "R$ 24,00" ouvido: o Whisper atrasa o numero; ele comeca logo depois do "R$"
    if lim(p).isdigit():
        k = max((k for k, x in enumerate(F) if x[1] <= T[i] + .01), default=0)
        c = [x for x in F[max(0, k - 3):k + 1] if x[0].startswith(("R", "$")) and lim(x[0]) in ("r", "") and T[i] - x[1] < 1.2]
        if c: T[i] = c[0][1] + .27
fim = F[-1][2]; B = []; frase = []; blocos = []
def parte(x):
    """Divide a frase em blocos de ate 8 palavras, sem deixar palavra solta; prefere cortar na virgula."""
    if len(x) <= 8: return [x]
    m = len(x) / 2; c = min(range(3, len(x) - 2), key=lambda k: abs(k - m) - (2.5 if tela[x[k - 1]][-1] in ",;" else 0) + (2 if len(tela[x[k - 1]]) <= 3 and tela[x[k - 1]][-1] not in ",;" else 0))
    return parte(x[:c]) + parte(x[c:])
for i, p in enumerate(tela):
    frase.append(i)
    if p[-1] in ".!?:" or i == len(tela) - 1: blocos += parte(frase); frase = []
for x in blocos:
    u = x[-1]; prox = T[u + 1] if u + 1 < len(tela) else fim + .4
    B.append({"ate": round(float(min(prox - .04, T[u] + 1.6)), 2), "p": [[tela[k], round(float(T[k]), 2)] for k in x]})
json.dump(B, open(f"{P}/src/legendas.json", "w"), ensure_ascii=False, indent=0)
for b in B: print(" ".join(f"{p}|{t:.2f}" for p, t in b["p"]), f"=> {b['ate']:.2f}")
print(f"\nfim da fala: {fim:.2f} s"); print("DIFERENÇAS (ouvir cada uma; números por extenso são normais):" if dif else "fala igual ao texto"); print("\n".join(dif))
