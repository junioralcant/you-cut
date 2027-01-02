#!/bin/bash
# Confere o MP4 entregue: decodifica, duração, volume, tela preta ou parada, narração transcrita e folhas de quadros. Uso: bash conferir_final.sh <projeto> <video.mp4>
set -uo pipefail
[ $# -eq 2 ] && [ -s "$2" ] || { echo "ERRO: uso: conferir_final.sh <projeto> <video.mp4>" >&2; exit 1; }
P="$(cd "$1" && pwd)"; F="$2"; T=$(mktemp -d); S="$(cd "$(dirname "$0")" && pwd)"
ffprobe -v error -show_entries format=duration:stream=codec_name,width,height -of csv "$F"
(ffmpeg -v error -xerror -i "$F" -f null - && echo "decodifica: ok" || echo "ERRO: não decodifica") &
(ffmpeg -hide_banner -i "$F" -vn -af ebur128=peak=true:framelog=quiet -f null - 2>&1 | grep -E "I:|Peak:" | sed 's/^ */volume /') &
(ffmpeg -hide_banner -i "$F" -an -vf "scale=180:-1,blackdetect=d=0.3:pix_th=0.05,freezedetect=n=0.0005:d=0.7" -f null - 2>&1 | grep -oE "black_start.*|freeze_(start|duration): [0-9.]+" | sed 's/^/ver: /') &
("$HOME/.cache/animar-cartoon-venv/bin/python" "$S/ouvir.py" "$P" "$F") &
folha(){ # $1 = saída, resto = segundos
  local o=$1 i=0; shift; for t in "$@"; do ffmpeg -v error -ss "$t" -i "$F" -frames:v 1 -vf scale=270:-1 -y "$T/$o-$(printf %02d $i).png"; i=$((i+1)); done
  ffmpeg -v error -y -i "$T/$o-%02d.png" -vf "tile=8x2" -frames:v 1 "$P/out/final-$o.jpg"; echo "folha: $P/out/final-$o.jpg"; }
Q=($(python3 -c "
import json;t=json.load(open('$P/src/tempo.json'));m=t['modal'];v=[0]+[round((i+.5)*m/43,2) for i in range(43)]+[round(m+x,2) for x in (.15,.6,1.6,2.7)];print(*v)"))
# gancho: a primeira imagem em tamanho grande, como aparece no feed, e o primeiro segundo e meio
(for t in 0 0.5 1 1.5; do ffmpeg -v error -ss $t -i "$F" -frames:v 1 -vf scale=480:-2 -y "$T/g-$t.png"; done; ffmpeg -v error -y -i "$T/g-0.png" -i "$T/g-0.5.png" -i "$T/g-1.png" -i "$T/g-1.5.png" -filter_complex hstack=4 -frames:v 1 -update 1 "$P/out/final-gancho.jpg" && echo "gancho: $P/out/final-gancho.jpg" || echo "ERRO: folha do gancho") &
folha 1 "${Q[@]:0:16}" & folha 2 "${Q[@]:16:16}" & folha 3 "${Q[@]:32:16}" & wait; rm -rf "$T"; echo "CONFERENCIA OK: abrir as folhas e ler cada linha acima"
