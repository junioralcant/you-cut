import { ip, J, useT } from "./base";
import dados from "./legendas.json";
import roteiro from "./roteiro.json";
/** O cartao final ja traz nome e slogan escritos: ali a legenda some. */
const B = (dados as unknown as { ate: number; p: [string, number][] }[]).filter((b) => b.p[0][1] < roteiro.final.inicio - 0.1);
/** Aprovada como "discreta": frase parada, pequena, branca na faixa roxa; a palavra acende junto com a fala. */
export const Legenda = () => {
  const t = useT(), b = B.find((k) => t < k.ate && t >= k.p[0][1] - 0.04);
  if (!b) return null;
  const at = b.p.filter((p) => t >= p[1] - 0.04).length - 1, ini = b.p[0][1] - 0.04;
  return (
    <div style={{ position: "absolute", top: 1410, left: 540, transform: "translateX(-50%)", width: "max-content", maxWidth: 800, boxSizing: "border-box", padding: "10px 28px 14px", borderRadius: 22, background: "#7E187AD0", textAlign: "center", ...J, fontSize: 42, lineHeight: "54px", zIndex: 30, color: "#fff", textWrap: "balance", opacity: ip(t, [ini, ini + 0.12, Math.max(ini + 0.13, b.ate - 0.1), Math.max(ini + 0.14, b.ate)], [0, 0.95, 0.95, 0]) }}>
      {b.p.map(([p], i) => <span key={i} style={{ opacity: i <= at ? 1 : 0.6 }}>{p}{i < b.p.length - 1 ? " " : ""}</span>)}
    </div>
  );
};
