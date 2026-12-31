// Formato "natal" (017 Desafio de Natal em Família): jogo para a sala, na TV, em dezembro.
// Apresentadora: bola de energia de Natal (public/mascote/bolinha-natal). 4 rodadas com cenário e mecânica próprios
// (Você Prefere, Emojis, Fato ou Fake, Não Diga), placar da família entre as rodadas, neve caindo e cartão de Natal
// com texto grande para ler de longe. Componente isolado: não depende dos outros formatos.
import React, { createContext, useContext } from "react";
import { AbsoluteFill, Img, Sequence, staticFile, useCurrentFrame, useVideoConfig, interpolate, spring, random } from "remotion";
import { Html5Audio as Audio } from "remotion";
import { loadFont } from "@remotion/google-fonts/LuckiestGuy";
import { loadFont as loadFredoka } from "@remotion/google-fonts/Fredoka";

const { fontFamily: titulo } = loadFont("normal", { weights: ["400"], subsets: ["latin", "latin-ext"] });
const { fontFamily: texto } = loadFredoka("normal", { weights: ["500", "600", "700"], subsets: ["latin", "latin-ext"] });
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const VERMELHO = "#C8102E", VERDE = "#15803D", OURO = "#E8B93A", TINTA = "#2a1a12", CREME = "rgba(255,249,238,.95)";

type Rodada = "prefere" | "emojis" | "fato" | "naodiga";
type Pose = "acenando" | "pensando" | "comemorando" | "surpresa";
export type CenaNatal = {
  tipo: "intro" | "rodada" | "item" | "placar" | "outro" | "gancho" | "cta"; from: number; dur: number; audio?: string; fala?: string;
  cenario?: string; rodada?: Rodada; ordem?: number; nome?: string; regra?: string; sub?: boolean; texto?: string;
  n?: number; total?: number; conta?: number; leitura?: number; revela?: number; audioA?: string; audioB?: string; falaA?: string; falaB?: string;
  opA?: { emoji: string; texto: string }; opB?: { emoji: string; texto: string }; emojis?: string[]; emoji?: string; emojiResposta?: string;
  v?: boolean; pedido?: string; resposta?: string; curiosidade?: string;
};
export type TextosNatal = {
  titulo: [string, string]; comoJogar: string; ou: string; fato: string; fake: string; rotulo: [string, string]; eudisse: string;
  placarTela: string; placarSub: string; fim: string; fale: string; escolha: string; rodadaN: string; nomes: Record<Rodada, string>;
};
export type DadosNatal = { fps: number; total: number; cenas: CenaNatal[]; textos: TextosNatal; musica?: string; cenarios: Record<string, string>; tema?: Partial<TemaNatal> };

type Layout = { vertical: boolean; card: { left: number; top: number; width: number; height: number }; corte: number; bola: { x: number; y: number; larg: number }; k: number };
const HORIZONTAL: Layout = { vertical: false, card: { left: 610, top: 150, width: 1250, height: 780 }, corte: 0.56, bola: { x: 300, y: 640, larg: 1000 }, k: 1 };
const VERTICAL: Layout = { vertical: true, card: { left: 45, top: 270, width: 990, height: 1120 }, corte: 0.55, bola: { x: 540, y: 1640, larg: 900 }, k: 1.05 };
const LayoutCtx = createContext<Layout>(HORIZONTAL);
const TextosCtx = createContext<TextosNatal | null>(null);
const useTextos = () => useContext(TextosCtx)!;
// Tema visual: o 017 usa o padrão (Natal). O 021 (Ano Novo) troca partículas, mascote, cores e enfeites pelo campo "tema" do vídeo.
export type TemaNatal = { particulas: "neve" | "confete"; mascote: string; poses: Record<Pose, string>; v: string; g: string; faixa: string;
  deco: [string, string]; fim: string[]; abre: string; brilho: string };
export const TEMA_NATAL: TemaNatal = { particulas: "neve", mascote: "bolinha-natal", poses: { acenando: "acenando", pensando: "pensando", comemorando: "comemorando", surpresa: "surpresa" },
  v: VERMELHO, g: VERDE, faixa: "rgba(90,8,20,.82)", deco: ["🎄", "⭐"], fim: ["🎄", "🎅", "🎁"], abre: "🎄", brilho: "rgba(120,200,255,.45)" };
const TemaCtx = createContext<TemaNatal>(TEMA_NATAL);
const useTema = () => useContext(TemaCtx);

