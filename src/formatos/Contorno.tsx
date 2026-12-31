// Formato "País pelo Contorno" (030): silhueta geográfica sólida (Natural Earth via world-atlas, domínio público, sem nomes nem detalhes internos)
// + pista de texto → contagem regressiva → nome do país + bandeira (Twemoji) + curiosidade. Mascote bolinha reage à contagem e à revelação.
// Componente isolado: não depende dos outros formatos. As silhuetas vêm de src/data/contornos.json via dados.contornos.
import React, { createContext, useContext } from "react";
import { AbsoluteFill, Img, Sequence, staticFile, useCurrentFrame, useVideoConfig, interpolate, spring } from "remotion";
import { Html5Audio as Audio } from "remotion";
import { loadFont } from "@remotion/google-fonts/ArchivoBlack";

const { fontFamily: titulo } = loadFont("normal", { weights: ["400"], subsets: ["latin", "latin-ext"] });
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const AMARELO = "#FFD60A", ESCURO = "rgba(8,14,32,.86)";

export type Forma = { d: string; bbox: [number, number, number, number] };
export type CenaC = {
  tipo: "intro" | "nivel" | "item" | "outro" | "gancho" | "cta" | "inscricao"; from: number; dur: number; audio?: string;
  n?: number; total?: number; nivel?: string; nomeNivel?: string; cor?: string; conta?: number; quebra?: boolean;
  iso?: string; flag?: string; pais?: string; clue?: string; curiosidade?: string; texto?: string;
  audioA?: string; audioB?: string; leitura?: number; revela?: number;
};
export type TextosC = { titulo: [string, string]; pista: string; fim: string; bolinha: [string, string]; comoJogar: string; nomesNivel: Record<string, string>;
  inscrevase?: string; inscricaoTela?: string; emojiMapa: string };
export type DadosC = { fps: number; total: number; cenas: CenaC[]; textos: TextosC; musica?: string; lang?: string; contornos: Record<string, Forma> };

type Layout = { vertical: boolean };
const HORIZONTAL: Layout = { vertical: false };
const VERTICAL: Layout = { vertical: true };
const LayoutCtx = createContext<Layout>(HORIZONTAL);
const DadosCtx = createContext<DadosC | null>(null);
const useDados = () => useContext(DadosCtx)!;

// oceano com ondas suaves + grade de latitude/longitude
const Mundo: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: "#071a33" }}>
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 30%, #1d5a9c 0%, #0e3a6b 45%, #071a33 80%)" }} />
      <svg width="100%" height="100%" style={{ position: "absolute", inset: 0, opacity: 0.12 }}>
        {Array.from({ length: 14 }, (_, i) => <line key={`h${i}`} x1="0" x2="100%" y1={`${i * 8}%`} y2={`${i * 8}%`} stroke="#fff" strokeWidth="2" />)}
        {Array.from({ length: 20 }, (_, i) => <line key={`v${i}`} y1="0" y2="100%" x1={`${i * 6 + ((f / 20) % 6)}%`} x2={`${i * 6 + ((f / 20) % 6)}%`} stroke="#fff" strokeWidth="2" />)}
      </svg>
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 50%, transparent 55%, rgba(0,0,0,.45) 100%)" }} />
    </AbsoluteFill>
  );
};

// a silhueta: path sólido recortado no bbox, sem traço interno nem rótulos
export const Silhueta: React.FC<{ forma: Forma; w: number; h: number; cor: string; escala?: number }> = ({ forma, w, h, cor, escala = 1 }) => {
  const [x0, y0, x1, y1] = forma.bbox, bw = x1 - x0, bh = y1 - y0, p = Math.max(bw, bh) * 0.06;
  return (
    <svg width={w} height={h} viewBox={`${x0 - p} ${y0 - p} ${bw + 2 * p} ${bh + 2 * p}`} preserveAspectRatio="xMidYMid meet"
      style={{ filter: "drop-shadow(0 10px 14px rgba(0,0,0,.55))", scale: String(escala) }}>
      <path d={forma.d} fill={cor} stroke={cor} strokeWidth={Math.max(bw, bh) * 0.004} strokeLinejoin="round" fillRule="evenodd" />
    </svg>
  );
};

