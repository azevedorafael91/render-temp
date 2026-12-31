// Formato "semvogais" (022 Marvel, 023 Harry Potter…): clone do Bandeiras100 com o nome em blocos de letras sem as vogais
// (o molde da miniatura que venceu o A/B) + 1 emoji de dica, contagem, revelação das vogais e curiosidade narrada.
// Blocos de 10 com nome do bloco, progresso n/total, pedido de inscrição cedo e no meio, e Shorts verticais.
// Só texto, emoji (Twemoji) e a nossa bolinha: nada oficial das franquias.
import React, { createContext, useContext } from "react";
import { AbsoluteFill, Img, Sequence, staticFile, useCurrentFrame, useVideoConfig, interpolate, spring } from "remotion";
import { Html5Audio as Audio } from "remotion";
import { loadFont } from "@remotion/google-fonts/LuckiestGuy";
import { loadFont as loadFredoka } from "@remotion/google-fonts/Fredoka";

const { fontFamily: titulo } = loadFont("normal", { weights: ["400"], subsets: ["latin", "latin-ext"] });
const { fontFamily: texto } = loadFredoka("normal", { weights: ["500", "600", "700"], subsets: ["latin", "latin-ext"] });
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const AMARELO = "#FFD23F", VERMELHO = "#E11D2A", TINTA = "#0b1530";
const TT = { fontFamily: titulo, textTransform: "uppercase" } as const;

type Pose = "pensando" | "rindo" | "comemorando" | "surpresa" | "dica";
export type CenaS = {
  tipo: "intro" | "bloco" | "final" | "meio" | "item" | "outro" | "gancho" | "cta"; from: number; dur: number; audio?: string; fala?: string;
  n?: number; total?: number; bloco?: number; blocos?: number; nome?: string; conta?: number; emoji?: string; letras?: string; resposta?: string; curiosidade?: string;
  audioB?: string; falaB?: string; leitura?: number; revela?: number; texto?: string; lang?: string;
  nivel?: number; final?: boolean; chamada?: string; charada?: string; soma?: string[]; emojiR?: string; alts?: string[]; certa?: number; linhas?: string[]; // opcionais (ideias do MrBeast, 28/11): medidor de dificuldade e itens da rodada final
};
export type TextosS = { titulo: [string, string]; bloco: string; fale: string; sub: string; blocos: string[]; fim: string; emojiIntro: string; final?: string; nivel?: string; rotuloN?: string; visual?: string; cabeca?: [string, string] };
export type DadosS = { fps: number; total: number; cenas: CenaS[]; textos: TextosS; musica?: string; cor?: [string, string] };

type Layout = { vertical: boolean; emoji: { cx: number; cy: number; tam: number }; letras: { cy: number; larg: number; max: number; alt?: number }; conta: { x: number; y: number };
  nomeY: number; cur: { top: number; h: number }; bola: { x: number; y: number; larg: number } };
const H: Layout = { vertical: false, emoji: { cx: 960, cy: 300, tam: 230 }, letras: { cy: 580, larg: 1560, max: 150, alt: 300 }, conta: { x: 1690, y: 300 }, nomeY: 690,
  cur: { top: 870, h: 160 }, bola: { x: 200, y: 800, larg: 1150 } };
const V: Layout = { vertical: true, emoji: { cx: 540, cy: 470, tam: 260 }, letras: { cy: 800, larg: 980, max: 150, alt: 340 }, conta: { x: 540, y: 1130 }, nomeY: 1010,
  cur: { top: 1170, h: 300 }, bola: { x: 540, y: 1660, larg: 1150 } };
const LayoutCtx = createContext<Layout>(H);
const TextosCtx = createContext<TextosS | null>(null);
const CorCtx = createContext<[string, string]>(["#7c1020", "#1d3b8f"]);
const useT = () => useContext(TextosCtx)!;
const Em: React.FC<{ arq: string; tam: number; style?: React.CSSProperties }> = ({ arq, tam, style }) => <Img src={staticFile(arq.includes("/") ? arq : `emoji/${arq}.svg`)} style={{ width: tam, height: tam, ...style }} />;

export const ehVogal = (ch: string, lang?: string) => (lang === "en" ? /[aeiou]/i : /[aeiouáàâãéêíóôõúü]/i).test(ch);

// fundo: explosão de quadrinho (raios girando devagar + retícula de pontos), sem nada de franquia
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

// quebra o nome em linhas de palavras que caibam na largura (cada letra = 1 bloco)
function linhas(nome: string, maxPorLinha: number): string[] {
  const pal = nome.toUpperCase().split(" ");
  const out: string[] = [];
  let atual = "";
  for (const p of pal) {
    const cand = atual ? `${atual} ${p}` : p;
    if (cand.length <= maxPorLinha || !atual) atual = cand; else { out.push(atual); atual = p; }
  }
  if (atual) out.push(atual);
  return out;
}

// Blocos de letras: vogais escondidas ("_") até a revelação; aí as vogais entram em amarelo, uma a uma
export const Letras: React.FC<{ nome: string; lang?: string; revelaEm?: number; cy: number; larg: number; max: number; alt?: number; frame?: number }> = ({ nome, lang, revelaEm, cy, larg, max, alt, frame }) => {
  const fAtual = useCurrentFrame();
  const f = frame ?? fAtual;
  const { fps } = useVideoConfig();
  // tamanho: tenta 1 linha; se o bloco ficar pequeno demais, quebra em mais linhas
  let rows = [nome.toUpperCase()], tam = 0;
  for (const lim of [99, 12, 9, 7]) {
    rows = linhas(nome, lim);
    const maior = Math.max(...rows.map((r) => r.length));
    tam = Math.min(max, larg / (maior * 1.12));
    if (tam >= max * 0.72 || lim === 7) break;
  }
  // limite de altura: nomes de 2+ linhas não podem subir no emoji
  if (alt) tam = Math.min(tam, alt / (rows.length * 1.2 + (rows.length - 1) * 0.264));
  const alto = tam * 1.2, gap = tam * 0.12, gapLinha = alto * 0.22;
  const totalAlto = rows.length * alto + (rows.length - 1) * gapLinha;
  let k = 0;
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: cy - totalAlto / 2, display: "flex", flexDirection: "column", alignItems: "center", gap: gapLinha }}>
      {rows.map((r, ri) => (
        <div key={ri} style={{ display: "flex", gap, alignItems: "center" }}>
          {[...r].map((ch, i) => {
            if (ch === " ") return <div key={i} style={{ width: tam * 0.45 }} />;
            const letra = /\p{L}/u.test(ch);
            if (!letra) return <div key={i} style={{ ...TT, fontSize: tam * 0.8, color: "#fff", WebkitTextStroke: `${tam * 0.05}px #061334`, paintOrder: "stroke fill" }}>{ch}</div>;
            const vog = ehVogal(ch, lang);
            const ordem = vog ? k++ : 0;
            const tRev = revelaEm === undefined ? Infinity : revelaEm + ordem * 2;
            const mostra = !vog || f >= tRev;
            const sp = vog && revelaEm !== undefined ? spring({ frame: f - tRev, fps, config: { damping: 8, stiffness: 220 } }) : 0;
            const revelado = revelaEm !== undefined && f >= revelaEm;
            return (
              <div key={i} style={{ width: tam, height: alto, borderRadius: tam * 0.17, background: revelado ? (vog ? AMARELO : "#fff") : "#fff",
                boxShadow: `0 ${tam * 0.09}px 0 ${revelado && vog ? "#a16207" : "#8aa3bb"}, 0 ${tam * 0.14}px ${tam * 0.22}px rgba(0,0,0,.35)`,
                display: "flex", alignItems: "center", justifyContent: "center", ...TT, fontSize: tam * 0.84, color: "#0b1220", paddingTop: tam * 0.1,
                scale: vog && mostra ? String(interpolate(sp, [0, 1], [0.4, 1])) : undefined }}>
                {mostra ? ch : <span style={{ display: "block", width: tam * 0.5, height: tam * 0.1, background: "#0b1220", borderRadius: 4, marginTop: tam * 0.35 }} />}
              </div>
            );
          })}
        </div>
      ))}
    </div>
  );
};