// emoji decorativo como imagem Twemoji (baixada pelo preparar-natal), sem depender da fonte de emoji do sistema
const arqEmoji = (e: string) => {
  const cps = [...e].map((c) => c.codePointAt(0)!.toString(16));
  return `emoji/${(cps.includes("200d") ? cps : cps.filter((c) => c !== "fe0f")).join("-")}.svg`;
};
const Em: React.FC<{ e: string; tam: number; style?: React.CSSProperties }> = ({ e, tam, style }) => <Img src={staticFile(arqEmoji(e))} style={{ width: tam, height: tam, ...style }} />;
export const EMOJIS_NATAL = ["🎄", "⭐", "🎅", "🎁", "👨", "👩", "👧", "👦", "👵", "💡", "🗣️", "🔔", "📝"];

// ---------- fundo: cenário + correção de cor + vinheta + neve ----------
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
const CORES_FESTA = ["#FFD166", "#F8F9FA", "#4CC9F0", "#B388FF", "#FF6FB5", "#E8B93A"];
const Confete: React.FC<{ qtd?: number }> = ({ qtd = 55 }) => {
  const f = useCurrentFrame();
  const { width, height } = useVideoConfig();
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      {Array.from({ length: qtd }, (_, i) => {
        const w = 8 + random(`cw${i}`) * 10, vel = 1.2 + random(`cv${i}`) * 2.2;
        const y = ((random(`cy${i}`) * (height + 60) + f * vel) % (height + 60)) - 30;
        const x = random(`cx${i}`) * width + Math.sin(f / (20 + random(`cs${i}`) * 30) + i) * 30;
        return <div key={i} style={{ position: "absolute", left: x, top: y, width: w, height: w * 0.45, borderRadius: 2, background: CORES_FESTA[i % CORES_FESTA.length],
          opacity: 0.75, rotate: `${f * (3 + random(`cr${i}`) * 6) + i * 40}deg`, scale: `1 ${Math.abs(Math.cos(f / 6 + i))}` }} />;
      })}
    </AbsoluteFill>
  );
};
// fogos de artifício: 3 explosões alternadas, cada uma num ponto sorteado da metade de cima
const Fogos: React.FC = () => {
  const f = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const CICLO = 54;
  return (
    <AbsoluteFill style={{ pointerEvents: "none", mixBlendMode: "screen" }}>
      {[0, 18, 36].map((off, k) => {
        const n = Math.floor((f + off) / CICLO), t = ((f + off) % CICLO) / CICLO;
        const cx = (0.1 + random(`fx${k}-${n}`) * 0.8) * width, cy = (0.08 + random(`fy${k}-${n}`) * 0.32) * height;
        const cor = CORES_FESTA[Math.floor(random(`fc${k}-${n}`) * CORES_FESTA.length)], raio = (140 + random(`fr${k}-${n}`) * 140) * (height > width ? 0.8 : 1);
        const r = raio * (1 - Math.pow(1 - t, 3)), op = t < 0.1 ? t * 10 : Math.max(0, 1 - (t - 0.1) / 0.9);
        return (
          <React.Fragment key={k}>
            <div style={{ position: "absolute", left: cx - 60, top: cy - 60, width: 120, height: 120, borderRadius: "50%", background: `radial-gradient(circle, ${cor} 0%, transparent 70%)`, opacity: op * 0.5 }} />
            {Array.from({ length: 22 }, (_, i) => {
              const a = (i / 22) * Math.PI * 2;
              return <div key={i} style={{ position: "absolute", left: cx + Math.cos(a) * r - 4, top: cy + Math.sin(a) * r + t * t * 40 - 4, width: 8, height: 8, borderRadius: "50%",
                background: cor, opacity: op, boxShadow: `0 0 12px ${cor}` }} />;
            })}
          </React.Fragment>
        );
      })}
    </AbsoluteFill>
  );
};
// céu noturno desenhado (cenário "ceu:#cor1,#cor2"): degradê, estrelas, prédios em silhueta e fogos
const Ceu: React.FC<{ cores: string[] }> = ({ cores }) => {
  const f = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const predios = Array.from({ length: 26 }, (_, i) => ({ w: width / 26 + 2, h: (0.08 + random(`ph${i}`) * 0.16) * height }));
  return (
    <AbsoluteFill style={{ background: `linear-gradient(180deg, ${cores[0]} 0%, ${cores[1]} 75%, ${cores[2] ?? cores[1]} 100%)` }}>
      {Array.from({ length: 70 }, (_, i) => (
        <div key={i} style={{ position: "absolute", left: random(`ex${i}`) * width, top: random(`ey${i}`) * height * 0.7, width: 3, height: 3, borderRadius: "50%", background: "#fff",
          opacity: 0.3 + 0.5 * Math.abs(Math.sin(f / 18 + i)) }} />
      ))}
      <Fogos />
      <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, display: "flex", alignItems: "flex-end" }}>
        {predios.map((p, i) => (
          <div key={i} style={{ width: p.w, height: p.h, background: "#0a0a1e", position: "relative" }}>
            {Array.from({ length: Math.floor(p.h / 34) }, (_, j) => (
              <div key={j} style={{ position: "absolute", left: 10, top: 14 + j * 34, width: p.w - 20, height: 8, background: random(`jl${i}-${j}`) > 0.55 ? "rgba(255,214,102,.55)" : "transparent" }} />
            ))}
          </div>
        ))}
      </div>
    </AbsoluteFill>
  );
};
const Fundo: React.FC<{ src: string }> = ({ src }) => {
  const f = useCurrentFrame();
  const { vertical } = useContext(LayoutCtx);
  const tema = useTema();
  if (src.startsWith("ceu:")) return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <Ceu cores={src.slice(4).split(",")} />
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 50%, transparent 50%, rgba(0,0,0,.42) 100%)" }} />
      {tema.particulas === "confete" ? <Confete /> : <Neve />}
    </AbsoluteFill>
  );
  const zoom = 1.04 + f * 0.00004; // leve movimento de câmera
  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <Img src={staticFile(src)} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: vertical ? "30% 50%" : "50% 50%",
        scale: String(zoom), filter: "saturate(1.08) brightness(0.9) contrast(1.02)" }} />
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(20,10,40,.18), rgba(60,20,0,.08) 60%, rgba(10,5,20,.28))" }} />
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 50%, transparent 50%, rgba(0,0,0,.42) 100%)" }} />
      {tema.particulas === "confete" ? <Confete /> : <Neve />}
    </AbsoluteFill>
  );
};