const Topo: React.FC<{ c: CenaC }> = ({ c }) => {
  const L = useContext(LayoutCtx);
  const { textos: T } = useDados();
  return (
    <div style={{ position: "absolute", top: L.vertical ? 130 : 28, left: L.vertical ? "50%" : 36, translate: L.vertical ? "-50% 0" : undefined, display: "flex", alignItems: "center", gap: 14,
      fontFamily: titulo, fontSize: 32, padding: "10px 18px", borderRadius: 18, background: ESCURO, color: "#fff", whiteSpace: "nowrap" }}>
      <span style={{ background: AMARELO, color: "#111", padding: "4px 16px", borderRadius: 12 }}>🗺️ {T.titulo[0]} {T.titulo[1]}</span>
      {!L.vertical && <span style={{ paddingLeft: 14, borderLeft: "2px solid rgba(255,255,255,.25)" }}>{c.n}<span style={{ color: "#9fb3d8" }}>/{c.total}</span></span>}
      {!L.vertical && c.cor && <span style={{ color: c.cor, fontSize: 26 }}>● {T.nomesNivel[c.nivel!]}</span>}
    </div>
  );
};

const Cartao: React.FC<{ c: CenaC; revelado: boolean; s: number; w: number; h: number }> = ({ c, revelado, s, w, h }) => {
  const f = useCurrentFrame();
  const forma = useDados().contornos[c.iso!];
  return (
    <div style={{ position: "relative", width: w, height: h, borderRadius: 30, overflow: "hidden", border: `8px solid ${revelado ? AMARELO : "#fff"}`,
      background: "linear-gradient(180deg,#bfe3ff,#7fb6ea)", boxShadow: "0 18px 40px rgba(0,0,0,.45)", scale: revelado ? String(interpolate(s, [0, 1], [0.94, 1])) : "1" }}>
      <div style={{ position: "absolute", inset: 14, display: "flex", alignItems: "center", justifyContent: "center", scale: String(1 + 0.012 * Math.sin(f / 9)) }}>
        <Silhueta forma={forma} w={w - 44} h={h - 44} cor={c.cor!} />
      </div>
    </div>
  );
};

