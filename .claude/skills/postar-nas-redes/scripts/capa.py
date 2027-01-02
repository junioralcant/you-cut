"""Capa padrão do @anima.nos: primeira cena do vídeo, sem legenda, com "História do X" branco e "PARTE N" amarelo.
Uso: <YouCut>/.venv/bin/python capa.py <projeto Remotion | video.mp4> "História do Davi" <N, ou 0 sem parte> <saida.jpg>
Com projeto, a cena sai sem legenda. Com MP4, a legenda que estiver no primeiro quadro continua na imagem."""
import shutil, subprocess, sys, tempfile
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont
if len(sys.argv) != 5: sys.exit("ERRO: uso: capa.py <projeto|video.mp4> <titulo> <N> <saida.jpg>")
origem, titulo, n, saida = Path(sys.argv[1]).resolve(), sys.argv[2], int(sys.argv[3]), Path(sys.argv[4]).expanduser().resolve()
FONTE = str(Path(__file__).resolve().parents[2] / "novelinha-em-cartoon/assets/Sora-ExtraBold.ttf")
LEG = "{leg && <div"
JS = r'''
import {createRequire} from "module"; import path from "path";
const [raiz, pasta, out] = process.argv.slice(2); process.chdir(raiz);
const req = createRequire(path.join(raiz, "package.json")), {bundle} = req("@remotion/bundler"), {selectComposition, renderStill, openBrowser} = req("@remotion/renderer");
const serveUrl = await bundle({entryPoint: path.join(raiz, pasta, "index.ts"), rootDir: raiz, publicDir: path.join(raiz, "public")}), b = await openBrowser("chrome");
const composition = await selectComposition({serveUrl, id: "Cartoon", puppeteerInstance: b});
await renderStill({serveUrl, composition, puppeteerInstance: b, frame: 0, output: out}); await b.close({silent: true});
'''
with tempfile.TemporaryDirectory() as t:
    png = Path(t) / "q.png"
    if origem.is_dir():
        filme = (origem / "src/Filme.tsx").read_text()
        if filme.count(LEG) != 1: sys.exit(f"ERRO: não achei a legenda em {origem}/src/Filme.tsx; usar o MP4 no lugar do projeto")
        copia = Path(tempfile.mkdtemp(prefix="src-capa-", dir=origem))
        try:
            shutil.copytree(origem / "src", copia, dirs_exist_ok=True)
            (copia / "Filme.tsx").write_text(filme.replace(LEG, "{false && leg && <div"))
            js = Path(t) / "q.mjs"; js.write_text(JS)
            subprocess.run(["node", str(js), str(origem), copia.name, str(png)], check=True, stdout=subprocess.DEVNULL)
        finally: shutil.rmtree(copia)
    else: subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(origem), "-frames:v", "1", str(png)], check=True)
    im = Image.open(png).convert("RGB")
if im.size != (1080, 1920): sys.exit(f"ERRO: quadro {im.size}, esperado 1080x1920")
g = Image.new("L", (1, 1920))
for y in range(1920): g.putpixel((0, y), int(190 * min(1, max(0, (y - 1180) / 420)) ** 1.4))
im.paste((18, 16, 30), (0, 0), g.resize((1080, 1920)))
d, f = ImageDraw.Draw(im), lambda k: ImageFont.truetype(FONTE, k)
d.text((540, 1430 if n else 1500), titulo, font=f(50), fill=(255, 255, 255), anchor="mm")
if n: d.text((540, 1535), f"PARTE {n}", font=f(112), fill=(255, 225, 77), anchor="mm")
saida.parent.mkdir(parents=True, exist_ok=True); im.save(saida, quality=93)
print(f"CAPA OK: {saida}")
