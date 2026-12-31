// Formato "presente" (019 Escolha Seu Presente): jogo de Natal para a sala, na TV. Em cada rodada, 3 caixas de presente numeradas
// (vermelha 1, azul 2, amarela 3). A família escolhe em voz alta (contagem), depois as caixas abrem uma a uma e mostram o presente
// (emoji Twemoji + nome + PONTOS). A bolinha de Natal comenta e conta uma curiosidade. Fases temáticas, placar entre as rodadas,
// neve caindo e texto grande para ler de longe. Componente isolado: não depende dos outros formatos.
import React, { createContext, useContext } from "react";
import { AbsoluteFill, Img, Sequence, staticFile, useCurrentFrame, useVideoConfig, interpolate, spring, random } from "remotion";
import { Html5Audio as Audio } from "remotion";
import { loadFont } from "@remotion/google-fonts/LuckiestGuy";
import { loadFont as loadFredoka } from "@remotion/google-fonts/Fredoka";

const { fontFamily: titulo } = loadFont("normal", { weights: ["400"], subsets: ["latin", "latin-ext"] });
const { fontFamily: texto } = loadFredoka("normal", { weights: ["500", "600", "700"], subsets: ["latin", "latin-ext"] });
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const VERMELHO = "#C8102E", VERDE = "#15803D", OURO = "#E8B93A", TINTA = "#2a1a12", CREME = "rgba(255,249,238,.96)";

type Pose = "acenando" | "pensando" | "comemorando" | "surpresa";
export type ItemP = { emoji: string; nome: string; pts: number };
export type CenaPresente = {
  tipo: "intro" | "como" | "fase" | "rodada" | "placar" | "outro" | "gancho" | "cta"; from: number; dur: number; audio?: string; fala?: string;
  cenario?: string; texto?: string; sub?: boolean; fase?: number;
  // rodada
  n?: number; total?: number; mult?: number; conta?: number; leitura?: number; abre?: number[]; cur?: number; curDe?: number; curAte?: number; curTexto?: string;
  audioA?: string; falaA?: string; audioB?: string[]; falaB?: string[]; audioCur?: string; falaCur?: string; itens?: ItemP[]; gancho?: string; nGlobal?: number;
};
export type TextosPresente = {
  titulo: [string, string]; comoJogar: string; passos: string[]; rodadaN: string; faseN: string; escolha: string; dobro: string; sabia: string;
  fases: string[]; fasesRodadas: string[]; placarTela: string; anote: string; placarSub: string; fim: string; fimSub: string; ctaTela: string; ctaSub: string;
};
export type DadosPresente = { ritmo?: number; fps: number; total: number; cenas: CenaPresente[]; textos: TextosPresente; musica?: string; cenarios: Record<string, string> };

type Layout = { vertical: boolean; card: { left: number; top: number; width: number; height: number }; bola: { x: number; y: number; larg: number }; k: number };
const HORIZONTAL: Layout = { vertical: false, card: { left: 610, top: 150, width: 1250, height: 780 }, bola: { x: 300, y: 640, larg: 1000 }, k: 1 };
const VERTICAL: Layout = { vertical: true, card: { left: 45, top: 330, width: 990, height: 1080 }, bola: { x: 540, y: 1640, larg: 900 }, k: 1.05 };
const LayoutCtx = createContext<Layout>(HORIZONTAL);
const TextosCtx = createContext<TextosPresente | null>(null);
const useTextos = () => useContext(TextosCtx)!;
const RitmoCtx = createContext(1);
// fala narrada: toca na velocidade do ritmo do idioma (a duração das cenas já foi calculada com ele)
const Fala: React.FC<{ src: string }> = ({ src }) => <Audio src={staticFile(src)} playbackRate={useContext(RitmoCtx)} />;

// emoji como imagem Twemoji (baixada pelo preparar-presente), sem depender da fonte de emoji do sistema
const arqEmoji = (e: string) => {
  const cps = [...e].map((c) => c.codePointAt(0)!.toString(16));
  return `emoji/${(cps.includes("200d") ? cps : cps.filter((c) => c !== "fe0f")).join("-")}.svg`;
};
const Em: React.FC<{ e: string; tam: number; style?: React.CSSProperties }> = ({ e, tam, style }) => <Img src={staticFile(arqEmoji(e))} style={{ width: tam, height: tam, ...style }} />;
export const EMOJIS_PRESENTE = ["🎄", "⭐", "🎅", "🎁", "👨", "👩", "👧", "👦", "👵", "💡", "🗣️", "🔔", "📝", "👇", "🏆", "✈️", "🍗"];
const EMOJI_FASE = ["🎁", "🍗", "✈️", "🏆"];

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
const Fundo: React.FC<{ src: string; ouro?: boolean; escuro?: number }> = ({ src, ouro, escuro = 0.3 }) => {
  const f = useCurrentFrame();
  const { vertical } = useContext(LayoutCtx);
  const zoom = 1.04 + f * 0.00004; // leve movimento de câmera
  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <Img src={staticFile(src)} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: vertical ? "30% 50%" : "50% 50%",
        scale: String(zoom), filter: "saturate(1.08) brightness(0.9) contrast(1.02)" }} />
      <AbsoluteFill style={{ background: `linear-gradient(180deg, rgba(20,10,40,${escuro}), rgba(60,20,0,${escuro * 0.5}) 60%, rgba(10,5,20,${escuro + 0.1}))` }} />
      {ouro && <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 40%, rgba(255,200,40,.28), rgba(120,60,0,.18) 70%)" }} />}
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 50%, transparent 50%, rgba(0,0,0,.42) 100%)" }} />
      <Neve />
    </AbsoluteFill>
  );
};

