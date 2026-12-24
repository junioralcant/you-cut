"""Acha toques de metal (colher no anel) no áudio. Uso: PY achar_batidas.py <projeto>
Lista candidatos; "s" e "t" da fala também aparecem: confirmar cada um nos quadros do original antes de usar."""
import subprocess, sys
import numpy as np
from scipy.signal import butter, find_peaks, sosfilt
sys.dont_write_bytecode = True
if len(sys.argv) != 2: sys.exit("ERRO: uso: achar_batidas.py <projeto>")
SR, N = 48000, 240
r = subprocess.run(["ffmpeg", "-v", "error", "-i", f"{sys.argv[1]}/public/audio.wav", "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"], capture_output=True)
if r.returncode: sys.exit("ERRO: " + r.stderr.decode())
x = np.frombuffer(r.stdout, np.float32)
def env(a, b):
    y = sosfilt(butter(4, [a, b], "bandpass", fs=SR, output="sos"), x) ** 2; m = len(y) // N
    return np.sqrt(y[:m * N].reshape(m, N).mean(1))
h, l = env(6500, 11000), env(200, 3000); q = 0
for i in find_peaks(h, distance=16, prominence=.03)[0]:
    antes = h[max(0, i - 6):max(1, i - 3)].mean() + 1e-5; d = i
    while d < len(h) - 1 and h[d] > h[i] * .35: d += 1
    ataque, dura, agudo = h[i] / antes, (d - i) * 5, h[i] / (l[i] + 1e-5)
    if ataque > 2.5 and dura <= 55 and agudo > .25:
        q += 1; print(f"{i * N / SR:7.2f}s forca {h[i]:.3f} ataque {ataque:6.1f} dura {dura:3d} ms {'<<< provável' if ataque > 9 and dura <= 35 and .9 < agudo < 4.5 else ''}")
print(f"BATIDAS OK: {q} candidatos")
