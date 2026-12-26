#!/bin/bash
# Renderiza em partes, junta o som, confere e salva na Mesa como encanto-<slug>-vN.mp4 (N livre, nunca sobrescreve).
# Uso: entregar.sh <projeto>
set -uo pipefail
[ $# = 1 ] && [ -f "$1/src/roteiro.json" ] || { echo "ERRO: uso: entregar.sh <projeto>" >&2; exit 1; }
H="$(cd "$(dirname "$0")" && pwd)"; PY="$H/../../../../.venv/bin/python"; cd "$1" || exit 1
erro(){ echo "ERRO: $1" >&2; exit 1; }
"$PY" "$H/conferir.py" . || exit 1
for f in public/base.mp4 audio/mix.wav; do [ -f $f ] || erro "falta $f"; [ $f -nt src/roteiro.json ] || erro "$f é mais antigo que o roteiro; rode base.py e audio.py de novo"; done
[ audio/mix.wav -nt audio/voz.mp3 ] || erro "a voz mudou depois da mixagem; rode audio.py de novo"
L=$(df -g . | awk 'NR==2{print $4}'); [ "$L" -ge 2 ] || erro "só $L GB livres; libere espaço antes de renderizar"
S=$(cat slug.txt); D=$(python3 -c "import json;print(json.load(open('src/roteiro.json'))['duracao'])"); T=$(python3 -c "print(round($D*30))")
q(){ ffprobe -v error -select_streams v -count_packets -show_entries stream=nb_read_packets -of csv=p=0 "$1" | tr -dc 0-9; }
rm -rf out/pacote out/parte_*; npx remotion bundle src/index.ts --out-dir=out/pacote --log=error >/dev/null || erro "o pacote do Remotion falhou"
r(){ local a=$((T*$1/6)) b=$((T*($1+1)/6-1)) k
  for k in 1 2; do npx remotion render out/pacote Anuncio out/parte_$1.mp4 --frames=$a-$b --concurrency=4 --crf=19 --muted --log=error --timeout=180000 >out/parte_$1.log 2>&1
  [ "$(q out/parte_$1.mp4 2>/dev/null)" = $((b-a+1)) ] && { echo "parte $1 ok"; return; }; done; echo "parte $1 FALHOU"; tail -5 out/parte_$1.log; }
for p in "0 1" "2 3" "4 5"; do set -- $p; r $1 & r $2 & wait; done
for i in 0 1 2 3 4 5; do [ "$(q out/parte_$i.mp4 2>/dev/null)" = $((T*(i+1)/6-T*i/6)) ] || erro "parte $i incompleta"; echo "file 'parte_$i.mp4'"; done > out/lista.txt || exit 1
ffmpeg -v error -y -f concat -safe 0 -i out/lista.txt -i audio/mix.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 256k -t "$D" -movflags +faststart out/final.mp4 || erro "a junção falhou"
[ "$(q out/final.mp4)" = "$T" ] || erro "vídeo final com quadros faltando"
[ "$(ffprobe -v error -select_streams v -show_entries stream=width,height -of csv=p=0 out/final.mp4 | grep -oE '^[0-9]+,[0-9]+' | head -1)" = "1080,1920" ] || erro "tamanho errado"
M=$(ffmpeg -hide_banner -nostats -threads 4 -i out/final.mp4 -vf "scale=270:-2,freezedetect=n=0.0005:d=0.25,blackdetect=d=0.1" -af ebur128=peak=true -f null - 2>&1 | grep -E "freeze_(start|dur)|black_start|^ +(I|Peak):")
echo "$M"; echo "$M" | grep -qE "freeze_|black_" && echo "ATENÇÃO: trecho parado ou preto acima; veja antes de entregar"
N=1; while [ -e "$HOME/Desktop/encanto-$S-v$N.mp4" ] || [ -e "versoes/v$N" ]; do N=$((N+1)); done
cp -n out/final.mp4 "$HOME/Desktop/encanto-$S-v$N.mp4" || erro "não consegui salvar na Mesa"
mkdir -p "versoes/v$N"; cp -R src voz.txt tela.txt "versoes/v$N/"; cp audio/voz.mp3 "versoes/v$N/"
rm -rf out/pacote out/parte_* out/lista.txt
echo "ENTREGUE: $HOME/Desktop/encanto-$S-v$N.mp4 ($D s)"
