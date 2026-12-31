// Formato "maisoumenos" (026 Mais ou Menos? Edição de Natal): dois itens lado a lado, o da esquerda mostra o número e o da direita esconde ("?").
// Pergunta "tem MAIS ou MENOS?", contagem, o número da direita sobe como contador e aparece ✔ MAIS / ✔ MENOS, e a narradora conta uma curiosidade.
// 4 níveis de dificuldade, placar "quantas você acertou?" a cada ~60–90 s, pedido de inscrição cedo, no meio e no fim. Shorts verticais empilhados (item de cima / de baixo).
// Só texto, emoji (Twemoji), cenários de public/natal e a nossa bolinha de Natal: nada de imagem de terceiros.
import React, { createContext, useContext } from "react";
import { AbsoluteFill, Easing, Img, Sequence, random, staticFile, useCurrentFrame, useVideoConfig, interpolate, spring } from "remotion";
import { Html5Audio as Audio } from "remotion";
import { loadFont } from "@remotion/google-fonts/LuckiestGuy";
import { loadFont as loadFredoka } from "@remotion/google-fonts/Fredoka";

const { fontFamily: titulo } = loadFont("normal", { weights: ["400"], subsets: ["latin", "latin-ext"] });
const { fontFamily: texto } = loadFredoka("normal", { weights: ["500", "600", "700"], subsets: ["latin", "latin-ext"] });
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const AMARELO = "#FFD23F", VERMELHO = "#E11D2A", TINTA = "#0b1530", VERDE = "#16a34a", LARANJA = "#ea580c";
const TT = { fontFamily: titulo, textTransform: "uppercase" } as const;
const CENARIO_PADRAO = "natal/sala-lareira.jpg";

type Pose = "acenando" | "pensando" | "comemorando" | "surpresa";
export type ItemM = { emoji: string; nome: string; nota?: string; un?: string; fmt: string };
export type CenaM = {
  tipo: "intro" | "nivel" | "placar" | "inscricao" | "item" | "outro" | "gancho" | "cta"; from: number; dur: number; audio?: string; fala?: string; cenario?: string;
  n?: number; total?: number; nivel?: number; nivelNome?: string; conta?: number; rot?: string; rotEmoji?: string;
  A?: ItemM; B?: ItemM; vB?: number; resultado?: "mais" | "menos"; cur?: string; lang?: string;
  audioQ?: string; audioB?: string; leitura?: number; revela?: number; texto?: string; feitas?: number;
};
export type TextosM = { titulo: [string, string]; sub: string; selo: string; pergunta: { pre: string; mais: string; ou: string; menos: string };
  mais: string; menos: string; nivelTxt: string; niveis: string[]; fim: string; subs: string; placar: string; placarSub: string; emojiIntro: string; cedo: string; meio: string };
export type DadosM = { fps: number; total: number; cenas: CenaM[]; textos: TextosM; musica?: string };

type Layout = { vertical: boolean; cardA: { left: number; top: number; w: number; h: number }; cardB: { left: number; top: number; w: number; h: number }; vs: { x: number; y: number };
  topo: number; rot: number; fonte: { emoji: number; nome: number; nota: number; valor: number; un: number; badge: number }; baixo: { left: number; right: number; top: number; h: number };
  conta: { x: number; y: number }; bola: { x: number; y: number; larg: number }; painel: { left: number; right: number; top: number; bottom: number } };
const H: Layout = { vertical: false, cardA: { left: 90, top: 215, w: 830, h: 560 }, cardB: { left: 1000, top: 215, w: 830, h: 560 }, vs: { x: 960, y: 495 }, topo: 24, rot: 138,
  fonte: { emoji: 205, nome: 62, nota: 34, valor: 116, un: 44, badge: 68 }, baixo: { left: 520, right: 330, top: 815, h: 215 }, conta: { x: 1700, y: 925 },
  bola: { x: 250, y: 935, larg: 640 }, painel: { left: 470, right: 70, top: 130, bottom: 120 } };
