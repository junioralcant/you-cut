"""Alinha o texto de LEG à voz, palavra por palavra, e reescreve analise/palavras_brutas.json (a versão anterior fica guardada).
O Whisper abre a boca de 0,05 a 0,5 s antes da voz e perde palavras curtas. Uso: PYVOZ alinhar_falas.py <projeto>
Rodar depois de fechar LEG e antes de preparar_dados.py. Na primeira vez baixa um modelo de 1,2 GB.
Palavra acertada à mão, com o dono como quarto item, não é tocada."""
import json, os, re, sys, unicodedata, wave
sys.dont_write_bytecode = True
import numpy as np, torch
from torchaudio.pipelines import MMS_FA as M
from roteiro_leg import ler
P = sys.argv[1]; B = f"{P}/analise/palavras_brutas.json"
A = np.frombuffer(wave.open(f"{P}/analise/a.wav").readframes(10**9), np.int16) / 32768
tudo = json.load(open(B)) if os.path.exists(B) else []; mao = [v for v in tudo if len(v) > 3]; velhas = [v for v in tudo if len(v) == 3]
so = lambda w: re.sub("[^a-z]", "", unicodedata.normalize("NFD", w.lower()))
m, tok, al = M.get_model(with_star=False), M.get_tokenizer(), M.get_aligner(); W = []; difs = []
for a, b, q, t in ler(P):
    ws = [w for w in t.split() if so(w)]
    if any(c.isdigit() for c in t): print(f"NUMERO {a:.2f}: escrever por extenso não é preciso, mas a palavra com algarismo fica com o tempo do Whisper")
    if not ws: continue
    x0 = max(0, a - .15); x = torch.tensor(A[int(x0 * 16000):int((b + .15) * 16000)].copy(), dtype=torch.float32)[None]
    try:
        with torch.inference_mode(): e, _ = m(x)
        sp = al(e[0], tok([so(w) for w in ws]))
    except Exception as ex: print(f"FALHOU {a:.2f} {t}: {ex}; ficou o tempo do Whisper"); W += [[*v[:3], q, 1] for v in velhas if a <= (v[1] + v[2]) / 2 < b]; continue
    r = x.shape[1] / e.shape[1] / 16000; g = []
    for w, s in zip(ws, sp): g.append([w, max(a, x0 + s[0].start * r), min(b + .04, x0 + s[-1].end * r), q, sum(k.score * len(k) for k in s) / sum(len(k) for k in s)])
    for i, w in enumerate(g):  # nota muito baixa numa palavra comprida: o alinhador chutou; vale o tempo do Whisper, se houver
        v = [z for z in velhas if so(z[0]) == so(w[0]) and abs(z[1] - w[1]) < .5]
        if v:
            z = min(v, key=lambda z: abs(z[1] - w[1])); difs.append(w[1] - z[1])
            if w[4] < .1 and len(so(w[0])) > 3 and (not i or z[1] >= g[i - 1][1] + .05): w[1], w[2] = z[1], z[2]
        if w[4] < .1 and len(so(w[0])) > 3: print(f'DUVIDA {w[1]:.2f}: "{w[0]}" não casa com o som (nota {w[4]:.2f}); conferir o texto')
    W += [[w, c, d, q, n] for w, c, d, q, n in g] + [[*v[:3], q, 1] for v in velhas if any(k.isdigit() for k in v[0]) and a <= (v[1] + v[2]) / 2 < b]
W.sort(key=lambda w: w[1]); out = []
for i, (w, a, b, q, _) in enumerate(W):
    n = W[i + 1] if i + 1 < len(W) else None; e = b + .04
    if n: e = n[1] if n[3] == q and n[1] - b < .13 else min(e, n[1])  # não fecha a boca entre palavras coladas
    out.append([w, round(max(0, a - .01), 2), round(max(e, a + .05), 2)])
out = sorted([w for w in out if not any(w[1] < z[2] - .02 and w[2] > z[1] + .02 and so(w[0]) == so(z[0]) for z in mao)] + mao, key=lambda w: w[1])
if tudo:
    k = 1
    while os.path.exists(f"{P}/analise/palavras_brutas-antes{k}.json"): k += 1
    json.dump(tudo, open(f"{P}/analise/palavras_brutas-antes{k}.json", "w"), ensure_ascii=False)
json.dump(out, open(B, "w"), ensure_ascii=False)
d = np.array(difs or [0]); print(f"ALINHADO OK: {len(out)} palavras; a boca mudou {np.abs(d).mean():.2f} s em média, {np.abs(d).max():.2f} s no pior ponto. Agora: preparar_dados.py")
