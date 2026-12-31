// Formato "acheemoji" (025 Ache o emoji…): grade densa de emojis DIFERENTES (estilo "Onde está o Wally") com UM emoji-alvo no topo
// ("ACHE: 🦒"). Contagem regressiva para procurar; na revelação um holofote circula o alvo e a narradora conta uma curiosidade.
// 4 níveis (grade e tempo crescem), n/total na tela, placar parcial com a bolinha a cada 4 desafios, pedido de inscrição cedo/meio/fim.
// Só texto, emoji (Twemoji) e a nossa bolinha. Diferente do 010 (grade de emojis IGUAIS com um intruso).
import React, { createContext, useContext } from "react";
import { AbsoluteFill, Img, Sequence, staticFile, useCurrentFrame, useVideoConfig, interpolate, spring } from "remotion";
import { Html5Audio as Audio } from "remotion";
import { loadFont } from "@remotion/google-fonts/LuckiestGuy";
import { loadFont as loadFredoka } from "@remotion/google-fonts/Fredoka";

const { fontFamily: titulo } = loadFont("normal", { weights: ["400"], subsets: ["latin", "latin-ext"] });
const { fontFamily: texto } = loadFredoka("normal", { weights: ["500", "600", "700"], subsets: ["latin", "latin-ext"] });
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const AMARELO = "#FFD23F", VERMELHO = "#E11D2A", TINTA = "#0b1530", CREME = "#fff6e0";
const COR_NIVEL = ["#22C55E", "#FFD23F", "#FB923C", "#EF4444"];
const TT = { fontFamily: titulo, textTransform: "uppercase" } as const;
const CONTORNO = { WebkitTextStroke: "7px #061334", paintOrder: "stroke fill" } as const;

type Pose = "pensando" | "rindo" | "comemorando" | "surpresa" | "dica";
// [arquivo do emoji, desvio x, desvio y (frações da célula), rotação (graus), escala]
export type CelulaA = [string, number, number, number, number];
export type GradeA = { cols: number; rows: number; cells: CelulaA[]; alvo: number };
export type CenaA = {
  tipo: "intro" | "nivel" | "placar" | "meio" | "item" | "outro" | "gancho" | "cta"; from: number; dur: number; audio?: string; fala?: string;
  n?: number; total?: number; nivel?: number; nome?: string; conta?: number; emoji?: string; resposta?: string; curiosidade?: string;
  audioB?: string; falaB?: string; leitura?: number; revela?: number; texto?: string; lang?: string; grade?: GradeA; gancho?: string;
};
export type TextosA = { titulo: [string, string]; nivel: string; ache: string; placar: string; quantos: string; fale: string; sub: string; fim: string; niveis: string[]; emojiIntro: string };
export type DadosA = { fps: number; total: number; cenas: CenaA[]; textos: TextosA; musica?: string; cor?: [string, string] };

type Ret = { x: number; y: number; w: number; h: number };
type Layout = { vertical: boolean; card: Ret; strip: Ret; bola: { x: number; y: number; larg: number }; bolaPainel: { x: number; y: number; larg: number } };
const H: Layout = { vertical: false, card: { x: 40, y: 160, w: 1840, h: 735 }, strip: { x: 350, y: 912, w: 1530, h: 158 },
  bola: { x: 185, y: 990, larg: 330 }, bolaPainel: { x: 200, y: 800, larg: 1150 } };
const V: Layout = { vertical: true, card: { x: 30, y: 470, w: 1020, h: 1050 }, strip: { x: 40, y: 1545, w: 1000, h: 335 },
  bola: { x: 540, y: 1715, larg: 640 }, bolaPainel: { x: 540, y: 1660, larg: 1150 } };
const LayoutCtx = createContext<Layout>(H);
const TextosCtx = createContext<TextosA | null>(null);
const CorCtx = createContext<[string, string]>(["#0a2a5e", "#1e6fd0"]);
const useT = () => useContext(TextosCtx)!;
const Em: React.FC<{ arq: string; tam: number; style?: React.CSSProperties }> = ({ arq, tam, style }) => <Img src={staticFile(arq.includes("/") ? arq : `emoji/${arq}.svg`)} style={{ width: tam, height: tam, ...style }} />;