const V: Layout = { vertical: true, cardA: { left: 60, top: 305, w: 960, h: 500 }, cardB: { left: 60, top: 850, w: 960, h: 500 }, vs: { x: 540, y: 828 }, topo: 80, rot: 215,
  fonte: { emoji: 180, nome: 58, nota: 30, valor: 104, un: 40, badge: 64 }, baixo: { left: 50, right: 50, top: 1385, h: 240 }, conta: { x: 830, y: 1710 },
  bola: { x: 250, y: 1790, larg: 560 }, painel: { left: 40, right: 40, top: 300, bottom: 560 } };
const LayoutCtx = createContext<Layout>(H);
const TextosCtx = createContext<TextosM | null>(null);
const useT = () => useContext(TextosCtx)!;
const Em: React.FC<{ arq: string; tam: number; style?: React.CSSProperties }> = ({ arq, tam, style }) => <Img src={staticFile(arq.includes("/") ? arq : `emoji/${arq}.svg`)} style={{ width: tam, height: tam, ...style }} />;

// 12345 → "12.345" (pt) ou "12,345" (en)
export const formatar = (n: number, lang?: string) => Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, lang === "en" ? "," : ".");

// ---------- fundo: cenário do nível + neve ----------
const Neve: React.FC<{ qtd?: number }> = ({ qtd = 70 }) => {
  const f = useCurrentFrame();
  const { width, height } = useVideoConfig();
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      {Array.from({ length: qtd }, (_, i) => {
        const tam = 4 + random(`t${i}`) * 9, vel = 0.8 + random(`v${i}`) * 1.8 + tam * 0.12;
        const y = ((random(`y${i}`) * (height + 40) + f * vel) % (height + 40)) - 20;
        const x = random(`x${i}`) * width + Math.sin(f / (30 + random(`s${i}`) * 40) + i) * 26;
        return <div key={i} style={{ position: "absolute", left: x, top: y, width: tam, height: tam, borderRadius: "50%", background: "#fff",
          opacity: 0.45 + random(`o${i}`) * 0.45, filter: tam > 10 ? "blur(1.5px)" : undefined, boxShadow: "0 0 6px rgba(255,255,255,.6)" }} />;
      })}
    </AbsoluteFill>
  );
};
const Fundo: React.FC<{ cenas: CenaM[] }> = ({ cenas }) => {
  const f = useCurrentFrame();
  const { vertical } = useContext(LayoutCtx);
  let src = cenas.find((c) => c.cenario)?.cenario ?? CENARIO_PADRAO;
  for (const c of cenas) if (c.from <= f && c.cenario) src = c.cenario;
  return (
    <AbsoluteFill style={{ overflow: "hidden", background: "#1a0f2e" }}>
      <Img src={staticFile(src)} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: vertical ? "30% 50%" : "50% 50%",
        scale: String(1.05 + 0.02 * Math.sin(f / 200)), filter: "saturate(1.05) brightness(0.62) contrast(1.04) blur(2px)" }} />
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(10,20,60,.35), rgba(30,10,40,.25) 60%, rgba(5,5,25,.5))" }} />
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 50%, transparent 50%, rgba(0,0,0,.5) 100%)" }} />
      <Neve />
    </AbsoluteFill>
  );
};

// ---------- bolinha de Natal ----------
const Bolinha: React.FC<{ pose: Pose; trocaEm: number; falando: boolean }> = ({ pose, trocaEm, falando }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const L = useContext(LayoutCtx).bola;
  const pop = spring({ frame: f - trocaEm, fps, config: { damping: 9, stiffness: 170 } });
  const alt = L.larg * (572 / 1024);
  const flutua = Math.sin(f / 14) * 12, gira = falando ? Math.sin(f / 4) * 2.2 : Math.sin(f / 25) * 1;
  const s = interpolate(pop, [0, 1], [0.86, 1]) * (falando ? 1 + 0.015 * Math.sin(f / 2.6) : 1);
  return <Img src={staticFile(`mascote/bolinha-natal/${pose}.png`)} style={{ position: "absolute", width: L.larg, height: alt, left: L.x - L.larg / 2, top: L.y - alt / 2,
    transform: `translateY(${flutua}px) rotate(${gira}deg) scale(${s})`, filter: "drop-shadow(0 0 26px rgba(120,200,255,.5))" }} />;
};

