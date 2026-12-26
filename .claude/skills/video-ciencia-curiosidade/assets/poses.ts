// Poses, caras e enquadramentos aprovados do pedreiro (e do engenheiro que contracena). Imagem de todas: references/pedreiro-ficha.jpg
import {SOB, type Pose} from "./motor";
import type {Quem} from "./Boneco";
export type Cam = [number, number, number];
export const E = 0.66, CHAO = 1400;
export const em = (x: number, s = E, chao = CHAO) => ({x, s, y: chao - 978 * s});
export const mao = (x: number, wx: number, wy: number, s = E, chao = CHAO): [number, number] => [(wx - x) / s, (wy - (chao - 978 * s)) / s];
export const cruzado: Partial<Pose> = {l: [96, 262], r: [-96, 226], ml: "punho", mr: "punho", al: 70, ar: -70};
export const caida: Partial<Pose> = {l: [-180, 400], r: [180, 400], ml: "punho", mr: "punho", al: 180, ar: 180};
export const cintR: Partial<Pose> = {r: [150, 340], mr: "punho", ar: 110}, cintL: Partial<Pose> = {l: [-150, 340], ml: "punho", al: -110};
export const colherBaixa: Partial<Pose> = {r: [180, 390], mr: "punho", ar: 150}, colherAlta: Partial<Pose> = {r: [255, -110], mr: "punho", ar: 16};
export const dir: Partial<Pose> = {dir: 0.85, ox: 0.5}, esq: Partial<Pose> = {dir: -0.85, ox: -0.5}, cam: Partial<Pose> = {dir: 0.1, ox: 0, oy: 0};
export const maos: Partial<Pose> = {l: [-230, 40], r: [230, 40], ml: "aberta", mr: "aberta", al: -15, ar: 15};
export const testa: Partial<Pose> = {l: [-150, -300], ml: "aberta", al: 70}, tapa: Partial<Pose> = {l: [-30, -200], ml: "aberta", al: 40}, queixo: Partial<Pose> = {l: [30, 10], ml: "punho", al: 10}, tampaBoca: Partial<Pose> = {l: [30, -62], ml: "punho", al: 40};
// caras: cada uma define o rosto inteiro, para nada sobrar da anterior
export const cara = (c: Partial<Pose>): Partial<Pose> => ({dl: 0, low: 0, br: 0, bx: 0, lid: 0.08, pup: 1, inc: 0, ruga: 0, boch: 0, nariz: 0, hum: 0, inf: 0, sob: SOB.neutro, boca: "reta", ...c});
export const deboche = cara({sob: SOB.deboche, lid: 0.27, dl: 0.18, low: 0.17, boca: "meio", br: -9, bx: 9, boch: 0.8, hum: 0.6, inc: -5, ruga: 0.5});
export const cisma = cara({sob: [16, 12, -34, -10], lid: 0.34, dl: 0.12, low: 0.24, boca: "torta", br: 6, bx: -8, pup: 0.85, inc: 7, ruga: 0.7, hum: -0.3});
export const encara = cara({sob: SOB.encara, lid: 0.04, boca: "pequena", pup: 0.78, inc: 5, hum: -0.3});
export const incredulo = cara({sob: [-36, -12, -20, 6], lid: 0.3, dl: 0.08, boca: "dentes", br: -4, pup: 0.8, ruga: 1, hum: -0.4});
export const pasmo = cara({sob: [-46, -10, -46, 10], lid: 0, pup: 0.48, boca: "queixo", ruga: 1});
export const bravo = cara({sob: [16, 18, 16, -18], lid: 0.24, low: 0.14, inc: 14, boca: "cerrada", nariz: 1, hum: -0.9, pup: 0.85});
export const segura = cara({sob: [-20, -16, -20, 16], lid: 0.12, low: 0.4, inf: 1, boch: 0.5, boca: "segura", pup: 0.8});
export const riso = cara({sob: [-26, -8, -26, 8], lid: 0.62, low: 0.34, boch: 1, hum: 1, boca: "riso", ruga: 0.5});
export const malandro = cara({sob: [10, 9, -40, -12], lid: 0.36, dl: 0.12, low: 0.26, boch: 1, hum: 0.9, boca: "meio", br: -6, bx: 8, inc: -6});
export const pensa = cara({sob: [-8, -8, -28, -4], lid: 0.14, low: 0.1, boca: "bico", bx: -14, br: 8, ruga: 0.7});
export const sabio = cara({sob: [-28, -8, -28, 8], lid: 0.46, boca: "sorriso", hum: 0.6, boch: 0.6, ruga: 0.4});
export const nojo = cara({sob: [14, 16, -8, -8], lid: 0.38, dl: 0.1, low: 0.2, nariz: 1, boca: "beico", inc: 9, hum: -0.9});
export const pena = cara({sob: SOB.suplica, lid: 0.26, boca: "beico", hum: -0.7, ruga: 0.8});
export const segredo = cara({sob: [4, 6, -30, -10], lid: 0.32, dl: 0.06, low: 0.2, boca: "torta", hum: 0.4, boch: 0.5, ruga: 0.3});
export const piscada = cara({sob: [8, 10, -34, -10], lid: 0.02, dl: 0.95, low: 0.1, boca: "riso", hum: 1, boch: 1, br: -5, bx: 5});
// escarrada: puxa da garganta, cabeça para trás, tracinhos no pescoço
export const ronco: Partial<Pose> = {...cara({sob: [14, 18, 14, -18], lid: 0.5, low: 0.32, inc: 10, nariz: 1, ruga: 0.4, pup: 0.8, boca: "ronco", br: -8}), dir: -0.35, ox: 0, oy: -0.2, gogo: true};
// cuspida: junta na boca, inclina para o chão e solta
export const junta: Partial<Pose> = {...cara({sob: [16, 14, 10, -14], lid: 0.44, low: 0.2, nariz: 0.7, inf: 1, boca: "bico", br: -4}), dir: 0.4, ox: 0.2, oy: 0.8, gogo: false};
export const cospe: Partial<Pose> = {...cara({sob: [18, 18, 14, -18], lid: 0.6, low: 0.3, nariz: 1, ruga: 0.6, inc: 8, boca: "cuspe", bx: 12}), dir: 0.7, ox: 0.4, oy: 1};
// caras do engenheiro novato
export const contente = cara({lid: 0.06, low: 0.1, boca: "sorriso", hum: 0.7, sob: [-14, -6, -14, 6]});
export const bobo = cara({lid: 0.04, pup: 1.05, boca: "pequena", sob: [-22, -14, -22, 14]});
export const susto = cara({sob: SOB.susto, lid: 0, pup: 0.55, boca: "queixo", ruga: 0.8});
export const duvida = cara({sob: [10, 8, -24, -10], lid: 0.12, boca: "torta", ruga: 0.4});
export const orgulho = cara({lid: 0.36, boca: "sorriso", hum: 1, boch: 0.6, sob: [-20, -6, -20, 6]});
export const aflito = cara({sob: SOB.medo, lid: 0, pup: 0.7, boca: "cerrada", hum: -0.6});
export const papel: Partial<Pose> = {colher: "l", obj: "papel", l: [-70, 330], ml: "punho", al: -4, r: [130, 330], mr: "punho", ar: -30};
export const mostra: Partial<Pose> = {colher: "l", obj: "papel", l: [-230, 110], ml: "punho", al: -8, ...cintR};
export const semPapel: Partial<Pose> = {colher: "", ...cintL, ...cintR};
export const b0: Pose = {x: 300, y: 755, s: E, rot: 0, tronco: 0, dir: 0, ox: 0, oy: 0, lid: 0.08, pup: 1, sob: SOB.neutro, l: [-180, 400], r: [180, 400], ml: "punho", mr: "punho", al: 180, ar: 180, boca: "reta", colher: "", obj: "colher", costas: false, pernas: "pe", gloss: 0, dl: 0, low: 0, br: 0, bx: 0, giro: 0, treme: 0, suor: false, lf: true, inc: 0, ruga: 0, boch: 0, nariz: 0, hum: 0, inf: 0, cap: 9999};
export const base: Record<Quem, Pose> = {p: {...b0, ...dir, colher: "r"}, s: {...b0, x: 830, ...esq, ...papel}};
export const perto = (x: number, z = 2.3): {cam: Cam; ate: Cam} => ({cam: [x + 20, 725, z + 1], ate: [x + 14, 708, z + 1.6]});
export const medio = (x = 550, z = 1.45): {cam: Cam; ate: Cam} => ({cam: [x, 850, z], ate: [x, 840, z + 0.14]});
export const largo: {cam: Cam; ate: Cam} = {cam: [540, 820, 0.86], ate: [540, 815, 0.92]};
export const vazia: Partial<Pose> = {colher: ""};
export const CARAS = {deboche, cisma, encara, incredulo, pasmo, bravo, segura, riso, malandro, pensa, sabio, nojo, pena, segredo, piscada, ronco, junta, cospe};
export const CARAS_ENGENHEIRO = {contente, bobo, susto, duvida, orgulho, aflito};
