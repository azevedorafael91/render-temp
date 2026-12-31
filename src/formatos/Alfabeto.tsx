// Formato "alfabeto" (020 Futebol de A a Z): uma letra do alfabeto por vez + bandeira (emoji Twemoji) + pista de texto.
// Contagem para pensar → revela o nome em destaque + curiosidade narrada. Só texto, emoji e a bolinha (mascote):
// nenhuma foto/escudo de terceiros. Mid-roll de inscrição ao fim do 1º nível e bolinha com o placar a cada 5 letras.
// Componente isolado de propósito: não depende de outros formatos.
import React, { createContext, useContext } from "react";
import { AbsoluteFill, Img, Sequence, staticFile, useCurrentFrame, useVideoConfig, interpolate, spring } from "remotion";
import { Html5Audio as Audio } from "remotion";
import { loadFont } from "@remotion/google-fonts/ArchivoBlack";

const { fontFamily: titulo } = loadFont("normal", { weights: ["400"], subsets: ["latin", "latin-ext"] });
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const AMARELO = "#FFD60A", AZUL = "#1D4ED8", ESCURO = "rgba(8,14,32,.86)", VERDE = "#16A34A";

type Pose = "pensando" | "comemorando" | "surpresa" | "rindo" | "dica";
export type CenaAlf = {
  tipo: "intro" | "nivel" | "item" | "inscricao" | "outro" | "gancho" | "cta"; from: number; dur: number; audio?: string; fala?: string;
  n?: number; total?: number; nivel?: string; nomeNivel?: string; cor?: string; conta?: number; quebra?: boolean;
  letra?: string; bandeira?: string; clue?: string; resposta?: string; curiosidade?: string;
  audioA?: string; audioB?: string; falaA?: string; falaB?: string; leitura?: number; revela?: number; texto?: string;
};
export type TextosAlf = { titulo: [string, string]; pista: string; fim: string; bolinha: [string, string]; comoJogar: string; nomesNivel: Record<string, string>;
  inscrevase: string; inscricaoTela: string; pense: string; nivelTxt: string };
export type DadosAlf = { fps: number; total: number; cenas: CenaAlf[]; textos: TextosAlf; musica?: string; lang?: string };

type Layout = { vertical: boolean };
const HORIZONTAL: Layout = { vertical: false };
const VERTICAL: Layout = { vertical: true };
const LayoutCtx = createContext<Layout>(HORIZONTAL);
const TextosCtx = createContext<TextosAlf | null>(null);
const useTextos = () => useContext(TextosCtx)!;

// gramado com faixas + luz de estádio (só CSS)
const Estadio: React.FC = () => {
  const f = useCurrentFrame();
  const { vertical } = useContext(LayoutCtx);
  const faixas = "repeating-linear-gradient(90deg, #2f9e44 0 120px, #37b24d 120px 240px)";
  return (
    <AbsoluteFill style={{ background: "#0b1a33" }}>
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% -10%, #3b5b9a 0%, #13254a 45%, #0b1a33 75%)" }} />
      {[0.18, 0.5, 0.82].map((x, i) => (
        <div key={i} style={{ position: "absolute", left: `${x * 100}%`, top: -60, width: 220, height: 220, translate: "-50% 0", borderRadius: "50%",
          background: "radial-gradient(circle, rgba(255,255,255,.9) 0%, rgba(255,255,230,.25) 35%, transparent 70%)", opacity: 0.75 + 0.1 * Math.sin(f / 15 + i) }} />
      ))}
      <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: vertical ? "34%" : "42%", background: faixas,
        transform: "perspective(900px) rotateX(38deg)", transformOrigin: "50% 100%", boxShadow: "inset 0 40px 60px rgba(0,0,0,.35)" }} />
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 60%, transparent 50%, rgba(0,0,0,.35) 100%)" }} />
    </AbsoluteFill>
  );
};

const Bolinha: React.FC<{ pose: Pose; falando: boolean }> = ({ pose, falando }) => {
  const f = useCurrentFrame();
  const { vertical } = useContext(LayoutCtx);
  const larg = vertical ? 460 : 520, alt = larg * (572 / 1024);
  const x = vertical ? 1080 / 2 : 1920 - larg / 2 - 40, y = vertical ? 1750 : 1080 - alt / 2 - 20;
  const flutua = Math.sin(f / 14) * 10, gira = falando ? Math.sin(f / 4) * 2.2 : Math.sin(f / 25);
  return <Img src={staticFile(`mascote/bolinha/${pose}.png`)} style={{ position: "absolute", width: larg, height: alt, left: x - larg / 2, top: y - alt / 2,
    transform: `translateY(${flutua}px) rotate(${gira}deg)`, filter: "drop-shadow(0 0 22px rgba(120,200,255,.5))" }} />;
};