const Item: React.FC<{ c: CenaC }> = ({ c }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const L = useContext(LayoutCtx);
  const D = useDados();
  const leitura = c.leitura!, revela = c.revela!;
  const revelado = f >= revela, contando = f >= leitura && !revelado;
  const restante = Math.max(0, Math.ceil((revela - f) / fps));
  const s = spring({ frame: f - revela, fps, config: { damping: 9, stiffness: 200 } });
  const cur = interpolate(f, [revela + fps * 1.0, revela + fps * 1.6], [0, 1], clamp);
  const entra = spring({ frame: f - 3, fps, config: { damping: 12, stiffness: 170 } });
  const pt = D.textos.pista === "SÓ O CONTORNO";

  const pista = (
    <div style={{ display: "flex", flexDirection: "column", gap: 18, scale: String(entra), opacity: entra, maxWidth: L.vertical ? 940 : 1000 }}>
      <span style={{ alignSelf: L.vertical ? "center" : "flex-start", fontFamily: titulo, fontSize: 34, color: "#111", background: AMARELO, padding: "4px 20px", borderRadius: 12 }}>{D.textos.pista}</span>
      <div style={{ fontFamily: titulo, fontSize: L.vertical ? 56 : 54, lineHeight: 1.18, color: "#fff", background: ESCURO, padding: "20px 28px", borderRadius: 20,
        textAlign: L.vertical ? "center" : "left" }}>{c.clue}</div>
    </div>
  );
  const contagem = contando && (
    <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
      <div style={{ width: 150, height: 150, borderRadius: "50%", background: ESCURO, border: `10px solid ${AMARELO}`, display: "flex", alignItems: "center", justifyContent: "center",
        fontFamily: titulo, fontSize: 86, color: "#fff", scale: String(1 + 0.06 * Math.sin(f / 3)) }}>{restante}</div>
      <span style={{ fontFamily: titulo, fontSize: 44, color: "#fff", textShadow: "0 4px 10px rgba(0,0,0,.6)" }}>{pt ? "QUE PAÍS É ESSE?" : "WHICH COUNTRY?"}</span>
    </div>
  );
  const resposta = revelado && (
    <div style={{ display: "flex", flexDirection: "column", alignItems: L.vertical ? "center" : "flex-start", gap: 16, maxWidth: L.vertical ? 960 : 1080 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 22, scale: String(interpolate(s, [0, 1], [0.4, 1])) }}>
        <Img src={staticFile(c.flag!)} style={{ height: L.vertical ? 100 : 120 }} />
        <div style={{ fontFamily: titulo, fontSize: c.pais!.length > 14 ? (L.vertical ? 62 : 74) : (L.vertical ? 92 : 100), color: "#111", background: AMARELO, padding: "4px 26px", borderRadius: 18,
          whiteSpace: "nowrap", boxShadow: "0 10px 0 #a16207" }}>{c.pais}</div>
      </div>
      <div style={{ fontFamily: titulo, fontSize: L.vertical ? 46 : 38, lineHeight: 1.22, color: "#fff", background: ESCURO, padding: "14px 20px", borderRadius: 16,
        textAlign: L.vertical ? "center" : "left", clipPath: `inset(0 ${(1 - cur) * 100}% 0 0)` }}>💡 {c.curiosidade}</div>
    </div>
  );
  const expr = revelado ? "comemorando" : contando ? "pensando" : "dica";
  const mascote = !L.vertical && !c.quebra && (
    <Img src={staticFile(`mascote/bolinha/${expr}.png`)} style={{ position: "absolute", right: 40, bottom: 20, width: 240, height: 200, objectFit: "cover", objectPosition: "50% 42%", scale: "1.4",
      translate: `0 ${Math.sin(f / 7) * 8}px` }} />
  );

  return (
    <AbsoluteFill>
      <Topo c={c} />
      {L.vertical ? (
        <div style={{ position: "absolute", top: 220, bottom: 150, left: 0, right: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "space-evenly" }}>
          <Cartao c={c} revelado={revelado} s={s} w={900} h={820} />
          {revelado ? resposta : <>{pista}{contagem}</>}
        </div>
      ) : (
        <>
          <div style={{ position: "absolute", left: 50, top: 110, width: 1820, height: 930, borderRadius: 40, background: "rgba(8,14,32,.5)", border: "3px solid rgba(255,255,255,.18)" }} />
          <div style={{ position: "absolute", left: 90, top: 150 }}><Cartao c={c} revelado={revelado} s={s} w={860} h={850} /></div>
          <div style={{ position: "absolute", left: 1000, top: 170, width: 860 }}>{revelado ? resposta : pista}</div>
          {!revelado && <div style={{ position: "absolute", left: 1000, top: 700 }}>{contagem}</div>}
        </>
      )}
      {mascote}
      {c.quebra && !L.vertical && <Bolinha c={c} />}
      <Audio src={staticFile("sfx/whoosh.wav")} volume={0.6} />
      <Sequence from={4} layout="none"><Audio src={staticFile(c.audioA!)} /></Sequence>
      {Array.from({ length: c.conta! }, (_, i) => leitura + i * fps).map((t) => (
        <Sequence key={t} from={t} durationInFrames={10} layout="none"><Audio src={staticFile("sfx/tick.wav")} volume={0.75} /></Sequence>
      ))}
      <Sequence from={revela} layout="none"><Audio src={staticFile("sfx/revela.wav")} volume={0.7} /></Sequence>
      <Sequence from={revela + 8} layout="none"><Audio src={staticFile(c.audioB!)} /></Sequence>
    </AbsoluteFill>
  );
};