// ---------- bolinha de Natal (flutua) ----------
const Bolinha: React.FC<{ pose: Pose; trocaEm: number; falando: boolean; pos?: Layout["bola"] }> = ({ pose, trocaEm, falando, pos }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const L = pos ?? useContext(LayoutCtx).bola;
  const pop = spring({ frame: f - trocaEm, fps, config: { damping: 9, stiffness: 170 } });
  const alt = L.larg * (572 / 1024);
  const flutua = Math.sin(f / 14) * 14, gira = falando ? Math.sin(f / 4) * 2.2 : Math.sin(f / 25) * 1;
  const s = interpolate(pop, [0, 1], [0.86, 1]) * (falando ? 1 + 0.015 * Math.sin(f / 2.6) : 1);
  return (
    <>
      <div style={{ position: "absolute", left: L.x - L.larg * 0.16, top: L.y + alt * 0.42, width: L.larg * 0.32, height: 34, borderRadius: "50%",
        background: "rgba(0,0,0,.35)", filter: "blur(12px)", scale: String(1 - flutua / 120) }} />
      <Img src={staticFile(`mascote/bolinha-natal/${pose}.png`)} style={{ position: "absolute", width: L.larg, height: alt, left: L.x - L.larg / 2, top: L.y - alt / 2,
        transform: `translateY(${flutua}px) rotate(${gira}deg) scale(${s})`, filter: "drop-shadow(0 0 28px rgba(120,200,255,.45))" }} />
    </>
  );
};

// ---------- caixa de presente (CSS puro) ----------
// cor: 0 vermelha, 1 azul, 2 amarela (bem distintas, também para daltônicos). p: progresso da tampa (0 fechada, 1 aberta).
const COR = [
  { base: "#E11D2E", escura: "#8F0B18", clara: "#FF5A66", fita: "#FFE08A", nome: "vermelha" },
  { base: "#1E6FE8", escura: "#0F3F95", clara: "#6FA8FF", fita: "#FFE08A", nome: "azul" },
  { base: "#F5B400", escura: "#A67200", clara: "#FFDD66", fita: "#E11D2E", nome: "amarela" },
];
const Laco: React.FC<{ s: number; fita: string }> = ({ s, fita }) => (
  <div style={{ position: "relative", width: s * 0.7, height: s * 0.3 }}>
    {[-1, 1].map((d) => (
      <div key={d} style={{ position: "absolute", top: 0, left: d < 0 ? 0 : s * 0.33, width: s * 0.37, height: s * 0.26, borderRadius: "50%", border: `${s * 0.065}px solid ${fita}`,
        rotate: `${d * -22}deg`, boxShadow: "0 4px 0 rgba(0,0,0,.18)" }} />
    ))}
    <div style={{ position: "absolute", left: s * 0.28, top: s * 0.08, width: s * 0.14, height: s * 0.14, borderRadius: "50%", background: fita, boxShadow: "0 3px 0 rgba(0,0,0,.25)" }} />
  </div>
);
export const Caixa: React.FC<{ s: number; cor: number; num?: string; p?: number; tampaFica?: boolean; style?: React.CSSProperties }> = ({ s, cor, num, p = 0, tampaFica, style }) => {
  const C = COR[cor], bh = s * 0.72, lh = s * 0.26, lw = s * 1.14, bow = s * 0.3;
  const tampa = tampaFica
    ? { translate: `${s * 0.7 * p}px ${-s * 0.12 * p}px`, rotate: `${28 * p}deg`, opacity: 1 }
    : { translate: `0 ${-p * s * 0.9}px`, rotate: `${-p * 14}deg`, opacity: Math.max(0, 1 - p * 1.25) };
  return (
    <div style={{ position: "relative", width: lw, height: bow + lh + bh, ...style }}>
      {/* corpo */}
      <div style={{ position: "absolute", left: (lw - s) / 2, top: bow + lh, width: s, height: bh, borderRadius: `0 0 ${s * 0.08}px ${s * 0.08}px`,
        background: `linear-gradient(90deg, ${C.escura}, ${C.base} 16%, ${C.base} 84%, ${C.escura})`, boxShadow: "0 16px 26px rgba(0,0,0,.4)", overflow: "hidden" }}>
        <div style={{ position: "absolute", left: "50%", translate: "-50% 0", top: 0, bottom: 0, width: s * 0.17, background: C.fita }} />
        {p > 0 && <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: s * 0.16, background: "linear-gradient(180deg, rgba(0,0,0,.7), rgba(0,0,0,.15) 70%, transparent)" }} />}
        {num && (
          <div style={{ position: "absolute", left: "50%", top: "52%", translate: "-50% -50%", width: s * 0.5, height: s * 0.5, borderRadius: "50%", background: "#fff",
            border: `${s * 0.03}px solid ${C.escura}`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: titulo, fontSize: s * 0.38, color: C.escura,
            paddingTop: s * 0.04, boxShadow: "0 5px 0 rgba(0,0,0,.25)" }}>{num}</div>
        )}
      </div>
      {/* tampa + laço */}
      <div style={{ position: "absolute", left: 0, top: 0, width: lw, height: bow + lh, transformOrigin: "0% 100%", ...tampa }}>
        <div style={{ position: "absolute", left: 0, top: bow, width: lw, height: lh, borderRadius: s * 0.06, background: `linear-gradient(180deg, ${C.clara}, ${C.base} 40%, ${C.escura})`, boxShadow: "0 8px 0 rgba(0,0,0,.25)" }}>
          <div style={{ position: "absolute", left: "50%", translate: "-50% 0", top: 0, bottom: 0, width: s * 0.17, background: C.fita }} />
        </div>
        <div style={{ position: "absolute", left: (lw - s * 0.7) / 2, top: 0 }}><Laco s={s} fita={C.fita} /></div>
      </div>
    </div>
  );
};