const Topo: React.FC<{ c: CenaS }> = ({ c }) => {
  const L = useContext(LayoutCtx);
  const T = useT();
  const longo = (c.total ?? 0) > 20;
  const nb = T.blocos.length;
  return (
    <div style={{ position: "absolute", top: L.vertical ? 120 : 34, left: 0, right: 0, display: "flex", flexDirection: "column", alignItems: "center", gap: 12 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 18, ...TT, fontSize: L.vertical ? 42 : 40, color: "#fff", whiteSpace: "nowrap",
        background: c.final ? "rgba(90,0,10,.85)" : "rgba(5,10,35,.72)", padding: "10px 24px 4px", borderRadius: 20, border: `3px solid ${c.final ? "#ff3b3b" : AMARELO}` }}>
        <span style={{ color: AMARELO }}>{T.titulo[0]} {T.titulo[1]}</span>
        {c.final && T.final ? <span style={{ color: "#ffb3b3" }}>🔥 {T.final}</span>
          : longo && !L.vertical && <span>{T.bloco} {c.bloco}: {T.blocos[c.bloco! - 1]}</span>}
        <span style={{ paddingLeft: 18, borderLeft: "2px solid rgba(255,255,255,.3)" }}>{T.rotuloN && !L.vertical ? T.rotuloN + " " : ""}{c.n}<span style={{ color: "#ffd9a0" }}>/{c.total}</span></span>
      </div>
      {longo && (
        <div style={{ display: "flex", gap: 8 }}>{Array.from({ length: nb }, (_, i) => {
          const por = c.total! / nb;
          const feito = Math.min(por, Math.max(0, c.n! - i * por));
          return <div key={i} style={{ width: L.vertical ? 100 : 140, height: 14, borderRadius: 7, background: "rgba(255,255,255,.2)", overflow: "hidden" }}>
            <div style={{ width: `${(feito / por) * 100}%`, height: "100%", background: i < nb / 2 ? AMARELO : "#ff7a45" }} /></div>;
        })}</div>
      )}
    </div>
  );
};

const Item: React.FC<{ c: CenaS }> = ({ c }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const L = useContext(LayoutCtx);
  const T = useT();
  const revelado = f >= c.revela!, contando = f >= c.leitura! && !revelado;
  const entra = c.chamada ? 1 : spring({ frame: f, fps, config: { damping: 12, stiffness: 150 } });
  const s = spring({ frame: f - c.revela!, fps, config: { damping: 9, stiffness: 200 } });
  const restante = Math.max(0, Math.ceil((c.revela! - f) / fps));
  const prog = interpolate(f, [c.leitura!, c.revela!], [1, 0], clamp);
  const cur = interpolate(f, [c.revela! + fps * 0.9, c.revela! + fps * 1.5], [0, 1], clamp);
  const pose: Pose = revelado ? (c.n! % 3 === 0 ? "comemorando" : "rindo") : "pensando";
  const temResposta = !!c.resposta && c.resposta !== c.letras;
  const E = L.emoji;
  // emoji: entra quicando, balança enquanto conta e dá um pulo na revelação
  const balanço = contando ? Math.sin(f / 5) * 6 : 0;
  const pulo = revelado ? interpolate(s, [0, 1], [1.25, 1]) : 1;
  return (
    <AbsoluteFill>
      <Topo c={c} />
      <div style={{ position: "absolute", left: E.cx - E.tam / 2, top: E.cy - E.tam / 2 + (L.vertical ? 0 : 20), width: E.tam, height: E.tam,
        scale: String(interpolate(entra, [0, 1], [0.3, 1]) * pulo), rotate: `${balanço}deg`, translate: `0 ${Math.sin(f / 9) * 8}px`,
        filter: "drop-shadow(0 16px 22px rgba(0,0,0,.45))" }}>
        {(!c.charada || revelado) && !(c.soma && !revelado) && <Em arq={revelado && c.emojiR ? c.emojiR : c.emoji!} tam={E.tam} />}
      </div>
      {c.soma && !revelado && (() => {
        // 035 (21/12/2026): emoji + emoji = ? (a resposta só aparece na revelação, com o emoji da comida no lugar da soma)
        const t = L.vertical ? 230 : 250, mais = t * 0.42;
        return (
          <div style={{ position: "absolute", left: 0, right: 0, top: E.cy - t / 2 + (L.vertical ? 0 : 20), height: t, display: "flex", alignItems: "center", justifyContent: "center", gap: 12,
            scale: String(interpolate(entra, [0, 1], [0.3, 1])), translate: `0 ${Math.sin(f / 9) * 8}px`, filter: "drop-shadow(0 16px 22px rgba(0,0,0,.45))" }}>
            {c.soma.map((e, i) => (
              <React.Fragment key={i}>
                {i > 0 && (
                  <svg viewBox="0 0 100 100" style={{ width: mais, height: mais, flexShrink: 0 }}>
                    <path d="M50 12 V88 M12 50 H88" stroke="#111" strokeWidth="34" strokeLinecap="round" />
                    <path d="M50 12 V88 M12 50 H88" stroke="#FFD60A" strokeWidth="22" strokeLinecap="round" />
                  </svg>
                )}
                <Em arq={e} tam={t} style={{ rotate: `${(i % 2 ? 1 : -1) * (6 + balanço)}deg` }} />
              </React.Fragment>
            ))}
          </div>
        );
      })()}
      {c.charada && !revelado && (
        <div style={{ position: "absolute", left: L.vertical ? 50 : 230, right: L.vertical ? 50 : 230, top: L.vertical ? E.cy - 250 : E.cy - 145, height: L.vertical ? 500 : 320,
          display: "flex", alignItems: "center", justifyContent: "center", textAlign: "center", padding: "20px 44px", borderRadius: 36, background: "rgba(255,250,235,.97)",
          boxShadow: "0 16px 0 rgba(0,0,0,.3)", border: "6px solid #061334", scale: String(interpolate(entra, [0, 1], [0.6, 1])) }}>
          <span style={{ fontFamily: texto, fontWeight: 800, fontSize: (L.vertical ? 62 : 64) * (c.charada.length > 70 ? 0.85 : 1), lineHeight: 1.18, color: TINTA }}>{c.charada}</span>
        </div>
      )}
      <div style={{ opacity: entra, translate: `0 ${(1 - entra) * 40}px` }}>
        <Letras nome={c.letras!} lang={c.lang} revelaEm={c.revela} cy={L.letras.cy - (revelado && temResposta && !L.vertical ? 40 * s : 0)} larg={L.letras.larg} max={L.letras.max} alt={L.letras.alt} />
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
          {temResposta && (
            <div style={{ position: "absolute", left: 0, right: 0, top: L.nomeY + (L.vertical ? 0 : 30), textAlign: "center", ...TT, fontSize: (c.resposta!.length > 16 ? 84 : 104) * (L.vertical ? 0.85 : 1),
              color: AMARELO, WebkitTextStroke: "8px #061334", paintOrder: "stroke fill", textShadow: "0 10px 0 rgba(0,0,0,.35)", scale: String(interpolate(s, [0, 1], [0.3, 1])) }}>= {c.resposta}</div>
          )}
          <div style={{ position: "absolute", left: L.vertical ? 50 : 420, right: L.vertical ? 50 : 60, top: L.cur.top, minHeight: L.cur.h, display: "flex", alignItems: "center", gap: 18,
            padding: "16px 30px", borderRadius: 26, background: "rgba(255,250,235,.96)", boxShadow: "0 14px 30px rgba(0,0,0,.35)", opacity: cur, translate: `0 ${(1 - cur) * 30}px` }}>
            <Em arq="1f4a1" tam={L.vertical ? 70 : 60} />
            <span style={{ fontFamily: texto, fontWeight: 600, fontSize: L.vertical ? 48 : (c.curiosidade!.length > 95 ? 40 : 46), lineHeight: 1.2, color: TINTA }}>{c.curiosidade}</span>
          </div>
        </>
      )}
      <Bolinha pose={pose} trocaEm={revelado ? c.revela! : 0} falando={revelado && f > c.revela! + 8 && f < c.dur - fps} />
      <Audio src={staticFile("sfx/whoosh.wav")} volume={0.45} />
      {c.chamada && <Sequence from={2} layout="none"><Audio src={staticFile(c.chamada)} /></Sequence>}
      <Sequence from={c.leitura!} durationInFrames={c.conta! * fps} layout="none"><Audio src={staticFile(`sfx/contagem-${c.conta}.wav`)} volume={0.7} /></Sequence>
      <Sequence from={c.revela!} layout="none"><Audio src={staticFile("sfx/revela.wav")} volume={0.65} /></Sequence>
      <Sequence from={c.revela! + 8} layout="none"><Audio src={staticFile(c.audioB!)} /></Sequence>
    </AbsoluteFill>
  );
};

