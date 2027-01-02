#!/bin/bash
# Cópia 1080x1920 abaixo de 10 MB (limite da extensão do Chrome), em duas passadas, comparada com o original.
# Uso: preparar_envio.sh <video.mp4> <saida.mp4>
set -euo pipefail
[ $# -eq 2 ] || { echo "ERRO: uso: preparar_envio.sh <video.mp4> <saida.mp4>" >&2; exit 2; }
V=$1; S=$2; MAX=9900000; MINIMO=650
[ -f "$V" ] || { echo "ERRO: não achei $V" >&2; exit 1; }
[ ! -e "$S" ] || { echo "ERRO: já existe $S; usar outro nome" >&2; exit 1; }
mkdir -p "$(dirname "$S")"
D=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$V")
T=$(ffprobe -v error -select_streams v:0 -show_entries stream=width,height -of csv=p=0:s=x "$V" | head -1 | sed 's/x*$//')
[ "$T" = 1080x1920 ] || { echo "ERRO: não é 1080x1920 ($T)" >&2; exit 1; }
[ -n "$(ffprobe -v error -select_streams a -show_entries stream=index -of csv=p=0 "$V")" ] || { echo "ERRO: vídeo sem som" >&2; exit 1; }
TMP=$(mktemp -d); trap 'rm -rf "$TMP"' EXIT
if [ "$(wc -c < "$V")" -le $MAX ]; then
  cp "$V" "$S"; echo "original já cabe: copiado sem recomprimir"
else
  # 9,7 MB no total, menos 128k de áudio e 1% de embalagem
  K=$(python3 -c "print(int((9700000*8/$D*0.99-128000)/1000))")
  [ "$K" -ge $MINIMO ] || { echo "ERRO: vídeo longo demais (${D}s daria ${K}k de imagem, mínimo ${MINIMO}k)" >&2; exit 1; }
  C=(-c:v libx264 -preset slower -tune animation -profile:v high -pix_fmt yuv420p -b:v "${K}k" -passlogfile "$TMP/p")
  ffmpeg -v error -nostdin -y -i "$V" "${C[@]}" -pass 1 -an -f null /dev/null
  ffmpeg -v error -nostdin -y -i "$V" "${C[@]}" -pass 2 -c:a aac -b:a 128k -movflags +faststart "$S"
  echo "imagem a ${K}k"
fi
Q="${S%.mp4}-comparacao.jpg"; M=$(python3 -c "print($D*0.3)")
ffmpeg -hide_banner -nostats -nostdin -i "$S" -i "$V" -lavfi "[0:v][1:v]ssim" -f null - 2> "$TMP/ssim" & A=$!
ffmpeg -v error -nostdin -y -ss "$M" -i "$S" -ss "$M" -i "$V" -filter_complex "[0:v]scale=540:-2[a];[1:v]scale=540:-2[b];[a][b]hstack" -frames:v 1 "$Q" & B=$!
ffmpeg -v error -nostdin -i "$S" -f null - 2> "$TMP/dec" & E=$!
wait $A; wait $B; wait $E
[ ! -s "$TMP/dec" ] || { echo "ERRO: a cópia não decodifica limpa" >&2; cat "$TMP/dec" >&2; exit 1; }
N=$(wc -c < "$S" | tr -d ' '); I=$(sed -n 's/.*All:\([0-9.]*\).*/\1/p' "$TMP/ssim" | tail -1)
D2=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$S")
echo "tamanho $N bytes | duração $D2 s (original $D) | semelhança $I"
[ "$N" -le $MAX ] || { echo "ERRO: passou do limite" >&2; exit 1; }
python3 -c "import sys; sys.exit(abs($D-$D2)>0.15)" || { echo "ERRO: duração diferente" >&2; exit 1; }
python3 -c "import sys; sys.exit(float('${I:-0}')<0.97)" || { echo "ERRO: a imagem perdeu qualidade (mínimo 0.97)" >&2; exit 1; }
echo "ver: $Q"
echo "ENVIO OK: $S"
