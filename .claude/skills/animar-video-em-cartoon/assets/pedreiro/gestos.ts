// Gestos prontos do pedreiro. Cada um recebe o segundo medido no original e devolve as chaves para espalhar dentro de `p` (ou `s`).
// Ex.: p: [{t: 0, ...em(310), ...cintL, ...colherBaixa}, ...escarra(5.13, 5.92)]
import type {Chave} from "./motor";
import {arregala, cara, bravo, cam, caida, cintL, cisma, colherAlta, colherBaixa, cospe as caraCospe, deboche, dir, encara, incredulo, junta, malandro, maos, nojo, papel, pena, piscada, riso, ronco, segredo, segura, semPapel, susto, tampaBoca, tapa, vazia, em, esq, cintR, cismao, encarao} from "./poses";
// escarra de a até b; usar com os dois em tela: duo(535, 1.8)
export const escarra = (a: number, b: number): Chave[] => { const k = (b - a) / 0.75; return [
  {t: a, d: 0.12, ...ronco, rot: -12, tronco: -4}, {t: a + 0.19 * k, d: 0.1, rot: -19, inf: 0.5, treme: 2}, {t: a + 0.33 * k, d: 0.1, rot: -11, inf: 0.2, lid: 0.66},
  {t: a + 0.47 * k, d: 0.1, rot: -18, inf: 0.6, lid: 0.55}, {t: a + 0.63 * k, d: 0.1, rot: -12, inf: 0.8}, {t: b, d: 0.07, ...nojo, gogo: false, treme: 0, boca: "cerrada", inf: 0.8, rot: 2, tronco: 0, dir: 0.3}]; };
// t = segundo do estalo; começa 0,55 s antes. Exige cuspida(t, x) em CUSPIDAS e reageCuspe(t) no outro
export const cospe = (t: number): Chave[] => [{t: t - 0.55, ...junta, rot: 4, tronco: 3}, {t: t - 0.33, d: 0.2, rot: 14, tronco: 11}, {t: t - 0.11, d: 0.09, rot: 8, tronco: 8},
  {t: t - 0.02, d: 0.05, ...caraCospe, rot: 22, tronco: 15}, {t: t + 0.19, d: 0.1, boca: "labio", rot: 18, tronco: 13}, {t: t + 0.45, d: 0.25, ...nojo, rot: 0, tronco: 0}];
export const cuspida = (t: number, x = 280) => ({t, de: [x + 132, 742], cai: [x + 305, 1392], ate: t + 6.4});
// cospe para a esquerda, longe do outro (ator que vira de costas): cospeEsq(t) com cuspidaEsq(t, x) em CUSPIDAS; o outro pode seguir falando
export const cospeEsq = (t: number): Chave[] => cospe(t).map((k) => ({...k, dir: -Math.abs(k.dir ?? 0.7), ox: -Math.abs(k.ox ?? 0.4), rot: -(k.rot ?? 0), tronco: -(k.tronco ?? 0)}));
export const cuspidaEsq = (t: number, x = 330) => ({t, de: [x - 132, 742], cai: [x - 260, 1396], ate: t + 3.4});
export const reageCuspe = (t: number): Chave[] => [{t: t + 0.02, d: 0.08, ...susto, dir: -0.6, ox: -0.3, oy: 0.9, tronco: 7, rot: 5}, {t: t + 0.9, tronco: 0, rot: 0}];
export const ergueColher = (t: number): Chave[] => [{t, d: 0.2, ...encara, ...colherAlta, l: [-235, 30], ml: "aberta", al: -15, tronco: 0, rot: -3, dir: 0.5}];
// aponta para o peito do outro e dá duas cutucadas; usar ordem ["s", "p"], p em x 330 e s em x 790
export const apontaColher = (t: number): Chave[] => [{t, d: 0.14, ...incredulo, ...dir, treme: 0, ...cintL, r: [285, 110], mr: "punho", ar: 82, tronco: 9, rot: 7}, {t: t + 0.4, d: 0.1, r: [262, 118], ar: 78}, {t: t + 0.56, d: 0.1, r: [292, 108], ar: 84}, {t: t + 0.9, d: 0.2, ...deboche, tronco: 4, rot: 3, ...colherBaixa}];
// solta a colher em t; exige JOGADA = jogada(t, x) e ...vazia na primeira chave das tomadas seguintes
export const jogaColher = (t: number): Chave[] => [{t: t - 0.2, d: 0.16, r: [255, -200], mr: "punho", ar: 10, rot: -6}, {t, d: 0.08, ...riso, ...vazia, ...cam, l: [-215, -190], r: [215, -190], ml: "aberta", mr: "aberta", al: -8, ar: 8, rot: 4}];
// toques = segundos em que ela bate no chão, medidos no som: gira, quica e fica no chão. Sem toques, crava no chão. chute = segundo em que ele a levanta com o pé (levantaColher)
export const jogada = (t: number, x = 280, {toques = [], chute = 9999}: {toques?: number[]; chute?: number} = {}) => ({solta: t, crava: t + 0.48, mao: [x + 160, 620], chao: toques.length ? [x + 180, 1386] : [70, 1372], toques, chute, pega: chute + 0.33, volta: [x + 152, 775]});
// levanta a colher do chão com o pé e pega no ar; exige chute: t em JOGADA; num trecho sem fala dele
export const levantaColher = (t: number): Chave[] => [{t: t - 0.03, d: 0.12, ...deboche, pernas: "chute", r: [230, 60], mr: "aberta", ar: 15}, {t: t + 0.17, pernas: "pe", oy: 0}, {t: t + 0.33, d: 0.08, colher: "r", mr: "punho", ...malandro, ...dir, rot: -4}];
// joinha para a câmera com piscadinha, no fecho "dá like"; dura 2,7 s. juntar_final.py lê este segundo para pôr o áudio
export const joinha = (t: number): Chave[] => { const em = (y: number): Partial<Chave> => ({l: [-215, y]}); return [{t, d: 0.14, ...riso, ...cam, lid: 0.1, low: 0.2, ...em(20), ml: "joinha", al: -6, rot: 6, tronco: -3}, {t: t + 0.33, d: 0.12, ...em(-25), rot: 9}, {t: t + 0.53, d: 0.14, ...em(20), rot: 5}, {t: t + 1, d: 0.12, ...em(-25), rot: -6},
  {t: t + 1.2, d: 0.14, ...em(20), dl: 0.9, rot: -9}, {t: t + 1.63, d: 0.12, ...em(-25), dl: 0, rot: 6}, {t: t + 1.83, d: 0.14, ...em(20), rot: 3}, {t: t + 2.28, d: 0.14, ...em(-10), rot: 6}, {t: t + 2.53, d: 0.16, ...em(20), rot: 3}]; };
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
// morde a mão fechada de a até b: abre a boca, crava os dentes nos nós dos dedos e sacode a cabeça
export const mordeMao = (a: number, b: number): Chave[] => [
  {t: a - 0.16, d: 0.1, ...pasmoMorde, l: [-190, 60], ml: "mordida", al: -10, tronco: -3, rot: -4},
  {t: a, d: 0.09, ...raiva, boca: "morde", l: [26, -22], ml: "mordida", al: 8, tronco: 5, rot: 3, treme: 2.5}, {t: a + (b - a) * 0.4, d: 0.08, rot: -5}, {t: a + (b - a) * 0.7, d: 0.08, rot: 5}, {t: b, d: 0.08, treme: 0, boca: "cerrada"}];