const Painel: React.FC<{ c: CenaS }> = ({ c }) => {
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
  // medidor de dificuldade: os segmentos acendem um a um até o nível do bloco (amarelo → laranja → vermelho)
  const Medidor = () => {
    const nb = T.blocos.length;
    return (
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
        <span style={{ ...TT, fontSize: 34, color: "#ffd9a0", letterSpacing: 2 }}>{T.nivel}</span>
        <div style={{ display: "flex", gap: 8 }}>{Array.from({ length: nb }, (_, i) => {
          const aceso = i < c.nivel! && f >= 8 + i * 3;
          const cor = i < nb * 0.4 ? AMARELO : i < nb * 0.75 ? "#ff7a45" : "#ff2d2d";
          return <div key={i} style={{ width: L.vertical ? 76 : 70, height: 30, borderRadius: 8, background: aceso ? cor : "rgba(255,255,255,.18)",
            boxShadow: aceso ? `0 0 16px ${cor}` : undefined, scale: aceso && i === c.nivel! - 1 ? String(1 + 0.08 * Math.sin(f / 3)) : undefined }} />;
        })}</div>
      </div>
    );
  };
  let conteudo: React.ReactNode;
  if (c.tipo === "bloco") {
    conteudo = (<>
      <span style={{ ...TT, fontSize: 60, color: AMARELO }}>{T.bloco} {c.bloco}/{T.blocos.length}</span>
      <span style={{ ...TT, fontSize: L.vertical ? 104 : 130, lineHeight: 1, color: "#fff", WebkitTextStroke: "6px #061334", paintOrder: "stroke fill" }}>{c.nome}</span>
      {c.nivel ? <Medidor /> : null}
      <span style={{ ...TT, fontSize: 52, color: "#fff" }}>⏱ {c.conta}s</span>
    </>);
  } else if (c.tipo === "final") {
    // clímax: painel próprio, vermelho e pulsando, prometido desde a intro
    const brilho = 0.6 + 0.4 * Math.abs(Math.sin(f / 6));
    conteudo = (<>
      <Em arq="1f525" tam={150} style={{ scale: String(1 + 0.1 * Math.sin(f / 4)) }} />
      <span style={{ ...TT, fontSize: L.vertical ? 120 : 160, lineHeight: 0.95, color: "#ff3b3b", WebkitTextStroke: "8px #1a0004", paintOrder: "stroke fill",
        textShadow: `0 0 ${40 * brilho}px rgba(255,60,60,${brilho})`, scale: String(pulsa) }}>{T.final}</span>
      <span style={{ ...TT, fontSize: L.vertical ? 84 : 100, lineHeight: 1, color: "#fff", WebkitTextStroke: "6px #061334", paintOrder: "stroke fill" }}>{c.nome}</span>
      {c.nivel ? <Medidor /> : null}
      <span style={{ ...TT, fontSize: 52, color: AMARELO }}>⏱ {c.conta}s</span>
    </>);
  } else if (c.tipo === "meio") {
    conteudo = (<>
      <span style={{ ...TT, fontSize: 110, color: AMARELO, WebkitTextStroke: "6px #061334", paintOrder: "stroke fill" }}>{c.n}/{c.total}</span>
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
      <Em arq={T.emojiIntro} tam={180} style={{ rotate: `${Math.sin(f / 8) * 10}deg` }} />
      <span style={{ ...TT, fontSize: L.vertical ? 150 : 200, lineHeight: 0.9, color: AMARELO, WebkitTextStroke: "9px #061334", paintOrder: "stroke fill" }}>{T.titulo[0]}</span>
      <span style={{ ...TT, fontSize: L.vertical ? 110 : 130, lineHeight: 0.9, color: "#fff", WebkitTextStroke: "7px #061334", paintOrder: "stroke fill" }}>{T.titulo[1]}</span>
    </>);
  }
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", left: L.vertical ? 40 : 360, right: L.vertical ? 40 : 60, top: L.vertical ? 300 : 120, bottom: L.vertical ? 560 : 160, display: "flex", flexDirection: "column",
        alignItems: "center", justifyContent: "center", gap: 26, textAlign: "center", scale: String(interpolate(s, [0, 1], [0.8, 1])), opacity: Math.min(1, s * 1.5) }}>{conteudo}</div>
      <Bolinha pose={c.tipo === "gancho" || c.tipo === "final" ? "surpresa" : c.tipo === "intro" ? "rindo" : "comemorando"} trocaEm={0} falando={f < c.dur - fps} />
      {(c.tipo === "bloco" || c.tipo === "final") && <><Audio src={staticFile("sfx/whoosh.wav")} volume={0.8} /><Sequence from={4} layout="none"><Audio src={staticFile("sfx/nivel.wav")} volume={0.55} /></Sequence></>}
      {c.tipo === "final" && <Sequence from={14} layout="none"><Audio src={staticFile("sfx/revela.wav")} volume={0.6} /></Sequence>}
      <Sequence from={c.tipo === "bloco" || c.tipo === "final" ? 10 : 3} layout="none"><Audio src={staticFile(c.audio!)} /></Sequence>
    </AbsoluteFill>
  );
};

// ---------- visual "cheio" (26/12/2026, 046): padrão dos concorrentes mais vistos do tema ----------
// letras gigantes no centro, título grande no topo, cor de fundo por bloco e barra de tempo larga embaixo. Só no horizontal e só com textos.visual = "cheio".
const PALETAS: [string, string][] = [["#0a8f3c", "#3ddc6a"], ["#0b858a", "#2fd6c8"], ["#0a4fb0", "#35b0ff"], ["#5b1fb0", "#a45cff"], ["#b0126e", "#ff5cb0"],
  ["#c2540a", "#ff9a3d"], ["#a8141c", "#ff5a4d"], ["#2a1f9c", "#6a6cff"], ["#7a0f8f", "#d24cff"], ["#4a000c", "#d4142a"]];
const FundoCheio: React.FC<{ cenas: CenaS[] }> = ({ cenas }) => {
  const f = useCurrentFrame();
  const { width } = useVideoConfig();
  let b = 1;
  for (const c of cenas) { if (c.from > f) break; if (c.bloco) b = c.bloco; if (c.final || c.tipo === "final") b = PALETAS.length; }
  const [c1, c2] = PALETAS[(b - 1) % PALETAS.length];
  return (
    <AbsoluteFill style={{ background: `radial-gradient(circle at 50% 46%, ${c2} 0%, ${c1} 92%)` }}>
      <AbsoluteFill style={{ background: `repeating-conic-gradient(from ${f * 0.15}deg at 50% 46%, rgba(255,255,255,.10) 0deg 8deg, transparent 8deg 20deg)` }} />
      <AbsoluteFill style={{ backgroundImage: "radial-gradient(rgba(255,255,255,.10) 22%, transparent 24%)", backgroundSize: `${Math.round(width / 64)}px ${Math.round(width / 64)}px`, opacity: 0.6,
        maskImage: "radial-gradient(ellipse at 50% 50%, transparent 35%, #000 100%)" }} />
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 50%, transparent 60%, rgba(0,0,10,.28) 100%)" }} />
    </AbsoluteFill>
  );
};

