"""Relatório único do vídeo: falas com quem fala, batidas da colher, escarradas, cuspidas e folha dos momentos suspeitos.
Uso: PY analisar.py <projeto> [PYVOZ]
Gera analise/relatorio.json (rascunho.py usa), analise/relatorio.txt e analise/suspeitos.jpg."""
import json, os, re, subprocess, sys, tempfile, wave
import numpy as np
from scipy.signal import butter, find_peaks, sosfilt
if len(sys.argv) < 2: sys.exit("ERRO: uso: analisar.py <projeto> [PYVOZ]")
P = sys.argv[1]; AQ = os.path.dirname(os.path.abspath(__file__)); VOZ = sys.argv[2] if len(sys.argv) > 2 else next((v for v in map(os.path.expanduser, ("~/.cache/pyannote-venv/bin/python", "~/Documents/YouCut/.venv/bin/python")) if os.path.exists(v)), sys.executable)
BR = f"{P}/analise/palavras_brutas.json"
if not os.path.exists(BR) and subprocess.run([sys.executable, f"{AQ}/transcrever.py", P], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL).returncode: sys.exit("ERRO: transcrição falhou; rodar transcrever.py para ver o motivo")
W = []
for w in json.load(open(BR)):
    if W and w[0].startswith("-"): W[-1][0] += w[0]; W[-1][2] = w[2]
    elif re.search(r"\w", w[0]): W.append(w)
x = np.frombuffer(wave.open(f"{P}/analise/a.wav").readframes(10**9), np.int16).astype(np.float32) / 32768
# o Whisper estica a palavra sobre o silêncio: limita pela quantidade de letras
teto = lambda w: min(w[2], w[1] + .3 + .085 * len(w[0]))
f = np.fft.rfftfreq(800, 1 / 16000); jan = np.hanning(800); R = []
for i in range(0, len(x) - 800, 320):
    s = x[i:i + 800]; e = np.sqrt((s ** 2).mean()); p = abs(np.fft.rfft(s * jan)) ** 2 + 1e-12; m = f > 120; y = s - s.mean(); ac = np.correlate(y, y, "full")[799:]
    R.append((i / 16000 + .025, e, (f[m] * p[m]).sum() / p[m].sum(), ac[40:200].max() / (ac[0] + 1e-9)))
R = np.array(R); t = R[:, 0]
def grupos(ok, falha, dmin):
    G, i = [], 0
    while i < len(ok):
        if not ok[i]: i += 1; continue
        u = j = i
        while j + 1 < len(ok) and j - u < falha:
            j += 1
            if ok[j]: u = j
        if t[u] - t[i] >= dmin: G.append((i, u))
        i = u + 1
    return G
def fora():
    o = np.ones(len(t), bool)
    for w in W: o &= ~((t > w[1] - .04) & (t < teto(w) + .04))
    return o
# 1. falas que a transcrição perdeu: som com voz fora das palavras
import mlx_whisper
novas = []; livre = fora()
for i, u in grupos(livre & (R[:, 3] > .68) & (R[:, 1] > .03), 6, .1):
    a, b = max(0, t[i] - .25), t[u] + .3
    r = mlx_whisper.transcribe(x[int(a * 16000):int(b * 16000)], path_or_hf_repo="mlx-community/whisper-large-v3-turbo", language="pt", word_timestamps=True, condition_on_previous_text=False)
    for s in r["segments"]:
        if s.get("no_speech_prob", 0) > .6 or s.get("avg_logprob", 0) < -1.1: continue
        for w in s["words"]:
            c = [w["word"].strip(), round(a + float(w["start"]), 2), round(a + float(w["end"]), 2)]; m = (c[1] + min(c[2], c[1] + .3)) / 2; k = min(len(t) - 1, int(m * 50))
            if re.search(r"\w", c[0]) and livre[max(0, k - 2):k + 3].any(): novas.append(c)