// fundo: raios girando devagar + retícula de pontos
const Fundo: React.FC = () => {
  const f = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const [c1, c2] = useContext(CorCtx);
  return (
    <AbsoluteFill style={{ background: `radial-gradient(circle at 50% 42%, ${c2} 0%, ${c1} 85%)` }}>
      <AbsoluteFill style={{ background: `repeating-conic-gradient(from ${f * 0.15}deg at 50% 42%, rgba(255,255,255,.07) 0deg 8deg, transparent 8deg 20deg)` }} />
      <AbsoluteFill style={{ backgroundImage: "radial-gradient(rgba(255,255,255,.10) 22%, transparent 24%)", backgroundSize: `${Math.round(width / 64)}px ${Math.round(width / 64)}px`, opacity: 0.6,
        maskImage: "radial-gradient(ellipse at 50% 50%, transparent 35%, #000 100%)" }} />
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 50%, transparent 55%, rgba(0,0,10,.5) 100%)", width, height }} />
    </AbsoluteFill>
  );
};

const Bolinha: React.FC<{ pose: Pose; trocaEm: number; falando: boolean; pos: { x: number; y: number; larg: number } }> = ({ pose, trocaEm, falando, pos }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame: f - trocaEm, fps, config: { damping: 9, stiffness: 170 } });
  const alt = pos.larg * (572 / 1024);
  const s = interpolate(pop, [0, 1], [0.85, 1]) * (falando ? 1 + 0.015 * Math.sin(f / 2.6) : 1);
  return <Img src={staticFile(`mascote/bolinha/${pose}.png`)} style={{ position: "absolute", width: pos.larg, height: alt, left: pos.x - pos.larg / 2, top: pos.y - alt / 2,
    transform: `translateY(${Math.sin(f / 14) * 8}px) rotate(${falando ? Math.sin(f / 4) * 2 : 0}deg) scale(${s})`, filter: "drop-shadow(0 0 24px rgba(140,210,255,.5))" }} />;
};

// Geometria da grade dentro do cartão: células mais largas que altas (como na tela de TV), emoji quase do tamanho da altura da célula
function geometria(g: GradeA, card: Ret) {
  const pad = 14, gw = card.w - 2 * pad, gh = card.h - 2 * pad;
  const cellH = gh / (g.rows + 0.3), cellW = Math.min(gw / (g.cols + 0.2), cellH * 1.5);
  const x0 = pad + (gw - cellW * g.cols) / 2, y0 = pad + 0.15 * cellH + (gh - cellH * (g.rows + 0.3)) / 2;
  const tam = Math.min(cellW * 0.78, cellH * 0.88);
  const centro = (i: number) => {
    const [, dx0, dy0, , esc] = g.cells[i];
    // limita o desvio para o emoji não sair da própria célula (evita encostar no vizinho nas grades densas)
    const lim = (d: number, cel: number) => { const m = Math.max(0, (cel * 0.98 - tam * esc) / 2 / cel); return Math.max(-m, Math.min(m, d)); };
    const dx = lim(dx0, cellW), dy = lim(dy0, cellH);
    return { x: x0 + ((i % g.cols) + 0.5 + dx) * cellW, y: y0 + (Math.floor(i / g.cols) + 0.5 + dy) * cellH };
  };
  return { cellW, cellH, tam, centro };
}

