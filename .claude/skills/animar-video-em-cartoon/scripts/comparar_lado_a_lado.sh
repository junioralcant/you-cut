#!/bin/bash
# Folhas com o original em cima e o cartoon embaixo, 2 quadros por segundo, para achar gesto que faltou.
# Uso: bash comparar_lado_a_lado.sh <projeto> <cartoon.mp4>
set -euo pipefail
[ $# -eq 2 ] || { echo "ERRO: uso: comparar_lado_a_lado.sh <projeto> <cartoon.mp4>" >&2; exit 1; }
P="$(cd "$1" && pwd)"; C="$2"; O="$P/original.mp4"; S="$P/out/par"; mkdir -p "$S"
[ -f "$O" ] && [ -f "$C" ] || { echo "ERRO: falta $O ou $C" >&2; exit 1; }
N=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$O" | python3 -c "import math;print(math.ceil(float(input())/22))")
for ((k=0;k<N;k++)); do a=$((k*22)); ffmpeg -v error -y -ss $a -t 22 -i "$O" -ss $a -t 22 -i "$C" -filter_complex "[0:v]fps=2,scale=210:374:force_original_aspect_ratio=increase,crop=210:230:(iw-210)/2:30,drawtext=text='%{eif\:trunc(t+$a)\:d}.%{eif\:mod(trunc((t+$a)*10)\,10)\:d}':fontsize=22:fontcolor=yellow:box=1:boxcolor=black:x=3:y=3[a];[1:v]fps=2,scale=210:-2,crop=210:230:0:60[b];[a][b]vstack,tile=11x4" -frames:v 1 -update 1 "$S/s$k.jpg" & [ $((k%4)) -eq 3 ] && wait; done; wait
echo "COMPARACAO OK: $N folhas em $S"
