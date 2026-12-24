#!/bin/bash
# Renderiza em 2 partes paralelas, junta com o áudio e confere. Uso: bash renderizar.sh <projeto> <saida.mp4>
set -uo pipefail
[ $# -eq 2 ] || { echo "ERRO: uso: renderizar.sh <projeto> <saida.mp4>" >&2; exit 1; }
P="$(cd "$1" && pwd)"; D="$2"; [ -e "$D" ] && { echo "ERRO: $D já existe; use o próximo número de versão" >&2; exit 1; }
S=$(sed -nE 's/.*CONFIG = \{duracao: ([0-9.]+).*/\1/p' "$P/src/roteiro.ts"); [ -n "$S" ] || { echo "ERRO: CONFIG.duracao não encontrada" >&2; exit 1; }
N=$(python3 -c "print(round($S*30))"); H=$((N/2)); cd "$P"; T=$(mktemp -d "$P/out/render.XXXX")
npx tsc --noEmit -p . || { echo "ERRO: TypeScript" >&2; exit 1; }
r(){ npx remotion render src/index.ts Cartoon "$T/$1.mp4" --frames=$2 --muted --concurrency=4 --log=error --timeout=60000 >"$T/$1.log" 2>&1; }
r a 0-$((H-1)) & A=$!; r b $H-$((N-1)) & B=$!; wait $A; RA=$?; wait $B; RB=$?
if [ $RA -ne 0 ] || [ $RB -ne 0 ]; then tail -n 15 "$T"/*.log >&2; echo "ERRO: render falhou (registros em $T)" >&2; exit 1; fi
ffmpeg -v error -i "$T/a.mp4" -i "$T/b.mp4" -i public/audio.wav -filter_complex "[0:v][1:v]concat=n=2:v=1,scale=in_range=full:out_range=tv:out_color_matrix=bt709,format=yuv420p[v];[2:a]apad,atrim=0:$S,afade=t=out:st=$(python3 -c "print($S-.3)"):d=0.3[s]" -map "[v]" -map "[s]" -r 30 -c:v libx264 -crf 19 -preset fast -g 30 -color_primaries bt709 -color_trc bt709 -colorspace bt709 -color_range tv -c:a aac -b:a 192k -movflags +faststart "$D" || { echo "ERRO: ffmpeg" >&2; exit 1; }
Q=$(ffprobe -v error -select_streams v:0 -count_packets -show_entries stream=nb_read_packets -of csv=p=0 "$D" | tr -d ,)
[ "$Q" = "$N" ] || { echo "ERRO: $Q quadros, esperado $N" >&2; exit 1; }
rm -r "$T"; echo "RENDER OK: $D ($Q quadros, $S s)"
