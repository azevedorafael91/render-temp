import React, { createContext, useContext } from "react";
import {
  AbsoluteFill, Img, Sequence, staticFile, useCurrentFrame, useVideoConfig, interpolate, spring,
} from "remotion";
import { Html5Audio as Audio } from "remotion";
import { loadFont } from "@remotion/google-fonts/ArchivoBlack";
import { loadFont as loadMarker } from "@remotion/google-fonts/PermanentMarker";

const { fontFamily: titulo } = loadFont("normal", { weights: ["400"], subsets: ["latin", "latin-ext"] });
const { fontFamily: caneta } = loadMarker("normal", { weights: ["400"], subsets: ["latin"] });
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

const VERDE = "#22C55E", VERMELHO = "#EF4444", AMARELO = "#FFD60A", TINTA = "#14306b";

export type Pose = "desconfiado" | "comemorando" | "surpreso" | "rindo" | "pensando" | "apontando";
export type CenaFato = {
  tipo: "intro" | "nivel" | "item" | "outro" | "gancho" | "cta"; from: number; dur: number; audio?: string;
  n?: number; total?: number; afirmacao?: string; explicacao?: string; verdade?: boolean; img?: string;
  audioA?: string; audioB?: string; revela?: number; leitura?: number;
  nivel?: string; nomeNivel?: string; cor?: string; texto?: string;
};
export type TextosFato = { rotulo: [string, string, string]; fim: string; abertura: [string, string, string]; nomesNivel?: Record<string, string> };
const TEXTOS_PADRAO: TextosFato = { rotulo: ["FATO", "FAKE", "ou"], fim: "Quantas você acertou? 👇", abertura: ["FATO", "FAKE?", "Eu leio, você decide!"] };
export type DadosFato = { fps: number; total: number; cenas: CenaFato[]; textos?: TextosFato; musica?: string; lang?: string };

// ---------- layouts: horizontal (vídeo longo, cenário do laboratório) e vertical (Shorts) ----------
// Cenário: laboratório cartoon (Gemini, 1024x572). No horizontal o quadro branco da imagem recebe o texto;
// no vertical o quadro é desenhado (moldura amarela igual) e o laboratório aparece atrás, mostrando a parede e o piso.
type Layout = {
  vertical: boolean;
  quadro: { left: number; top: number; width: number; height: number };
  cima: { top: number; height: number }; baixo: { top: number; height: number };
  inventor: { escala: number; pisoY: number; centroX: number };
  tamAfirmacao: [number, number]; tamExpl: [number, number];
};
const HORIZONTAL: Layout = {
  vertical: false,
  quadro: { left: 1120, top: 150, width: 668, height: 656 },
  cima: { top: 0, height: 360 }, baixo: { top: 380, height: 270 },
  inventor: { escala: 1.55, pisoY: 1042, centroX: 410 },
  tamAfirmacao: [72, 62], tamExpl: [38, 34],
};
const VERTICAL: Layout = {
  vertical: true,
  quadro: { left: 70, top: 270, width: 940, height: 660 },
  cima: { top: 0, height: 360 }, baixo: { top: 380, height: 260 },
  inventor: { escala: 1.42, pisoY: 1850, centroX: 330 },
  tamAfirmacao: [76, 66], tamExpl: [44, 39],
};
const LayoutCtx = createContext<Layout>(HORIZONTAL);
const TextosCtx = createContext<TextosFato>(TEXTOS_PADRAO);

// Inventor: pés cravados na linha do piso. "pes" = linha da sola em cada imagem (1024x572), medida no recorte.
const POSES: Record<Pose, { pes: number; x: number; noAr?: boolean }> = {
  desconfiado: { pes: 545, x: 514 }, surpreso: { pes: 547, x: 514 }, rindo: { pes: 548, x: 514 }, comemorando: { pes: 545, x: 511, noAr: true },
  pensando: { pes: 546, x: 512 }, apontando: { pes: 546, x: 514 },
};