const Topo: React.FC<{ c: CenaM }> = ({ c }) => {
  const L = useContext(LayoutCtx);
  const T = useT();
  const longo = (c.total ?? 0) > 20;
  const nb = T.niveis.length;
  return (
    <div style={{ position: "absolute", top: L.topo, left: 0, right: 0, display: "flex", flexDirection: "column", alignItems: "center", gap: 10 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 18, ...TT, fontSize: L.vertical ? 44 : 40, color: "#fff", whiteSpace: "nowrap",
        background: "rgba(5,10,35,.78)", padding: "10px 24px 4px", borderRadius: 20, border: `3px solid ${AMARELO}` }}>
        <span style={{ color: AMARELO }}>{T.titulo[0]} {T.titulo[1]}</span>
        {longo && !L.vertical && <span>{T.nivelTxt} {c.nivel}: {T.niveis[c.nivel! - 1]}</span>}
        <span style={{ paddingLeft: 18, borderLeft: "2px solid rgba(255,255,255,.3)" }}>{c.n}<span style={{ color: "#ffd9a0" }}>/{c.total}</span></span>
      </div>
      {longo && (
        <div style={{ display: "flex", gap: 8 }}>{Array.from({ length: nb }, (_, i) => {
          const por = c.total! / nb;
          const feito = Math.min(por, Math.max(0, c.n! - i * por));
          return <div key={i} style={{ width: L.vertical ? 100 : 140, height: 14, borderRadius: 7, background: "rgba(255,255,255,.22)", overflow: "hidden" }}>
            <div style={{ width: `${(feito / por) * 100}%`, height: "100%", background: i < 2 ? AMARELO : i < 3 ? "#ff9a45" : "#ff3b3b" }} /></div>;
        })}</div>
      )}
    </div>
  );
};

// cartão de um item: emoji grande, nome e valor (número, "?" ou contador)
const Cartao: React.FC<{ item: ItemM; pos: Layout["cardA"]; lado: "A" | "B"; valor: React.ReactNode; borda: string; entra: number; selo?: React.ReactNode }> = ({ item, pos, lado, valor, borda, entra, selo }) => {
  const L = useContext(LayoutCtx);
  const F = L.fonte;
  const de = lado === "A" ? -1 : 1;
  const dx = L.vertical ? 0 : de * (1 - entra) * 300, dy = L.vertical ? de * (1 - entra) * 160 : 0;
  return (
    <div style={{ position: "absolute", left: pos.left, top: pos.top, width: pos.w, height: pos.h, borderRadius: 40, background: "linear-gradient(180deg,#fffaf0,#f7e8cc)",
      border: `10px solid ${borda}`, boxShadow: "0 18px 40px rgba(0,0,0,.45)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
      gap: 4, translate: `${dx}px ${dy}px`, opacity: Math.min(1, entra * 1.6) }}>
      <Em arq={item.emoji} tam={F.emoji} style={{ filter: "drop-shadow(0 10px 12px rgba(0,0,0,.3))" }} />
      <div style={{ ...TT, fontSize: item.nome.length > 17 ? F.nome * 0.84 : F.nome, color: TINTA, lineHeight: 1.05, whiteSpace: "nowrap" }}>{item.nome}</div>
      <div style={{ fontFamily: texto, fontWeight: 600, fontSize: F.nota, color: "#6b4a2a", height: F.nota * 1.25 }}>{item.nota ?? ""}</div>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "center", height: F.valor * 1.05 }}>{valor}</div>
      <div style={{ ...TT, fontSize: F.un, color: "#b45309", height: F.un * 1.15, lineHeight: 1.1 }}>{item.un ?? ""}</div>
      {selo}
    </div>
  );
};