// ---------- bolinha de Natal (flutua) ----------
const Bolinha: React.FC<{ pose: Pose; trocaEm: number; falando: boolean; pos?: Layout["bola"] }> = ({ pose, trocaEm, falando, pos }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const L = pos ?? useContext(LayoutCtx).bola;
  const tema = useTema();
  const pop = spring({ frame: f - trocaEm, fps, config: { damping: 9, stiffness: 170 } });
  const alt = L.larg * (572 / 1024);
  const flutua = Math.sin(f / 14) * 14, gira = falando ? Math.sin(f / 4) * 2.2 : Math.sin(f / 25) * 1;
  const s = interpolate(pop, [0, 1], [0.86, 1]) * (falando ? 1 + 0.015 * Math.sin(f / 2.6) : 1);
  return (
    <>
      <div style={{ position: "absolute", left: L.x - L.larg * 0.16, top: L.y + alt * 0.42, width: L.larg * 0.32, height: 34, borderRadius: "50%",
        background: "rgba(0,0,0,.35)", filter: "blur(12px)", scale: String(1 - flutua / 120) }} />
      <Img src={staticFile(`mascote/${tema.mascote}/${tema.poses[pose]}.png`)} style={{ position: "absolute", width: L.larg, height: alt, left: L.x - L.larg / 2, top: L.y - alt / 2,
        transform: `translateY(${flutua}px) rotate(${gira}deg) scale(${s})`, filter: `drop-shadow(0 0 28px ${tema.brilho})` }} />
    </>
  );
};

// ---------- cartão de Natal (onde fica o jogo) ----------
const Cartao: React.FC<{ children: React.ReactNode; entra?: number }> = ({ children, entra = 0 }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { card } = useContext(LayoutCtx);
  const tema = useTema();
  const s = spring({ frame: f - entra, fps, config: { damping: 14, stiffness: 140 } });
  return (
    <div style={{ position: "absolute", ...card, borderRadius: 40, background: CREME, border: `12px solid ${tema.v}`,
      boxShadow: `inset 0 0 0 5px ${OURO}, 0 26px 60px rgba(0,0,0,.45)`, scale: String(interpolate(s, [0, 1], [0.92, 1])), opacity: Math.min(1, s * 1.6), overflow: "hidden" }}>
      {/* azevinho nos cantos */}
      <Em e={tema.deco[0]} tam={54} style={{ position: "absolute", left: 18, top: 14, rotate: "-16deg" }} />
      <Em e={tema.deco[1]} tam={50} style={{ position: "absolute", right: 18, top: 14, rotate: "16deg" }} />
      {children}
    </div>
  );
};
const Zona: React.FC<{ de: number; ate: number; children: React.ReactNode; style?: React.CSSProperties }> = ({ de, ate, children, style }) => {
  const { card } = useContext(LayoutCtx);
  const h = card.height - 24;
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: h * de, height: h * (ate - de), padding: "10px 46px", display: "flex", flexDirection: "column",
      alignItems: "center", justifyContent: "center", textAlign: "center", gap: 12, ...style }}>{children}</div>
  );
};