// ---------- cartão de Natal (painéis) ----------
const Cartao: React.FC<{ children: React.ReactNode; entra?: number }> = ({ children, entra = 0 }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { card } = useContext(LayoutCtx);
  const s = spring({ frame: f - entra, fps, config: { damping: 14, stiffness: 140 } });
  return (
    <div style={{ position: "absolute", ...card, borderRadius: 40, background: CREME, border: `12px solid ${VERMELHO}`,
      boxShadow: `inset 0 0 0 5px ${OURO}, 0 26px 60px rgba(0,0,0,.45)`, scale: String(interpolate(s, [0, 1], [0.92, 1])), opacity: Math.min(1, s * 1.6), overflow: "hidden" }}>
      <Em e="🎄" tam={54} style={{ position: "absolute", left: 18, top: 14, rotate: "-16deg" }} />
      <Em e="⭐" tam={50} style={{ position: "absolute", right: 18, top: 14, rotate: "16deg" }} />
      {children}
    </div>
  );
};
const Zona: React.FC<{ children: React.ReactNode; style?: React.CSSProperties }> = ({ children, style }) => (
  <div style={{ position: "absolute", inset: 0, padding: "40px 46px 20px", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center", gap: 22, ...style }}>{children}</div>
);

// ---------- rodada: 3 caixas ----------
const fmtPts = (p: number) => `${p > 0 ? "+" : p < 0 ? "−" : ""}${Math.abs(p)}`;
const corPts = (p: number) => (p > 0 ? { bg: p >= 10 ? "#0F9D58" : "#2E9E4F", sombra: "#0a6b3a" } : p < 0 ? { bg: "#DC2626", sombra: "#8f1010" } : { bg: "#64748B", sombra: "#3a4556" });

const Brilhos: React.FC<{ t: number; tam: number }> = ({ t, tam }) => {
  if (t < 0 || t > 26) return null;
  const cores = ["#FFE08A", "#fff", "#FF5A66", "#6FA8FF", "#7CF29A"];
  return (
    <>
      {Array.from({ length: 16 }, (_, i) => {
        const ang = (i / 16) * Math.PI * 2 + random(`a${i}`), dist = (0.35 + random(`d${i}`) * 0.75) * tam * Math.min(1, t / 14);
        const sz = (6 + random(`z${i}`) * 12) * (1 - t / 30);
        return <div key={i} style={{ position: "absolute", left: "50%", top: "50%", width: sz, height: sz, borderRadius: i % 3 ? "50%" : 3, background: cores[i % cores.length],
          translate: `${Math.cos(ang) * dist - sz / 2}px ${Math.sin(ang) * dist - sz / 2 - t * 0.6}px`, rotate: `${t * 14 * (i % 2 ? 1 : -1)}deg` }} />;
      })}
    </>
  );
};

const Caixote: React.FC<{ c: CenaPresente; i: number }> = ({ c, i }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const L = useContext(LayoutCtx);
  const it = c.itens![i], ab = c.abre![i];
  const aberta = f >= ab, t = f - ab;
  const entra = spring({ frame: f - (4 + i * 5), fps, config: { damping: 12, stiffness: 150 } });
  const p = aberta ? interpolate(t, [0, 10], [0, 1], clamp) : 0;
  const pop = aberta ? spring({ frame: t - 3, fps, config: { damping: 8, stiffness: 190 } } as const) : 0;
  const ptsPop = aberta ? spring({ frame: t - 12, fps, config: { damping: 8, stiffness: 220 } }) : 0;
  const c0 = corPts(it.pts);
  const treme = aberta && it.pts < 0 ? Math.sin(t * 1.6) * 3 * Math.max(0, 1 - t / 40) : 0;
  const antes = !aberta && f > c.leitura! ? Math.sin(f / 4 + i) * 1.6 : 0; // caixas balançam na contagem
  const vertical = L.vertical;
  const s = vertical ? 205 : 232;
  const nomeTam = (it.nome.length > 26 ? 38 : it.nome.length > 18 ? 44 : 52) * (vertical ? 1.0 : 1);
  const emojiTam = vertical ? 170 : 196;

  const caixa = (
    <div style={{ position: "relative", scale: String(interpolate(entra, [0, 1], [0.3, 1])), opacity: Math.min(1, entra * 2), rotate: `${antes + treme}deg` }}>
      <Caixa s={s} cor={i} num={String(i + 1)} p={p} />
      {aberta && <div style={{ position: "absolute", left: "50%", top: s * 0.4, width: 0, height: 0 }}><Brilhos t={t} tam={s * 1.1} /></div>}
    </div>
  );
  const emoji = aberta ? (
    <Img src={staticFile(it.emoji)} style={{ width: emojiTam, height: emojiTam, scale: String(interpolate(pop, [0, 1], [0.2, 1])), translate: `0 ${interpolate(pop, [0, 1], [120, 0])}px`,
      filter: "drop-shadow(0 10px 12px rgba(0,0,0,.45))" }} />
  ) : (
    <div style={{ width: emojiTam, height: emojiTam, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: titulo, fontSize: emojiTam * 0.95, color: "#fff",
      WebkitTextStroke: `8px ${COR[i].escura}`, paintOrder: "stroke fill", textShadow: "0 8px 0 rgba(0,0,0,.35)", scale: String(1 + 0.06 * Math.sin(f / 5 + i * 2)), paddingTop: emojiTam * 0.08 }}>?</div>
  );
  const nome = (
    <div style={{ opacity: aberta ? Math.min(1, t / 6) : 0, background: CREME, borderRadius: 22, padding: "8px 18px", boxShadow: "0 6px 0 rgba(0,0,0,.22)", border: `4px solid ${COR[i].base}`,
      fontFamily: texto, fontWeight: 700, fontSize: nomeTam, lineHeight: 1.08, color: TINTA, textAlign: vertical ? "left" : "center", maxWidth: vertical ? 560 : 430 }}>{it.nome}</div>
  );
  const pts = aberta ? (
    <div style={{ display: "inline-flex", alignItems: "baseline", gap: 10, background: c0.bg, borderRadius: 26, padding: `10px 34px 4px`, boxShadow: `0 8px 0 ${c0.sombra}`,
      scale: String(interpolate(ptsPop, [0, 1], [0.2, 1])), opacity: Math.min(1, ptsPop * 2), border: "5px solid #fff" }}>
      <span style={{ fontFamily: titulo, fontSize: (vertical ? 100 : 104) * (it.pts >= 10 || it.pts <= -10 ? 0.95 : 1), color: "#fff", WebkitTextStroke: "2px rgba(0,0,0,.25)" }}>{fmtPts(it.pts)}</span>
      <span style={{ fontFamily: titulo, fontSize: 36, color: "#fff", opacity: 0.9 }}>{it.pts === 1 || it.pts === -1 ? "PT" : "PTS"}</span>
    </div>
  ) : null;

  if (!vertical) {
    return (
      <div style={{ position: "absolute", left: 500 + i * 470, top: 122, width: 440, height: 735, display: "flex", flexDirection: "column", alignItems: "center" }}>
        <div style={{ height: 196, display: "flex", alignItems: "flex-end", justifyContent: "center" }}>{emoji}</div>
        <div style={{ height: 100, display: "flex", alignItems: "center", justifyContent: "center" }}>{nome}</div>
        <div style={{ height: 305, display: "flex", alignItems: "flex-end", justifyContent: "center", paddingBottom: 6 }}>{caixa}</div>
        <div style={{ height: 100, display: "flex", alignItems: "center", justifyContent: "center", marginTop: 18 }}>{pts}</div>
      </div>
    );
  }
  return (
    <div style={{ position: "absolute", left: 40, top: 330 + i * 345, width: 1000, height: 330, display: "flex", alignItems: "center", gap: 18, background: "rgba(255,249,238,.14)", borderRadius: 34, padding: "0 20px" }}>
      <div style={{ width: 300, height: 330, display: "flex", alignItems: "flex-end", justifyContent: "center", paddingBottom: 14 }}>{caixa}</div>
      <div style={{ width: emojiTam, display: "flex", justifyContent: "center", alignItems: "center", height: 330 }}>{emoji}</div>
      <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 14, justifyContent: "center", height: 330 }}>
        {nome}{pts}
      </div>
    </div>
  );
};

