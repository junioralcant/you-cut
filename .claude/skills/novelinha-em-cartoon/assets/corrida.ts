// Corrida com passada de verdade: contato, apoio, impulso e voo. O quadril sobe e desce pelo pé que está no chão, então o pé não afunda nem flutua.
// Ângulos em graus por fase do ciclo de uma perna (0 = o pé toca o chão). A outra perna e o braço do mesmo lado ficam meia volta adiante.
import type {Pose} from "./motor";
type P2 = [number, number];
const FASE = [0, 0.14, 0.34, 0.48, 0.64, 0.8, 0.92];
const COXA = [34, 14, -24, -14, 24, 56, 48], JOELHO = [16, 40, 12, 72, 116, 84, 28], PE = [-14, 0, 44, 62, 40, 6, -18];
const rad = Math.PI / 180;
const ciclo = (v: number[], f: number) => { const n = v.length, u = ((f % 1) + 1) % 1; let i = n - 1; while (FASE[i] > u) i--; const a = FASE[i], b = i === n - 1 ? 1 : FASE[i + 1], k = (u - a) / (b - a), g = (j: number) => v[(j + n) % n], p0 = g(i - 1), p1 = g(i), p2 = g(i + 1), p3 = g(i + 2);
  return 0.5 * (2 * p1 + (p2 - p0) * k + (2 * p0 - 5 * p1 + 4 * p2 - p3) * k * k + (3 * p1 - p0 - 3 * p2 + p3) * k * k * k); };
// Um estilo por letra do elenco; acertar em cada história. Letra sem estilo corre como "d". O mesmo ritmo e ini vão em pisa() na trilha.
// ritmo = passadas completas por segundo; alto = quanto levanta o joelho (1 = corredora, 0.75 = quem não corre nunca, 0.5 = de pantufa)
export const ESTILO: Record<string, {ritmo: number; alto: number; braco: number; ini: number}> = {n: {ritmo: 2.3, alto: 1, braco: 1, ini: 0.1}, d: {ritmo: 2.15, alto: 0.84, braco: 1.1, ini: 0.42}, t: {ritmo: 2.6, alto: 0.55, braco: 0.7, ini: 0}, m: {ritmo: 2.4, alto: 0.66, braco: 0.8, ini: 0.3}};
export const corrida = (t: number, q: string, lado: number) => {
  const e = ESTILO[q[0]] ?? ESTILO.d, f0 = t * e.ritmo + e.ini;
  const perna = (f: number, hx: number) => { const a = ciclo(COXA, f) * (0.35 + 0.65 * e.alto) * rad, b = a - ciclo(JOELHO, f) * (0.3 + 0.7 * e.alto) * rad, h: P2 = [lado * hx, 490], j: P2 = [h[0] + lado * Math.sin(a) * 215, h[1] + Math.cos(a) * 215], p: P2 = [j[0] + lado * Math.sin(b) * 205, j[1] + Math.cos(b) * 205], u = ((f % 1) + 1) % 1; return {h, j, p, pe: ciclo(PE, f) * (0.4 + 0.6 * e.alto), sola: p[1] + 70 + Math.max(0, ciclo(PE, f)) * 0.35, u}; };
  const perto = perna(f0, -16), longe = perna(f0 + 0.5, 22), m = ((f0 % 0.5) + 0.5) % 0.5, voo = m > 0.33 ? Math.sin(((m - 0.33) / 0.17) * Math.PI) * 46 * e.alto : 0;
  const dy = 978 - Math.max(perto.sola, longe.sola) - voo;
  // braço dobrado, contrário à perna do mesmo lado
  const braco = (f: number, ox: number) => { const s = Math.cos(f * 2 * Math.PI) * -1, a = (-6 + 50 * s * e.braco) * rad, d = (84 - 10 * s) * rad, o: P2 = [ox, 82], c: P2 = [o[0] + lado * Math.sin(a) * 148, o[1] + Math.cos(a) * 148], w: P2 = [c[0] + lado * Math.sin(a + d) * 132, c[1] + Math.cos(a + d) * 132]; return {o, c, w}; };
  return {perto, longe, dy, voo, bPerto: braco(f0, -lado * 88), bLonge: braco(f0 + 0.5, lado * 88), gira: Math.sin(f0 * 2 * Math.PI) * 2.2, poeira: m};
};
// na tomada: {...grito, ...dirt, ...CORRENDO} -> {t, d: 0.01, ...FREIA} -> {t + 0.16, d: 0.14, ...PAROU}. Os braços de CORRENDO só valem na freada (sem eles há um tranco de um quadro)
export const CORRENDO: Partial<Pose> = {pernas: "corre", colher: "", l: [-250, 150], r: [235, 110], ml: "aberta", mr: "aberta", al: -60, ar: 55};
export const FREIA: Partial<Pose> = {...CORRENDO, pernas: "livre", pj: [[150, 672], [292, 850], [66, 690], [-72, 884]], tronco: -13, ag: 26};
export const PAROU: Partial<Pose> = {pernas: "pe", ag: 0, tronco: 0, l: [-172, 448], r: [172, 448], ml: "punho", mr: "punho", al: 180, ar: 180};
