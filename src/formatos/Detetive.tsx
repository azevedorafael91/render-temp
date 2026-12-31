// Formato "detetive" (016+): enigmas ilustrados "Quem é o culpado?".
// Cada caso: cena ilustrada (Google Flow) em tela cheia com zoom lento, suspeitos numerados embaixo,
// história no alto, falas em balão apontando para quem fala, 10 s para pensar e revelação com holofote no culpado.
// Visual próprio (sala escura de detetive nas telas de abertura/nível), diferente do laboratório do 013/014.
import React, { createContext, useContext } from "react";
import { AbsoluteFill, Img, Sequence, staticFile, useCurrentFrame, useVideoConfig, interpolate, spring } from "remotion";
import { Html5Audio as Audio } from "remotion";
import { loadFont } from "@remotion/google-fonts/ArchivoBlack";
import { loadFont as loadNunito } from "@remotion/google-fonts/Nunito";

const { fontFamily: titulo } = loadFont("normal", { weights: ["400"], subsets: ["latin", "latin-ext"] });
const { fontFamily: texto } = loadNunito("normal", { weights: ["800", "900"], subsets: ["latin", "latin-ext"] });
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const AMARELO = "#FFD60A", VERMELHO = "#EF4444", ESCURO = "rgba(8,12,28,.84)";
const CORES = ["#3B82F6", "#F59E0B", "#10B981", "#EC4899"];

type Parte = { tipo: "titulo" | "historia" | "fala" | "pergunta" | "revela"; ini: number; dur: number; audio?: string; texto?: string; suspeito?: number };
export type CenaDet = {
  tipo: "intro" | "nivel" | "caso" | "outro" | "gancho" | "cta"; from: number; dur: number; audio?: string;
  n?: number; total?: number; nivel?: string; nomeNivel?: string; cor?: string; titulo?: string; culpado?: number;
  suspeitos?: string[]; posX?: number[]; imagem?: string; partes?: Parte[]; pensar?: number; quebra?: boolean; texto?: string;
  // visual "claro" (DetetiveClaro.tsx): pergunta [início, PALAVRA AMARELA, fim], altura do número de cada pessoa, ponta da seta e falas
  pergunta?: string[]; numY?: number[]; pista?: number[] | null; falas?: string[];
};
export type TextosDet = {
  pergunta: string; nomesNivel: Record<string, string>; titulo: [string, string]; culpado: string; caso: string; fim: string; bolinha: [string, string]; comoJogar: string;
};
export type DadosDet = { fps: number; total: number; cenas: CenaDet[]; textos: TextosDet; musica?: string };

// Layout: no horizontal a cena ocupa a tela; no vertical ela fica no meio (16:9 com 1080 de largura) e os textos vão acima/abaixo
type Layout = { vertical: boolean; cena: { left: number; top: number; width: number; height: number }; topo: number; k: number };
const H: Layout = { vertical: false, cena: { left: 0, top: 0, width: 1920, height: 1080 }, topo: 28, k: 1 };
const V: Layout = { vertical: true, cena: { left: 0, top: 470, width: 1080, height: 604 }, topo: 370, k: 1.25 };
const LayoutCtx = createContext<Layout>(H);
const TextosCtx = createContext<TextosDet | null>(null);

const Selo: React.FC<{ n: number; nome: string; destaque?: number; apagado?: boolean; x: number; y: number; k: number }> = ({ n, nome, destaque = 0, apagado, x, y, k }) => (
  <div style={{ position: "absolute", left: x, top: y, translate: "-50% -50%", display: "flex", flexDirection: "column", alignItems: "center", gap: 4, opacity: apagado ? 0.35 : 1, scale: String(1 + destaque * 0.25) }}>
    <div style={{ width: 74 * k, height: 74 * k, borderRadius: "50%", background: CORES[(n - 1) % 4], border: `${5 * k}px solid #fff`, boxShadow: "0 6px 16px rgba(0,0,0,.45)",
      display: "flex", alignItems: "center", justifyContent: "center", fontFamily: titulo, fontSize: 44 * k, color: "#fff" }}>{n}</div>
    <div style={{ fontFamily: texto, fontWeight: 900, fontSize: 29 * k, color: "#fff", background: "rgba(8,12,28,.75)", padding: "2px 12px", borderRadius: 10, whiteSpace: "nowrap" }}>{nome}</div>
  </div>
);

