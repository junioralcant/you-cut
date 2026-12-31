// "A formatura: parte 1", versão de 1 minuto
import {I, LEG, W, X, type Tomada} from "./tipos";
import {SOB} from "./motor";
import {cara, cruzado, em, pasmo} from "./poses";
import {dura, desdem, vergonha, engole, triste, dor, firme, seria, surpresa, choque, junta, saco, esqd, dirt, frente, baixo, P, B, V, A, Dd} from "./caras";
export {LEG};
const SOLTA = I("ue") - 0.52, ABRE = X("ali") + 0.22, PE = ABRE + 0.6, CHOQUE = PE + 0.6, SILH = CHOQUE + 0.8, NOJO = X("cheiro") + 0.06;
export const CARTELA = {t: I("parte"), texto: "PARTE 2?"};
const DERR: [number, number, number] = [SOLTA, 455, 905];
const dep = X("ue") + 0.08, vaiSai = X("finge") + 0.05, avo = I("conta") - 0.18, lata = X("nao") + 0.08, flash = W("cinco", "pipoca") - 0.1, volta = I("bolsa") - 0.18, pal = I("paleto") - 0.26, close = I("nome") - 0.08, festa = I("cade") - 0.15, menta = X("cade") + 0.05, palco = I("bia") - 0.22, naoFoi = W("bia", "nao") - 0.05, pagou = I("pagou") - 0.1, ali = I("ali") - 0.15;
export const TOMADAS: Tomada[] = [
  // 1. ela fala e ele ouve, os dois em tela
  {t: 0, lugar: "sala", derrama: DERR, blur: 3, cam: [650, 745, 1.62], ate: [690, 725, 1.86], at: [{q: "p", blur: 2.5, k: [P(430, {...seria, ...dirt, ...saco, traje: "avental"}), {t: W("vai", "nao"), d: 0.25, ...surpresa}, {t: W("vai", "formatura") + 0.2, d: 0.35, ...dor}]},
    {q: "b", k: [B(790, {...dura, ...esqd, ...cruzado, rot: -3}), {t: W("vai", "nao"), d: 0.2, l: [-196, 60], ml: "aberta", al: -14, tronco: -5, sob: [18, 16, 12, -16]}, {t: W("vai", "formatura") + 0.1, d: 0.3, ...cruzado, tronco: 0, ...dura}]}]},
  // 2. o saquinho cai
  {t: SOLTA - 0.12, lugar: "sala", derrama: DERR, cam: [585, 985, 1.28], ate: [575, 1000, 1.34], at: [{q: "p", k: [P(370, {...dor, ...dirt, ...saco, traje: "avental"}), {t: SOLTA, d: 0.12, colher: "", mr: "aberta", ...pasmo, boca: "pequena", ar: 60}]}, {q: "b", k: [B(810, {...dura, ...esqd, ...cruzado}), {t: SOLTA + 0.45, d: 0.2, oy: 0.8, rot: -4}]}]},
  {t: I("ue") - 0.05, lugar: "sala", derrama: DERR, blur: 3, cam: [400, 672, 2.6], ate: [405, 662, 2.95], at: [{q: "p", k: [P(400, {...surpresa, ...dirt, traje: "avental", l: [-172, 448], r: [168, 400], mr: "aberta", ar: 160}), {t: W("ue", "por") - 0.1, d: 0.35, ...dor, rot: 6, tronco: 4}]}]},
  // 3. todo pai lá é doutor
  {t: dep, lugar: "sala", derrama: DERR, blur: 3, cam: [830, 720, 2.1], ate: [828, 705, 2.35], at: [{q: "b", k: [B(830, {...desdem, ...esqd, ...cruzado}), {t: W("doutor", "pai") - 0.1, d: 0.22, l: [-215, 40], ml: "aberta", al: -18, r: [190, 90], mr: "aberta", ar: 22, tronco: -4}, {t: W("doutor", "doutor"), d: 0.2, ...dura, rot: 5, l: [-205, -10]}]}]},
  // 4. aponta o carrinho
  {t: I("porta") - 0.1, lugar: "sala", carro: true, derrama: DERR, cam: [575, 915, 1.18], ate: [580, 905, 1.25], at: [{q: "p", k: [P(270, {...dor, ...dirt, traje: "avental"}), {t: W("porta", "pipoqueiro") + 0.1, d: 0.3, ...triste, oy: 0.5, rot: 7}]}, {q: "b", k: [B(890, {...vergonha, ...esqd, l: [-120, 300], ml: "punho", al: 0, r: [150, 330], ar: 110}), {t: W("porta", "meu") - 0.05, d: 0.22, ...desdem, l: [-268, 170], ml: "apontar", al: -92, tronco: -6}, {t: X("porta") + 0.05, d: 0.35, ...vergonha, dir: 0.5, ox: 0.6, l: [-150, 340], ml: "punho", al: 180, tronco: 0}]}]},
  // a camisa passada
  {t: I("camisa") - 0.12, lugar: "sala", derrama: DERR, blur: 3, cam: [400, 690, 2.4], ate: [404, 676, 2.7], at: [{q: "p", k: [P(400, {...surpresa, ...dirt, traje: "avental"}), {t: W("camisa", "passei") - 0.1, d: 0.25, ...dor, l: [-70, 210], ml: "aberta", al: 40, tronco: 3}, {t: X("camisa"), d: 0.2, rot: 5}]}]},
  // o cheiro
  {t: I("cheiro") - 0.08, lugar: "sala", derrama: DERR, blur: 3, cam: [830, 715, 2.2], ate: [828, 702, 2.45], at: [{q: "b", k: [B(830, {...dura, ...esqd, ...cruzado}), {t: W("cheiro", "cheira") - 0.12, d: 0.2, ...desdem, dir: 0.5, ox: -0.5, rot: 8, tronco: 5, l: [-225, -30], ml: "aberta", al: -20}, {t: W("cheiro", "pipoca"), d: 0.16, l: [-205, 20], al: 6}, {t: W("cheiro", "pipoca") + 0.2, d: 0.16, l: [-228, -30], al: -20}]}]},
  // ele cheira a manga
  {t: NOJO, lugar: "sala", derrama: DERR, cam: [590, 840, 1.3], ate: [588, 825, 1.4], at: [{q: "p", k: [P(370, {...dor, ...dirt, traje: "avental"}), {t: NOJO + 0.08, d: 0.22, ...triste, l: [-96, 40], ml: "punho", al: 30, oy: 0.8, ox: -0.3, dir: -0.3, rot: -9}]}, {q: "b", k: [B(810, {...dura, dir: 0.7, ox: 0.5, ...cruzado})]}]},
  // 5. ele engole
  {t: I("certo") - 0.08, lugar: "sala", derrama: DERR, blur: 3, cam: [405, 672, 2.6], ate: [410, 658, 3.05], at: [{q: "p", k: [P(400, {...triste, ...dirt, traje: "avental", oy: 0.7, ox: 0.1, rot: 8}), {t: I("finge") - 0.2, d: 0.35, ...engole, ox: 0.5, oy: 0, rot: 2, gloss: 0.9}, {t: X("finge") + 0.05, d: 0.3, ...triste, oy: 0.8, rot: 9, gloss: 1}]}]},
  // ela sai, ele fica com o avental na mão
  {t: vaiSai, lugar: "sala", carro: true, derrama: DERR, cam: [560, 960, 1.22], ate: [500, 950, 1.32], at: [{q: "b", k: [B(850, {...dura, dir: 0.9, ox: 0.6, pernas: "anda"}), {t: vaiSai, d: 0.62, x: 1420}]}, {q: "p", k: [P(330, {...triste, ...dirt, ...baixo, ox: 0.2, colher: "r", obj: "avental", r: [150, 290], ar: 0}), {t: vaiSai + 0.1, d: 0.2, ...dor, ox: 0.6, oy: 0, rot: 2}, {t: vaiSai + 0.42, d: 0.2, ...triste, ...baixo}]}]},
  // 6. avó, mão no ombro
  {t: avo, lugar: "sala", derrama: DERR, blur: 2, cam: [530, 775, 1.7], ate: [535, 755, 1.92], at: [{q: "p", k: [P(655, {...triste, dir: 0.3, ox: 0.1, ...baixo, colher: "r", obj: "avental", r: [150, 290], ar: 0}), {t: W("conta", "ela"), d: 0.3, ...engole, dir: -0.7, ox: -0.5, oy: 0.2, rot: -4}, {t: I("nao") + 0.05, d: 0.2, ...engole, rot: 5, dir: -0.4}, {t: W("nao", "nao") + 0.12, d: 0.2, rot: -6}, {t: W("nao", "mae") + 0.15, d: 0.25, rot: 6, dir: 0.4, ox: 0.4, ...triste, oy: 0.6}]},
    {q: "v", k: [V(300, {...dor, ...dirt}), {t: avo + 0.02, d: 0.5, x: 385}, {t: I("conta") + 0.05, d: 0.25, r: [318, -70], mr: "aberta", ar: 70, l: [-60, 250], tronco: 4}]}]},
  // 7. a lata
  {t: lata, lugar: "lata", cam: [540, 900, 1], ate: [540, 940, 1.12], at: []},
  {t: I("cinco") - 0.05, lugar: "sala", blur: 3, cam: [510, 800, 2.35], ate: [510, 790, 2.55], at: [{q: "v", k: [V(480, {...firme, ...dirt, l: [-130, 250], r: [226, 250], mr: "punho", ar: 8, colher: "r", obj: "recibo"}), {t: W("cinco", "anos"), d: 0.25, r: [226, 190], tronco: 4}, {t: W("cinco", "vendendo"), d: 0.3, ...dor, tronco: 0}]}]},
  // lembrança: de madrugada, sozinho
  {t: flash, lugar: "rua", carro: true, luz: "noite", lado: -1, cam: [480, 900, 1.02], ate: [440, 960, 1.2], at: [{q: "p", k: [P(270, {...cara({sob: [-6, -16, -6, 16], lid: 0.5, boca: "reta", hum: -0.6, ruga: 0.5}), ...dirt, traje: "avental", ...saco, ox: 0.2}), {t: flash + 0.6, d: 0.4, lid: 0.86, rot: 10}, {t: flash + 1.2, d: 0.2, lid: 0.3, rot: 0}]}]},
  // a aliança
  {t: I("alianca") - 0.08, lugar: "sala", blur: 3, cam: [510, 790, 2.3], ate: [510, 778, 2.5], at: [{q: "v", k: [V(480, {...firme, ...dirt}), {t: W("alianca", "vendeu"), d: 0.2, ...dor, l: [-60, 200], r: [120, 60], mr: "aberta", ar: 30, tronco: 4}]}]},
  {t: W("alianca", "a") - 0.05, lugar: "alianca", cam: [540, 900, 1], ate: [540, 930, 1.12], at: []},
  {t: volta, lugar: "sala", blur: 3, cam: [500, 772, 2.8], ate: [500, 762, 3.2], at: [{q: "v", k: [V(480, {...firme, ...dirt, r: [230, 215], mr: "punho", ar: 8, colher: "r", obj: "recibo", l: [-130, 250]}), {t: W("bolsa", "acha"), d: 0.25, ...cara({sob: [16, 18, 12, -18], lid: 0.18, boca: "triste", hum: -0.9, ruga: 0.8}), rot: 5, gloss: 0.5}, {t: X("bolsa"), d: 0.35, ...dor, gloss: 1}]}]},
  // por que ele esconde
  {t: I("souber") - 0.14, lugar: "sala", blur: 3, cam: [480, 690, 2.4], ate: [482, 676, 2.6], at: [{q: "p", k: [P(480, {...dor, ...esqd, dir: -0.5}), {t: W("souber", "larga") - 0.1, d: 0.3, ...engole, gloss: 0.6, rot: -5}]}]},
  {t: W("souber", "pra") - 0.05, lugar: "sala", blur: 2, cam: [530, 775, 1.7], ate: [535, 760, 1.86], at: [{q: "p", k: [P(655, {...engole, dir: -0.6, ox: -0.5, gloss: 0.6}), {t: X("souber"), d: 0.3, ...triste, ...baixo, dir: 0.2}]}, {q: "v", k: [V(385, {...dor, ...dirt}), {t: W("souber", "pra") + 0.15, d: 0.3, oy: 0.6, rot: 7}]}]},
  // 8. paletó curto
  {t: pal, lugar: "sala", cam: [640, 930, 1.26], ate: [650, 910, 1.36], at: [{q: "p", k: [P(480, {...seria, ...frente, traje: "paleto", l: [-150, 330], r: [90, 200], oy: 0.6}), {t: pal + 0.1, d: 0.2, r: [70, 150], l: [-70, 160], ml: "punho", mr: "punho"}, {t: W("paleto", "paleto"), d: 0.3, ...dor, dir: 0.6, ox: 0.5, oy: 0, l: [-172, 448], r: [172, 448]}]}, {q: "v", k: [V(850, {...dor, ...esqd}), {t: W("paleto", "paleto") - 0.1, d: 0.25, l: [-200, 60], ml: "aberta", al: -30, tronco: -4}, {t: W("paleto", "casamento") + 0.2, d: 0.35, l: [-20, 90], r: [36, 96], al: 40, ar: -40, rot: -5}]}]},
  {t: I("unico") - 0.08, lugar: "sala", blur: 3, cam: [480, 740, 1.95], ate: [482, 726, 2.15], at: [{q: "p", k: [P(480, {...dor, ...dirt, traje: "paleto"}), {t: W("unico", "unico"), d: 0.3, ...triste, oy: 0.7, l: [-90, 250], ml: "aberta", al: 30, rot: 5}]}]},
  {t: I("fora") - 0.12, lugar: "sala", cam: [650, 800, 1.55], ate: [650, 785, 1.68], at: [{q: "p", k: [P(480, {...dor, ...dirt, traje: "paleto"}), {t: W("fora", "fora"), d: 0.3, rot: 5}]}, {q: "v", k: [V(840, {...dor, ...esqd}), {t: W("fora", "fora"), d: 0.35, l: [-20, 90], r: [36, 96], al: 40, ar: -40, rot: -5, gloss: 0.7}]}]},
  {t: close, lugar: "sala", derrama: DERR, blur: 3, cam: [480, 668, 2.7], ate: [482, 654, 3.2], at: [{q: "p", k: [P(480, {...dor, dir: 0.45, ox: 0.35, oy: -0.1, traje: "paleto", gloss: 0.6}), {t: W("nome", "nome"), d: 0.4, ...engole, gloss: 1, rot: 4}]}]},
  // na porta da festa: a amiga não sabe quem ele é
  {t: X("nome") + 0.12, lugar: "festa", carro: true, luz: "noite", lado: -1, cam: [560, 930, 1.12], ate: [580, 900, 1.24], at: [{q: "p", k: [P(270, {...dor, ...dirt, traje: "paleto", ...saco}), {t: W("moca", "pai"), d: 0.2, ...surpresa}]}, {q: "a", k: [A(1280, {...seria, ...esqd, pernas: "anda"}), {t: X("nome") + 0.14, d: 0.62, x: 880}, {t: I("moca") + 0.08, d: 0.2, pernas: "pe", l: [-200, 80], ml: "aberta", al: -16, rot: -5}]}]},
  {t: W("moca", "alguem") + 0.1, lugar: "festa", luz: "noite", lado: -1, blur: 3, cam: [400, 680, 2.4], ate: [404, 664, 2.75], at: [{q: "p", k: [P(400, {...surpresa, ...dirt, traje: "paleto", ...saco, r: [150, 330]}), {t: W("vendo", "moca"), d: 0.3, ...engole, dir: 0.4, ox: -0.3, oy: 0.3, rot: 5}, {t: W("vendo", "so"), d: 0.3, ...dor, ox: 0.5, oy: 0, rot: 0, gloss: 0.6}]}]},
  {t: X("vendo") + 0.06, lugar: "festa", carro: true, luz: "noite", lado: -1, cam: [500, 920, 1.2], ate: [460, 900, 1.34], at: [{q: "a", k: [A(880, {...seria, dir: 0.8, ox: 0.5, pernas: "anda"}), {t: X("vendo") + 0.06, d: 0.6, x: 1360}]}, {q: "p", k: [P(270, {...dor, ...dirt, traje: "paleto", ...saco}), {t: X("vendo") + 0.3, d: 0.25, ...triste, ...baixo}]}]},
  // 9. a mentira
  {t: festa, lugar: "plateia", blur: 1.5, cam: [545, 840, 1.34], ate: [550, 825, 1.44], at: [{q: "a", k: [A(350, {...seria, ...dirt}), {t: W("cade", "cade"), d: 0.25, r: [230, 70], mr: "aberta", ar: 18, rot: 6, sob: [-22, -6, -22, 6]}, {t: X("cade"), d: 0.3, r: [150, 330], mr: "punho"}]}, {q: "b", k: [B(740, {...seria, ...esqd, ...junta}), {t: W("cade", "pai"), d: 0.15, ...surpresa, tronco: 4}]}]},
  {t: menta, lugar: "plateia", blur: 3, cam: [560, 715, 2.3], ate: [560, 700, 2.6], at: [{q: "b", k: [B(560, {...surpresa, ...esqd, ...junta}), {t: W("europa", "ta") + 0.15, d: 0.3, ...vergonha, dir: 0.3, ox: 0.7, oy: 0.2, rot: 4, l: [-40, 170], r: [30, 176]}, {t: X("europa") - 0.05, d: 0.25, ...engole, dir: 0.2, ox: 0.2, oy: 0.8, rot: 7}]}]},
  // a mentira cresce
  {t: I("faz") - 0.08, lugar: "plateia", blur: 2, cam: [545, 790, 1.6], ate: [548, 778, 1.72], at: [{q: "a", k: [A(350, {...surpresa, pup: 1, ...dirt}), {t: W("faz", "ele"), d: 0.25, ...seria, r: [200, 90], mr: "aberta", ar: 18, rot: 6}]}, {q: "b", k: [B(740, {...vergonha, ...frente, ...junta}), {t: W("faz", "faz"), d: 0.15, ...surpresa, ...esqd}]}]},
  {t: I("medico") - 0.1, lugar: "plateia", blur: 3, cam: [560, 715, 2.45], ate: [560, 698, 2.8], at: [{q: "b", k: [B(560, {...surpresa, ...esqd, ...junta}), {t: I("medico") + 0.15, d: 0.3, ...vergonha, dir: 0.4, ox: 0.7, oy: 0.2, rot: 4}, {t: W("medico", "medico") + 0.25, d: 0.35, ...engole, dir: 0, ox: 0.1, oy: 0.8, rot: 7, gloss: 0.5}]}]},
  // 10. a diretora
  {t: palco, lugar: "palco", cam: [560, 800, 1.3], ate: [560, 780, 1.5], at: [{q: "d", k: [Dd(560, {...seria, ...frente}), {t: I("bia"), d: 0.25, dir: 0.4, ox: 0.4, r: [190, 60], mr: "aberta", ar: 30, tronco: 3}]}]},
  {t: naoFoi, lugar: "plateia", blur: 3, cam: [560, 712, 2.3], ate: [560, 700, 2.6], at: [{q: "b", k: [B(560, {...seria, ...frente, dir: -0.3, ox: -0.3, ...junta}), {t: W("bia", "bolsa") + 0.1, d: 0.18, ...surpresa, tronco: 4, rot: 3}]}]},
  {t: pagou, lugar: "palco", blur: 2, cam: [560, 690, 2.2], ate: [560, 680, 2.4], at: [{q: "d", k: [Dd(560, {...seria, dir: 0.35, ox: 0.3}), {t: W("pagou", "pagou"), d: 0.25, l: [-30, 110], ml: "aberta", al: 40, ...dor, rot: 4}]}]},
  // a palavra pipoca cai nela
  {t: I("saquinho") - 0.06, lugar: "palco", cam: [570, 770, 1.5], ate: [580, 760, 1.6], at: [{q: "d", k: [Dd(560, {...seria, dir: -0.3, ox: -0.3}), {t: W("saquinho", "pipoca") - 0.15, d: 0.22, r: [190, 60], mr: "aberta", ar: 30, tronco: 3}]}]},
  {t: W("saquinho", "pipoca") + 0.12, lugar: "plateia", blur: 3, cam: [560, 712, 2.35], ate: [560, 696, 2.85], at: [{q: "b", k: [B(560, {...seria, ...frente, ...junta}), {t: W("saquinho", "pipoca") + 0.3, d: 0.14, ...surpresa, tronco: 4}, {t: W("saquinho", "saquinho", 1), d: 0.3, ...choque, bs: 0.7, boca: "pequena", gloss: 0.6, rot: -4}]}]},
  {t: ali, lugar: "palco", cam: [590, 780, 1.45], ate: [610, 770, 1.56], at: [{q: "d", k: [Dd(560, {...seria, dir: 0.35, ox: 0.3}), {t: W("ali", "ali") - 0.18, d: 0.2, r: [292, 10], mr: "apontar", ar: 84, dir: 0.9, ox: 0.7, tronco: 6, sob: [-20, -6, -20, 6]}]}]},
  // 11. a porta
  {t: X("ali") + 0.12, lugar: "porta", abre: ABRE, cam: [540, 880, 1], ate: [540, 890, 1.1], at: []},
  {t: PE, lugar: "sapato", cam: [540, 900, 1], ate: [540, 980, 1.14], at: []},
  {t: CHOQUE, lugar: "plateia", blur: 3, cam: [560, 712, 2.3], ate: [560, 690, 3.1], at: [{q: "b", k: [B(560, {...surpresa, ...frente, ...junta}), {t: CHOQUE + 0.12, d: 0.14, ...choque, l: [-120, 60], r: [120, 60], ml: "aberta", mr: "aberta", al: 24, ar: -24}, {t: CHOQUE + 0.42, d: 0.3, gloss: 1, sob: SOB.suplica, boca: "queixo", bs: 0.8}]}]},
  {t: SILH, lugar: "porta", abre: ABRE, luz: "tarde", cam: [540, 900, 1.12], ate: [540, 860, 1.3], at: [{q: "p", k: [{...P(540, {...dor, ...frente, traje: "paleto", ...saco}), ...em(540, 0.64, 1392)}]}]},
  // "Pai?"
  {t: I("pai") - 0.12, lugar: "plateia", blur: 3, cam: [560, 700, 2.7], ate: [560, 690, 3], at: [{q: "b", k: [B(560, {...surpresa, ...frente, ...junta, sob: SOB.suplica, gloss: 0.9}), {t: W("pai", "senhor"), d: 0.3, ...dor, gloss: 1, rot: 5}]}]},
  {t: I("entro") - 0.3, lugar: "porta", abre: ABRE, blur: 2, luz: "tarde", cam: [540, 672, 2], ate: [540, 622, 2.15], at: [{q: "p", k: [{...P(540, {...dor, ...frente, traje: "paleto", ...saco, r: [96, 150], gloss: 0.7}), ...em(540, 0.64, 1392)}, {t: W("entro", "ou"), d: 0.35, dir: -0.3, ox: -0.3, oy: 0.3, rot: 6}, {t: W("entro", "vou"), d: 0.3, dir: 0.05, ox: 0, oy: 0, rot: -2, ...dor}, {t: CARTELA.t, d: 0.25, ...cara({sob: [-24, -20, -24, 20], lid: 0.08, boca: "pequena", hum: -0.3, ruga: 0.6}), l: [-190, 90], ml: "apontar", al: 0, gloss: 0.5}]}]},
];
