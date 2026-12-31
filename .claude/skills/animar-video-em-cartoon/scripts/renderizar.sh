#!/bin/bash
# Renderiza em 6 trechos retomáveis, junta com o áudio e confere. Uso: bash renderizar.sh <projeto> <saida.mp4>
set -uo pipefail
[ $# -eq 2 ] || { echo "ERRO: uso: renderizar.sh <projeto> <saida.mp4>" >&2; exit 1; }
P="$(cd "$1" && pwd)"; D="$(cd "$(dirname "$2")" && pwd)/$(basename "$2")"; [ -e "$D" ] && { echo "ERRO: $D já existe; use o próximo número de versão" >&2; exit 1; }
AQ="$(cd "$(dirname "$0")" && pwd)"; [ -n "${SEM_VOZES:-}" ] || python3 "$AQ/conferir_falas.py" "$P" --em-dia || exit 1  # SEM_VOZES=1 só quando não há pyannote
python3 "$AQ/conferir_boca.py" "$P" || exit 1  # boca parada com voz saindo não vai para o render
S=$(sed -nE 's/.*CONFIG = \{duracao: ([0-9.]+).*/\1/p' "$P/src/roteiro.ts"); [ -n "$S" ] || { echo "ERRO: CONFIG.duracao não encontrada" >&2; exit 1; }
N=$(python3 -c "print(round($S*30))"); cd "$P"
npx tsc --noEmit -p . || { echo "ERRO: TypeScript" >&2; exit 1; }
# trechos guardados por conteúdo: se cair no meio, o mesmo comando continua de onde parou; mudou src ou public, começa outro
T="$P/out/trechos-$(find src public -type f -print0 | sort -z | xargs -0 shasum | shasum | cut -c1-10)"; mkdir -p "$T"; NT=6; K=$(((N+NT-1)/NT))
[ -f "$T/pacote/index.html" ] || npx remotion bundle src/index.ts --out-dir="$T/pacote" --log=error >"$T/pacote.log" 2>&1 || { tail -n 15 "$T/pacote.log" >&2; echo "ERRO: pacote" >&2; exit 1; }
r(){ local a=$((K*$1)) b=$((K*($1+1)-1)) v; [ $b -ge $N ] && b=$((N-1)); for v in 1 2 3; do [ -s "$T/$1.mp4" ] && return 0; npx remotion render "$T/pacote" Cartoon "$T/tmp$1.mp4" --frames=$a-$b --muted --concurrency=3 --gl=angle --log=error --timeout=120000 >"$T/$1.log" 2>&1 && mv "$T/tmp$1.mp4" "$T/$1.mp4"; done; [ -s "$T/$1.mp4" ]; }
f(){ local i; for i in "$@"; do r $i || return 1; done; }
# computador carregado (carga acima do dobro dos núcleos): um trecho por vez; senão, dois
if python3 -c "import os,sys; sys.exit(0 if os.getloadavg()[0] > 2*os.cpu_count() else 1)"; then echo "computador carregado: um trecho por vez"; f 0 1 2 3 4 5; R=$?; else f 0 2 4 & A=$!; f 1 3 5 & B=$!; wait $A; R=$?; wait $B || R=1; fi
[ $R -eq 0 ] || { tail -n 5 "$T"/[0-5].log >&2; echo "ERRO: render falhou; repetir o comando continua dos trechos prontos (em $T)" >&2; exit 1; }
for i in 0 1 2 3 4 5; do echo "file $i.mp4"; done > "$T/lista.txt"; J="$T/junto.mp4"; rm -f "$J"
ffmpeg -v error -f concat -i "$T/lista.txt" -i public/audio.wav -filter_complex "[0:v]scale=in_range=full:out_range=tv:out_color_matrix=bt709,format=yuv420p[v];[1:a]apad,atrim=0:$S,afade=t=out:st=$(python3 -c "print($S-.3)"):d=0.3[s]" -map "[v]" -map "[s]" -r 30 -c:v libx264 -crf 19 -preset fast -g 30 -color_primaries bt709 -color_trc bt709 -colorspace bt709 -color_range tv -c:a aac -b:a 192k -movflags +faststart "$J" || { echo "ERRO: ffmpeg" >&2; exit 1; }
Q=$(ffprobe -v error -select_streams v:0 -count_packets -show_entries stream=nb_read_packets -of csv=p=0 "$J" | tr -d ,)
[ "$Q" = "$N" ] || { echo "ERRO: $Q quadros, esperado $N" >&2; exit 1; }
mv "$J" "$D"; rm -r "$T"; echo "RENDER OK: $D ($Q quadros, $S s)"
