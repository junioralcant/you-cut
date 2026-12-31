"""Confere, a cada 0,1 s, se a voz é de quem está mexendo a boca, e se a boca ou a legenda começa antes da voz.
Uso: PYVOZ conferir_falas.py <projeto> [--recorte x,y,l,a]   (depois de preparar_dados.py; recorte dos rostos no original, de 0 a 1)
     acrescentar vistos=1.21,40.3 com o segundo de cada TROCADO? já visto na boca do ator e que está certo
     python3 conferir_falas.py <projeto> --em-dia             (diz se a conferência vale para as falas atuais e se sobrou TROCADO?)
Cada linha tem uma folha em analise/falas/ com o rosto dos atores a 10 quadros por segundo: quem mexe a boca ali é quem fala."""
import glob, hashlib, json, os, subprocess, sys, warnings, wave
sys.dont_write_bytecode = True
from roteiro_leg import ler
if len(sys.argv) < 2: sys.exit("ERRO: uso: conferir_falas.py <projeto> [--recorte x,y,l,a | --em-dia]")
P = sys.argv[1]; L = ler(P); W = json.load(open(f"{P}/src/palavras.json")); SELO = f"{P}/analise/falas_conferidas.json"
marca = hashlib.md5(json.dumps([L, W]).encode()).hexdigest()
if "--em-dia" in sys.argv:
    s = json.load(open(SELO)) if os.path.exists(SELO) else {}; ok = s.get("marca") == marca
    if ok and s.get("trocados"): sys.exit("ERRO: fala na boca errada sem resolver em " + ", ".join(f"{k:.2f}" for k in s["trocados"]) + " s; ver a boca do ator na folha e corrigir o dono, ou rodar de novo com vistos=<segundos> se estiver certo")
    sys.exit(0 if ok or len({l[2] for l in L}) < 2 else "ERRO: as falas mudaram ou nunca foram conferidas; rodar PYVOZ conferir_falas.py <projeto> e resolver cada linha")
vistos = [float(v) for a in sys.argv if a.startswith("vistos=") for v in a[7:].split(",") if v]
rec = [float(v) for v in sys.argv[sys.argv.index("--recorte") + 1].split(",")] if "--recorte" in sys.argv else [0, .05, 1, .5]
warnings.filterwarnings("ignore")
import numpy as np
A = np.frombuffer(wave.open(f"{P}/analise/a.wav").readframes(10**9), np.int16).astype(np.float32) / 32768
rms = lambda a, b: float(np.sqrt((A[max(0, int(a * 16000)):max(1, int(b * 16000))] ** 2).mean() + 1e-12))
Q = sorted({l[2] for l in L}); o = []
if len(Q) > 1:
    import torch
    from pyannote.audio import Inference, Model
    ck = glob.glob(os.path.expanduser("~/.cache/huggingface/hub/models--pyannote--wespeaker-voxceleb-resnet34-LM/snapshots/*/pytorch_model.bin"))
    inf = Inference(Model.from_pretrained(ck[0] if ck else "pyannote/wespeaker-voxceleb-resnet34-LM"), window="whole")
    def emb(a, b):
        x = A[max(0, int(a * 16000)):int(b * 16000)]; x = np.tile(x, int(np.ceil(24000 / len(x)))) if len(x) < 24000 else x.copy()
        v = np.asarray(inf({"waveform": torch.tensor(x)[None], "sample_rate": 16000})).ravel(); return v / np.linalg.norm(v)
    # referência de cada voz: as legendas compridas que combinam com as do mesmo personagem
    R = {}
    for q in Q:
        c = sorted([l for l in L if l[2] == q], key=lambda l: l[0] - l[1])[:10]; c = [l for l in c if l[1] - l[0] >= .9] or c[:2]
        E = np.array([emb(l[0], l[1]) for l in c]); m = np.median(E @ E.T, 1); E = E[m >= np.median(m) - .1]; R[q] = E.mean(0) / np.linalg.norm(E.mean(0))
    # turnos: palavras seguidas da mesma pessoa; a janela não passa do turno, para a voz do vizinho não vazar
    T = []
    for w in W:
        if T and T[-1][2] == w[3] and w[1] - T[-1][1] < .6: T[-1][1] = w[2]; T[-1][3].append(w)
        else: T.append([w[1], w[2], w[3], [w]])
    for a, b, q, ws in T:
        D = []
        for k in range(max(1, round((b - a) * 10))):
            t = a + .05 + k * .1; i, f = max(a, t - .25), min(b, t + .25)
            if f - i < .5: i, f = (a, min(b, a + .5)) if i == a else (max(a, b - .5), b)
            if rms(t - .05, t + .05) > .012 and f - i > .08: v = emb(i, f); s = {p: float(v @ R[p]) for p in Q}; g = max((p for p in Q if p != q), key=s.get); D.append((t, s[q] - s[g], g))
        i = 0
        while i < len(D):
            j = i
            while j < len(D) and D[j][1] < .06 and (j == i or D[j][0] - D[j - 1][0] < .25): j += 1
            if j > i:
                m = float(np.mean([d[1] for d in D[i:j]])); x, y = D[i][0] - .05, D[j - 1][0] + .05; ruim = sum(d[1] < -.03 for d in D[i:j])
                if y - x > .15 and (ruim >= 2 or (y - x >= .35 and m < .04)):
                    tx = " ".join(w[0] for w in ws if w[2] > x + .03 and w[1] < y - .03); o.append((x, y, f'{"TROCADO?" if m < -.05 else "DUVIDA"} {x:.2f}-{y:.2f} boca={q} voz={D[i][2]} ({m:+.2f}): "{tx}"'))
            i = max(j, i + 1)
