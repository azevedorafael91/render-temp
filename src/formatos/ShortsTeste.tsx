// Shorts de teste (14/12/2026): "X OU Y?" em tela dividida e "adivinhe pela foto" com a lista se preenchendo.
// O desafio está na tela desde o primeiro quadro (sem painel de abertura).
import React from "react";
import { AbsoluteFill, Img, Sequence, staticFile, useCurrentFrame, useVideoConfig, interpolate, spring, Html5Audio as Audio } from "remotion";
import { loadFont } from "@remotion/google-fonts/LuckiestGuy";

const { fontFamily: titulo } = loadFont("normal", { weights: ["400"], subsets: ["latin", "latin-ext"] });
const AMARELO = "#FFD23F";
const TT: React.CSSProperties = { fontFamily: titulo, textTransform: "uppercase", textAlign: "center", color: "#fff", WebkitTextStroke: "10px #0b1220", paintOrder: "stroke fill", lineHeight: 1.05 };

export type CenaT = { from: number; dur: number; audio: string; revela: number; a?: string; b?: string; imgA?: string; imgB?: string; n?: number; img?: string; nome?: string; cta?: string };
export type DadosT = { tipo: "vs" | "foto"; musica: string; titulo: string; total: number; nomes: string[]; cenas: CenaT[] };

const Foto: React.FC<{ src: string; inteira?: boolean; dur: number }> = ({ src, inteira, dur }) => {
  const f = useCurrentFrame();
  const zoom = interpolate(f, [0, dur], [1, 1.08]);
  const s: React.CSSProperties = { position: "absolute", inset: 0, width: "100%", height: "100%" };
  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <Img src={staticFile(src)} style={{ ...s, objectFit: "cover", filter: inteira ? "blur(30px) brightness(.55)" : undefined, scale: String(zoom) }} />
      {inteira && <Img src={staticFile(src)} style={{ ...s, objectFit: "contain", scale: String(zoom) }} />}
    </AbsoluteFill>
  );
};

const Versus: React.FC<{ c: CenaT; titulo: string }> = ({ c, titulo: t }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const resta = Math.max(0, Math.ceil((c.revela - f) / fps));
  const Metade: React.FC<{ img: string; nome: string; topo: boolean }> = ({ img, nome, topo }) => (
    <div style={{ position: "absolute", left: 0, right: 0, top: topo ? 0 : 960, height: 960, overflow: "hidden", borderTop: topo ? undefined : "14px solid #fff" }}>
      <Foto src={img} dur={c.dur} />
      <AbsoluteFill style={{ background: topo ? "linear-gradient(rgba(200,20,30,.55), transparent 35%)" : "linear-gradient(transparent 55%, rgba(20,60,200,.65))" }} />
      <div style={{ ...TT, position: "absolute", left: 40, right: 40, fontSize: nome.length > 12 ? 92 : 124, ...(topo ? { top: 230 } : { bottom: 370 }) }}>{nome}</div>
    </div>
  );
  return (
    <AbsoluteFill>
      <Metade img={c.imgA!} nome={c.a!} topo />
      <Metade img={c.imgB!} nome={c.b!} topo={false} />
      <div style={{ position: "absolute", left: 420, top: 847, width: 240, height: 240, borderRadius: "50%", background: AMARELO, border: "12px solid #fff", display: "flex", alignItems: "center", justifyContent: "center",
        fontFamily: titulo, fontSize: 108, color: "#0b1220", paddingTop: 14, boxSizing: "border-box", scale: String(1 + 0.05 * Math.sin(f / 4)) }}>{resta > 0 && f > fps * 0.6 ? resta : "OU"}</div>
      <div style={{ ...TT, position: "absolute", left: 0, right: 0, top: 90, fontSize: 66, color: AMARELO }}>{t}</div>
    </AbsoluteFill>
  );
};

const Adivinhe: React.FC<{ dados: DadosT; c: CenaT }> = ({ dados, c }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const revelado = f >= c.revela;
  const s = spring({ frame: f - c.revela, fps, config: { damping: 10, stiffness: 180 } });
  const prog = interpolate(f, [0, c.revela], [100, 0], { extrapolateRight: "clamp" });
  return (
    <AbsoluteFill>
      <div style={{ ...TT, position: "absolute", left: 40, right: 40, top: 100, fontSize: 80, color: AMARELO }}>{dados.titulo}</div>
      <div style={{ position: "absolute", left: 40, top: 310, width: 1000, height: 800, borderRadius: 36, overflow: "hidden", border: "10px solid #fff", boxSizing: "border-box" }}>
        <Foto src={c.img!} inteira dur={c.dur} />
        {!revelado && <div style={{ position: "absolute", left: 0, bottom: 0, height: 24, width: `${prog}%`, background: AMARELO }} />}
        {revelado && <div style={{ ...TT, position: "absolute", left: 20, right: 20, bottom: 30, fontSize: c.nome!.length > 11 ? 96 : 124, scale: String(interpolate(s, [0, 1], [0.4, 1])) }}>{c.nome}</div>}
      </div>
      <div style={{ position: "absolute", left: 40, top: 1140, width: 920, display: "grid", gridTemplateColumns: "1fr 1fr", gridTemplateRows: "repeat(4, 98px)", gridAutoFlow: "column", gap: 14 }}>
        {dados.nomes.map((nome, i) => {
          const feito = i + 1 < c.n! || (i + 1 === c.n && revelado);
          return (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: 14, padding: "8px 16px 0", borderRadius: 20, fontFamily: titulo, fontSize: nome.length > 11 ? 38 : 46, textTransform: "uppercase",
              background: feito ? "#fff" : "rgba(255,255,255,.14)", color: feito ? "#0b1220" : "#fff", border: i + 1 === c.n ? `6px solid ${AMARELO}` : "6px solid transparent", whiteSpace: "nowrap", overflow: "hidden" }}>
              <span style={{ color: feito ? "#c2410c" : AMARELO }}>{i + 1}</span>{feito ? nome : "?"}
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

const Fim: React.FC<{ c: CenaT }> = ({ c }) => (
  <AbsoluteFill style={{ justifyContent: "center", padding: 80 }}><div style={{ ...TT, fontSize: 120 }}>{c.cta}</div></AbsoluteFill>
);

export const ShortTeste: React.FC<{ dados: DadosT }> = ({ dados }) => (
  <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 35%, #2b4bb8 0%, #0b1230 80%)" }}>
    <Audio src={staticFile(`musica/${dados.musica}`)} loop volume={0.07} />
    {dados.cenas.map((c, i) => (
      <Sequence key={i} from={c.from} durationInFrames={c.dur}>
        {c.cta ? <Fim c={c} /> : dados.tipo === "vs" ? <Versus c={c} titulo={dados.titulo} /> : <Adivinhe dados={dados} c={c} />}
        <Sequence from={2} layout="none"><Audio src={staticFile(c.audio)} /></Sequence>
        {!c.cta && <Sequence from={c.revela} layout="none"><Audio src={staticFile("sfx/revela.wav")} volume={0.5} /></Sequence>}
      </Sequence>
    ))}
  </AbsoluteFill>
);
