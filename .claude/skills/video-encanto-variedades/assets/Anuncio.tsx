import React from "react";
import { AbsoluteFill, Easing, Img, OffthreadVideo, staticFile } from "remotion";
import { Aparece, Brilho, COR, D, Estrela, ip, J, mola, ROXO, useT } from "./base";
import { Legenda } from "./Legenda";
import marca from "./marca.json";
import roteiro from "./roteiro.json";
type Clipe = { ate: number; zoom?: number };
type TSelo = { tipo: "selo"; de: number; ate: number; texto: string; claro?: boolean; rot?: number; tam?: number };
type TPreco = { tipo: "preco"; de: number; bate: number; ate: number; produto: string; rotulo?: string; reais: string; centavos: string; rodape?: string; rodape_de?: number };
type TIcone = { tipo: "icone"; de: number; ate: number; icone: string; texto: string };
type TFinal = { inicio: number; produto: string[]; preco?: string; slogan_de: number; produto_de: number; contatos_de: number };
export const R = roteiro as unknown as { duracao: number; clipes: Clipe[]; batidas: number[]; cenas: (TSelo | TPreco | TIcone)[]; final: TFinal };
const FIM = R.final.inicio;
const CORTES = R.clipes.map((c) => c.ate).filter((x) => x < R.duracao - 0.05);
/** Tamanho da letra pelo comprimento (Sora 800). scripts/conferir.py usa a mesma conta. */
const cabe = (n: number, max: number, soma: number) => Math.min(max, Math.floor(soma / n));
/** Video do cliente em tela cheia: aproximacao lenta por trecho + soco de zoom nas batidas. */
const Video = () => {
  const t = useT(), l = [0, ...CORTES, R.duracao], i = Math.max(0, l.findIndex((x, k) => t >= x && t < (l[k + 1] ?? 9999)));
  const p = (t - l[i]) / ((l[i + 1] ?? R.duracao + 1) - l[i]), ini = R.clipes[i]?.zoom ?? 1.02;
  const soco = R.batidas.reduce((a, x) => a + (t >= x ? 0.06 * Math.exp(-(t - x) * 6) : 0), 0);
  const ent = i > 0 ? 0.16 * Math.exp(-(t - l[i]) * 13) : 0, b = i > 0 ? 9 * Math.exp(-(t - l[i]) * 16) : 0, f = ip(t, [FIM, FIM + 0.5], [0, 1]);
  return <OffthreadVideo muted src={staticFile("base.mp4")} style={{ position: "absolute", width: "100%", height: "100%", objectFit: "cover", transform: `scale(${ini + (i % 2 ? 0.06 * (1 - p) : 0.06 * p) + soco + ent})`, filter: `blur(${(b > 0.3 ? b : 0) + f * 2.5}px)` }} />;
};
const Selo = ({ de, ate, t1, y = 400, tam = 78, roxo, rot = -3 }: { de: number; ate: number; t1: string; y?: number; tam?: number; roxo?: boolean; rot?: number }) => (
  <Aparece de={de} ate={ate} y={y} rot={rot} dir="zoom" z={12}>
    <div style={{ position: "relative", overflow: "hidden", background: roxo ? "#fff" : ROXO, color: roxo ? COR.roxo : "#fff", border: `6px solid ${roxo ? COR.roxo : "#fff"}`, ...D, fontSize: tam, lineHeight: 1.1, padding: "16px 40px 22px", borderRadius: 26, whiteSpace: "nowrap", boxShadow: "0 18px 44px #000A" }}>{t1}<Brilho ini={de + 0.35} /></div>
  </Aparece>
);
const Preco = ({ c }: { c: TPreco }) => {
  const t = useT(), bate = mola(t, c.bate, 10, 230), n = c.reais.length, num = n <= 2 ? 310 : n === 3 ? 240 : 180;
  return <>
    <Aparece de={c.de} ate={c.ate - 0.2} y={400} z={12} dir="esq"><div style={{ background: "#fff", border: `5px solid ${COR.roxo}`, color: COR.roxo, ...D, fontSize: cabe(c.produto.length, 52, 1240), padding: "12px 34px 18px", borderRadius: 22, whiteSpace: "nowrap", boxShadow: "0 14px 34px #0009" }}>{c.produto}</div></Aparece>
    {t >= c.bate && t < c.ate && <div style={{ position: "absolute", left: 540, top: 710, zIndex: 11, transform: `translate(-50%,-50%) rotate(${t * 12}deg) scale(${bate * ip(t, [c.ate - 0.2, c.ate - 0.02], [1, 0])})` }}><svg width={980} height={980} viewBox="-100 -100 200 200">{Array.from({ length: 16 }, (_, i) => <path key={i} d="M-5-58 0-98 5-58Z" fill={i % 2 ? COR.vivo : "#fff"} opacity={0.85} transform={`rotate(${i * 22.5})`} />)}</svg></div>}
    <Aparece de={c.bate} ate={c.ate - 0.2} y={710} dir="zoom" rot={-4} z={13}>
      <div style={{ position: "relative", overflow: "hidden", background: ROXO, border: "9px solid #fff", outline: `6px solid ${COR.ouro}`, borderRadius: 48, padding: "14px 50px 26px", boxShadow: "0 26px 70px #000C", color: "#fff", ...D, whiteSpace: "nowrap", textAlign: "center" }}>
        <div style={{ fontSize: 46, lineHeight: "56px", color: COR.ouro }}>{c.rotulo ?? "POR APENAS"}</div>
        <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "center", lineHeight: "270px" }}><span style={{ fontSize: 88, lineHeight: "130px", marginRight: 14 }}>R$</span><span style={{ fontSize: num, letterSpacing: -num / 26 }}>{c.reais}</span><span style={{ fontSize: 120, lineHeight: "150px", marginLeft: 14 }}>,{c.centavos}</span></div>
        <Brilho ini={c.bate + 0.4} ciclo={1.4} />
      </div>
    </Aparece>
    {c.rodape && <Aparece de={c.rodape_de ?? c.bate + 1.2} ate={c.ate - 0.2} y={1060} z={14} rot={2} dir="zoom"><div style={{ background: "#fff", color: COR.roxo, border: `5px solid ${COR.roxo}`, ...D, fontSize: cabe(c.rodape.length, 48, 1300), padding: "14px 32px 20px", borderRadius: 22, whiteSpace: "nowrap", boxShadow: "0 14px 34px #000A" }}>{c.rodape}</div></Aparece>}
  </>;
};
const IC: Record<string, string> = {
  escola: "M20 5 37 14 20 23 3 14ZM10 18v9c5 5 15 5 20 0v-9M37 14v11", creche: "M20 8a5 5 0 1 0 .1 0M8 36c0-9 5-14 12-14s12 5 12 14M7 14l5 6M33 14l-5 6",
  escritorio: "M5 13h30v21H5zM14 13V7h12v6M5 22h30M20 20v5", clinica: "M6 6h28v28H6zM20 12v16M12 20h16", grafica: "M11 14V5h18v9M11 28H5V14h30v14h-6M11 23h18v12H11z", loja: "M5 16 8 6h24l3 10M5 16c0 5 7 5 7 0 0 5 8 5 8 0 0 5 8 5 8 0 0 5 7 5 7 0M8 20v15h24V20M16 35V26h8v9", presente: "M6 14h28v7H6zM9 21v14h22V21M20 14v21M20 14c-9 0-9-9-4-9 3 0 4 5 4 9 0-4 1-9 4-9 5 0 5 9-4 9", coracao: "M20 34S5 25 5 14a8 8 0 0 1 15-4 8 8 0 0 1 15 4c0 11-15 20-15 20Z", estrela: "M20 4l5 11 12 1-9 8 3 12-11-6-11 6 3-12-9-8 12-1Z", caminhao: "M3 9h20v19H3zM23 16h8l6 6v6H23M10 28a3 3 0 1 0 .1 0M30 28a3 3 0 1 0 .1 0", casa: "M4 19 20 5l16 14M9 16v19h22V16M17 35V24h6v11",
};
const Icone = ({ c, i }: { c: TIcone; i: number }) => (
  <Aparece de={c.de - 0.04} ate={c.ate - 0.12} y={400} dir={i % 2 ? "dir" : "esq"} rot={i % 2 ? 2 : -2} z={12 + (i % 8)}>
    <div style={{ display: "flex", alignItems: "center", gap: 28, background: i % 2 ? "#fff" : ROXO, color: i % 2 ? COR.roxo : "#fff", border: `6px solid ${i % 2 ? COR.roxo : "#fff"}`, borderRadius: 34, padding: "20px 46px 20px 30px", boxShadow: "0 18px 44px #000A", ...D, fontSize: cabe(c.texto.length, 80, 980), whiteSpace: "nowrap" }}>
      <svg width={120} height={120} viewBox="0 0 40 40" fill="none" stroke={i % 2 ? COR.roxo : COR.ouro} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d={IC[c.icone]} /></svg>{c.texto}
    </div></Aparece>
);
const Logo = ({ tam }: { tam: number }) => <div style={{ width: tam, height: tam, borderRadius: tam, overflow: "hidden", border: `${tam * 0.025}px solid ${COR.ouro}`, boxShadow: "0 12px 36px #000A", boxSizing: "border-box", flexShrink: 0 }}><Img src={staticFile("logo.png")} style={{ width: "104%", margin: "-2%" }} /></div>;
const Marca = () => { const t = useT(); return t > FIM + 0.2 ? null : (
  <div style={{ position: "absolute", left: 0, right: 0, top: 150, display: "flex", justifyContent: "center", zIndex: 25, opacity: ip(t, [0.1, 0.4, FIM - 0.1, FIM + 0.1], [0, 1, 1, 0]) }}>
    <div style={{ display: "flex", alignItems: "center", gap: 16, background: "#60115BE0", borderRadius: 99, padding: "8px 32px 8px 8px", boxShadow: "0 10px 26px #0007" }}><Logo tam={92} /><span style={{ ...J, color: "#fff", fontSize: 38 }}>{marca.instagram}</span></div>
  </div>); };