// A grade: cartão claro com todos os emojis diferentes. Na revelação: holofote encolhe até o alvo, que cresce com um anel vermelho.
export const Grade: React.FC<{ g: GradeA; card: Ret; revelaEm?: number; frame?: number }> = ({ g, card, revelaEm, frame }) => {
  const fAtual = useCurrentFrame();
  const f = frame ?? fAtual;
  const { fps } = useVideoConfig();
  const { tam, centro } = geometria(g, card);
  const revelado = revelaEm !== undefined && f >= revelaEm;
  const s = revelaEm !== undefined ? spring({ frame: f - revelaEm, fps, config: { damping: 11, stiffness: 120 } }) : 0;
  const t = centro(g.alvo);
  const raioFinal = tam * 0.74;
  const furo = interpolate(s, [0, 1], [1500, raioFinal], clamp);
  const celula = (i: number, extra?: React.CSSProperties) => {
    const [arq, , , rot, esc] = g.cells[i];
    const c = centro(i);
    const entra = interpolate(f, [i * 0.12, i * 0.12 + 9], [0, 1], clamp);
    return <Img key={i} src={staticFile(arq)} style={{ position: "absolute", left: c.x - tam / 2, top: c.y - tam / 2, width: tam, height: tam,
      transform: `rotate(${rot}deg) scale(${esc * (0.4 + 0.6 * entra)})`, opacity: entra, ...extra }} />;
  };
  return (
    <div style={{ position: "absolute", left: card.x, top: card.y, width: card.w, height: card.h, borderRadius: 38, overflow: "hidden", background: CREME,
      boxShadow: "0 14px 0 rgba(0,0,0,.28), 0 24px 50px rgba(0,0,0,.4)", border: "6px solid #fff" }}>
      {g.cells.map((_, i) => (i === g.alvo ? null : celula(i)))}
      {revelado && <div style={{ position: "absolute", inset: 0, background: `radial-gradient(circle at ${t.x}px ${t.y}px, transparent ${furo}px, rgba(4,10,40,.86) ${furo + 8}px)` }} />}
      {celula(g.alvo, revelado ? { transform: `rotate(${Math.sin(f / 5) * 6 * (1 - s)}deg) scale(${interpolate(s, [0, 1], [1, 1.25])})`, filter: "drop-shadow(0 10px 18px rgba(0,0,0,.5))" } : undefined)}
      {revelado && (
        <div style={{ position: "absolute", left: t.x - raioFinal * 1.02, top: t.y - raioFinal * 1.02, width: raioFinal * 2.04, height: raioFinal * 2.04, borderRadius: "50%",
          border: `${Math.max(10, tam * 0.07)}px solid ${VERMELHO}`, boxShadow: `0 0 0 4px #fff, 0 0 40px 8px rgba(255,60,60,.8)`, opacity: Math.min(1, s * 2),
          scale: String(interpolate(s, [0, 1], [1.8, 1]) * (1 + 0.03 * Math.sin((f - (revelaEm ?? 0)) / 3))) }} />
      )}
    </div>
  );
};

const Relogio: React.FC<{ restante: number; prog: number; tam: number; f: number }> = ({ restante, prog, tam, f }) => (
  <div style={{ width: tam, height: tam, borderRadius: "50%", background: `conic-gradient(${AMARELO} ${prog * 360}deg, rgba(255,255,255,.2) 0)`, display: "flex", alignItems: "center", justifyContent: "center",
    scale: String(1 + 0.04 * Math.sin(f / 3)), flex: "none" }}>
    <div style={{ width: tam * 0.8, height: tam * 0.8, borderRadius: "50%", background: TINTA, display: "flex", alignItems: "center", justifyContent: "center", ...TT, fontSize: tam * 0.54, color: "#fff", paddingTop: tam * 0.05 }}>{restante}</div>
  </div>
);

const ChipNivel: React.FC<{ c: CenaA; vertical: boolean }> = ({ c, vertical }) => {
  const T = useT();
  const cor = COR_NIVEL[(c.nivel ?? 1) - 1];
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 16, ...TT, fontSize: vertical ? 44 : 40, whiteSpace: "nowrap", color: "#fff" }}>
      <span style={{ background: cor, color: "#111", padding: "8px 22px 2px", borderRadius: 16, boxShadow: "0 5px 0 rgba(0,0,0,.35)" }}>{T.nivel} {c.nivel}: {T.niveis[(c.nivel ?? 1) - 1]}</span>
      <span style={{ background: "rgba(5,10,35,.78)", padding: "8px 22px 2px", borderRadius: 16, border: `3px solid ${AMARELO}` }}>{c.n}<span style={{ color: "#ffd9a0" }}>/{c.total}</span></span>
    </div>
  );
};

