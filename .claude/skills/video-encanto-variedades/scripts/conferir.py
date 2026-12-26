"""Confere src/roteiro.json antes de gastar render. Uso: conferir.py <projeto>. Sai com erro se algo violar as regras."""
import json, os, re, sys
from PIL import ImageFont
if len(sys.argv) != 2: sys.exit(__doc__)
P = sys.argv[1]; R = json.load(open(f"{P}/src/roteiro.json")); L = json.load(open(f"{P}/src/legendas.json")); E = []; D = R["duracao"]; F = R["final"]
ICONES = set(re.findall(r'(\w+): "M', open(f"{P}/src/Anuncio.tsx").read().split("const IC", 1)[1].split("};", 1)[0]))
larg = lambda x, tam: ImageFont.truetype(f"{P}/public/Sora-ExtraBold.ttf", 100).getlength(x) * tam / 100
cabe = lambda x, mx, soma: min(mx, soma // len(x))
t = 0
for i, c in enumerate(R["clipes"]):
    if c["ate"] <= t: E.append(f"clipe {i}: ate {c['ate']} não vem depois de {t}")
    if not os.path.isfile(f"{P}/fonte/{c['arquivo']}"): E.append(f"clipe {i}: falta fonte/{c['arquivo']}")
    v = c.get("usa", 0) / max(.01, c["ate"] - t)
    if "usa" in c and not .4 <= v <= 1.6: E.append(f"clipe {i}: velocidade {v:.2f}x; mantenha entre 0,4 e 1,6")
    t = c["ate"]
if abs(t - D) > .01: E.append(f"clipes acabam em {t}, vídeo em {D}")
if not any(abs(c["ate"] - F["inicio"]) < .01 for c in R["clipes"]): E.append("final.inicio precisa coincidir com um corte de clipe")
ant = None
for c in sorted(R["cenas"], key=lambda c: c["de"]):
    n = f"{c['tipo']} {c['de']}s"
    if c["ate"] <= c["de"]: E.append(f"{n}: ate antes de de")
    if ant and c["de"] < ant["ate"]: E.append(f"{n}: texto sobre texto com {ant['tipo']} que vai até {ant['ate']}")
    if c["ate"] > F["inicio"]: E.append(f"{n}: passa do início do cartão final")
    if c["tipo"] == "selo": w = larg(c["texto"], c.get("tam") or cabe(c["texto"], 90, 1310)) + 92
    elif c["tipo"] == "icone":
        w = larg(c["texto"], cabe(c["texto"], 80, 980)) + 236
        if c["icone"] not in ICONES: E.append(f"{n}: ícone '{c['icone']}' não existe; há {sorted(ICONES)}")
    elif c["tipo"] == "preco":
        w = max(larg(c["produto"], cabe(c["produto"], 52, 1240)) + 78, larg(c["rodape"], cabe(c["rodape"], 48, 1300)) + 74 if c.get("rodape") else 0)
        if not c["de"] < c["bate"] < c["ate"]: E.append(f"{n}: bate fora da cena")
        if not re.fullmatch(r"[\d.]{1,5}", c["reais"]) or not re.fullmatch(r"\d\d", c["centavos"]): E.append(f"{n}: preço inválido")
        if F.get("preco") and sum(x["tipo"] == "preco" for x in R["cenas"]) == 1 and F["preco"] != f"R$ {c['reais']},{c['centavos']}": E.append(f"preço do final ({F['preco']}) diferente do da cena")
    else: E.append(f"{n}: tipo desconhecido"); continue
    if w > 1030: E.append(f"{n}: texto largo demais ({w:.0f}px, máx. 1030); encurte")
    ant = c
if F["contatos_de"] > D - 2: E.append("contatos aparecem por menos de 2 s")
for a, b in zip(L, L[1:]):
    if b["p"][0][1] - .04 < a["ate"] - .05: E.append(f"legenda de {b['p'][0][1]}s começa antes de a anterior sair")
if E: print("ERRO:\n- " + "\n- ".join(E), file=sys.stderr); sys.exit(1)
print(f"ROTEIRO OK: {len(R['clipes'])} clipes, {len(R['cenas'])} cenas, {len(L)} legendas, {D} s")
