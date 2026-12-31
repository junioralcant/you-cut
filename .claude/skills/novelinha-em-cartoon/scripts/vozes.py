"""Vozes dos personagens (Google Chirp3-HD, uma por personagem, em VOZ de roteiro.py): gera cada fala, tira o silêncio e acha o tempo de cada palavra.
Grava public/voz.wav, src/falas.json e src/tempo.json. Limite: 65 s, ou LIMITE em roteiro.py. Uso: PY vozes.py <projeto>. Fala já gerada (mesmo texto e voz) não é cobrada de novo."""
import base64,difflib,hashlib,json,os,re,subprocess,sys,unicodedata,urllib.error,urllib.request,wave
from concurrent.futures import ThreadPoolExecutor
import numpy as np
SR=48000;ENV=os.path.join(os.path.dirname(os.path.abspath(__file__)),"../../../../.env")
if len(sys.argv)!=2 or not os.path.exists(f"{sys.argv[1]}/roteiro.py"):sys.exit("ERRO: uso: vozes.py <projeto com roteiro.py>")
os.chdir(sys.argv[1]);sys.path.insert(0,os.getcwd());sys.dont_write_bytecode=True
import roteiro as R_;F,INI,V=R_.F,R_.INI,R_.VOZ;LIM=getattr(R_,"LIMITE",65)
k=next((l.split("=",1)[1].strip().strip("\"'") for l in open(ENV) if l.startswith("GOOGLE_TTS_API_KEY=")),None) or sys.exit("ERRO: GOOGLE_TTS_API_KEY ausente no .env")
nz=lambda s:re.sub(r"[^a-z0-9]","",unicodedata.normalize("NFD",s.lower()).encode("ascii","ignore").decode())
def gera(f):
    i,q,_,tx=f;v,r=V[q];d=f"voz/{i}-{v}-{hashlib.md5((tx+str(r)).encode()).hexdigest()[:6]}.wav"
    if not os.path.exists(d):
        c=json.dumps(dict(input=dict(text=tx),voice=dict(languageCode="pt-BR",name=f"pt-BR-Chirp3-HD-{v}"),audioConfig=dict(audioEncoding="LINEAR16",sampleRateHertz=24000,speakingRate=r))).encode()
        try:r=json.load(urllib.request.urlopen(urllib.request.Request("https://texttospeech.googleapis.com/v1/text:synthesize",c,{"Content-Type":"application/json","X-Goog-Api-Key":k}),timeout=60))
        except urllib.error.HTTPError as e:raise SystemExit(f"ERRO {e.code} {i}: "+e.read().decode()[:300])
        open(d,"wb").write(base64.b64decode(r["audioContent"]))
    return d
with ThreadPoolExecutor(4) as ex:D=list(ex.map(gera,F))
import mlx_whisper
ler=lambda d:np.frombuffer(subprocess.run(["ffmpeg","-v","error","-i",d,"-ac","1","-ar",str(SR),"-f","f32le","-"],capture_output=True,check=True).stdout,np.float32)
out={};aud=[];t=INI
for f,d in zip(F,D):
    x=ler(d);e=np.sqrt(np.convolve(x**2,np.ones(960)/960,"same"));on=np.where(e>.008)[0];c0=max(0,on[0]-int(.03*SR));c1=min(len(x),on[-1]+int(.1*SR))
    y=x[c0:c1].copy();y*=10**(-19/20)/np.sqrt((y[np.abs(y)>.01]**2).mean());n=int(.015*SR);y[:n]*=np.linspace(0,1,n);y[-n:]*=np.linspace(1,0,n)
    r=mlx_whisper.transcribe(d,path_or_hf_repo="mlx-community/whisper-large-v3-turbo",language="pt",word_timestamps=True)
    H=[(nz(w["word"]),w["start"]-c0/SR,w["end"]-c0/SR) for s in r["segments"] for w in s["words"] if nz(w["word"])]
    S=[w for w in f[3].split() if nz(w)];tm=[None]*len(S)
    for o,a0,a1,b0,b1 in difflib.SequenceMatcher(None,[nz(w) for w in S],[h[0] for h in H],autojunk=False).get_opcodes():
        if o=="equal":
            for q in range(a1-a0):tm[a0+q]=H[b0+q][1:]
        else:
            print("DIFERE",f[0],S[a0:a1],"->",[h[0] for h in H[b0:b1]])
            u=H[b0][1] if b1>b0 else (H[b0-1][2] if b0 else 0);v=H[b1-1][2] if b1>b0 else u+.1
            for q in range(a1-a0):tm[a0+q]=(u+(v-u)*q/(a1-a0),u+(v-u)*(q+1)/(a1-a0))
    L=len(y)/SR;W=[[nz(w),round(t+max(0,a),3),round(t+min(L,max(b,a+.06)),3)] for w,(a,b) in zip(S,tm)]
    out[f[0]]=dict(quem=f[1],ini=round(t,3),fim=round(t+L-.08,3),texto=f[3],palavras=W);aud.append((t,y));print(f"{t:6.2f}-{t+L:6.2f} {f[1]} {f[3]}");t+=L+f[2]
ult=out[F[-1][0]]["fim"];modal=out[F[-1][0]]["ini"];DUR=round(ult+1.0,2)
if DUR>LIM:print(f"ERRO: {DUR} s passa de {LIM} s; cortar texto ou pausa em roteiro.py, não acelerar a voz",file=sys.stderr)
m=np.zeros(int(DUR*SR)+SR,np.float32)
for a,y in aud:i=int(a*SR);m[i:i+len(y)]+=y
m=m[:int(DUR*SR)]
w=wave.open("public/voz.wav","wb");w.setnchannels(1);w.setsampwidth(2);w.setframerate(SR);w.writeframes((np.clip(m,-1,1)*32767).astype("<i2").tobytes());w.close()
json.dump(out,open("src/falas.json","w"),ensure_ascii=False,indent=1);json.dump(dict(duracao=DUR,modal=modal,joinha=round(modal+.2,2)),open("src/tempo.json","w"))
json.dump([[w,a,b,f["quem"]] for f in out.values() for w,a,b in f["palavras"]],open("src/palavras.json","w"))
_q=SR//30;json.dump([round(float(np.sqrt((m[i:i+_q]**2).mean())),4) for i in range(0,len(m)-_q+1,_q)],open("src/rms.json","w"))
# pulso da voz a 60 por segundo, relativo ao mais alto em volta: abre e fecha a boca a cada sílaba (igual a preparar_dados.py de animar-video-em-cartoon)
_f=np.fft.rfftfreq(len(m),1/SR);_F=np.fft.rfft(m);_F[(_f<350)|(_f>3800)]=0;_b=np.fft.irfft(_F,len(m));_n=int(len(m)/SR*60)
_v=np.array([np.sqrt((_b[max(0,int((i/60-.012)*SR)):int((i/60+.022)*SR)]**2).mean()) for i in range(_n)]);_v=np.convolve(np.maximum(0,_v-np.percentile(_v,8)*1.25),[.25,.5,.25],"same")
_m=np.array([max(_v[max(0,i-13):i+14].max(),.003) for i in range(_n)]);json.dump([round(float(x),2) for x in (_v/_m)**.7],open("src/voz.json","w"))
print("VOZ OK: %.2f s | última fala em %.2f s | %d caracteres"%(DUR,modal,sum(len(f[3]) for f in F)));sys.exit(DUR>LIM)