// ---------- inventor: troca de pose com "pop", respiração, leve inclinação ao falar, sombra projetada ----------
export const Inventor: React.FC<{ pose: Pose; trocaEm: number; falando: boolean }> = ({ pose, trocaEm, falando }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { inventor: L } = useContext(LayoutCtx);
  const ESC = L.escala, LARG = 1024 * ESC, ALT = 572 * ESC;
  const P = POSES[pose];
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
      {/* sombra projetada: a própria silhueta deitada no piso (luz do alto, à frente) */}
      <div style={caixa}>
        <Img src={src} style={{ width: LARG, height: ALT, transformOrigin: origem, filter: "brightness(0) blur(6px)", opacity: P.noAr ? 0.14 : 0.32,
          transform: `translateY(${P.noAr ? -pulo * 0.3 : 0}px) scaleY(0.2) skewX(-42deg)` }} />
      </div>
      {!P.noAr && <div style={{ position: "absolute", left: L.centroX - 150, top: L.pisoY - 7, width: 300, height: 18, borderRadius: "50%", background: "rgba(5,15,45,.6)", filter: "blur(5px)" }} />}
      <div style={caixa}>
        <Img src={src} style={{
          width: LARG, height: ALT, transformOrigin: origem,
          filter: "brightness(1.1) saturate(1.06) contrast(0.95) sepia(0.06)",
          transform: `translateY(${pulo}px) rotate(${inclina}deg) scale(${2 - squash}, ${squash * respira})`,
        }} />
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
      {/* no vertical, o quadro branco é desenhado com a mesma moldura amarela do cenário */}
      {vertical && (
        <div style={{ position: "absolute", left: quadro.left - 22, top: quadro.top - 22, width: quadro.width + 44, height: quadro.height + 44, borderRadius: 40,
          background: "#f4f5fa", border: "22px solid #F7C531", boxShadow: "inset 0 6px 14px rgba(0,0,0,.08), 0 18px 40px rgba(60,40,0,.25)" }} />
      )}
    </AbsoluteFill>
  );
};

// texto "escrito" no quadro branco
const NoQuadro: React.FC<{ children: React.ReactNode; tam?: number; progresso?: number; area?: { top: number; height: number } }> = ({ children, tam = 44, progresso = 1, area }) => {
  const { quadro } = useContext(LayoutCtx);
  const a = area ?? { top: 0, height: quadro.height };
  return (
    <div style={{
      position: "absolute", left: quadro.left, width: quadro.width, top: quadro.top + a.top, height: a.height, padding: "10px 34px", display: "flex", alignItems: "center", justifyContent: "center", textAlign: "center",
      fontFamily: caneta, fontSize: tam, lineHeight: 1.18, color: TINTA, clipPath: `inset(0 ${(1 - progresso) * 100}% 0 0)`,
    }}>{children}</div>
  );
};

const Carimbo: React.FC<{ verdade: boolean; frame: number }> = ({ verdade, frame }) => {
  const { fps } = useVideoConfig();
  const { quadro, vertical } = useContext(LayoutCtx);
  const T = useContext(TextosCtx);
  const s = spring({ frame, fps, config: { damping: 8, stiffness: 220 } });
  const cor = verdade ? VERDE : VERMELHO;
  return (
    <div style={{
      // no canto superior direito, por cima da moldura: não tampa a afirmação
      position: "absolute", left: quadro.left + quadro.width - (vertical ? 120 : 30), top: quadro.top - (vertical ? 20 : 4), translate: "-50% -50%",
      fontFamily: titulo, fontSize: vertical ? 74 : 66, color: cor, letterSpacing: 2, padding: "0 24px", border: `9px solid ${cor}`, borderRadius: 20, whiteSpace: "nowrap",
      background: "#fff", rotate: "10deg", scale: String(interpolate(s, [0, 1], [2.4, 1])), opacity: Math.min(1, s * 1.6),
      boxShadow: "0 10px 30px rgba(0,0,0,.35)",
    }}>{verdade ? T.rotulo[0] : T.rotulo[1]}!</div>
  );
};

