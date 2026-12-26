"""Confere o texto antes de gastar com a voz. Uso: python3 conferir_roteiro.py <projeto>. Sai com erro se passar de 2 minutos."""
import importlib.util,re,sys
if len(sys.argv)!=2:sys.exit("ERRO: uso: conferir_roteiro.py <projeto>")
sys.dont_write_bytecode=True;s=importlib.util.spec_from_file_location("roteiro",f"{sys.argv[1]}/roteiro.py");M=importlib.util.module_from_spec(s);s.loader.exec_module(M)
F=M.F;er=[];av=[];VINHETA=3.4;RITMO=15.4 # caracteres por segundo da voz Algieba a 1,03, medido no vídeo da Ponte
ids=[f[0] for f in F]
if len(set(ids))!=len(ids):er.append("há falas com o mesmo nome")
t=M.INI
for n,_,p,x in F:
    d=len(x)/RITMO;print(f"{t:6.1f}s {n:10s} {d:4.1f}s  {x}");t+=d+p
    if re.search(r"\d|%|R\$|°",x):er.append(f"{n}: escrever números e símbolos por extenso")
    if "TROCAR" in x:er.append(f"{n}: texto provisório do modelo")
    if re.search(r"pedreiro",x,re.I):er.append(f"{n}: a narração não cita o pedreiro")
    if re.search(r"\b[A-Z]{2,}\b",x):av.append(f"{n}: sigla; escrever como se fala")
    if d>10:av.append(f"{n}: fala de {d:.0f} s; dividir para trocar de cena")
g=re.split(r"(?<=[.!?])\s",F[0][3])[0]
if len(g)/RITMO>4:av.append(f"gancho: a primeira frase tem {len(g)/RITMO:.1f} s; o fato surpreendente precisa caber em uns 3 s")
if not re.search(r"\?",F[0][3]+(F[1][3] if len(F)>1 else "")) :av.append("gancho sem pergunta: conferir se ele deixa uma curiosidade em aberto")
t=t-F[-1][2]+VINHETA;print(f"ESTIMATIVA {t:.0f} s com a vinheta (máximo 120; margem de erro de uns 4 s)")
if t>122:er.append("passa de 2 minutos: cortar texto")
elif t>116:av.append("perto do limite de 2 minutos")
for a in av:print("AVISO",a)
for e in er:print("ERRO",e,file=sys.stderr)
sys.exit(1) if er else print("ROTEIRO OK")