const Topo: React.FC<{ c: CenaAlf }> = ({ c }) => {
  const L = useContext(LayoutCtx);
  const T = useTextos();
  return (
    <div style={{ position: "absolute", top: L.vertical ? 130 : 28, left: L.vertical ? "50%" : 36, translate: L.vertical ? "-50% 0" : undefined, display: "flex", alignItems: "center", gap: 14,
      fontFamily: titulo, fontSize: 32, padding: "10px 18px", borderRadius: 18, background: ESCURO, color: "#fff", whiteSpace: "nowrap" }}>
      <span style={{ background: AMARELO, color: "#111", padding: "4px 16px", borderRadius: 12 }}>⚽ {T.titulo[0]} {T.titulo[1]}</span>
      {!L.vertical && <span style={{ paddingLeft: 14, borderLeft: "2px solid rgba(255,255,255,.25)" }}>{c.n}<span style={{ color: "#9fb3d8" }}>/{c.total}</span></span>}
      {!L.vertical && c.cor && <span style={{ color: c.cor, fontSize: 26 }}>● {c.nomeNivel ?? ""}</span>}
    </div>
  );
};

const Item: React.FC<{ c: CenaAlf }> = ({ c }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const L = useContext(LayoutCtx);
  const T = useTextos();
  const v = L.vertical;
  const leitura = c.leitura!, revela = c.revela!;
  const revelado = f >= revela, contando = f >= leitura && !revelado;
  const restante = Math.max(0, Math.ceil((revela - f) / fps));
  const entra = spring({ frame: f - 3, fps, config: { damping: 12, stiffness: 170 } });
  const s = spring({ frame: f - revela, fps, config: { damping: 9, stiffness: 200 } });
  const cur = interpolate(f, [revela + fps * 1.0, revela + fps * 1.6], [0, 1], clamp);
  const cardW = v ? 640 : 560, cardH = v ? 640 : 780;
  const cartao = (
    <div style={{ position: "relative", width: cardW, height: cardH, borderRadius: 40, background: "linear-gradient(180deg,#fffbe6,#ffe58a)", border: `10px solid ${revelado ? VERDE : AMARELO}`,
      boxShadow: "0 18px 40px rgba(0,0,0,.45)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: v ? 0 : 20,
      scale: String(interpolate(entra, [0, 1], [0.7, 1]) * (revelado ? interpolate(s, [0, 1], [1.06, 1]) : 1)), opacity: Math.min(1, entra * 1.5) }}>
      <span style={{ fontFamily: titulo, fontSize: v ? 400 : 520, lineHeight: 1, color: AZUL, textShadow: "0 8px 0 rgba(0,0,0,.2)", marginTop: v ? -20 : -40 }}>{c.letra}</span>
      <Img src={staticFile(c.bandeira!)} style={{ position: "absolute", bottom: 26, width: v ? 130 : 150, height: v ? 130 : 150 }} />
    </div>
  );
  const clue = (
    <div style={{ fontFamily: titulo, fontSize: v ? 46 : 52, lineHeight: 1.2, color: "#fff", background: ESCURO, padding: "18px 26px", borderRadius: 22, border: "3px solid rgba(255,255,255,.2)",
      width: v ? 960 : 1060, textAlign: v ? "center" : "left", opacity: Math.min(1, entra * 1.5) }}>🔎 {c.clue}</div>
  );
  const contagem = contando && (
    <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
      <div style={{ width: 150, height: 150, borderRadius: "50%", background: ESCURO, border: `10px solid ${AMARELO}`, display: "flex", alignItems: "center", justifyContent: "center",
        fontFamily: titulo, fontSize: 86, color: "#fff", scale: String(1 + 0.06 * Math.sin(f / 3)) }}>{restante}</div>
      <span style={{ fontFamily: titulo, fontSize: 52, color: "#fff", textShadow: "0 4px 10px rgba(0,0,0,.6)" }}>{T.pense}</span>
    </div>
  );
  const nome = c.resposta!;
  const resposta = revelado && (
    <div style={{ display: "flex", flexDirection: "column", alignItems: v ? "center" : "flex-start", gap: 16, maxWidth: v ? 980 : 1100 }}>
      <div style={{ fontFamily: titulo, fontSize: nome.length > 20 ? (v ? 60 : 78) : nome.length > 14 ? (v ? 72 : 90) : (v ? 92 : 112), color: "#111", background: AMARELO, padding: "4px 26px", borderRadius: 18,
        whiteSpace: "nowrap", scale: String(interpolate(s, [0, 1], [0.4, 1])), boxShadow: "0 10px 0 #a16207" }}>{nome}</div>
      <div style={{ fontFamily: titulo, fontSize: v ? 40 : 40, lineHeight: 1.22, color: "#fff", background: ESCURO, padding: "14px 20px", borderRadius: 16,
        textAlign: v ? "center" : "left", clipPath: `inset(0 ${(1 - cur) * 100}% 0 0)` }}>💡 {c.curiosidade}</div>
    </div>
  );

  return (
    <AbsoluteFill>
      <Topo c={c} />
      {v ? (
        <>
          <div style={{ position: "absolute", top: 225, left: 220 }}>{cartao}</div>
          <div style={{ position: "absolute", top: 890, left: 60 }}>{clue}</div>
          <div style={{ position: "absolute", top: 1180, left: 0, right: 0, display: "flex", justifyContent: "center" }}>{revelado ? resposta : contagem}</div>
        </>
      ) : (
        <>
          <div style={{ position: "absolute", left: 50, top: 130, width: 1820, height: 910, borderRadius: 40, background: "rgba(8,14,32,.55)", border: "3px solid rgba(255,255,255,.18)" }} />
          <div style={{ position: "absolute", left: 100, top: 205 }}>{cartao}</div>
          <div style={{ position: "absolute", left: 710, top: 190 }}>{clue}</div>
          <div style={{ position: "absolute", left: 710, top: 470 }}>{revelado ? resposta : contagem}</div>
        </>
      )}
      {c.quebra && !v && <Placar c={c} />}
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

// quebra de ritmo: bolinha (mascote) com o placar parcial, durante a curiosidade
const Placar: React.FC<{ c: CenaAlf }> = ({ c }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const T = useTextos();
  const ini = c.revela! + 16, fim = c.dur - 6;
  if (f < ini || f > fim) return null;
  const entra = spring({ frame: f - ini, fps, config: { damping: 10, stiffness: 160 } });
  const sai = interpolate(f, [fim - 8, fim], [1, 0], clamp);
  const expr = ["dica", "rindo", "comemorando", "surpresa", "pensando"][(Math.round(c.n! / 5) - 1 + 5) % 5];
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

const Painel: React.FC<{ c: CenaAlf }> = ({ c }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const T = useTextos();
  const L = useContext(LayoutCtx);
  const e = spring({ frame: f - 3, fps, config: { damping: 11, stiffness: 160 } });
  const conteudo =
    c.tipo === "nivel" ? (
      <>
        <span style={{ fontSize: 48, color: "#fff" }}>{T.nivelTxt}</span>
        <span style={{ fontSize: 150, color: c.cor, textShadow: "0 6px 0 rgba(0,0,0,.35)" }}>{c.nomeNivel}</span>
        <span style={{ fontSize: 52, color: "#fff" }}>⏱️ {c.conta}s</span>
      </>
    )
    : c.tipo === "inscricao" ? (
      <>
        <span style={{ fontSize: 64, color: AMARELO, lineHeight: 1.1, textShadow: "0 6px 0 rgba(0,0,0,.4)" }}>{T.inscricaoTela}</span>
        <div style={{ marginTop: 40, fontSize: L.vertical ? 70 : 92, color: "#fff", background: "#E11D2A", padding: "18px 56px", borderRadius: 22, boxShadow: "0 10px 0 #7f1d1d",
          scale: String(1 + 0.05 * Math.sin(f / 5)) }}>▶ {T.inscrevase} 🔔</div>
      </>
    )
    : c.tipo === "outro" || c.tipo === "cta" ? <span style={{ fontSize: 76, color: "#fff", lineHeight: 1.1 }}>{T.fim}</span>
    : c.tipo === "gancho" ? <span style={{ fontSize: L.vertical ? 84 : 80, color: AMARELO, lineHeight: 1.05, textShadow: "0 6px 0 rgba(0,0,0,.5)" }}>⚽<br />{c.texto}</span>
    : (
      <>
        <span style={{ fontSize: 80 }}>⚽</span>
        <span style={{ fontSize: 120, color: "#fff", lineHeight: 1 }}>{T.titulo[0]}</span>
        <span style={{ fontSize: 120, color: AMARELO, lineHeight: 1 }}>{T.titulo[1]}</span>
        <span style={{ fontSize: 40, color: "#fff", background: VERDE, padding: "6px 20px", borderRadius: 14, marginTop: 16 }}>{T.pista}</span>
      </>
    );
  const pose: Pose = c.tipo === "intro" ? "rindo" : c.tipo === "gancho" || (c.tipo === "nivel" && c.nivel === "impossivel") ? "surpresa" : c.tipo === "nivel" ? "pensando" : "comemorando";
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", left: 60, right: 60, top: L.vertical ? 320 : 130, height: L.vertical ? 1000 : 640, display: "flex", flexDirection: "column",
        alignItems: "center", justifyContent: "center", textAlign: "center", fontFamily: titulo, scale: String(e), padding: 30, borderRadius: 40, background: "rgba(8,14,32,.62)" }}>{conteudo}</div>
      <Bolinha pose={pose} falando={f < c.dur - fps} />
      {c.tipo === "nivel" && <><Audio src={staticFile("sfx/whoosh.wav")} volume={0.8} /><Sequence from={6} layout="none"><Audio src={staticFile("sfx/nivel.wav")} volume={0.6} /></Sequence></>}
      <Sequence from={c.tipo === "nivel" ? 10 : 2} layout="none"><Audio src={staticFile(c.audio!)} /></Sequence>
    </AbsoluteFill>
  );
};