const Item: React.FC<{ c: CenaFato }> = ({ c }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const L = useContext(LayoutCtx);
  const T = useContext(TextosCtx);
  const revela = c.revela!, leitura = c.leitura!;
  const revelado = f >= revela;
  const escreve = interpolate(f, [2, Math.min(leitura - 4, 40)], [0, 1], clamp);
  const restante = Math.max(0, Math.ceil((revela - f) / fps));
  const explicando = revelado && f >= revela + 40;
  const pose: Pose = !revelado ? (f >= leitura ? "pensando" : "desconfiado") : explicando ? "apontando" : c.verdade ? "surpreso" : "rindo";
  const trocaPose = !revelado ? (f >= leitura ? leitura : 0) : explicando ? revela + 40 : revela;
  const falando = f < leitura - 6 || (revelado && f > revela + 4 && f < c.dur - fps * 0.9);
  const expl = interpolate(f, [revela + 14, revela + 50], [0, 1], clamp);
  const q = L.quadro;
  return (
    <AbsoluteFill>
      <Inventor pose={pose} trocaEm={trocaPose} falando={falando} />
      {/* topo: FATO ou FAKE + contador */}
      <div style={{ position: "absolute", top: L.vertical ? 140 : 30, left: L.vertical ? "50%" : 40, translate: L.vertical ? "-50% 0" : undefined, display: "flex", gap: 14, fontFamily: titulo, fontSize: 38, padding: "10px 16px", borderRadius: 18, background: "rgba(10,14,30,.72)", whiteSpace: "nowrap" }}>
        <span style={{ color: "#000", background: VERDE, padding: "4px 20px", borderRadius: 12, opacity: revelado && !c.verdade ? 0.3 : 1 }}>{T.rotulo[0]}</span>
        <span style={{ color: "#fff", alignSelf: "center" }}>{T.rotulo[2]}</span>
        <span style={{ color: "#fff", background: VERMELHO, padding: "4px 20px", borderRadius: 12, opacity: revelado && c.verdade ? 0.3 : 1 }}>{T.rotulo[1]}</span>
        {!L.vertical && <span style={{ color: "#fff", alignSelf: "center", marginLeft: 10, paddingLeft: 18, borderLeft: "2px solid rgba(255,255,255,.25)" }}>{c.n}<span style={{ color: "#9fb3d8" }}>/{c.total}</span></span>}
      </div>
      <NoQuadro area={L.cima} tam={c.afirmacao!.length > 45 ? L.tamAfirmacao[1] : L.tamAfirmacao[0]} progresso={escreve}>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
          <Img src={staticFile(c.img!)} style={{ width: 58, height: 58 }} />
          <span>{c.afirmacao}</span>
        </div>
      </NoQuadro>
      {revelado && <Carimbo verdade={!!c.verdade} frame={f - revela} />}
      <div style={{ position: "absolute", left: q.left + 60, width: q.width - 120, top: q.top + L.cima.height + 8, height: 5, borderRadius: 3, background: "rgba(20,48,107,.25)" }} />
      {!revelado && f >= leitura && (
        <div style={{ position: "absolute", left: q.left + q.width / 2 - 85, top: q.top + L.baixo.top + L.baixo.height / 2 - 85, width: 170, height: 170, borderRadius: "50%", background: "rgba(10,14,30,.85)", border: `10px solid ${AMARELO}`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: titulo, fontSize: 92, color: "#fff", scale: String(1 + 0.05 * Math.sin(f / 3)) }}>{restante}</div>
      )}
      {revelado && (
        <NoQuadro area={L.baixo} tam={c.explicacao!.length > 95 ? L.tamExpl[1] : L.tamExpl[0]} progresso={expl}>
          <span style={{ color: c.verdade ? "#15803d" : "#b91c1c" }}>{c.explicacao}</span>
        </NoQuadro>
      )}
      {/* quebra de ritmo a cada 6 itens (~1m40): a bolinha de energia entra no canto com o placar parcial */}
      {!L.vertical && c.n! % 6 === 0 && c.n! < c.total! && <Bolinha c={c} />}
      <Audio src={staticFile("sfx/whoosh.wav")} volume={0.6} />
      <Sequence from={4} layout="none"><Audio src={staticFile(c.audioA!)} /></Sequence>
      {Array.from({ length: 5 }, (_, i) => leitura + i * fps).map((t) => (
        <Sequence key={t} from={t} durationInFrames={10} layout="none"><Audio src={staticFile("sfx/tick.wav")} volume={0.7} /></Sequence>
      ))}
      <Sequence from={revela} layout="none"><Audio src={staticFile(c.verdade ? "sfx/ding.wav" : "sfx/fake.wav")} volume={0.8} /></Sequence>
      <Sequence from={revela + 10} layout="none"><Audio src={staticFile(c.audioB!)} /></Sequence>
    </AbsoluteFill>
  );
};