const Item: React.FC<{ c: CenaA }> = ({ c }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const L = useContext(LayoutCtx);
  const T = useT();
  const revelado = f >= c.revela!, contando = f >= c.leitura! && !revelado;
  const s = spring({ frame: f - c.revela!, fps, config: { damping: 9, stiffness: 200 } });
  const restante = Math.max(0, Math.ceil((c.revela! - f) / fps));
  const prog = interpolate(f, [c.leitura!, c.revela!], [1, 0], clamp);
  const cur = interpolate(f, [c.revela! + fps * 0.5, c.revela! + fps * 1.1], [0, 1], clamp);
  const pose: Pose = revelado ? (c.n! % 3 === 0 ? "comemorando" : "rindo") : "pensando";
  const alvoTam = L.vertical ? 150 : 120;
  const alvo = (
    <div style={{ display: "flex", alignItems: "center", gap: L.vertical ? 22 : 26 }}>
      {revelado ? (
        <>
          <Em arq={c.emoji!} tam={alvoTam} style={{ scale: String(interpolate(s, [0, 1], [1.4, 1])) }} />
          <span style={{ ...TT, fontSize: L.vertical ? 104 : 96, color: AMARELO, ...CONTORNO, scale: String(interpolate(s, [0, 1], [0.5, 1])) }}>{c.resposta}!</span>
        </>
      ) : (
        <>
          <span style={{ ...TT, fontSize: L.vertical ? 120 : 104, color: "#fff", ...CONTORNO }}>{T.ache}</span>
          <div style={{ width: alvoTam + 40, height: alvoTam + 24, borderRadius: 28, background: CREME, border: `6px solid ${AMARELO}`, display: "flex", alignItems: "center", justifyContent: "center",
            boxShadow: "0 8px 0 rgba(0,0,0,.35)", scale: String(1 + 0.04 * Math.sin(f / 6)) }}>
            <Em arq={c.emoji!} tam={alvoTam} />
          </div>
        </>
      )}
    </div>
  );
  const relogio = contando ? <Relogio restante={restante} prog={prog} tam={L.vertical ? 170 : 124} f={f} /> : <div style={{ width: L.vertical ? 170 : 124, flex: "none" }} />;
  return (
    <AbsoluteFill>
      {/* topo */}
      {L.vertical ? (
        <>
          <div style={{ position: "absolute", top: 40, left: 40, right: 40, textAlign: "center", ...TT, fontSize: 60, lineHeight: 1.05, color: AMARELO, ...CONTORNO }}>{c.gancho}</div>
          <div style={{ position: "absolute", top: 205, left: 0, right: 0, display: "flex", justifyContent: "center" }}><ChipNivel c={c} vertical /></div>
          <div style={{ position: "absolute", top: 275, left: 30, right: 30, height: 190, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 20px" }}>{alvo}{relogio}</div>
        </>
      ) : (
        <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 150, background: "linear-gradient(rgba(3,8,30,.88), rgba(3,8,30,.62))", display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 40px",
          borderBottom: "5px solid rgba(255,255,255,.25)" }}>
          <div style={{ width: 560, flex: "none" }}><ChipNivel c={c} vertical={false} /></div>
          {alvo}
          <div style={{ width: 560, flex: "none", display: "flex", justifyContent: "flex-end" }}>{relogio}</div>
        </div>
      )}
      <Grade g={c.grade!} card={L.card} revelaEm={c.revela} />
      {/* faixa de baixo: dica durante a busca, curiosidade na revelação */}
      {contando || !revelado ? (
        <div style={{ position: "absolute", left: L.strip.x, top: L.strip.y, width: L.strip.w, height: L.vertical ? 150 : L.strip.h, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 14,
          borderRadius: 28, background: "rgba(5,10,35,.72)", border: `4px solid ${AMARELO}`, ...TT, fontSize: L.vertical ? 56 : 60, color: AMARELO, textAlign: "center", lineHeight: 1 }}>
          <span>{T.fale}</span>
          <div style={{ width: "78%", height: 14, borderRadius: 7, background: "rgba(255,255,255,.2)", overflow: "hidden" }}><div style={{ width: `${prog * 100}%`, height: "100%", background: AMARELO }} /></div>
        </div>
      ) : (
        <div style={{ position: "absolute", left: L.strip.x, top: L.strip.y, width: L.strip.w, height: L.strip.h, display: "flex", alignItems: "center", gap: 20, boxSizing: "border-box",
          padding: "14px 30px", borderRadius: 28, background: "rgba(255,250,235,.97)", boxShadow: "0 14px 30px rgba(0,0,0,.35)", opacity: cur, translate: `0 ${(1 - cur) * 30}px` }}>
          <Em arq="1f4a1" tam={L.vertical ? 84 : 66} />
          <span style={{ fontFamily: texto, fontWeight: 600, fontSize: L.vertical ? (c.curiosidade!.length > 80 ? 52 : 58) : (c.curiosidade!.length > 85 ? 42 : 48), lineHeight: 1.18, color: TINTA }}>{c.curiosidade}</span>
        </div>
      )}
      {!(L.vertical && revelado) && <Bolinha pose={pose} trocaEm={revelado ? c.revela! : 0} falando={revelado && f > c.revela! + 8 && f < c.dur - fps} pos={L.vertical ? { x: 540, y: 1790, larg: 400 } : L.bola} />}
      <Audio src={staticFile("sfx/whoosh.wav")} volume={0.35} />
      <Sequence from={c.leitura!} durationInFrames={c.conta! * fps} layout="none"><Audio src={staticFile(`sfx/contagem-${c.conta}.wav`)} volume={0.7} /></Sequence>
      <Sequence from={c.revela!} layout="none"><Audio src={staticFile("sfx/revela.wav")} volume={0.65} /></Sequence>
      <Sequence from={c.revela! + 8} layout="none"><Audio src={staticFile(c.audioB!)} /></Sequence>
    </AbsoluteFill>
  );
};

