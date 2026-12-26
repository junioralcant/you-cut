#!/bin/bash
# Cria o projeto de um anuncio. Uso: novo_projeto.sh <produto-slug> <video-ou-foto> [mais midias...]
set -euo pipefail
[ $# -ge 2 ] || { echo "ERRO: uso: novo_projeto.sh <produto-slug> <video-ou-foto> [...]" >&2; exit 1; }
S="$1"; shift; [[ "$S" =~ ^[a-z0-9]+(-[a-z0-9]+)*$ ]] || { echo "ERRO: slug só com minúsculas, números e hífen: $S" >&2; exit 1; }
for m in "$@"; do [ -f "$m" ] || { echo "ERRO: mídia não encontrada: $m" >&2; exit 1; }; done
A="$(cd "$(dirname "$0")/../assets" && pwd)"; P="$HOME/Documents/encanto-$S-$(date +%F)"
[ -e "$P" ] && { echo "ERRO: $P já existe; use outro slug ou continue nele" >&2; exit 1; }
L=$(df -g "$HOME" | awk 'NR==2{print $4}'); [ "$L" -ge 3 ] || { echo "ERRO: só ${L} GB livres; são precisos 3 GB" >&2; exit 1; }
mkdir -p "$P"/{src,public,audio,fonte,analise,out,versoes}
echo "$S" > "$P/slug.txt"
cp "$A"/{Anuncio,Legenda,Raiz,base}.tsx "$A"/{index.ts,marca.json} "$P/src/"
cp "$A"/{package.json,tsconfig.json,remotion.config.ts,quadros.mjs} "$P/"
cp "$A"/*.ttf "$A/logo.png" "$P/public/"; cp "$A"/*.wav "$P/audio/"
cp "$A/exemplo-roteiro.json" "$P/src/roteiro.json"; cp "$A/exemplo-legendas.json" "$P/src/legendas.json"
cp "$A/exemplo-voz.txt" "$P/voz.txt"; cp "$A/exemplo-tela.txt" "$P/tela.txt"
# clone APFS: não ocupa espaço nem mexe no projeto de origem
N=""; for d in "$HOME"/Documents/encanto-*/node_modules; do [ -d "$d/@remotion/renderer" ] && N="$d"; done
if [ -n "$N" ]; then cp -cR "$N" "$P/node_modules"; else (cd "$P" && npm install --silent); fi
for m in "$@"; do
  b="$(basename "$m")"; n="$(echo "${b%.*}" | tr -c 'A-Za-z0-9_\n-' '_')"; x="$(echo "${b##*.}" | tr A-Z a-z)"
  for q in "$P/fonte/$n".*; do [ -e "$q" ] && { echo "ERRO: duas mídias viram o mesmo nome: $n" >&2; exit 1; }; done
  case "$x" in
    jpg|jpeg|png|heic|webp) sips -s format jpeg -s formatOptions 92 "$m" --out "$P/fonte/$n.jpg" >/dev/null
      echo "FOTO  fonte/$n.jpg";;
    *) c=$(ffprobe -v error -select_streams v:0 -show_entries stream=color_transfer -of csv=p=0 "$m" | tr -d ',\n')
      if [[ "$c" == arib-std-b67* || "$c" == smpte2084* ]]; then
        avconvert --source "$m" --output "$P/fonte/$n.mov" --preset Preset1920x1080 >/dev/null; f="$n.mov"; echo "(HDR convertido para SDR)"
      else cp "$m" "$P/fonte/$n.$x"; f="$n.$x"; fi
      ffmpeg -v error -i "$P/fonte/$f" -vf "fps=2:start_time=0,scale=200:-2,tile=8x5:padding=4" -fps_mode passthrough "$P/analise/${n}_%02d.jpg"
      echo "VIDEO fonte/$f  $(ffprobe -v error -show_entries format=duration -of csv=p=0 "$P/fonte/$f") s  folhas: analise/${n}_*.jpg (1 quadro a cada 0,5 s, 8 por linha, 40 por folha)";;
  esac
done
echo "PROJETO OK: $P"
