// Formato "batida" (049): 8 cartões, um acende a cada batida. 8 batidas olhando + 8 falando, 5 rodadas por nível.
// Tudo que depende da batida usa c.q (quadros por batida), a mesma conta da trilha em scripts/preparar-batida.mjs.
import React from "react";
import { AbsoluteFill, Html5Audio as Audio, Img, Sequence, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { loadFont } from "@remotion/google-fonts/LuckiestGuy";
const { fontFamily: titulo } = loadFont("normal", { weights: ["400"], subsets: ["latin", "latin-ext"] });
const borda = (px: number): React.CSSProperties => ({ WebkitTextStroke: `${px}px #111`, paintOrder: "stroke fill" });
const VERDE = "#22E05A", AMARELO = "#FFD60A";
type Carta = { k: string; fig: string | null; txt?: string; nome: string; dizNome: string; som?: string };
type Item = { fig: string | null; txt?: string; nome: string };
export type CenaBatida = { tipo: "painel" | "rodada" | "cur" | "outro"; from: number; dur: number; q: number; cor: string[]; num?: string; nomeNivel?: string; rodada?: number; total?: number; contrario?: boolean; legenda?: boolean; guia?: boolean;
  cartas?: Carta[]; itens?: Item[]; fig?: string | null; txt?: string; cur?: string; tela?: string[]; cta?: boolean; audio?: string; fala?: string };
export type DadosBatida = { cenas: CenaBatida[]; audios: { from: number; dur: number; src: string }[] };

const sombra = "drop-shadow(0 8px 0 rgba(0,0,0,.28))";
const adesivo = "drop-shadow(5px 0 0 #fff) drop-shadow(-5px 0 0 #fff) drop-shadow(0 5px 0 #fff) drop-shadow(0 -5px 0 #fff) drop-shadow(0 10px 0 rgba(0,0,0,.35))";
// pulso: 1 em cima da batida, caindo até a próxima
const pulso = (f: number, q: number) => Math.exp(-(f % q) / (q * 0.35));
export const Fundo: React.FC<{ cor: string[]; f?: number }> = ({ cor, f = 0 }) => (
  <AbsoluteFill style={{ background: `radial-gradient(circle at 50% 52%, ${cor[0]} 0%, ${cor[1]} 95%)`, overflow: "hidden" }}>
    <div style={{ position: "absolute", inset: "-60%", background: "repeating-conic-gradient(from 0deg at 50% 50%, rgba(255,255,255,.13) 0deg 9deg, transparent 9deg 20deg)", rotate: `${f / 14}deg` }} />
    <div style={{ position: "absolute", inset: 0, backgroundImage: "radial-gradient(rgba(0,0,0,.16) 22%, transparent 24%)", backgroundSize: "26px 26px", maskImage: "radial-gradient(circle at 50% 50%, transparent 45%, #000 100%)" }} />
  </AbsoluteFill>
);
export const Figura: React.FC<{ c: Item; t: number }> = ({ c, t }) => c.fig
  ? <Img src={staticFile(c.fig)} style={{ width: t, height: t, filter: sombra }} />
  : <div style={{ height: t, display: "flex", alignItems: "center", fontFamily: titulo, fontSize: t * (c.txt!.length > 1 ? 0.95 : 1.15), lineHeight: 1, color: "#E11D2E", letterSpacing: -4, paddingTop: t * 0.16, boxSizing: "border-box", ...borda(16) }}>{c.txt}</div>;
const Canto: React.FC<{ fig: string; w: number; st: React.CSSProperties; e: number; rot?: number }> = ({ fig, w, st, e, rot = 0 }) => (
  <Img src={staticFile(`fluent/${fig}.png`)} style={{ position: "absolute", width: w, height: w, filter: adesivo, rotate: `${rot}deg`, scale: String(1 + e * 0.16), ...st }} />
);
const Cantos: React.FC<{ v: boolean; q: number }> = ({ v, q }) => {
  const f = useCurrentFrame(), e = pulso(f, q), lado = Math.floor(f / q) % 2 ? 1 : -1;
  return v ? (<>
    <Canto fig="megaphone" w={150} st={{ left: 26, top: 1590 }} e={e} rot={lado * 5} />
    <Canto fig="radio" w={150} st={{ right: 150, top: 1590 }} e={e} rot={-lado * 5} />
  </>) : (<>
    <Canto fig="megaphone" w={136} st={{ left: 16, top: 190 }} e={e} rot={lado * 6} />
    <Canto fig="high_voltage" w={116} st={{ right: 24, top: 200 }} e={e} rot={-lado * 8} />
    <Canto fig="musical_notes" w={110} st={{ left: 28, top: 560 }} e={e} rot={-lado * 8} />
    <Canto fig="radio" w={136} st={{ right: 14, top: 560 }} e={e} rot={lado * 5} />
  </>);
};
const Rodada: React.FC<{ c: CenaBatida; v: boolean }> = ({ c, v }) => {
  const f = useCurrentFrame(), { fps } = useVideoConfig(), q = c.q, b = Math.floor(f / q), fala = b >= 8, at = fala ? b - 8 : -1, e = pulso(f, q);
  const L = v ? 390 : 372, A = v ? 290 : 372, gap = v ? 20 : 22, cols = v ? 2 : 4, larg = cols * L + (cols - 1) * gap, x0 = ((v ? 1080 : 1920) - larg) / 2, y0 = v ? 356 : 158;
  return (
    <AbsoluteFill style={{ fontFamily: titulo }}>
      <div style={{ position: "absolute", top: v ? 120 : 0, left: 0, right: 0, height: v ? 210 : 132, background: "#E11D2E", borderBottom: "10px solid #111", borderTop: v ? "10px solid #111" : undefined, boxSizing: "border-box", display: "flex", flexDirection: v ? "column" : "row", alignItems: "center", justifyContent: "center", gap: v ? 0 : 34, color: "#fff", whiteSpace: "nowrap", lineHeight: 1, paddingTop: 16, ...borda(12) }}>
        <span style={{ fontSize: v ? 88 : 92, color: AMARELO }}>{c.contrario ? "FALE O CONTRÁRIO!" : c.num}</span>
        {!c.contrario && <span style={{ fontSize: v ? 72 : 92 }}>{c.nomeNivel}</span>}
        {!v && <div style={{ position: "absolute", right: 36, top: 14, height: 94, padding: "0 26px", borderRadius: 24, background: "#fff", border: "8px solid #111", boxSizing: "border-box", color: "#111", WebkitTextStroke: "0", fontSize: 66, display: "flex", alignItems: "center", paddingTop: 12 }}>{c.rodada}/{c.total}</div>}
      </div>
      {c.cartas!.map((k, i) => {
        if (b < i) return null;
        const s = spring({ frame: f - i * q, fps, config: { damping: 11, stiffness: 260 }, durationInFrames: Math.max(8, q) }), on = i === at, foi = fala && i < at;
        const rot = [-1.5, 1, -0.8, 1.6, 1.2, -1.4, 0.9, -1][i];
        return (
          <div key={i} style={{ position: "absolute", left: x0 + (i % cols) * (L + gap), top: y0 + Math.floor(i / cols) * (A + gap), width: L, height: A, boxSizing: "border-box", borderRadius: 34, background: on ? "#F0FFF4" : "#fff", border: `${on ? 18 : 9}px solid ${on ? VERDE : "#111"}`, outline: on ? "8px solid #111" : undefined,
            boxShadow: on ? `0 0 44px 8px ${VERDE}` : "0 12px 0 rgba(0,0,0,.38)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 2, zIndex: on ? 5 : 1,
            scale: String((0.3 + 0.7 * s) * (on ? 1.05 + e * 0.07 : 1)), rotate: `${on ? 0 : rot}deg`, filter: fala && !on ? `brightness(${foi ? 0.84 : 0.95})` : undefined }}>
            <Figura c={k} t={c.legenda ? (v ? 180 : 246) : (v ? 232 : 300)} />
            {c.legenda && <div style={{ fontSize: k.dizNome.length > 7 ? 56 : v ? 60 : 68, lineHeight: 1, color: c.contrario ? "#fff" : "#111", background: c.contrario ? "#E11D2E" : undefined, borderRadius: 16, padding: c.contrario ? "14px 22px 0" : "10px 0 0", whiteSpace: "nowrap" }}>{k.dizNome}</div>}
          </div>
        );
      })}
      <div style={{ position: "absolute", left: 0, right: 0, top: v ? 1600 : 944, display: "flex", justifyContent: "center" }}>
        <div style={{ fontSize: v ? 80 : 84, lineHeight: 1, color: fala ? "#111" : "#fff", background: fala ? AMARELO : "rgba(8,14,32,.9)", border: "9px solid #111", borderRadius: 30, padding: v ? "26px 40px 12px" : "24px 60px 8px", scale: String(1 + (fala ? e * 0.08 : 0)), whiteSpace: "nowrap" }}>
          {fala ? "FALE!" : c.guia ? "OLHE…" : b >= 6 ? "PREPARA…" : "OLHE…"}
        </div>
      </div>
      <Cantos v={v} q={q} />
      {c.audio && <Audio src={staticFile(c.audio)} />}
    </AbsoluteFill>
  );
};
const Painel: React.FC<{ c: CenaBatida; v: boolean }> = ({ c, v }) => {
  const f = useCurrentFrame(), { fps } = useVideoConfig(), e = pulso(f, c.q), n = c.itens!.length, T = n > 3 ? 370 : 440;
  const s = spring({ frame: f, fps, config: { damping: 11, stiffness: 190 }, from: 0.6 });
  return (
    <AbsoluteFill style={{ fontFamily: titulo, alignItems: "center" }}>
      <div style={{ marginTop: 60, fontSize: 130, lineHeight: 1, color: "#fff", ...borda(18), scale: String(s) }}>{c.num}</div>
      <div style={{ marginTop: 8, fontSize: c.nomeNivel!.length > 13 ? 140 : 170, lineHeight: 1, color: AMARELO, ...borda(22), scale: String(s * (1 + e * 0.03)), whiteSpace: "nowrap" }}>{c.nomeNivel}</div>
      <div style={{ position: "absolute", top: 470, display: "flex", gap: 34 }}>
        {c.itens!.map((k, i) => { const p = spring({ frame: f - 5 - i * 4, fps, config: { damping: 10, stiffness: 200 } }); return (
          <div key={i} style={{ width: T, height: T + 60, borderRadius: 42, background: "#fff", border: "11px solid #111", boxSizing: "border-box", boxShadow: "0 16px 0 rgba(0,0,0,.4)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", scale: String(p), rotate: `${(i % 2 ? 2 : -2) * (Math.floor(f / c.q) % 2 ? 1 : -1)}deg` }}>
            <Figura c={k} t={T * 0.68} /><div style={{ fontSize: k.nome.length > 6 ? 66 : 84, lineHeight: 1, paddingTop: 14, color: "#111" }}>{k.nome}</div>
          </div>); })}
      </div>
      <Audio src={staticFile(c.audio!)} />
    </AbsoluteFill>
  );
};
const Curiosidade: React.FC<{ c: CenaBatida }> = ({ c }) => {
  const f = useCurrentFrame(), { fps } = useVideoConfig(), e = pulso(f, c.q), s = spring({ frame: f, fps, config: { damping: 12, stiffness: 190 }, from: 0.6 });
  return (
    <AbsoluteFill style={{ fontFamily: titulo }}>
      <div style={{ position: "absolute", left: 90, top: 250, width: 600, height: 600, borderRadius: 60, background: "#fff", border: "12px solid #111", boxSizing: "border-box", boxShadow: "0 18px 0 rgba(0,0,0,.4)", display: "flex", alignItems: "center", justifyContent: "center", rotate: "-3deg", scale: String(s) }}><div style={{ scale: String(1 + e * 0.05) }}><Figura c={{ fig: c.fig!, txt: c.txt, nome: "" }} t={460} /></div></div>
      <div style={{ position: "absolute", left: 770, right: 80, top: 210, bottom: 190, display: "flex", flexDirection: "column", justifyContent: "center" }}>
        <div style={{ alignSelf: "flex-start", fontSize: 110, lineHeight: 1, color: "#111", background: AMARELO, border: "10px solid #111", borderRadius: 30, padding: "28px 44px 8px", rotate: "-2deg" }}>SABIA?</div>
        <div style={{ marginTop: 36, fontSize: 80, lineHeight: 1.14, color: "#fff", ...borda(14) }}>{c.cur!.toUpperCase()}</div>
      </div>
      <Audio src={staticFile(c.audio!)} />
    </AbsoluteFill>
  );
};
const Outro: React.FC<{ c: CenaBatida; v: boolean }> = ({ c, v }) => {
  const f = useCurrentFrame(), { fps } = useVideoConfig(), e = pulso(f, c.q), s = spring({ frame: f, fps, config: { damping: 11, stiffness: 180 }, from: 0.7 }), w = v ? 900 : 0;
  // no longo, o texto fica no alto e o resto livre para a tela final do YouTube
  return (
    <AbsoluteFill style={{ fontFamily: titulo }}>
      <div style={{ position: "absolute", left: 0, right: 0, top: v ? 480 : 36, textAlign: "center", scale: String(s) }}>
        <div style={{ fontSize: v ? 124 : 96, lineHeight: 1.05, color: "#fff", ...borda(16) }}>{c.tela![0]}</div>
        <div style={{ fontSize: v ? 130 : 116, lineHeight: 1.1, color: AMARELO, ...borda(18), scale: String(1 + e * 0.04) }}>{c.tela![1].replace(" 👇", "!")}</div>
      </div>
      {v && <Img src={staticFile("mascote/bolinha/rindo.png")} style={{ position: "absolute", width: w, height: (w * 572) / 1024, left: 540 - w / 2, top: 860 - e * 26 }} />}
      <Audio src={staticFile(c.audio!)} />
    </AbsoluteFill>
  );
};
const Base: React.FC<{ dados: DadosBatida; v: boolean }> = ({ dados, v }) => {
  const f = useCurrentFrame(), at = dados.cenas.find((c) => f < c.from + c.dur) ?? dados.cenas[dados.cenas.length - 1];
  return (
    <AbsoluteFill>
      <Fundo cor={at.cor} f={f} />
      {dados.audios.map((a) => <Sequence key={a.from} from={a.from} durationInFrames={a.dur} layout="none"><Audio src={staticFile(a.src)} volume={0.95} /></Sequence>)}
      {dados.cenas.map((c, i) => <Sequence key={i} from={c.from} durationInFrames={c.dur}>{c.tipo === "rodada" ? <Rodada c={c} v={v} /> : c.tipo === "painel" ? <Painel c={c} v={v} /> : c.tipo === "cur" ? <Curiosidade c={c} /> : <Outro c={c} v={v} />}</Sequence>)}
    </AbsoluteFill>
  );
};
export const Batida: React.FC<{ dados: DadosBatida }> = ({ dados }) => <Base dados={dados} v={false} />;
export const BatidaShort: React.FC<{ dados: DadosBatida }> = ({ dados }) => <Base dados={dados} v />;

// ---- miniaturas: 3 modelos diferentes (grade do nicho, duelo gigante, fácil x insano) ----
const Cartao: React.FC<{ fig: string; w: number; h: number; t: number; on?: boolean; nome?: string; rot?: number }> = ({ fig, w, h, t, on, nome, rot = 0 }) => (
  <div style={{ width: w, height: h, boxSizing: "border-box", borderRadius: 28, background: "#fff", border: `${on ? 18 : 9}px solid ${on ? VERDE : "#111"}`, outline: on ? "8px solid #111" : undefined, boxShadow: on ? `0 0 22px 4px ${VERDE}` : "0 10px 0 rgba(0,0,0,.4)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", scale: on ? "1.1" : "1", zIndex: on ? 3 : 1, rotate: `${rot}deg`, fontFamily: titulo }}>
    <Img src={staticFile(`fluent/${fig}.png`)} style={{ width: t, height: t, filter: sombra }} />
    {nome && <div style={{ fontSize: 100, lineHeight: 1, paddingTop: 14, color: "#111" }}>{nome}</div>}
  </div>
);
const Faixa: React.FC<{ a: string; b: string; fs: number }> = ({ a, b, fs }) => (
  <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 150, background: "#E11D2E", borderBottom: "10px solid #111", boxSizing: "border-box", display: "flex", alignItems: "center", justifyContent: "center", gap: 24, fontFamily: titulo, fontSize: fs, lineHeight: 1, color: "#fff", paddingTop: 20, whiteSpace: "nowrap", ...borda(14) }}><span>{a}</span><span style={{ color: AMARELO }}>{b}</span></div>
);
export const BatidaThumb: React.FC<{ v: "A" | "B" | "C" }> = ({ v }) => {
  if (v === "A") return (
    <AbsoluteFill><Fundo cor={["#38BDF8", "#0B4FC4"]} /><Faixa a="DIGA NA" b="BATIDA!" fs={138} />
      <div style={{ position: "absolute", left: 40, top: 176, display: "grid", gridTemplateColumns: "repeat(4, 285px)", gap: 20 }}>
        {["bread", "dog_face", "bread", "raised_hand", "dog_face", "bread", "raised_hand", "dog_face"].map((x, i) => <Cartao key={i} fig={x} w={285} h={250} t={212} on={i === 1} />)}
      </div></AbsoluteFill>
  );
  if (v === "B") return (
    <AbsoluteFill><Fundo cor={["#FACC15", "#E07B00"]} /><Faixa a="FALE SEM" b="TRAVAR!" fs={132} />
      <div style={{ position: "absolute", left: 50, top: 196, display: "flex", gap: 40 }}><Cartao fig="cat_face" w={570} h={490} t={340} nome="GATO" rot={-2} /><Cartao fig="mouse_face" w={570} h={490} t={340} nome="RATO" rot={2} /></div>
      <Img src={staticFile("fluent/high_voltage.png")} style={{ position: "absolute", left: 510, top: 290, width: 260, height: 260, filter: adesivo, zIndex: 5 }} /></AbsoluteFill>
  );
  const lado = (x: number, cor: string[], t: string, n: string, figs: string[], on: number, corN: string) => (
    <div style={{ position: "absolute", left: x, top: 0, width: 640, height: 720, overflow: "hidden", fontFamily: titulo }}><Fundo cor={cor} />
      <div style={{ position: "absolute", top: 26, width: 640, textAlign: "center", fontSize: 118, lineHeight: 1, color: "#fff", ...borda(18), whiteSpace: "nowrap" }}>{t} <span style={{ color: corN }}>{n}</span></div>
      <div style={{ position: "absolute", left: 36, top: 160, display: "grid", gridTemplateColumns: "repeat(2, 272px)", gap: 24 }}>{figs.map((f, i) => <Cartao key={i} fig={f} w={272} h={250} t={208} on={i === on} />)}</div></div>
  );
  return (
    <AbsoluteFill>{lado(0, ["#4ADE80", "#0B7A36"], "NÍVEL", "1", ["cat_face", "cat_face", "cat_face", "cat_face"], -1, AMARELO)}{lado(640, ["#F87171", "#7F0D0D"], "NÍVEL", "10", ["tiger_face", "fork_and_knife_with_plate", "crying_face", "tiger_face"], 1, AMARELO)}
      <div style={{ position: "absolute", left: 632, top: 0, width: 16, height: 720, background: "#111" }} /></AbsoluteFill>
  );
};