const Topo: React.FC<{ c: CenaNatal }> = ({ c }) => {
  const L = useContext(LayoutCtx);
  const T = useTextos();
  const r = c.rodada!;
  const tema = useTema();
  const ordem = ["prefere", "emojis", "fato", "naodiga"].indexOf(r) + 1;
  return (
    <div style={{ position: "absolute", top: L.vertical ? 130 : 40, left: L.vertical ? "50%" : L.card.left, translate: L.vertical ? "-50% 0" : undefined,
      display: "flex", alignItems: "center", gap: 16, whiteSpace: "nowrap", fontFamily: titulo, textTransform: "uppercase", fontSize: L.vertical ? 40 : 38, color: "#fff",
      padding: "10px 22px 6px", borderRadius: 20, background: tema.faixa, border: `3px solid ${OURO}` }}>
      {!L.vertical && <span style={{ color: OURO }}>{T.rodadaN} {ordem}</span>}
      <span>{T.nomes[r]}</span>
      {c.tipo === "item" && <span style={{ paddingLeft: 16, borderLeft: "2px solid rgba(255,255,255,.3)" }}>{c.n}<span style={{ color: "#f3c9cf" }}>/{c.total}</span></span>}
    </div>
  );
};

const Contagem: React.FC<{ c: CenaNatal; rotulo: string }> = ({ c, rotulo }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const restante = Math.max(0, Math.ceil((c.revela! - f) / fps));
  const prog = interpolate(f, [c.leitura!, c.revela!], [1, 0], clamp);
  const tema = useTema();
  return (
    <>
      <div style={{ width: 190, height: 190, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center",
        background: `conic-gradient(${tema.v} ${prog * 360}deg, rgba(0,0,0,.12) 0)`, scale: String(1 + 0.05 * Math.sin(f / 3)) }}>
        <div style={{ width: 150, height: 150, borderRadius: "50%", background: "#fff", display: "flex", alignItems: "center", justifyContent: "center",
          fontFamily: titulo, textTransform: "uppercase", fontSize: 96, color: tema.v, paddingTop: 10 }}>{restante}</div>
      </div>
      {rotulo && <div style={{ display: "flex", alignItems: "center", gap: 12, fontFamily: titulo, textTransform: "uppercase", fontSize: 46, color: tema.g }}><Em e="🗣️" tam={50} />{rotulo}</div>}
    </>
  );
};

const Curiosidade: React.FC<{ c: CenaNatal; atraso?: number }> = ({ c, atraso = 1.1 }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const L = useContext(LayoutCtx);
  const cur = interpolate(f, [c.revela! + fps * atraso, c.revela! + fps * (atraso + 0.6)], [0, 1], clamp);
  const n = c.curiosidade!.length;
  return (
    <div style={{ fontFamily: texto, fontWeight: 600, fontSize: (n > 110 ? 36 : n > 80 ? 40 : 46) * L.k, lineHeight: 1.22, color: TINTA, opacity: cur,
      translate: `0 ${(1 - cur) * 20}px`, background: "rgba(232,185,58,.18)", borderRadius: 22, padding: "14px 26px" }}><Em e="💡" tam={44 * L.k} style={{ verticalAlign: "-8px", marginRight: 10 }} />{c.curiosidade}</div>
  );
};

