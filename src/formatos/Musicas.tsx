// Formato "musicas" (036): pistas em emoji, contagem, resposta narrada com o trecho da música tocando.
// Fundo claro que muda por nível e pistas grandes (o que os canais de referência repetem).
import React from "react";
import { AbsoluteFill, Img, Sequence, staticFile, useCurrentFrame, useVideoConfig, interpolate, spring } from "remotion";
import { Html5Audio as Audio } from "remotion";
import { useAudioData, visualizeAudio } from "@remotion/media-utils";
import { loadFont } from "@remotion/google-fonts/LuckiestGuy";
import { loadFont as loadFredoka } from "@remotion/google-fonts/Fredoka";

const { fontFamily: titulo } = loadFont("normal", { weights: ["400"], subsets: ["latin", "latin-ext"] });
const { fontFamily: texto } = loadFredoka("normal", { weights: ["600", "700"], subsets: ["latin", "latin-ext"] });
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const AMARELO = "#FFD23F", TINTA = "#0b1530";
const CORES = [["#0fae6e", "#046b47"], ["#1fa2ff", "#0b52b0"], ["#ff8a1f", "#b4440a"], ["#a63cf0", "#4b1190"]];
const contorno = (px: number): React.CSSProperties => ({ fontFamily: titulo, textTransform: "uppercase", color: "#fff", WebkitTextStroke: `${px}px ${TINTA}`, paintOrder: "stroke fill" });

export type CenaMu = {
  tipo: "item" | "bloco" | "meio" | "outro" | "cta"; from: number; dur: number; audio: string; fala: string; falaDur: number;
  n?: number; total?: number; bloco?: number; nome?: string; conta?: number; leitura?: number; revela?: number; chamada?: string; audio2?: string; falaDur2?: number; inicioB?: number;
  pistas?: string[]; musica?: string; artista?: string; curiosidade?: string; trecho?: string; trechoDur?: number;
};
export type DadosMu = { id: string; fps: number; total: number; blocos: string[]; cenas: CenaMu[]; thumb: string[][] };

const Fundo: React.FC<{ nivel: number; pulso?: number }> = ({ nivel, pulso = 0 }) => {
  const f = useCurrentFrame();
  const [c1, c2] = CORES[(nivel - 1) % CORES.length];
  return (
    <AbsoluteFill style={{ background: `radial-gradient(circle at 50% 45%, ${c1} 0%, ${c2} 100%)` }}>
      <AbsoluteFill style={{ background: `repeating-conic-gradient(from ${f * (0.35 + pulso * 3)}deg at 50% 45%, rgba(255,255,255,${0.09 + pulso * 0.22}) 0deg 9deg, transparent 9deg 22deg)` }} />
    </AbsoluteFill>
  );
};

const Pistas: React.FC<{ lista: string[]; tam: number; frame: number }> = ({ lista, tam, frame }) => {
  const { fps } = useVideoConfig();
  return (
    <div style={{ display: "flex", justifyContent: "center", gap: tam * 0.14 }}>
      {lista.map((e, i) => {
        const s = spring({ frame: frame - i * 3, fps, config: { damping: 10, stiffness: 170 } });
        return (
          <div key={i} style={{ width: tam * 1.25, height: tam * 1.25, borderRadius: tam * 0.2, background: "#fff", boxShadow: `0 ${tam * 0.07}px 0 rgba(0,0,0,.28)`,
            display: "flex", alignItems: "center", justifyContent: "center", scale: String(s), translate: `0 ${Math.sin((frame + i * 9) / 11) * 7}px` }}>
            <Img src={staticFile(e)} style={{ width: tam * 0.92, height: tam * 0.92 }} />
          </div>
        );
      })}
    </div>
  );
};

const NOTAS = ["♪", "♫", "♬", "♩"];
const Efeitos: React.FC<{ barras: number[]; revela: number; f: number; v: boolean }> = ({ barras, revela, f, v }) => {
  const { width, height } = useVideoConfig();
  const n = barras.length, larg = width / n;
  const conf = f >= revela ? f - revela : -1;
  return (
    <>
      <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: v ? 420 : 200, display: "flex", alignItems: "flex-end" }}>
        {barras.map((b, i) => <div key={i} style={{ width: larg * 0.78, marginLeft: larg * 0.11, marginRight: larg * 0.11, height: 14 + Math.min(1, Math.sqrt(b) * 1.6) * (v ? 400 : 190), borderRadius: 14, background: "rgba(255,255,255,.28)" }} />)}
      </div>
      {Array.from({ length: 7 }).map((_, i) => {
        const t = ((f + i * 31) % 150) / 150;
        return <div key={i} style={{ position: "absolute", left: ((i * 173) % 100) + "%", top: height * (1.05 - t * 1.2), fontSize: 70 + (i % 3) * 26, color: "#fff", opacity: 0.35 * Math.sin(t * Math.PI), transform: `rotate(${Math.sin(f / 15 + i) * 22}deg)`, fontFamily: titulo }}>{NOTAS[i % 4]}</div>;
      })}
      {conf >= 0 && Array.from({ length: 40 }).map((_, i) => {
        const r1 = ((i * 7919) % 100) / 100, r2 = ((i * 104729) % 100) / 100;
        const y = -40 + conf * (7 + r2 * 9) + Math.sin(conf / 6 + i) * 10;
        return <div key={i} style={{ position: "absolute", left: r1 * 100 + "%", top: y, width: 16, height: 26, background: ["#FFD23F", "#ff4d6d", "#4dd2ff", "#7CFF6B", "#fff"][i % 5], transform: `rotate(${conf * (6 + i % 5) + i * 40}deg)`, opacity: y > height ? 0 : 1 }} />;
      })}
    </>
  );
};