const Contagem: React.FC<{ c: CenaPresente; tam: number }> = ({ c, tam }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const restante = Math.max(1, Math.ceil((c.abre![0] - f) / fps));
  const prog = interpolate(f, [c.leitura!, c.abre![0]], [1, 0], clamp);
  return (
    <div style={{ width: tam, height: tam, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center",
      background: `conic-gradient(${VERMELHO} ${prog * 360}deg, rgba(255,255,255,.35) 0)`, scale: String(1 + 0.05 * Math.sin(f / 3)), boxShadow: "0 8px 20px rgba(0,0,0,.4)" }}>
      <div style={{ width: tam * 0.78, height: tam * 0.78, borderRadius: "50%", background: "#fff", display: "flex", alignItems: "center", justifyContent: "center",
        fontFamily: titulo, fontSize: tam * 0.5, color: VERMELHO, paddingTop: tam * 0.05 }}>{restante}</div>
    </div>
  );
};

const Rodada: React.FC<{ c: CenaPresente }> = ({ c }) => {
  const f = useCurrentFrame();
  const L = useContext(LayoutCtx);
  const T = useTextos();
  const abre = c.abre!;
  const contando = f >= c.leitura! && f < abre[0];
  const ultima = abre.filter((a) => f >= a).length - 1; // última caixa aberta (-1 = nenhuma)
  const ptsUlt = ultima >= 0 ? c.itens![ultima].pts : 0;
  const pose: Pose = ultima >= 0 ? (ptsUlt > 0 ? "comemorando" : "surpresa") : contando ? "pensando" : "acenando";
  const trocaEm = ultima >= 0 ? abre[ultima] : contando ? c.leitura! : 0;
  const falando = f < c.leitura! - 6 || (f >= abre[0] && f < c.dur - 24);
  const fase = c.fase ?? 0;
  const mostraCur = f >= c.curDe! && f < c.curAte! + 36;
  const curO = interpolate(f, [c.curDe!, c.curDe! + 12], [0, 1], clamp);
  const n = (c.curTexto ?? "").length;
  const dobro = (c.mult ?? 1) > 1;
  const bannerH = L.vertical
    ? { left: 45, top: 1385, width: 990, height: 270 }
    : { left: 500, top: 905, width: 1380, height: 150 };

  const faixa = (
    <div style={{ position: "absolute", ...(L.vertical ? { left: 0, right: 0, top: 255, justifyContent: "center" } : { left: 500, top: 28 }), display: "flex", alignItems: "center", gap: 18, whiteSpace: "nowrap",
      fontFamily: titulo, textTransform: "uppercase", fontSize: L.vertical ? 44 : 46, color: "#fff" }}>
      <div style={{ display: "flex", gap: 16, alignItems: "center", padding: "10px 24px 5px", borderRadius: 20, background: "rgba(90,8,20,.85)", border: `3px solid ${OURO}` }}>
        {(!L.vertical || (c.total ?? 0) > 1) && <span style={{ color: OURO }}>{T.rodadaN} {c.n}/{c.total}</span>}
        <span>{T.fases[fase]}</span>
      </div>
      {dobro && <div style={{ padding: "10px 24px 5px", borderRadius: 20, background: OURO, color: TINTA, border: "3px solid #fff", rotate: "-2deg", boxShadow: "0 6px 0 #8a6a12" }}>{T.dobro}</div>}
    </div>
  );

  return (
    <AbsoluteFill>
      {L.vertical && c.gancho && (
        <div style={{ position: "absolute", left: 30, right: 30, top: 70, minHeight: 170, display: "flex", alignItems: "center", justifyContent: "center", textAlign: "center",
          background: VERMELHO, borderRadius: 30, border: `6px solid ${OURO}`, boxShadow: "0 12px 0 rgba(0,0,0,.3)", padding: "14px 24px 6px" }}>
          <span style={{ fontFamily: titulo, fontSize: c.gancho.length > 30 ? 66 : 80, lineHeight: 1.04, color: "#fff", textShadow: "0 5px 0 rgba(0,0,0,.35)" }}>{c.gancho}</span>
        </div>
      )}
      {faixa}
      {[0, 1, 2].map((i) => <Caixote key={i} c={c} i={i} />)}
      {/* mascote e contagem */}
      {L.vertical ? <Bolinha pose={pose} trocaEm={trocaEm} falando={falando} pos={{ x: 270, y: 1745, larg: 520 }} /> : <Bolinha pose={pose} trocaEm={trocaEm} falando={falando} pos={{ x: 245, y: 400, larg: 450 }} />}
      {contando && (
        <div style={{ position: "absolute", ...(L.vertical ? { left: 640, top: 1670 } : { left: 245 - 100, top: 640 }) }}><Contagem c={c} tam={L.vertical ? 200 : 200} /></div>
      )}
      {/* faixa de baixo: pedido de escolha na contagem, curiosidade depois */}
      {(contando || mostraCur) && (
        <div style={{ position: "absolute", ...bannerH, display: "flex", alignItems: "center", justifyContent: "center", textAlign: "center", borderRadius: 30, padding: "10px 28px",
          background: contando ? "rgba(21,128,61,.95)" : CREME, border: `6px solid ${contando ? "#fff" : OURO}`, boxShadow: "0 10px 0 rgba(0,0,0,.28)",
          opacity: contando ? 1 : curO * (1 - interpolate(f, [c.curAte! + 12, c.curAte! + 36], [0, 1], clamp)), translate: contando ? "0 0" : `0 ${(1 - curO) * 20}px` }}>
          {contando ? (
            <span style={{ display: "flex", alignItems: "center", gap: 16, fontFamily: titulo, textTransform: "uppercase", fontSize: L.vertical ? 70 : 74, color: "#fff", lineHeight: 1.05 }}>
              <Em e="🗣️" tam={L.vertical ? 76 : 80} />{T.escolha}</span>
          ) : (
            <span style={{ fontFamily: texto, fontWeight: 600, fontSize: (L.vertical ? (n > 100 ? 38 : 42) : n > 100 ? 40 : 46), lineHeight: 1.18, color: TINTA }}>
              <Em e="💡" tam={L.vertical ? 46 : 52} style={{ verticalAlign: "-10px", marginRight: 12 }} />{c.curTexto}</span>
          )}
        </div>
      )}
      {/* áudio */}
      <Audio src={staticFile("sfx/whoosh.wav")} volume={0.5} />
      <Sequence from={4} layout="none"><Fala src={c.audioA!} /></Sequence>
      {Array.from({ length: c.conta! }, (_, i) => c.leitura! + i * 24).map((t0) => (
        <Sequence key={t0} from={t0} durationInFrames={10} layout="none"><Audio src={staticFile("sfx/tick.wav")} volume={0.7} /></Sequence>
      ))}
      {abre.map((a, i) => (
        <React.Fragment key={i}>
          <Sequence from={a} layout="none"><Audio src={staticFile(c.itens![i].pts > 0 ? "sfx/revela.wav" : "sfx/buzina.wav")} volume={c.itens![i].pts > 0 ? 0.6 : 0.35} /></Sequence>
          <Sequence from={a + 10} layout="none"><Fala src={c.audioB![i]} /></Sequence>
        </React.Fragment>
      ))}
      <Sequence from={c.curDe!} layout="none"><Fala src={c.audioCur!} /></Sequence>
    </AbsoluteFill>
  );
};