const Caso: React.FC<{ c: CenaDet }> = ({ c }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const L = useContext(LayoutCtx);
  const T = useContext(TextosCtx)!;
  const partes = c.partes!;
  const atual = [...partes].reverse().find((p) => f >= p.ini) ?? partes[0];
  const pergunta = partes.find((p) => p.tipo === "pergunta")!, revela = partes.find((p) => p.tipo === "revela")!;
  const contaIni = pergunta.ini + pergunta.dur - c.pensar!;
  const revelado = f >= revela.ini;
  const zoom = interpolate(f, [0, c.dur], [1, 1.06]);
  const cx = (i: number) => L.cena.left + c.posX![i] * L.cena.width;
  const seloY = L.cena.top + L.cena.height - 70 * L.k;
  const sCulp = spring({ frame: f - revela.ini, fps, config: { damping: 10, stiffness: 160 } });
  const falando = atual.tipo === "fala" ? atual.suspeito! : -1;
  const caixa = (conteudo: React.ReactNode, cor = "rgba(255,255,255,.15)") => (
    <div style={{ position: "absolute", left: L.vertical ? 40 : 160, right: L.vertical ? 40 : 160, top: L.vertical ? 1120 : L.topo + 76, padding: `${16 * L.k}px ${26 * L.k}px`, borderRadius: 24,
      background: ESCURO, border: `3px solid ${cor}`, fontFamily: texto, fontWeight: 800, fontSize: (L.vertical ? 52 : 44), lineHeight: 1.2, color: "#fff", textAlign: "center", boxShadow: "0 10px 30px rgba(0,0,0,.35)" }}>{conteudo}</div>
  );
  return (
    <AbsoluteFill>
      {/* cena com zoom lento */}
      <div style={{ position: "absolute", ...L.cena, overflow: "hidden", borderRadius: L.vertical ? 24 : 0 }}>
        <Img src={staticFile(c.imagem!)} style={{ width: "100%", height: "100%", objectFit: "cover", scale: String(zoom), transformOrigin: "50% 60%" }} />
        {/* holofote no culpado */}
        {revelado && (
          <AbsoluteFill style={{ background: `radial-gradient(circle ${(L.vertical ? 190 : 330) * (0.6 + 0.4 * sCulp)}px at ${c.posX![c.culpado! - 1] * 100}% 55%, transparent 0, transparent 60%, rgba(0,0,0,${0.72 * Math.min(1, sCulp * 1.4)}) 100%)` }} />
        )}
      </div>
      {/* no vertical: chamada fixa no alto da tela */}
      {L.vertical && <div style={{ position: "absolute", top: 150, left: 0, right: 0, textAlign: "center", fontFamily: titulo, fontSize: 84, lineHeight: 1.02, color: "#fff", textShadow: "0 6px 0 rgba(0,0,0,.4)" }}>🔍 {T.titulo[0]}<br /><span style={{ color: AMARELO }}>{T.titulo[1]}</span></div>}
      {/* topo: caso n/total e título (durante a contagem, o topo vira a pergunta + relógio) */}
      {!(atual.tipo === "pergunta" && f >= contaIni) && <div style={{ position: "absolute", top: L.topo, left: "50%", translate: "-50% 0", display: "flex", alignItems: "center", gap: 14, padding: "8px 20px", borderRadius: 18, background: ESCURO, whiteSpace: "nowrap" }}>
        <span style={{ fontFamily: titulo, fontSize: 28 * L.k, color: "#0b1220", background: c.cor, padding: "2px 14px", borderRadius: 10 }}>🔍 {T.caso} {c.n}/{c.total}</span>
        <span style={{ fontFamily: titulo, fontSize: 30 * L.k, color: "#fff" }}>{c.titulo}</span>
      </div>}
      {/* história, falas, pergunta e explicação */}
      {atual.tipo === "historia" && caixa(atual.texto)}
      {atual.tipo === "fala" && caixa(
        <span><span style={{ display: "inline-block", fontFamily: titulo, fontSize: 30 * L.k, color: "#fff", background: CORES[atual.suspeito! % 4], borderRadius: 10, padding: "0 12px", marginRight: 12 }}>{atual.suspeito! + 1} {c.suspeitos![atual.suspeito!]}</span>“{atual.texto}”</span>,
        CORES[atual.suspeito! % 4],
      )}
      {atual.tipo === "pergunta" && f >= contaIni && (
        <div style={{ position: "absolute", left: "50%", top: L.vertical ? 1160 : 14, translate: "-50% 0", display: "flex", alignItems: "center", gap: 18 }}>
          <div style={{ fontFamily: titulo, fontSize: 46 * L.k, color: "#fff", background: VERMELHO, padding: "6px 24px", borderRadius: 16, boxShadow: "0 8px 0 #7f1d1d", whiteSpace: "nowrap" }}>{T.pergunta}</div>
          <div style={{ width: 104 * L.k, height: 104 * L.k, borderRadius: "50%", background: ESCURO, border: `8px solid ${AMARELO}`, display: "flex", alignItems: "center", justifyContent: "center",
            fontFamily: titulo, fontSize: 64 * L.k, color: "#fff", scale: String(1 + 0.05 * Math.sin(f / 3)) }}>{Math.max(1, Math.ceil((pergunta.ini + pergunta.dur - f) / fps))}</div>
        </div>
      )}
      {revelado && caixa(<span><span style={{ color: "#4ade80" }}>✔ </span>{revela.texto}</span>, "#22C55E")}
      {/* suspeitos numerados */}
      {c.suspeitos!.map((nome, i) => {
        const ehCulpado = i === c.culpado! - 1;
        const pulsa = atual.tipo === "pergunta" && f >= contaIni ? 0.06 * Math.sin(f / 4 + i) : 0;
        return <Selo key={i} n={i + 1} nome={nome} x={cx(i)} y={seloY} k={L.k} destaque={revelado && ehCulpado ? sCulp : falando === i ? 0.18 : pulsa} apagado={revelado && !ehCulpado} />;
      })}
      {revelado && (
        <div style={{ position: "absolute", left: cx(c.culpado! - 1), top: seloY - 130 * L.k, translate: "-50% -50%", rotate: "-8deg", fontFamily: titulo, fontSize: 52 * L.k, color: VERMELHO,
          background: "#fff", border: `7px solid ${VERMELHO}`, borderRadius: 16, padding: "0 18px", scale: String(interpolate(sCulp, [0, 1], [2.2, 1])), opacity: Math.min(1, sCulp * 1.5), whiteSpace: "nowrap" }}>{T.culpado}</div>
      )}
      {/* no vertical, o inventor-detetive ocupa o terço de baixo: pensando durante o caso, rindo na revelação */}
      {L.vertical && <Img src={staticFile(`mascote/inventor/${revelado ? "rindo" : atual.tipo === "pergunta" ? "pensando" : "desconfiado"}.png`)} style={{ position: "absolute", width: 860, left: -250, top: 1400, translate: `0 ${Math.sin(f / 9) * 4}px` }} />}
      {c.quebra && !L.vertical && <Bolinha c={c} ini={revela.ini + 30} />}
      {/* áudio */}
      {partes.map((p, i) => (
        <Sequence key={i} from={p.ini + (p.tipo === "titulo" ? 6 : 2)} layout="none"><Audio src={staticFile(p.audio!)} /></Sequence>
      ))}
      <Audio src={staticFile("sfx/whoosh.wav")} volume={0.6} />
      {partes.filter((p) => p.tipo === "fala").map((p, i) => <Sequence key={`p${i}`} from={p.ini} durationInFrames={10} layout="none"><Audio src={staticFile("sfx/plim.wav")} volume={0.5} /></Sequence>)}
      {Array.from({ length: Math.round(c.pensar! / fps) }, (_, i) => contaIni + i * fps).map((t) => (
        <Sequence key={t} from={t} durationInFrames={10} layout="none"><Audio src={staticFile("sfx/tick.wav")} volume={0.7} /></Sequence>
      ))}
      <Sequence from={revela.ini} layout="none"><Audio src={staticFile("sfx/culpado.wav")} volume={0.8} /></Sequence>
    </AbsoluteFill>
  );
};

