// Formato "bandeiras100" (018 — 100 bandeiras): volta ao mundo em 10 blocos de 10, do fácil ao impossível.
// Bandeira grande em moldura (legível na TV), contagem, revelação com nome + curiosidade, progresso n/100 em 10 segmentos,
// troca de bloco a cada ~2 min e pausa no meio com pedido de inscrição. Apresentadora: bolinha de energia.
// Componente isolado: não depende do Quiz.tsx nem dos outros formatos.
import React, { createContext, useContext } from "react";
import { AbsoluteFill, Img, Sequence, staticFile, useCurrentFrame, useVideoConfig, interpolate, spring } from "remotion";
import { Html5Audio as Audio } from "remotion";
import { loadFont } from "@remotion/google-fonts/LuckiestGuy";
import { loadFont as loadFredoka } from "@remotion/google-fonts/Fredoka";

const { fontFamily: titulo } = loadFont("normal", { weights: ["400"], subsets: ["latin", "latin-ext"] });
const { fontFamily: texto } = loadFredoka("normal", { weights: ["500", "600", "700"], subsets: ["latin", "latin-ext"] });
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const AMARELO = "#FFD23F", AZUL = "#0B2E6B", TINTA = "#0b1530";
const TT = { fontFamily: titulo, textTransform: "uppercase" } as const;

type Pose = "pensando" | "rindo" | "comemorando" | "surpresa" | "dica";
export type CenaB = {
  tipo: "intro" | "bloco" | "meio" | "item" | "outro" | "gancho" | "cta"; from: number; dur: number; audio?: string; fala?: string;
  n?: number; total?: number; bloco?: number; nome?: string; conta?: number; bandeira?: string; pais?: string; curiosidade?: string;
  audioB?: string; falaB?: string; leitura?: number; revela?: number; texto?: string;
};
export type TextosB = { titulo: [string, string]; bloco: string; fale: string; sub: string; blocos: string[]; fim: string };
export type DadosB = { fps: number; total: number; cenas: CenaB[]; textos: TextosB; musica?: string };

type Layout = { vertical: boolean; flag: { cx: number; cy: number; w: number; h: number }; conta: { x: number; y: number }; nomeY: number; cur: { top: number; h: number };
  bola: { x: number; y: number; larg: number } };
const H: Layout = { vertical: false, flag: { cx: 960, cy: 440, w: 860, h: 520 }, conta: { x: 1640, y: 440 }, nomeY: 690, cur: { top: 870, h: 160 }, bola: { x: 200, y: 800, larg: 1150 } };
const V: Layout = { vertical: true, flag: { cx: 540, cy: 620, w: 940, h: 600 }, conta: { x: 540, y: 1080 }, nomeY: 960, cur: { top: 1130, h: 300 }, bola: { x: 540, y: 1660, larg: 1150 } };
const LayoutCtx = createContext<Layout>(H);
const TextosCtx = createContext<TextosB | null>(null);
const useT = () => useContext(TextosCtx)!;
const Em: React.FC<{ arq: string; tam: number; style?: React.CSSProperties }> = ({ arq, tam, style }) => <Img src={staticFile(`emoji/${arq}.svg`)} style={{ width: tam, height: tam, ...style }} />;

