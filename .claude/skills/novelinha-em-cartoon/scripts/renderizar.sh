#!/bin/bash
# Render mudo pela placa de vídeo, em trechos curtos (os filtros de luz sem GPU estouram a memória). Uso: bash renderizar.sh <projeto> <saida.mp4>
set -uo pipefail; [ $# -eq 2 ] || { echo "ERRO: uso: renderizar.sh <projeto> <saida.mp4>" >&2; exit 1; }; cd "$1" || exit 1; shift; [ -e "$1" ] && { echo "ERRO: $1 já existe" >&2; exit 1; }
N=$(python3 -c "import json;print(round(json.load(open('src/tempo.json'))['duracao']*30))"); K=6; T=out/blocos; rm -rf $T; mkdir -p $T
npx remotion bundle src/index.ts --out-dir=out/pacote --log=error >/dev/null 2>&1 || exit 1
r(){ local a=$((N*$1/K)) b=$((N*($1+1)/K-1)); npx remotion render out/pacote Cartoon $T/$1.mp4 --frames=$a-$b --muted --concurrency=3 --gl=angle --log=error --timeout=60000 >$T/$1.log 2>&1 || echo "bloco $1 falhou"; }
(r 0; r 1; r 2) & (r 3; r 4; r 5) & wait
I=""; F=""; for k in $(seq 0 $((K-1))); do I="$I -i $T/$k.mp4"; F="$F[$k:v]"; done
ffmpeg -v error $I -filter_complex "${F}concat=n=$K:v=1,scale=in_range=full:out_range=tv:out_color_matrix=bt709,format=yuv420p[v]" -map "[v]" -r 30 -c:v libx264 -crf 18 -preset fast -g 30 -color_primaries bt709 -color_trc bt709 -colorspace bt709 -color_range tv -movflags +faststart "$1" || exit 1
Q=$(ffprobe -v error -select_streams v:0 -count_packets -show_entries stream=nb_read_packets -of csv=p=0 "$1" | tr -d ,); [ "$Q" = "$N" ] && echo "RENDER OK $Q" || { echo "ERRO $Q de $N"; exit 1; }