const Check: React.FC<{ tam: number }> = ({ tam }) => (
  <svg width={tam} height={tam} viewBox="0 0 24 24"><path d="M3.5 12.5l5.5 5.5L20.5 6" stroke="#fff" strokeWidth={4.2} strokeLinecap="round" strokeLinejoin="round" fill="none" /></svg>
);

const Item: React.FC<{ c: CenaM }> = ({ c }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const L = useContext(LayoutCtx);
  const T = useT();
  const F = L.fonte;
  const revelado = f >= c.revela!, contando = f >= c.leitura! && !revelado;
  const entra = spring({ frame: f, fps, config: { damping: 13, stiffness: 150 } });
  const entraB = spring({ frame: f - 6, fps, config: { damping: 13, stiffness: 150 } });
  const s = spring({ frame: f - c.revela!, fps, config: { damping: 9, stiffness: 200 } });
  const restante = Math.max(0, Math.ceil((c.revela! - f) / fps));
  const prog = interpolate(f, [c.leitura!, c.revela!], [1, 0], clamp);
  const cur = interpolate(f, [c.revela! + fps * 1.7, c.revela! + fps * 2.3], [0, 1], clamp);
  const tc = interpolate(f, [c.revela! + 3, c.revela! + fps * 1.4], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  const mais = c.resultado === "mais";
  const corRes = mais ? VERDE : LARANJA;
  const pose: Pose = revelado ? (mais ? "comemorando" : "surpresa") : "pensando";
  const subindo = revelado && tc < 1;
  const balanco = contando ? Math.sin(f / 4) * 5 : 0;
  const numeroA = <span style={{ ...TT, fontSize: F.valor, color: TINTA, lineHeight: 1 }}>{c.A!.fmt}</span>;
  const valorB = revelado
    ? (<span style={{ display: "flex", alignItems: "center", gap: 14 }}>
      <Em arq={mais ? "emoji/2b06.svg" : "emoji/2b07.svg"} tam={F.valor * 0.62} style={{ scale: String(interpolate(s, [0, 1], [0.3, 1])) }} />
      <span style={{ ...TT, fontSize: F.valor, color: subindo ? "#a16207" : corRes, lineHeight: 1 }}>{formatar(c.vB! * tc, c.lang)}</span></span>)
    : (<span style={{ display: "flex", alignItems: "center", gap: 18 }}>
      <Em arq="emoji/2b06.svg" tam={F.valor * 0.55} style={{ translate: `0 ${Math.sin(f / 5) * 6}px` }} />
      <span style={{ ...TT, fontSize: F.valor * 1.3, color: "#d97706", lineHeight: 0.9, rotate: `${balanco}deg`, scale: String(1 + 0.06 * Math.sin(f / 4)) }}>?</span>
      <Em arq="emoji/2b07.svg" tam={F.valor * 0.55} style={{ translate: `0 ${-Math.sin(f / 5) * 6}px` }} /></span>);
  const selo = revelado && (
    <div style={{ position: "absolute", top: L.vertical ? -34 : -30, right: L.vertical ? 14 : -14, display: "flex", alignItems: "center", gap: 10, ...TT, fontSize: F.badge, color: "#fff",
      background: corRes, padding: "10px 30px 4px 20px", borderRadius: 22, border: "6px solid #fff", boxShadow: "0 12px 24px rgba(0,0,0,.45)",
      rotate: "5deg", scale: String(interpolate(s, [0, 1], [0.2, 1])) }}>
      <Check tam={F.badge * 0.85} />{mais ? T.mais : T.menos}</div>);
  const B = L.cardB;
  return (
    <AbsoluteFill>
      <Topo c={c} />
      {/* rótulo da métrica */}
      <div style={{ position: "absolute", top: L.rot, left: 0, right: 0, display: "flex", justifyContent: "center", opacity: entra }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14, ...TT, fontSize: L.vertical ? 52 : 50, color: AMARELO, background: "rgba(5,10,35,.78)", padding: "6px 30px 0", borderRadius: 18, border: "3px solid rgba(255,255,255,.35)" }}>
          <Em arq={c.rotEmoji!} tam={L.vertical ? 56 : 54} />{c.rot}</div>
      </div>
      <Cartao item={c.A!} pos={L.cardA} lado="A" valor={numeroA} borda="#1d4ed8" entra={entra} />
      <Cartao item={c.B!} pos={{ ...B }} lado="B" valor={valorB} borda={revelado ? corRes : AMARELO} entra={entraB} selo={selo} />
      <div style={{ position: "absolute", left: L.vs.x - 50, top: L.vs.y - 50, width: 100, height: 100, borderRadius: "50%", background: VERMELHO, border: "6px solid #fff", display: "flex", alignItems: "center", justifyContent: "center",
        ...TT, fontSize: 44, color: "#fff", paddingTop: 6, boxShadow: "0 8px 18px rgba(0,0,0,.45)", scale: String(entra) }}>VS</div>
      {/* embaixo: pergunta → resultado → curiosidade */}
      {!revelado && (
        <div style={{ position: "absolute", left: L.baixo.left, right: L.baixo.right, top: L.baixo.top, height: L.baixo.h, display: "flex", alignItems: "center", justifyContent: "center", opacity: entra, scale: String(1 + 0.02 * Math.sin(f / 6)) }}>
          <div style={{ ...TT, fontSize: L.vertical ? 74 : 92, lineHeight: 1.05, textAlign: "center", color: "#fff", WebkitTextStroke: "7px #061334", paintOrder: "stroke fill", textShadow: "0 8px 0 rgba(0,0,0,.35)" }}>
            {T.pergunta.pre} <span style={{ color: "#4ade80" }}>{T.pergunta.mais}</span> {T.pergunta.ou} <span style={{ color: "#fb923c" }}>{T.pergunta.menos}</span>?</div>
        </div>
      )}
      {revelado && (
        <>
          <div style={{ position: "absolute", left: L.baixo.left, right: L.baixo.right, top: L.baixo.top, height: L.baixo.h, display: "flex", alignItems: "center", justifyContent: "center", opacity: 1 - cur }}>
            <div style={{ ...TT, fontSize: L.vertical ? 130 : 150, color: mais ? "#4ade80" : "#fb923c", WebkitTextStroke: "9px #061334", paintOrder: "stroke fill", scale: String(interpolate(s, [0, 1], [0.3, 1])) }}>{mais ? T.mais : T.menos}!</div>
          </div>
          <div style={{ position: "absolute", left: L.baixo.left, right: L.baixo.right, top: L.baixo.top, minHeight: L.vertical ? 200 : 170, display: "flex", alignItems: "center", gap: 18,
            padding: "16px 28px", borderRadius: 26, background: "rgba(255,250,235,.97)", boxShadow: "0 14px 30px rgba(0,0,0,.4)", opacity: cur, translate: `0 ${(1 - cur) * 30}px` }}>
            <Em arq="emoji/1f4a1.svg" tam={L.vertical ? 76 : 64} />
            <span style={{ fontFamily: texto, fontWeight: 600, fontSize: L.vertical ? 46 : (c.cur!.length > 85 ? 42 : 48), lineHeight: 1.18, color: TINTA }}>{c.cur}</span>
          </div>
        </>
      )}
      {contando && (
        <div style={{ position: "absolute", left: L.conta.x - 105, top: L.conta.y - 105, width: 210, height: 210, borderRadius: "50%", background: `conic-gradient(${AMARELO} ${prog * 360}deg, rgba(255,255,255,.2) 0)`,
          display: "flex", alignItems: "center", justifyContent: "center", scale: String(1 + 0.05 * Math.sin(f / 3)) }}>
          <div style={{ width: 166, height: 166, borderRadius: "50%", background: TINTA, display: "flex", alignItems: "center", justifyContent: "center", ...TT, fontSize: 104, color: "#fff", paddingTop: 10 }}>{restante}</div>
        </div>
      )}
      <Bolinha pose={pose} trocaEm={revelado ? c.revela! : 0} falando={f < c.leitura! || (revelado && f > c.revela! + 8 && f < c.dur - fps)} />
      <Audio src={staticFile("sfx/whoosh.wav")} volume={0.45} />
      <Sequence from={4} layout="none"><Audio src={staticFile(c.audioQ!)} /></Sequence>
      <Sequence from={c.leitura!} durationInFrames={c.conta! * fps} layout="none"><Audio src={staticFile(`sfx/contagem-${c.conta}.wav`)} volume={0.7} /></Sequence>
      <Sequence from={c.revela!} layout="none"><Audio src={staticFile("sfx/revela.wav")} volume={0.65} /></Sequence>
      <Sequence from={c.revela! + 8} layout="none"><Audio src={staticFile(c.audioB!)} /></Sequence>
    </AbsoluteFill>
  );
};

