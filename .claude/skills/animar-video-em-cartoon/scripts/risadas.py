"""Som e boca das gargalhadas. Lê RISADAS de src/roteiro.ts: [quem, início, fim, força] = risada posta por nós; com "original" no fim = a risada já está no áudio.
Uso: PY risadas.py <projeto> [tom=p:1.0,s:1.2]   (1.0 = voz de homem, 165 Hz; 1.2 = mais aguda)
Grava src/riso.json (abertura da boca por quadro) e analise/risadas.json, que efeitos.py mixa sozinho. Rodar antes do render."""
import json, os, re, subprocess, sys, numpy as np
sys.dont_write_bytecode = True
FONTE = os.path.join(os.path.dirname(os.path.abspath(__file__)), "../assets/risada.oga"); INICIOS = [6.17, 3.53, .92]  # onde começa cada "ha ha ha" do arquivo
CREDITO = "Risada: Wildgruber, Szameitat, Ethofer e outros, PLOS ONE 2013, CC BY 2.5 (editada)"
def fonte():
    r = subprocess.run(["ffmpeg", "-v", "error", "-i", FONTE, "-ac", "1", "-ar", "48000", "-f", "f32le", "-"], capture_output=True, check=True); return np.frombuffer(r.stdout, np.float32).astype(float)
def som(A, ini, dur, tom, SR=48000):
    x = np.interp(ini * 48000 + np.arange(int(dur * SR)) * 48000 / SR * tom, np.arange(len(A)), A, right=0); k = int(.02 * SR); x[:k] *= np.linspace(0, 1, k); k = min(len(x), int(.12 * SR)); x[-k:] *= np.linspace(1, 0, k); return x
def ler(P):
    s = re.search(r"^export const RISADAS[^=]*=(.*?);", open(f"{P}/src/roteiro.ts").read(), re.S | re.M)
    return [(q, float(a), float(b), bool(o)) for q, a, b, o in re.findall(r'\[\s*"(\w)",\s*([\d.]+),\s*([\d.]+)[^\]"]*("original")?\s*\]', s[1])] if s else []
if __name__ == "__main__":
    P = sys.argv[1]; tom = {"p": 1.0, "s": 1.2}
    for a in sys.argv[2:]:
        if a.startswith("tom="): tom.update({k: float(v) for k, v in (c.split(":") for c in a[4:].split(","))})
    S = float(re.search(r"duracao: ([\d.]+)", open(f"{P}/src/roteiro.ts").read())[1]); n = round(S * 30) + 1; A = fonte(); boca = {"p": [0] * n, "s": [0] * n}; L = []; rms = json.load(open(f"{P}/src/rms.json"))
    for i, (q, a, b, orig) in enumerate(ler(P)):
        if orig: e = [(rms[f] if f < len(rms) else 0) if a <= f / 30 < b else 0 for f in range(n)]
        else:
            d = b - a - .02; ini = INICIOS[i % 3]; d = min(d, (len(A) / 48000 - ini) / tom[q]); x = som(A, ini, d, tom[q]); L.append([q, a, ini, d, tom[q]])
            j = lambda f: int((f / 30 - a) * 48000)
            e = [float(np.sqrt((x[max(0, j(f) - 500):j(f) + 900] ** 2).mean())) if a <= f / 30 < a + d else 0 for f in range(n)]
        if max(e) <= .003: print(f"MUDA {a:.2f}: não há risada no original nesse trecho; tirar o \"original\""); continue
        for f, v in enumerate(e):
            if v: boca[q][f] = round(min(1, v / max(e) * 1.15), 2)
    json.dump(boca, open(f"{P}/src/riso.json", "w")); json.dump(L, open(f"{P}/analise/risadas.json", "w"))
    print(f"RISADAS OK: {len(L)} com som nosso" + (f". Crédito obrigatório na legenda do post: {CREDITO}" if L else ""))