const Item: React.FC<{ c: CenaMu; blocos: string[] }> = ({ c, blocos }) => {
  const f = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const v = height > width;
  const revelado = f >= c.revela!;
  const s = spring({ frame: f - c.revela!, fps, config: { damping: 9, stiffness: 190 } });
  const restante = Math.max(0, Math.ceil((c.revela! - f) / fps));
  const dados = useAudioData(staticFile(c.trecho!));
  const fm = f - c.revela!;
  const ocioso = new Array(24).fill(0).map((_, i) => 0.012 + 0.012 * Math.sin(f / 7 + i * 0.9));
  const barras = dados && fm >= 0 ? visualizeAudio({ audioData: dados, frame: fm, fps, numberOfSamples: 32 }).slice(0, 24) : ocioso;
  const grave = barras.slice(0, 4).reduce((a, b) => a + b, 0) / 4;
  const pulso = Math.min(1, Math.sqrt(grave) * 1.5);
  const bate = 1 + pulso * 0.09;
  const seg = (f - c.leitura!) / fps, tic = seg >= 0 ? 1 - (seg % 1) : 0;
  const prog = interpolate(f, [c.leitura!, c.revela!], [1, 0], clamp);
  const nomeTam = (c.musica!.length > 20 ? 76 : c.musica!.length > 12 ? 108 : 140) * (v ? 0.85 : 1);
  // enquanto o narrador fala, a música fica baixa; depois sobe
  // contagem só com emojis; na revelação a música toca ALTA: baixa só no nome (curto) e na curiosidade
  const fimA = 3 + c.falaDur, iB = c.inicioB, fB = iB !== undefined ? iB + (c.falaDur2 ?? 0) : 0;
  const volume = (x: number) => iB === undefined
    ? interpolate(x, [0, 3, fimA, fimA + 8], [0.9, 0.5, 0.5, 1], clamp)
    : interpolate(x, [0, 3, fimA, fimA + 8, iB - 2, iB + 6, fB, fB + 12], [0.9, 0.5, 0.5, 1, 1, 0.38, 0.38, 0.95], clamp);
  return (
    <AbsoluteFill>
      <Fundo nivel={c.bloco!} pulso={revelado ? pulso : 0.05 + 0.04 * Math.sin(f / 9)} />
      <Efeitos barras={barras} revela={c.revela!} f={f} v={v} />
      <AbsoluteFill style={{ scale: String(bate), transformOrigin: "50% 45%" }}>
      <div style={{ position: "absolute", top: v ? 130 : 36, left: 0, right: 0, textAlign: "center", fontSize: v ? 50 : 52, ...contorno(8) }}>
        {blocos[c.bloco! - 1]} · {c.n}/{c.total}
      </div>
      <div style={{ position: "absolute", top: v ? 250 : 130, left: 0, right: 0, textAlign: "center", fontSize: v ? 84 : 76, lineHeight: 1.05, ...contorno(10), color: AMARELO }}>
        {revelado ? "Era essa!" : "Que música é essa?"}
      </div>
      <div style={{ position: "absolute", top: v ? 600 : 300, left: 0, right: 0 }}><Pistas lista={c.pistas!} tam={v ? 230 : 280} frame={f + (c.chamada ? 30 : 0)} /></div>
      {!revelado && f >= c.leitura! && (
        <div style={{ position: "absolute", top: v ? 1080 : 730, left: width / 2 - 110, width: 220, height: 220, borderRadius: "50%", scale: String(1 + tic * 0.12), background: `conic-gradient(${AMARELO} ${prog * 360}deg, rgba(255,255,255,.3) 0)`, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <div style={{ width: 172, height: 172, borderRadius: "50%", background: TINTA, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: titulo, fontSize: 108, color: "#fff", paddingTop: 10 }}>{restante}</div>
        </div>
      )}
      {revelado && (
        <div style={{ position: "absolute", top: v ? 1010 : 700, left: 60, right: 60, textAlign: "center", scale: String(interpolate(s, [0, 1], [0.3, 1])) }}>
          <div style={{ fontSize: nomeTam, lineHeight: 1.05, ...contorno(12), color: AMARELO }}>{c.musica}</div>
          <div style={{ fontSize: v ? 52 : 58, marginTop: 8, ...contorno(8) }}>{c.artista}</div>
          {c.curiosidade && <div style={{ display: "inline-block", marginTop: 20, padding: "12px 30px", borderRadius: 24, background: "rgba(255,250,235,.96)", fontFamily: texto, fontWeight: 600, fontSize: 40, color: TINTA }}>{c.curiosidade}</div>}
        </div>
      )}
      </AbsoluteFill>
      {c.chamada && <Sequence from={2} layout="none"><Audio src={staticFile(c.chamada)} /></Sequence>}
      <Sequence from={c.leitura!} durationInFrames={c.conta! * fps} layout="none"><Audio src={staticFile(`sfx/contagem-${c.conta}.wav`)} volume={0.5} /></Sequence>
      <Sequence from={c.revela!} durationInFrames={c.trechoDur!} layout="none"><Audio src={staticFile(c.trecho!)} volume={volume} /></Sequence>
      <Sequence from={c.revela! + 3} layout="none"><Audio src={staticFile(c.audio)} /></Sequence>
      {c.audio2 && <Sequence from={c.revela! + c.inicioB!} layout="none"><Audio src={staticFile(c.audio2)} /></Sequence>}
    </AbsoluteFill>
  );
};

const Painel: React.FC<{ c: CenaMu; nivel: number }> = ({ c, nivel }) => {
  const f = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const s = spring({ frame: f, fps, config: { damping: 11, stiffness: 140 } });
  const grande = c.tipo === "bloco" ? c.nome : c.tipo === "meio" ? `${c.n}/${c.total}` : "Qual você errou?";
  return (
    <AbsoluteFill>
      <Fundo nivel={nivel} />
      <AbsoluteFill style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 40, textAlign: "center", scale: String(interpolate(s, [0, 1], [0.7, 1])) }}>
        {c.tipo === "bloco" && <span style={{ fontSize: 80, ...contorno(9) }}>Nível</span>}
        <span style={{ fontSize: height > width ? 120 : 190, lineHeight: 1, padding: "0 60px", ...contorno(14), color: AMARELO }}>{grande}</span>
        {c.tipo !== "bloco" && <span style={{ fontSize: 56, fontFamily: titulo, color: "#fff", background: "#e00", padding: "16px 40px 8px", borderRadius: 20 }}>🔔 INSCREVA-SE</span>}
      </AbsoluteFill>
      <Sequence from={3} layout="none"><Audio src={staticFile(c.audio)} /></Sequence>
      <Audio src={staticFile("sfx/nivel.wav")} volume={0.5} />
    </AbsoluteFill>
  );
};

