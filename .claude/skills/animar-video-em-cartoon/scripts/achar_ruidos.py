# Lista sons fora das palavras: escarrada, cuspida, riso, tosse e falas que a transcrição perdeu.
# Uso: PY achar_ruidos.py <projeto>
import os,sys
os.chdir(os.path.join(sys.argv[1],"analise"))
import json,wave,numpy as np
A=np.frombuffer(wave.open('a.wav').readframes(10**9),np.int16)/32768;sr=16000
W=json.load(open('palavras_brutas.json'));N=800
f=np.fft.rfftfreq(N,1/sr);on=[]
for i in range(0,len(A)-N,N//2):
    t=(i+N/2)/sr;x=A[i:i+N];e=np.sqrt((x**2).mean())
    if e<.012 or any(a-.03<t<b+.03 and b-a<.9 for w,a,b in W):continue
    s=abs(np.fft.rfft(x*np.hanning(N)))**2;m=(f>150)&(f<6000);p=s[m]+1e-12
    on.append((t,e,(f[m]*p).sum()/p.sum(),np.exp(np.log(p).mean())/p.mean()))
g=[]
for o in on:
    if g and o[0]-g[-1][-1][0]<.08:g[-1].append(o)
    else:g.append([o])
for k in g:
    if len(k)>=1:
        a=np.array(k);print(f'{a[0,0]:.2f}-{a[-1,0]:.2f} vol {a[:,1].max():.3f} centro {a[:,2].mean():.0f}Hz ruido {a[:,3].mean():.3f}')
print("RUIDOS OK")