const Painel: React.FC<{ c: CenaA }> = ({ c }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const T = useT();
  const L = useContext(LayoutCtx);
  const s = spring({ frame: f - 2, fps, config: { damping: 12, stiffness: 140 } });
  const pulsa = 1 + 0.03 * Math.sin(f / 5);
  const Inscrever = () => (
    <div style={{ display: "flex", alignItems: "center", gap: 14, ...TT, fontSize: 56, color: "#fff", background: "#e00", padding: "14px 34px 6px", borderRadius: 18, scale: String(pulsa), boxShadow: "0 8px 0 #8a0000" }}>
      <Em arq="1f514" tam={58} />{T.sub}</div>
  );
  const Barra = () => (
    <div style={{ width: L.vertical ? 880 : 1100, height: 30, borderRadius: 15, background: "rgba(255,255,255,.22)", overflow: "hidden", border: "3px solid rgba(255,255,255,.5)" }}>
      <div style={{ width: `${(c.n! / c.total!) * 100}%`, height: "100%", background: `linear-gradient(90deg, ${COR_NIVEL.join(",")})` }} /></div>
  );
  let conteudo: React.ReactNode;
  if (c.tipo === "nivel") {
    const cor = COR_NIVEL[c.nivel! - 1];
    conteudo = (<>
      <span style={{ ...TT, fontSize: 64, color: "#fff" }}>{T.nivel} {c.nivel}/4</span>
      <span style={{ ...TT, fontSize: L.vertical ? 130 : 170, lineHeight: 1, color: cor, ...CONTORNO, WebkitTextStroke: "9px #061334", scale: String(pulsa) }}>{c.nome}</span>
      <div style={{ display: "flex", gap: 10 }}>{[0, 1, 2, 3].map((i) => <div key={i} style={{ width: L.vertical ? 110 : 120, height: 32, borderRadius: 9, background: i < c.nivel! && f >= 8 + i * 3 ? COR_NIVEL[i] : "rgba(255,255,255,.2)",
        boxShadow: i < c.nivel! ? `0 0 16px ${COR_NIVEL[i]}` : undefined }} />)}</div>
      <span style={{ ...TT, fontSize: 60, color: "#fff" }}>⏱ {c.conta}s</span>
    </>);
  } else if (c.tipo === "placar") {
    conteudo = (<>
      <span style={{ ...TT, fontSize: 70, color: "#fff", ...CONTORNO }}>{T.placar}</span>
      <span style={{ ...TT, fontSize: L.vertical ? 190 : 230, lineHeight: 1, color: AMARELO, WebkitTextStroke: "10px #061334", paintOrder: "stroke fill", scale: String(pulsa) }}>{c.n}<span style={{ fontSize: "0.55em", color: "#ffd9a0" }}>/{c.total}</span></span>
      <Barra />
      <span style={{ ...TT, fontSize: L.vertical ? 84 : 88, lineHeight: 1.05, color: "#fff", ...CONTORNO }}>{T.quantos}</span>
    </>);
  } else if (c.tipo === "meio") {
    conteudo = (<>
      <span style={{ ...TT, fontSize: 120, color: AMARELO, WebkitTextStroke: "7px #061334", paintOrder: "stroke fill" }}>{c.n}/{c.total}</span>
      <Barra />
      <span style={{ ...TT, fontSize: 76, color: "#fff", ...CONTORNO }}>{T.quantos}</span>
      <Inscrever />
    </>);
  } else if (c.tipo === "outro" || c.tipo === "cta") {
    conteudo = (<>
      <Em arq="1f3c6" tam={170} />
      <span style={{ ...TT, fontSize: L.vertical ? 88 : 100, lineHeight: 1.05, color: "#fff", ...CONTORNO }}>{c.tipo === "cta" ? c.texto : T.fim}</span>
      <Inscrever />
    </>);
  } else if (c.tipo === "gancho") {
    conteudo = <span style={{ ...TT, fontSize: 112, lineHeight: 1.05, color: AMARELO, WebkitTextStroke: "7px #061334", paintOrder: "stroke fill", scale: String(pulsa) }}>{c.texto}</span>;
  } else {
    conteudo = (<>
      <Em arq={T.emojiIntro} tam={190} style={{ rotate: `${Math.sin(f / 8) * 10}deg` }} />
      <span style={{ ...TT, fontSize: L.vertical ? 150 : 210, lineHeight: 0.9, color: AMARELO, WebkitTextStroke: "9px #061334", paintOrder: "stroke fill" }}>{T.titulo[0]}</span>
      <span style={{ ...TT, fontSize: L.vertical ? 140 : 190, lineHeight: 0.9, color: "#fff", WebkitTextStroke: "8px #061334", paintOrder: "stroke fill" }}>{T.titulo[1]}</span>
    </>);
  }
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", left: L.vertical ? 40 : 360, right: L.vertical ? 40 : 60, top: L.vertical ? 300 : 90, bottom: L.vertical ? 560 : 130, display: "flex", flexDirection: "column",
        alignItems: "center", justifyContent: "center", gap: 28, textAlign: "center", scale: String(interpolate(s, [0, 1], [0.8, 1])), opacity: Math.min(1, s * 1.5) }}>{conteudo}</div>
      <Bolinha pose={c.tipo === "gancho" ? "surpresa" : c.tipo === "intro" ? "rindo" : c.tipo === "placar" ? "pensando" : "comemorando"} trocaEm={0} falando={f < c.dur - fps} pos={L.bolaPainel} />
      {c.tipo === "nivel" && <><Audio src={staticFile("sfx/whoosh.wav")} volume={0.8} /><Sequence from={4} layout="none"><Audio src={staticFile("sfx/nivel.wav")} volume={0.55} /></Sequence></>}
      {c.tipo === "placar" && <Audio src={staticFile("sfx/nivel.wav")} volume={0.4} />}
      <Sequence from={6} layout="none"><Audio src={staticFile(c.audio!)} /></Sequence>
    </AbsoluteFill>
  );
};