export const Musicas: React.FC<{ dados: DadosMu }> = ({ dados }) => (
  <AbsoluteFill>
    {dados.cenas.map((c, i) => (
      <Sequence key={i} from={c.from} durationInFrames={c.dur}>
        {c.tipo === "item" ? <Item c={c} blocos={dados.blocos} /> : <Painel c={c} nivel={c.bloco ?? (c.tipo === "cta" ? 1 : c.tipo === "meio" ? 2 : 4)} />}
      </Sequence>
    ))}
  </AbsoluteFill>
);

// Miniatura: o próprio desafio, com quatro pistas grandes para tentar resolver
export const MusicasThumb: React.FC<{ pistas: string[][] }> = ({ pistas }) => (
  <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 60%, #4fd2ff 0%, #1765d8 100%)" }}>
    <div style={{ height: 250, background: "#E11D2A", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", lineHeight: 1, boxShadow: "0 10px 0 rgba(0,0,0,.25)" }}>
      <span style={{ fontSize: 112, ...contorno(10) }}>Adivinhe a música</span>
      <span style={{ fontSize: 100, ...contorno(10), color: AMARELO }}>do TikTok</span>
    </div>
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 30, padding: "40px 40px" }}>
      {pistas.map((p, i) => (
        <div key={i} style={{ height: 180, borderRadius: 30, background: "#fff", boxShadow: "0 12px 0 rgba(0,0,0,.28)", display: "flex", alignItems: "center", justifyContent: "center", gap: 16 }}>
          {p.map((e, j) => <Img key={j} src={staticFile(e)} style={{ width: 130, height: 130 }} />)}
        </div>
      ))}
    </div>
  </AbsoluteFill>
);

