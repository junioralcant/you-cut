#!/bin/bash
# Cria o projeto do vídeo. Uso: bash novo_projeto.sh <tema-em-slug>  -> output/cartoon/<tema>-<AAAA-MM-DD>
set -euo pipefail
[ $# -eq 1 ] && [[ "$1" =~ ^[a-z0-9]+(-[a-z0-9]+)*$ ]] || { echo "ERRO: uso: novo_projeto.sh <tema-em-slug> (minúsculas, números e hífens)" >&2; exit 1; }
A="$(cd "$(dirname "$0")/../assets" && pwd)"; R="$(cd "$A/../../../.." && pwd)"; P="$R/output/cartoon/$1-$(date +%F)"
[ -e "$P" ] && { echo "ERRO: $P já existe" >&2; exit 1; }
mkdir -p "$P"/{src,public,out,voz}
cp "$A"/{Boneco,Bocas,pecas,base,Raiz,apoio,luz,Filme,Cenas}.tsx "$A"/{poses,motor,mov,index,roteiro}.ts "$P/src/"
cp "$A"/{package.json,tsconfig.json,remotion.config.ts,roteiro.py,trilha.py} "$P/"
python3 -I - "$A/Sora-ExtraBold.ttf" "$P/src/fontes.ts" <<'PYE'
import base64,sys
b=base64.b64encode(open(sys.argv[1],"rb").read()).decode()
open(sys.argv[2],"w").write(f'export const FONTES: [string, string][] = [["Sora", "data:font/ttf;base64,{b}"]];\n')
PYE
echo '[]' > "$P/src/palavras.json"; echo '[]' > "$P/src/rms.json"; echo '{}' > "$P/src/falas.json"; echo '{"duracao":10,"modal":7,"joinha":7.2}' > "$P/src/tempo.json"
V=$(node -p "require('$A/package.json').dependencies.remotion"); N=""
for d in "$HOME"/Documents/king-quest-videos/*/node_modules "$R"/output/cartoon/*/node_modules; do
  [ -d "$d/@remotion/renderer" ] && [ -d "$d/typescript" ] && [ "$(node -p "require('$d/remotion/package.json').version" 2>/dev/null)" = "$V" ] && { N="$(cd "$d" && pwd -P)"; break; }
done
if [ -n "$N" ]; then ln -s "$N" "$P/node_modules"; else (cd "$P" && npm install --silent --no-audit --no-fund); fi
echo "P=$P"; echo "PROJETO OK"
