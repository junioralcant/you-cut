// Gestos prontos do pedreiro. Cada um recebe o segundo medido no original e devolve as chaves para espalhar dentro de `p` (ou `s`).
// Ex.: p: [{t: 0, ...em(310), ...cintL, ...colherBaixa}, ...escarra(5.13, 5.92)]
import type {Chave} from "./motor";
import {bravo, cam, caida, cintL, cisma, colherAlta, colherBaixa, cospe as caraCospe, deboche, dir, encara, incredulo, junta, malandro, maos, nojo, papel, pena, piscada, riso, ronco, segredo, segura, semPapel, susto, tampaBoca, tapa, vazia} from "./poses";
// escarra de a até b; usar com o close perto(x + 10, 2.7)
export const escarra = (a: number, b: number): Chave[] => { const k = (b - a) / 0.75; return [
  {t: a, d: 0.12, ...ronco, rot: -12, tronco: -4}, {t: a + 0.19 * k, d: 0.1, rot: -19, inf: 0.5, treme: 2}, {t: a + 0.33 * k, d: 0.1, rot: -11, inf: 0.2, lid: 0.66},
  {t: a + 0.47 * k, d: 0.1, rot: -18, inf: 0.6, lid: 0.55}, {t: a + 0.63 * k, d: 0.1, rot: -12, inf: 0.8}, {t: b, d: 0.07, ...nojo, gogo: false, treme: 0, boca: "cerrada", inf: 0.8, rot: 2, tronco: 0, dir: 0.3}]; };
// t = segundo do estalo; começa 0,55 s antes. Exige cuspida(t, x) em CUSPIDAS e reageCuspe(t) no outro
export const cospe = (t: number): Chave[] => [{t: t - 0.55, ...junta, rot: 4, tronco: 3}, {t: t - 0.33, d: 0.2, rot: 14, tronco: 11}, {t: t - 0.11, d: 0.09, rot: 8, tronco: 8},
  {t: t - 0.02, d: 0.05, ...caraCospe, rot: 22, tronco: 15}, {t: t + 0.19, d: 0.1, boca: "labio", rot: 18, tronco: 13}, {t: t + 0.45, d: 0.25, ...nojo, rot: 0, tronco: 0}];
export const cuspida = (t: number, x = 280) => ({t, de: [x + 132, 742], cai: [x + 305, 1392], ate: t + 6.4});
export const reageCuspe = (t: number): Chave[] => [{t: t + 0.02, d: 0.08, ...susto, dir: -0.6, ox: -0.3, oy: 0.9, tronco: 7, rot: 5}, {t: t + 0.9, tronco: 0, rot: 0}];
export const ergueColher = (t: number): Chave[] => [{t, d: 0.2, ...encara, ...colherAlta, l: [-235, 30], ml: "aberta", al: -15, tronco: 0, rot: -3, dir: 0.5}];
// aponta para o peito do outro e dá duas cutucadas; usar ordem ["s", "p"], p em x 330 e s em x 790
export const apontaColher = (t: number): Chave[] => [{t, d: 0.14, ...incredulo, ...dir, treme: 0, ...cintL, r: [285, 110], mr: "punho", ar: 82, tronco: 9, rot: 7}, {t: t + 0.4, d: 0.1, r: [262, 118], ar: 78}, {t: t + 0.56, d: 0.1, r: [292, 108], ar: 84}, {t: t + 0.9, d: 0.2, ...deboche, tronco: 4, rot: 3, ...colherBaixa}];
// solta a colher em t; exige JOGADA = jogada(t, x) e ...vazia na primeira chave das tomadas seguintes
export const jogaColher = (t: number): Chave[] => [{t: t - 0.2, d: 0.16, r: [255, -200], mr: "punho", ar: 10, rot: -6}, {t, d: 0.08, ...riso, ...vazia, ...cam, l: [-215, -190], r: [215, -190], ml: "aberta", mr: "aberta", al: -8, ar: 8, rot: 4}];
export const jogada = (t: number, x = 280) => ({solta: t, crava: t + 0.48, mao: [x + 160, 620], chao: [70, 1372]});
// prende o riso com o punho na boca de a até b
export const seguraRiso = (a: number, b: number): Chave[] => [{t: a, ...segura, ...tampaBoca, treme: 2.5, dir: 0.2, ox: 0.3, tronco: 6}, {t: a + (b - a) * 0.4, ...riso, dir: -0.3, treme: 3, rot: 9, tronco: 10}, {t: a + (b - a) * 0.75, ...segura, treme: 1.5, ...dir, rot: 0, tronco: 3}, {t: b, ...deboche, ...cintL, treme: 0, tronco: 0}];
export const tapaNaTesta = (t: number): Chave[] => [{t, d: 0.12, ...tapa, ...pena, lid: 0.7, rot: 7}, {t: t + 0.85, ...incredulo, l: [-200, -190], al: 10, rot: -3}];
// encosta a cabeça para contar segredo; ordem ["s", "p"], p em x 370, s em x 760, cam [520, 790, 2.0] até [540, 740, 3.4]
export const cochicha = (t: number): Chave[] => [{t, d: 0.3, ...segredo, dir: 0.8, ox: 0.5, oy: 0.3, tronco: 8, rot: 8}, {t: t + 0.8, ...malandro, dir: 0.85, ox: 0.6, rot: 12, tronco: 9}, {t: t + 1.35, ...segredo, rot: 8}];
export const ouveSegredo = (t: number): Chave[] => [{t: t + 0.1, d: 0.3, dir: -0.5, ox: -0.5, oy: 0.4, tronco: -4, rot: -7}];
// só com a mão direita vazia
export const tomaPapel = (t: number): Chave[] => [{t: t - 0.2, d: 0.15, ...bravo, r: [255, 250], mr: "punho", ar: 100}, {t, d: 0.15, colher: "r", obj: "papel", r: [120, 250], ar: 4, l: [-70, 280], ml: "punho", al: 40, tronco: 0, oy: 0.7, ...cisma}];
export const perdePapel = (t: number): Chave[] => [{t, d: 0.1, ...susto, ...semPapel, l: [-200, 200], ml: "aberta", al: -60}];
export const recebePapel = (t: number): Chave[] => [{t, d: 0.12, ...papel}];
export const abreBracos = (t: number): Chave[] => [{t, ...incredulo, ...maos, rot: -5}, {t: t + 0.6, ...cisma, rot: 5}];
export const piscaOlho = (t: number): Chave[] => [{t, d: 0.12, ...piscada, ...caida, l: [-150, 60], ml: "dois", al: -10, rot: -7}];
export const assusta = (t: number): Chave[] => [{t, d: 0.12, ...susto, dir: -0.6, ox: -0.3, tronco: 6, rot: -3}, {t: t + 0.8, tronco: 0, rot: 0}];