nor = lambda s: re.sub(r"\W", "", s.lower())
if novas:
    for w in W: w[2] = teto(w)
    # mesma palavra a menos de 1 s: não é repetição, é o tempo certo de uma palavra que o Whisper esticou
    uso = []
    for n in novas:
        k = next((w for w in W if nor(w[0]) == nor(n[0]) and abs(w[1] - n[1]) < 1 and id(w) not in uso), None)
        if k: k[1:] = n[1:]; uso.append(id(k)); n[0] = ""
    novas = [n for i, n in enumerate(novas) if n[0] and not any(nor(n[0]) == nor(m[0]) and abs(n[1] - m[1]) < .4 for m in novas[:i])]
W = sorted(W + novas, key=lambda w: w[1]); json.dump(W, open(BR, "w"), ensure_ascii=False)
# 2. escarrada: som rouco, sustentado, quase todo fora das palavras
livre = fora(); esc = []
for i, u in grupos((R[:, 1] > .025) & (R[:, 3] < .62) & (R[:, 2] > 250) & (R[:, 2] < 1700), 5, .3):
    k = slice(i, u + 1); ok = (R[k, 3] < .62) & (R[k, 1] > .025)
    if np.median(R[k, 3]) < .52 and np.median(R[k, 1]) > .04 and ok.mean() > .7 and livre[k].mean() > .6: esc.append([round(max([float(t[i])] + [teto(w) + .05 for w in W if w[1] < t[i] + .1 and teto(w) < t[u] - .3]), 2), round(float(t[u]), 2)])
# a palavra que o Whisper esticou por cima da escarrada termina onde ela começa
for a, b in esc:
    for w in W:
        if w[1] < a - .05 < w[2]: w[2] = round(max(w[1] + .06, a - .02), 2)
