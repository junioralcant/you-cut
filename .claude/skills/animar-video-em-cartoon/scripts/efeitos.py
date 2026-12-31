"""Efeitos sonoros sintetizados aqui (sem banco de terceiros), mixados sob o áudio original.
Uso: PY efeitos.py <projeto> <video-base.mp4> <saida.mp4>
Lê <projeto>/efeitos_lista.py: uma linha p("nome", segundo, som(), volume) por efeito. Copia a imagem e refaz o som
sempre a partir de public/audio.wav, então rodar de novo não acumula efeito. Não sobrescreve a saída."""
import os,subprocess,sys,wave,numpy as np
if len(sys.argv)!=4:sys.exit('ERRO: uso: efeitos.py <projeto> <base.mp4> <saida.mp4>')
BASE,SAIDA=map(os.path.abspath,sys.argv[2:]);os.chdir(sys.argv[1])
if os.path.exists(SAIDA):sys.exit('ERRO: '+SAIDA+' já existe')
from scipy.signal import butter,sosfilt
from scipy.ndimage import uniform_filter1d
SR=48000;DUR=float(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',BASE],capture_output=True,check=True,text=True).stdout);N=int(DUR*SR);R=np.random.default_rng(7)
o=subprocess.run(["ffmpeg","-v","error","-i","public/audio.wav","-ac","2","-ar",str(SR),"-f","f32le","-"],capture_output=True,check=True).stdout
V=np.zeros((N,2));v=np.frombuffer(o,np.float32).reshape(-1,2);V[:min(N,len(v))]=v[:N]
E=np.zeros(N)
T=lambda d:np.arange(int(d*SR))/SR
def fil(x,a,b=None):return sosfilt(butter(2,a if b is None else [a,b],"lowpass" if b is None else "bandpass",fs=SR,output="sos"),x)
ru=lambda d:R.standard_normal(int(d*SR))
def tom(f0,f1,d,q=5,h=(1,.3)):
    t=T(d);f=f0*(f1/f0)**(t/d);p=2*np.pi*np.cumsum(f)/SR;return sum(a*np.sin((i+1)*p) for i,a in enumerate(h))*np.exp(-t*q)*np.minimum(1,t/.004)
def junta(*ps):
    n=max(int(a*SR)+len(s) for a,s,g in ps);x=np.zeros(n)
    for a,s,g in ps:i=int(a*SR);x[i:i+len(s)]+=s*g
    return x
def varre(d,a,b,pico=.5):
    t=T(d);x=ru(d);y=np.zeros_like(x);n=len(x);H=960;w=np.hanning(2*H)
    for i in range(0,n-2*H,H):
        c=a*(b/a)**(i/n);y[i:i+2*H]+=fil(x[i:i+2*H],c*.7,min(c*1.4,20000))*w
    u=t/d;return y*np.where(u<pico,u/pico,(1-u)/(1-pico))**1.5
pop=lambda f=420:tom(f,f*2.4,.09,18)
vup=lambda d=.35:varre(d,400,2600)
baque=lambda:junta((0,tom(130,42,.5,8,(1,.5,.2)),1),(0,fil(ru(.09),900)*np.exp(-T(.09)*45),.9))
passo=lambda:junta((0,tom(150,80,.09,30),1),(0,fil(ru(.07),500,1800)*np.exp(-T(.07)*60),.7))
pano=lambda:junta((0,tom(170,80,.12,22),1),(0,fil(ru(.09),250,1500)*np.exp(-T(.09)*50),.9)) # toque no corpo ou no ombro: surdo, para não parecer a colher
def sino(f,d=1.1):
    t=T(d);return sum(a*np.sin(2*np.pi*f*m*t)*np.exp(-t*k) for m,a,k in((1,1,4),(2.76,.45,7),(5.4,.2,12)))*np.minimum(1,t/.002)
def metal():
    t=T(.35);return sum(a*np.sin(2*np.pi*f*t)*np.exp(-t*k) for f,a,k in((2350,1,16),(3810,.7,20),(5620,.5,26),(7900,.3,34)))
def mola():
    t=T(.5);return np.sin(2*np.pi*(190*t+9*np.sin(2*np.pi*11*t)*np.exp(-t*4)))*np.exp(-t*6)*np.minimum(1,t/.005)
def estalo(d,n):
    return junta(*[(d*(k+R.random()*.7)/n,fil(ru(.05),500,5000)*np.exp(-T(.05)*R.uniform(60,130)),R.uniform(.4,1)) for k in range(n)],(0,fil(ru(d),140)*np.hanning(int(d*SR)),1.2))
def rangido(d):
    t=T(d);f=np.cumsum(95+60*t/d+14*np.sin(2*np.pi*5*t))/SR;return fil(np.sign(np.sin(2*np.pi*f))*(1+.5*np.sin(2*np.pi*23*t)),500,2400)*np.hanning(len(t))
giz=lambda n=5,i=.06:junta(*[(k*i,fil(ru(.035),2500,7000)*np.hanning(int(.035*SR)),1) for k in range(n)])
papel=lambda:fil(ru(.45),1800,9000)*np.hanning(int(.45*SR))*(.5+.5*np.abs(np.sin(2*np.pi*9*T(.45))))
notas=lambda fs,i,d=.9:junta(*[(k*i,sino(f,d),1) for k,f in enumerate(fs)])
fanf=lambda:junta(*[(a,fil(sum(np.sign(np.sin(2*np.pi*f*T(d)*m)) for m in(1,1.004)),2600)*np.minimum(1,T(d)/.015)*np.minimum(1,(d-T(d))/.05),1) for a,f,d in((0,523,.11),(.13,523,.11),(.26,523,.11),(.39,784,.5),(.39,659,.5),(.39,1047,.5))])
puf=lambda:junta((0,fil(ru(.45),200,2200)*np.exp(-T(.45)*9)*np.minimum(1,T(.45)/.01),1),(0,tom(500,120,.2,10),.6))
cai=lambda d:tom(1500,380,d,.6,(1,.12))*np.hanning(int(d*SR)*2)[:int(d*SR)]**.5
grilo=lambda:junta(*[(k*.07,np.sin(2*np.pi*4300*T(.045))*np.hanning(int(.045*SR)),1) for k in range(3)])
tilim=lambda k:sino(1250+90*k,.3)
corre=lambda n,i:junta(*[(k*i,passo(),1-.55*k/n) for k in range(n)])
triste=lambda:junta(*[(a,fil(np.sign(np.sin(2*np.pi*np.cumsum(f*(1+.02*np.sin(2*np.pi*6*T(d))))/SR)),1100)*np.minimum(1,T(d)/.03)*np.minimum(1,(d-T(d))/.08),1) for a,f,d in((0,392,.24),(.27,370,.24),(.54,349,.24),(.81,330,.7))])
L=[]
def p(n,t,s,g):L.append((n,t,s,g))
# colher no anel e metal caindo: é o som REAL do original, só o agudo do metal somado de novo para não sumir debaixo da voz
def real(t,d=.17):
    a=max(0,int((t-.012)*SR));c=sosfilt(butter(4,[4500,15000],"bandpass",fs=SR,output="sos"),V[a:a+int(d*SR)].mean(1));n=len(c);return c*np.minimum(1,np.arange(n)/SR/.002)*np.linspace(1,0,n)**.5
# trecho baixo do próprio original (gole, estalo do lábio, engolida) para somar mais alto: p("gole real",1.9,orig(1.9,2.27),3.2)
def orig(a,b):
    x=V[int(a*SR):int(b*SR)].mean(1).copy();k=int(.02*SR);x[:k]*=np.linspace(0,1,k);x[-k:]*=np.linspace(1,0,k);return fil(x,250,7000)
exec(compile(open("efeitos_lista.py").read(),"efeitos_lista.py","exec"))
# volume segue a voz: sob fala o efeito baixa, no silêncio ele aparece
nivel=np.sqrt(np.maximum(0,uniform_filter1d((V.mean(1))**2,int(.3*SR))));ref=np.percentile(nivel,90)
forca=lambda t:.45+.25*min(1,nivel[min(N-1,int(t*SR))]/ref)  # mais alto quando há fala por cima
import re
RT=open("src/roteiro.ts").read();num=lambda m:[float(v) for v in m[1].split(",") if v.strip()] if m else []
bat=num(re.search(r"BATIDAS[^=\n]*= \[([^\]]*)\]",RT));que=num(re.search(r"JOGADA[^=\n]*= .*?toques: \[([^\]]*)\]",RT));nomes={x[0] for x in L}
if "colher" not in nomes:
    for t in bat:p("colher",max(0,t-.012),real(t),forca(t))
if "metal cai" not in nomes:
    for t in que:p("metal cai",max(0,t-.012),real(t,.3),forca(t))
if not L:sys.exit("ERRO: efeitos_lista.py sem nenhum p(...)")
pico=np.percentile(np.abs(V).max(1),99.5)
for n,t,s,g in L:
    i=int(t*SR);s=s[:N-i]/(np.abs(s).max()+1e-9);fala=min(1,nivel[i:i+len(s)].mean()/ref);E[i:i+len(s)]+=s*g*pico*(1-.45*fala)
# gargalhadas de risadas.py, na altura das falas; música alta por baixo abaixa enquanto riem
if os.path.exists("analise/risadas.json"):
    import json;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)));sys.dont_write_bytecode=True;import risadas as RI
    from roteiro_leg import ler;LR=json.load(open("analise/risadas.json"));LG=ler(".");AR=RI.fonte() if LR else None;tt=np.arange(N)/SR
    for q,t,ini,d,tom_ in LR:
        x=RI.som(AR,ini,d,tom_,SR);x=np.tanh(3.5*x/np.abs(x).max());i=int(t*SR);x=x[:N-i];junto=any(z[1]!=t and z[1]<t+d and z[1]+z[3]>t for z in LR)
        x*=ref*(.46 if junto else .62)/np.sqrt((x**2).mean());E[i:i+len(x)]+=x;L.append(("risada "+q,t,x,1))
    B=np.zeros(N)
    for q,t,ini,d,tom_ in LR:B=np.maximum(B,np.clip((tt-t+.1)/.1,0,1)*np.clip((t+d+.15-tt)/.15,0,1))
    for a,b,_,_ in LG:B[(tt>=a-.05)&(tt<b+.1)]=0
    B*=nivel>.35*ref;B=uniform_filter1d(B,int(.08*SR));V=V*(1-.62*B)[:,None]
