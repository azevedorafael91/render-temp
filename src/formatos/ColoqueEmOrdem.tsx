// Formato "coloqueemordem" (028): 4 itens lado a lado (emoji + nome), todos escondendo a posição/valor ("?").
// A narradora pede para colocar em ordem (do menor pro maior, do mais antigo pro mais novo etc.).
// Depois da contagem, revela em cascata (1º → 2º → 3º → 4º) um selo de posição (ouro/prata/bronze/aço)
// com o valor certo sobre cada cartão, a narradora fala a ordem certa com os valores e conta uma curiosidade.
// 4 níveis de dificuldade, placar a cada ~10 rodadas, pedido de inscrição cedo e no meio.
// Só texto, emoji (Twemoji), cenário neutro (public/cenarios) e a bolinha (sem Natal): nada de imagem de terceiros.
import React, { createContext, useContext } from "react";
import { AbsoluteFill, Easing, Img, Sequence, random, staticFile, useCurrentFrame, useVideoConfig, interpolate, spring } from "remotion";
import { Html5Audio as Audio } from "remotion";
import { loadFont } from "@remotion/google-fonts/LuckiestGuy";
import { loadFont as loadFredoka } from "@remotion/google-fonts/Fredoka";

const { fontFamily: titulo } = loadFont("normal", { weights: ["400"], subsets: ["latin", "latin-ext"] });
const { fontFamily: texto } = loadFredoka("normal", { weights: ["500", "600", "700"], subsets: ["latin", "latin-ext"] });
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const AMARELO = "#FFD23F", VERMELHO = "#E11D2A", TINTA = "#0b1530", VERDE = "#16a34a";
const TT = { fontFamily: titulo, textTransform: "uppercase" } as const;
const CENARIO_PADRAO = "cenarios/laboratorio.png";
// pódio: 1º ouro, 2º prata, 3º bronze, 4º aço
const CORES_POS: Record<number, string> = { 1: "#FFD700", 2: "#C0C0C0", 3: "#CD7F32", 4: "#94A3B8" };
const ORDINAL: Record<number, [string, string]> = { 1: ["1º", "1st"], 2: ["2º", "2nd"], 3: ["3º", "3rd"], 4: ["4º", "4th"] };

type Pose = "pensando" | "comemorando" | "surpresa" | "rindo" | "dica";
export type ItemO = { emoji: string; nome: string; nota?: string; un?: string; fmt: string; posicaoCorreta: 1 | 2 | 3 | 4 };
export type CenaO = {
  tipo: "intro" | "nivel" | "placar" | "inscricao" | "item" | "outro" | "gancho" | "cta"; from: number; dur: number; audio?: string; fala?: string; cenario?: string;
  n?: number; total?: number; nivel?: number; nivelNome?: string; conta?: number; rot?: string; rotEmoji?: string;
  itens?: ItemO[]; cur?: string; lang?: string;
  audioQ?: string; audioB?: string; leitura?: number; revela?: number; texto?: string; feitas?: number;
};
export type TextosO = { titulo: [string, string]; sub: string; selo: string; nivelTxt: string; niveis: string[]; fim: string; subs: string;
  placar: string; placarSub: string; emojiIntro: string; cedo: string; meio: string; ordene: string };
export type DadosO = { fps: number; total: number; cenas: CenaO[]; textos: TextosO; musica?: string };

type Caixa = { left: number; top: number; w: number; h: number };
type Layout = { vertical: boolean; cards: Caixa[]; topo: number; rot: number; fonte: { emoji: number; nome: number; nota: number; valor: number; un: number; badge: number };
  baixo: { left: number; right: number; top: number; h: number }; conta: { x: number; y: number }; bola: { x: number; y: number; larg: number };
  painel: { left: number; right: number; top: number; bottom: number } };
