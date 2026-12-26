import {lim, rnd} from "./base";
type K = [number, number][];
/** mola: vai de valor em valor com peso, passa um pouco do ponto e acomoda. f = rapidez, z = amortecimento */
export const mola = (t: number, k: K, f = 1.5, z = 0.55) => { const w = 6.2832 * f, d = w * Math.sqrt(1 - z * z); let v = k[0][1]; for (let i = 1; i < k.length; i++) { const x = t - k[i][0]; if (x > 0) v += (k[i][1] - k[i - 1][1]) * (1 - Math.exp(-z * w * x) * (Math.cos(d * x) + ((z * w) / d) * Math.sin(d * x))); } return v; };
/** olhar: salto rápido e seco, com microtremor de fixação */
export const olhar = (t: number, k: K, s = 0) => mola(t, k, 5, 0.9) + (rnd(Math.floor(t * 1.7 + s) + s) - 0.5) * 0.1;
/** ruído suave, sem repetição visível (-1 a 1) */
export const ru = (t: number, s = 0) => { const i = Math.floor(t), u = t - i, e = u * u * u * (u * (u * 6 - 15) + 10); return (rnd(i + s * 17.3) * (1 - e) + rnd(i + 1 + s * 17.3) * e) * 2 - 1; };
/** respiração: puxa em 38% do ciclo, solta devagar e descansa (0 a 1) */
export const resp = (t: number, per = 3.4, fa = 0) => { const u = (((t / per + fa) % 1) + 1) % 1; return u < 0.38 ? 0.5 - 0.5 * Math.cos((u / 0.38) * Math.PI) : u < 0.86 ? 0.5 + 0.5 * Math.cos(((u - 0.38) / 0.48) * Math.PI) : 0; };
/** rajadas de vento */
export const vento = (t: number, s = 0) => 0.45 + 0.55 * ru(t * 0.8, s) + 0.25 * ru(t * 2.3, s + 3);
/** piscada: fecha em 2 quadros, abre em 5; intervalo irregular ou tempos dados */
export const piscada = (t: number, id: string, lista?: number[]) => { const h = [...id].reduce((a, c) => a + c.charCodeAt(0), 0), n = Math.floor(t / 2.7), cs = lista ?? [n - 1, n, n + 1].map((q) => (q + 0.25 + 0.6 * rnd(q + h)) * 2.7); let a = 1; cs.forEach((c) => { const x = t - c; if (x > -0.08 && x < 0.24) a = Math.min(a, x < 0 ? -x / 0.08 : x < 0.04 ? 0 : (x - 0.04) / 0.2); }); return a * a * (3 - 2 * a); };
/** deforma um desenho (comandos M L C Q absolutos) ponto a ponto: tecido e corpo dobram em vez de girar duros */
export const dobra = (d: string, fn: (x: number, y: number) => [number, number]) => d.replace(/([MLCQ])([^MLCQZ]*)/g, (_, c: string, a: string) => { const n = (a.match(/-?(?:\d+\.?\d*|\.\d+)(?:e-?\d+)?/g) ?? []).map(Number), o: string[] = []; for (let i = 0; i + 1 < n.length; i += 2) o.push(fn(n[i], n[i + 1]).map((v) => v.toFixed(1)).join(" ")); return c + o.join(" "); });
/** batida: levanta com calma, desce acelerando até q; depois do impacto devolve o tranco */
export const batidas = (t: number, qs: number[]) => { let alto = 0, tranco = 0; qs.forEach((q) => { const x = t - q; if (x > -0.62 && x < 0) alto = Math.max(alto, x < -0.16 ? Math.sin(((x + 0.62) / 0.46) * 1.571) : 1 - ((x + 0.16) / 0.16) ** 2.4); if (x >= 0) tranco += Math.exp(-x * 7) * Math.cos(x * 15); }); return {alto, tranco}; };
void lim;
/** mão ou ponto: [segundo, x, y] */
export const ponto = (t: number, k: [number, number, number][], f = 1.7, z = 0.6): [number, number] => [mola(t, k.map((p) => [p[0], p[1]]), f, z), mola(t, k.map((p) => [p[0], p[2]]), f, z)];