E[-int(.25*SR):]*=np.linspace(1,0,int(.25*SR))
mix=V+E[:,None]
w=wave.open("out/bruto.wav","wb");w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes((np.clip(mix*.5,-1,1)*32767).astype("<i2").tobytes());w.close()
# volume medido: chega perto de -14,5 LUFS, com limitador em 192 kHz para o pico não estourar
lufs=float(re.findall(r"I:\s+(-?[\d.]+) LUFS",subprocess.run(["ffmpeg","-i","out/bruto.wav","-af","ebur128=framelog=quiet","-f","null","-"],capture_output=True,text=True).stderr)[-1]);ganho=min(12,max(0,-14.5-lufs))
subprocess.run(["ffmpeg","-v","error","-n","-i",BASE,"-i","out/bruto.wav","-map","0:v","-map","1:a","-c:v","copy","-af",f"volume={ganho:.1f}dB,aresample=192000,alimiter=limit=0.70:level=false:attack=2:release=60","-ar","48000","-c:a","aac","-b:a","256k","-movflags","+faststart",SAIDA],check=True)
som=subprocess.run(["ffmpeg","-i",SAIDA,"-vn","-af","ebur128=peak=true:framelog=quiet","-f","null","-"],capture_output=True,text=True).stderr;nv=re.findall(r"I:\s+(-?[\d.]+) LUFS",som)[-1];pc=re.findall(r"Peak:\s+(-?[\d.]+) dBFS",som)[-1]
print(f"VOLUME {'OK' if float(pc)<-1 and -16<float(nv)<-13 else 'CONFERIR'}: {nv} LUFS, pico {pc} dBFS")
rm=lambda x:20*np.log10(np.sqrt((x**2).mean())+1e-9)
baixo=[]
for n,t,s,g in L:
    i=int(t*SR);k=i+min(len(s),int(.3*SR));d=rm(E[i:k])-rm(V[i:k].mean(1));print(f"{t:6.2f} {n:20s} efeito-voz {d:+5.1f} dB{'  <<< cobre a fala?' if d>0 and nivel[i:k].mean()>.4*ref else ''}{'  <<< some' if d<-17 else ''}")
print(f"EFEITOS OK: {SAIDA} ({len(L)} efeitos)")
