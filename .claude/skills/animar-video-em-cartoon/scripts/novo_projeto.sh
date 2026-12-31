#!/bin/bash
# Cria o projeto a partir do modelo. Uso: bash novo_projeto.sh <pasta-do-projeto> <video-ou-audio> [aberta|alternado|pedreiro]
set -euo pipefail
[ $# -ge 2 ] && [ $# -le 3 ] || { echo "ERRO: uso: novo_projeto.sh <pasta> <midia> [aberta|alternado|pedreiro]" >&2; exit 1; }
F="${3:-aberta}"; case "$F" in aberta|alternado|pedreiro) ;; *) echo "ERRO: formato $F não existe (aberta, alternado ou pedreiro)" >&2; exit 1;; esac
P="$1"; M="$2"; A="$(cd "$(dirname "$0")/../assets" && pwd)"
[ -e "$P" ] && { echo "ERRO: $P já existe" >&2; exit 1; }
[ -f "$M" ] || { echo "ERRO: mídia não encontrada: $M" >&2; exit 1; }
mkdir -p "$P"/{src,public,out,analise}
cp "$A"/{Bocas,Boneco,Cenarios,Filme,Raiz}.tsx "$A"/{motor,roteiro,index}.ts "$P/src/"
if [ "$F" = aberta ]; then cp "$A"/cena-aberta/* "$P/src/"; fi
if [ "$F" = pedreiro ]; then cp "$A"/pedreiro/* "$P/src/"; fi
cp "$A"/{package.json,tsconfig.json,remotion.config.ts} "$P/"
python3 -I - "$A/Sora-ExtraBold.ttf" "$P/src/fontes.ts" <<'PYE'
import base64,sys
b=base64.b64encode(open(sys.argv[1],"rb").read()).decode()
open(sys.argv[2],"w").write(f'export const FONTES: [string, string][] = [["Sora", "data:font/ttf;base64,{b}"]];\n')
PYE
echo '[]' > "$P/src/palavras.json"; echo '[]' > "$P/src/rms.json"; echo '[]' > "$P/src/voz.json"
N=$(ls -d "$HOME"/Documents/king-quest-videos/*/node_modules/@remotion/renderer 2>/dev/null | head -1 || true)
if [ -n "$N" ]; then ln -s "$(cd "$N/../.." && pwd -P)" "$P/node_modules"; else (cd "$P" && npm install --silent); fi
O="$P/original.${M##*.}"
V=$(ffprobe -v error -select_streams v:0 -show_entries stream=codec_name -of csv=p=0 "$M" | head -1)
# vídeo que já começa com batida de metal em 0,00 s ganha 0,4 s de entrada, senão não dá tempo de ver o gesto.
# A entrada vai no áudio e no original juntos: todos os segundos dos outros scripts já saem certos. ENTRADA=0 desliga, ENTRADA=0.4 força
E="${ENTRADA:-}"
if [ -z "$E" ]; then E=0; if [ "$F" = pedreiro ]; then
  R=$("$HOME/.cache/animar-cartoon-venv/bin/python" "$(dirname "$0")/achar_colher.py" --inicio "$M") || { echo "ERRO: não consegui medir o início; rodar preparar_ambiente.sh" >&2; exit 1; }
  if [ "$R" = SIM ]; then E=0.4; fi
fi; fi
if [ "$E" = 0 ]; then cp "$M" "$O"; ATRASO=anull; else
  ATRASO="adelay=$(python3 -c "print(round(float('$E')*1000))"):all=1"
  if [ -n "$V" ]; then ffmpeg -v error -i "$M" -vf "tpad=start_mode=clone:start_duration=$E" -af "$ATRASO" -c:v libx264 -crf 16 -preset fast -c:a aac -b:a 256k "$O"; else ffmpeg -v error -i "$M" -af "$ATRASO" "$O"; fi
  echo "ENTRADA=$E s: o original começa com metal em 0,00 s. BATIDA DO GANCHO em $E s: ele levanta a colher antes e bate nesse segundo"
fi
ffmpeg -v error -i "$M" -vn -af "$ATRASO" -ac 2 -ar 48000 "$P/public/audio.wav"
ffmpeg -v error -i "$P/public/audio.wav" -ac 1 -ar 16000 "$P/analise/a.wav"
if [ -n "$V" ]; then
  ffmpeg -v error -i "$O" -vf "fps=1:start_time=0,scale=190:-2,tile=10x4:padding=4" -fps_mode passthrough "$P/analise/quadros_%02d.jpg"
  echo "Folhas: $P/analise/quadros_*.jpg (1 quadro por segundo, 10 por linha, 40 por folha)"
fi
echo "DURACAO=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$P/public/audio.wav")"; echo "PROJETO OK (formato: $F)"