const pasmoMorde = cara({sob: [-30, -6, -30, 6], lid: 0.1, boca: "queixo", ruga: 0.7}), raiva = cara({sob: [10, 18, 10, -18], lid: 0.12, low: 0.28, inc: 12, nariz: 0.8, ruga: 0.6, pup: 0.7, boca: "morde"});
// coça o nariz de a até b: pinça os dedos no nariz, olhos apertados; nariz e mão balançam juntos
export const cocaNariz = (a: number, b: number): Chave[] => [
  {t: a, d: 0.12, ...cara({sob: [16, 16, 16, -16], lid: 0.62, low: 0.36, inc: 8, nariz: 1, ruga: 0.4, boca: "beico", br: -5}), ...cam, coca: true, l: [-10, -62], ml: "pinca", al: 2, rot: -5, tronco: 2},
  {t: a + (b - a) * 0.35, d: 0.15, rot: 6, boca: "ronco"}, {t: a + (b - a) * 0.7, d: 0.15, rot: -6}, {t: b, d: 0.12, coca: false, l: [-170, -40], ml: "pinca", al: -25, boca: "cerrada", rot: 3}];
// sorriso amarelo de quem disfarça
export const amarelo = cara({sob: [-34, -12, -34, 12], lid: 0.1, low: 0.22, boca: "cerrada", hum: 0.8, boch: 1, ruga: 0.8, pup: 0.8});
// bate a colher na borda da lata, que fica à esquerda dele (Lata de assets/exemplo-toro); t = segundo do som. Ele agachado, p em 330. Levanta 0,35 s antes, bate em t e treme com a vibração
export const bateLata = (t: number): Chave[] => [{t: t - 0.35, d: 0.16, r: [235, -130], mr: "punho", ar: 34, tronco: 6, rot: 5}, {t: t - 0.08, d: 0.08, r: [-40, 330], mr: "punho", ar: -116, tronco: -12, rot: -10},
  {t: t + 0.02, d: 0.04, ...arregala, dir: -0.6, ox: -0.3, oy: 0.6, treme: 9, est: -0.1}, {t: t + 0.14, d: 0.14, r: [-20, 270], ar: -96, est: 0.1, treme: 5}, {t: t + 0.34, d: 0.12, ...colherBaixa, treme: 0, est: 0, tronco: 0, rot: 7}];

