#!/bin/bash
# Confere ferramentas e imprime PY (transcrição) e PYVOZ (timbre). Uso: bash preparar_ambiente.sh
set -u; falhou=0
for c in ffmpeg ffprobe node npx python3; do command -v $c >/dev/null || { echo "ERRO: $c ausente" >&2; falhou=1; }; done
V="$HOME/.cache/animar-cartoon-venv"; PY="$V/bin/python"
if ! "$PY" -c "import mlx_whisper, numpy" 2>/dev/null; then
  echo "Criando $V (mlx-whisper, exige Mac com Apple Silicon)..." >&2
  BASE=$(command -v python3.12 || command -v python3.11 || command -v python3)
  "$BASE" -m venv "$V" && "$V/bin/pip" -q install mlx-whisper numpy >&2 || { echo "ERRO: falha ao instalar mlx-whisper" >&2; falhou=1; }
fi
PYVOZ=""
for v in "$HOME/.cache/pyannote-venv" "$HOME/Documents/YouCut/.venv"; do [ -z "$PYVOZ" ] && "$v/bin/python" -c "import pyannote.audio" 2>/dev/null && PYVOZ="$v/bin/python"; done
[ -n "$PYVOZ" ] || echo "AVISO: pyannote ausente; conferir_vozes.py e conferir_falas.py não rodam" >&2
[ -d "$HOME/.cache/huggingface/hub/models--mlx-community--whisper-large-v3-turbo" ] || echo "AVISO: modelo whisper-large-v3-turbo será baixado (~1,6 GB) no primeiro uso" >&2
df -h "$HOME" | awk 'NR==2{print "LIVRE="$4}'
[ $falhou -ne 0 ] && exit 1
echo "PY=$PY"; echo "PYVOZ=$PYVOZ"; echo "AMBIENTE OK"