const Bolinha: React.FC<{ c: CenaDet; ini: number }> = ({ c, ini }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const T = useContext(TextosCtx)!;
  const fim = c.dur - 6;
  if (f < ini || f > fim) return null;
  const entra = spring({ frame: f - ini, fps, config: { damping: 10, stiffness: 160 } });
  const sai = interpolate(f, [fim - 8, fim], [1, 0], clamp);
  return (
    <div style={{ position: "absolute", right: 40, bottom: 190, opacity: sai, translate: `${(1 - entra) * 420}px ${Math.sin(f / 7) * 8}px`, display: "flex", alignItems: "center", gap: 6 }}>
      <div style={{ position: "relative", zIndex: 1, fontFamily: titulo, fontSize: 28, lineHeight: 1.15, color: "#0b1220", background: "#fff", padding: "12px 18px", borderRadius: 18, boxShadow: "0 8px 20px rgba(0,0,0,.3)", whiteSpace: "nowrap" }}>
        {T.bolinha[0].replace("{n}", String(c.n))}<br /><span style={{ fontSize: 22, color: "#475569" }}>{T.bolinha[1]}</span>
      </div>
      <Img src={staticFile("mascote/bolinha/dica.png")} style={{ width: 260, height: 225, objectFit: "cover", objectPosition: "50% 42%", scale: "1.5", marginLeft: -20 }} />
    </div>
  );
};