// Bolinha de energia (ajudante): aparece durante a explicação com o placar parcial e some antes do próximo item
const Bolinha: React.FC<{ c: CenaFato }> = ({ c }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const T = useContext(TextosCtx);
  const ini = c.revela! + 20, fim = c.dur - 6;
  if (f < ini || f > fim) return null;
  const entra = spring({ frame: f - ini, fps, config: { damping: 10, stiffness: 160 } });
  const sai = interpolate(f, [fim - 8, fim], [1, 0], clamp);
  const flutua = Math.sin(f / 7) * 10;
  const pt = T.rotulo[2] === "ou";
  const expr = ["dica", "pensando", "rindo", "surpresa", "comemorando"][(c.n! / 6 - 1) % 5];
  return (
    <div style={{ position: "absolute", left: 600, top: 30, opacity: sai, translate: `0 ${(1 - entra) * -260 + flutua}px`, display: "flex", alignItems: "center", gap: 6 }}>
      <Img src={staticFile(`mascote/bolinha/${expr}.png`)} style={{ width: 300, height: 260, objectFit: "cover", objectPosition: "50% 42%", scale: "1.55", marginRight: -30 }} />
      <div style={{ position: "relative", zIndex: 1, fontFamily: titulo, fontSize: 30, lineHeight: 1.15, color: "#0b1220", background: "#fff", padding: "12px 18px", borderRadius: 18, boxShadow: "0 8px 20px rgba(0,0,0,.25)", whiteSpace: "nowrap" }}>
        {pt ? `Já foram ${c.n}!` : `${c.n} down!`}<br /><span style={{ fontSize: 24, color: "#475569" }}>{pt ? "Quantas você acertou?" : "How many did you get?"}</span>
      </div>
      <Sequence from={ini} durationInFrames={20} layout="none"><Audio src={staticFile("sfx/nivel.wav")} volume={0.35} /></Sequence>
    </div>
  );
};

