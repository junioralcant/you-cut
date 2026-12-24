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
echo '[]' > "$P/src/palavras.json"; echo '[]' > "$P/src/rms.json"
N=$(ls -d "$HOME"/Documents/king-quest-videos/*/node_modules/@remotion/renderer 2>/dev/null | head -1 || true)
if [ -n "$N" ]; then ln -s "$(cd "$N/../.." && pwd -P)" "$P/node_modules"; else (cd "$P" && npm install --silent); fi
cp "$M" "$P/original.${M##*.}"
ffmpeg -v error -i "$M" -vn -ac 2 -ar 48000 "$P/public/audio.wav"
ffmpeg -v error -i "$M" -vn -ac 1 -ar 16000 "$P/analise/a.wav"
if ffprobe -v error -select_streams v:0 -show_entries stream=codec_name -of csv=p=0 "$M" | grep -q .; then
  ffmpeg -v error -i "$M" -vf "fps=1:start_time=0,scale=190:-2,tile=10x4:padding=4" -fps_mode passthrough "$P/analise/quadros_%02d.jpg"
  echo "Folhas: $P/analise/quadros_*.jpg (1 quadro por segundo, 10 por linha, 40 por folha)"
fi
echo "DURACAO=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$P/public/audio.wav")"; echo "PROJETO OK (formato: $F)"