// quebra de ritmo: bolinha de energia com o placar parcial, durante a revelação
const Bolinha: React.FC<{ c: CenaC }> = ({ c }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const T = useDados().textos;
  const ini = c.revela! + 16, fim = c.dur - 6;
  if (f < ini || f > fim) return null;
  const entra = spring({ frame: f - ini, fps, config: { damping: 10, stiffness: 160 } });
  const sai = interpolate(f, [fim - 8, fim], [1, 0], clamp);
  const expr = ["dica", "rindo", "comemorando", "surpresa", "pensando"][(c.n! / 5 - 1) % 5];
  return (
    <div style={{ position: "absolute", left: 1260, top: 20, opacity: sai, translate: `0 ${(1 - entra) * -320 + Math.sin(f / 7) * 10}px`, display: "flex", alignItems: "center", gap: 6 }}>
      <Img src={staticFile(`mascote/bolinha/${expr}.png`)} style={{ width: 240, height: 200, objectFit: "cover", objectPosition: "50% 42%", scale: "1.55", marginRight: -30 }} />
      <div style={{ position: "relative", zIndex: 1, fontFamily: titulo, fontSize: 28, lineHeight: 1.15, color: "#0b1220", background: "#fff", padding: "12px 18px", borderRadius: 18, boxShadow: "0 8px 20px rgba(0,0,0,.25)", whiteSpace: "nowrap" }}>
        {T.bolinha[0].replace("{n}", String(c.n))}<br /><span style={{ fontSize: 22, color: "#475569" }}>{T.bolinha[1]}</span>
      </div>
      <Sequence from={ini} durationInFrames={20} layout="none"><Audio src={staticFile("sfx/nivel.wav")} volume={0.35} /></Sequence>
    </div>
  );
};

const Painel: React.FC<{ c: CenaC }> = ({ c }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const T = useDados().textos;
  const L = useContext(LayoutCtx);
  const pt = T.pista === "SÓ O CONTORNO";
  const e = spring({ frame: f - 3, fps, config: { damping: 11, stiffness: 160 } });
  const conteudo =
    c.tipo === "nivel" ? (
      <>
        <span style={{ fontSize: 48, color: "#fff" }}>{pt ? "NÍVEL" : "LEVEL"}</span>
        <span style={{ fontSize: 130, color: c.cor, textShadow: "0 6px 0 rgba(0,0,0,.35)" }}>{c.nomeNivel}</span>
        <span style={{ fontSize: 52, color: "#fff" }}>⏱️ {c.conta}s</span>
      </>
    )
    : c.tipo === "inscricao" ? (
      <>
        <span style={{ fontSize: 64, color: AMARELO, lineHeight: 1.1, textShadow: "0 6px 0 rgba(0,0,0,.4)" }}>{T.inscricaoTela}</span>
        <div style={{ marginTop: 40, fontSize: 92, color: "#fff", background: "#E11D2A", padding: "18px 56px", borderRadius: 22, boxShadow: "0 10px 0 #7f1d1d",
          scale: String(1 + 0.05 * Math.sin(f / 5)) }}>▶ {T.inscrevase} 🔔</div>
      </>
    )
    : c.tipo === "outro" || c.tipo === "cta" ? <span style={{ fontSize: 76, color: "#fff" }}>{T.fim}</span>
    : c.tipo === "gancho" ? <span style={{ fontSize: L.vertical ? 84 : 80, color: AMARELO, lineHeight: 1.05, textShadow: "0 6px 0 rgba(0,0,0,.5)" }}>🗺️<br />{c.texto}</span>
    : (
      <>
        <span style={{ fontSize: 80 }}>🗺️</span>
        <span style={{ fontSize: 110, color: "#fff", lineHeight: 1 }}>{T.titulo[0]}</span>
        <span style={{ fontSize: 110, color: AMARELO, lineHeight: 1 }}>{T.titulo[1]}</span>
        <span style={{ fontSize: 40, color: "#fff", background: "#16A34A", padding: "6px 20px", borderRadius: 14, marginTop: 16 }}>{T.pista}</span>
      </>
    );
  const expr = c.tipo === "outro" || c.tipo === "cta" ? "comemorando" : c.tipo === "inscricao" ? "rindo" : "dica";
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", left: 60, right: 60, top: L.vertical ? 360 : 150, height: L.vertical ? 1100 : 820, display: "flex", flexDirection: "column",
        alignItems: "center", justifyContent: "center", textAlign: "center", fontFamily: titulo, scale: String(e), padding: 30, borderRadius: 40, background: "rgba(8,14,32,.55)" }}>{conteudo}</div>
      <Img src={staticFile(`mascote/bolinha/${expr}.png`)} style={{ position: "absolute", right: L.vertical ? 40 : 90, bottom: L.vertical ? 180 : 70, width: 240, height: 200, objectFit: "cover", objectPosition: "50% 42%", scale: "1.4",
        translate: `0 ${Math.sin(f / 7) * 8}px` }} />
      {c.tipo === "nivel" && <><Audio src={staticFile("sfx/whoosh.wav")} volume={0.8} /><Sequence from={6} layout="none"><Audio src={staticFile("sfx/nivel.wav")} volume={0.6} /></Sequence></>}
      <Sequence from={c.tipo === "nivel" ? 10 : 2} layout="none"><Audio src={staticFile(c.audio!)} /></Sequence>
    </AbsoluteFill>
  );
};