// telas sem item: abertura, nível, final, gancho e CTA dos Shorts (texto grande no quadro)
const Painel: React.FC<{ c: CenaFato }> = ({ c }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const T = useContext(TextosCtx);
  const escreve = interpolate(f, [4, 26], [0, 1], clamp);
  const pose: Pose = c.tipo === "outro" || c.tipo === "cta" || c.tipo === "nivel" ? "comemorando" : "desconfiado";
  const conteudo =
    c.tipo === "nivel" ? <span style={{ fontFamily: titulo }}><span style={{ fontSize: 44, color: TINTA }}>{T.rotulo[2] === "ou" ? "NÍVEL" : "LEVEL"}</span><br /><span style={{ fontSize: 110, color: c.cor, textShadow: "0 5px 0 rgba(0,0,0,.25)" }}>{c.nomeNivel}</span></span>
    : c.tipo === "outro" || c.tipo === "cta" ? <span style={{ fontSize: 58 }}>{T.fim}</span>
    : c.tipo === "gancho" ? <span style={{ fontSize: 70 }}>{c.texto}</span>
    : <span style={{ fontSize: 96, lineHeight: 1.05 }}><span style={{ color: "#15803d" }}>{T.abertura[0]}</span> {T.rotulo[2]}<br /><span style={{ color: "#c81e1e" }}>{T.abertura[1]}</span><br /><span style={{ fontSize: 46 }}>{T.abertura[2]}</span></span>;
  return (
    <AbsoluteFill>
      <Inventor pose={pose} trocaEm={0} falando={f < c.dur - fps} />
      <NoQuadro progresso={escreve}>{conteudo}</NoQuadro>
      {c.tipo === "nivel" && <><Audio src={staticFile("sfx/whoosh.wav")} volume={0.8} /><Sequence from={6} layout="none"><Audio src={staticFile("sfx/nivel.wav")} volume={0.6} /></Sequence></>}
      <Sequence from={c.tipo === "nivel" ? 10 : 2} layout="none"><Audio src={staticFile(c.audio!)} /></Sequence>
    </AbsoluteFill>
  );
};

const Cenas: React.FC<{ cenas: CenaFato[] }> = ({ cenas }) => (
  <>
    {cenas.map((c, i) => (
      <Sequence key={i} from={c.from} durationInFrames={c.dur}>
        {c.tipo === "item" ? <Item c={c} /> : <Painel c={c} />}
      </Sequence>
    ))}
  </>
);

export const FatoOuFake: React.FC<{ dados: DadosFato }> = ({ dados }) => (
  <LayoutCtx.Provider value={HORIZONTAL}>
    <TextosCtx.Provider value={dados.textos ?? TEXTOS_PADRAO}>
      <AbsoluteFill>
        <Audio src={staticFile(`musica/${dados.musica ?? "fun-vibe.mp3"}`)} loop volume={0.09} />
        <Laboratorio />
        <Cenas cenas={dados.cenas} />
      </AbsoluteFill>
    </TextosCtx.Provider>
  </LayoutCtx.Provider>
);

// Short vertical (1080x1920): mesma cena, quadro desenhado em cima e inventor no piso embaixo
export const FatoShort: React.FC<{ dados: DadosFato }> = ({ dados }) => (
  <LayoutCtx.Provider value={VERTICAL}>
    <TextosCtx.Provider value={dados.textos ?? TEXTOS_PADRAO}>
      <AbsoluteFill>
        <Audio src={staticFile(`musica/${dados.musica ?? "fun-vibe.mp3"}`)} loop volume={0.09} />
        <Laboratorio />
        <Cenas cenas={dados.cenas} />
      </AbsoluteFill>
    </TextosCtx.Provider>
  </LayoutCtx.Provider>
);

// Miniatura (1280x720): inventor surpreso + "99% ERRAM" + quadro com o título
export const FatoThumb: React.FC<{ lang: string; selo: string; linha1: string; linha2: string; exemplo: string; img: string }> = ({ selo, linha1, linha2, exemplo, img }) => (
  <AbsoluteFill style={{ width: 1920, height: 1080, scale: String(1280 / 1920), transformOrigin: "0 0" }}>
    <LayoutCtx.Provider value={{ ...HORIZONTAL, inventor: { escala: 1.85, pisoY: 1130, centroX: 430 } }}>
      <Laboratorio />
      <Inventor pose="surpreso" trocaEm={-100} falando={false} />
      <div style={{ position: "absolute", left: 1120, top: 150, width: 668, height: 656, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 18, textAlign: "center" }}>
        <div style={{ fontFamily: titulo, fontSize: 118, lineHeight: 0.95 }}><span style={{ color: "#16a34a" }}>{linha1}</span><br /><span style={{ color: "#dc2626" }}>{linha2}</span></div>
        <div style={{ display: "flex", alignItems: "center", gap: 14, fontFamily: caneta, fontSize: 62, lineHeight: 1.1, color: TINTA }}><Img src={staticFile(img)} style={{ width: 84, height: 84 }} />{exemplo}</div>
      </div>
      <div style={{ position: "absolute", left: 40, top: 40, fontFamily: titulo, fontSize: 96, color: "#fff", background: VERMELHO, padding: "6px 34px", borderRadius: 24, rotate: "-4deg", boxShadow: "0 12px 0 #7f1d1d" }}>{selo}</div>
    </LayoutCtx.Provider>
  </AbsoluteFill>
);

