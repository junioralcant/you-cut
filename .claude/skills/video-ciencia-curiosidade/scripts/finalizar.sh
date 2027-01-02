#!/bin/bash
# Render e trilha ao mesmo tempo, mixagem a -14 LUFS, entrega na Mesa e conferência. Uso: [DESTINO=pasta] bash finalizar.sh <projeto> <N>
set -uo pipefail; S="$(cd "$(dirname "$0")" && pwd)"
[ $# -eq 2 ] && [[ "$2" =~ ^[0-9]+$ ]] || { echo "ERRO: uso: finalizar.sh <projeto> <N>" >&2; exit 1; }
P="$(cd "$1" && pwd)" || exit 1; V="v$2"; B="$(basename "$P")"; F="${DESTINO:-$HOME/Desktop}/$(echo "$B" | sed -E 's/-([0-9]{4}-[0-9]{2}-[0-9]{2})$/-cartoon-\1/')-$V.mp4"
for x in "$F" "$P/out/base-$V.mp4" "$P/out/mix-$V.wav"; do [ -e "$x" ] && { echo "ERRO: $x já existe; usar número novo" >&2; exit 1; }; done
grep -nE "TROCAR|RÓTULO" "$P/src/Cenas.tsx" "$P/roteiro.py" | cut -c1-120 && { echo "ERRO: sobrou texto provisório do modelo" >&2; exit 1; }
[ "$(df -k "$P" | awk 'NR==2{print int($4/1024)}')" -gt 1500 ] || { echo "ERRO: menos de 1,5 GB livres no disco" >&2; exit 1; }
bash "$S/renderizar.sh" "$P" "$P/out/base-$V.mp4" & R=$!
"$HOME/.cache/trilha/venv/bin/python" "$S/som.py" "$P" "$P/out/mix-$V.wav" > "$P/out/som-$V.log" 2>&1 & M=$!
wait $R; RR=$?; wait $M; RM=$?; [ $RM -eq 0 ] && grep -E "^(vinheta|pico|SOM)" "$P/out/som-$V.log" || tail -5 "$P/out/som-$V.log"
[ $RR -eq 0 ] && [ $RM -eq 0 ] || { echo "ERRO: render=$RR som=$RM; apagar out/base-$V.mp4 e out/mix-$V.wav antes de repetir com o mesmo número" >&2; exit 1; }
G=$(ffmpeg -hide_banner -i "$P/out/mix-$V.wav" -af ebur128=framelog=quiet -f null - 2>&1 | awk '/I:/{print -14-$2}' | tail -1)
ffmpeg -v error -i "$P/out/base-$V.mp4" -i "$P/out/mix-$V.wav" -map 0:v -map 1:a -c:v copy -af "afade=t=in:d=0.02,volume=${G}dB,alimiter=limit=0.82:level=false" -ar 48000 -c:a aac -b:a 256k -movflags +faststart -shortest "$F" || exit 1
[ -e "$P/src-$V" ] || cp -R "$P/src" "$P/src-$V"
echo "ENTREGA $F"; bash "$S/conferir_final.sh" "$P" "$F"