const H: Layout = {
  vertical: false,
  cards: [{ left: 85, top: 215, w: 390, h: 560 }, { left: 510, top: 215, w: 390, h: 560 }, { left: 935, top: 215, w: 390, h: 560 }, { left: 1360, top: 215, w: 390, h: 560 }],
  topo: 24, rot: 138, fonte: { emoji: 148, nome: 44, nota: 26, valor: 70, un: 30, badge: 46 },
  baixo: { left: 140, right: 140, top: 815, h: 215 }, conta: { x: 1700, y: 925 }, bola: { x: 250, y: 935, larg: 640 },
  painel: { left: 470, right: 70, top: 130, bottom: 120 },
};
const V: Layout = {
  vertical: true,
  cards: [{ left: 60, top: 330, w: 460, h: 440 }, { left: 560, top: 330, w: 460, h: 440 }, { left: 60, top: 790, w: 460, h: 440 }, { left: 560, top: 790, w: 460, h: 440 }],
  topo: 80, rot: 215, fonte: { emoji: 128, nome: 38, nota: 22, valor: 58, un: 26, badge: 40 },
  baixo: { left: 50, right: 50, top: 1310, h: 290 }, conta: { x: 830, y: 1750 }, bola: { x: 260, y: 1800, larg: 520 },
  painel: { left: 40, right: 40, top: 300, bottom: 560 },
};
const LayoutCtx = createContext<Layout>(H);
const TextosCtx = createContext<TextosO | null>(null);
const useT = () => useContext(TextosCtx)!;
const Em: React.FC<{ arq: string; tam: number; style?: React.CSSProperties }> = ({ arq, tam, style }) => <Img src={staticFile(arq.includes("/") ? arq : `emoji/${arq}.svg`)} style={{ width: tam, height: tam, ...style }} />;

export const formatar = (n: number, lang?: string) => Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, lang === "en" ? "," : ".");

// ---------- fundo: cenário neutro de laboratório ----------
const Particulas: React.FC<{ qtd?: number }> = ({ qtd = 50 }) => {
  const f = useCurrentFrame();
  const { width, height } = useVideoConfig();
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      {Array.from({ length: qtd }, (_, i) => {
        const tam = 3 + random(`t${i}`) * 6, vel = 0.4 + random(`v${i}`) * 1.1;
        const y = ((random(`y${i}`) * (height + 40) + f * vel) % (height + 40)) - 20;
        const x = random(`x${i}`) * width + Math.sin(f / (40 + random(`s${i}`) * 40) + i) * 20;
        return <div key={i} style={{ position: "absolute", left: x, top: y, width: tam, height: tam, borderRadius: "50%", background: "#9fe8ff",
          opacity: 0.3 + random(`o${i}`) * 0.4, boxShadow: "0 0 8px rgba(130,220,255,.7)" }} />;
      })}
    </AbsoluteFill>
  );
};
const Fundo: React.FC<{ cenas: CenaO[] }> = ({ cenas }) => {
  const f = useCurrentFrame();
  const { vertical } = useContext(LayoutCtx);
  let src = cenas.find((c) => c.cenario)?.cenario ?? CENARIO_PADRAO;
  for (const c of cenas) if (c.from <= f && c.cenario) src = c.cenario;
  return (
    <AbsoluteFill style={{ overflow: "hidden", background: "#0b1530" }}>
      <Img src={staticFile(src)} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: vertical ? "30% 50%" : "50% 50%",
        scale: String(1.05 + 0.02 * Math.sin(f / 200)), filter: "saturate(1.05) brightness(0.62) contrast(1.04) blur(2px)" }} />
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(10,30,60,.35), rgba(20,10,40,.25) 60%, rgba(5,5,25,.5))" }} />
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 50%, transparent 50%, rgba(0,0,0,.5) 100%)" }} />
      <Particulas />
    </AbsoluteFill>
  );
};

