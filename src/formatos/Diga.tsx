// Formato "diga" (047): faixa "DIGA UM TIME COM A LETRA", letra gigante, contagem e 3 respostas valendo 1, 2 e 3 pontos.
// Só texto, bandeira (Twemoji) e a bolinha: nenhum escudo ou foto de terceiros.
import React from "react";
import { AbsoluteFill, Html5Audio as Audio, Img, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { loadFont } from "@remotion/google-fonts/LuckiestGuy";
const { fontFamily: titulo } = loadFont("normal", { weights: ["400"], subsets: ["latin", "latin-ext"] });
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const borda = (px: number): React.CSSProperties => ({ WebkitTextStroke: `${px}px #111`, paintOrder: "stroke fill" });
const PONTOS = ["#22C55E", "#F59E0B", "#E11D2E"];
export type CenaDiga = { tipo: "item" | "painel"; id?: string; from: number; dur: number; cor: string; tela?: string[]; audio?: string; n?: number; total?: number; nivel?: string; nivelNome?: string; alvo?: string; conta?: number;
  leitura?: number; revela?: number; letra?: string; r?: { flag: string; nome: string }[]; cur?: string; audioA?: string; audioB?: string };
export type DadosDiga = { musica: string; cenas: CenaDiga[] };

const Fundo: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 55%, #4fb0ff 0%, #0b4fc4 80%)", overflow: "hidden" }}>
      <div style={{ position: "absolute", inset: "-60%", background: "repeating-conic-gradient(from 0deg at 50% 50%, rgba(255,255,255,.09) 0deg 9deg, transparent 9deg 22deg)", rotate: `${f / 20}deg` }} />
    </AbsoluteFill>
  );
};
const Item: React.FC<{ c: CenaDiga; v: boolean }> = ({ c, v }) => {
  const f = useCurrentFrame(), { fps } = useVideoConfig();
  const leitura = c.leitura!, revela = c.revela!, rev = f >= revela;
  const entra = spring({ frame: f, fps, config: { damping: 11, stiffness: 170 }, from: 0.75 });
  const resta = Math.min(c.conta!, Math.max(0, Math.ceil((revela - f) / fps)));
  const prog = interpolate(f, [leitura, revela], [1, 0], clamp);
  const W = v ? 1080 : 1920, art = `DIGA UM ${c.alvo}`;
  const R = v ? 190 : 210, per = 2 * Math.PI * (R - 26), corT = resta <= 3 ? "#E11D2E" : "#22C55E";
  const abc = c.alvo === "TIME" ? "ABCDEFGHIJKLMNOPQRSTUVWXYZ" : "IKQWXY";
  return (
    <AbsoluteFill style={{ fontFamily: titulo }}>
      <div style={{ position: "absolute", top: v ? 190 : 0, left: 0, width: W, height: v ? 240 : 170, background: c.alvo === "TIME" ? "#E11D2E" : "#7C3AED", borderBottom: "12px solid #111", borderTop: v ? "12px solid #111" : undefined, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
        color: "#fff", fontSize: v ? 112 : 122, lineHeight: 0.95, paddingTop: 20, boxSizing: "border-box", ...borda(14), whiteSpace: "nowrap" }}>
        {v ? <><span>{art}</span><span style={{ color: "#FFD60A", fontSize: 92 }}>COM A LETRA</span></> : <span>{art} <span style={{ color: "#FFD60A" }}>COM A LETRA</span></span>}
      </div>
      <div style={{ position: "absolute", left: v ? 0 : 40, top: v ? 440 : 180, width: v ? 1080 : 640, height: v ? 560 : 740, display: "flex", alignItems: "center", justifyContent: "center",
        fontSize: v ? 560 : 780, lineHeight: 1, color: "#4ADE80", ...borda(44), paddingTop: v ? 60 : 90, boxSizing: "border-box", scale: String(entra) }}>{c.letra}</div>
      {!rev && (
        <div style={{ position: "absolute", left: v ? 540 - R : 1290 - R, top: v ? 1080 : 330, width: R * 2, height: R * 2 }}>
          <svg viewBox={`0 0 ${R * 2} ${R * 2}`} style={{ position: "absolute", inset: 0, rotate: "-90deg" }}>
            <circle cx={R} cy={R} r={R - 6} fill="#111" /><circle cx={R} cy={R} r={R - 26} fill="#fff" stroke="#cbd5e1" strokeWidth={26} />
            <circle cx={R} cy={R} r={R - 26} fill="none" stroke={corT} strokeWidth={26} strokeDasharray={per} strokeDashoffset={per * (1 - prog)} />
          </svg>
          <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 230, color: corT, paddingTop: 36 }}>{resta}</div>
        </div>
      )}
      {!v && !rev && <div style={{ position: "absolute", left: 790, width: 1000, top: 775, textAlign: "center", fontSize: 72, color: "#fff", ...borda(12) }}>FALE ANTES DO TEMPO ACABAR!</div>}
      {rev && (
        <div style={{ position: "absolute", left: v ? 50 : 720, top: v ? 1000 : 205, width: v ? 980 : 1150, display: "flex", flexDirection: "column", gap: v ? 18 : 20 }}>
          {c.r!.map((x, i) => {
            const e = spring({ frame: f - revela - i * 9, fps, config: { damping: 12, stiffness: 180 } });
            const fs = Math.min(v ? 78 : 92, (v ? 1010 : 1230) / x.nome.length);
            return (
              <div key={i} style={{ height: v ? 136 : 150, borderRadius: 34, background: "#fff", border: "9px solid #111", boxShadow: "0 10px 0 rgba(0,0,0,.4)", boxSizing: "border-box", display: "flex", alignItems: "center", overflow: "hidden", opacity: Math.min(1, e * 2), translate: `${(1 - e) * 200}px 0` }}>
                <Img src={staticFile(x.flag)} style={{ width: 116, height: 116, marginLeft: 22 }} />
                <div style={{ flex: 1, paddingLeft: 24, fontSize: fs, color: "#111", whiteSpace: "nowrap", paddingTop: 14 }}>{x.nome}</div>
                <div style={{ width: v ? 130 : 160, alignSelf: "stretch", background: PONTOS[i], borderLeft: "9px solid #111", color: "#fff", fontSize: 84, display: "flex", alignItems: "center", justifyContent: "center", paddingTop: 14, ...borda(10) }}>+{c.nivel === "bonus" ? (i + 1) * 2 : i + 1}</div>
              </div>
            );
          })}
          <div style={{ marginTop: 4, fontFamily: "Arial, sans-serif", fontWeight: 800, fontSize: v ? 42 : 45, lineHeight: 1.18, color: "#fff", background: "rgba(8,14,32,.88)", borderRadius: 26, padding: "18px 26px", opacity: interpolate(f, [revela + 30, revela + 42], [0, 1], clamp) }}>💡 {c.cur}</div>
        </div>
      )}
      {!v && (
        <div style={{ position: "absolute", left: 0, right: 0, bottom: 22, display: "flex", justifyContent: "center", gap: 8 }}>
          {[...abc].map((l) => { const at = l === c.letra, ja = abc.indexOf(l) < abc.indexOf(c.letra!); return (
            <div key={l} style={{ width: 62, height: 70, borderRadius: 14, background: at ? "#FFD60A" : ja ? "#22C55E" : "rgba(8,14,32,.75)", border: "4px solid #111", boxSizing: "border-box", color: at ? "#111" : "#fff", fontSize: 44, display: "flex", alignItems: "center", justifyContent: "center", paddingTop: 8, scale: at ? "1.2" : "1" }}>{l}</div>); })}
        </div>
      )}
      <Audio src={staticFile(c.audioA!)} />
      {Array.from({ length: c.conta! }, (_, i) => leitura + i * fps).map((t) => <Sequence key={t} from={t} durationInFrames={10} layout="none"><Audio src={staticFile("sfx/tick.wav")} volume={0.7} /></Sequence>)}
      <Sequence from={revela} layout="none"><Audio src={staticFile("sfx/revela.wav")} volume={0.6} /></Sequence>
      <Sequence from={revela + 6} layout="none"><Audio src={staticFile(c.audioB!)} /></Sequence>
    </AbsoluteFill>
  );
};
const Painel: React.FC<{ c: CenaDiga; v: boolean }> = ({ c, v }) => {
  const f = useCurrentFrame(), { fps } = useVideoConfig(), e = spring({ frame: f, fps, config: { damping: 11, stiffness: 160 }, from: 0.7 });
  // no final, o texto fica no alto e a metade de baixo fica livre para a tela final do YouTube
  const fim = c.id === "outro", w = v ? 1000 : 1000;
  return (
    <AbsoluteFill style={{ fontFamily: titulo }}>
      <div style={{ position: "absolute", left: 40, right: 40, top: v ? 420 : fim ? 40 : 110, textAlign: "center", scale: String(e) }}>
        <div style={{ fontSize: v ? 104 : 96, color: "#fff", ...borda(14), lineHeight: 1.05 }}>{c.tela![0].toUpperCase()}</div>
        <div style={{ display: "inline-block", marginTop: 26, fontSize: v ? 120 : fim ? 110 : 150, lineHeight: 1, color: "#fff", background: c.cor, border: "12px solid #111", borderRadius: 40, padding: "34px 44px 14px", ...borda(16), boxShadow: "0 14px 0 rgba(0,0,0,.4)" }}>{c.tela![1]}</div>
      </div>
      {!fim && <Img src={staticFile(`mascote/bolinha/${c.id === "n4" ? "surpresa" : c.id === "cta" ? "comemorando" : "rindo"}.png`)} style={{ position: "absolute", width: w, height: (w * 572) / 1024, left: (v ? 540 : 960) - w / 2, bottom: v ? 420 : -20 + Math.sin(f / 10) * 12 }} />}
      <Audio src={staticFile(c.audio!)} />
      <Audio src={staticFile("sfx/nivel.wav")} volume={0.4} />
    </AbsoluteFill>
  );
};
const Base: React.FC<{ dados: DadosDiga; v: boolean }> = ({ dados, v }) => (
  <AbsoluteFill>
    <Audio src={staticFile(`musica/${dados.musica}`)} loop volume={0.08} />
    <Fundo />
    {dados.cenas.map((c, i) => <Sequence key={i} from={c.from} durationInFrames={c.dur}>{c.tipo === "item" ? <Item c={c} v={v} /> : <Painel c={c} v={v} />}</Sequence>)}
  </AbsoluteFill>
);
export const Diga: React.FC<{ dados: DadosDiga }> = ({ dados }) => <Base dados={dados} v={false} />;
export const DigaShort: React.FC<{ dados: DadosDiga }> = ({ dados }) => <Base dados={dados} v />;
