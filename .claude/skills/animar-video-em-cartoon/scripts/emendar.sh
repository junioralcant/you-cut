#!/bin/bash
# Refaz só um trecho de um MP4 já entregue; o resto e o som são copiados sem perda.
# Uso: bash emendar.sh <projeto> <base.mp4> <saida.mp4> <inicio s> <fim s>
set -euo pipefail
[ $# -eq 5 ] || { echo "ERRO: uso: emendar.sh <projeto> <base.mp4> <saida.mp4> <inicio> <fim>" >&2; exit 1; }
P="$(cd "$1" && pwd)"; B="$(cd "$(dirname "$2")" && pwd)/$(basename "$2")"; D="$(cd "$(dirname "$3")" && pwd)/$(basename "$3")"
[ -f "$B" ] || { echo "ERRO: base não encontrada: $B" >&2; exit 1; }
[ -e "$D" ] && { echo "ERRO: $D já existe; use o próximo número de versão" >&2; exit 1; }
AQ="$(cd "$(dirname "$0")" && pwd)"; [ -n "${SEM_VOZES:-}" ] || python3 "$AQ/conferir_falas.py" "$P" --em-dia || exit 1  # SEM_VOZES=1 só quando não há pyannote
python3 "$AQ/conferir_boca.py" "$P" || exit 1  # boca parada com voz saindo não vai para o render
cd "$P"; npx tsc --noEmit -p . || { echo "ERRO: TypeScript" >&2; exit 1; }
T=$(mktemp -d "$P/out/emenda.XXXX")
ffprobe -v error -select_streams v:0 -show_entries packet=pts_time,flags -of csv=p=0 "$B" > "$T/pacotes.csv"
# quadros-chave não caem em segundo exato: o trecho cresce até os quadros-chave vizinhos
read -r I F N <<< "$(python3 -I - "$T/pacotes.csv" "$4" "$5" <<'PYE'
import sys
L=[l.strip().split(",") for l in open(sys.argv[1]) if l.strip()]
n=len(L); K=sorted(round(float(a[0])*30) for a in L if "K" in a[1]); i=round(float(sys.argv[2])*30); f=round(float(sys.argv[3])*30)
assert 0<=i<f, "inicio precisa ser menor que fim"
assert i<n, "inicio depois do final do video"
print(max(k for k in K if k<=i), min([k for k in K if k>=f]+[n]), n)
PYE
)"
[ -n "${N:-}" ] || { echo "ERRO: trecho inválido" >&2; exit 1; }
npx remotion render src/index.ts Cartoon "$T/bruto.mp4" --frames=$I-$((F-1)) --muted --concurrency=3 --gl=angle --log=error --timeout=60000 > "$T/render.log" 2>&1 || { tail -n 15 "$T/render.log" >&2; echo "ERRO: render falhou" >&2; exit 1; }
ffmpeg -v error -i "$T/bruto.mp4" -an -vf "scale=in_range=full:out_range=tv:out_color_matrix=bt709,format=yuv420p" -r 30 -c:v libx264 -crf 19 -preset fast -g 30 -color_primaries bt709 -color_trc bt709 -colorspace bt709 -color_range tv -video_track_timescale 15360 "$T/novo.mp4"
C=""; [ "$I" -gt 0 ] && C="$I"; [ "$F" -lt "$N" ] && C="${C:+$C,}$F"
if [ -n "$C" ]; then ffmpeg -v error -i "$B" -map 0:v -an -c copy -f segment -segment_frames "$C" -reset_timestamps 1 -segment_format_options video_track_timescale=15360 "$T/p%d.mp4"; fi
: > "$T/lista.txt"
if [ "$I" -gt 0 ]; then echo "file p0.mp4" >> "$T/lista.txt"; fi
echo "file novo.mp4" >> "$T/lista.txt"
if [ "$F" -lt "$N" ]; then if [ "$I" -gt 0 ]; then echo "file p2.mp4" >> "$T/lista.txt"; else echo "file p1.mp4" >> "$T/lista.txt"; fi; fi
ffmpeg -v error -f concat -i "$T/lista.txt" -i "$B" -map 0:v -map 1:a -c copy -movflags +faststart "$T/final.mp4"
ffprobe -v error -select_streams v:0 -show_entries packet=pts_time -of csv=p=0 "$T/final.mp4" | tr -d , | sort -n > "$T/tempos.txt"
python3 -I - "$T/tempos.txt" "$N" <<'PYE' || { echo "ERRO: junção com quadro faltando ou salto de tempo (arquivos em $T)" >&2; exit 1; }
import sys
v=[float(x) for x in open(sys.argv[1])]
ok=len(v)==int(sys.argv[2]) and abs(v[0])<.001 and all(.031<b-a<.036 for a,b in zip(v,v[1:]))
sys.exit(0 if ok else 1)
PYE
# fora do trecho, a imagem precisa ser idêntica à da base
soma(){ ffmpeg -v error -ss "$(python3 -c "print(max(0,$2/30-.01))")" -i "$1" -frames:v 1 -map 0:v -f md5 -; }
for q in $((I/2)) $((I-1)) $F $(((F+N)/2)); do
  if [ "$q" -ge 0 ] && [ "$q" -lt "$((N-1))" ] && { [ "$q" -lt "$I" ] || [ "$q" -ge "$F" ]; }; then
    [ "$(soma "$B" $q)" = "$(soma "$T/final.mp4" $q)" ] || { echo "ERRO: o quadro $q mudou fora do trecho (arquivos em $T)" >&2; exit 1; }
  fi
done
mv "$T/final.mp4" "$D"; rm -r "$T"
echo "EMENDA OK: $D ($N quadros; refeitos $I a $((F-1)), de $(python3 -c "print(round($I/30,2),'a',round($F/30,2))") s)"