const Base: React.FC<{ dados: DadosAlf; layout: Layout }> = ({ dados, layout }) => {
  const cenas = dados.cenas.map((c) => (c.tipo === "item" ? { ...c, nomeNivel: dados.textos.nomesNivel[c.nivel!] } : c));
  return (
    <LayoutCtx.Provider value={layout}>
      <TextosCtx.Provider value={dados.textos}>
        <AbsoluteFill>
          <Audio src={staticFile(`musica/${dados.musica ?? "cued-for-liftoff.mp3"}`)} loop volume={0.08} />
          <Estadio />
          {cenas.map((c, i) => (
            <Sequence key={i} from={c.from} durationInFrames={c.dur}>{c.tipo === "item" ? <Item c={c} /> : <Painel c={c} />}</Sequence>
          ))}
        </AbsoluteFill>
      </TextosCtx.Provider>
    </LayoutCtx.Provider>
  );
};
export const Alfabeto: React.FC<{ dados: DadosAlf }> = ({ dados }) => <Base dados={dados} layout={HORIZONTAL} />;
export const AlfabetoShort: React.FC<{ dados: DadosAlf }> = ({ dados }) => <Base dados={dados} layout={VERTICAL} />;

// Miniatura (1280x720): título grande, letras A e Z com "?", bandeiras e selo
export type ThumbAlfProps = { lang: "pt" | "en"; faixa: string; linha: string; selo: string; bandeiras: string[]; letras: string[] };
export const AlfabetoThumb: React.FC<ThumbAlfProps> = ({ lang, faixa, linha, selo, bandeiras, letras }) => (
  <AbsoluteFill style={{ width: 1920, height: 1080, scale: String(1280 / 1920), transformOrigin: "0 0", background: `linear-gradient(135deg, ${AMARELO} 0 52%, ${AZUL} 52% 100%)` }}>
    <div style={{ position: "absolute", left: 60, top: 40, fontFamily: titulo, fontSize: 100, color: "#fff", background: "#111", padding: "8px 34px", borderRadius: 24, rotate: "-3deg" }}>⚽ {faixa}</div>
    <div style={{ position: "absolute", left: 80, top: 250, display: "flex", gap: 36 }}>
      {letras.map((l, i) => (
        <div key={i} style={{ width: 330, height: 420, borderRadius: 40, background: "#fff", border: `12px solid ${i % 2 ? "#E11D2A" : VERDE}`, boxShadow: "0 18px 0 rgba(0,0,0,.3)",
          display: "flex", alignItems: "center", justifyContent: "center", fontFamily: titulo, fontSize: 300, color: i % 2 ? "#E11D2A" : AZUL, rotate: `${i % 2 ? 4 : -4}deg` }}>{l}</div>
      ))}
    </div>
    <div style={{ position: "absolute", right: 90, top: 200, display: "flex", flexDirection: "column", gap: 14 }}>
      {bandeiras.map((b, i) => <Img key={i} src={staticFile(b)} style={{ width: 175, height: 175, filter: "drop-shadow(0 10px 10px rgba(0,0,0,.4))" }} />)}
    </div>
    <div style={{ position: "absolute", left: 220, bottom: 60, fontFamily: titulo, fontSize: 130, color: "#fff", WebkitTextStroke: "10px #111", paintOrder: "stroke" }}>{linha}</div>
    <div style={{ position: "absolute", right: 70, bottom: 70, fontFamily: titulo, fontSize: 80, color: "#000", background: AMARELO, padding: "10px 36px", borderRadius: 22, rotate: "-3deg", boxShadow: "10px 10px 0 #000" }}>{selo}</div>
    <Img src={staticFile(`logo-${lang}.png`)} style={{ position: "absolute", bottom: 10, left: 10, width: 150, height: 150 }} />
  </AbsoluteFill>
);