// fundo: oceano azul com grade de globo (meridianos girando devagar) e brilho
const Mundo: React.FC = () => {
  const f = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const r = Math.max(width, height) * 0.62, cx = width / 2, cy = height * 0.48;
  const giro = (f * 0.25) % 30;
  return (
    <AbsoluteFill style={{ background: `radial-gradient(circle at 50% 45%, #2f7de1 0%, #1550a8 45%, ${AZUL} 100%)` }}>
      <svg width={width} height={height} style={{ position: "absolute", opacity: 0.16 }}>
        <circle cx={cx} cy={cy} r={r} fill="none" stroke="#fff" strokeWidth={3} />
        {[-60, -30, 0, 30, 60].map((lat) => (
          <ellipse key={lat} cx={cx} cy={cy + (r * lat) / 90} rx={r * Math.cos((lat * Math.PI) / 180)} ry={r * 0.12 * Math.cos((lat * Math.PI) / 180)} fill="none" stroke="#fff" strokeWidth={2} />
        ))}
        {Array.from({ length: 6 }, (_, i) => {
          const ang = ((i * 30 + giro) * Math.PI) / 180;
          return <ellipse key={i} cx={cx} cy={cy} rx={Math.abs(r * Math.cos(ang))} ry={r} fill="none" stroke="#fff" strokeWidth={2} />;
        })}
      </svg>
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 50%, transparent 55%, rgba(0,0,20,.45) 100%)" }} />
    </AbsoluteFill>
  );
};

const Bolinha: React.FC<{ pose: Pose; trocaEm: number; falando: boolean; pos?: Layout["bola"] }> = ({ pose, trocaEm, falando, pos }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const ctx = useContext(LayoutCtx);
  const L = pos ?? ctx.bola;
  const pop = spring({ frame: f - trocaEm, fps, config: { damping: 9, stiffness: 170 } });
  const alt = L.larg * (572 / 1024);
  const s = interpolate(pop, [0, 1], [0.85, 1]) * (falando ? 1 + 0.015 * Math.sin(f / 2.6) : 1);
  return <Img src={staticFile(`mascote/bolinha/${pose}.png`)} style={{ position: "absolute", width: L.larg, height: alt, left: L.x - L.larg / 2, top: L.y - alt / 2,
    transform: `translateY(${Math.sin(f / 14) * 12}px) rotate(${falando ? Math.sin(f / 4) * 2 : 0}deg) scale(${s})`, filter: "drop-shadow(0 0 24px rgba(140,210,255,.5))" }} />;
};

const Topo: React.FC<{ c: CenaB }> = ({ c }) => {
  const L = useContext(LayoutCtx);
  const T = useT();
  const longo = c.total === 100;
  return (
    <div style={{ position: "absolute", top: L.vertical ? 120 : 34, left: 0, right: 0, display: "flex", flexDirection: "column", alignItems: "center", gap: 12 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 18, ...TT, fontSize: L.vertical ? 42 : 40, color: "#fff", whiteSpace: "nowrap",
        background: "rgba(5,15,45,.7)", padding: "10px 24px 4px", borderRadius: 20, border: `3px solid ${AMARELO}` }}>
        <span style={{ color: AMARELO }}>{T.titulo[0]} {T.titulo[1]}</span>
        {longo && !L.vertical && <span>{T.bloco} {c.bloco}: {T.blocos[c.bloco! - 1]}</span>}
        <span style={{ paddingLeft: 18, borderLeft: "2px solid rgba(255,255,255,.3)" }}>{c.n}<span style={{ color: "#9fc1ff" }}>/{c.total}</span></span>
      </div>
      {longo && (
        <div style={{ display: "flex", gap: 8 }}>{Array.from({ length: 10 }, (_, i) => {
          const feito = Math.min(10, Math.max(0, c.n! - i * 10));
          return <div key={i} style={{ width: L.vertical ? 84 : 120, height: 14, borderRadius: 7, background: "rgba(255,255,255,.2)", overflow: "hidden" }}>
            <div style={{ width: `${feito * 10}%`, height: "100%", background: i < 5 ? AMARELO : "#ff7a45" }} /></div>;
        })}</div>
      )}
    </div>
  );
};

