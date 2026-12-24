"""Confere pelo timbre se cada legenda está com o personagem certo. Uso: PYVOZ conferir_vozes.py <projeto>"""
import glob, os, sys, warnings, wave
warnings.filterwarnings("ignore")
import numpy as np, torch
from pyannote.audio import Inference, Model
sys.dont_write_bytecode = True
from roteiro_leg import ler
P = sys.argv[1]; L = ler(P)
ck = glob.glob(os.path.expanduser("~/.cache/huggingface/hub/models--pyannote--wespeaker-voxceleb-resnet34-LM/snapshots/*/pytorch_model.bin"))
inf = Inference(Model.from_pretrained(ck[0] if ck else "pyannote/wespeaker-voxceleb-resnet34-LM"), window="whole")
A = np.frombuffer(wave.open(f"{P}/analise/a.wav").readframes(10**9), np.int16).astype(np.float32) / 32768
def emb(a, b):
    x = A[int(a * 16000):int(b * 16000)]
    if len(x) < 24000: x = np.tile(x, int(np.ceil(24000 / len(x))))
    v = np.asarray(inf({"waveform": torch.tensor(x)[None], "sample_rate": 16000})).ravel(); return v / np.linalg.norm(v)
E = [emb(a, b) for a, b, _, _ in L]; Q = sorted({l[2] for l in L}); ruins = 0
if len(Q) < 2: sys.exit("ERRO: LEG tem um personagem só; nada a comparar")
for i, (a, b, q, t) in enumerate(L):
    # a mediana tolera rótulos errados entre as referências
    s = {k: float(np.median([E[i] @ E[j] for j in range(len(L)) if j != i and L[j][2] == k] or [0])) for k in Q}
    g = max(s, key=s.get); outro = max(v for k, v in s.items() if k != g)
    m = "TROCADO?" if g != q else "incerto" if s[g] - outro < .08 else "ok"; ruins += m != "ok"
    print(f"{m:8} {a:6.2f} legenda={q} voz={g} " + " ".join(f"{k}:{v:.2f}" for k, v in s.items()) + f" | {t}")
print(f"VOZES OK: {len(L)} legendas, {ruins} para revisar")
