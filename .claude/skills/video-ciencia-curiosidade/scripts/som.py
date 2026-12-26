"""Trilha própria (MuseScore_General, licença MIT) + efeitos + voz + vinheta "dá like". A voz nunca é alterada; a música baixa sob a fala.
Uso: ~/.cache/trilha/venv/bin/python som.py <projeto> <saida.wav>. Lê musica() e efeitos() de <projeto>/trilha.py."""
import json,os,subprocess,sys,numpy as np
if len(sys.argv)!=3:sys.exit("ERRO: uso: som.py <projeto> <saida.wav>")
PRJ,SAIDA=sys.argv[1:];LIKE=os.path.join(os.path.dirname(os.path.abspath(__file__)),"../../animar-video-em-cartoon/assets/da-like.m4a")
for q in (f"{PRJ}/public/voz.wav",f"{PRJ}/trilha.py",LIKE):
    if not os.path.exists(q):sys.exit(f"ERRO: falta {q}")
if os.path.exists(SAIDA):sys.exit(f"ERRO: {SAIDA} já existe; usar número novo")
import tinysoundfont as ts
from scipy.signal import fftconvolve,butter,sosfilt
from scipy.io import wavfile
S=48000;TP_=json.load(open(f"{PRJ}/src/tempo.json"));N=int(TP_["duracao"]*S);D=N/S;R=np.random.default_rng(5)
v0=wavfile.read(f"{PRJ}/public/voz.wav")[1].astype(np.float64)/32768;v0=np.pad(v0,(0,max(0,N-len(v0))))[:N]
F=json.load(open(f"{PRJ}/src/falas.json"))
def em(f,p,n=0):
    w=[a for w,a,b in F.get(f,{"palavras":[]})["palavras"] if w==p]
    if len(w)<=n:sys.exit(f"ERRO em trilha.py: palavra {p} ({n}) não existe na fala {f}")
    return w[n]
ini=lambda f:F[f]["ini"];fim=lambda f:F[f]["fim"]
# ---------- notas: n(segundo,duração,nota,força,instrumento), ac = acorde, mel = melodia, bossa e pic = bases
EV=[]
def n(t,d,k,v,p):EV.append((t,d,k,v,p))
def ac(t,d,ks,v,p):[n(t+R.uniform(0,.015),d,k,v,p) for k in ks]
def mel(t,b,ns,v,p):
    for k,d in ns:
        if k:n(t,d*b*.93,k,v,p)
        t+=d*b
    return t
VC,CB,HA,TI,TR,SL,CO,PZ,HO,TP,TU,OB,CL,FG,FL,XI,GL=42,43,46,47,44,48,52,45,60,56,58,68,71,70,73,13,9

GT,BX,MA,VB,WB,AC,GM=24,32,12,11,115,21,11
Ab=dict(C=[48,52,55,59],Am=[45,48,52,55],Dm=[50,53,57,60],G=[43,47,50,53],F=[41,45,48,52],Em=[40,43,47,50],E=[40,44,47,50],A=[45,49,52,55],Cm=[48,51,55,58],Fm=[41,44,48,51],Bb=[46,50,53,57],D=[50,54,57,60])
def bossa(t0,t1,seq,b=.5,v=58,baixo=78):
    t=t0;i=0
    while t<t1-.1:
        a=Ab[seq[i%len(seq)]]
        for d in (0,1.5,2):n(t+d*b,.4*b if d==1.5 else .9*b,a[0]-12 if d!=2 else a[2]-12,baixo,BX) if t+d*b<t1 else 0
        for d in (0,.5,1.5,2.5,3):
            if t+d*b<t1:ac(t+d*b,.35,[k+12 for k in a[1:]],v,GT)
        t+=4*b;i+=1