// ---------- item de cada rodada ----------
const Item: React.FC<{ c: CenaNatal }> = ({ c }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const L = useContext(LayoutCtx);
  const T = useTextos();
  const tema = useTema();
  const revelado = f >= c.revela!, contando = f >= c.leitura! && !revelado;
  const s = spring({ frame: f - c.revela!, fps, config: { damping: 9, stiffness: 200 } });
  const entra = (d: number) => spring({ frame: f - d, fps, config: { damping: 12, stiffness: 170 } });
  const pose: Pose = revelado ? (c.rodada === "fato" && !c.v ? "surpresa" : "comemorando") : contando ? "pensando" : "acenando";
  const falando = f < c.leitura! - 6 || (revelado && f > c.revela! + 8 && f < c.dur - fps);
  const corte = L.corte;
  let cima: React.ReactNode = null, baixo: React.ReactNode = null;

  if (c.rodada === "prefere") {
    const Op: React.FC<{ o: { emoji: string; texto: string }; cor: string; d: number }> = ({ o, cor, d }) => (
      <div style={{ flex: 1, height: "100%", borderRadius: 30, background: cor, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
        gap: 10, padding: 18, boxShadow: "0 10px 0 rgba(0,0,0,.2)", scale: String(entra(d)) }}>
        <Img src={staticFile(o.emoji)} style={{ width: 130 * L.k, height: 130 * L.k }} />
        <span style={{ fontFamily: texto, fontWeight: 700, fontSize: (o.texto.length > 30 ? 40 : 48) * L.k, lineHeight: 1.1, color: "#fff" }}>{o.texto}</span>
      </div>
    );
    cima = (
      <div style={{ display: "flex", alignItems: "center", gap: 18, width: "100%", height: "88%" }}>
        <Op o={c.opA!} cor={tema.v} d={2} />
        <span style={{ fontFamily: titulo, textTransform: "uppercase", fontSize: 54, color: TINTA, paddingTop: 8 }}>{T.ou.toUpperCase()}</span>
        <Op o={c.opB!} cor={tema.g} d={8} />
      </div>
    );
    baixo = contando ? <Contagem c={c} rotulo={T.escolha} /> : revelado ? <Curiosidade c={c} atraso={0.3} /> : null;
  } else if (c.rodada === "emojis") {
    const tam = (c.emojis!.length > 4 ? 140 : 170) * L.k;
    cima = (
      <div style={{ display: "flex", gap: 22, padding: "20px 34px", borderRadius: 34, background: "#fff", boxShadow: "inset 0 0 0 4px rgba(200,16,46,.15)" }}>
        {c.emojis!.map((e, i) => <Img key={i} src={staticFile(e)} style={{ width: tam, height: tam, scale: String(entra(2 + i * 5)) }} />)}
      </div>
    );
    baixo = contando ? <Contagem c={c} rotulo={T.fale} /> : revelado ? (
      <>
        <div style={{ fontFamily: titulo, textTransform: "uppercase", fontSize: (c.resposta!.length > 24 ? 58 : 74) * L.k, lineHeight: 1.05, color: tema.g, paddingTop: 8,
          scale: String(interpolate(s, [0, 1], [0.4, 1])) }}>{c.resposta!.toUpperCase()}</div>
        <Curiosidade c={c} />
      </>
    ) : null;
  } else {
    const fato = c.rodada === "fato";
    const n = c.pedido!.length;
    cima = (
      <>
        <Img src={staticFile(c.emoji!)} style={{ width: 110 * L.k, height: 110 * L.k, scale: String(entra(2)) }} />
        <span style={{ fontFamily: texto, fontWeight: 700, fontSize: (n > 60 ? 52 : n > 40 ? 58 : 66) * L.k, lineHeight: 1.15, color: TINTA }}>{c.pedido}</span>
      </>
    );
    if (contando) baixo = fato ? (
      <div style={{ display: "flex", alignItems: "center", gap: 34 }}>
        <span style={{ fontFamily: titulo, textTransform: "uppercase", fontSize: 64, color: "#fff", background: VERDE, padding: "14px 30px 6px", borderRadius: 22 }}>{T.rotulo[0]}</span>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}><Contagem c={c} rotulo="" /></div>
        <span style={{ fontFamily: titulo, textTransform: "uppercase", fontSize: 64, color: "#fff", background: VERMELHO, padding: "14px 30px 6px", borderRadius: 22 }}>{T.rotulo[1]}</span>
      </div>
    ) : <Contagem c={c} rotulo={T.fale} />;
    else if (revelado) baixo = (
      <>
        {fato ? (
          <div style={{ fontFamily: titulo, textTransform: "uppercase", fontSize: 84 * L.k, color: "#fff", background: c.v ? VERDE : VERMELHO, padding: "14px 40px 4px", borderRadius: 24,
            rotate: "-3deg", scale: String(interpolate(s, [0, 1], [1.8, 1])), opacity: Math.min(1, s * 2), boxShadow: "0 10px 0 rgba(0,0,0,.2)" }}>{c.v ? T.fato : T.fake}</div>
        ) : (
          <div style={{ display: "flex", alignItems: "center", gap: 16, whiteSpace: "nowrap", scale: String(interpolate(s, [0, 1], [0.4, 1])) }}>
            <span style={{ fontFamily: titulo, textTransform: "uppercase", fontSize: 36 * L.k, color: "#fff", background: tema.v, padding: "8px 16px 2px", borderRadius: 14, rotate: "-5deg" }}>{T.eudisse}</span>
            <Img src={staticFile(c.emojiResposta!)} style={{ width: 84 * L.k, height: 84 * L.k }} />
            <span style={{ fontFamily: titulo, textTransform: "uppercase", fontSize: (c.resposta!.length > 14 ? 58 : 76) * L.k, color: tema.v, paddingTop: 8 }}>{c.resposta!.replace(/!$/, "").toUpperCase()}</span>
          </div>
        )}
        <Curiosidade c={c} atraso={0.9} />
      </>
    );
  }

  return (
    <AbsoluteFill>
      <Bolinha pose={pose} trocaEm={revelado ? c.revela! : contando ? c.leitura! : 0} falando={falando} />
      <Topo c={c} />
      <Cartao>
        <Zona de={0.04} ate={corte}>{cima}</Zona>
        <div style={{ position: "absolute", left: 80, right: 80, top: (L.card.height - 24) * corte, height: 4, borderRadius: 2, background: "rgba(200,16,46,.2)" }} />
        <Zona de={corte + 0.02} ate={0.99} style={{ justifyContent: "flex-start", paddingTop: 18 }}>{baixo}</Zona>
      </Cartao>
      <Audio src={staticFile("sfx/whoosh.wav")} volume={0.5} />
      <Sequence from={4} layout="none"><Audio src={staticFile(c.audioA!)} /></Sequence>
      {Array.from({ length: c.conta! }, (_, i) => c.leitura! + i * fps).map((t) => (
        <Sequence key={t} from={t} durationInFrames={10} layout="none"><Audio src={staticFile("sfx/tick.wav")} volume={0.7} /></Sequence>
      ))}
      <Sequence from={c.revela!} layout="none"><Audio src={staticFile(c.rodada === "naodiga" ? "sfx/buzina.wav" : "sfx/revela.wav")} volume={0.6} /></Sequence>
      <Sequence from={c.revela! + 10} layout="none"><Audio src={staticFile(c.audioB!)} /></Sequence>
    </AbsoluteFill>
  );
};

