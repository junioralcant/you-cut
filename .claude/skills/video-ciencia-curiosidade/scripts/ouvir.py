"""Transcreve o áudio final e aponta palavra que não se entende. Uso: PY ouvir.py <projeto> <video.mp4>"""
import difflib,json,re,subprocess,sys,unicodedata,numpy as np,mlx_whisper
P,V=sys.argv[1:];nz=lambda s:re.sub(r"[^a-z0-9]","",unicodedata.normalize("NFD",s.lower()).encode("ascii","ignore").decode())
x=np.frombuffer(subprocess.run(["ffmpeg","-v","error","-i",V,"-vn","-ac","1","-ar","16000","-f","f32le","-"],capture_output=True,check=True).stdout,np.float32)
r=mlx_whisper.transcribe(x,path_or_hf_repo="mlx-community/whisper-large-v3-turbo",language="pt",word_timestamps=True)
H=[(nz(w["word"]),w["start"]) for s in r["segments"] for w in s["words"] if nz(w["word"])]
E=[(w,a) for f in json.load(open(f"{P}/src/falas.json")).values() for w,a,_ in f["palavras"]]
ok=0
for o,a0,a1,b0,b1 in difflib.SequenceMatcher(None,[e[0] for e in E],[h[0] for h in H],autojunk=False).get_opcodes():
    if o=="equal":ok+=a1-a0
    elif a1>a0:print(f"ouvir {E[a0][1]:.1f}s: texto \"{' '.join(e[0] for e in E[a0:a1])}\" -> ouvido \"{' '.join(h[0] for h in H[b0:b1])}\"")
    else:print(f"fora do texto: {' '.join(h[0] for h in H[b0:b1])}")
print(f"narração: {ok} de {len(E)} palavras reconhecidas (número por extenso virando algarismo é normal)")
