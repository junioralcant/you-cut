"""Ordena textos candidatos pela probabilidade no áudio. Uso: PY pontuar_hipoteses.py <projeto> <ini> <fim> "texto 1" "texto 2" ..."""
import sys, wave
import numpy as np, mlx.core as mx, huggingface_hub
from mlx_whisper.audio import N_FRAMES, log_mel_spectrogram, pad_or_trim
from mlx_whisper.load_models import load_model
from mlx_whisper.tokenizer import get_tokenizer
P, a, b, *ts = sys.argv[1:]
if len(ts) < 2: sys.exit("ERRO: passe pelo menos dois textos")
A = np.frombuffer(wave.open(f"{P}/analise/a.wav").readframes(10**9), np.int16).astype(np.float32) / 32768
m = load_model(huggingface_hub.snapshot_download("mlx-community/whisper-large-v3-turbo"), mx.float16)
tk = get_tokenizer(True, num_languages=m.num_languages, language="pt", task="transcribe")
x = np.pad(A[int(float(a) * 16000):int(float(b) * 16000)], (1600, 1600))
mel = pad_or_trim(log_mel_spectrogram(mx.array(x), n_mels=m.dims.n_mels, padding=480000), N_FRAMES, axis=-2).astype(mx.float16)
af = m.embed_audio(mel[None]); R = []
for t in ts:
    p = list(tk.sot_sequence) + [tk.no_timestamps]; y = tk.encode(" " + t) + [tk.eot]
    lg = m.logits(mx.array([(p + y)[:-1]]), af)[0].astype(mx.float32); lp = lg - mx.logsumexp(lg, -1, keepdims=True)
    R.append((sum(float(lp[len(p) - 1 + i, y[i]]) for i in range(len(y))), t))
for s, t in sorted(R, reverse=True): print(f"{s:7.1f}  {t}")
print("HIPOTESES OK (maior = mais provável; diferença menor que 3 não decide)")
