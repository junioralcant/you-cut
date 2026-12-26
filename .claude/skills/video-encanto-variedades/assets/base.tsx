import React from "react";
import { continueRender, delayRender, Easing, interpolate, spring, staticFile, useCurrentFrame } from "remotion";
export const COR = { noite: "#2E0A2C", roxo: "#7E187A", vivo: "#96208B", ouro: "#F6D748", verde: "#25D366" };
/** Roxo da logo, com o mesmo degrade. */
export const ROXO = "linear-gradient(160deg,#96208B 0,#7E187A 50%,#60115B 100%)";
export const D: React.CSSProperties = { fontFamily: "Sora", fontWeight: 800 };
export const J: React.CSSProperties = { fontFamily: "Jakarta", fontWeight: 800 };
const espera = delayRender("fontes", { timeoutInMilliseconds: 60000 });
Promise.all([["Sora", "Sora-ExtraBold.ttf"], ["Jakarta", "PlusJakartaSans-ExtraBold.ttf"]].map(([f, a]) => new FontFace(f, `url(${staticFile(a)})`, { weight: "800" }).load().then((x) => document.fonts.add(x)))).then(() => continueRender(espera));
export const useT = () => useCurrentFrame() / 30;
export const ip = (t: number, a: number[], b: number[], e: (n: number) => number = Easing.inOut(Easing.cubic)) => interpolate(t, a, b, { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: e });
export const mola = (t: number, t0: number, d = 13, s = 190) => (t < t0 ? 0 : spring({ frame: (t - t0) * 30, fps: 30, config: { damping: d, stiffness: s, mass: 0.8 } }));
type AP = { de: number; ate?: number; x?: number; y: number; w?: number; rot?: number; giro?: number; dir?: "baixo" | "esq" | "dir" | "zoom"; z?: number; style?: React.CSSProperties; children?: React.ReactNode };
/** Entra borrado, passa do ponto e assenta; x,y = centro. */
export const Aparece = ({ de, ate = 99, x = 540, y, w, rot = 0, giro = 0, dir = "baixo", z = 5, style, children }: AP) => {
  const t = useT();
  if (t < de || t > ate + 0.2) return null;
  const e = mola(t, de), s = ip(t, [ate, ate + 0.18], [0, 1]), d = 1 - e;
  const px = dir === "esq" ? -420 * d : dir === "dir" ? 420 * d : 0, py = dir === "baixo" ? 150 * d : 0;
  const blur = Math.max(ip(t, [de, de + 0.18], [14, 0]), s * 12), esc = (dir === "zoom" ? 1.8 - 0.8 * e : 0.8 + 0.2 * e) * (1 - 0.12 * s);
  return <div style={{ position: "absolute", left: x, top: y, width: w, zIndex: z, opacity: ip(t, [de, de + 0.1], [0, 1]) * (1 - s), filter: blur > 0.3 ? `blur(${blur}px)` : undefined, transform: `translate(-50%,-50%) translate(${px}px,${py - 50 * s + Math.cos(t * 1.7) * 4}px) perspective(1500px) rotateY(${giro + Math.sin(t * 1.1) * 3}deg) rotate(${rot}deg) scale(${esc})`, ...style }}>{children}</div>;
};
export const Brilho = ({ ini, ciclo = 2.2 }: { ini: number; ciclo?: number }) => {
  const k = (((useT() - ini) % ciclo) + ciclo) % ciclo;
  return <div style={{ position: "absolute", top: -60, bottom: -60, width: 100, left: `${ip(k, [0, 0.9], [-30, 125])}%`, transform: "rotate(18deg)", background: "linear-gradient(90deg,transparent,#ffffff70,transparent)" }} />;
};
export const Estrela = ({ x, y, tam, fase = 0, z = 4 }: { x: number; y: number; tam: number; fase?: number; z?: number }) => {
  const p = 0.5 + 0.5 * Math.sin(useT() * 4 + fase);
  return <svg width={tam} height={tam} viewBox="-10 -10 20 20" style={{ position: "absolute", left: x - tam / 2, top: y - tam / 2, zIndex: z, opacity: 0.35 + 0.65 * p, transform: `scale(${0.6 + 0.4 * p})`, filter: `drop-shadow(0 0 10px ${COR.ouro})` }}><path d="M0-10Q1.2-1.2 10 0 1.2 1.2 0 10-1.2 1.2-10 0-1.2-1.2 0-10Z" fill={COR.ouro} /></svg>;
};
