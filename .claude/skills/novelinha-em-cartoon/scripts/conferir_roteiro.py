"""Confere o roteiro antes de gastar voz: ritmo, tamanho das falas e final. Uso: python3 conferir_roteiro.py <projeto>
Ritmo medido no episódio aprovado (1 minuto: 31 falas, 174 palavras, 12 s de pausa)."""
import importlib.util,os,re,sys
if len(sys.argv)!=2 or not os.path.exists(f"{sys.argv[1]}/roteiro.py"):sys.exit("ERRO: uso: conferir_roteiro.py <projeto com roteiro.py>")
sys.dont_write_bytecode=True;sp=importlib.util.spec_from_file_location("roteiro",f"{sys.argv[1]}/roteiro.py");R=importlib.util.module_from_spec(sp);sp.loader.exec_module(R)
F,V=R.F,R.VOZ;LIM=getattr(R,"LIMITE",65);er=av=0
def erro(m):global er;er+=1;print("ERRO:",m)
def aviso(m):global av;av+=1;print("AVISO:",m)
ids=[f[0] for f in F]
for i in {i for i in ids if ids.count(i)>1}:erro(f"id repetido: {i}")
for i,q,p,t in F:
    n=len(t.split())
    if "TROCAR" in t:erro(f"{i}: texto do modelo")
    if q not in V:erro(f"{i}: personagem {q} sem voz em VOZ")
    if n>10:erro(f"{i}: {n} palavras; quebrar em duas falas (máximo 10)")
    if re.search(r"\d",t):aviso(f"{i}: número em algarismo; escrever por extenso")
for q,(v,r) in V.items():
    if not 1.1<=r<=1.2:erro(f"voz de {q} a {r}: usar de 1.15 a 1.20 (acima disso perde a emoção; 1.10 só para fala muito triste)")
P=[f[2] for f in F[:-1]];T=sum(len(f[3]) for f in F)/18.4+sum(P)+R.INI+1
for f in F[:-1]:
    if f[2]>2.8:erro(f"{f[0]}: pausa de {f[2]} s; o maior suspense é 2.8")
CORT=getattr(R,"CORTADAS",())  # pausas preenchidas com cartão digitado ou closes de reação (cortes de até 1 s)
if sum(f[2]>1.2 and f[0] not in CORT for f in F)>1:erro("mais de uma pausa acima de 1.2 s; só um suspense por episódio (pausa com cortes dentro: pôr o id em CORTADAS)")
if P and sum(p<=.3 for p in P)<len(P)*.55:erro("pausas demais: mais da metade das falas deve emendar com 0.05 a 0.3 s")
if R.INI>.15:erro("INI: a primeira fala entra até 0.15 s")
if len(F[0][3].split())>10 or F[0][3].lower().startswith(("oi","olá","era uma vez")):aviso("primeira fala não abre no conflito")
if "coment" not in (F[-1][3]+F[-2][3]).lower():aviso("o final não pede comentário (parte 2)")
if T<50:aviso(f"estimativa de {T:.0f} s; o usuário pediu cerca de 1 minuto: acrescentar história, não pausa")
if T>LIM:erro(f"estimativa de {T:.0f} s passa de {LIM} s; cortar fala que não muda a história")
print(f"estimativa {T:.1f} s | {len(F)} falas | {sum(len(f[3].split()) for f in F)} palavras | {sum(P):.1f} s de pausa")
print("ROTEIRO OK" if not er else f"ERRO: {er} problema(s)",f"| {av} aviso(s)");sys.exit(er>0)