// telas sem caso: abertura, nível, final, gancho e CTA — sala escura com holofote e o inventor desconfiado
const Painel: React.FC<{ c: CenaDet }> = ({ c }) => {
  const f = useCurrentFrame();
  const L = useContext(LayoutCtx);
  const T = useContext(TextosCtx)!;
  const entra = interpolate(f, [0, 12], [0, 1], clamp);
  const inv = L.vertical ? { w: 900, left: -60, top: 1080 } : { w: 1150, left: -160, top: 330 };
  const conteudo =
    c.tipo === "nivel" ? <><div style={{ fontSize: 46 * L.k, color: "#cbd5e1" }}>{T.caso === "CASO" ? "NÍVEL" : "LEVEL"}</div><div style={{ fontSize: 110 * L.k, color: c.cor }}>{c.nomeNivel}</div></>
    : c.tipo === "outro" || c.tipo === "cta" ? <div style={{ fontFamily: texto, fontWeight: 900, fontSize: 64 * L.k }}>{T.fim}</div>
    : c.tipo === "gancho" ? <div style={{ fontSize: 76 * L.k, color: AMARELO, lineHeight: 1.05 }}>🔍<br />{c.texto}</div>
    : <><div style={{ fontSize: 90 * L.k }}>🔍</div><div style={{ fontSize: 96 * L.k, lineHeight: 1 }}>{T.titulo[0]}<br /><span style={{ color: AMARELO }}>{T.titulo[1]}</span></div>
        <div style={{ fontFamily: texto, fontWeight: 800, fontSize: 36 * L.k, color: "#cbd5e1", marginTop: 18 }}>{T.comoJogar}</div></>;
  return (
    <AbsoluteFill style={{ background: "radial-gradient(ellipse at 62% 40%, #26345c 0%, #0b1022 62%, #05070f 100%)" }}>
      <AbsoluteFill style={{ background: "radial-gradient(circle 520px at 64% 42%, rgba(255,214,10,.13), transparent 70%)" }} />
      <Img src={staticFile("mascote/inventor/desconfiado.png")} style={{ position: "absolute", width: inv.w, left: inv.left, top: inv.top, filter: "brightness(.95)" }} />
      <div style={{ position: "absolute", left: L.vertical ? 60 : 760, right: 60, top: L.vertical ? 260 : 0, bottom: L.vertical ? undefined : 0, display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center",
        textAlign: "center", fontFamily: titulo, color: "#fff", opacity: entra, translate: `0 ${(1 - entra) * 30}px` }}>{conteudo}</div>
      {c.tipo === "nivel" && <><Audio src={staticFile("sfx/whoosh.wav")} volume={0.8} /><Sequence from={6} layout="none"><Audio src={staticFile("sfx/nivel.wav")} volume={0.6} /></Sequence></>}
      <Sequence from={c.tipo === "nivel" ? 10 : 2} layout="none"><Audio src={staticFile(c.audio!)} /></Sequence>
    </AbsoluteFill>
  );
};

