"""Confere, quadro a quadro, se a boca do boneco MEXE enquanto a voz sai. Boca aberta e imóvel conta como boneco calado.
Uso: python3 conferir_boca.py <projeto> [vistos=12.4,30.1]   (depois de preparar_dados.py; cerca de 2 s; renderizar.sh, emendar.sh e a novelinha rodam sozinhos)
PRESA    a cara ou o gesto desliga a fala (boca de gesto, copo, gogó)   TRAVADA  a abertura não muda e a voz pulsa
PARADA   a palavra inteira passa sem a boca mexer                       FECHADA  voz alta e boca fechada
vistos= guarda em analise/boca_vistos.json o que já foi visto e está certo."""
import json, os, re, subprocess, sys, tempfile
if len(sys.argv) < 2: sys.exit("ERRO: uso: conferir_boca.py <projeto> [vistos=...]")
P = os.path.abspath(sys.argv[1]); le = lambda f: json.load(open(f"{P}/{f}"))
tem = lambda f, x: os.path.exists(f"{P}/src/{f}") and x in open(f"{P}/src/{f}").read()
NOV = tem("tipos.ts", "falas.json") and tem("atuacao.ts", "voz.json")  # projeto da novelinha-em-cartoon: cinco personagens, sem gesto que prenda a boca
if not NOV and not tem("Filme.tsx", "estadoBoca"): print("BOCA: projeto de modelo antigo ou outro formato, sem esta conferência; ver a boca nos quadros"); sys.exit(0)
V = le("src/voz.json"); W = le("src/palavras.json")
if W and not V: sys.exit("ERRO: src/voz.json vazio; rodar preparar_dados.py")
G = f"{P}/analise/boca_vistos.json"; vistos = json.load(open(G)) if os.path.exists(G) else []
novos = [float(x) for a in sys.argv[2:] if a.startswith("vistos=") for x in a[7:].split(",") if x]
if novos: vistos = sorted({*vistos, *novos}); json.dump(vistos, open(G, "w"))
M = None if NOV else re.search(r"modal: ([\d.]+)", open(f"{P}/src/roteiro.ts").read()); N = int(min(len(V) / 60, float(M[1]) if M else 1e9) * 30)
QS = sorted({w[3] for w in W}) if NOV else ["p", "s"]
IMP = 'import {bocaFala} from "./src/atuacao"; const estadoBoca = (q: any, t: number) => ({forma: bocaFala(q, t), preso: false});' if NOV else 'import {estadoBoca} from "./src/Filme";'
with tempfile.TemporaryDirectory() as d:
    ts = f"{P}/.boca-{os.getpid()}.ts"
    open(ts, "w").write(f'{IMP} import {{writeFileSync}} from "fs"; const o: any = {{}}; for (const q of {json.dumps(QS)} as any) o[q] = Array.from({{length: {N}}}, (_, i) => {{ const e = estadoBoca(q, i / 30), f = e.forma; return f ? Math.max(0, f.b - f.a - 3) : e.preso ? -2 : -1; }}); writeFileSync(process.argv[2], JSON.stringify(o));')
    try: r = subprocess.run(["npx", "esbuild", ts, "--bundle", "--platform=node", f"--outfile={d}/b.cjs", "--log-level=error"], cwd=P, capture_output=True, text=True)
    finally: os.remove(ts)
    if not r.returncode: r = subprocess.run(["node", f"{d}/b.cjs", f"{d}/b.json"], capture_output=True, text=True)
    if r.returncode: sys.exit("ERRO: não consegui medir a boca: " + r.stderr[-600:])
    B = json.load(open(f"{d}/b.json"))
voz = lambda i: max(V[min(len(V) - 1, 2 * i + k)] for k in (0, 1)); ruim = 0
def grupos(l, fim=1):
    o = []
    for i in l:
        if o and i - o[-1][1] <= 2: o[-1][1] = i
        else: o.append([i, i])
    return [(a / 30, (b + fim) / 30) for a, b in o]
for q in QS:
    b = B[q]; fala = [i for i in range(N) if b[i] >= 0]; dele = [w for w in W if w[3] == q and w[1] * 30 < N]
    if not dele: continue
    L = [("PRESA", x, y) for x, y in grupos([i for w in dele for i in range(int(w[1] * 30) + 1, min(N, int(w[2] * 30))) if b[i] == -2 and voz(i) > .3]) if y - x > .09]
    na = {i for w in dele for i in range(int(w[1] * 30), int(w[2] * 30) + 1)}  # quadros dentro de palavra: pausa entre palavras não conta
    L += [("TRAVADA", x, y) for x, y in grupos([i for i in range(N - 8) if sum(k in na for k in range(i, i + 8)) > 6 and min(b[i:i + 8]) >= 0 and max(b[i:i + 8]) - min(b[i:i + 8]) < 7 and max(map(voz, range(i, i + 8))) - min(map(voz, range(i, i + 8))) > .3], 8) if y - x > .3]
    L += [("FECHADA", x, y) for x, y in grupos([i for i in fala if i in na and voz(i) > .75 and max(b[max(0, i - 2):i + 3]) < 9]) if y - x > .12]
    for w in dele:
        z = [max(0, k) for k in b[int(w[1] * 30):min(N, int(w[2] * 30) + 2)]]
        if w[2] - w[1] > .16 and z and max(z) - min(z) < 10 and not any(x < w[2] and y > w[1] for _, x, y in L): L.append(("PARADA", w[1], w[2]))
    for k, x, y in sorted(L, key=lambda l: l[1]):
        if any(x - .06 <= v <= y + .06 for v in vistos): continue
        ruim += 1; print(f'{k} {x:.2f}-{y:.2f} {q}: "{" ".join(w[0] for w in dele if w[2] > x and w[1] < y)}"')
    if fala: print(f"{q}: {len(fala) / 30:.1f} s de fala, abertura média {sum(b[i] for i in fala) / len(fala):.0f}, máxima {max(b[i] for i in fala):.0f}")
if ruim: sys.exit(f"ERRO: {ruim} ponto(s) com voz saindo e boca sem mexer; trocar a cara, corrigir a palavra ou, visto que está certo, vistos=<segundos>")
print("BOCA OK: a boca mexe em toda fala")
