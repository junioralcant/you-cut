"""Monta o primeiro src/roteiro.ts do formato pedreiro a partir de analise/relatorio.json: legendas, cortes, câmera, caras e gestos.
Uso: python3 rascunho.py <projeto> [gesto=valor ...]
Gestos vistos nos quadros completam ou trocam os do relatório: cospe=14.3 joga=64.44 riso=53.1-54.1 aponta=54.1 cochicha=94.6 escarra=5.1-5.9 batidas=2.02,2.2 (vazio apaga: escarra=)
joga = segundo em que a mão solta; os quiques vêm do relatório. levanta=83.45: pega a colher do chão com o pé. titulo="12.4:Texto" = tag do original e o segundo em que some"""
import json, math, os, re, sys
P = sys.argv[1]; R = json.load(open(f"{P}/analise/relatorio.json")); G = R["gestos"]; G.setdefault("levanta", None); Q = R.get("quedas", []); TIT = (0, ""); F = R["falas"]; D = R["duracao"]
FAIXA = ("escarra", "riso")
for a in sys.argv[2:]:
    k, _, v = a.partition("=")
    if k == "titulo": x, _, y = v.partition(":"); TIT = (float(x), y); continue
    if k not in G: sys.exit(f"ERRO: gesto {k} não existe; usar {', '.join(G)}")
    n = [[float(y) for y in x.split("-")] if k in FAIXA else float(x) for x in v.split(",") if x]
    G[k] = (n[0] if n else None) if k in ("joga", "levanta") else n
    if k in FAIXA and any(len(x) != 2 for x in n): sys.exit(f"ERRO: {k} pede início-fim")
r = f"{P}/src/roteiro.ts"; s = open(r).read()
if "EXEMPLO de 14 s" not in s and "RASCUNHO gerado" not in s: sys.exit("ERRO: src/roteiro.ts já foi editado; não vou sobrescrever")
if "RASCUNHO gerado" in s and open(f"{P}/analise/rascunho.ts").read() != s: sys.exit("ERRO: o rascunho já foi editado; não vou sobrescrever")
if G["levanta"] and not (G["joga"] and G["levanta"] > G["joga"] + 1): sys.exit("ERRO: levanta pede joga pelo menos 1 s antes")
TOQ = next((q for q in Q if G["joga"] and G["joga"] < q[0] < G["joga"] + 1.2), [])
f2 = lambda x: f"{x:.2f}".rstrip("0").rstrip(".")
tq = lambda x: json.dumps(x, ensure_ascii=False)
# 1. trechos de gesto têm tomada própria; o resto é cortado na troca de quem fala ou a cada 3,5 s
fixas = [(max(0, a - .07), b + .04, "escarra", (a, b)) for a, b in G["escarra"]] + [(t - .55, t + .35, "cospe", t) for t in G["cospe"]] + [(a - .1, b, "riso", (a, b)) for a, b in G["riso"]] + [(t - .05, t + 1.3, "aponta", t) for t in G["aponta"]] + [(t - .35, t + 1.6, "cochicha", t) for t in G["cochicha"]]
if G["joga"]: fixas.append((G["joga"] - 1, G["joga"] + .5, "joga", G["joga"]))
fixas.sort()
for x, y in zip(fixas, fixas[1:]):
    if y[0] < x[1] - .01: print(f"AVISO: {x[2]} e {y[2]} se cruzam perto de {y[0]:.1f}; o segundo começa depois")
cortes = [0.0]
for i, k in enumerate(F):
    if i and k["a"] - cortes[-1] > 1.3 and (k["q"] != F[i - 1]["q"] or k["a"] - cortes[-1] > 3.4): cortes.append(round(k["a"] - .04, 2))
TK, at = [], 0
def comuns(a, b):
    """Cortes de conversa entre dois gestos; o primeiro começa assim que o gesto acaba."""
    c = [x for x in cortes if a + .5 < x < b - .5]
    return ([(a, None, None)] if b - a > .3 else []) + [(x, None, None) for x in c]
