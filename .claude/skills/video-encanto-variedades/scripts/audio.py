"""Voz + trilha alegre sintetizada + efeitos nos tempos do roteiro -> audio/mix.wav. Uso: audio.py <projeto>"""
import json,subprocess,wave,os,sys,numpy as np
if len(sys.argv)!=2:sys.exit(__doc__)
P=sys.argv[1];A=os.path.join(P,"audio");R=json.load(open(f"{P}/src/roteiro.json"));FI=R["final"];DUR=R["duracao"];
if not os.path.isfile(f"{A}/voz.mp3"):sys.exit("ERRO: falta audio/voz.mp3 (copie a opção aprovada)")
SR=48000;N=int(DUR*SR);rng=np.random.default_rng(7)
def ler(f):
    o=subprocess.run(["ffmpeg","-v","error","-i",f,"-ac","2","-ar",str(SR),"-f","f32le","-"],capture_output=True,check=True).stdout;return np.frombuffer(o,np.float32).reshape(-1,2).astype(float)
v=ler(f"{A}/voz.mp3");V=np.zeros((N,2));V[:min(N,len(v))]=v[:N]
def put(B,s,t,g):
    i=int(t*SR);j=min(N,i+len(s))
    if i<N:B[i:j]+=s[:j-i]*g
hz=lambda m:440*2**((m-69)/12);M=np.zeros((N,2));b=60/112
def pluck(m,d=.5,k=6):
    t=np.arange(int(d*SR))/SR;f=hz(m);s=(np.sin(2*np.pi*f*t)+.4*np.sin(4*np.pi*f*t)*np.exp(-t*9)+.15*np.sin(6*np.pi*f*t)*np.exp(-t*14))*np.exp(-t*k)*np.minimum(1,t/.004)*np.minimum(1,(d-t)/.03);return np.c_[s,s]
def pad(m,d):
    t=np.arange(int(d*SR))/SR;f=hz(m);s=sum(np.sin(2*np.pi*f*k*(1+q)*t+k)/k**1.8 for k in(1,2,3) for q in(-.002,.002))*np.minimum(1,t/.2)*np.minimum(1,(d-t)/.3);return np.c_[s,np.roll(s,250)]
AC=[(48,[60,64,67,72]),(43,[59,62,67,71]),(45,[60,64,69,72]),(41,[60,65,69,72])]
t=0;c=0
while t<DUR:
    bx,ac=AC[c%4]
    for m in ac:put(M,pad(m,4*b+.2),t,.016)
    for k in(0,.75,1.5,2,2.75,3.5):put(M,pluck(bx,.42,5),t+k*b,.15)
    for k in(.5,1.5,2.5,3.5):
        for m in ac[:3]:put(M,pluck(m+12,.22,11),t+k*b,.035)
    for k,n in enumerate((0,2,1,3,2,3,1,2)):put(M,pluck(ac[n]+12,.5),t+k*b/2,.032)
    for k in range(4):
        q=np.arange(int(.2*SR))/SR;s=np.sin(2*np.pi*(48*q+90/32*(1-np.exp(-q*32))))*np.exp(-q*16);put(M,np.c_[s,s],t+k*b,.2)
        h=np.diff(rng.standard_normal(int(.05*SR)+1))*np.exp(-np.arange(int(.05*SR))/SR*90);put(M,np.c_[h,h],t+(k+.5)*b,.022)
        if k%2:
            z=np.diff(rng.standard_normal(int(.13*SR)+1))*np.exp(-np.arange(int(.13*SR))/SR*32);put(M,np.c_[z,z],t+k*b,.04)
    t+=4*b;c+=1
tt=np.arange(N)/SR;M*=np.interp(tt,[0,.15,FI["contatos_de"],FI["contatos_de"]+.4,max(DUR-1.3,FI["contatos_de"]+.5),DUR],[0,1,1,1.5,1.4,0])[:,None]
e=np.abs(V).max(1);k=int(.02*SR);e=np.convolve(e[::k],np.ones(11)/11,"same");e=np.interp(np.arange(N),np.arange(len(e))*k,e);M*=(1-.45*np.clip(e/.12,0,1))[:,None]*.8
E=np.zeros((N,2));C={}
ev=[("whoosh_grave",0,.3)]
for k,c in enumerate(R["clipes"][:-1]):
    if abs(c["ate"]-FI["inicio"])>.01:ev.append((("whip","whoosh")[k%2],c["ate"]-.1,(.3,.25)[k%2]))
for c in R["cenas"]:
    if c["tipo"]=="preco":
        ev+=[("riser",max(0,c["bate"]-2.1),.12),("sub_hit",c["bate"],.5),("brilho",c["bate"]+.1,.28)]
        if c.get("rodape"):ev.append(("carimbo",c.get("rodape_de",c["bate"]+1.2),.28))
    else:ev.append(("pop" if c["tipo"]=="icone" or c.get("claro") else "carimbo",c["de"],.3))
f0=FI["inicio"];ev+=[("whoosh_grave",f0-.1,.32),("sub_hit",f0+.1,.35),("brilho",f0+.3,.28),("carimbo",FI["slogan_de"],.26),*[("pop",FI["contatos_de"]+x,.26) for x in(0,.25,.5)]]
for n,t,g in ev:
    if n not in C:s=ler(f"{A}/{n}.wav");C[n]=s/max(1e-6,np.abs(s).max())*.5
    put(E,C[n][:int(2*SR)],t,g)
X=V+M+E;db=lambda x:20*np.log10(np.sqrt((x**2).mean())+1e-9)
print("rms voz %.1f trilha %.1f efeitos %.1f pico %.2f"%(db(V),db(M),db(E),np.abs(X).max()))
w=wave.open(f"{A}/mix_bruto.wav","wb");w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes((np.clip(X*.8,-1,1)*32767).astype("<i2").tobytes());w.close()
subprocess.run(["ffmpeg","-v","error","-y","-i",f"{A}/mix_bruto.wav","-af","volume=1.95dB,alimiter=limit=0.84:level=0","-ar","48000",f"{A}/mix.wav"],check=True)