const Item: React.FC<{ c: CenaB }> = ({ c }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const L = useContext(LayoutCtx);
  const T = useT();
  const revelado = f >= c.revela!, contando = f >= c.leitura! && !revelado;
  const entra = spring({ frame: f, fps, config: { damping: 12, stiffness: 150 } });
  const s = spring({ frame: f - c.revela!, fps, config: { damping: 9, stiffness: 200 } });
  const restante = Math.max(0, Math.ceil((c.revela! - f) / fps));
  const prog = interpolate(f, [c.leitura!, c.revela!], [1, 0], clamp);
  const cur = interpolate(f, [c.revela! + fps * 0.9, c.revela! + fps * 1.5], [0, 1], clamp);
  const fl = L.flag;
  const pose: Pose = revelado ? (c.n! % 3 === 0 ? "comemorando" : "rindo") : "pensando";
  const nomeLen = c.pais!.length;
  return (
    <AbsoluteFill>
      <Topo c={c} />
      {/* bandeira em moldura */}
      <div style={{ position: "absolute", left: fl.cx - fl.w / 2, top: fl.cy - fl.h / 2, width: fl.w, height: fl.h, display: "flex", alignItems: "center", justifyContent: "center",
        scale: String(interpolate(entra, [0, 1], [0.7, 1]) * (revelado ? interpolate(s, [0, 1], [1, L.vertical ? 0.9 : 0.94]) : 1)), opacity: entra,
        translate: revelado && !L.vertical ? `0 ${-40 * s}px` : undefined }}>
        <Img src={staticFile(c.bandeira!)} style={{ maxWidth: fl.w - 36, maxHeight: fl.h - 36, border: "18px solid #fff", borderRadius: 16,
          boxShadow: "0 24px 50px rgba(0,0,30,.55)", background: "#fff", rotate: `${Math.sin(f / 30) * 0.6}deg` }} />
      </div>
      {contando && (
        <div style={{ position: "absolute", left: L.conta.x - 120, top: L.conta.y - 120, width: 240, display: "flex", flexDirection: "column", alignItems: "center", gap: 10 }}>
          <div style={{ width: 210, height: 210, borderRadius: "50%", background: `conic-gradient(${AMARELO} ${prog * 360}deg, rgba(255,255,255,.18) 0)`, display: "flex", alignItems: "center", justifyContent: "center",
            scale: String(1 + 0.05 * Math.sin(f / 3)) }}>
            <div style={{ width: 166, height: 166, borderRadius: "50%", background: TINTA, display: "flex", alignItems: "center", justifyContent: "center", ...TT, fontSize: 104, color: "#fff", paddingTop: 10 }}>{restante}</div>
          </div>
          {L.vertical && <div style={{ ...TT, fontSize: 48, color: AMARELO, whiteSpace: "nowrap" }}>{T.fale}</div>}
        </div>
      )}
      {revelado && (
        <>
          <div style={{ position: "absolute", left: 0, right: 0, top: L.nomeY, textAlign: "center", ...TT, fontSize: (nomeLen > 22 ? 82 : nomeLen > 14 ? 100 : 124) * (L.vertical ? 0.9 : 1),
            color: AMARELO, WebkitTextStroke: "8px #061334", paintOrder: "stroke fill", textShadow: "0 10px 0 rgba(0,0,0,.35)", scale: String(interpolate(s, [0, 1], [0.3, 1])) }}>{c.pais}</div>
          <div style={{ position: "absolute", left: L.vertical ? 50 : 420, right: L.vertical ? 50 : 60, top: L.cur.top, minHeight: L.cur.h, display: "flex", alignItems: "center", gap: 18,
            padding: "16px 30px", borderRadius: 26, background: "rgba(255,250,235,.96)", boxShadow: "0 14px 30px rgba(0,0,0,.35)", opacity: cur, translate: `0 ${(1 - cur) * 30}px` }}>
            <Em arq="1f4a1" tam={L.vertical ? 70 : 60} />
            <span style={{ fontFamily: texto, fontWeight: 600, fontSize: L.vertical ? 50 : (c.curiosidade!.length > 90 ? 40 : 46), lineHeight: 1.2, color: TINTA }}>{c.curiosidade}</span>
          </div>
        </>
      )}
      <Bolinha pose={pose} trocaEm={revelado ? c.revela! : 0} falando={revelado && f > c.revela! + 8 && f < c.dur - fps} />
      <Audio src={staticFile("sfx/whoosh.wav")} volume={0.45} />
      <Sequence from={c.leitura!} durationInFrames={c.conta! * fps} layout="none"><Audio src={staticFile(`sfx/contagem-${c.conta}.wav`)} volume={0.7} /></Sequence>
      <Sequence from={c.revela!} layout="none"><Audio src={staticFile("sfx/revela.wav")} volume={0.65} /></Sequence>
      <Sequence from={c.revela! + 8} layout="none"><Audio src={staticFile(c.audioB!)} /></Sequence>
    </AbsoluteFill>
  );
};

