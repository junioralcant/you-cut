#!/bin/bash
# Cria o projeto do episódio. Uso: bash novo_projeto.sh <tema-em-slug> [projeto-anterior]  -> output/cartoon/novelinha-<tema>-<AAAA-MM-DD>
# Com o projeto anterior (parte 2 em diante) herda elenco, cenários e peças dele; ritmo, bocas e atuação vêm sempre da skill.
set -euo pipefail
[ $# -ge 1 ] && [ $# -le 2 ] && [[ "$1" =~ ^[a-z0-9]+(-[a-z0-9]+)*$ ]] || { echo "ERRO: uso: novo_projeto.sh <tema-em-slug> [projeto-anterior]" >&2; exit 1; }
A="$(cd "$(dirname "$0")/../assets" && pwd)"; R="$(cd "$A/../../../.." && pwd)"; P="$R/output/cartoon/novelinha-$1-$(date +%F)"; V="${2:-}"
[ -e "$P" ] && { echo "ERRO: $P já existe" >&2; exit 1; }
[ -z "$V" ] || [ -f "$V/src/tipos.ts" ] || { echo "ERRO: $V não é projeto desta skill (falta src/tipos.ts); a parte 1 de A formatura já está em assets, criar sem o segundo argumento" >&2; exit 1; }
mkdir -p "$P"/{src,public,out,voz}
for f in "$A"/*.ts "$A"/*.tsx; do case "$(basename "$f")" in exemplo-*|remotion.config.ts) ;; *) cp "$f" "$P/src/";; esac; done
cp "$A"/{package.json,tsconfig.json,remotion.config.ts,roteiro.py,trilha.py} "$P/"
[ -z "$V" ] || { cp "$V"/src/{Elenco,Boneco,Cenarios,pecas,Filme}.tsx "$V"/src/{caras,tipos,motor}.ts "$P/src/"; [ ! -f "$V/src/corrida.ts" ] || cp "$V/src/corrida.ts" "$P/src/"
  for f in "$V"/src/*.ts "$V"/src/*.tsx; do b="$(basename "$f")"; case "$b" in Folha*|fontes.ts) ;; *) [ -e "$P/src/$b" ] || cp "$f" "$P/src/";; esac; done; } # cenários e peças extras que a história criou
python3 -I - "$A/Sora-ExtraBold.ttf" "$P/src/fontes.ts" <<'PYE'
import base64,sys
b=base64.b64encode(open(sys.argv[1],"rb").read()).decode()
open(sys.argv[2],"w").write(f'export const FONTES: [string, string][] = [["Sora", "data:font/ttf;base64,{b}"]];\n')
PYE
echo '[]' > "$P/src/palavras.json"; echo '[]' > "$P/src/rms.json"; echo '[]' > "$P/src/voz.json"; echo '{"duracao":10,"modal":7}' > "$P/src/tempo.json"
echo '{"abre":{"quem":"b","ini":0.1,"fim":2,"texto":"TROCAR","palavras":[["trocar",0.1,2]]},"fim":{"quem":"p","ini":2.2,"fim":3,"texto":"TROCAR","palavras":[["comenta",2.2,2.5],["parte",2.5,2.8]]}}' > "$P/src/falas.json"
N=""; W=$(node -p "require('$A/package.json').dependencies.remotion")
for d in "$R"/output/cartoon/*/node_modules "$HOME"/Documents/king-quest-videos/*/node_modules; do
  [ -d "$d/@remotion/renderer" ] && [ -d "$d/typescript" ] && [ "$(node -p "require('$d/remotion/package.json').version" 2>/dev/null)" = "$W" ] && { N="$(cd "$d" && pwd -P)"; break; }
done
if [ -n "$N" ]; then ln -s "$N" "$P/node_modules"; else (cd "$P" && npm install --silent --no-audit --no-fund); fi
echo "P=$P"; echo "PROJETO OK"