const Painel: React.FC<{ c: CenaM }> = ({ c }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const T = useT();
  const L = useContext(LayoutCtx);
  const s = spring({ frame: f - 2, fps, config: { damping: 12, stiffness: 140 } });
  const pulsa = 1 + 0.03 * Math.sin(f / 5);
  const Inscrever = () => (
    <div style={{ display: "flex", alignItems: "center", gap: 14, ...TT, fontSize: 56, color: "#fff", background: "#e00", padding: "14px 34px 6px", borderRadius: 18, scale: String(pulsa), boxShadow: "0 8px 0 #8a0000" }}>
      <Em arq="emoji/1f514.svg" tam={58} />{T.subs}</div>
  );
  const Medidor = () => {
    const nb = T.niveis.length;
    return (
      <div style={{ display: "flex", gap: 10 }}>{Array.from({ length: nb }, (_, i) => {
        const aceso = i < c.nivel! && f >= 8 + i * 3;
        const cor = i < 2 ? AMARELO : i < 3 ? "#ff9a45" : "#ff2d2d";
        return <div key={i} style={{ width: L.vertical ? 120 : 130, height: 36, borderRadius: 10, background: aceso ? cor : "rgba(255,255,255,.2)",
          boxShadow: aceso ? `0 0 18px ${cor}` : undefined, scale: aceso && i === c.nivel! - 1 ? String(1 + 0.08 * Math.sin(f / 3)) : undefined }} />;
      })}</div>
    );
  };
  const contorno = (px: number): React.CSSProperties => ({ WebkitTextStroke: `${px}px #061334`, paintOrder: "stroke fill" });
  let conteudo: React.ReactNode;
  if (c.tipo === "nivel") {
    conteudo = (<>
      <span style={{ ...TT, fontSize: 64, color: AMARELO }}>{T.nivelTxt} {c.nivel}/{T.niveis.length}</span>
      <span style={{ ...TT, fontSize: L.vertical ? 130 : 170, lineHeight: 1, color: "#fff", ...contorno(8) }}>{c.nivelNome}</span>
      <Medidor />
      <span style={{ ...TT, fontSize: 56, color: "#fff" }}>⏱ {c.conta}s</span>
    </>);
  } else if (c.tipo === "placar") {
    conteudo = (<>
      <Em arq="emoji/1f4dd.svg" tam={150} style={{ rotate: `${Math.sin(f / 8) * 8}deg` }} />
      <span style={{ ...TT, fontSize: L.vertical ? 96 : 112, lineHeight: 1.02, color: AMARELO, ...contorno(7) }}>{T.placar}</span>
      <span style={{ ...TT, fontSize: 64, color: "#fff", ...contorno(5) }}>{T.placarSub} · {c.feitas}/{c.total}</span>
    </>);
  } else if (c.tipo === "inscricao") {
    conteudo = (<>
      <span style={{ ...TT, fontSize: 120, color: AMARELO, ...contorno(7) }}>{c.feitas}/{c.total}</span>
      <Inscrever />
    </>);
  } else if (c.tipo === "outro" || c.tipo === "cta") {
    conteudo = (<>
      <Em arq="emoji/1f3c6.svg" tam={170} />
      <span style={{ ...TT, fontSize: L.vertical ? 92 : 104, lineHeight: 1.05, color: "#fff", ...contorno(6) }}>{c.tipo === "cta" ? c.texto : T.fim}</span>
      <Inscrever />
    </>);
  } else if (c.tipo === "gancho") {
    conteudo = <span style={{ ...TT, fontSize: 116, lineHeight: 1.05, color: AMARELO, ...contorno(7), scale: String(pulsa) }}>{c.texto}</span>;
  } else {
    conteudo = (<>
      <Em arq={T.emojiIntro} tam={170} style={{ rotate: `${Math.sin(f / 8) * 10}deg` }} />
      <span style={{ ...TT, fontSize: L.vertical ? 160 : 200, lineHeight: 0.9, color: AMARELO, ...contorno(9) }}>{T.titulo[0]}</span>
      <span style={{ ...TT, fontSize: L.vertical ? 130 : 160, lineHeight: 0.9, color: "#fff", ...contorno(8) }}>{T.titulo[1]}</span>
      <span style={{ ...TT, fontSize: 64, color: "#4ade80", ...contorno(5) }}>{T.sub}</span>
    </>);
  }
  const P = L.painel;
  const pose: Pose = c.tipo === "intro" ? "acenando" : c.tipo === "gancho" || (c.tipo === "nivel" && c.nivel === 4) ? "surpresa" : c.tipo === "nivel" ? "pensando" : "comemorando";
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", left: P.left, right: P.right, top: P.top, bottom: P.bottom, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 24,
        textAlign: "center", padding: "20px 30px", borderRadius: 44, background: "rgba(8,20,50,.66)", border: "4px solid rgba(255,255,255,.28)", boxShadow: "0 18px 40px rgba(0,0,0,.4)",
        scale: String(interpolate(s, [0, 1], [0.8, 1])), opacity: Math.min(1, s * 1.5) }}>{conteudo}</div>
      <Bolinha pose={pose} trocaEm={0} falando={f < c.dur - fps} />
      {c.tipo === "nivel" && <><Audio src={staticFile("sfx/whoosh.wav")} volume={0.8} /><Sequence from={4} layout="none"><Audio src={staticFile("sfx/nivel.wav")} volume={0.55} /></Sequence></>}
      <Sequence from={c.tipo === "nivel" ? 10 : 3} layout="none"><Audio src={staticFile(c.audio!)} /></Sequence>
    </AbsoluteFill>
  );
};