const Base: React.FC<{ dados: DadosA; layout: Layout }> = ({ dados, layout }) => (
  <LayoutCtx.Provider value={layout}>
    <TextosCtx.Provider value={dados.textos}>
      <CorCtx.Provider value={dados.cor ?? ["#0a2a5e", "#1e6fd0"]}>
        <AbsoluteFill>
          <Audio src={staticFile(`musica/${dados.musica ?? "fun-vibe.mp3"}`)} loop volume={0.07} />
          <Fundo />
          {dados.cenas.map((c, i) => (
            <Sequence key={i} from={c.from} durationInFrames={c.dur}>{c.tipo === "item" ? <Item c={c} /> : <Painel c={c} />}</Sequence>
          ))}
        </AbsoluteFill>
      </CorCtx.Provider>
    </TextosCtx.Provider>
  </LayoutCtx.Provider>
);
export const AcheEmoji: React.FC<{ dados: DadosA }> = ({ dados }) => <Base dados={dados} layout={H} />;
export const AcheEmojiShort: React.FC<{ dados: DadosA }> = ({ dados }) => <Base dados={dados} layout={V} />;

// Miniatura 1280x720 no molde vencedor: faixa vermelha com a pergunta curta + emoji-alvo, grade grande com o alvo circulado,
// frase curta e selo amarelo de quantidade, logo no canto. Cores de fundo e emoji-alvo variam por versão (A/B/C).
export type ThumbAProps = { lang: "pt" | "en"; faixa: [string, string]; emoji: string; dica: string; selo: string; cor: [string, string]; grade: GradeA };
export const AcheEmojiThumb: React.FC<ThumbAProps> = ({ lang, faixa, emoji, dica, selo, cor, grade }) => {
  const raios = Array.from({ length: 16 });
  const card: Ret = { x: 40, y: 188, w: 1200, h: 392 };
  const { tam, centro } = geometria(grade, card);
  const t = centro(grade.alvo);
  const raio = tam * 0.78;
  return (
    <AbsoluteFill style={{ background: `radial-gradient(circle at 50% 58%, ${cor[1]} 0%, ${cor[0]} 100%)`, overflow: "hidden" }}>
      <AbsoluteFill style={{ opacity: 0.16 }}>
        {raios.map((_, i) => (
          <div key={i} style={{ position: "absolute", left: "50%", top: "60%", width: 1400, height: 90, background: "#fff", transformOrigin: "0 50%", rotate: `${(i * 360) / raios.length}deg`, clipPath: "polygon(0 50%, 100% 0, 100% 100%)" }} />
        ))}
      </AbsoluteFill>
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 170, background: VERMELHO, display: "flex", alignItems: "center", justifyContent: "center", gap: 26, boxShadow: "0 10px 0 rgba(0,0,0,.25)" }}>
        <div style={{ fontFamily: titulo, fontSize: 108, color: "#fff", letterSpacing: -2, textShadow: "0 6px 0 rgba(0,0,0,.35)", whiteSpace: "nowrap" }}>
          {faixa[0]} <span style={{ color: AMARELO }}>{faixa[1]}</span>
        </div>
        <Img src={staticFile(emoji)} style={{ width: 138, height: 138, filter: "drop-shadow(0 6px 8px rgba(0,0,0,.4))" }} />
      </div>
      <div style={{ position: "absolute", left: card.x, top: card.y, width: card.w, height: card.h, borderRadius: 34, overflow: "hidden", background: CREME, border: "6px solid #fff", boxShadow: "0 12px 0 rgba(0,0,0,.3)" }}>
        {grade.cells.map(([arq, , , rot, esc], i) => {
          const c = centro(i);
          return <Img key={i} src={staticFile(arq)} style={{ position: "absolute", left: c.x - tam / 2, top: c.y - tam / 2, width: tam, height: tam, transform: `rotate(${rot}deg) scale(${i === grade.alvo ? 1.12 : esc})` }} />;
        })}
        <div style={{ position: "absolute", left: t.x - raio, top: t.y - raio, width: raio * 2, height: raio * 2, borderRadius: "50%", border: `14px solid ${VERMELHO}`, boxShadow: "0 0 0 5px #fff, 0 0 30px 6px rgba(255,60,60,.7)" }} />
      </div>
      <div style={{ position: "absolute", bottom: 26, left: 170, fontFamily: titulo, fontSize: 54, lineHeight: 1.08, color: "#fff", textShadow: "0 5px 0 #000", whiteSpace: "pre-line" }}>{dica}</div>
      <div style={{ position: "absolute", bottom: 30, right: 50, fontFamily: titulo, fontSize: 56, color: "#000", background: AMARELO, padding: "10px 28px", borderRadius: 16, rotate: "-3deg", boxShadow: "8px 8px 0 #000" }}>{selo}</div>
      <Img src={staticFile(`logo-${lang}.png`)} style={{ position: "absolute", bottom: 8, left: 14, width: 135, height: 135 }} />
    </AbsoluteFill>
  );
};
