"""Acha a colher no anel mesmo com voz por cima, pela assinatura do metal (assets/colher.json, média de 7 vídeos do pedreiro).
Uso: PY achar_colher.py <projeto>. Grava analise/colher.json. Completa achar_batidas.py: se o ator bate outro objeto, a assinatura não serve.
Com --inicio <midia>: só diz SIM ou NAO, se a mídia já começa com uma batida de metal em 0,00 s (novo_projeto.sh usa)."""
import json, os, subprocess, sys
import numpy as np
from scipy.signal import butter, find_peaks, sosfilt, stft
from scipy.ndimage import median_filter
def no_inicio(midia):
    """Batida em 0,00 s: o começo dela foi cortado, então não há subida de volume e a busca normal não vê.
    Metal é quase todo agudo e perde volume logo; o "s" da fala também é agudo, mas segue no mesmo nível."""
    r = subprocess.run(["ffmpeg", "-v", "error", "-t", "1", "-i", midia, "-vn", "-ac", "1", "-ar", "48000", "-f", "f32le", "-"], capture_output=True)
    if r.returncode: sys.exit("ERRO: " + r.stderr.decode())
    x = np.frombuffer(r.stdout, np.float32); h = sosfilt(butter(4, [4500, 15000], "bandpass", fs=48000, output="sos"), x)
    v = lambda y, a, b: float(np.sqrt((y[int(a * 48000):int(b * 48000)] ** 2).mean()) + 1e-7) if len(y) >= b * 48000 else 1e-7
    return v(h, 0, .04) > .02 and v(h, 0, .04) / v(x, 0, .04) > .4 and v(h, 0, .03) / v(h, .08, .12) > 2.5
def colher(P):
    r = subprocess.run(["ffmpeg", "-v", "error", "-i", f"{P}/public/audio.wav", "-ac", "1", "-ar", "48000", "-f", "f32le", "-"], capture_output=True)
    if r.returncode: sys.exit("ERRO: " + r.stderr.decode())
    f, t, Z = stft(np.frombuffer(r.stdout, np.float32), 48000, nperseg=1024, noverlap=784); k = (f > 4800) & (f < 13000)
    L = 20 * np.log10(np.abs(Z[k]) + 1e-7); W = L - median_filter(L, size=(15, 1)); hi = L.mean(0); on = np.r_[np.zeros(3), hi[3:] - hi[:-3]]
    A = np.array(json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "../assets/colher.json")))); C = []
    for i in find_peaks(on, height=6, distance=8)[0]:
        if i + 12 >= W.shape[1]: continue
        s = W[:, i + 3:i + 11].mean(1); C.append((round(float(t[i]), 2), float((((s - s.mean()) / (s.std() + 1e-9)) * A).mean())))
    firme = [a for a, c in C if c >= .45]
    # toque fraco só conta perto de um firme: o ator costuma dar 2 ou 3 seguidos
    return firme, [a for a, c in C if .3 <= c < .45 and any(abs(a - b) < .5 for b in firme)], [a for a, c in C if .36 <= c < .45 and not any(abs(a - b) < .5 for b in firme)]
if __name__ == "__main__":
    if len(sys.argv) == 3 and sys.argv[1] == "--inicio": print("SIM" if no_inicio(sys.argv[2]) else "NAO"); sys.exit()
    if len(sys.argv) != 2: sys.exit("ERRO: uso: achar_colher.py <projeto>")
    a, b, c = colher(sys.argv[1]); ini = no_inicio(f"{sys.argv[1]}/public/audio.wav"); json.dump(dict(provavel=sorted(a + b), talvez=c, inicio=ini), open(f"{sys.argv[1]}/analise/colher.json", "w"))
    if ini: print("BATIDA EM 0,00 s: o projeto não tem entrada; ver \"Som no primeiro instante\" em pedreiro.md")
    print(f"provável: {sorted(a + b)}\nconferir: {c}\nCOLHER OK: ver cada um nos quadros do original antes de pôr em BATIDAS")
