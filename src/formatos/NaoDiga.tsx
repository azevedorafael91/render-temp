// Formato "Não Diga o Mesmo Que Eu" (014+): jogo para a família na TV.
// Rodada: o inventor pede uma categoria no quadro → contagem "fale em voz alta" → "EU DISSE:" + resposta + curiosidade.
// Mesmo laboratório e mascote do Fato ou Fake (identidade do canal), mas tela, cores e miniatura próprias.
// Componente isolado de propósito: não depende de FatoOuFake.tsx nem do Quiz.tsx.
import React, { createContext, useContext } from "react";
import { AbsoluteFill, Img, Sequence, staticFile, useCurrentFrame, useVideoConfig, interpolate, spring } from "remotion";
import { Html5Audio as Audio } from "remotion";
import { loadFont } from "@remotion/google-fonts/ArchivoBlack";
import { loadFont as loadMarker } from "@remotion/google-fonts/PermanentMarker";

const { fontFamily: titulo } = loadFont("normal", { weights: ["400"], subsets: ["latin", "latin-ext"] });
const { fontFamily: caneta } = loadMarker("normal", { weights: ["400"], subsets: ["latin"] });
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const VERMELHO = "#EF4444", AMARELO = "#FFD60A", TINTA = "#14306b", ROXO = "#7C3AED";

type Pose = "desconfiado" | "comemorando" | "surpreso" | "rindo" | "pensando" | "apontando";
export type CenaND = {
  tipo: "intro" | "nivel" | "rodada" | "outro" | "gancho" | "cta"; from: number; dur: number; audio?: string;
  n?: number; total?: number; nivel?: string; nomeNivel?: string; cor?: string; conta?: number; quebra?: boolean;
  pedido?: string; resposta?: string; curiosidade?: string; emoji?: string; emojiResposta?: string;
  audioA?: string; audioB?: string; leitura?: number; revela?: number; texto?: string;
};
export type TextosND = {
  titulo: [string, string]; fale: string; rotuloEu: string; fim: string; bolinha: [string, string]; comoJogar: string; nomesNivel: Record<string, string>;
};
export type DadosND = { fps: number; total: number; cenas: CenaND[]; textos: TextosND; musica?: string; lang?: string };

type Layout = {
  vertical: boolean; quadro: { left: number; top: number; width: number; height: number };
  cima: { top: number; height: number }; baixo: { top: number; height: number };
  inventor: { escala: number; pisoY: number; centroX: number };
  k: number; // fator das fontes (no vertical o quadro é lido no celular)
};
const HORIZONTAL: Layout = {
  vertical: false, quadro: { left: 1120, top: 150, width: 668, height: 656 },
  cima: { top: 0, height: 330 }, baixo: { top: 340, height: 316 },
  inventor: { escala: 1.55, pisoY: 1042, centroX: 410 }, k: 1,
};
const VERTICAL: Layout = {
  vertical: true, quadro: { left: 70, top: 270, width: 940, height: 660 },
  cima: { top: 0, height: 330 }, baixo: { top: 340, height: 320 },
  inventor: { escala: 1.42, pisoY: 1850, centroX: 330 }, k: 1.3,
};
const LayoutCtx = createContext<Layout>(HORIZONTAL);
const TextosCtx = createContext<TextosND | null>(null);
const useTextos = () => useContext(TextosCtx)!;

// linha da sola de cada pose (imagens 1024x572), igual ao Fato ou Fake
const POSES: Record<Pose, { pes: number; x: number; noAr?: boolean }> = {
  desconfiado: { pes: 545, x: 514 }, surpreso: { pes: 547, x: 514 }, rindo: { pes: 548, x: 514 }, comemorando: { pes: 545, x: 511, noAr: true },
  pensando: { pes: 546, x: 512 }, apontando: { pes: 546, x: 514 }, // geradas no Google Flow em 21/11
};