// Miniaturas A/B/C (padrão dos concorrentes: 3 pistas grandes em linha, título curto no topo, palavra-chave amarela).
// Logo do TikTok como nos concorrentes: nota branca com sombra ciano e vermelha deslocadas.
const LogoTikTok: React.FC<{ tam: number }> = ({ tam }) => {
  const f = (cor: string) => ({ width: tam, height: tam, position: "absolute" as const, filter: cor });
  const alvo = { width: tam, height: tam, position: "relative" as const };
  return (
    <div style={alvo}>
      <Img src={staticFile("tiktok.svg")} style={{ ...f("invert(78%) sepia(80%) saturate(1800%) hue-rotate(131deg) brightness(105%)"), left: -tam * 0.05, top: tam * 0.04 }} />
      <Img src={staticFile("tiktok.svg")} style={{ ...f("invert(25%) sepia(95%) saturate(6000%) hue-rotate(335deg) brightness(100%)"), left: tam * 0.05, top: -tam * 0.03 }} />
      <Img src={staticFile("tiktok.svg")} style={{ ...f("invert(100%)"), left: 0, top: 0 }} />
    </div>
  );
};

export const MusicasThumbAB: React.FC<{ pistas: string[][]; modelo: "A" | "B" | "C" }> = ({ pistas, modelo }) => {
  const trio = (p: string[], tam: number, gap: number) => (
    <div style={{ display: "flex", justifyContent: "center", alignItems: "center", gap }}>
      {p.map((e, j) => <Img key={j} src={staticFile(e)} style={{ width: tam, height: tam, filter: "drop-shadow(0 10px 0 rgba(0,0,0,.35))" }} />)}
    </div>
  );
  if (modelo === "A") return (
    <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 60%, #4a4f5c 0%, #1b1e27 100%)" }}>
      <div style={{ textAlign: "center", lineHeight: 1, paddingTop: 30 }}>
        <span style={{ fontSize: 124, ...contorno(11) }}>Adivinhe a </span><span style={{ fontSize: 124, ...contorno(11), color: AMARELO }}>música</span>
      </div>
      <div style={{ position: "absolute", top: 190, left: 0, right: 0 }}>{trio(pistas[0], 330, 30)}</div>
      <div style={{ position: "absolute", bottom: 26, left: 0, right: 0, display: "flex", justifyContent: "center", alignItems: "center", gap: 14, lineHeight: 1 }}>
        <LogoTikTok tam={110} /><span style={{ fontSize: 92, ...contorno(9) }}>TikTok</span>
      </div>
    </AbsoluteFill>
  );
  if (modelo === "B") return (
    <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 55%, #ff4d4d 0%, #9d0b17 100%)" }}>
      <AbsoluteFill style={{ background: "repeating-conic-gradient(from 0deg at 50% 55%, rgba(255,255,255,.10) 0deg 8deg, transparent 8deg 20deg)" }} />
      <div style={{ textAlign: "center", lineHeight: 1, paddingTop: 22 }}>
        <span style={{ fontSize: 170, ...contorno(14), color: AMARELO }}>99% ERRAM</span>
      </div>
      <div style={{ position: "absolute", top: 215, left: 0, right: 0 }}>{trio(pistas[1], 310, 24)}</div>
      <div style={{ position: "absolute", bottom: 30, left: 0, right: 0, display: "flex", justifyContent: "center", alignItems: "center", lineHeight: 1 }}>
        <LogoTikTok tam={110} /><span style={{ fontSize: 96, ...contorno(10), marginLeft: 14 }}>Música do TikTok</span>
      </div>
    </AbsoluteFill>
  );
  return (
    <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 60%, #2fd0ff 0%, #124bc4 100%)" }}>
      <div style={{ textAlign: "center", lineHeight: 1, paddingTop: 26 }}>
        <span style={{ fontSize: 118, ...contorno(11) }}>Qual é a </span><span style={{ fontSize: 118, ...contorno(11), color: AMARELO }}>música?</span>
      </div>
      <div style={{ position: "absolute", top: 185, left: 0, right: 0 }}>{trio(pistas[2], 330, 30)}</div>
      <div style={{ position: "absolute", bottom: 26, left: 40, right: 40, display: "flex", justifyContent: "space-between", alignItems: "center", lineHeight: 1 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}><LogoTikTok tam={110} /><span style={{ fontSize: 92, ...contorno(9) }}>TikTok 2026</span></div>
        <span style={{ fontSize: 92, ...contorno(9), color: AMARELO, background: "#E11D2A", padding: "6px 26px", borderRadius: 24, transform: "rotate(-4deg)" }}>32 HITS</span>
      </div>
    </AbsoluteFill>
  );
};