// ---------- miniaturas alternativas para Teste A/B (pergunta curta gigante + botões FATO/FAKE) ----------
export const FatoThumbAB: React.FC<{ selo: string; pergunta: string; emojis: string[]; pose: Pose; fundo: "amarelo" | "lab"; rotulos: [string, string] }> = ({ selo, pergunta, emojis, pose, fundo, rotulos }) => (
  <AbsoluteFill style={{ width: 1920, height: 1080, scale: String(1280 / 1920), transformOrigin: "0 0", overflow: "hidden" }}>
    <LayoutCtx.Provider value={{ ...HORIZONTAL, inventor: { escala: 1.95, pisoY: 1180, centroX: 1560 } }}>
      {fundo === "lab" ? <Laboratorio /> : (
        <AbsoluteFill style={{ background: "radial-gradient(circle at 30% 45%, #FFE66D 0%, #FFC300 55%, #F59E0B 100%)" }}>
          <AbsoluteFill style={{ background: "repeating-conic-gradient(from 0deg at 30% 45%, rgba(255,255,255,.16) 0deg 8deg, transparent 8deg 20deg)" }} />
        </AbsoluteFill>
      )}
      {fundo === "lab" && <AbsoluteFill style={{ background: "linear-gradient(90deg, rgba(10,25,70,.82) 0%, rgba(10,25,70,.6) 55%, transparent 75%)" }} />}
      <Inventor pose={pose} trocaEm={-100} falando={false} />
      <div style={{ position: "absolute", left: 70, top: 215, width: 1150, display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 22 }}>
        <div style={{ display: "flex", gap: 20 }}>{emojis.map((e) => <Img key={e} src={staticFile(`emoji/${e}.svg`)} style={{ width: 190, height: 190, filter: "drop-shadow(0 14px 10px rgba(0,0,0,.3))" }} />)}</div>
        <div style={{ fontFamily: titulo, fontSize: pergunta.length > 28 ? 96 : 112, lineHeight: 1.0, color: fundo === "lab" ? "#fff" : "#111", textTransform: "uppercase",
          WebkitTextStroke: fundo === "lab" ? "0" : "0", textShadow: fundo === "lab" ? "0 8px 0 #0a1946" : "0 6px 0 rgba(255,255,255,.55)" }}>{pergunta}</div>
        <div style={{ display: "flex", gap: 30, marginTop: 10 }}>
          <div style={{ fontFamily: titulo, fontSize: 92, color: "#fff", background: "#16a34a", padding: "8px 40px", borderRadius: 26, boxShadow: "0 12px 0 #14532d" }}>✓ {rotulos[0]}</div>
          <div style={{ fontFamily: titulo, fontSize: 92, color: "#fff", background: "#dc2626", padding: "8px 40px", borderRadius: 26, boxShadow: "0 12px 0 #7f1d1d" }}>✗ {rotulos[1]}</div>
        </div>
      </div>
      <div style={{ position: "absolute", left: 40, top: 34, fontFamily: titulo, fontSize: 96, color: "#fff", background: VERMELHO, padding: "6px 34px", borderRadius: 24, rotate: "-4deg", boxShadow: "0 12px 0 #7f1d1d" }}>{selo}</div>
    </LayoutCtx.Provider>
  </AbsoluteFill>
);
