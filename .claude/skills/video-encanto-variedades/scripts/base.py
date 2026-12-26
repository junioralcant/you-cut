"""Corta e emenda as midias do cliente conforme src/roteiro.json -> public/base.mp4. Uso: base.py <projeto>"""
import json, os, subprocess, sys
from concurrent.futures import ThreadPoolExecutor
if len(sys.argv) != 2: sys.exit(__doc__)
P = os.path.abspath(sys.argv[1]); C = json.load(open(f"{P}/src/roteiro.json"))["clipes"]; T = f"{P}/analise"
def dur(f): return float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", f], capture_output=True, text=True, check=True).stdout)
def corta(k):
    c = C[k]; f = f"{P}/fonte/{c['arquivo']}"; a = C[k - 1]["ate"] if k else 0; n = round(c["ate"] * 30) - round(a * 30); foto = f.endswith(".jpg")
    enq = "scale=1080:1920:force_original_aspect_ratio=increase:flags=lanczos,crop=1080:1920,setsar=1,format=yuv420p"
    if foto: ent = ["-loop", "1", "-framerate", "30", "-i", f]; vf = enq
    else:
        if c["de"] + c["usa"] > dur(f) + .05: raise ValueError(f"clipe {k}: pede até {c['de'] + c['usa']:.2f}s, mas {c['arquivo']} tem {dur(f):.2f}s")
        ent = ["-ss", str(c["de"]), "-t", str(c["usa"] + .1), "-i", f]; vf = f"setpts=(PTS-STARTPTS)*{(c['ate'] - a) / c['usa']},fps=30,{enq},tpad=stop_mode=clone:stop_duration=1"
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-threads", "3", *ent, "-an", "-vf", vf, "-frames:v", str(n), "-c:v", "libx264", "-preset", "veryfast", "-crf", "14", "-g", "15", "-color_primaries", "bt709", "-color_trc", "bt709", "-colorspace", "bt709", f"{T}/seg_{k:02d}.mp4"], check=True)
try:
    with ThreadPoolExecutor(3) as ex: list(ex.map(corta, range(len(C))))
except (ValueError, subprocess.CalledProcessError) as e: sys.exit(f"ERRO: {e}")
open(f"{T}/segs.txt", "w").write("".join(f"file 'seg_{k:02d}.mp4'\n" for k in range(len(C))))
subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "concat", "-safe", "0", "-i", f"{T}/segs.txt", "-c", "copy", f"{P}/public/base.mp4"], check=True)
for k in range(len(C)): os.remove(f"{T}/seg_{k:02d}.mp4")
print(f"BASE OK: {dur(f'{P}/public/base.mp4'):.2f} s")
