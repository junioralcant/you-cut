#!/bin/bash
# Render mudo em 4 blocos (2 por vez), cerca de 5 min para 2 min de vídeo. Uso: bash renderizar.sh <projeto> <saida.mp4>
set -uo pipefail
[ $# -eq 2 ] || { echo "ERRO: uso: renderizar.sh <projeto> <saida.mp4>" >&2; exit 1; }
case "$2" in /*) D="$2";; *) D="$PWD/$2";; esac; cd "$1" || exit 1; [ -e "$D" ] && { echo "ERRO: $D já existe"; exit 1; }
npx tsc --noEmit -p . & TS=$!
N=$(python3 -c "import json;print(round(json.load(open('src/tempo.json'))['duracao']*30))"); T=out/blocos; mkdir -p $T
npx remotion bundle src/index.ts --out-dir=out/pacote --log=error >$T/pacote.log 2>&1; RP=$?; wait $TS || { echo "ERRO: tipos (linhas acima)" >&2; exit 1; }; [ $RP -eq 0 ] || { tail -5 $T/pacote.log; echo "ERRO: pacote" >&2; exit 1; }
r(){ local a=$((N*$1/4)) b=$((N*($1+1)/4-1)); for k in 1 2 3; do npx remotion render out/pacote Cartoon $T/$1.mp4 --frames=$a-$b --muted --concurrency=3 --gl=angle --log=error --timeout=60000 >$T/$1.log 2>&1 && return 0; echo "bloco $1 falhou ($k)"; done; return 1; }
(r 0 && r 1) & A=$!; (r 2 && r 3) & B=$!; wait $A; RA=$?; wait $B; RB=$?
[ $RA -eq 0 ] && [ $RB -eq 0 ] || { tail -n 5 $T/*.log; echo "ERRO: render"; exit 1; }
ffmpeg -v error -i $T/0.mp4 -i $T/1.mp4 -i $T/2.mp4 -i $T/3.mp4 -filter_complex "[0:v][1:v][2:v][3:v]concat=n=4:v=1,scale=in_range=full:out_range=tv:out_color_matrix=bt709,format=yuv420p[v]" -map "[v]" -r 30 -c:v libx264 -crf 18 -preset fast -g 30 -color_primaries bt709 -color_trc bt709 -colorspace bt709 -color_range tv -movflags +faststart "$D" || exit 1
Q=$(ffprobe -v error -select_streams v:0 -count_packets -show_entries stream=nb_read_packets -of csv=p=0 "$D" | tr -d ,); [ "$Q" = "$N" ] || { echo "ERRO: $Q quadros, esperado $N"; exit 1; }
echo "RENDER OK: $D ($Q quadros)"