const Painel: React.FC<{ c: CenaB }> = ({ c }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const T = useT();
  const L = useContext(LayoutCtx);
  const s = spring({ frame: f - 2, fps, config: { damping: 12, stiffness: 140 } });
  const pulsa = 1 + 0.03 * Math.sin(f / 5);
  const Inscrever = () => (
    <div style={{ display: "flex", alignItems: "center", gap: 14, ...TT, fontSize: 52, color: "#fff", background: "#e00", padding: "14px 34px 6px", borderRadius: 18, scale: String(pulsa), boxShadow: "0 8px 0 #8a0000" }}>
      <Em arq="1f514" tam={54} />{T.sub}</div>
  );
  let conteudo: React.ReactNode;
  if (c.tipo === "bloco") {
    conteudo = (<>
      <span style={{ ...TT, fontSize: 60, color: AMARELO }}>{T.bloco} {c.bloco}/10</span>
      <span style={{ ...TT, fontSize: L.vertical ? 104 : 130, lineHeight: 1, color: "#fff", WebkitTextStroke: "6px #061334", paintOrder: "stroke fill" }}>{c.nome}</span>
      <span style={{ ...TT, fontSize: 52, color: "#fff" }}>⏱ {c.conta}s</span>
    </>);
  } else if (c.tipo === "meio") {
    conteudo = (<>
      <span style={{ ...TT, fontSize: 110, color: AMARELO, WebkitTextStroke: "6px #061334", paintOrder: "stroke fill" }}>{c.n ?? 50}/100</span>
      <Inscrever />
    </>);
  } else if (c.tipo === "outro" || c.tipo === "cta") {
    conteudo = (<>
      <Em arq="1f3c6" tam={170} />
      <span style={{ ...TT, fontSize: L.vertical ? 88 : 100, lineHeight: 1.05, color: "#fff", WebkitTextStroke: "6px #061334", paintOrder: "stroke fill" }}>{c.tipo === "cta" ? c.texto : T.fim}</span>
      <Inscrever />
    </>);
  } else if (c.tipo === "gancho") {
    conteudo = <span style={{ ...TT, fontSize: 112, lineHeight: 1.05, color: AMARELO, WebkitTextStroke: "7px #061334", paintOrder: "stroke fill", scale: String(pulsa) }}>{c.texto}</span>;
  } else {
    conteudo = (<>
      <Em arq="1f30d" tam={180} style={{ rotate: `${f}deg` }} />
      <span style={{ ...TT, fontSize: L.vertical ? 200 : 230, lineHeight: 0.9, color: AMARELO, WebkitTextStroke: "9px #061334", paintOrder: "stroke fill" }}>{T.titulo[0]}</span>
      <span style={{ ...TT, fontSize: L.vertical ? 120 : 140, lineHeight: 0.9, color: "#fff", WebkitTextStroke: "7px #061334", paintOrder: "stroke fill" }}>{T.titulo[1]}</span>
    </>);
  }
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", left: L.vertical ? 40 : 360, right: L.vertical ? 40 : 60, top: L.vertical ? 300 : 120, bottom: L.vertical ? 560 : 160, display: "flex", flexDirection: "column",
        alignItems: "center", justifyContent: "center", gap: 26, textAlign: "center", scale: String(interpolate(s, [0, 1], [0.8, 1])), opacity: Math.min(1, s * 1.5) }}>{conteudo}</div>
      <Bolinha pose={c.tipo === "gancho" ? "surpresa" : c.tipo === "intro" ? "rindo" : "comemorando"} trocaEm={0} falando={f < c.dur - fps} />
      {c.tipo === "bloco" && <><Audio src={staticFile("sfx/whoosh.wav")} volume={0.8} /><Sequence from={4} layout="none"><Audio src={staticFile("sfx/nivel.wav")} volume={0.55} /></Sequence></>}
      <Sequence from={c.tipo === "bloco" ? 10 : 3} layout="none"><Audio src={staticFile(c.audio!)} /></Sequence>
    </AbsoluteFill>
  );
};