const Contato = ({ de, y, children, d, cor }: { de: number; y: number; children: React.ReactNode; d: string; cor: string }) => (
  <Aparece de={de} y={y} w={880} z={15}><div style={{ display: "flex", alignItems: "center", gap: 24, background: "#FFFFFFF2", borderRadius: 26, padding: "14px 26px", color: COR.noite, ...J, fontSize: 42, lineHeight: "48px", boxShadow: "0 12px 30px #0007" }}>
    <div style={{ width: 72, height: 72, borderRadius: 20, background: cor, display: "grid", placeItems: "center", flexShrink: 0 }}><svg width={48} height={48} viewBox="0 0 40 40" fill="none" stroke="#fff" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round"><path d={d} /></svg></div>{children}</div></Aparece>
);
const Final = () => {
  const t = useT(), F = R.final;
  if (t < FIM) return null;
  return <>
    <AbsoluteFill style={{ zIndex: 8, opacity: ip(t, [FIM, FIM + 0.4], [0, 1]), background: "linear-gradient(180deg,#60115BA8 0,#7E187A70 45%,#2E0A2CB8 100%)" }} />
    <Aparece de={FIM + 0.05} y={365} dir="zoom" z={15}><Logo tam={330} /></Aparece>
    <Aparece de={FIM + 0.2} y={610} z={15}><div style={{ ...D, color: "#fff", fontSize: 74, whiteSpace: "nowrap", textShadow: "0 6px 24px #0009" }}>{marca.nome}</div></Aparece>
    <Aparece de={F.slogan_de} y={715} z={15} rot={-2} dir="zoom"><div style={{ background: "#fff", color: COR.roxo, ...D, fontSize: 54, padding: "8px 32px 14px", borderRadius: 20, whiteSpace: "nowrap" }}>{marca.slogan}</div></Aparece>
    <Aparece de={F.produto_de} y={895} w={880} z={15}><div style={{ position: "relative", overflow: "hidden", background: ROXO, border: "6px solid #fff", borderRadius: 34, padding: "18px 34px 24px", display: "flex", alignItems: "center", justifyContent: F.preco ? "space-between" : "center", color: "#fff", ...D, boxShadow: "0 18px 44px #0009" }}><div style={{ fontSize: Math.min(44, ...F.produto.map((x) => cabe(x.length, 44, F.preco ? 560 : 1100))), lineHeight: "54px", textAlign: F.preco ? "left" : "center" }}>{F.produto.map((x) => <div key={x}>{x}</div>)}</div>{F.preco && <div style={{ fontSize: cabe(F.preco.length, 108, 864), lineHeight: "116px", color: "#fff", whiteSpace: "nowrap" }}>{F.preco}</div>}<Brilho ini={F.produto_de + 0.55} /></div></Aparece>
    <Contato de={F.contatos_de} y={1085} cor="#D62D86" d="M11 5h18a6 6 0 0 1 6 6v18a6 6 0 0 1-6 6H11a6 6 0 0 1-6-6V11a6 6 0 0 1 6-6ZM20 13a7 7 0 1 0 .1 0M29.500 10.500v.1">{marca.instagram}</Contato>
    <Contato de={F.contatos_de + 0.25} y={1205} cor={COR.verde} d="M6 34l2-7a14 14 0 1 1 5 5ZM15 14c0 6 5 11 11 11l1-4-4-1-2 2c-2-1-3-2-4-4l2-2-1-4Z">{marca.whatsapp}</Contato>
    <Contato de={F.contatos_de + 0.5} y={1325} cor={COR.vivo} d="M20 36S7 24 7 16a13 13 0 0 1 26 0c0 8-13 20-13 20ZM20 11a5 5 0 1 0 .1 0"><span style={{ fontSize: 36 }}>{marca.endereco}</span></Contato>
    {[[250, 260], [840, 300], [880, 480], [190, 470]].map(([x, y], i) => <Estrela key={i} x={x} y={y} tam={[70, 90, 46, 52][i]} fase={i * 1.7} z={16} />)}
  </>;
};
const Luz = () => { const t = useT(), c = CORTES.find((x) => t >= x - 0.1 && t < x + 0.3); if (c === undefined) return null; const k = ip(t, [c - 0.1, c + 0.3], [0, 1], Easing.linear); return <div style={{ position: "absolute", zIndex: 9, top: -300, bottom: -300, width: 460, left: -600 + k * 2000, transform: "rotate(16deg)", background: `linear-gradient(90deg,transparent,${COR.vivo}99,#FFFFFFB0,${COR.vivo}99,transparent)`, filter: "blur(18px)", opacity: Math.sin(k * Math.PI) }} />; };
export const Anuncio = () => {
  const t = useT(), tr = R.cenas.reduce((a, c) => (c.tipo === "preco" && t >= c.bate && t < c.bate + 0.35 ? (1 - (t - c.bate) / 0.35) * 12 : a), 0);
  return <AbsoluteFill style={{ background: COR.noite, overflow: "hidden" }}>
    <AbsoluteFill style={{ transform: `translate(${Math.sin(t * 95) * tr}px,${Math.cos(t * 80) * tr}px)` }}>
      <Video />
      <AbsoluteFill style={{ background: "linear-gradient(180deg,#2A083380 0,transparent 20%,transparent 64%,#1A052078 74%,#1A052078 84%,#1A052030 100%)" }} />
      {t < FIM && [[110, 620], [975, 560], [940, 1120], [130, 1180]].map(([x, y], i) => <Estrela key={i} x={x} y={y} tam={[48, 62, 40, 54][i]} fase={i * 1.9} />)}
      <Luz />
      {R.cenas.map((c, i) => c.tipo === "preco" ? <Preco key={i} c={c} /> : c.tipo === "icone" ? <Icone key={i} c={c} i={i} /> : <Selo key={i} de={c.de} ate={c.ate} t1={c.texto} roxo={c.claro} rot={c.rot ?? (c.claro ? 2 : -3)} tam={c.tam ?? cabe(c.texto.length, 90, 1310)} />)}
      <Legenda /><Marca /><Final />
    </AbsoluteFill>
  </AbsoluteFill>;
};