// ---------- painéis: abertura, regras, fase, placar, final, gancho e CTA dos Shorts ----------
const Painel: React.FC<{ c: CenaPresente }> = ({ c }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const T = useTextos();
  const L = useContext(LayoutCtx);
  const pose: Pose = c.tipo === "fase" || c.tipo === "placar" || c.tipo === "cta" ? "comemorando" : c.tipo === "gancho" ? "surpresa" : "acenando";
  const pulsa = 1 + 0.03 * Math.sin(f / 5);
  const Inscrever = ({ txt }: { txt: string }) => (
    <div style={{ display: "flex", alignItems: "center", gap: 14, fontFamily: titulo, textTransform: "uppercase", fontSize: 50, color: "#fff", background: "#e00", padding: "14px 34px 6px",
      borderRadius: 18, scale: String(pulsa), boxShadow: "0 8px 0 #8a0000" }}><Em e="🔔" tam={52} />{txt}</div>
  );
  const caixas = (s: number) => (
    <div style={{ display: "flex", gap: s * 0.25, alignItems: "flex-end" }}>{[0, 1, 2].map((i) => (
      <Caixa key={i} s={s} cor={i} num={String(i + 1)} style={{ translate: `0 ${Math.sin(f / 7 + i * 1.7) * 8}px`, rotate: `${(i - 1) * 4}deg` }} />
    ))}</div>
  );
  let conteudo: React.ReactNode;
  if (c.tipo === "intro") {
    conteudo = (
      <>
        <span style={{ fontFamily: titulo, textTransform: "uppercase", fontSize: 118 * L.k, lineHeight: 1, color: VERMELHO }}>{T.titulo[0]}</span>
        <span style={{ fontFamily: titulo, textTransform: "uppercase", fontSize: 130 * L.k, lineHeight: 1, color: VERDE }}>{T.titulo[1]}</span>
        {caixas(L.vertical ? 170 : 150)}
        <span style={{ fontFamily: texto, fontWeight: 700, fontSize: 56, color: TINTA }}>{T.comoJogar}</span>
      </>
    );
  } else if (c.tipo === "como") {
    conteudo = (
      <>
        {caixas(L.vertical ? 140 : 120)}
        <div style={{ display: "flex", flexDirection: L.vertical ? "column" : "row", gap: 22, alignItems: "stretch" }}>{T.passos.map((p, i) => (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: 16, background: "#fff", borderRadius: 26, padding: "16px 26px 12px", border: `5px solid ${COR[i].base}`, boxShadow: "0 8px 0 rgba(0,0,0,.18)" }}>
            <span style={{ width: 70, height: 70, borderRadius: "50%", background: COR[i].base, color: i === 2 ? TINTA : "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: titulo, fontSize: 48, paddingTop: 6, flexShrink: 0 }}>{i + 1}</span>
            <span style={{ fontFamily: texto, fontWeight: 700, fontSize: 46, lineHeight: 1.05, color: TINTA, textAlign: "left" }}>{p}</span>
          </div>
        ))}</div>
        <div style={{ display: "flex", gap: 20, alignItems: "center" }}>
          {[["+10", "#0F9D58"], ["+5", "#2E9E4F"], ["−3", "#DC2626"]].map(([v, cor]) => (
            <span key={v} style={{ fontFamily: titulo, fontSize: 64, color: "#fff", background: cor, borderRadius: 20, padding: "8px 26px 2px", border: "4px solid #fff", boxShadow: "0 6px 0 rgba(0,0,0,.2)" }}>{v}</span>
          ))}
        </div>
      </>
    );
  } else if (c.tipo === "fase") {
    const fi = c.fase ?? 0;
    conteudo = (
      <>
        <span style={{ fontFamily: titulo, textTransform: "uppercase", fontSize: 62, color: OURO, WebkitTextStroke: `2px ${TINTA}` }}>{T.faseN} {fi + 1}/4</span>
        <Em e={EMOJI_FASE[fi]} tam={170} style={{ scale: String(pulsa) }} />
        <span style={{ fontFamily: titulo, textTransform: "uppercase", fontSize: (T.fases[fi].length > 18 ? 88 : 108) * L.k, lineHeight: 1.02, color: fi === 3 ? "#B8860B" : VERMELHO }}>{T.fases[fi]}</span>
        <span style={{ fontFamily: texto, fontWeight: 700, fontSize: 54, color: VERDE }}>{T.fasesRodadas[fi]}{fi === 3 ? ` · ${T.dobro}` : ""}</span>
        <div style={{ display: "flex", gap: 18, marginTop: 6 }}>{[0, 1, 2, 3].map((i) => (
          <div key={i} style={{ width: 34, height: 34, borderRadius: "50%", background: i <= fi ? VERMELHO : "rgba(0,0,0,.12)", border: `4px solid ${OURO}` }} />
        ))}</div>
      </>
    );
  } else if (c.tipo === "placar") {
    conteudo = (
      <>
        <Em e="📝" tam={110} />
        <span style={{ fontFamily: titulo, textTransform: "uppercase", fontSize: (L.vertical ? 82 : 88), lineHeight: 1.05, color: VERMELHO }}>{T.placarTela}</span>
        <div style={{ display: "flex", gap: 26 }}>{["👨", "👩", "👧", "👦", "👵"].map((e, i) => (
          <Em key={i} e={e} tam={L.vertical ? 112 : 120} style={{ translate: `0 ${Math.sin(f / 6 + i) * 8}px` }} />
        ))}</div>
        <span style={{ fontFamily: texto, fontWeight: 700, fontSize: 56, color: VERDE }}>{T.anote}</span>
        {c.sub && <Inscrever txt={T.placarSub} />}
      </>
    );
  } else if (c.tipo === "outro" || c.tipo === "cta") {
    conteudo = c.tipo === "cta" ? (
      <>
        <span style={{ fontFamily: titulo, textTransform: "uppercase", fontSize: 98, lineHeight: 1.05, color: VERMELHO }}>{c.texto}</span>
        <span style={{ display: "flex", alignItems: "center", gap: 16, fontFamily: titulo, textTransform: "uppercase", fontSize: 76, color: VERDE }}>{T.ctaSub}<Em e="👇" tam={86} style={{ translate: `0 ${Math.sin(f / 4) * 8}px` }} /></span>
        <div style={{ display: "flex", gap: 26 }}>{["🎄", "🎅", "🎁"].map((e) => <Em key={e} e={e} tam={110} />)}</div>
        <Inscrever txt={T.placarSub} />
      </>
    ) : (
      <>
        <span style={{ fontFamily: titulo, textTransform: "uppercase", fontSize: 96, lineHeight: 1.05, color: VERMELHO }}>{T.fim}</span>
        <span style={{ display: "flex", alignItems: "center", gap: 16, fontFamily: titulo, textTransform: "uppercase", fontSize: 64, color: VERDE }}>{T.fimSub}<Em e="👇" tam={72} style={{ translate: `0 ${Math.sin(f / 4) * 8}px` }} /></span>
        <div style={{ display: "flex", gap: 26 }}>{["🎄", "🎅", "🎁"].map((e) => <Em key={e} e={e} tam={110} />)}</div>
        <Inscrever txt={T.placarSub} />
      </>
    );
  } else {
    conteudo = (
      <>
        {caixas(L.vertical ? 150 : 130)}
        <span style={{ fontFamily: titulo, textTransform: "uppercase", fontSize: 104, lineHeight: 1.05, color: VERMELHO, scale: String(pulsa) }}>{c.texto}</span>
      </>
    );
  }
  return (
    <AbsoluteFill>
      <Bolinha pose={pose} trocaEm={0} falando={f < c.dur - fps} />
      <Cartao entra={2}><Zona>{conteudo}</Zona></Cartao>
      {c.tipo === "fase" && <><Audio src={staticFile("sfx/whoosh.wav")} volume={0.8} /><Sequence from={4} layout="none"><Audio src={staticFile("sfx/sino.wav")} volume={0.6} /></Sequence></>}
      {c.tipo === "placar" && <Audio src={staticFile("sfx/nivel.wav")} volume={0.5} />}
      <Sequence from={c.tipo === "fase" ? 14 : 3} layout="none"><Fala src={c.audio!} /></Sequence>
    </AbsoluteFill>
  );
};

