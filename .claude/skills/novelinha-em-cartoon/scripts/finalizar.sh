#!/bin/bash
# Confere, renderiza e mixa ao mesmo tempo, entrega a -14 LUFS e confere o MP4. Uso: [DESTINO=pasta] bash finalizar.sh <projeto> <N>
set -uo pipefail; S="$(cd "$(dirname "$0")" && pwd)"
[ $# -eq 2 ] && [[ "$2" =~ ^[0-9]+$ ]] || { echo "ERRO: uso: finalizar.sh <projeto> <N>" >&2; exit 1; }
P="$(cd "$1" && pwd)" || exit 1; V="v$2"; F="${DESTINO:-$HOME/Desktop}/$(basename "$P")-$V.mp4"
for x in "$F" "$P/out/base-$V.mp4" "$P/out/mix-$V.wav"; do [ -e "$x" ] && { echo "ERRO: $x já existe; usar número novo" >&2; exit 1; }; done
[ "$(df -k "$P" | awk 'NR==2{print int($4/1024)}')" -gt 1500 ] || { echo "ERRO: menos de 1,5 GB livres no disco" >&2; exit 1; }
python3 "$S/conferir_roteiro.py" "$P" || exit 1; node "$S/conferir_tomadas.mjs" "$P" || exit 1; python3 "$S/../../animar-video-em-cartoon/scripts/conferir_boca.py" "$P" || exit 1; (cd "$P" && npx tsc --noEmit -p .) || { echo "ERRO: código com erro de tipo" >&2; exit 1; }
bash "$S/renderizar.sh" "$P" "$P/out/base-$V.mp4" & R=$!
"$HOME/.cache/trilha/venv/bin/python" "$S/som.py" "$P" "$P/out/mix-$V.wav" > "$P/out/som-$V.log" 2>&1 & M=$!
wait $R; RR=$?; wait $M; RM=$?; tail -3 "$P/out/som-$V.log"
[ $RR -eq 0 ] && [ $RM -eq 0 ] || { echo "ERRO: render=$RR som=$RM; ler out/blocos/*.log e out/som-$V.log, apagar base-$V e mix-$V e repetir" >&2; exit 1; }
G=$(ffmpeg -hide_banner -i "$P/out/mix-$V.wav" -af ebur128=framelog=quiet -f null - 2>&1 | awk '/I:/{print -14-$2}' | tail -1)
ffmpeg -v error -i "$P/out/base-$V.mp4" -i "$P/out/mix-$V.wav" -map 0:v -map 1:a -c:v copy -af "afade=t=in:d=0.02,volume=${G}dB,alimiter=limit=0.82:level=false" -ar 48000 -c:a aac -b:a 256k -movflags +faststart -shortest "$F" || exit 1
[ -e "$P/src-$V" ] || cp -R "$P/src" "$P/src-$V"
echo "ENTREGA $F"
ffprobe -v error -show_entries format=duration:stream=codec_name,width,height -of csv "$F"
(ffmpeg -v error -xerror -i "$F" -f null - && echo "decodifica: ok" || echo "ERRO: não decodifica") &
(ffmpeg -hide_banner -i "$F" -vn -af ebur128=peak=true:framelog=quiet -f null - 2>&1 | grep -E "I:|Peak:" | sed 's/^ */volume /') &
(ffmpeg -hide_banner -i "$F" -an -vf "scale=180:-1,blackdetect=d=0.2:pix_th=0.05,freezedetect=n=0.0005:d=0.7" -f null - 2>&1 | grep -oE "black_start.*|freeze_(start|duration): [0-9.]+" | sed 's/^/ver: /') &
("$HOME/.cache/animar-cartoon-venv/bin/python" "$S/ouvir.py" "$P" "$F" 2>/dev/null || echo "ERRO: ouvir.py falhou") &
(ffmpeg -v error -y -i "$F" -vf "fps=2,scale=200:-1,tile=11x4" "$P/out/final-$V-%d.jpg" && echo "folhas: $P/out/final-$V-1.jpg, -2.jpg...") &
(ffmpeg -v error -y -i "$F" -vf "fps=1,scale=400:-1,crop=400:420:0:80,tile=8x3" "$P/out/rostos-$V-%d.jpg" && echo "rostos: $P/out/rostos-$V-1.jpg, -2.jpg...") & wait
echo "CONFERENCIA OK: abrir as folhas e ler cada linha acima"