const Base: React.FC<{ dados: DadosB; layout: Layout }> = ({ dados, layout }) => (
  <LayoutCtx.Provider value={layout}>
    <TextosCtx.Provider value={dados.textos}>
      <AbsoluteFill>
        <Audio src={staticFile(`musica/${dados.musica ?? "fun-vibe.mp3"}`)} loop volume={0.07} />
        <Mundo />
        {dados.cenas.map((c, i) => (
          <Sequence key={i} from={c.from} durationInFrames={c.dur}>{c.tipo === "item" ? <Item c={c} /> : <Painel c={c} />}</Sequence>
        ))}
      </AbsoluteFill>
    </TextosCtx.Provider>
  </LayoutCtx.Provider>
);
export const Bandeiras100: React.FC<{ dados: DadosB }> = ({ dados }) => <Base dados={dados} layout={H} />;
export const Bandeiras100Short: React.FC<{ dados: DadosB }> = ({ dados }) => <Base dados={dados} layout={V} />;

// Miniatura: 3 bandeiras em leque + bolinha surpresa + pergunta curta
export const Bandeiras100Thumb: React.FC<{ selo: string; linha1: string; linha2: string; pergunta: string; bandeiras: string[] }> = ({ selo, linha1, linha2, pergunta, bandeiras }) => (
  <AbsoluteFill style={{ width: 1920, height: 1080, scale: String(1280 / 1920), transformOrigin: "0 0", overflow: "hidden" }}>
    <LayoutCtx.Provider value={H}>
      <Mundo />
      {bandeiras.map((b, i) => (
        <Img key={b} src={staticFile(b)} style={{ position: "absolute", left: 980 + i * 150, top: 120 + i * 120, width: 560, border: "16px solid #fff", borderRadius: 14,
          boxShadow: "0 20px 40px rgba(0,0,30,.55)", rotate: `${-12 + i * 12}deg` }} />
      ))}
      <Bolinha pose="surpresa" trocaEm={-100} falando={false} pos={{ x: 1500, y: 840, larg: 1300 }} />
      <div style={{ position: "absolute", left: 60, top: 50, ...TT, fontSize: 82, color: "#111", background: AMARELO, padding: "14px 32px 4px", borderRadius: 22, rotate: "-4deg", boxShadow: "0 10px 0 #a16207" }}>{selo}</div>
      <div style={{ position: "absolute", left: 60, top: 270, ...TT, lineHeight: 0.92, WebkitTextStroke: "10px #061334", paintOrder: "stroke fill", textShadow: "0 14px 0 rgba(0,0,0,.4)" }}>
        <div style={{ fontSize: 300, color: AMARELO }}>{linha1}</div>
        <div style={{ fontSize: 170, color: "#fff" }}>{linha2}</div>
      </div>
      <div style={{ position: "absolute", left: 70, bottom: 60, display: "flex", alignItems: "center", gap: 16, ...TT, fontSize: 70, color: "#fff", WebkitTextStroke: "6px #061334", paintOrder: "stroke fill" }}>
        <Em arq="1f6a9" tam={90} />{pergunta}
      </div>
    </LayoutCtx.Provider>
  </AbsoluteFill>
);
