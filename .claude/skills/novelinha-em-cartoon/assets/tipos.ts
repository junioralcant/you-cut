// Tipos das tomadas e atalhos para as falas (src/falas.json)
import F from "./falas.json";
import type {Chave} from "./motor";
import type {Quem} from "./Boneco";
const D = F as unknown as Record<string, {ini: number; fim: number; quem: string; texto: string; palavras: [string, number, number][]}>;
const fala = (k: string) => D[k] ?? (() => { throw new Error(`fala "${k}" não existe em roteiro.py`); })();
// I = início da fala, X = fim da fala, W = início da palavra (minúscula, sem acento; terceiro argumento para repetição)
export const I = (k: string) => fala(k).ini, X = (k: string) => fala(k).fim;
export const W = (k: string, w: string, n = 0) => { const p = fala(k).palavras.filter((x) => x[0] === w)[n]; if (!p) throw new Error(`palavra "${w}" (${n}) não existe na fala "${k}"`); return p[1]; };
export const LEG = Object.values(D).map((f) => [f.ini - 0.03, f.fim + 0.22, f.quem, f.texto] as [number, number, Quem, string]);
export type Lugar = "sala" | "rua" | "festa" | "palco" | "plateia" | "porta" | "lata" | "sapato" | "alianca";
export type Cam = [number, number, number]; // x e y do centro, zoom
export type Ator = {q: Quem; k: Chave[]; blur?: number};
// carro = carrinho de pipoca em cena; abre = segundo em que a porta abre; derrama = [segundo, x, y] do saquinho que cai
// segue = [ator, distância]: a câmera corre junto com ele no eixo x
export type Tomada = {t: number; lugar: Lugar; at: Ator[]; cam: Cam; ate: Cam; segue?: [Quem, number]; blur?: number; luz?: "dia" | "noite" | "tarde"; lado?: 1 | -1; carro?: boolean; abre?: number; derrama?: [number, number, number]};