for a, b, tipo, v in fixas: a = max(a, at); TK += comuns(at, a) + [(a, tipo, v)]; at = b
TK += comuns(at, D)
fim = round(min(D - .1, max([k["b"] for k in F] + [x[1] for x in fixas] + [0]) + .3), 2); TK = [x for x in TK if x[0] < fim - .3]
if TK[0][0] > 0: TK.insert(0, (0.0, None, None))
# 2. caras pelo tipo de frase; variam em rodízio para não repetir
PERG, DIZ, FIRME, OUVE = ["cismao", "incredulo", "encarao"], ["debochao", "malandro", "sabio", "cismao"], ["furia", "arregala"], ["cismao", "debochao", "encarao"]
SF, SO = ["metido", "contente", "apaixonado"], ["bobo", "duvida", "arregala", "contente"]; n = dict.fromkeys("abcdefg", 0); usadas = {"p": "", "s": ""}
def roda(l, k, q):
    c = l[n[k] % len(l)]; n[k] += 1
    if c == usadas[q]: c = l[n[k] % len(l)]; n[k] += 1
    usadas[q] = c; return c
def caraP(x): return roda(PERG, "a", "p") if "?" in x else roda(FIRME, "b", "p") if "!" in x else roda(DIZ, "c", "p")
# o corpo fala junto: pergunta avança, exclamação estica, o resto troca o peso de lado
def corpoP(x, g): return "tronco: 9, qx: 22, ag: 14" if "?" in x else "tronco: 0, qx: 0, ag: -8" if "!" in x else f"tronco: {(-1) ** g * 5}, qx: {(-1) ** g * 14}, ag: {6 if g % 2 else 0}"
def chaves(a, b, colher):
    p, q = [], []; g = 0
    for k in F:
        if k["b"] < a + .15 or k["a"] > b - .15: continue
        t0 = max(k["a"], a); g += 1; ini = t0 <= a + .12
        if k["q"] == "p":
            p.append((t0, f"...{caraP(k['txt'])}, rot: {(-1) ** g * 6}, {corpoP(k['txt'], g)}")); q.append((t0 + .2, f"...{roda(SO, 'e', 's')}, rot: 0, tronco: {5 if '?' in k['txt'] else -4}, qx: {8 if '?' in k['txt'] else -8}"))
            if k["b"] - k["a"] > 1.6 and colher and not any(t0 - .5 < x < k["b"] + .5 for x in G["batidas"]): p.append(((t0 + k["b"]) / 2, "...colherAlta" if g % 2 else "...maos")); p.append((k["b"] - .1, "...cintL, ...colherBaixa"))
        else:
            q.append((t0, f"...{roda(SF, 'd', 's')}, rot: 7, tronco: -4, qx: -10, ag: 18")); q.append((t0 + .22, "rot: -4, ag: 0")); p.append((t0 + .15, f"...{roda(OUVE, 'f', 'p')}, rot: 0"))
    return p, q
def linha(ini, ks):
    v = [f"{{t: 0, {ini}}}"]
    for t, c in sorted(ks, key=lambda x: x[0]): v.append(c if re.match(r"\.\.\.\w+\(\d", c) else f"{{t: {f2(t)}, {c}}}")
    return "[" + ", ".join(v) + "]"