const Inventor: React.FC<{ pose: Pose; trocaEm: number; falando: boolean; layout?: Layout["inventor"] }> = ({ pose, trocaEm, falando, layout }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const ctx = useContext(LayoutCtx);
  const L = layout ?? ctx.inventor;
  const ESC = L.escala, LARG = 1024 * ESC, ALT = 572 * ESC, P = POSES[pose];
  const pop = spring({ frame: f - trocaEm, fps, config: { damping: 9, stiffness: 180 } });
  const squash = interpolate(pop, [0, 1], [0.9, 1]);
  const respira = 1 + 0.007 * Math.sin(f / 9);
  const inclina = falando ? Math.sin(f / 4.2) * 1.1 : Math.sin(f / 22) * 0.35;
  const pulo = P.noAr ? -Math.abs(Math.sin(f / 6)) * 12 : 0;
  const caixa: React.CSSProperties = { position: "absolute", width: LARG, height: ALT, left: L.centroX - P.x * ESC, top: L.pisoY - P.pes * ESC };
  const origem = `${(P.x / 1024) * 100}% ${(P.pes / 572) * 100}%`;
  const src = staticFile(`mascote/inventor/${pose}.png`);
  return (
    <>
      <div style={caixa}>
        <Img src={src} style={{ width: LARG, height: ALT, transformOrigin: origem, filter: "brightness(0) blur(6px)", opacity: P.noAr ? 0.14 : 0.32, transform: `scaleY(0.2) skewX(-42deg)` }} />
      </div>
      {!P.noAr && <div style={{ position: "absolute", left: L.centroX - 150, top: L.pisoY - 7, width: 300, height: 18, borderRadius: "50%", background: "rgba(5,15,45,.6)", filter: "blur(5px)" }} />}
      <div style={caixa}>
        <Img src={src} style={{ width: LARG, height: ALT, transformOrigin: origem, filter: "brightness(1.1) saturate(1.06) contrast(0.95) sepia(0.06)",
          transform: `translateY(${pulo}px) rotate(${inclina}deg) scale(${2 - squash}, ${squash * respira})` }} />
      </div>
    </>
  );
};

const Laboratorio: React.FC = () => {
  const { vertical, quadro } = useContext(LayoutCtx);
  return (
    <AbsoluteFill>
      <Img src={staticFile("cenarios/laboratorio.png")} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: vertical ? "8% 50%" : "50% 50%" }} />
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 55%, transparent 55%, rgba(0,0,0,.18) 100%)" }} />
      {vertical && (
        <div style={{ position: "absolute", left: quadro.left - 22, top: quadro.top - 22, width: quadro.width + 44, height: quadro.height + 44, borderRadius: 40,
          background: "#f4f5fa", border: "22px solid #F7C531", boxShadow: "inset 0 6px 14px rgba(0,0,0,.08), 0 18px 40px rgba(60,40,0,.25)" }} />
      )}
    </AbsoluteFill>
  );
};