const Base: React.FC<{ dados: DadosM; layout: Layout }> = ({ dados, layout }) => (
  <LayoutCtx.Provider value={layout}>
    <TextosCtx.Provider value={dados.textos}>
      <AbsoluteFill>
        <Audio src={staticFile(`musica/${dados.musica ?? "natal-2.mp3"}`)} loop volume={0.07} />
        <Fundo cenas={dados.cenas} />
        {dados.cenas.map((c, i) => (
          <Sequence key={i} from={c.from} durationInFrames={c.dur}>{c.tipo === "item" ? <Item c={c} /> : <Painel c={c} />}</Sequence>
        ))}
      </AbsoluteFill>
    </TextosCtx.Provider>
  </LayoutCtx.Provider>
);
export const MaisOuMenos: React.FC<{ dados: DadosM }> = ({ dados }) => <Base dados={dados} layout={H} />;
export const MaisOuMenosShort: React.FC<{ dados: DadosM }> = ({ dados }) => <Base dados={dados} layout={V} />;

// Miniatura: faixa vermelha com texto curto enorme, dois itens (número de um lado, "?" do outro), setas, selo e logo.
export type ThumbMProps = { lang: "pt" | "en"; faixa: string; a: { emoji: string; nome: string; valor: string }; b: { emoji: string; nome: string }; selo: string; sub: string; cor: [string, string] };
export const MaisOuMenosThumb: React.FC<ThumbMProps> = ({ lang, faixa, a, b, selo, sub, cor }) => {
  const raios = Array.from({ length: 16 });
  const cartao = (lado: "a" | "b", it: { emoji: string; nome: string }, valor: React.ReactNode) => (
    <div style={{ position: "absolute", left: lado === "a" ? 60 : 700, top: 180, width: 520, height: 410, borderRadius: 36, background: "linear-gradient(180deg,#fffaf0,#f7e8cc)",
      border: `9px solid ${lado === "a" ? "#1d4ed8" : AMARELO}`, boxShadow: "0 14px 0 rgba(0,0,0,.3)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 2, rotate: lado === "a" ? "-2deg" : "2deg" }}>
      <Img src={staticFile(it.emoji)} style={{ width: 200, height: 200, filter: "drop-shadow(0 10px 12px rgba(0,0,0,.3))" }} />
      <div style={{ fontFamily: titulo, fontSize: it.nome.length > 9 ? 52 : 62, color: TINTA, lineHeight: 1.05, whiteSpace: "nowrap" }}>{it.nome}</div>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "center", height: 100 }}>{valor}</div>
    </div>
  );
  return (
    <AbsoluteFill style={{ background: `radial-gradient(circle at 50% 58%, ${cor[1]} 0%, ${cor[0]} 100%)`, overflow: "hidden" }}>
      <AbsoluteFill style={{ opacity: 0.16 }}>
        {raios.map((_, i) => (
          <div key={i} style={{ position: "absolute", left: "50%", top: "60%", width: 1400, height: 90, background: "#fff", transformOrigin: "0 50%", rotate: `${(i * 360) / raios.length}deg`, clipPath: "polygon(0 50%, 100% 0, 100% 100%)" }} />
        ))}
      </AbsoluteFill>
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 160, background: VERMELHO, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 10px 0 rgba(0,0,0,.25)" }}>
        <div style={{ fontFamily: titulo, fontSize: faixa.length > 16 ? 96 : 118, color: "#fff", letterSpacing: -2, textShadow: "0 6px 0 rgba(0,0,0,.35)", whiteSpace: "nowrap" }}>{faixa}</div>
      </div>
      {cartao("a", a, <span style={{ fontFamily: titulo, fontSize: a.valor.length > 8 ? 70 : 86, color: TINTA, whiteSpace: "nowrap" }}>{a.valor}</span>)}
      {cartao("b", b, <span style={{ fontFamily: titulo, fontSize: 120, color: "#d97706", lineHeight: 0.9 }}>?</span>)}
      <Img src={staticFile("emoji/2b06.svg")} style={{ position: "absolute", left: 590, top: 205, width: 90, height: 90, filter: "drop-shadow(0 6px 6px rgba(0,0,0,.4))" }} />
      <Img src={staticFile("emoji/2b07.svg")} style={{ position: "absolute", left: 590, top: 460, width: 90, height: 90, filter: "drop-shadow(0 6px 6px rgba(0,0,0,.4))" }} />
      <div style={{ position: "absolute", left: 640 - 44, top: 345, width: 88, height: 88, borderRadius: "50%", background: VERMELHO, border: "5px solid #fff", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: titulo, fontSize: 38, color: "#fff", paddingTop: 5 }}>VS</div>
      <div style={{ position: "absolute", bottom: 38, left: 190, fontFamily: titulo, fontSize: 52, color: "#fff", textShadow: "0 4px 0 #000", whiteSpace: "nowrap" }}>{sub}</div>
      <div style={{ position: "absolute", bottom: 30, right: 50, fontFamily: titulo, fontSize: 54, color: "#000", background: AMARELO, padding: "10px 28px", borderRadius: 16, rotate: "-3deg", boxShadow: "8px 8px 0 #000" }}>{selo}</div>
      <Img src={staticFile(`logo-${lang}.png`)} style={{ position: "absolute", bottom: 4, left: 14, width: 140, height: 140 }} />
    </AbsoluteFill>
  );
};
