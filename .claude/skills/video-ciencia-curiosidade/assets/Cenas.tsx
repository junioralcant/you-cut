// Cenas do vídeo. Trocar tudo pelo tema; copiar de assets/exemplo-ponte-Cenas.tsx a cena mais parecida. Guia: references/cenas.md
import React from "react";
import * as P from "./poses";
import {Ajudante, Fundo, Rot, Seta, Z, bate, type Cena, type VemDe} from "./apoio";
import {Camada, lim, mix, vai} from "./base";
import {Bolhas, Camadinha, Chuva, Grad, Marca, Mar, RUIM, Raios, Splash, Texto, Vento} from "./pecas";
import {fim, ini} from "./roteiro";

// 1. gancho: o fato já acontecendo no quadro 0, com letreiro
const c1: Cena = {t: 0, de: Z(0, -60, 1.25), ate: Z(0, 20, 0.95), treme: (t) => 4 + bate(t, 0, 14), mundo: (t) => <><Camada p={0.3}><Grad c={RUIM} y0={-300} y1={1200} /></Camada><Camada><Mar y={1100} t={t} a={30} v={1.6} cor="#24607F" luz="#8CC3D8" /><Marca x={540} y={1240} tam={50} /><Ajudante t={t} x={760} chao={1090} s={0.26} ks={[{t: 0, ...P.pasmo, ...P.cam, corte: true}]} /></Camada></>, frente: (t) => <><Chuva t={t} /><Vento t={t} /><Texto y={380} t={t + 0.6} a={0.05} b={999} txt="TROCAR!" tam={126} /></>};

// 2. explicação: corte do assunto, setas e rótulos; o pedreiro pequeno reage
const EX = ini("porque");
const c2: Cena = {t: EX - 0.15, passa: "agua", de: Z(0, 0, 1), ate: Z(0, 10, 1.06), treme: (t) => bate(t, EX + 0.5, 10), mundo: (t) => <><Fundo t={t} y={760} p={0.2} /><Camada><Mar y={800} t={t} a={9} cor="#1799BC" brilho={0} /><Grad c={["#1BA9C6", "#0A4B78"]} y0={860} y1={1350} y={870} h={900} /><Raios y={820} t={t} /><Camadinha y={1335} h={1500} cor="#7A4E30" som="#5A3722" k="a" /><Bolhas x={300} y={1300} t={t} /><Seta x={540} y={mix(700, 1040, vai(t, EX + 0.3, EX + 0.8))} k={1} cor="#E8453C" /><Rot x={540} y={1260} txt="RÓTULO" /><Splash x={540} y={810} t={t} t0={EX + 0.4} f={0.7} /><Ajudante t={t} x={190} chao={795} s={0.22} ks={[{t: 0, ...P.pensa, ...P.dir, corte: true}, {t: EX + 0.5, ...P.pasmo, ...P.dir}]} /></Camada></>};

// 3. fim: volta ao gancho, agora calmo. A vinheta entra sozinha por cima (Filme.tsx)
const c3: Cena = {t: ini("fim") - 0.15, passa: "nuvem", de: Z(0, 0, 1), ate: Z(0, -20, 1.08), mundo: (t) => <><Fundo t={t} y={1000} /><Camada><Mar y={1100} t={t} a={7} /><Marca x={540} y={1250} tam={50} /><Ajudante t={t} x={540} chao={1095} s={0.24} ks={[{t: 0, ...P.contente, ...P.cam, corte: true}]} /></Camada></>};
/** onde o pedreiro está na tela ao fim da última cena; a vinheta cresce dali. undefined = ele entra por baixo */
export const VEM_DE: VemDe | undefined = {x: 540, chao: 1125, s: 0.26};
export const CENAS: Cena[] = [c1, c2, c3];
void fim; void lim;
