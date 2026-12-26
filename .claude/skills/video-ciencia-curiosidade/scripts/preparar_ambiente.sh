#!/bin/bash
# Confere tudo antes de começar e imprime PY (voz) e PYSOM (trilha). Uso: bash preparar_ambiente.sh
set -u; B="$(cd "$(dirname "$0")/.." && pwd)"; falhou=0
for c in ffmpeg ffprobe node npx python3 curl; do command -v $c >/dev/null || { echo "ERRO: $c ausente" >&2; falhou=1; }; done
bash "$B/../animar-video-em-cartoon/scripts/preparar_ambiente.sh" 2>&1 | grep -E "^(PY=|LIVRE=|ERRO)" || falhou=1
T="$HOME/.cache/trilha"; PS="$T/venv/bin/python"
if ! "$PS" -c "import tinysoundfont, scipy, numpy" 2>/dev/null; then echo "Criando $T/venv..." >&2; mkdir -p "$T"; python3 -m venv "$T/venv" && "$T/venv/bin/pip" -q install tinysoundfont scipy numpy >&2 || { echo "ERRO: trilha não instalada" >&2; falhou=1; }; fi
SF="$T/sf/MuseScore_General.sf3"
[ -s "$SF" ] || { mkdir -p "$T/sf"; curl -fsSL -o "$SF.parte" https://ftp.osuosl.org/pub/musescore/soundfont/MuseScore_General/MuseScore_General.sf3 && mv "$SF.parte" "$SF" || { echo "ERRO: banco de instrumentos não baixado ($SF)" >&2; falhou=1; }; }
echo "PYSOM=$PS"
[ -s "$B/../animar-video-em-cartoon/assets/da-like.m4a" ] || { echo "ERRO: falta o áudio da vinheta (animar-video-em-cartoon/assets/da-like.m4a)" >&2; falhou=1; }
grep -q "^GOOGLE_TTS_API_KEY=." "$B/../../../.env" 2>/dev/null || { echo "ERRO: GOOGLE_TTS_API_KEY ausente no .env do YouCut" >&2; falhou=1; }
[ $falhou -eq 0 ] && echo "AMBIENTE OK" || exit 1