const Base: React.FC<{ dados: DadosPresente; layout: Layout }> = ({ dados, layout }) => (
  <LayoutCtx.Provider value={layout}>
    <RitmoCtx.Provider value={dados.ritmo ?? 1}><TextosCtx.Provider value={dados.textos}>
      <AbsoluteFill style={{ background: "#120806" }}>
        <Audio src={staticFile(`musica/${dados.musica ?? "natal-2.mp3"}`)} loop volume={0.07} />
        {dados.cenas.map((c, i) => (
          <Sequence key={i} from={c.from} durationInFrames={c.dur}>
            <Fundo src={dados.cenarios[c.cenario ?? "abertura"]} ouro={c.cenario === "f4"} escuro={c.tipo === "rodada" ? 0.36 : 0.3} />
            {c.tipo === "rodada" ? <Rodada c={c} /> : <Painel c={c} />}
          </Sequence>
        ))}
      </AbsoluteFill>
    </TextosCtx.Provider></RitmoCtx.Provider>
  </LayoutCtx.Provider>
);
export const Presente: React.FC<{ dados: DadosPresente }> = ({ dados }) => <Base dados={dados} layout={HORIZONTAL} />;
export const PresenteShort: React.FC<{ dados: DadosPresente }> = ({ dados }) => <Base dados={dados} layout={VERTICAL} />;