const Base: React.FC<{ dados: DadosC; layout: Layout }> = ({ dados, layout }) => (
  <LayoutCtx.Provider value={layout}>
    <DadosCtx.Provider value={dados}>
      <AbsoluteFill>
        <Audio src={staticFile(`musica/${dados.musica ?? "matterhorn.mp3"}`)} loop volume={0.08} />
        <Mundo />
        {dados.cenas.map((c, i) => (
          <Sequence key={i} from={c.from} durationInFrames={c.dur}>{c.tipo === "item" ? <Item c={c} /> : <Painel c={c} />}</Sequence>
        ))}
      </AbsoluteFill>
    </DadosCtx.Provider>
  </LayoutCtx.Provider>
);
export const Contorno: React.FC<{ dados: DadosC }> = ({ dados }) => <Base dados={dados} layout={HORIZONTAL} />;
export const ContornoShort: React.FC<{ dados: DadosC }> = ({ dados }) => <Base dados={dados} layout={VERTICAL} />;

// Miniatura (1280x720): silhueta grande + "?" + faixa de chamada
export type ThumbCProps = { faixa: string; linha: string; cor: string; lang: string; d: string; bbox: [number, number, number, number] };
export const ContornoThumb: React.FC<ThumbCProps> = ({ faixa, linha, cor, d, bbox }) => (
  <AbsoluteFill style={{ width: 1920, height: 1080, scale: String(1280 / 1920), transformOrigin: "0 0", background: `linear-gradient(135deg, #0e3a6b 0 55%, ${AMARELO} 55% 100%)` }}>
    <div style={{ position: "absolute", left: 60, top: 40, fontFamily: titulo, fontSize: 92, color: "#fff", background: "#111", padding: "8px 34px", borderRadius: 24, rotate: "-3deg" }}>{faixa}</div>
    <div style={{ position: "absolute", left: 80, top: 190, width: 1000, height: 760, display: "flex", alignItems: "center", justifyContent: "center" }}>
      <Silhueta forma={{ d, bbox }} w={1000} h={760} cor={cor} />
    </div>
    <div style={{ position: "absolute", right: 150, top: 230, fontFamily: titulo, fontSize: 560, lineHeight: 1, color: "#111", WebkitTextStroke: "14px #fff", paintOrder: "stroke" }}>?</div>
    <div style={{ position: "absolute", left: 90, bottom: 50, fontFamily: titulo, fontSize: 110, color: "#fff", WebkitTextStroke: "10px #111", paintOrder: "stroke" }}>{linha}</div>
  </AbsoluteFill>
);