// ---------- bolinha ----------
const Bolinha: React.FC<{ pose: Pose; trocaEm: number; falando: boolean }> = ({ pose, trocaEm, falando }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const L = useContext(LayoutCtx).bola;
  const pop = spring({ frame: f - trocaEm, fps, config: { damping: 9, stiffness: 170 } });
  const alt = L.larg * (572 / 1024);
  const flutua = Math.sin(f / 14) * 12, gira = falando ? Math.sin(f / 4) * 2.2 : Math.sin(f / 25) * 1;
  const s = interpolate(pop, [0, 1], [0.86, 1]) * (falando ? 1 + 0.015 * Math.sin(f / 2.6) : 1);
  return <Img src={staticFile(`mascote/bolinha/${pose}.png`)} style={{ position: "absolute", width: L.larg, height: alt, left: L.x - L.larg / 2, top: L.y - alt / 2,
    transform: `translateY(${flutua}px) rotate(${gira}deg) scale(${s})`, filter: "drop-shadow(0 0 26px rgba(120,200,255,.5))" }} />;
};

const Topo: React.FC<{ c: CenaO }> = ({ c }) => {
  const L = useContext(LayoutCtx);
  const T = useT();
  const longo = (c.total ?? 0) > 20;
  const nb = T.niveis.length;
  return (
    <div style={{ position: "absolute", top: L.topo, left: 0, right: 0, display: "flex", flexDirection: "column", alignItems: "center", gap: 10 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 18, ...TT, fontSize: L.vertical ? 40 : 38, color: "#fff", whiteSpace: "nowrap",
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

const Check: React.FC<{ tam: number }> = ({ tam }) => (
  <svg width={tam} height={tam} viewBox="0 0 24 24"><path d="M3.5 12.5l5.5 5.5L20.5 6" stroke="#fff" strokeWidth={4.2} strokeLinecap="round" strokeLinejoin="round" fill="none" /></svg>
);

// cartão de um item: emoji, nome, nota e "?" ou (ao revelar) selo de posição + valor
const Cartao: React.FC<{ item: ItemO; pos: Caixa; indice: number; revelado: boolean; entra: number; s: number; lang?: string }> = ({ item, pos, indice, revelado, entra, s, lang }) => {
  const f = useCurrentFrame();
  const L = useContext(LayoutCtx);
  const F = L.fonte;
  const cor = revelado ? CORES_POS[item.posicaoCorreta] : AMARELO;
  const dx = L.vertical ? 0 : (1 - entra) * 220 * (indice % 2 === 0 ? -1 : 1);
  const dy = L.vertical ? (1 - entra) * 120 * (indice < 2 ? -1 : 1) : 0;
  const balanco = !revelado ? Math.sin(f / 4 + indice) * 5 : 0;
  const ord = ORDINAL[item.posicaoCorreta][lang === "en" ? 1 : 0];
  return (
    <div style={{ position: "absolute", left: pos.left, top: pos.top, width: pos.w, height: pos.h, borderRadius: 36, background: "linear-gradient(180deg,#fffaf0,#f7e8cc)",
      border: `9px solid ${cor}`, boxShadow: "0 16px 36px rgba(0,0,0,.45)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
      gap: 3, translate: `${dx}px ${dy}px`, opacity: Math.min(1, entra * 1.6) }}>
      <Em arq={item.emoji} tam={F.emoji} style={{ filter: "drop-shadow(0 8px 10px rgba(0,0,0,.3))" }} />
      <div style={{ ...TT, fontSize: item.nome.length > 15 ? F.nome * 0.8 : F.nome, color: TINTA, lineHeight: 1.05, textAlign: "center", padding: "0 6px" }}>{item.nome}</div>
      <div style={{ fontFamily: texto, fontWeight: 600, fontSize: F.nota, color: "#6b4a2a", height: F.nota * 1.25 }}>{item.nota ?? ""}</div>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "center", height: F.valor * 1.1 }}>
        {revelado
          ? <span style={{ ...TT, fontSize: F.valor, color: cor === "#C0C0C0" ? "#6b7280" : cor, lineHeight: 1 }}>{item.fmt}</span>
          : <span style={{ ...TT, fontSize: F.valor * 1.2, color: "#d97706", lineHeight: 0.9, rotate: `${balanco}deg` }}>?</span>}
      </div>
      <div style={{ ...TT, fontSize: F.un, color: "#b45309", height: F.un * 1.15, lineHeight: 1.1 }}>{revelado ? item.un ?? "" : ""}</div>
      {revelado && (
        <div style={{ position: "absolute", top: L.vertical ? -26 : -24, left: "50%", translate: "-50% 0", display: "flex", alignItems: "center", gap: 6, ...TT,
          fontSize: F.badge, color: cor === "#FFD700" || cor === "#C0C0C0" ? TINTA : "#fff", background: cor, padding: "6px 20px 2px", borderRadius: 18,
          border: "5px solid #fff", boxShadow: "0 10px 20px rgba(0,0,0,.45)", scale: String(interpolate(s, [0, 1], [0.2, 1])) }}>
          <Check tam={F.badge * 0.8} />{ord}
        </div>
      )}
    </div>
  );
};

const Item: React.FC<{ c: CenaO }> = ({ c }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const L = useContext(LayoutCtx);
  const T = useT();
  const atraso = Math.round(fps * 0.42);
  const revela = (pos: number) => c.revela! + (pos - 1) * atraso;
  const tudoRevelado = f >= revela(4);
  const algumRevelado = f >= revela(1);
  const contando = f >= c.leitura! && !algumRevelado;
  const entra = spring({ frame: f, fps, config: { damping: 13, stiffness: 150 } });
  const restante = Math.max(0, Math.ceil((c.revela! - f) / fps));
  const prog = interpolate(f, [c.leitura!, c.revela!], [1, 0], clamp);
  const cur = interpolate(f, [revela(4) + fps * 0.9, revela(4) + fps * 1.5], [0, 1], clamp);
  const tc = interpolate(f, [revela(4) + 3, revela(4) + fps * 1.1], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  const pose: Pose = tudoRevelado ? "comemorando" : algumRevelado ? "surpresa" : contando ? "pensando" : "rindo";
  return (
    <AbsoluteFill>
      <Topo c={c} />
      <div style={{ position: "absolute", top: L.rot, left: 0, right: 0, display: "flex", justifyContent: "center", opacity: entra }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14, ...TT, fontSize: L.vertical ? 48 : 46, color: AMARELO, background: "rgba(5,10,35,.78)", padding: "6px 30px 0", borderRadius: 18, border: "3px solid rgba(255,255,255,.35)" }}>
          <Em arq={c.rotEmoji!} tam={L.vertical ? 52 : 50} />{c.rot}</div>
      </div>
      {c.itens!.map((item, i) => {
        const r = revela(item.posicaoCorreta);
        const revelado = f >= r;
        const s = spring({ frame: f - r, fps, config: { damping: 9, stiffness: 200 } });
        const entraI = spring({ frame: f - i * 4, fps, config: { damping: 13, stiffness: 150 } });
        return <Cartao key={i} item={item} pos={L.cards[i]} indice={i} revelado={revelado} entra={entraI} s={s} lang={c.lang} />;
      })}
      {!tudoRevelado && (
        <div style={{ position: "absolute", left: L.baixo.left, right: L.baixo.right, top: L.baixo.top, height: L.baixo.h, display: "flex", alignItems: "center", justifyContent: "center", opacity: entra, scale: String(1 + 0.02 * Math.sin(f / 6)) }}>
          <div style={{ ...TT, fontSize: L.vertical ? 56 : 70, lineHeight: 1.1, textAlign: "center", color: "#fff", WebkitTextStroke: "6px #061334", paintOrder: "stroke fill", textShadow: "0 8px 0 rgba(0,0,0,.35)" }}>
            {T.ordene}: {c.rot}?</div>
        </div>
      )}
      {tudoRevelado && (
        <>
          <div style={{ position: "absolute", left: L.baixo.left, right: L.baixo.right, top: L.baixo.top, height: L.baixo.h, display: "flex", alignItems: "center", justifyContent: "center", opacity: 1 - cur }}>
            <div style={{ ...TT, fontSize: L.vertical ? 110 : 130, color: VERDE, WebkitTextStroke: "8px #061334", paintOrder: "stroke fill", scale: String(interpolate(tc, [0, 1], [0.5, 1])) }}>✔</div>
          </div>
          <div style={{ position: "absolute", left: L.baixo.left, right: L.baixo.right, top: L.baixo.top, minHeight: L.vertical ? 220 : 180, display: "flex", alignItems: "center", gap: 18,
            padding: "16px 28px", borderRadius: 26, background: "rgba(255,250,235,.97)", boxShadow: "0 14px 30px rgba(0,0,0,.4)", opacity: cur, translate: `0 ${(1 - cur) * 30}px` }}>
            <Em arq="emoji/1f4a1.svg" tam={L.vertical ? 70 : 60} />
            <span style={{ fontFamily: texto, fontWeight: 600, fontSize: L.vertical ? 42 : (c.cur!.length > 85 ? 38 : 44), lineHeight: 1.18, color: TINTA }}>{c.cur}</span>
          </div>
        </>
      )}
      {contando && (
        <div style={{ position: "absolute", left: L.conta.x - 105, top: L.conta.y - 105, width: 210, height: 210, borderRadius: "50%", background: `conic-gradient(${AMARELO} ${prog * 360}deg, rgba(255,255,255,.2) 0)`,
          display: "flex", alignItems: "center", justifyContent: "center", scale: String(1 + 0.05 * Math.sin(f / 3)) }}>
          <div style={{ width: 166, height: 166, borderRadius: "50%", background: TINTA, display: "flex", alignItems: "center", justifyContent: "center", ...TT, fontSize: 104, color: "#fff", paddingTop: 10 }}>{restante}</div>
        </div>
      )}
      <Bolinha pose={pose} trocaEm={algumRevelado ? revela(1) : 0} falando={f < c.leitura! || (tudoRevelado && f > revela(4) + 8 && f < c.dur - fps)} />
      <Audio src={staticFile("sfx/whoosh.wav")} volume={0.45} />
      <Sequence from={4} layout="none"><Audio src={staticFile(c.audioQ!)} /></Sequence>
      <Sequence from={c.leitura!} durationInFrames={c.conta! * fps} layout="none"><Audio src={staticFile(`sfx/contagem-${c.conta}.wav`)} volume={0.7} /></Sequence>
      {[1, 2, 3, 4].map((p) => (
        <Sequence key={p} from={revela(p)} layout="none"><Audio src={staticFile("sfx/revela.wav")} volume={0.5} /></Sequence>
      ))}
      <Sequence from={revela(4) + 8} layout="none"><Audio src={staticFile(c.audioB!)} /></Sequence>
    </AbsoluteFill>
  );
};

const Painel: React.FC<{ c: CenaO }> = ({ c }) => {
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
  const pose: Pose = c.tipo === "intro" ? "rindo" : c.tipo === "gancho" || (c.tipo === "nivel" && c.nivel === 4) ? "surpresa" : c.tipo === "nivel" ? "pensando" : "comemorando";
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

const Base: React.FC<{ dados: DadosO; layout: Layout }> = ({ dados, layout }) => (
  <LayoutCtx.Provider value={layout}>
    <TextosCtx.Provider value={dados.textos}>
      <AbsoluteFill>
        <Audio src={staticFile(`musica/${dados.musica ?? "fun-vibe.mp3"}`)} loop volume={0.07} />
        <Fundo cenas={dados.cenas} />
        {dados.cenas.map((c, i) => (
          <Sequence key={i} from={c.from} durationInFrames={c.dur}>{c.tipo === "item" ? <Item c={c} /> : <Painel c={c} />}</Sequence>
        ))}
      </AbsoluteFill>
    </TextosCtx.Provider>
  </LayoutCtx.Provider>
);
export const ColoqueEmOrdem: React.FC<{ dados: DadosO }> = ({ dados }) => <Base dados={dados} layout={H} />;
export const ColoqueEmOrdemShort: React.FC<{ dados: DadosO }> = ({ dados }) => <Base dados={dados} layout={V} />;

// Miniatura: faixa no topo, 4 cartões com "?" no lugar da posição, selo e logo.
export type ThumbOProps = { lang: "pt" | "en"; faixa: string; itens: { emoji: string; nome: string }[]; selo: string; sub: string; cor: [string, string] };
export const ColoqueEmOrdemThumb: React.FC<ThumbOProps> = ({ lang, faixa, itens, selo, sub, cor }) => {
  const raios = Array.from({ length: 16 });
  const lefts = [70, 360, 650, 940];
  return (
    <AbsoluteFill style={{ background: `radial-gradient(circle at 50% 58%, ${cor[1]} 0%, ${cor[0]} 100%)`, overflow: "hidden" }}>
      <AbsoluteFill style={{ opacity: 0.14 }}>
        {raios.map((_, i) => (
          <div key={i} style={{ position: "absolute", left: "50%", top: "58%", width: 1300, height: 80, background: "#fff", transformOrigin: "0 50%", rotate: `${(i * 360) / raios.length}deg`, clipPath: "polygon(0 50%, 100% 0, 100% 100%)" }} />
        ))}
      </AbsoluteFill>
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 150, background: VERMELHO, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 10px 0 rgba(0,0,0,.25)" }}>
        <div style={{ fontFamily: titulo, fontSize: faixa.length > 20 ? 68 : 84, color: "#fff", letterSpacing: -2, textShadow: "0 6px 0 rgba(0,0,0,.35)", whiteSpace: "nowrap" }}>{faixa}</div>
      </div>
      {itens.map((it, i) => (
        <div key={i} style={{ position: "absolute", left: lefts[i], top: 175, width: 270, height: 420, borderRadius: 32, background: "linear-gradient(180deg,#fffaf0,#f7e8cc)",
          border: `8px solid ${[AMARELO, "#1d4ed8", VERDE, "#ea580c"][i]}`, boxShadow: "0 12px 0 rgba(0,0,0,.3)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 8 }}>
          <Img src={staticFile(it.emoji)} style={{ width: 110, height: 110, filter: "drop-shadow(0 8px 10px rgba(0,0,0,.3))" }} />
          <div style={{ fontFamily: titulo, fontSize: it.nome.length > 8 ? 32 : 38, color: TINTA, lineHeight: 1.05, textAlign: "center", padding: "0 8px" }}>{it.nome}</div>
          <span style={{ fontFamily: titulo, fontSize: 78, color: "#d97706", lineHeight: 0.9 }}>?</span>
        </div>
      ))}
      <div style={{ position: "absolute", bottom: 38, left: 70, fontFamily: titulo, fontSize: 44, color: "#fff", textShadow: "0 4px 0 #000", whiteSpace: "nowrap" }}>{sub}</div>
      <div style={{ position: "absolute", bottom: 30, right: 50, fontFamily: titulo, fontSize: 50, color: "#000", background: AMARELO, padding: "10px 28px", borderRadius: 16, rotate: "-3deg", boxShadow: "8px 8px 0 #000" }}>{selo}</div>
      <Img src={staticFile(`logo-${lang}.png`)} style={{ position: "absolute", bottom: 4, left: 14, width: 120, height: 120 }} />
    </AbsoluteFill>
  );
};
