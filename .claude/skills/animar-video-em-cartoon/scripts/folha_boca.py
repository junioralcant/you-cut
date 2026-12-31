"""Ator em cima, boneco embaixo, a cada 0,1 s, em todas as falas de um personagem, tirado do MP4 final.
Uso: PYVOZ folha_boca.py <projeto> <cartoon.mp4> <p|s> [ator=.5-1] [boneco=.44,.32,.56,.3]
ator   = faixa horizontal do original onde fica o rosto dele (0 a 1; padrão 0-.5 para p e .5-1 para s)
boneco = x,y,largura,altura do recorte do cartoon, de 0 a 1 (o padrão pega a metade dele na câmera afastada)
Lista também VER: segundos em que o ator mexe a boca com voz no ar e não há palavra dele. Pode ser riso ou espanto, ou uma fala que faltou.
O rosto é achado pelo Vision do macOS (cerca de 10 s por minuto de vídeo)."""
import glob, json, os, statistics as st, subprocess, sys, tempfile
from PIL import Image, ImageDraw, ImageFont
if len(sys.argv) < 4 or sys.argv[3] not in ("p", "s"): sys.exit("ERRO: uso: folha_boca.py <projeto> <cartoon.mp4> <p|s> [ator=.5-1] [boneco=x,y,l,a]")
P, C, q = os.path.abspath(sys.argv[1]), sys.argv[2], sys.argv[3]; op = dict(a.split("=") for a in sys.argv[4:])
fx = [float(v) for v in op.get("ator", "0-.5" if q == "p" else ".5-1").split("-")]; bo = [float(v) for v in op.get("boneco", "0,.3,.56,.3" if q == "p" else ".44,.32,.56,.3").split(",")]
O = (glob.glob(f"{P}/original.*") or [""])[0]
if not os.path.exists(O) or not os.path.exists(C): sys.exit("ERRO: falta o original do projeto ou o cartoon")
W = [w for w in json.load(open(f"{P}/src/palavras.json")) if w[3] == q]; V = json.load(open(f"{P}/src/voz.json"))
AQ = os.path.dirname(os.path.abspath(__file__)); BIN = os.path.expanduser("~/.cache/animar-cartoon-labios"); F = f"{AQ}/labios.swift"
if not os.path.exists(BIN) or os.path.getmtime(BIN) < os.path.getmtime(F):
    if subprocess.run(["swiftc", "-O", F, "-o", BIN]).returncode: sys.exit("ERRO: swiftc não compilou; instalar com xcode-select --install")
fala = lambda t, f=.03: next((w for w in W if w[1] - f <= t < w[2] + f), None)
with tempfile.TemporaryDirectory() as d:
    os.makedirs(f"{d}/o"); os.makedirs(f"{d}/c")
    a = subprocess.Popen(["ffmpeg", "-v", "error", "-i", O, "-vf", "fps=30,scale=1080:-2", "-q:v", "3", f"{d}/o/%04d.jpg"]); b = subprocess.Popen(["ffmpeg", "-v", "error", "-i", C, "-vf", f"fps=30,crop=iw*{bo[2]}:ih*{bo[3]}:iw*{bo[0]}:ih*{bo[1]},scale=300:-2", "-q:v", "3", f"{d}/c/%04d.jpg"])
    if a.wait() or b.wait(): sys.exit("ERRO: ffmpeg")
    n = min(len(os.listdir(f"{d}/o")), len(V) // 2); R = {}
    for l in subprocess.run([BIN, f"{d}/o", str(n)], capture_output=True, text=True).stdout.splitlines():
        i, x, y, h, ab = (float(v) for v in l.split()); i = int(i)
        if fx[0] <= x <= fx[1] and (i not in R or h > R[i][2]): R[i] = (x, y, h, ab)
    if not R: sys.exit("ERRO: nenhum rosto nessa faixa; mudar ator=")
    ver = []
    for i in range(4, n - 4):  # boca que muda de abertura em 0,3 s, com voz no ar e sem palavra dele
        j = [R[k][3] for k in range(i - 4, i + 5) if k in R]
        if len(j) > 6 and st.pstdev(j) > .9 and max(V[2 * i:2 * i + 2]) > .35 and not fala(i / 30, .12):
            if ver and i / 30 - ver[-1][1] < .2: ver[-1][1] = i / 30
            else: ver.append([i / 30, i / 30])
    fs = [i for i in range(0, n, 3) if fala(i / 30)]; ft = ImageFont.truetype(next(f for f in ("/System/Library/Fonts/Supplemental/Arial.ttf", "/Library/Fonts/Arial.ttf") if os.path.exists(f)), 15)
    cw, ca, bh, pag = 112, 100, 0, 90; os.makedirs(f"{P}/out/boca", exist_ok=True); [os.remove(f) for f in glob.glob(f"{P}/out/boca/{q}_*.png")]
    for g in range(0, len(fs), pag):
        im = None
        for k, i in enumerate(fs[g:g + pag]):
            if not os.path.exists(f"{d}/c/{i + 1:04d}.jpg"): continue
            c = Image.open(f"{d}/c/{i + 1:04d}.jpg"); bh = round((cw - 2) * c.height / c.width); H = ca + bh + 22
            if im is None: im = Image.new("RGB", (18 * cw, 5 * H), "white"); D = ImageDraw.Draw(im)
            x, y = k % 18 * cw, k // 18 * H; o = Image.open(f"{d}/o/{i + 1:04d}.jpg"); r = R.get(i) or R[min(R, key=lambda z: abs(z - i))]; s = r[2] * o.height * .62; X, Y = r[0] * o.width, r[1] * o.height
            im.paste(o.crop((int(X - s), int(Y - s * .55), int(X + s), int(Y + s * 1.25))).resize((cw - 2, ca - 1)), (x, y)); im.paste(c.resize((cw - 2, bh)), (x, y + ca)); D.text((x + 1, y + ca + bh + 2), f"{i / 30:.1f} {fala(i / 30)[0]}", fill="black", font=ft)
        if im: im.save(f"{P}/out/boca/{q}_{g // pag + 1}.png")
for x, y in ver:
    if y - x >= .1: print(f"VER {x:.2f}-{y:.2f}: o ator mexe a boca e não há palavra dele")
print(f"FOLHA OK: {len(fs)} quadros em {P}/out/boca/{q}_*.png; rosto achado em {len(R)} de {n} quadros")
