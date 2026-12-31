"""Acha fala resmungada, baixa demais para ouvir no celular (a boca mexe e parece que não sai som), e levanta só esse trecho.
Uso: PY levantar_falas.py <projeto> [nao=36.4,88.4]   (nao = início das legendas que devem ficar baixas)
Rodar depois de preparar_dados.py e antes de juntar_final.py; depois rodar preparar_dados.py outra vez, por causa do volume da boca.
Parte sempre de public/audio-cru.wav: pode repetir sem acumular. Grava analise/falas_baixas.json."""
import json, os, re, shutil, subprocess, sys, wave
import numpy as np
from scipy.signal import butter, sosfiltfilt, istft, stft
if len(sys.argv) < 2: sys.exit("ERRO: uso: levantar_falas.py <projeto> [nao=seg,seg]")
P = sys.argv[1]; NAO = [float(v) for a in sys.argv[2:] if a.startswith("nao=") for v in a[4:].split(",") if v]
A, O, C = (f"{P}/public/{n}.wav" for n in ("audio", "audio-original", "audio-cru")); SR = 48000
if not os.path.exists(C): shutil.copy(O if os.path.exists(O) else A, C)
r = subprocess.run(["ffmpeg", "-v", "error", "-i", C, "-ac", "2", "-ar", str(SR), "-f", "f32le", "-"], capture_output=True)
if r.returncode: sys.exit("ERRO: " + r.stderr.decode())
x = np.frombuffer(r.stdout, np.float32).reshape(-1, 2).astype(np.float64); y = x.copy()
voz = sosfiltfilt(butter(3, [200, 3800], "bandpass", fs=SR, output="sos"), x.mean(1))
def nivel(s, a, b):
    z = s[int(a * SR):int(b * SR)]; n = len(z) // 1920
    return 20 * np.log10(np.percentile(np.sqrt((z[:n * 1920].reshape(n, 1920) ** 2).mean(1)), 80) + 1e-6) if n > 2 else None
W = json.load(open(f"{P}/src/palavras.json")); L = []
for a, b, q, t in re.findall(r'^\s*\[([\d.]+), ([\d.]+), "(\w)", "([^"]*)"', open(f"{P}/src/roteiro.ts").read(), re.M):
    w = [k for k in W if k[3] == q and float(a) - .1 <= (k[1] + k[2]) / 2 <= float(b) + .1]
    if w: i, f = min(k[1] for k in w), max(k[2] for k in w); n = nivel(voz, i, f); L += [(float(a), i, f, t, n)] if n is not None else []
if not L: sys.exit("ERRO: nenhuma legenda com palavra; rodar preparar_dados.py antes")
M = float(np.median([k[4] for k in L])); BAIXAS = []
for a, i, f, t, n in L:
    if n > M - 16 or n < M - 40: continue  # abaixo de 40 dB não há fala para levantar
    if any(abs(a - v) < .1 for v in NAO): print(f"MANTIDA {a:.2f}: {t}"); continue
    k0, k1 = max(0, int((i - .4) * SR)), min(len(x), int((f + .4) * SR)); s = x[k0:k1].copy()
    # tira o ronco grave e o chiado de fundo antes de aumentar, senão sobe tudo junto
    s = sosfiltfilt(butter(3, 150, "highpass", fs=SR, output="sos"), s, axis=0); lim = []
    for c in range(2):
        _, _, Z = stft(s[:, c], SR, nperseg=2048, noverlap=1536); m = np.abs(Z); piso = np.percentile(m, 20, axis=1, keepdims=True)
        _, v = istft(Z * np.clip(1 - 1.6 * piso / (m + 1e-9), .12, 1), SR, nperseg=2048, noverlap=1536); lim.append(np.resize(v, len(s)))
    s = np.stack(lim, 1); vs = sosfiltfilt(butter(3, [200, 3800], "bandpass", fs=SR, output="sos"), s.mean(1)); g = min(24, M - 5 - nivel(vs, i - k0 / SR, f - k0 / SR)); s *= 10 ** (g / 20); s = np.tanh(s / .7) * .7
    tt = np.arange(k0, k1) / SR; e = np.clip(np.minimum(tt - (i - .05), (f + .05) - tt) / .04, 0, 1)[:, None]
    y[k0:k1] = y[k0:k1] * (1 - e) + s * e; BAIXAS.append(dict(t=a, texto=t, antes=round(n - M, 1), ganho=round(g, 1)))
    print(f"FALA BAIXA {a:.2f}: {n - M:.0f} dB em relação às outras, levantada {g:.0f} dB: {t}")
for F in [A] + ([O] if os.path.exists(O) else []):
    w = wave.open(F, "wb"); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((np.clip(y, -1, 1) * 32767).astype("<i2").tobytes()); w.close()
json.dump(BAIXAS, open(f"{P}/analise/falas_baixas.json", "w"), ensure_ascii=False)
print(f"FALAS BAIXAS OK: {len(BAIXAS)} levantadas. Agora: {'juntar_final.py e ' if os.path.exists(O) else ''}preparar_dados.py")