const Base: React.FC<{ dados: DadosDet; layout: Layout }> = ({ dados, layout }) => (
  <LayoutCtx.Provider value={layout}>
    <TextosCtx.Provider value={dados.textos}>
      <AbsoluteFill style={{ background: "#05070f" }}>
        <Audio src={staticFile(`musica/${dados.musica ?? "matterhorn.mp3"}`)} loop volume={0.07} />
        {dados.cenas.map((c, i) => (
          <Sequence key={i} from={c.from} durationInFrames={c.dur}>
            {c.tipo === "caso" ? <Caso c={c} /> : <Painel c={c} />}
          </Sequence>
        ))}
      </AbsoluteFill>
    </TextosCtx.Provider>
  </LayoutCtx.Provider>
);
export const Detetive: React.FC<{ dados: DadosDet }> = ({ dados }) => <Base dados={dados} layout={H} />;
export const DetetiveShort: React.FC<{ dados: DadosDet }> = ({ dados }) => <Base dados={dados} layout={V} />;

// Miniatura: cena do 1º caso, suspeitos numerados grandes, pergunta no alto e selo amarelo
export const DetetiveThumb: React.FC<{ imagem: string; pergunta: string; selo: string; posX: number[]; nomes: string[] }> = ({ imagem, pergunta, selo, posX }) => (
  <AbsoluteFill style={{ width: 1920, height: 1080, scale: String(1280 / 1920), transformOrigin: "0 0" }}>
    <Img src={staticFile(imagem)} style={{ width: 1920, height: 1080, objectFit: "cover" }} />
    <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(5,7,15,.85) 0%, rgba(5,7,15,0) 30%)" }} />
    <div style={{ position: "absolute", top: 24, left: 0, right: 0, textAlign: "center", fontFamily: titulo, fontSize: 104, color: "#fff", textShadow: "0 8px 0 rgba(0,0,0,.45)" }}>{pergunta}</div>
    {posX.map((x, i) => (
      <div key={i} style={{ position: "absolute", left: x * 1920, top: 960, translate: "-50% -50%", width: 128, height: 128, borderRadius: "50%", background: CORES[i % 4], border: "9px solid #fff",
        display: "flex", alignItems: "center", justifyContent: "center", fontFamily: titulo, fontSize: 76, color: "#fff", boxShadow: "0 10px 24px rgba(0,0,0,.5)" }}>{i + 1}</div>
    ))}
    <div style={{ position: "absolute", left: 36, top: 190, fontFamily: titulo, fontSize: 66, color: "#111", background: AMARELO, padding: "4px 26px", borderRadius: 20, rotate: "-5deg", boxShadow: "0 10px 0 #a16207" }}>{selo}</div>
    <div style={{ position: "absolute", right: 60, top: 170, fontSize: 150, rotate: "12deg", filter: "drop-shadow(0 10px 14px rgba(0,0,0,.5))" }}>🔍</div>
  </AbsoluteFill>
);