// ---------- painéis: abertura, rodada, placar, final, gancho e CTA dos Shorts ----------
const Painel: React.FC<{ c: CenaNatal }> = ({ c }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const T = useTextos();
  const L = useContext(LayoutCtx);
  const tema = useTema();
  const V = tema.v, G = tema.g;
  const pose: Pose = c.tipo === "rodada" || c.tipo === "placar" || c.tipo === "cta" ? "comemorando" : c.tipo === "gancho" ? "surpresa" : "acenando";
  const pulsa = 1 + 0.03 * Math.sin(f / 5);
  const Inscrever = () => (
    <div style={{ display: "flex", alignItems: "center", gap: 14, fontFamily: titulo, textTransform: "uppercase", fontSize: 48, color: "#fff", background: "#e00", padding: "14px 34px 6px",
      borderRadius: 18, scale: String(pulsa), boxShadow: "0 8px 0 #8a0000" }}><Em e="🔔" tam={50} />{T.placarSub.replace(/s*🔔/u, "")}</div>
  );
  let conteudo: React.ReactNode;
  if (c.tipo === "rodada") {
    conteudo = (
      <>
        <span style={{ fontFamily: titulo, textTransform: "uppercase", fontSize: 56, color: OURO, WebkitTextStroke: `2px ${TINTA}` }}>{T.rodadaN} {c.ordem}/4</span>
        <span style={{ fontFamily: titulo, textTransform: "uppercase", fontSize: (c.nome!.length > 16 ? 92 : 110) * L.k, lineHeight: 1, color: V }}>{c.nome}</span>
        <span style={{ fontFamily: texto, fontWeight: 700, fontSize: 54, color: G }}>{c.regra}</span>
        <div style={{ display: "flex", gap: 18, marginTop: 10 }}>{[1, 2, 3, 4].map((i) => (
          <div key={i} style={{ width: 34, height: 34, borderRadius: "50%", background: i <= c.ordem! ? V : "rgba(0,0,0,.12)", border: `4px solid ${OURO}` }} />
        ))}</div>
      </>
    );
  } else if (c.tipo === "placar") {
    conteudo = (
      <>
        <span style={{ fontFamily: titulo, textTransform: "uppercase", fontSize: 92, lineHeight: 1.05, color: V, display: "flex", alignItems: "center", gap: 20 }}><Em e="📝" tam={96} />{T.placarTela}</span>
        <div style={{ display: "flex", gap: 30 }}>{["👨", "👩", "👧", "👦", "👵"].map((e, i) => (
          <Em key={i} e={e} tam={110} style={{ translate: `0 ${Math.sin(f / 6 + i) * 8}px` }} />
        ))}</div>
        {c.sub && <Inscrever />}
      </>
    );
  } else if (c.tipo === "outro" || c.tipo === "cta") {
    conteudo = (
      <>
        <span style={{ fontFamily: titulo, textTransform: "uppercase", fontSize: c.tipo === "cta" ? 84 : 96, lineHeight: 1.05, color: V }}>{c.tipo === "cta" ? c.texto : T.fim}</span>
        <div style={{ display: "flex", gap: 26 }}>{tema.fim.map((e) => <Em key={e} e={e} tam={120} />)}</div>
        <Inscrever />
      </>
    );
  } else if (c.tipo === "gancho") {
    conteudo = <span style={{ fontFamily: titulo, textTransform: "uppercase", fontSize: 104, lineHeight: 1.05, color: V, scale: String(pulsa) }}>{c.texto}</span>;
  } else {
    conteudo = (
      <>
        <Em e={tema.abre} tam={120} />
        <span style={{ fontFamily: titulo, textTransform: "uppercase", fontSize: 118 * L.k, lineHeight: 1, color: V }}>{T.titulo[0]}</span>
        <span style={{ fontFamily: titulo, textTransform: "uppercase", fontSize: 96 * L.k, lineHeight: 1, color: G }}>{T.titulo[1]}</span>
        <span style={{ fontFamily: texto, fontWeight: 600, fontSize: 46, color: TINTA }}>{T.comoJogar}</span>
      </>
    );
  }
  return (
    <AbsoluteFill>
      <Bolinha pose={pose} trocaEm={0} falando={f < c.dur - fps} />
      <Cartao entra={2}><Zona de={0.03} ate={0.99} style={{ gap: 22 }}>{conteudo}</Zona></Cartao>
      {c.tipo === "rodada" && <><Audio src={staticFile("sfx/whoosh.wav")} volume={0.8} /><Sequence from={4} layout="none"><Audio src={staticFile("sfx/sino.wav")} volume={0.6} /></Sequence></>}
      {c.tipo === "placar" && <Audio src={staticFile("sfx/nivel.wav")} volume={0.5} />}
      <Sequence from={c.tipo === "rodada" ? 14 : 3} layout="none"><Audio src={staticFile(c.audio!)} /></Sequence>
    </AbsoluteFill>
  );
};