SAI, giro = [], 0
for i, (a, tipo, v) in enumerate(TK):
    b = TK[i + 1][0] if i + 1 < len(TK) else fim
    if b - a < .12: continue
    tem = not (G["joga"] and G["joga"] <= a and not (G["levanta"] and a > G["levanta"] + .33)); ergue = G["levanta"] if G["levanta"] and a <= G["levanta"] < b else None; mao = "...cintL, ...colherBaixa" if tem else "...vazia, ...cintL, ...cintR"; ouve = "{t: 0, ...em(%d), ...bobo}"
    fala = next((k["txt"] for k in F if k["a"] < b - .1 and k["b"] > a + .1), "")
    if tipo == "escarra": cam, p, q = "...longe(1.25)", f"[{{t: 0, ...em(310), ...nojo, {mao}, dir: 0}}, ...escarra({f2(v[0])}, {f2(v[1])})]", "[{t: 0, ...em(800), ...desespero}]"
    elif tipo == "cospe": cam, p, q = "...longe(1.2)", f"[{{t: 0, ...em(280), ...junta, {mao}}}, ...cospe({f2(v)})]", f"[{ouve % 830}, ...reageCuspe({f2(v)})]"
    elif tipo == "riso": cam, p, q = "...longe(1.25)", f"[{{t: 0, ...em(310), ...arregala, {mao}}}, ...seguraRiso({f2(v[0])}, {f2(v[1])})]", "[{t: 0, ...em(800), ...metido}]"
    elif tipo == "aponta": cam, p, q = 'ordem: ["s", "p"], ...longe(1.25)', f"[{{t: 0, ...em(330), ...deboche, ...dir, {mao}}}, ...apontaColher({f2(v)})]", f"[{{t: 0, ...em(790), ...contente}}, ...assusta({f2(v + .1)})]"
    elif tipo == "cochicha": cam, p, q = 'ordem: ["s", "p"], ...longe(1.28)', f"[{{t: 0, ...em(370), ...malandro, {mao}}}, ...cochicha({f2(v)})]", f"[{ouve % 760}, ...ouveSegredo({f2(v)})]"
    elif tipo == "joga": cam, p, q = "...longe(1.12)", f"[{{t: 0, ...em(280), ...encara, {mao}}}, ...jogaColher({f2(v)})]", f"[{ouve % 830}, ...assusta({f2(v + .1)})]"
    else:
        # câmera afastada: os dois de corpo inteiro; só o zoom varia um pouco de uma tomada para a outra
        x1, x2 = 330, 830; cam = f"...longe({1.24 if i == 0 else [1.12, 1.2, 1.16, 1.24][giro % 4]})"; giro += 1
        kp, kq = chaves(a, b, tem)
        # gancho: três caras fortes e um gesto grande no primeiro segundo e meio
        if i == 0: kp = [(.3, "...cismao, ...dir, rot: 9, tronco: 6"), (.95, "...arregala, ...cam, ...maos, est: 0.16, rot: -7, tronco: 0"), (1.1, "est: 0.08")] + [k for k in kp if k[0] > 1.4]
        # contato de partida: a cada três tomadas de conversa, cutucada na pergunta dele ou tapinha na fala do outro
        k0 = next((k for k in F if a - .05 <= k["a"] < b - 1.2), None); toque = None
        if i and k0 and giro % 3 == 0 and tem and not ergue and not any(a - .6 < x < b + .6 for x in G["batidas"]):
            c = max(k0["a"] + .42, a + .5)
            if k0["q"] == "p" and "?" in k0["txt"]: toque = "cutuca"; x1, x2 = 400, 850; cam = 'ordem: ["s", "p"], ...longe(1.24, 0.04, 595)'
            elif k0["q"] == "s": toque = "tapinha"; x1 = 400; cam = 'ordem: ["p", "s"], ...longe(1.24, 0.04, 590)'
        p = linha(f"...em({x1}), ...{'cam, ...encarao, ...queixo, rot: -4' if i == 0 else 'cismao'}, {'...colherBaixa' if i == 0 and tem else mao}", kp); q = linha(f"...em({x2}), ...bobo", kq)
        if toque:
            # o gesto entra inteiro no lugar dele no tempo; as chaves que cairiam no meio saem
            z = c + (.4 if toque == "cutuca" else .95); limpa = lambda ks, g: [k for k in ks if not c - .35 < k[0] < z] + [(c - .3, g)]
            gp, gs = (f"...cutuca({f2(c)}), recolhe({f2(c + .32)})", f"...levaCutucada({f2(c)})") if toque == "cutuca" else (f"...levaTapinha({f2(c)})", f"...tapinha({f2(c)})")
            p = linha(f"...em({x1}), ...cismao, {mao}", limpa(kp, gp)); q = linha(f"...em({x2}), ...bobo", limpa(kq, gs))
    if ergue: p = p[:-1] + f", ...levantaColher({f2(ergue)})]"
    # quando as duas chaves começam juntas, a primeira do trecho já entra pronta no corte
    SAI.append(f"  // {fala[:60]}\n  {{t: {f2(a)}, lugar: \"terreno\",{' ' + cam + ',' if cam else ''}\n    p: {p},\n    s: {q}}},")
