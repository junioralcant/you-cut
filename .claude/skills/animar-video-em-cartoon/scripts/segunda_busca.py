"""Segunda busca, à mão, do que analisar.py costuma perder: escarrada baixa ou debaixo da fala do outro e batida da colher sob a voz.
Uso: PYVOZ segunda_busca.py <projeto>                (depois do roteiro pronto; lista só o que ainda não está animado)
     PYVOZ segunda_busca.py <projeto> --trecho a b   (espectro + quadros de um trecho de até 4 s, para decidir)
Grava as folhas em analise/busca/. Escarrada: chiado contínuo de 1,2 a 5 kHz por 0,28 s ou mais (a fala não segura isso).
Colher: os 10 ataques agudos mais parecidos com as batidas já postas em BATIDAS; a maioria é falsa, quem decide é o quadro."""
import json, os, re, subprocess, sys
import numpy as np
from scipy.ndimage import median_filter
from scipy.signal import find_peaks, stft
from PIL import Image, ImageDraw
if len(sys.argv) < 2: sys.exit("ERRO: uso: segunda_busca.py <projeto> [--trecho a b]")
P = sys.argv[1]; D = f"{P}/analise/busca"; os.makedirs(D, exist_ok=True)
V = next((f"{P}/{n}" for n in sorted(os.listdir(P)) if n.startswith("original.")), None)
def pcm(sr):
    r = subprocess.run(["ffmpeg", "-v", "error", "-i", f"{P}/public/audio.wav", "-ac", "1", "-ar", str(sr), "-f", "f32le", "-"], capture_output=True)
    if r.returncode: sys.exit("ERRO: " + r.stderr.decode())
    return np.frombuffer(r.stdout, np.float32)
def quadros(a, b, fps, larg, col, nome):
    a = max(0, a); n = max(1, int((b - a) * fps)); w = f"fps={fps},scale={larg}:-2,drawtext=text='%{{pts\\:flt\\:{a:.2f}}}':fontsize=22:fontcolor=yellow:box=1:boxcolor=black,tile={col}x{-(-n // col)}:padding=3"
    r = subprocess.run(["ffmpeg", "-v", "error", "-y", "-ss", f"{a:.3f}", "-t", f"{b - a:.2f}", "-i", V, "-vf", w, "-frames:v", "1", "-update", "1", nome], capture_output=True)
    if r.returncode: sys.exit("ERRO: " + r.stderr.decode())
if "--trecho" in sys.argv:
    i = sys.argv.index("--trecho"); a, b = float(sys.argv[i + 1]), float(sys.argv[i + 2]); x = pcm(32000)[int(a * 32000):int(b * 32000)]; n = f"{D}/trecho_{a:06.2f}"
    if not .1 < b - a <= 4 or len(x) < 3200: sys.exit("ERRO: o trecho precisa ter de 0,1 a 4 s e estar dentro do vídeo")
    _, _, Z = stft(x, 32000, nperseg=1024, noverlap=864); v = np.clip((20 * np.log10(abs(Z) + 1e-6) + 100) / 65, 0, 1)[::-1]
    im = Image.new("RGB", (1900, 640)); im.paste(Image.fromarray((np.stack([v, v ** 2, v ** .5 * .6], -1) * 255).astype("uint8")).resize((1900, 610)), (0, 30)); d = ImageDraw.Draw(im); d.text((4, 0), "0 a 16 kHz, de baixo para cima", fill="yellow")
    for q in np.arange(np.ceil(a * 10) / 10, b, .1): X = (q - a) / (b - a) * 1900; d.line((X, 26, X, 40), fill="white"); d.text((X, 14), f"{q:.1f}", fill="white")
    im.save(n + "_som.png"); print(n + "_som.png")
    if V: quadros(a, b, 15, 300, 7, n + "_quadros.jpg"); print(n + "_quadros.jpg")
    print("TRECHO OK"); sys.exit()
R = open(f"{P}/src/roteiro.ts").read(); G = [(float(a), float(b)) for a, b in re.findall(r"escarra\(\s*([\d.]+),\s*([\d.]+)", R)]
m = re.search(r"BATIDAS[^=\n]*=\s*\[([^\]]*)\]", R); B = [float(v) for v in re.findall(r"\d+(?:\.\d+)?", m.group(1))] if m else []
x = pcm(16000); _, t, Z = stft(x, 16000, nperseg=512, noverlap=352); f = np.fft.rfftfreq(512, 1 / 16000); M = (abs(Z) ** 2 + 1e-12)[(f > 1200) & (f < 5000)]
on = (median_filter(np.exp(np.log(M).mean(0)) / M.mean(0), 9) > .27) & (10 * np.log10(M.mean(0)) > -75); esc = []; i = 0
while i < len(on):
    j = i
    while j < len(on) and on[j]: j += 1
    if j > i and t[j - 1] - t[i] >= .28 and not any(a - .1 < t[j - 1] and t[i] < b + .1 for a, b in G): esc.append((float(t[i]), float(t[j - 1])))
    i = max(j, i + 1)
col = []
if B:
    x = pcm(44100); f, _, Z = stft(x, 44100, nperseg=2048, noverlap=1607); S = (np.abs(Z) + 1e-7)[(f > 2500) & (f < 16000)]
    L = np.log(S); L = L - np.array([np.convolve(c, np.ones(41) / 41, "same") for c in L.T]).T; h = 20 * np.log10(np.sqrt((S ** 2).sum(0))); v = lambda i: L[:, i + 1:i + 7].mean(1)
    ref = [v(max(0, int(k * 100) - 8) + int(np.argmax(h[max(0, int(k * 100) - 8):int(k * 100) + 9]))) for k in B if k * 100 < len(h) - 20]
    for i in find_peaks(h, distance=6)[0]:
        if i > len(h) - 10 or h[i] - np.median(h[max(0, i - 25):i + 1]) < 8 or any(abs(b - i / 100) < .1 for b in B): continue
        s = max((float(np.corrcoef(v(i), r)[0, 1]) for r in ref), default=0)
        if s >= .6: col.append((s, i / 100))
    col = sorted(col, reverse=True)[:10]
else: print("SEM BATIDAS no roteiro: se o ator bate a colher, confirmar uma nos quadros, pôr em BATIDAS e rodar de novo")
for a, b in esc:
    n = f"{D}/escarrada_{a:06.2f}.jpg"; print(f"ESCARRADA? {a:.2f}-{b:.2f}  ver também a cuspida logo depois" + (f"  -> {n}" if V else ""))
    if V: quadros(a - .3, b + 1.5, 10, 300, 7, n)
for s, k in col:
    n = f"{D}/colher_{k:06.2f}.jpg"; print(f"COLHER? {k:.2f} (semelhança {s:.2f})" + (f"  -> {n}" if V else ""))
    if V: quadros(k - .2, k + .27, 15, 300, 7, n)
json.dump(dict(escarradas=esc, colher=[k for _, k in col], batidas=B), open(f"{P}/analise/segunda_busca.json", "w"))
print(f"BUSCA OK: {len(esc)} escarradas e {len(col)} batidas a conferir nos quadros")