const Base: React.FC<{ dados: DadosNatal; layout: Layout }> = ({ dados, layout }) => (
  <LayoutCtx.Provider value={layout}>
    <TemaCtx.Provider value={{ ...TEMA_NATAL, ...dados.tema }}>
    <TextosCtx.Provider value={dados.textos}>
      <AbsoluteFill style={{ background: "#120806" }}>
        <Audio src={staticFile(`musica/${dados.musica ?? "fun-vibe.mp3"}`)} loop volume={0.07} />
        {dados.cenas.map((c, i) => (
          <Sequence key={i} from={c.from} durationInFrames={c.dur}>
            <Fundo src={dados.cenarios[c.cenario ?? "abertura"]} />
            {c.tipo === "item" ? <Item c={c} /> : <Painel c={c} />}
          </Sequence>
        ))}
      </AbsoluteFill>
    </TextosCtx.Provider>
    </TemaCtx.Provider>
  </LayoutCtx.Provider>
);
export const Natal: React.FC<{ dados: DadosNatal }> = ({ dados }) => <Base dados={dados} layout={HORIZONTAL} />;
export const NatalShort: React.FC<{ dados: DadosNatal }> = ({ dados }) => <Base dados={dados} layout={VERTICAL} />;

// Miniatura (1280x720, desenhada em 1920x1080): sala com lareira, bolinha grande, pergunta curta e selo
export const NatalThumb: React.FC<{ selo: string; linha1: string; linha2: string }> = ({ selo, linha1, linha2 }) => (
  <AbsoluteFill style={{ width: 1920, height: 1080, scale: String(1280 / 1920), transformOrigin: "0 0" }}>
    <LayoutCtx.Provider value={HORIZONTAL}>
      <Fundo src="natal/sala-lareira.jpg" />
      <AbsoluteFill style={{ background: "linear-gradient(90deg, rgba(90,8,20,.75), rgba(90,8,20,.2) 55%, transparent)" }} />
      <Bolinha pose="surpresa" trocaEm={-100} falando={false} pos={{ x: 1450, y: 560, larg: 1500 }} />
      <div style={{ position: "absolute", left: 60, top: 60, fontFamily: titulo, textTransform: "uppercase", fontSize: 70, color: TINTA, background: OURO, padding: "16px 34px 6px", borderRadius: 24,
        rotate: "-4deg", boxShadow: "0 12px 0 #8a6a12" }}>{selo}</div>
      <div style={{ position: "absolute", left: 70, top: 300, fontFamily: titulo, textTransform: "uppercase", lineHeight: 0.98, WebkitTextStroke: "6px #2a0a0a", paintOrder: "stroke fill",
        textShadow: "0 14px 0 rgba(0,0,0,.45)" }}>
        <div style={{ fontSize: 190, color: "#fff" }}>{linha1}</div>
        <div style={{ fontSize: 150, color: OURO }}>{linha2}</div>
      </div>
      <div style={{ position: "absolute", left: 80, bottom: 70, display: "flex", gap: 24 }}>{["🎄", "🎁", "⭐"].map((e) => <Em key={e} e={e} tam={130} />)}</div>
    </LayoutCtx.Provider>
  </AbsoluteFill>
);

