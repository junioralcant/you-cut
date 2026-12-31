import palavras from "./palavras.json";
import rms from "./rms.json";
import type {Boca} from "./Bocas";
export type Mao = "aberta" | "punho" | "apontar" | "dois" | "joinha" | "mordida" | "pinca";
export type Pose = {
  x: number; y: number; s: number; rot: number; tronco: number; dir: number; ox: number; oy: number; lid: number; pup: number; sob: number[];
  l: [number, number]; r: [number, number]; ml: Mao; mr: Mao; al: number; ar: number; boca: Boca; colher: "l" | "r" | "chao" | ""; costas: boolean; pernas: "pe" | "joelho" | "corre" | "chute" | "anda" | "agacha" | "nada" | "livre"; pj?: [number, number][]; obj: "colher" | "papel" | "saco" | "recibo" | "avental" | "mic"; traje?: "avental" | "camisa" | "paleto"; inc: number; ruga: number; boch: number; nariz: number; hum: number; inf: number; cap: number; qx: number; ag: number; om: number; gloss: number; gogo?: boolean; coca?: boolean; dl: number; low: number; br: number; bx: number; giro: number; treme: number; suor: boolean; lf: boolean; pos?: number; olho: number; est: number; bs: number; veia: number;
};
export type Chave = Partial<Pose> & {t: number; corte?: boolean; d?: number};
export const SOB = {neutro: [0, 0, 0, 0], medo: [-22, -20, -22, 20], bravo: [12, 16, 12, -16], susto: [-40, -8, -40, 8], desconf: [10, 10, -26, -8], suplica: [-8, -26, -8, 26], deboche: [12, 9, -40, -12], encara: [-4, -13, -4, 13]};
const mix = (a: number, b: number, p: number) => a + (b - a) * p;
export const poseEm = (t: number, base: Pose, ks: Chave[]): Pose => {
  let v: Pose = base;
  for (const k of ks) {
    if (t < k.t) break;
    const {t: t0, corte, d = 0.2, ...resto} = k, alvo = {...v, ...resto} as Pose;
    const u = corte ? 1 : Math.min(1, (t - t0) / d), q = u - 1, p = u >= 1 ? 1 : d >= 0.5 ? u : 1 + 2.3 * q * q * q + 1.3 * q * q;
    if (p === 1) { v = alvo; continue; }
    const n: any = {...alvo};
    for (const c of ["x", "y", "s", "rot", "tronco", "dir", "ox", "oy", "lid", "pup", "al", "ar", "gloss", "dl", "low", "br", "bx", "giro", "inc", "ruga", "boch", "nariz", "hum", "inf", "cap", "olho", "est", "bs", "veia", "qx", "ag", "om"] as const) n[c] = mix(v[c], alvo[c], p);
    n.sob = alvo.sob.map((b, i) => mix(v.sob[i], b, p));
    if (v.pj && alvo.pj) n.pj = alvo.pj.map((c, i) => [mix(v.pj![i][0], c[0], p), mix(v.pj![i][1], c[1], p)]);
    n.l = [mix(v.l[0], alvo.l[0], p), mix(v.l[1], alvo.l[1], p)]; n.r = [mix(v.r[0], alvo.r[0], p), mix(v.r[1], alvo.r[1], p)];
    v = n;
  }
  return v;
};
const vis = (c: string): Boca | null => {
  const x = c.normalize("NFD").replace(/[^a-zA-Z]/g, "").toLowerCase();
  if (!x || x === "h") return null;
  if (x === "a") return "A"; if ("ei".includes(x)) return "E"; if ("ou".includes(x)) return "O";
  if ("mbp".includes(x)) return "M"; if ("fv".includes(x)) return "F"; return "S";
};
export const falando = (quem: string, t: number): Boca | null => {
  const e = (rms as number[])[Math.round(t * 30)] ?? 0;
  if (e < 0.012) return null;
  for (const [w, a, b, q] of palavras as [string, number, number, string][]) {
    if (q !== quem || t < a || t >= b) continue;
    const vs = [...w].map(vis).filter(Boolean) as Boca[]; if (!vs.length) return null;
    const ps = vs.map((v) => ("AEO".includes(v) ? 2 : 1));
    let r = ((t - a) / (b - a)) * ps.reduce((x, y) => x + y, 0);
    for (let i = 0; i < vs.length; i++) { r -= ps[i]; if (r <= 0) return vs[i]; }
    return vs[vs.length - 1];
  }
  return null;
};
export const energia = (t: number) => Math.min(1, ((rms as number[])[Math.round(t * 30)] ?? 0) / 0.25);
// quem não está falando fica de boca fechada enquanto há voz: boca aberta de espanto ou riso parece fala (29/12/2026)
const VOZ = (palavras as [string, number, number, string][]).reduce<[number, number][]>((v, [, a, b]) => { const u = v[v.length - 1]; if (u && a - u[1] < 0.45) u[1] = Math.max(u[1], b); else v.push([a, b]); return v; }, []);
export const haVoz = (t: number) => VOZ.some(([a, b]) => t >= a - 0.06 && t < b + 0.1);
const FECHA: Partial<Record<Boca, Boca>> = {queixo: "pequena", riso: "meio", sorriso: "meio", cerrada: "triste", dentes: "torta", labio: "M"};
export const calada = (b: Boca, t: number): Boca => (haVoz(t) ? FECHA[b] ?? b : b);