const ItemCheio: React.FC<{ c: CenaS }> = ({ c }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const T = useT();
  const revelado = f >= c.revela!, contando = f >= c.leitura! && !revelado;
  const entra = c.chamada ? 1 : spring({ frame: f, fps, config: { damping: 12, stiffness: 150 } });
  const s = revelado ? spring({ frame: f - c.revela!, fps, config: { damping: 11, stiffness: 190 } }) : 0;
  const restante = contando ? Math.max(0, Math.ceil((c.revela! - f) / fps)) : c.conta!;
  const prog = interpolate(f, [c.leitura!, c.revela!], [1, 0], clamp);
  const cur = interpolate(f, [c.revela! + fps * 0.9, c.revela! + fps * 1.5], [0, 1], clamp);
  const pose: Pose = revelado ? (c.n! % 3 === 0 ? "comemorando" : "rindo") : "pensando";
  const cab = T.cabeca ?? T.titulo;
  const borda = c.final ? "#ff3b3b" : AMARELO;
  const longa = !c.letras!.includes(" ") && c.letras!.length > 7; const cyQ = 505, cyR = longa ? 580 : 600, esc = longa ? 1 : 0.72, LADO = 340; // palavra longa numa linha só não encolhe na resposta
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", top: 26, left: 44, right: 44, height: 150, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ width: LADO }}>
          <div style={{ width: 150, height: 150, borderRadius: "50%", background: TINTA, border: `7px solid ${borda}`, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
            boxShadow: "0 8px 0 rgba(0,0,0,.3)" }}>
            <span style={{ ...TT, fontSize: 26, color: AMARELO, lineHeight: 1, marginTop: 10 }}>{T.rotuloN ?? ""}</span>
            <span style={{ ...TT, fontSize: c.n! > 99 ? 60 : 76, color: "#fff", lineHeight: 1 }}>{c.n}</span>
          </div>
        </div>
        <div style={{ ...TT, fontSize: 104, color: "#fff", WebkitTextStroke: "9px #061334", paintOrder: "stroke fill", textShadow: "0 8px 0 rgba(0,0,0,.3)", whiteSpace: "nowrap", paddingTop: 14 }}>
          {cab[0]} <span style={{ color: AMARELO }}>{cab[1]}</span></div>
        <div style={{ width: LADO, display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 6 }}>
          <div style={{ ...TT, fontSize: 38, color: "#fff", background: c.final ? "rgba(120,0,12,.9)" : "rgba(5,10,35,.75)", border: `4px solid ${borda}`, borderRadius: 18, padding: "10px 22px 3px", whiteSpace: "nowrap" }}>
            {c.final && T.final ? `🔥 ${T.final}` : T.blocos[c.bloco! - 1]}</div>
          <div style={{ ...TT, fontSize: 30, color: "#fff", WebkitTextStroke: "5px #061334", paintOrder: "stroke fill", paddingRight: 8 }}>{c.n}/{c.total}</div>
        </div>
      </div>
      {revelado && (
        <div style={{ position: "absolute", left: 960 - 150, top: 312 - 150, width: 300, height: 300, scale: String(interpolate(s, [0, 1], [0.3, 1])), filter: "drop-shadow(0 16px 22px rgba(0,0,0,.45))" }}>
          <Em arq={c.emojiR ?? c.emoji!} tam={300} />
        </div>
      )}
      <div style={{ position: "absolute", inset: 0, opacity: entra, transformOrigin: `50% ${cyQ}px`, transform: `translateY(${(1 - entra) * 40 + s * (cyR - cyQ)}px) scale(${interpolate(s, [0, 1], [1, esc])})` }}>
        <Letras nome={c.letras!} lang={c.lang} revelaEm={c.revela} cy={cyQ} larg={1700} max={230} alt={420} />
      </div>
      {!revelado && (
        <div style={{ opacity: entra }}>
          <div style={{ position: "absolute", left: 430, top: 852, width: 1170, height: 66, borderRadius: 33, background: "rgba(5,10,35,.6)", border: "6px solid #fff", overflow: "hidden", boxShadow: "0 8px 0 rgba(0,0,0,.25)" }}>
            <div style={{ width: `${prog * 100}%`, height: "100%", borderRadius: 27, background: prog > 0.5 ? "#39e05a" : prog > 0.25 ? AMARELO : "#ff4d3d" }} />
          </div>
          <div style={{ position: "absolute", left: 1630, top: 815, width: 140, height: 140, borderRadius: "50%", background: TINTA, border: `7px solid ${AMARELO}`, display: "flex", alignItems: "center", justifyContent: "center",
            ...TT, fontSize: 86, color: "#fff", paddingTop: 10, boxSizing: "border-box", scale: String(contando ? 1 + 0.05 * Math.sin(f / 3) : 1) }}>{restante}</div>
        </div>
      )}
      {revelado && (
        <div style={{ position: "absolute", left: 420, right: 60, top: 870, minHeight: 160, display: "flex", alignItems: "center", gap: 18,
          padding: "16px 30px", borderRadius: 26, background: "rgba(255,250,235,.96)", boxShadow: "0 14px 30px rgba(0,0,0,.35)", opacity: cur, translate: `0 ${(1 - cur) * 30}px` }}>
          <Em arq="1f4a1" tam={60} />
          <span style={{ fontFamily: texto, fontWeight: 600, fontSize: c.curiosidade!.length > 95 ? 40 : 46, lineHeight: 1.2, color: TINTA }}>{c.curiosidade}</span>
        </div>
      )}
      <Bolinha pose={pose} trocaEm={revelado ? c.revela! : 0} falando={revelado && f > c.revela! + 8 && f < c.dur - fps} pos={{ x: 200, y: 870, larg: 900 }} />
      <Audio src={staticFile("sfx/whoosh.wav")} volume={0.45} />
      {c.chamada && <Sequence from={2} layout="none"><Audio src={staticFile(c.chamada)} /></Sequence>}
      <Sequence from={c.leitura!} durationInFrames={c.conta! * fps} layout="none"><Audio src={staticFile(`sfx/contagem-${c.conta}.wav`)} volume={0.7} /></Sequence>
      <Sequence from={c.revela!} layout="none"><Audio src={staticFile("sfx/revela.wav")} volume={0.65} /></Sequence>
      <Sequence from={c.revela! + 8} layout="none"><Audio src={staticFile(c.audioB!)} /></Sequence>
    </AbsoluteFill>
  );
};