// Miniatura no molde de letras (venceu os A/B de 28/11): faixa com a pergunta, palavra em peças com lacunas, objeto e selo de quantidade.
export type ThumbNatalLetras = { lang: "pt" | "en"; faixa: [string, string]; letras: string; emoji: string; dica: string; selo: string; cor: [string, string] };
export const NatalThumbLetras: React.FC<ThumbNatalLetras> = ({ lang, faixa, letras, emoji, dica, selo, cor }) => {
  const pecas = [...letras];
  const lado = Math.min(150, 1180 / pecas.length - 14);
  return (
    <AbsoluteFill style={{ width: 1920, height: 1080, scale: String(1280 / 1920), transformOrigin: "0 0", overflow: "hidden",
      background: `radial-gradient(circle at 50% 58%, ${cor[1]} 0%, ${cor[0]} 100%)` }}>
      <AbsoluteFill style={{ opacity: 0.16 }}>
        {Array.from({ length: 16 }, (_, i) => (
          <div key={i} style={{ position: "absolute", left: "50%", top: "60%", width: 2100, height: 130, background: "#fff", transformOrigin: "0 50%", rotate: `${(i * 360) / 16}deg`, clipPath: "polygon(0 50%, 100% 0, 100% 100%)" }} />
        ))}
      </AbsoluteFill>
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 250, background: "#C8102E", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 14px 0 rgba(0,0,0,.25)" }}>
        <div style={{ fontFamily: titulo, fontSize: faixa.join(" ").length > 18 ? 138 : 156, color: "#fff", textShadow: "0 9px 0 rgba(0,0,0,.35)", whiteSpace: "nowrap", paddingTop: 18 }}>
          {faixa[0]} <span style={{ color: "#FFD60A" }}>{faixa[1]}</span>
        </div>
      </div>
      <div style={{ position: "absolute", top: 380, left: 0, right: 0, display: "flex", justifyContent: "center", gap: 20 }}>
        {pecas.map((ch, i) => ch === " " ? <div key={i} style={{ width: lado * 0.4 }} /> : (
          <div key={i} style={{ width: lado, height: lado * 1.18, borderRadius: 24, background: ch === "_" ? "rgba(255,255,255,.12)" : "#fff",
            border: ch === "_" ? "8px dashed #FFD60A" : "none", boxShadow: ch === "_" ? "none" : "0 12px 0 rgba(0,0,0,.3)", display: "flex", alignItems: "center", justifyContent: "center",
            fontFamily: titulo, fontSize: lado * 0.86, color: ch === "_" ? "#FFD60A" : "#111", paddingTop: lado * 0.12, rotate: `${(i % 2 ? 1 : -1) * 3}deg` }}>{ch === "_" ? "?" : ch}</div>
        ))}
      </div>
      <Img src={staticFile(arqEmoji(emoji))} style={{ position: "absolute", left: 150, top: 640, width: 380, height: 380, rotate: "-8deg", filter: "drop-shadow(0 20px 30px rgba(0,0,0,.45))" }} />
      <div style={{ position: "absolute", bottom: 215, right: 84, fontFamily: titulo, fontSize: 80, lineHeight: 1.1, color: "#fff", textShadow: "0 6px 0 #000", textAlign: "right", whiteSpace: "pre-line" }}>{dica}</div>
      <div style={{ position: "absolute", bottom: 60, right: 75, fontFamily: titulo, fontSize: 84, color: "#000", background: "#FFD60A", padding: "16px 42px 4px", borderRadius: 24, rotate: "-3deg", boxShadow: "12px 12px 0 #000" }}>{selo}</div>
      <Img src={staticFile(`logo-${lang}.png`)} style={{ position: "absolute", bottom: 15, left: 21, width: 225, height: 225 }} />
    </AbsoluteFill>
  );
};