# boca ou legenda antes da voz: o começo da palavra ou da legenda cai no silêncio
def adianta(a, b):
    lim = max(.012, .12 * max(rms(t, t + .05) for t in np.arange(a, max(b, a + .06), .05))); t = a
    while t < b and rms(t, t + .03) < lim: t += .01
    return t - a
for w in W:
    d = adianta(w[1], w[2])
    if d >= .12: o.append((w[1], w[2], f'ADIANTADA boca {w[1]:.2f}: "{w[0]}" ({w[3]}) só soa em {w[1] + d:.2f}'))
for a, b, q, t in L:
    ws = [w for w in W if w[3] == q and w[1] < b and w[2] > a]
    if not ws: continue
    d = ws[0][1] + adianta(ws[0][1], ws[0][2]) - a
    if d >= .25: o.append((a, a + d, f'ADIANTADA legenda {a:.2f}: "{t}" só soa em {a + d:.2f}'))
    f = min((l[0] for l in L if l[0] >= b - .001 and l[2] != q), default=9e9)
    k = [w for w in W if w[3] == q and a <= w[1] < b and w[2] > f + .1]
    if k: o.append((f, k[-1][2], f'ATRASADA: "{k[-1][0]}" ({q}) ainda soa quando entra a legenda da outra pessoa em {f:.2f}'))
o.sort(key=lambda l: l[0]); V = next((f"{P}/{n}" for n in sorted(os.listdir(P)) if n.startswith("original.")), None); D = f"{P}/analise/falas"; os.makedirs(D, exist_ok=True)
for n in glob.glob(f"{D}/fala_*.jpg"): os.remove(n)
J = []; x, y, l, h = rec
for a, b, m in o:
    n = ""
    if V and not m.startswith("ADIANTADA"):
        n = f"fala_{a:06.2f}.jpg"; i = max(0, a - .3); q = min(20, int((b - i + .3) * 10) + 1)
        J.append(subprocess.Popen(["ffmpeg", "-v", "error", "-y", "-ss", f"{i:.3f}", "-t", f"{q / 10 + .1:.2f}", "-i", V, "-vf", f"fps=10,crop=iw*{l}:ih*{h}:iw*{x}:ih*{y},scale=460:-2,drawtext=text='%{{pts\\:flt\\:{i:.2f}}}':fontsize=24:fontcolor=yellow:box=1:boxcolor=black,tile=5x{-(-q // 5)}:padding=3", "-frames:v", "1", "-update", "1", f"{D}/{n}"]))
        if len(J) == 4: [k.wait() for k in J]; J = []
    print(m + (f"  -> analise/falas/{n}" if n else ""))
[k.wait() for k in J]
json.dump(dict(marca=marca, linhas=[k[2] for k in o], trocados=[round(float(k[0]), 2) for k in o if k[2].startswith("TROCADO") and not any(abs(k[0] - v) < .15 for v in vistos)]), open(SELO, "w"), ensure_ascii=False, indent=1)
print(f"FALAS OK: {len(W)} palavras, {len(o)} pontos a resolver")