// ---------- CORPO E CONTATO (aprovado em 30/12/2026, v6 do prefeito). Distâncias medidas para um rosto não cobrir o outro: p em 400; s em 735 (mão no ombro) ou 850 (cutucada) ----------
// anda até x em d segundos
export const anda = (t: number, x: number, d = 0.32, mais: Partial<Chave> = {}): Chave[] => [{t, d, ...em(x), pernas: "anda", ...mais}, {t: t + d + 0.01, d: 0.1, pernas: "pe"}];
// prepara: abaixa um instante antes do gesto grande que cai em t
export const arma = (t: number): Chave => ({t: t - 0.16, d: 0.13, ag: 30, est: -0.1, tronco: 0});
// cutuca o peito do outro com a colher; p em 400, s em 850, ordem ["s", "p"]; levaCutucada(t) no outro. Para várias, repetir a cada 0,3 s ou mais
export const cutuca = (t: number): Chave[] => [{t: t - 0.12, d: 0.1, r: [215, 160], mr: "punho", ar: 78, tronco: 1}, {t, d: 0.08, r: [305, 116], ar: 84, tronco: 10, qx: 28}, {t: t + 0.13, d: 0.1, r: [240, 140], tronco: 5}];
export const recolhe = (t: number): Chave => ({t, d: 0.16, ...colherBaixa, tronco: 0, qx: 0});
export const levaCutucada = (t: number): Chave[] => [{t: t + 0.03, d: 0.08, tronco: 13, qx: 24, rot: -8, om: 20}, {t: t + 0.18, d: 0.14, tronco: 5, qx: 8, rot: 0, om: 0}];
// o outro chega e dá um tapinha no ombro do pedreiro em t, e volta; p em 400, ordem ["p", "s"]; levaTapinha(t) no pedreiro
export const ombro: Partial<Chave> = {l: [-345, 60], ml: "aberta", al: -88};
export const tapinha = (t: number, volta = 830): Chave[] => [{t: t - 0.3, d: 0.24, ...em(735), pernas: "anda", l: [-190, 10], ml: "aberta", al: -40}, {t, d: 0.08, pernas: "pe", ...ombro, tronco: -5, qx: -14, rot: 6}, {t: t + 0.24, d: 0.12, l: [-245, 20], al: -50, rot: -4}, ...anda(t + 0.54, volta, 0.3, {...cintL, tronco: 0, qx: 0, rot: 0})];
export const levaTapinha = (t: number): Chave[] => [{t: t + 0.04, d: 0.07, tronco: -10, qx: -18, ag: 18, rot: 7}, {t: t + 0.26, d: 0.14, tronco: 0, ag: 0, qx: 0, rot: 0}];
// o pedreiro passa a mão no ombro do outro; a colher vai para a mão esquerda. p em 400, s em 735, ordem ["s", "p"]. Repetir ...abraco na primeira chave das tomadas seguintes enquanto durar; solta com ...colherBaixa e colher: "r"
export const abraco: Partial<Chave> = {colher: "l", l: [-180, 385], ml: "punho", al: -150, r: [345, 62], mr: "aberta", ar: 88};
export const abraca = (t: number): Chave[] => [{t: t - 0.06, d: 0.16, ...abraco, tronco: 6, qx: 14, ag: 0, rot: 5}, {t: t + 0.16, d: 0.12, tronco: 2}];
export const abracado = (t: number): Chave[] => [{t, d: 0.08, ...encarao, tronco: 7, qx: 14, ag: 20, rot: -9, om: -12}, {t: t + 0.3, d: 0.16, dir: -0.6, oy: 0.6, boca: "pequena", tronco: 4, ag: 4, rot: 4, om: 0}];
// sacode o outro pelo ombro por 0,6 s a partir de t
export const sacode = (t: number): Chave[] => [330, 352, 330, 345].map((x, i) => ({t: t + i * 0.18, d: 0.1, r: [x, i % 2 ? 58 : 68] as [number, number], tronco: i % 2 ? 5 : 0}));
export const sacudido = (t: number): Chave[] => [{t: t + 0.03, d: 0.1, tronco: 0, rot: -7, qx: 0}, {t: t + 0.21, d: 0.1, tronco: 9, rot: 9, qx: 20}, {t: t + 0.39, d: 0.1, tronco: 0, rot: -6, qx: 0}, {t: t + 0.58, d: 0.14, tronco: 2, rot: 3, qx: 0}];
// se esquiva para trás quando o outro abre os braços ou grita em t
export const esquiva = (t: number): Chave[] => [{t: t - 0.02, d: 0.1, tronco: 17, qx: 40, ag: 46, om: 30, rot: 9}, {t: t + 0.9, d: 0.24, tronco: 0, qx: 0, ag: 0, om: 0, rot: 0}];
// vira de costas de a até b, mãos na cintura; nunca na abertura nem com fala dele no trecho
export const viraCostas = (a: number, b: number): Chave[] => [{t: a - 0.2, d: 0.16, dir: -0.6, ox: -0.5, ...cintL, ...cintR, tronco: -9, qx: -14}, {t: a, d: 0.16, costas: true, tronco: -3, qx: 0, rot: 0}, {t: (a + b) / 2, d: 0.16, rot: 8, om: 24, ag: 10}, {t: b, d: 0.16, costas: false, ...cismao, ...dir, ...colherBaixa, rot: 5, tronco: 4, om: 0, ag: 0}];