// ---------- miniaturas (1280x720): faixa vermelha com texto enorme, 3 caixas com "?", selo amarelo e logo ----------
// A: 3 caixas fechadas. B: caixa do meio aberta mostrando uma pedra (mico). C: caixa 1 aberta mostrando o videogame.
export type ThumbPProps = { lang: "pt" | "en"; variante: "A" | "B" | "C"; faixa: string; selo: string; fundo: [string, string] };
export const PresenteThumb: React.FC<ThumbPProps> = ({ lang, variante, faixa, selo, fundo }) => {
  const raios = Array.from({ length: 18 });
  const tamFaixa = faixa.length > 20 ? 92 : faixa.length > 17 ? 104 : 118;
  const B = variante === "B", C = variante === "C";
  const conf = [
    { x: 215, y: 215, s: 250, r: -7 }, { x: 640, y: 175, s: 300, r: 0 }, { x: 1065, y: 215, s: 250, r: 7 },
  ];
  const ordem = C ? [2, 0, 1] : [0, 1, 2]; // cor de cada posição
  return (
    <AbsoluteFill style={{ background: `radial-gradient(circle at 50% 55%, ${fundo[1]} 0%, ${fundo[0]} 100%)`, overflow: "hidden" }}>
      <AbsoluteFill style={{ opacity: 0.16 }}>
        {raios.map((_, i) => (
          <div key={i} style={{ position: "absolute", left: "50%", top: "62%", width: 1400, height: 90, background: "#fff", transformOrigin: "0 50%", rotate: `${(i * 360) / raios.length}deg`, clipPath: "polygon(0 50%, 100% 0, 100% 100%)" }} />
        ))}
      </AbsoluteFill>
      <Neve qtd={34} />
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 160, background: VERMELHO, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 10px 0 rgba(0,0,0,.28)" }}>
        <div style={{ fontFamily: titulo, fontSize: tamFaixa, color: "#fff", letterSpacing: -2, textShadow: "0 6px 0 rgba(0,0,0,.35)", whiteSpace: "nowrap", paddingTop: 8 }}>{faixa}</div>
      </div>
      {conf.map((p, i) => {
        const aberta = (B && i === 1) || (C && i === 0);
        const emoji = B ? "1faa8" : "1f3ae"; // pedra / videogame
        return (
          <div key={i} style={{ position: "absolute", left: p.x - p.s * 0.57, top: p.y + 120, rotate: `${p.r}deg` }}>
            <Caixa s={p.s} cor={ordem[i]} num={aberta ? undefined : "?"} p={aberta ? 0.6 : 0} tampaFica style={{ filter: "drop-shadow(0 18px 18px rgba(0,0,0,.4))" }} />
            {aberta && (
              <>
                <Img src={staticFile(`emoji/${emoji}.svg`)} style={{ position: "absolute", left: "50%", top: -p.s * 0.55, translate: "-50% 0", width: p.s * 0.95, height: p.s * 0.95, filter: "drop-shadow(0 12px 14px rgba(0,0,0,.5))" }} />
                <div style={{ position: "absolute", left: B ? -p.s * 0.3 : p.s * 0.72, top: p.s * 0.55, rotate: B ? "-8deg" : "7deg", fontFamily: titulo, fontSize: 92, color: "#fff", background: B ? "#DC2626" : "#0F9D58", borderRadius: 24,
                  padding: "6px 28px 0", border: "5px solid #fff", boxShadow: `0 8px 0 ${B ? "#8f1010" : "#0a6b3a"}`, whiteSpace: "nowrap" }}>{B ? "−3" : "+10"}</div>
              </>
            )}
          </div>
        );
      })}
      <div style={{ position: "absolute", bottom: 34, right: 40, fontFamily: titulo, fontSize: selo.length > 20 ? 56 : 64, color: "#000", background: "#FFD60A", padding: "10px 30px 2px", borderRadius: 18, rotate: "-3deg", boxShadow: "8px 8px 0 #000" }}>{selo}</div>
      <Img src={staticFile(`logo-${lang}.png`)} style={{ position: "absolute", bottom: 10, left: 14, width: 150, height: 150 }} />
    </AbsoluteFill>
  );
};