// ---------- quiz de alternativas (27/12/2026, 048): molde dos quizzes de conhecimentos gerais mais vistos ----------
// pergunta em caixa no topo, figura num cartão à esquerda, 3 alternativas A/B/C à direita, barra de tempo; na resposta a certa fica verde
// e as outras apagam. Vale para o longo (horizontal) e para os Shorts (vertical). Só entra quando o item tem "alts".
const ItemQuiz: React.FC<{ c: CenaS }> = ({ c }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const T = useT();
  const L = useContext(LayoutCtx);
  const v = L.vertical;
  const revelado = f >= c.revela!, contando = f >= c.leitura! && !revelado;
  const parado = c.from === 0; // 1º quadro do vídeo: tudo já na tela
  const ent = (atraso: number) => (parado ? 1 : spring({ frame: f - atraso, fps, config: { damping: 13, stiffness: 160 } }));
  const entra = ent(0);
  const s = revelado ? spring({ frame: f - c.revela!, fps, config: { damping: 9, stiffness: 200 } }) : 0;
  const restante = contando ? Math.max(0, Math.ceil((c.revela! - f) / fps)) : c.conta!;
  const prog = interpolate(f, [c.leitura!, c.revela!], [1, 0], clamp);
  const cur = interpolate(f, [c.revela! + fps * 0.9, c.revela! + fps * 1.5], [0, 1], clamp);
  const pose: Pose = revelado ? (c.n! % 3 === 0 ? "comemorando" : "rindo") : "pensando";
  const borda = c.final ? "#ff3b3b" : AMARELO;
  const q = c.charada ?? "";
  const G = v
    ? { q: { left: 50, top: 250, w: 980, h: 250, fs: q.length > 38 ? 60 : 70 }, card: { left: 390, top: 530, t: 300 }, alt: { left: 70, top: 870, w: 940, h: 122, gap: 18, fs: 64 },
        barra: { left: 70, top: 1340, w: 760, h: 56 }, conta: { left: 860, top: 1298, t: 140 }, cur: { left: 50, right: 50, top: 1300, fs: 46 } }
    : { q: { left: 226, top: 24, w: 1340, h: 196, fs: q.length > 36 ? 62 : 74 }, card: { left: 170, top: 262, t: 470 }, alt: { left: 730, top: 262, w: 1130, h: 142, gap: 22, fs: 76 },
        barra: { left: 430, top: 852, w: 1170, h: 66 }, conta: { left: 1630, top: 815, t: 140 }, cur: { left: 420, right: 60, top: 870, fs: 46 } };
  const CORES = ["#1d6ff2", "#f2861d", "#a12df2"];
  return (
    <AbsoluteFill>
      {v ? <Topo c={c} /> : (<>
        <div style={{ position: "absolute", left: 44, top: 46, width: 150, height: 150, borderRadius: "50%", background: TINTA, border: `7px solid ${borda}`, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
          boxShadow: "0 8px 0 rgba(0,0,0,.3)", boxSizing: "border-box" }}>
          <span style={{ ...TT, fontSize: 20, color: AMARELO, lineHeight: 1, marginTop: 10 }}>{T.rotuloN ?? ""}</span>
          <span style={{ ...TT, fontSize: c.n! > 99 ? 60 : 76, color: "#fff", lineHeight: 1 }}>{c.n}</span>
        </div>
        <div style={{ position: "absolute", right: 36, top: 52, width: 300, display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
          <div style={{ ...TT, fontSize: 38, color: "#fff", background: c.final ? "rgba(120,0,12,.9)" : "rgba(5,10,35,.75)", border: `4px solid ${borda}`, borderRadius: 18, padding: "10px 22px 3px", whiteSpace: "nowrap" }}>
            {c.final && T.final ? `🔥 FINAL` : T.blocos[c.bloco! - 1]}</div>
          <div style={{ ...TT, fontSize: 40, color: "#fff", WebkitTextStroke: "6px #061334", paintOrder: "stroke fill" }}>{c.n}<span style={{ color: AMARELO }}>/{c.total}</span></div>
        </div>
      </>)}
      <div style={{ position: "absolute", left: G.q.left, top: G.q.top, width: G.q.w, height: G.q.h, boxSizing: "border-box", display: "flex", alignItems: "center", justifyContent: "center", textAlign: "center",
        padding: "10px 36px", borderRadius: 34, background: "#fff", border: "7px solid #061334", boxShadow: "0 12px 0 rgba(0,0,0,.3)", opacity: entra, translate: `0 ${(1 - entra) * -40}px` }}>
        <span style={{ fontFamily: texto, fontWeight: 700, fontSize: G.q.fs, lineHeight: 1.12, color: TINTA }}>{q}</span>
      </div>
      <div style={{ position: "absolute", left: G.card.left, top: G.card.top, width: G.card.t, height: G.card.t, borderRadius: 44, background: "rgba(255,255,255,.96)", border: "7px solid #061334", boxSizing: "border-box",
        boxShadow: "0 14px 0 rgba(0,0,0,.3)", display: "flex", alignItems: "center", justifyContent: "center", scale: String(interpolate(entra, [0, 1], [0.5, 1])), rotate: `${contando ? Math.sin(f / 7) * 2 : -2 + 2 * s}deg` }}>
        <Em arq={revelado && c.emojiR ? c.emojiR : c.emoji!} tam={G.card.t * 0.74} style={{ scale: String(revelado ? interpolate(s, [0, 1], [0.5, 1]) : 1 + 0.03 * Math.sin(f / 6)) }} />
      </div>
      {c.alts!.map((a, i) => {
        const e = ent(3 + i * 3), certa = revelado && i === c.certa, apagada = revelado && i !== c.certa;
        const fs = G.alt.fs * (a.length > 17 ? 0.74 : a.length > 13 ? 0.86 : 1);
        return (
          <div key={i} style={{ position: "absolute", left: G.alt.left, top: G.alt.top + i * (G.alt.h + G.alt.gap), width: G.alt.w, height: G.alt.h, boxSizing: "border-box", borderRadius: G.alt.h / 2,
            background: certa ? "#19c24f" : "#fff", border: `7px solid ${certa ? "#fff" : "#061334"}`, boxShadow: certa ? "0 0 0 6px #0a7a2e, 0 14px 0 rgba(0,0,0,.3)" : "0 10px 0 rgba(0,0,0,.3)",
            display: "flex", alignItems: "center", gap: 26, paddingLeft: 14, opacity: e * (apagada ? interpolate(s, [0, 1], [1, 0.38]) : 1),
            translate: `${(1 - e) * 220}px 0`, scale: String(certa ? interpolate(s, [0, 1], [1.12, 1.04]) : 1) }}>
            <div style={{ width: G.alt.h - 34, height: G.alt.h - 34, borderRadius: "50%", background: certa ? "#fff" : CORES[i], display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
              ...TT, fontSize: G.alt.fs * 0.86, color: certa ? "#0a7a2e" : "#fff", paddingTop: 8, boxSizing: "border-box" }}>{"ABC"[i]}</div>
            <span style={{ ...TT, fontSize: fs, color: certa ? "#fff" : TINTA, whiteSpace: "nowrap", paddingTop: fs * 0.12, textShadow: certa ? "0 4px 0 rgba(0,0,0,.25)" : undefined }}>{a}</span>
          </div>
        );
      })}
      {!revelado && (
        <div style={{ opacity: entra }}>
          <div style={{ position: "absolute", left: G.barra.left, top: G.barra.top, width: G.barra.w, height: G.barra.h, borderRadius: G.barra.h / 2, background: "rgba(5,10,35,.6)", border: "6px solid #fff", overflow: "hidden", boxShadow: "0 8px 0 rgba(0,0,0,.25)", boxSizing: "border-box" }}>
            <div style={{ width: `${prog * 100}%`, height: "100%", borderRadius: G.barra.h / 2, background: prog > 0.5 ? "#39e05a" : prog > 0.25 ? AMARELO : "#ff4d3d" }} />
          </div>
          <div style={{ position: "absolute", left: G.conta.left, top: G.conta.top, width: G.conta.t, height: G.conta.t, borderRadius: "50%", background: TINTA, border: `7px solid ${AMARELO}`, display: "flex", alignItems: "center", justifyContent: "center",
            ...TT, fontSize: 86, color: "#fff", paddingTop: 10, boxSizing: "border-box", scale: String(contando ? 1 + 0.05 * Math.sin(f / 3) : 1) }}>{restante}</div>
        </div>
      )}
      {revelado && (
        <div style={{ position: "absolute", left: G.cur.left, right: G.cur.right, top: G.cur.top, minHeight: 160, display: "flex", alignItems: "center", gap: 18,
          padding: "16px 30px", borderRadius: 26, background: "rgba(255,250,235,.96)", boxShadow: "0 14px 30px rgba(0,0,0,.35)", opacity: cur, translate: `0 ${(1 - cur) * 30}px` }}>
          <Em arq="1f4a1" tam={60} />
          <span style={{ fontFamily: texto, fontWeight: 600, fontSize: c.curiosidade!.length > 95 ? G.cur.fs - 6 : G.cur.fs, lineHeight: 1.2, color: TINTA }}>{c.curiosidade}</span>
        </div>
      )}
      <Bolinha pose={pose} trocaEm={revelado ? c.revela! : 0} falando={revelado && f > c.revela! + 8 && f < c.dur - fps} pos={v ? { x: 540, y: 1720, larg: 1000 } : { x: 200, y: 890, larg: 860 }} />
      <Audio src={staticFile("sfx/whoosh.wav")} volume={0.45} />
      {c.chamada && <Sequence from={2} layout="none"><Audio src={staticFile(c.chamada)} /></Sequence>}
      <Sequence from={c.leitura!} durationInFrames={c.conta! * fps} layout="none"><Audio src={staticFile(`sfx/contagem-${c.conta}.wav`)} volume={0.7} /></Sequence>
      <Sequence from={c.revela!} layout="none"><Audio src={staticFile("sfx/revela.wav")} volume={0.65} /></Sequence>
      <Sequence from={c.revela! + 8} layout="none"><Audio src={staticFile(c.audioB!)} /></Sequence>
    </AbsoluteFill>
  );
};

// ---------- conta gigante (30/12/2026, 050): molde dos quizzes de matemática mais vistos ----------
// uma conta enorme no meio, A/B/C embaixo, barra de tempo; na resposta o "?" vira o resultado e aparece o truque. Entra quando o item tem "linhas".
const TRACOS: Record<string, string> = { "+": "M50 14 V86 M14 50 H86", "×": "M22 22 L78 78 M78 22 L22 78", "−": "M14 50 H86", "=": "M14 33 H86 M14 67 H86", "÷": "M14 50 H86 M50 17 V18 M50 82 V83" };
const largTok = (p: string): number => TRACOS[p] ? 0.56 : p[0] === "@" ? 1 : p === "de" ? 0.95 : p[0] === "√" ? 0.55 + largTok(p.slice(1)) : p.includes("^") ? largTok(p.split("^")[0]) + p.split("^")[1].length * 0.36
  : [...p].reduce((s, ch) => s + (/[.,]/.test(ch) ? 0.3 : ch === "1" ? 0.46 : ch === "%" ? 0.85 : /[()]/.test(ch) ? 0.42 : 0.64), 0);
const VAO = 0.13;
const Tok: React.FC<{ p: string; t: number; cor?: string }> = ({ p, t, cor = "#fff" }) => {
  const st: React.CSSProperties = { ...TT, fontSize: t, lineHeight: 1, color: cor, WebkitTextStroke: `${t * 0.085}px #061334`, paintOrder: "stroke fill", textShadow: `0 ${t * 0.05}px 0 rgba(0,0,0,.35)`, whiteSpace: "nowrap", paddingTop: t * 0.12 };
  if (TRACOS[p]) return (
    <svg viewBox="0 0 100 100" style={{ width: t * 0.56, height: t * 0.56, flexShrink: 0, overflow: "visible" }}>
      <path d={TRACOS[p]} stroke="#061334" strokeWidth="36" strokeLinecap="round" fill="none" />
      <path d={TRACOS[p]} stroke={AMARELO} strokeWidth="21" strokeLinecap="round" fill="none" />
    </svg>);
  if (p[0] === "@") return <Em arq={p.slice(1)} tam={t} style={{ flexShrink: 0, filter: "drop-shadow(0 10px 8px rgba(0,0,0,.4))" }} />;
  if (p[0] === "√") {
    const w = largTok(p.slice(1)) * t + t * 0.12, d = `M6 62 L22 54 L40 100 L58 6 H${58 + (w / t) * 100}`;
    return (<div style={{ position: "relative", display: "flex", alignItems: "center", paddingLeft: t * 0.6 }}>
      <svg viewBox={`0 0 ${64 + (w / t) * 100} 106`} style={{ position: "absolute", left: 0, top: -t * 0.05, height: t * 1.1, width: ((64 + (w / t) * 100) / 106) * t * 1.1, overflow: "visible" }}>
        <path d={d} fill="none" stroke="#061334" strokeWidth="21" strokeLinejoin="round" strokeLinecap="round" /><path d={d} fill="none" stroke={AMARELO} strokeWidth="10" strokeLinejoin="round" strokeLinecap="round" /></svg>
      <span style={{ ...st, fontSize: t * 0.88 }}>{p.slice(1)}</span></div>);
  }
  if (p.includes("^")) { const [b, e] = p.split("^"); return <div style={{ display: "flex", alignItems: "flex-start" }}><span style={st}>{b}</span><span style={{ ...st, fontSize: t * 0.5, color: AMARELO, marginTop: -t * 0.04 }}>{e}</span></div>; }
  return <span style={{ ...st, ...(p === "de" ? { fontSize: t * 0.7, color: AMARELO } : {}) }}>{p}</span>;
};
const ItemConta: React.FC<{ c: CenaS }> = ({ c }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const T = useT();
  const v = useContext(LayoutCtx).vertical;
  const revelado = f >= c.revela!, contando = f >= c.leitura! && !revelado;
  const parado = c.from === 0;
  const ent = (atraso: number) => (parado ? 1 : spring({ frame: f - atraso, fps, config: { damping: 13, stiffness: 160 } }));
  const entra = ent(0);
  const s = revelado ? spring({ frame: f - c.revela!, fps, config: { damping: 9, stiffness: 200 } }) : 0;
  const restante = contando ? Math.max(0, Math.ceil((c.revela! - f) / fps)) : c.conta!;
  const prog = interpolate(f, [c.leitura!, c.revela!], [1, 0], clamp);
  const cur = interpolate(f, [c.revela! + fps * 0.6, c.revela! + fps * 1.1], [0, 1], clamp);
  const pose: Pose = revelado ? (c.n! % 3 === 0 ? "comemorando" : "rindo") : "pensando";
  const borda = c.final ? "#ff3b3b" : AMARELO;
  const cab = T.cabeca ?? T.titulo;
  const CORES = ["#1d6ff2", "#f2861d", "#a12df2"];
  const linhas = c.linhas!, ult = linhas.length - 1;
  const G = v
    ? { cx: 540, cy: 560, w: 960, h: 440, max: 330, alt: (i: number) => ({ left: 70, top: 850 + i * 142 }), aw: 940, ah: 124, afs: 84, barra: { left: 70, top: 1340, w: 760, h: 56 }, conta: { left: 860, top: 1298, t: 140 }, cur: { left: 50, right: 50, top: 1300 } }
    : { cx: 960, cy: 400, w: 1760, h: 360, max: 340, alt: (i: number) => ({ left: 80 + i * 600, top: 622 }), aw: 560, ah: 160, afs: 104, barra: { left: 430, top: 868, w: 1170, h: 66 }, conta: { left: 1630, top: 831, t: 140 }, cur: { left: 420, right: 60, top: 845 } };
  // no vertical, a quebra é só antes do "=": partir no meio (8 + 2 / × 5) muda a leitura da conta
  const tokens = linhas.map((l, i) => (i === ult ? [...l.split(" "), "=", "#"] : l.split(" ")));
  const soma = (r: string[]) => r.reduce((a, p) => a + (p === "#" ? Math.max(largTok(c.resposta!), 0.6) : largTok(p)), 0) + (r.length - 1) * VAO;
  let rows = tokens;
  if (v && linhas.length === 1 && soma(tokens[0]) > 3.2) rows = [tokens[0].slice(0, -2), tokens[0].slice(-2)];
  const t = Math.min(G.max, G.w / Math.max(...rows.map(soma)), rows.length > 2 ? (G.h + 40) / (rows.length * 1.03) : G.h / (rows.length * 1.08));
  const lenCur = c.curiosidade!.length, fsCur = v ? (lenCur <= 24 ? 68 : 56) : lenCur <= 27 ? 90 : 72;
  return (
    <AbsoluteFill>
      {v ? <Topo c={c} /> : (<>
        <div style={{ position: "absolute", left: 44, top: 30, width: 160, height: 160, borderRadius: "50%", background: TINTA, border: `7px solid ${borda}`, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", boxShadow: "0 8px 0 rgba(0,0,0,.3)", boxSizing: "border-box" }}>
          <span style={{ ...TT, fontSize: 30, color: AMARELO, lineHeight: 1, marginTop: 10 }}>{T.rotuloN ?? ""}</span>
          <span style={{ ...TT, fontSize: 80, color: "#fff", lineHeight: 1 }}>{c.n}</span>
        </div>
        <div style={{ position: "absolute", left: 300, right: 300, top: 44, textAlign: "center", ...TT, fontSize: 118, lineHeight: 1, color: "#fff", WebkitTextStroke: "10px #061334", paintOrder: "stroke fill", textShadow: "0 8px 0 rgba(0,0,0,.3)", whiteSpace: "nowrap", paddingTop: 12 }}>{cab[0]} <span style={{ color: AMARELO }}>{cab[1]}</span></div>
        <div style={{ position: "absolute", right: 40, top: 48, display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
          <div style={{ ...TT, fontSize: 48, color: "#fff", background: c.final ? "rgba(120,0,12,.9)" : "rgba(5,10,35,.75)", border: `4px solid ${borda}`, borderRadius: 18, padding: "12px 24px 3px", whiteSpace: "nowrap" }}>{T.blocos[c.bloco! - 1]}</div>
          <div style={{ ...TT, fontSize: 40, color: "#fff", WebkitTextStroke: "6px #061334", paintOrder: "stroke fill" }}>{c.n}<span style={{ color: AMARELO }}>/{c.total}</span></div>
        </div>
      </>)}
      <div style={{ position: "absolute", left: G.cx - G.w / 2 - 40, width: G.w + 80, top: G.cy - G.h / 2 - 20, height: G.h + 40, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: t * 0.06,
        opacity: entra, scale: String(interpolate(entra, [0, 1], [0.7, 1]) * (contando ? 1 + 0.008 * Math.sin(f / 6) : 1)) }}>
        {rows.map((r, ri) => (
          <div key={ri} style={{ display: "flex", alignItems: "center", gap: t * VAO, height: t * 1.02 }}>
            {r.map((p, i) => p === "#"
              ? <div key={i} style={{ minWidth: t * 0.6, textAlign: "center", scale: String(revelado ? interpolate(s, [0, 1], [0.4, 1]) : 1 + 0.06 * Math.sin(f / 5)) }}><Tok p={revelado ? c.resposta! : "?"} t={t} cor={revelado ? "#5dff86" : AMARELO} /></div>
              : <Tok key={i} p={p} t={t} />)}
          </div>
        ))}
      </div>
      {c.alts!.map((a, i) => {
        const e = ent(3 + i * 3), certa = revelado && i === c.certa, apagada = revelado && i !== c.certa;
        return (
          <div key={i} style={{ position: "absolute", ...G.alt(i), width: G.aw, height: G.ah, boxSizing: "border-box", borderRadius: G.ah / 2, background: certa ? "#19c24f" : "#fff", border: `7px solid ${certa ? "#fff" : "#061334"}`,
            boxShadow: certa ? "0 0 0 6px #0a7a2e, 0 14px 0 rgba(0,0,0,.3)" : "0 10px 0 rgba(0,0,0,.3)", display: "flex", alignItems: "center", paddingLeft: 14, paddingRight: 30, opacity: e * (apagada ? interpolate(s, [0, 1], [1, 0.38]) : 1),
            translate: `0 ${(1 - e) * 120}px`, scale: String(certa ? interpolate(s, [0, 1], [1.12, 1.04]) : 1) }}>
            <div style={{ width: G.ah - 36, height: G.ah - 36, borderRadius: "50%", background: certa ? "#fff" : CORES[i], display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, ...TT, fontSize: G.afs * 0.86, color: certa ? "#0a7a2e" : "#fff", paddingTop: 10, boxSizing: "border-box" }}>{"ABC"[i]}</div>
            <span style={{ ...TT, flex: 1, textAlign: "center", fontSize: G.afs, color: certa ? "#fff" : TINTA, whiteSpace: "nowrap", paddingTop: G.afs * 0.12 }}>{a}</span>
          </div>
        );
      })}
      {!revelado && (
        <div style={{ opacity: entra }}>
          <div style={{ position: "absolute", left: G.barra.left, top: G.barra.top, width: G.barra.w, height: G.barra.h, borderRadius: G.barra.h / 2, background: "rgba(5,10,35,.6)", border: "6px solid #fff", overflow: "hidden", boxShadow: "0 8px 0 rgba(0,0,0,.25)", boxSizing: "border-box" }}>
            <div style={{ width: `${prog * 100}%`, height: "100%", borderRadius: G.barra.h / 2, background: prog > 0.5 ? "#39e05a" : prog > 0.25 ? AMARELO : "#ff4d3d" }} />
          </div>
          <div style={{ position: "absolute", left: G.conta.left, top: G.conta.top, width: G.conta.t, height: G.conta.t, borderRadius: "50%", background: TINTA, border: `7px solid ${AMARELO}`, display: "flex", alignItems: "center", justifyContent: "center",
            ...TT, fontSize: 86, color: "#fff", paddingTop: 10, boxSizing: "border-box", scale: String(contando ? 1 + 0.05 * Math.sin(f / 3) : 1) }}>{restante}</div>
        </div>
      )}
      {revelado && (
        <div style={{ position: "absolute", left: G.cur.left, right: G.cur.right, top: G.cur.top, minHeight: 170, display: "flex", alignItems: "center", gap: 22, boxSizing: "border-box",
          padding: "16px 34px", borderRadius: 26, background: "rgba(255,250,235,.96)", boxShadow: "0 14px 30px rgba(0,0,0,.35)", opacity: cur, translate: `0 ${(1 - cur) * 30}px` }}>
          <Em arq="1f4a1" tam={76} style={{ flexShrink: 0 }} />
          <span style={{ fontFamily: texto, fontWeight: 700, fontSize: fsCur, lineHeight: 1.12, color: TINTA, textWrap: "balance" }}>{c.curiosidade!.replace(/ ([×÷+−=]) /g, "\u00a0$1\u00a0")}</span>
        </div>
      )}
      <Bolinha pose={pose} trocaEm={revelado ? c.revela! : 0} falando={revelado && f > c.revela! + 8 && f < c.dur - fps} pos={v ? { x: 540, y: 1720, larg: 1000 } : { x: 200, y: 930, larg: 760 }} />
      <Audio src={staticFile("sfx/whoosh.wav")} volume={0.45} />
      {c.chamada && <Sequence from={2} layout="none"><Audio src={staticFile(c.chamada)} /></Sequence>}
      <Sequence from={c.leitura!} durationInFrames={c.conta! * fps} layout="none"><Audio src={staticFile(`sfx/contagem-${c.conta}.wav`)} volume={0.7} /></Sequence>
      <Sequence from={c.revela!} layout="none"><Audio src={staticFile("sfx/revela.wav")} volume={0.65} /></Sequence>
      <Sequence from={c.revela! + 8} layout="none"><Audio src={staticFile(c.audioB!)} /></Sequence>
    </AbsoluteFill>
  );
};

const Base: React.FC<{ dados: DadosS; layout: Layout }> = ({ dados, layout }) => (
  <LayoutCtx.Provider value={layout}>
    <TextosCtx.Provider value={dados.textos}>
      <CorCtx.Provider value={dados.cor ?? ["#7c1020", "#1d3b8f"]}>
        <AbsoluteFill>
          <Audio src={staticFile(`musica/${dados.musica ?? "fun-vibe.mp3"}`)} loop volume={0.07} />
          {dados.textos.visual === "cheio" ? <FundoCheio cenas={dados.cenas} /> : <Fundo />}
          {dados.cenas.map((c, i) => (
            <Sequence key={i} from={c.from} durationInFrames={c.dur}>{c.tipo === "item" ? (c.linhas ? <ItemConta c={c} /> : c.alts ? <ItemQuiz c={c} /> : dados.textos.visual === "cheio" && !layout.vertical ? <ItemCheio c={c} /> : <Item c={c} />) : <Painel c={c} />}</Sequence>
          ))}
        </AbsoluteFill>
      </CorCtx.Provider>
    </TextosCtx.Provider>
  </LayoutCtx.Provider>
);
export const SemVogais: React.FC<{ dados: DadosS }> = ({ dados }) => <Base dados={dados} layout={H} />;
export const SemVogaisShort: React.FC<{ dados: DadosS }> = ({ dados }) => <Base dados={dados} layout={V} />;

// Miniatura no molde que venceu o A/B (006/005): faixa vermelha com a pergunta, blocos de letras com lacunas, emoji grande,
// frase curta e selo de quantidade. Cores de fundo variam por versão (A/B/C).
export type ThumbSProps = { lang: "pt" | "en"; faixa: [string, string]; nome: string; emoji: string; dica: string; selo: string; cor: [string, string]; extra?: string;
  modelo?: "gigante" | "bandeiras" | "niveis" | "pergunta" | "cem" | "placar"; alts?: string[]; bandeiras?: string[]; nome2?: string; rotulos?: [string, string] };
// 046 (26/12/2026): três modelos novos, tirados dos concorrentes do "país sem vogais" (pesquisa/analises/2026-12-26-…):
//  gigante = só a faixa, UMA palavra curta em peças enormes e a seta vermelha; bandeiras = peças + fileira de bandeiras como alternativas;
//  niveis = nível 1 (fácil) contra nível 100 (impossível). Sem logo, sem selo e nada no canto inferior direito.
const Seta: React.FC<{ x: number; y: number; tam: number; giro?: number }> = ({ x, y, tam, giro = 0 }) => (
  <svg viewBox="0 0 100 120" style={{ position: "absolute", left: x - tam / 2, top: y, width: tam, height: tam * 1.2, rotate: `${giro}deg`, filter: "drop-shadow(0 8px 0 rgba(0,0,0,.35))" }}>
    <path d="M50 4 L96 56 H68 V116 H32 V56 H4 Z" fill={VERMELHO} stroke="#fff" strokeWidth="7" strokeLinejoin="round" />
  </svg>
);
const FaixaThumb: React.FC<{ faixa: [string, string] }> = ({ faixa }) => (
  <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 170, background: VERMELHO, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 10px 0 rgba(0,0,0,.25)" }}>
    <div style={{ fontFamily: titulo, fontSize: faixa.join(" ").length > 18 ? 92 : 112, color: "#fff", letterSpacing: -2, textShadow: "0 6px 0 rgba(0,0,0,.35)", whiteSpace: "nowrap", paddingTop: 12 }}>
      {faixa[0]} <span style={{ color: AMARELO }}>{faixa[1]}</span>
    </div>
  </div>
);
const RaiosThumb: React.FC<{ cor: [string, string]; cy?: string }> = ({ cor, cy = "60%" }) => (
  <AbsoluteFill style={{ background: `radial-gradient(circle at 50% ${cy}, ${cor[1]} 0%, ${cor[0]} 100%)`, overflow: "hidden" }}>
    <AbsoluteFill style={{ opacity: 0.16 }}>
      {Array.from({ length: 16 }).map((_, i) => (
        <div key={i} style={{ position: "absolute", left: "50%", top: cy, width: 1400, height: 90, background: "#fff", transformOrigin: "0 50%", rotate: `${(i * 360) / 16}deg`, clipPath: "polygon(0 50%, 100% 0, 100% 100%)" }} />
      ))}
    </AbsoluteFill>
  </AbsoluteFill>
);
const ThumbModelo: React.FC<ThumbSProps> = ({ lang, faixa, nome, cor, modelo, emoji, alts = [], bandeiras = [], nome2 = "", rotulos = ["", ""] }) => {
  // 048 (27/12/2026): três modelos tirados dos quizzes de conhecimentos gerais mais vistos (pesquisa/analises/2026-12-27-…):
  //  pergunta = UMA pergunta fácil com figura grande e alternativas A/B/C; cem = "100 PERGUNTAS" gigante + grade de 4 figuras;
  //  placar = desafio de placar ("VOCÊ ACERTA 70 DE 100?"). Nada no canto inferior direito.
  const TXT = (cor2: string, tam: number, borda = 14): React.CSSProperties => ({ fontFamily: titulo, fontSize: tam, lineHeight: 0.9, color: cor2, WebkitTextStroke: `${borda}px #061334`, paintOrder: "stroke fill", textShadow: "0 10px 0 rgba(0,0,0,.4)", whiteSpace: "nowrap" });
  if (modelo === "pergunta") {
    return (
      <AbsoluteFill>
        <RaiosThumb cor={cor} cy="60%" />
        <FaixaThumb faixa={faixa} />
        
        <Img src={staticFile(emoji)} style={{ position: "absolute", left: 46, top: 216, width: 470, height: 470, rotate: "-6deg", filter: "drop-shadow(7px 0 0 #fff) drop-shadow(-7px 0 0 #fff) drop-shadow(0 7px 0 #fff) drop-shadow(0 -7px 0 #fff) drop-shadow(0 16px 14px rgba(0,0,0,.45))" }} />
        {alts.map((a, i) => (
          <div key={i} style={{ position: "absolute", left: 560, top: 204 + i * 168, width: 676, height: 146, boxSizing: "border-box", borderRadius: 73, background: "#fff", border: "8px solid #061334", boxShadow: "0 10px 0 rgba(0,0,0,.35)",
            display: "flex", alignItems: "center", gap: 22, paddingLeft: 12 }}>
            <div style={{ width: 108, height: 108, borderRadius: "50%", background: VERMELHO, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: titulo, fontSize: 84, color: "#fff", paddingTop: 10, boxSizing: "border-box", flexShrink: 0 }}>{"ABC"[i]}</div>
            <span style={{ fontFamily: titulo, fontSize: a.length > 8 ? 78 : 94, color: TINTA, paddingTop: 12, whiteSpace: "nowrap" }}>{a}</span>
          </div>
        ))}
      </AbsoluteFill>
    );
  }
  if (modelo === "cem") {
    return (
      <AbsoluteFill>
        <RaiosThumb cor={cor} cy="58%" />
        <FaixaThumb faixa={faixa} />
        <div style={{ position: "absolute", left: 20, top: 200, width: 690, display: "flex", flexDirection: "column", alignItems: "center" }}>
          <span style={{ ...TXT(AMARELO, 380, 20), letterSpacing: -6 }}>{nome}</span>
          <span style={{ ...TXT("#fff", 124), marginTop: -8 }}>{nome2}</span>
        </div>
        <div style={{ position: "absolute", left: 734, top: 204, width: 500, display: "flex", flexWrap: "wrap", gap: 20 }}>
          {bandeiras.map((b, i) => (
            <div key={i} style={{ width: 236, height: 228, borderRadius: 34, background: "#fff", border: "7px solid #061334", boxSizing: "border-box", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 10px 0 rgba(0,0,0,.35)", rotate: `${(i % 3 ? 1.5 : -1.5)}deg` }}>
              <Img src={staticFile(b)} style={{ width: 176, height: 176 }} />
            </div>
          ))}
        </div>
      </AbsoluteFill>
    );
  }
  if (modelo === "placar") {
    return (
      <AbsoluteFill>
        <RaiosThumb cor={cor} cy="58%" />
        <FaixaThumb faixa={faixa} />
        <Img src={staticFile(emoji)} style={{ position: "absolute", left: 40, top: 232, width: 440, height: 440, rotate: "-7deg", filter: "drop-shadow(7px 0 0 #fff) drop-shadow(-7px 0 0 #fff) drop-shadow(0 7px 0 #fff) drop-shadow(0 -7px 0 #fff) drop-shadow(0 16px 14px rgba(0,0,0,.45))" }} />
        <div style={{ position: "absolute", left: 480, top: 196, width: 780, display: "flex", flexDirection: "column", alignItems: "center" }}>
          <span style={{ ...TXT(AMARELO, 340, 20), letterSpacing: -4 }}>{nome}</span>
          <span style={{ ...TXT("#fff", 168, 16), marginTop: -6 }}>{nome2}</span>
        </div>
      </AbsoluteFill>
    );
  }
  if (modelo === "gigante") {
    // posição da 1ª vogal escondida, para a seta apontar a lacuna
    const n = [...nome].length, tam = Math.min(268, 1180 / (n * 1.12)), passo = tam * 1.12, x0 = 640 - (n * tam + (n - 1) * tam * 0.12) / 2 + tam / 2;
    const iv = [...nome].findIndex((ch) => ehVogal(ch, lang));
    return (
      <AbsoluteFill>
        <RaiosThumb cor={cor} cy="56%" />
        <FaixaThumb faixa={faixa} />
        <Letras nome={nome} lang={lang} cy={365} larg={1180} max={268} frame={0} />
        <Seta x={x0 + iv * passo} y={365 + tam * 0.6 + 30} tam={122} />
      </AbsoluteFill>
    );
  }
  if (modelo === "bandeiras") {
    return (
      <AbsoluteFill>
        <RaiosThumb cor={cor} cy="50%" />
        <FaixaThumb faixa={faixa} />
        <Letras nome={nome} lang={lang} cy={312} larg={900} max={176} frame={0} />
        <div style={{ position: "absolute", left: 0, right: 0, top: 462, display: "flex", justifyContent: "center", gap: 34 }}>
          {bandeiras.map((b, i) => (
            <div key={i} style={{ width: 216, height: 216, borderRadius: 30, background: "#fff", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 12px 0 rgba(0,0,0,.3)", rotate: `${(i % 2 ? 1 : -1) * 2}deg` }}>
              <Img src={staticFile(b)} style={{ width: 194, height: 194 }} />
            </div>
          ))}
        </div>
      </AbsoluteFill>
    );
  }
  // niveis: metade de cima verde (nível 1), metade de baixo vermelha (nível 100)
  const Linha: React.FC<{ topo: number; fundo: string; rot: string; palavra: string; corRot: string }> = ({ topo, fundo, rot, palavra, corRot }) => (
    <div style={{ position: "absolute", left: 0, right: 0, top: topo, height: 360, background: fundo, overflow: "hidden" }}>
      <div style={{ position: "absolute", left: 36, top: 0, width: 330, height: 360, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", fontFamily: titulo, color: "#fff", lineHeight: 0.9, textShadow: "0 7px 0 rgba(0,0,0,.4)" }}>
        <span style={{ fontSize: 84 }}>{rot.split(" ")[0]}</span>
        <span style={{ fontSize: rot.split(" ")[1].length > 2 ? 170 : 220, color: corRot }}>{rot.split(" ")[1]}</span>
      </div>
      <div style={{ position: "absolute", left: 390, right: 20, top: 0, height: 360 }}>
        <Letras nome={palavra} lang={lang} cy={172} larg={840} max={190} frame={0} />
      </div>
    </div>
  );
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Linha topo={0} fundo="linear-gradient(90deg,#0f8a3c,#22c55e)" rot={rotulos[0]} palavra={nome} corRot={AMARELO} />
      <Linha topo={360} fundo="linear-gradient(90deg,#8f0d18,#e11d2a)" rot={rotulos[1]} palavra={nome2} corRot={AMARELO} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 352, height: 16, background: "#fff" }} />
    </AbsoluteFill>
  );
};
export const SemVogaisThumb: React.FC<ThumbSProps> = (props) => {
  const { lang, faixa, nome, emoji, dica, selo, cor, extra } = props;
  const raios = Array.from({ length: 16 });
  if (props.modelo) return <ThumbModelo {...props} />;
  return (
    <AbsoluteFill style={{ background: `radial-gradient(circle at 50% 58%, ${cor[1]} 0%, ${cor[0]} 100%)`, overflow: "hidden" }}>
      <AbsoluteFill style={{ opacity: 0.16 }}>
        {raios.map((_, i) => (
          <div key={i} style={{ position: "absolute", left: "50%", top: "60%", width: 1400, height: 90, background: "#fff", transformOrigin: "0 50%", rotate: `${(i * 360) / raios.length}deg`, clipPath: "polygon(0 50%, 100% 0, 100% 100%)" }} />
        ))}
      </AbsoluteFill>
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 170, background: VERMELHO, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 10px 0 rgba(0,0,0,.25)" }}>
        <div style={{ fontFamily: titulo, fontSize: faixa.join(" ").length > 18 ? 92 : 104, color: "#fff", letterSpacing: -2, textShadow: "0 6px 0 rgba(0,0,0,.35)", whiteSpace: "nowrap" }}>
          {faixa[0]} <span style={{ color: AMARELO }}>{faixa[1]}</span>
        </div>
      </div>
      <Letras nome={nome} lang={lang} cy={350} larg={1180} max={132} frame={0} />
      <Img src={staticFile(emoji)} style={{ position: "absolute", left: 150, top: 440, width: 250, height: 250, rotate: "-8deg", filter: "drop-shadow(0 14px 20px rgba(0,0,0,.45))" }} />
      {extra && <div style={{ position: "absolute", left: 430, top: 560, fontFamily: titulo, fontSize: 44, color: "#111", background: "#fff", padding: "8px 20px 2px", borderRadius: 14, rotate: "-4deg", boxShadow: "6px 6px 0 #000" }}>{extra}</div>}
      <div style={{ position: "absolute", bottom: 140, right: 56, fontFamily: titulo, fontSize: 50, lineHeight: 1.1, color: "#fff", textShadow: "0 4px 0 #000", textAlign: "right", whiteSpace: "pre-line" }}>{dica}</div>
      <div style={{ position: "absolute", bottom: 40, right: 50, fontFamily: titulo, fontSize: 54, color: "#000", background: AMARELO, padding: "10px 28px", borderRadius: 16, rotate: "-3deg", boxShadow: "8px 8px 0 #000" }}>{selo}</div>
      <Img src={staticFile(`logo-${lang}.png`)} style={{ position: "absolute", bottom: 10, left: 14, width: 150, height: 150 }} />
    </AbsoluteFill>
  );
};