const Area: React.FC<{ area: { top: number; height: number }; children: React.ReactNode; style?: React.CSSProperties }> = ({ area, children, style }) => {
  const { quadro } = useContext(LayoutCtx);
  return (
    <div style={{ position: "absolute", left: quadro.left, width: quadro.width, top: quadro.top + area.top, height: area.height, padding: "8px 30px",
      display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center", ...style }}>{children}</div>
  );
};

// selo do jogo + contador n/total (topo)
const Topo: React.FC<{ c: CenaND }> = ({ c }) => {
  const L = useContext(LayoutCtx);
  const T = useTextos();
  return (
    <div style={{ position: "absolute", top: L.vertical ? 140 : 30, left: L.vertical ? "50%" : 40, translate: L.vertical ? "-50% 0" : undefined, display: "flex", alignItems: "center", gap: 14,
      fontFamily: titulo, fontSize: L.vertical ? 34 : 32, padding: "10px 18px", borderRadius: 18, background: "rgba(10,14,30,.75)", color: "#fff", whiteSpace: "nowrap" }}>
      <span style={{ background: VERMELHO, padding: "4px 16px", borderRadius: 12 }}>🤐 {T.titulo[0]} {T.titulo[1]}</span>
      {!L.vertical && <span style={{ paddingLeft: 14, borderLeft: "2px solid rgba(255,255,255,.25)" }}>{c.n}<span style={{ color: "#9fb3d8" }}>/{c.total}</span></span>}
      {!L.vertical && c.cor && <span style={{ color: c.cor, fontSize: 26 }}>● {c.nomeNivel ?? ""}</span>}
    </div>
  );
};

const Rodada: React.FC<{ c: CenaND }> = ({ c }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const L = useContext(LayoutCtx);
  const T = useTextos();
  const leitura = c.leitura!, revela = c.revela!;
  const revelado = f >= revela, contando = f >= leitura && !revelado;
  const escreve = interpolate(f, [2, Math.min(leitura - 4, 30)], [0, 1], clamp);
  const restante = Math.max(0, Math.ceil((revela - f) / fps));
  // lendo a categoria: aponta para o quadro; contagem: pensando; revelação: rindo
  const pose: Pose = revelado ? "rindo" : contando ? "pensando" : "apontando";
  const falando = f < leitura - 6 || (revelado && f > revela + 6 && f < c.dur - fps * 0.9);
  const s = spring({ frame: f - revela, fps, config: { damping: 9, stiffness: 200 } });
  const cur = interpolate(f, [revela + fps * 1.1, revela + fps * 1.9], [0, 1], clamp);
  const q = L.quadro;
  return (
    <AbsoluteFill>
      <Inventor pose={pose} trocaEm={revelado ? revela : contando ? leitura : 0} falando={falando} />
      <Topo c={c} />
      {/* pedido no alto do quadro */}
      <Area area={L.cima} style={{ clipPath: `inset(0 ${(1 - escreve) * 100}% 0 0)` }}>
        <Img src={staticFile(c.emoji!)} style={{ width: 86 * L.k, height: 86 * L.k, marginBottom: 6 }} />
        <span style={{ fontFamily: caneta, fontSize: (c.pedido!.length > 34 ? 54 : 64) * L.k, lineHeight: 1.12, color: TINTA }}>{c.pedido}</span>
      </Area>
      <div style={{ position: "absolute", left: q.left + 60, width: q.width - 120, top: q.top + L.cima.height + 2, height: 5, borderRadius: 3, background: "rgba(20,48,107,.25)" }} />
      {/* contagem: fale em voz alta */}
      {contando && (
        <Area area={L.baixo}>
          <div style={{ width: 170, height: 170, borderRadius: "50%", background: "rgba(10,14,30,.88)", border: `10px solid ${AMARELO}`, display: "flex", alignItems: "center", justifyContent: "center",
            fontFamily: titulo, fontSize: 96 * L.k, color: "#fff", scale: String(1 + 0.06 * Math.sin(f / 3)) }}>{restante}</div>
          <div style={{ marginTop: 18, fontFamily: titulo, fontSize: 40 * L.k, color: ROXO, scale: String(1 + 0.04 * Math.sin(f / 4)) }}>🗣️ {T.fale}</div>
        </Area>
      )}
      {/* revelação: EU DISSE + resposta + curiosidade */}
      {revelado && (
        <Area area={L.baixo} style={{ justifyContent: "flex-start", paddingTop: 0 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14, whiteSpace: "nowrap", scale: String(interpolate(s, [0, 1], [0.4, 1])), opacity: Math.min(1, s * 1.5) }}>
            <span style={{ fontFamily: titulo, fontSize: 24 * L.k, color: "#fff", background: VERMELHO, padding: "6px 14px", borderRadius: 12, rotate: "-5deg" }}>{T.rotuloEu}:</span>
            <Img src={staticFile(c.emojiResposta!)} style={{ width: 72 * L.k, height: 72 * L.k }} />
            <span style={{ fontFamily: titulo, fontSize: (c.resposta!.length > 11 ? 40 : c.resposta!.length > 8 ? 50 : 64) * L.k, color: VERMELHO, textShadow: "0 4px 0 rgba(0,0,0,.12)" }}>{c.resposta!.replace(/!$/, "").toUpperCase()}</span>
          </div>
          <div style={{ marginTop: 14, fontFamily: caneta, fontSize: c.curiosidade!.length > 95 ? (L.vertical ? 46 : 36) : (L.vertical ? 52 : 41), lineHeight: 1.18, color: TINTA,
            clipPath: `inset(0 ${(1 - cur) * 100}% 0 0)` }}>💡 {c.curiosidade}</div>
        </Area>
      )}
      {c.quebra && !L.vertical && <Bolinha c={c} />}
      <Audio src={staticFile("sfx/whoosh.wav")} volume={0.6} />
      <Sequence from={4} layout="none"><Audio src={staticFile(c.audioA!)} /></Sequence>
      {Array.from({ length: c.conta! }, (_, i) => leitura + i * fps).map((t) => (
        <Sequence key={t} from={t} durationInFrames={10} layout="none"><Audio src={staticFile("sfx/tick.wav")} volume={0.75} /></Sequence>
      ))}
      <Sequence from={revela} layout="none"><Audio src={staticFile("sfx/buzina.wav")} volume={0.5} /></Sequence>
      <Sequence from={revela + 6} layout="none"><Audio src={staticFile("sfx/revela.wav")} volume={0.7} /></Sequence>
      <Sequence from={revela + 10} layout="none"><Audio src={staticFile(c.audioB!)} /></Sequence>
    </AbsoluteFill>
  );
};

// quebra de ritmo: bolinha de energia com o placar parcial, durante a revelação
const Bolinha: React.FC<{ c: CenaND }> = ({ c }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const T = useTextos();
  const ini = c.revela! + 16, fim = c.dur - 6;
  if (f < ini || f > fim) return null;
  const entra = spring({ frame: f - ini, fps, config: { damping: 10, stiffness: 160 } });
  const sai = interpolate(f, [fim - 8, fim], [1, 0], clamp);
  const expr = c.n! % 12 === 0 ? "rindo" : "dica";
  return (
    <div style={{ position: "absolute", left: 600, top: 96, opacity: sai, translate: `0 ${(1 - entra) * -320 + Math.sin(f / 7) * 10}px`, display: "flex", alignItems: "center", gap: 6 }}>
      <Img src={staticFile(`mascote/bolinha/${expr}.png`)} style={{ width: 300, height: 260, objectFit: "cover", objectPosition: "50% 42%", scale: "1.55", marginRight: -30 }} />
      <div style={{ position: "relative", zIndex: 1, fontFamily: titulo, fontSize: 30, lineHeight: 1.15, color: "#0b1220", background: "#fff", padding: "12px 18px", borderRadius: 18, boxShadow: "0 8px 20px rgba(0,0,0,.25)", whiteSpace: "nowrap" }}>
        {T.bolinha[0].replace("{n}", String(c.n))}<br /><span style={{ fontSize: 24, color: "#475569" }}>{T.bolinha[1]}</span>
      </div>
      <Sequence from={ini} durationInFrames={20} layout="none"><Audio src={staticFile("sfx/nivel.wav")} volume={0.35} /></Sequence>
    </div>
  );
};

const Painel: React.FC<{ c: CenaND }> = ({ c }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const T = useTextos();
  const L = useContext(LayoutCtx);
  const escreve = interpolate(f, [4, 22], [0, 1], clamp);
  const pose: Pose = c.tipo === "outro" || c.tipo === "cta" || c.tipo === "nivel" ? "comemorando" : "desconfiado";
  const pt = T.rotuloEu === "EU DISSE";
  const conteudo =
    c.tipo === "nivel" ? (
      <span style={{ fontFamily: titulo }}>
        <span style={{ fontSize: 44, color: TINTA }}>{pt ? "NÍVEL" : "LEVEL"}</span><br />
        <span style={{ fontSize: 104, color: c.cor, textShadow: "0 5px 0 rgba(0,0,0,.25)" }}>{c.nomeNivel}</span><br />
        <span style={{ fontSize: 46, color: TINTA }}>⏱️ {c.conta}s</span>
      </span>
    )
    : c.tipo === "outro" || c.tipo === "cta" ? <span style={{ fontFamily: caneta, fontSize: 60, color: TINTA }}>{T.fim}</span>
    : c.tipo === "gancho" ? <span style={{ fontFamily: titulo, fontSize: L.vertical ? 76 : 70, color: VERMELHO, lineHeight: 1.05 }}>🤐<br />{c.texto}</span>
    : (
      <span style={{ fontFamily: titulo, lineHeight: 1.02 }}>
        <span style={{ fontSize: 60 }}>🤐</span><br />
        <span style={{ fontSize: 92, color: TINTA }}>{T.titulo[0]}</span><br />
        <span style={{ fontSize: 76, color: VERMELHO }}>{T.titulo[1]}</span><br />
        <span style={{ fontFamily: caneta, fontSize: 36, color: TINTA }}>{T.comoJogar}</span>
      </span>
    );
  return (
    <AbsoluteFill>
      <Inventor pose={pose} trocaEm={0} falando={f < c.dur - fps} />
      <Area area={{ top: 0, height: L.quadro.height }} style={{ clipPath: `inset(0 ${(1 - escreve) * 100}% 0 0)` }}>{conteudo}</Area>
      {c.tipo === "nivel" && <><Audio src={staticFile("sfx/whoosh.wav")} volume={0.8} /><Sequence from={6} layout="none"><Audio src={staticFile("sfx/nivel.wav")} volume={0.6} /></Sequence></>}
      <Sequence from={c.tipo === "nivel" ? 10 : 2} layout="none"><Audio src={staticFile(c.audio!)} /></Sequence>
    </AbsoluteFill>
  );
};

const Cenas: React.FC<{ cenas: CenaND[] }> = ({ cenas }) => (
  <>
    {cenas.map((c, i) => (
      <Sequence key={i} from={c.from} durationInFrames={c.dur}>
        {c.tipo === "rodada" ? <Rodada c={c} /> : <Painel c={c} />}
      </Sequence>
    ))}
  </>
);

const Base: React.FC<{ dados: DadosND; layout: Layout }> = ({ dados, layout }) => {
  // o nome do nível no topo vem do nível da rodada
  const cenas = dados.cenas.map((c) => (c.tipo === "rodada" ? { ...c, nomeNivel: dados.textos.nomesNivel[c.nivel!] } : c));
  return (
    <LayoutCtx.Provider value={layout}>
      <TextosCtx.Provider value={dados.textos}>
        <AbsoluteFill>
          <Audio src={staticFile(`musica/${dados.musica ?? "treasure-hunt.mp3"}`)} loop volume={0.08} />
          <Laboratorio />
          <Cenas cenas={cenas} />
        </AbsoluteFill>
      </TextosCtx.Provider>
    </LayoutCtx.Provider>
  );
};
export const NaoDiga: React.FC<{ dados: DadosND }> = ({ dados }) => <Base dados={dados} layout={HORIZONTAL} />;
export const NaoDigaShort: React.FC<{ dados: DadosND }> = ({ dados }) => <Base dados={dados} layout={VERTICAL} />;

// Miniatura (1280x720): inventor desconfiado, 🤐 grande, título no quadro e exemplo de rodada; selo amarelo (diferente do 013)
export const NaoDigaThumb: React.FC<{ selo: string; linha1: string; linha2: string; exemplo: string; resposta: string; img: string }> = ({ selo, linha1, linha2, exemplo, resposta, img }) => (
  <AbsoluteFill style={{ width: 1920, height: 1080, scale: String(1280 / 1920), transformOrigin: "0 0" }}>
    <LayoutCtx.Provider value={HORIZONTAL}>
      <Laboratorio />
      <Inventor pose="desconfiado" trocaEm={-100} falando={false} layout={{ escala: 1.85, pisoY: 1130, centroX: 430 }} />
      <div style={{ position: "absolute", left: 1120, top: 150, width: 668, height: 656, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 14, textAlign: "center" }}>
        <div style={{ fontFamily: titulo, fontSize: 104, lineHeight: 0.98, color: TINTA }}>{linha1}<br /><span style={{ color: VERMELHO }}>{linha2}</span></div>
        <div style={{ fontFamily: caneta, fontSize: 50, color: TINTA, lineHeight: 1.1 }}>{exemplo}</div>
        <div style={{ display: "flex", alignItems: "center", gap: 12, whiteSpace: "nowrap", fontFamily: titulo, fontSize: resposta.length > 8 ? 46 : 58, color: "#fff", background: VERMELHO, padding: "4px 24px", borderRadius: 16 }}>
          <Img src={staticFile(img)} style={{ width: 70, height: 70 }} />{resposta} ❌
        </div>
      </div>
      <Img src={staticFile("emoji/1f910.svg")} style={{ position: "absolute", left: 700, top: 70, width: 230, height: 230, rotate: "12deg", filter: "drop-shadow(0 12px 18px rgba(0,0,0,.35))" }} />
      <div style={{ position: "absolute", left: 40, top: 40, fontFamily: titulo, fontSize: 86, color: "#111", background: AMARELO, padding: "6px 30px", borderRadius: 24, rotate: "-4deg", boxShadow: "0 12px 0 #a16207" }}>{selo}</div>
    </LayoutCtx.Provider>
  </AbsoluteFill>
);