def pic(t0,t1,seq,b=.25,v=66,p=PZ,u=1):
    t=t0;i=0
    while t<t1-.05:
        a=Ab[seq[(i//8)%len(seq)]];n(t,.16,(a[0] if i%4==0 else a[2] if i%4==2 else a[1]+12),v,p);n(t+b/2,.1,a[1+i%3]+12*u,v-16,p);t+=b;i+=1
exec(compile(open(f"{PRJ}/trilha.py").read(),"trilha.py","exec"),globals())
musica()
if not EV:sys.exit("ERRO: musica() não tocou nenhuma nota")
sy=ts.Synth(samplerate=S);fid=sy.sfload(os.path.expanduser("~/.cache/trilha/sf/MuseScore_General.sf3"));sy.gain=-6
P=sorted({e[4] for e in EV});CH={}
# 16 canais, o 9 é percussão: instrumentos que não tocam juntos dividem canal trocando o timbre
liv=[c for c in range(16) if c!=9];Q=sorted([(t,1,k,int(np.clip(v,1,127)),p) for t,d,k,v,p in EV]+[(t+d,0,k,0,p) for t,d,k,v,p in EV])
grupos=[[p] for p in P]
while len(grupos)>len(liv):
    vs=lambda g:[(e[0],e[0]+e[1]+.3) for e in EV if e[4] in g];ok=False
    for a in range(len(grupos)):
        for b in range(a+1,len(grupos)):
            if not any(x0<y1 and y0<x1 for x0,x1 in vs(grupos[a]) for y0,y1 in vs(grupos[b])):grupos[a]+=grupos.pop(b);ok=True;break
        if ok:break
    assert ok,"instrumentos demais ao mesmo tempo"
for c,g in zip(liv,grupos):
    for p in g:CH[p]=c
atual={};pos=0;B=[]
def ger(m):
    if m>0:B.append(np.frombuffer(bytes(sy.generate(m)),np.float32).copy())
for t,on,k,v,p in Q:
    a=min(N,int(t*S));ger(a-pos);pos=max(pos,a);c=CH[p]
    if on and atual.get(c)!=p:sy.program_select(c,fid,0,p);atual[c]=p
    sy.noteon(c,k,v) if on else sy.noteoff(c,k)
ger(N-pos);m=np.concatenate(B).reshape(-1,2)[:N].astype(np.float64)
ti=np.arange(int(S*1.6))/S;ir=R.standard_normal((len(ti),2))*np.exp(-ti*3.6)[:,None];ir=sosfilt(butter(1,[200,5200],"bandpass",fs=S,output="sos"),ir,axis=0);ir/=np.sqrt((ir**2).sum(0));m+=.35*np.stack([fftconvolve(m[:,i],ir[:,i])[:N] for i in(0,1)],1)
g2=np.sqrt(fftconvolve((m**2).mean(1),np.hanning(3*S)/(np.hanning(3*S).sum()),"same").clip(1e-10));ref=np.percentile(g2,70);m*=np.clip((ref/g2)**.75,.6,5)[:,None]
e=np.sqrt(np.convolve(v0**2,np.ones(S//5)/(S//5),"same"));al=np.clip(np.convolve(np.pad((e>.012).astype(float),(S//4,S//4),mode="edge"),np.ones(S//2)/(S//2),"same")[S//4:-S//4]*1.6,0,1)
rv=np.sqrt((v0[e>.03]**2).mean());m*=rv/np.sqrt((m[(m**2).sum(1)>1e-7]**2).mean());m=np.tanh(m*(10**(-9/20)*(1-al)+10**(-17/20)*al)[:,None])
T=lambda d:np.arange(int(S*d))/S
def bp(x,a,b):return sosfilt(butter(2,[a,b],"bandpass",fs=S,output="sos"),x)
nz=lambda d:R.standard_normal(int(S*d));fx=np.zeros((N,2));LG=[]
def poe(nome,t,x,g,pan=.5):x=x/np.abs(x).max()*g;i=int(t*S);x=x[:N-i];fx[i:i+len(x),0]+=x*(1-pan)*2;fx[i:i+len(x),1]+=x*pan*2;LG.append((t,nome))
def var(a,b,d,q=4,h=.3):f=a*(b/a)**(T(d)/d);p=2*np.pi*np.cumsum(f)/S;return (np.sin(p)+h*np.sin(2*p))*np.exp(-T(d)*q)*np.minimum(1,T(d)/.004)
def imp(d=1.):q=T(d);return np.sin(2*np.pi*np.cumsum(38+60*np.exp(-q*14))/S)*np.exp(-q*5)+.3*bp(nz(d),80,900)*np.exp(-q*25)
def mu(f=150,d=.9):q=T(d);g=f*(1+.25*np.sin(np.pi*q/d))*(1+.012*np.sin(2*np.pi*6*q));s=sum(np.sin(2*np.pi*np.cumsum(g*h)/S)/h**.8 for h in range(1,14));return bp(s,180,1500)*np.sin(np.pi*q/d)**.5
def agua(d=.35):q=T(d);return bp(nz(d),500,5000)*np.exp(-q*11)+.6*var(300,1100,d,9)
def pal(d=.09):return bp(nz(d),700,3200)*np.exp(-T(d)*50)
def grilo():return sum(np.pad(np.sin(2*np.pi*4300*T(.045))*np.hanning(int(.045*S)),(int(k*.07*S),int((2-k)*.07*S))) for k in range(3))
def vivas(d):
    q=T(d);x=bp(nz(d),400,2600)*.5
    for _ in range(26):f0=R.uniform(170,420);a0=R.uniform(0,max(.01,d-1));L=R.uniform(.5,1);u=T(L);y=bp(sum(np.sin(2*np.pi*np.cumsum(f0*h*(1+.12*np.sin(np.pi*u/L)))/S)/h for h in range(1,9)),500,2600)*np.sin(np.pi*u/L);i=int(a0*S);y=y[:len(x)-i];x[i:i+len(y)]+=y*.5
    return x*np.minimum(1,q/.3)*np.minimum(1,(d-q)/.9)
def palmas(d):
    x=np.zeros(int(S*d))
    for _ in range(int(d*70)):i=int(R.uniform(0,d-.1)*S);x[i:i+int(.03*S)]+=bp(nz(.03),900,3500)*np.exp(-T(.03)*120)*R.uniform(.3,1)
    return x*np.minimum(1,T(d)/.3)*np.minimum(1,(d-T(d))/.8)

def som_metal(f=420,d=1.1,q=5):return sum(np.sin(2*np.pi*f*r*T(d))*np.exp(-T(d)*q*(1+i*.6))/(1+i*.5) for i,r in enumerate((1,2.76,5.4,8.9)))+.5*np.pad(bp(nz(.04),900,7000)*np.exp(-T(.04)*90),(0,len(T(d))-len(T(.04))))
def vup(d=.5,a=300,b=5000):return bp(nz(d),a,b)*np.hanning(len(T(d)))
def ding(f=1568):return var(f,f,.7,6,.2)
def pop():return var(300,820,.13,14)
def buzina(d=1.7):q=T(d);return sum(np.sin(2*np.pi*f*q)*a for f,a in((98,1),(147,.7),(196,.6),(294,.3),(392,.2)))*np.minimum(1,q/.12)*np.minimum(1,(d-q)/.35)
def bibi():q=T(.13);y=(np.sign(np.sin(2*np.pi*415*q))+np.sign(np.sin(2*np.pi*520*q)))*np.hanning(len(q))**.3;y=bp(y,300,2600);return np.concatenate([y,np.zeros(int(.07*S)),y])
def bolha():return var(R.uniform(350,600),R.uniform(1000,1500),R.uniform(.06,.12),12)
def splash(d=1.3):q=T(d);return bp(nz(d),250,6000)*np.exp(-q*3.6)*np.minimum(1,q/.02)+.8*np.pad(imp(.5),(0,len(q)-len(T(.5))))
def trovao(d=2.2):q=T(d);return bp(nz(d),35,420)*np.exp(-q*1.7)*(.6+.4*np.abs(np.sin(2*np.pi*3.1*q)))+.5*bp(nz(d),700,5000)*np.exp(-q*16)
def jato(d=2.6):q=T(d);u=q/d;return bp(nz(d),180,3800)*np.exp(-((u-.45)/.2)**2)+.35*np.sin(2*np.pi*np.cumsum(950-420/(1+np.exp(-(u-.48)*18)))/S)*np.exp(-((u-.45)/.2)**2)
def mola_(d=.7):q=T(d);return np.sin(2*np.pi*np.cumsum(170+130*q/d+60*np.sin(2*np.pi*13*q))/S)*np.exp(-q*4.5)
def disco(d=.42):q=T(d);return bp(nz(d),500,4200)*np.abs(np.sin(2*np.pi*(4*q+9*q*q)))+.7*np.sin(2*np.pi*np.cumsum(900-1500*q)/S)*np.hanning(len(q))
def lac(nome,t0,t1,f,passo,g,pan=.5):
    t=t0
    while t<t1:poe(nome,t,f(),g*R.uniform(.7,1),pan);t+=passo*R.uniform(.7,1.3)
efeitos();poe("arroba",TP_["modal"],pop(),.2)
nivel=lambda x:np.percentile([e for e in np.sqrt((x[:len(x)//2400*2400].reshape(-1,2400)**2).mean(1)) if e>.01],80)
dl=np.frombuffer(subprocess.run(["ffmpeg","-v","error","-i",LIKE,"-ac","1","-ar","48000","-f","f32le","-"],capture_output=True,check=True).stdout,np.float32).astype(np.float64);dl*=min(nivel(v0)/nivel(dl)*1.1,.95/abs(dl).max());i_=int((TP_["joinha"]+.12)*S);v0[i_:i_+len(dl)]+=dl;print("vinheta de %.2f a %.2f s"%(i_/S,i_/S+len(dl)/S))
w=np.minimum(1,(D-np.arange(N)/S)/.9)[:,None];v=np.stack([v0,v0],1);dB=lambda x:20*np.log10(np.sqrt((x**2).mean())+1e-9)
for k,y in F.items():z=slice(int(y["ini"]*S),int(y["fim"]*S));print(f"{k:11s} voz {dB(v[z]):6.1f} música {dB(m[z]):6.1f} efeitos {dB(fx[z]):6.1f}")
mix=(v+m+fx)*w;pk=np.abs(mix).max();print("pico %.2f"%pk,"| efeitos",len(LG));wavfile.write(SAIDA,S,(mix/max(1,pk/.97)).astype(np.float32))
print("SOM OK:",SAIDA)
