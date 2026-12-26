import falas from "./falas.json";
import tempo from "./tempo.json";
type Fala = {ini: number; fim: number; texto: string; palavras: [string, number, number][]};
export const F = falas as unknown as Record<string, Fala>;
/** calculado por vozes.py: duração, entrada da vinheta e segundo da joinha */
export const CONFIG = tempo;
/** segundo em que começa a n-ésima palavra p (sem acento) da fala f */
export const em = (f: string, p: string, n = 0) => { const w = F[f].palavras.filter((q) => q[0] === p)[n]; if (!w) throw new Error(`palavra ${p} não existe em ${f}`); return w[1]; };
export const ini = (f: string) => F[f].ini;
export const fim = (f: string) => F[f].fim;
