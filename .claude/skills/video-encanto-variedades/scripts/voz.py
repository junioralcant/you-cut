"""Locucao com a voz autorizada do Lukinha. Le <projeto>/voz.txt.
Uso: voz.py <projeto>            mostra caracteres e saldo, nao gasta nada
     voz.py <projeto> --gerar 2  gera 2 opcoes masterizadas em audio/voz_a.mp3, voz_b.mp3... (nunca sobrescreve)"""
import json, os, re, string, subprocess, sys, urllib.error, urllib.request
if len(sys.argv) not in (2, 4) or (len(sys.argv) == 4 and sys.argv[2] != "--gerar"): sys.exit(__doc__)
P = os.path.abspath(sys.argv[1]); Y = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), *[".."] * 4))
def ler(f):
    if not os.path.isfile(f): sys.exit(f"ERRO: falta {f}")
    return open(f, encoding="utf-8").read().strip()
chave = next((l.split("=", 1)[1].strip().strip("\"'") for l in ler(f"{Y}/.env").splitlines() if l.startswith("ELEVENLABS_API_KEY=")), "")
if not chave: sys.exit("ERRO: ELEVENLABS_API_KEY vazia no .env do YouCut")
voz = ler(f"{Y}/output/vozes/lukinha/voice_id_pro.txt"); cfg = json.loads(ler(f"{Y}/output/vozes/lukinha/config_aprovada.json"))
texto = ler(f"{P}/voz.txt")
if re.search(r"\d|R\$|%", texto): sys.exit("ERRO: voz.txt tem número ou símbolo; escreva por extenso (vinte e quatro reais, A quatro)")
def api(cam, corpo=None):
    r = urllib.request.Request("https://api.elevenlabs.io/v1/" + cam, data=json.dumps(corpo).encode() if corpo else None, headers={"xi-api-key": chave, "Content-Type": "application/json"})
    try: return urllib.request.urlopen(r, timeout=180).read()
    except urllib.error.HTTPError as e: sys.exit(f"ERRO: ElevenLabs HTTP {e.code}: {e.read()[:300].decode(errors='replace')}")
    except urllib.error.URLError as e: sys.exit(f"ERRO: sem resposta da ElevenLabs: {e.reason}")
s = json.loads(api("user/subscription")); livre = s["character_limit"] - s["character_count"]
n = int(sys.argv[3]) if len(sys.argv) == 4 else 0
print(f"texto: {len(texto)} caracteres por opção | saldo: {livre}")
if not n: sys.exit(0)
if not 1 <= n <= 4: sys.exit("ERRO: gere de 1 a 4 opções")
if len(texto) * n > livre: sys.exit("ERRO: saldo insuficiente; avisar o usuário antes de trocar de voz ou de plano")
MASTER = "highpass=f=80,equalizer=f=300:t=q:w=1:g=-2,equalizer=f=4000:t=q:w=1:g=2,deesser=i=0.3,acompressor=threshold=-20dB:ratio=3:attack=8:release=120:makeup=2,loudnorm=I=-16:TP=-1.5:LRA=6,aresample=44100"
for _ in range(n):
    k = next(c for c in string.ascii_lowercase if not os.path.exists(f"{P}/audio/voz_{c}.mp3")); b = f"{P}/analise/voz_{k}_bruta.mp3"
    open(b, "wb").write(api(f"text-to-speech/{voz}?output_format=mp3_44100_128", {**cfg, "text": texto}))
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", b, "-af", MASTER, "-ac", "1", "-b:a", "192k", f"{P}/audio/voz_{k}.mp3"], check=True)
    d = subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", f"{P}/audio/voz_{k}.mp3"], capture_output=True, text=True).stdout.strip()
    print(f"OK audio/voz_{k}.mp3  {d} s")