fimTem = not G["joga"] or G["levanta"]
SAI.append(f'  // fecho "dá like": o áudio entra com juntar_final.py\n  {{t: {f2(fim)}, lugar: "terreno", ordem: ["s", "p"], ...longe(1.2),\n    p: [{{t: 0, ...em(320), ...encara, ...cam, {"...cintL, ...colherBaixa" if fimTem else "...vazia, ...cintL, ...cintR"}}}, ...joinha({f2(fim + .42)})],\n    s: [{{t: 0, ...em(830), ...bobo}}]}},')
corpo = "\n".join(SAI); usa = lambda nomes: [x for x in nomes if re.search(rf"\b{x}\b", corpo)]
poses = usa("apaixonado arregala bobo bravo cam cismao debochao desespero longe encarao furia metido queixo cintL cintR cisma colherAlta colherBaixa contente deboche dir duvida em encara incredulo junta malandro maos medio nojo orgulho pasmo perto sabio susto vazia".split())
gestos = [x for x in "apontaColher assusta cutuca levaCutucada tapinha levaTapinha cochicha cospe escarra jogaColher joinha levantaColher ouveSegredo reageCuspe seguraRiso".split() if f"...{x}(" in corpo] + ["recolhe"] * ("recolhe(" in corpo)
arr = lambda l: "[" + ", ".join(f2(x) for x in l) + "]"
o = f'''import type {{Chave}} from "./motor";
import type {{Clima}} from "./luz";
import type {{Quem}} from "./Boneco";
import {{{", ".join(poses)}, type Cam}} from "./poses";
import {{{", ".join(gestos + ["cuspida", "jogada"])}}} from "./gestos";
export type Lugar = "terreno";
export type Tomada = {{t: number; lugar: Lugar; p?: Chave[]; s?: Chave[]; ordem?: [Quem, Quem]; cam?: Cam; ate?: Cam; frente?: string; aperto?: number; luz?: Clima}};
export type Efeito = {{tipo: "tremor" | "poeira" | "acena"; de: number; ate: number; forca?: number; x?: number; y?: number; mao?: "l" | "r"; quem?: Quem}};
// RASCUNHO gerado por rascunho.py: revisar legendas, caras, cenário e adesivos
export const CONFIG = {{duracao: {f2(math.ceil((fim + 3.4) * 10) / 10)}, fim: {f2(math.ceil((fim + 3.4) * 10) / 10)}, modal: {f2(fim + .2)}, modalCobre: true, assinatura: "@anima.nos", recuo: 0.785}};
export const TITULO = {{ate: {f2(TIT[0])}, texto: {tq(TIT[1])}}};
export const COR: Record<Quem, string> = {{p: "#fff", s: "#FFE14D"}};
export const BATIDAS: number[] = {arr(G["batidas"])};
export const CUSPIDAS: ReturnType<typeof cuspida>[] = [{", ".join(f"cuspida({f2(t)})" for t in G["cospe"])}];
export const JOGADA: ReturnType<typeof jogada> | null = {f"jogada({f2(G['joga'])}, 280, {{toques: {arr(TOQ)}{', chute: ' + f2(G['levanta']) if G['levanta'] else ''}}})" if G["joga"] else "null"};
export const BALOES: {{de: number; ate: number; tipo: string; x: number; y: number; k?: number}}[] = [];
export const LEG: [number, number, Quem, string, "grito"?][] = [
''' + "\n".join(f'  [{f2(k["a"])}, {f2(k["b"])}, "{k["q"]}", {tq(k["txt"][0].upper() + k["txt"][1:])}],' + (" // CONFERIR" if k["novo"] or k["certeza"] < .12 else "") for k in F) + "\n];\nexport const EFEITOS: Efeito[] = [];\n// gargalhadas: \"original\" = a risada já está no áudio; sem ela, risadas.py põe o som\nexport const RISADAS: [Quem, number, number, \"original\"?][] = [" + ", ".join(f'["p", {f2(a)}, {f2(b)}, "original"]' for a, b in G["riso"]) + "];\nexport const TOMADAS: Tomada[] = [\n" + corpo + "\n];\n"
open(r, "w").write(o); open(f"{P}/analise/rascunho.ts", "w").write(o)
if G["joga"] and not TOQ: print("AVISO: nenhuma queda de metal medida perto de joga; a colher crava no chão em vez de quicar")
if not G["joga"] and Q: print(f"AVISO: há som de metal caindo em {[q[0] for q in Q]}; ver nos quadros e usar joga=")
if not TIT[1]: print('AVISO: sem título; se o original tem tag no início, usar titulo="segundos:texto"')
print("GANCHO: o rascunho põe caras de partida até 1,5 s; trocar pela cara e pelo gesto da piada deste vídeo (pedreiro.md)")
print(f"RASCUNHO OK: {len(F)} legendas, {len(SAI)} tomadas; conferir {sum(bool(k['novo'] or k['certeza'] < .12) for k in F)} legendas marcadas")