json.dump(W, open(BR, "w"), ensure_ascii=False)
# 3. toques secos: colher no anel ou cuspida
SR, NN = 48000, 240
z = np.frombuffer(subprocess.run(["ffmpeg", "-v", "error", "-i", f"{P}/public/audio.wav", "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"], capture_output=True).stdout, np.float32)
def env(a, b): y = sosfilt(butter(4, [a, b], "bandpass", fs=SR, output="sos"), z) ** 2; m = len(y) // NN; return np.sqrt(y[:m * NN].reshape(m, NN).mean(1))
h, l = env(6500, 11000), env(200, 3000); C = []
def esp(i, n=2048):
    a = i * NN - 240; g = lambda k: abs(np.fft.rfft(np.resize(z[max(0, k):max(0, k) + n], n) * np.hanning(n))) ** 2
    d = np.maximum(g(a) - g(a - n - 480), 0)[int(2500 / SR * n):int(16000 / SR * n)]; d = np.log1p(d[:len(d) // 4 * 4].reshape(-1, 4).sum(1) * 50); d -= d.mean(); return d / (np.linalg.norm(d) + 1e-9)
for i in find_peaks(h, distance=16, prominence=.025)[0]:
    at = h[i] / (h[max(0, i - 6):max(1, i - 3)].mean() + 1e-5); d = i; ag = h[i] / (l[i] + 1e-5)
    while d < len(h) - 1 and h[d] > h[i] * .35: d += 1
    if at > 2.5 and (d - i) * 5 <= 55 and ag > .25: C.append(dict(t=round(float(i * NN / SR), 2), f=h[i], at=at, ag=ag, e=esp(i)))
# objeto de metal que cai: tom que continua soando ("s" e "t" da fala não têm tom); os quiques vêm em até 1 s
def tom(i, n=4096): k = (abs(np.fft.rfft(np.resize(z[i * NN + 240:i * NN + 240 + n], n) * np.hanning(n))) ** 2)[int(2500 / SR * n):int(14000 / SR * n)]; return k.max() / (np.median(k) + 1e-12)
quedas = []
for i in find_peaks(h, distance=10, prominence=.02)[0]:
    s = round(float(i * NN / SR), 2); at = h[i] / (h[max(0, i - 6):max(1, i - 3)].mean() + 1e-5); d = i
    if quedas and s - quedas[-1][0] <= 1:
        if h[i] > .12 * fq and at > 1.8 and s - quedas[-1][-1] >= .07: quedas[-1].append(s)
        continue
    while d < len(h) - 1 and h[d] > h[i] * .35: d += 1
    dur = (d - i) * 5
    if ((h[i] >= .1 and at >= 10 and dur > 55) or (h[i] >= .025 and at >= 5 and dur >= 120)) and tom(i) >= 900: quedas.append([s]); fq = h[i]
def perto(c):
    g = [c]
    for _ in range(4): g += [k for k in C if not any(k is j for j in g) and any(abs(k["t"] - j["t"]) < .3 for j in g)]
    return g[1:]
sem = [c for c in C if c["at"] > 25 and any(k["at"] > 9 for k in perto(c))]
for c in C: o = [c["e"] @ k["e"] for k in sem if k is not c]; c["sim"] = float(np.median(o)) if o else 0
bat, talvez = [], []
for c in C:
    g = [c] + [k for k in perto(c) if .4 <= k["ag"] <= 5.5 and k["f"] > .03]; metal = .4 <= c["ag"] <= 5.5 and c["f"] > .06
    if metal and len(g) > 1 and max(k["sim"] for k in g) >= .35: bat.append(c["t"])
    elif metal and c["at"] > 20 and c["f"] > .1 and c["ag"] >= .8 and c["sim"] >= .3: (bat if c["at"] > 100 else talvez).append(c["t"])
noq = lambda l: [b for b in l if not any(q[0] - .05 <= b <= q[-1] + .05 for q in quedas)]; 
# toque com voz por cima: a assinatura da colher acha o que o corte acima perde; vai para a lista a conferir
sys.dont_write_bytecode = True; from achar_colher import colher, no_inicio
ca, cb, cc = colher(P); json.dump(dict(provavel=sorted(ca + cb), talvez=cc, inicio=no_inicio(f"{P}/public/audio.wav")), open(f"{P}/analise/colher.json", "w"))
talvez = sorted(talvez + [v for v in ca + cb if not any(abs(v - w) < .08 for w in bat + talvez)]); bat, talvez = noq(bat), noq(talvez)
# 4. cuspida: estalo fraco até 4 s depois da escarrada; pode ser muda, por isso a folha de quadros
cos = []
for a, b in esc:
    k = [c for c in C if b < c["t"] < b + 4 and c["t"] not in bat and c["ag"] < 2 and c["at"] > 20]
    cos.append(dict(depois_de=b, t=k[0]["t"] if k else None))
# 5. frases e vozes
txt = lambda ws: " ".join(w[0] for w in ws)
def parte(ws):
    """Quebra frase comprida no melhor ponto: vírgula ou pausa, longe das pontas."""
    if len(txt(ws)) <= 46 or len(ws) < 4: return [ws]
    n = len(txt(ws)); nota = lambda k: (ws[k - 1][0][-1] in ",;:") * 1.2 + min(1, max(0, ws[k][1] - teto(ws[k - 1])) * 4) - abs(len(txt(ws[:k])) / n - .5) * 2.4
    k = max(range(2, len(ws) - 1), key=nota); return parte(ws[:k]) + parte(ws[k:])
B, at = [], []
for w in W:
    if at and (w[1] - teto(at[-1]) > .35 or re.search(r"[.?!…]$", at[-1][0]) or (w[0][0].isupper() and len(txt(at)) > 12)): B.append(at); at = []
    at.append(w)
if at: B.append(at)
F = [dict(a=round(ws[0][1], 2), b=round(max(ws[-1][1] + .15, teto(ws[-1])), 2), ws=ws) for b in B for ws in parte(b)]
for i, k in enumerate(F[:-1]): k["b"] = round(min(k["b"] + .15, F[i + 1]["a"] - .02), 2)
F = [k for k in F if k["b"] - k["a"] > .1]
json.dump(F, open(f"{P}/analise/frases.json", "w"), ensure_ascii=False)
r = subprocess.run([VOZ, f"{AQ}/separar_vozes.py", P], capture_output=True, text=True)
if r.returncode: print("AVISO: vozes não separadas, tudo ficou como p:", r.stderr.strip().split("\n")[-1]); [k.update(q="p", certeza=0) for k in F]
else: F = json.load(open(f"{P}/analise/frases.json"))
for k in F: k["txt"] = txt(k.pop("ws")); k["novo"] = any(k["a"] - .02 <= n[1] <= k["b"] for n in novas)
G = dict(batidas=bat, escarra=esc, cospe=[c["t"] for c in cos if c["t"]], joga=None, levanta=None, riso=[], aponta=[], cochicha=[])
json.dump(dict(duracao=round(len(x) / 16000, 2), falas=F, gestos=G, batidas_talvez=talvez, cuspida_procurar=cos, quedas=quedas), open(f"{P}/analise/relatorio.json", "w"), ensure_ascii=False, indent=1)
# 6. folha só com o que precisa de olho: uma linha por momento, 8 quadros
L = [(f"talvez batida {b}", b - .25, .5) for b in talvez] + [(f"batida {b}", b - .25, .5) for i, b in enumerate(bat) if i == 0 or b - bat[i - 1] > .4]
L += [(f"metal cai {q[0]}", q[0] - .7, 1.1) for q in quedas]
for (a, b), c in zip(esc, cos): L += [(f"escarra {a}", a - .1, b - a + .2)] + ([(f"cospe {c['t']}", c["t"] - .35, .7)] if c["t"] else [(f"cospe {b:.1f} a {b + 1.6:.1f}", b, 1.6), (f"cospe {b + 1.6:.1f} a {b + 3.2:.1f}", b + 1.6, 1.6)])
V = next((f"{P}/{n}" for n in sorted(os.listdir(P)) if n.startswith("original.")), None)
tem = V and subprocess.run(["ffprobe", "-v", "error", "-select_streams", "v:0", "-show_entries", "stream=codec_name", "-of", "csv=p=0", V], capture_output=True, text=True).stdout.strip()
if L and tem:
    with tempfile.TemporaryDirectory() as D:
        J = []
        for i, (n, a, d) in enumerate(L):
            a = max(0, a); fps = 8 / d
            J.append(subprocess.Popen(["ffmpeg", "-v", "error", "-y", "-ss", f"{a:.3f}", "-t", f"{d + .2:.3f}", "-i", V, "-vf", f"fps={fps:.3f},crop=iw:ih*0.62:0:0,scale=200:-2,drawtext=text='{n}':enable='eq(n,0)':fontsize=20:fontcolor=yellow:box=1:boxcolor=black:x=3:y=3,tile=8x1", "-frames:v", "1", "-update", "1", f"{D}/{i:03d}.png"]))
            if len(J) == 4: [j.wait() for j in J]; J = []
        [j.wait() for j in J]
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", f"{D}/%03d.png", "-vf", f"tile=1x{len(L)}", "-frames:v", "1", "-update", "1", f"{P}/analise/suspeitos.jpg"])
o = [f"DURACAO {len(x) / 16000:.1f}s", f"batidas: {bat}", f"batidas a conferir: {talvez}", f"objeto de metal caindo (queda e quiques): {quedas or 'nenhum'}", f"escarradas: {esc}", "cuspidas: " + (", ".join(f"{c['t']}" if c["t"] else f"sem som; procurar nos quadros de {c['depois_de']} a {c['depois_de'] + 3.2:.1f}" for c in cos) or "nenhuma escarrada"), "falas (? = voz incerta, + = fala que a primeira transcrição perdeu):"]
o += [f"{k['a']:6.2f}-{k['b']:6.2f} {k['q']}{'?' if k['certeza'] < .12 else ' '}{'+' if k['novo'] else ' '} {k['txt']}" for k in F]
open(f"{P}/analise/relatorio.txt", "w").write("\n".join(o) + "\n"); print("\n".join(o)); print(f"RELATORIO OK: {len(F)} falas, {len(L)} momentos em analise/suspeitos.jpg")
