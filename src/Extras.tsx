import React from "react";
import { AbsoluteFill, Img, Sequence, staticFile, useCurrentFrame, useVideoConfig, spring } from "remotion";
import { Html5Audio as Audio } from "remotion";
import { loadFont } from "@remotion/google-fonts/ArchivoBlack";
import { Quiz, Dados, Cena, AMARELO, Pecas, Musica, vozesDasCenas, FilaEmojis, Grade, CartaoCharada, PISTA } from "./Quiz";

const { fontFamily } = loadFont("normal", { weights: ["400"], subsets: ["latin", "latin-ext"] });

// ---------- Short vertical: gancho + N itens + chamada ----------
export type ShortProps = { dados: Dados; inicio: number; quantidade: number; gancho: string; indice?: number };

export const montarShort = ({ dados, inicio, quantidade, indice = 0 }: ShortProps) => {
  const itens = dados.cenas.filter((c) => c.tipo === "item").slice(inicio, inicio + quantidade);
  const v2 = !!dados.v2 && !!dados.shortGanchos?.[indice];
  // versão 2: o gancho é falado por cima do primeiro desafio (sem tela muda) e o 1º item perde a reação
  const G = v2 ? dados.shortGanchos![indice].dur : 2 * dados.fps;
  let f = G;
  const cenas: Cena[] = itens.map((c, i) => {
    // o 1º item perde a reação (o gancho fala por cima), exceto na charada: a "reação" é a leitura da pergunta
    const base = v2 && i === 0 && c.pre && dados.modo !== "charada" ? { ...c, reacao: null, pre: 0, dur: c.dur - c.pre } : c;
    const n = { ...base, from: f, n: i + 1, total: itens.length }; f += base.dur; return n;
  });
  const cta = v2 ? Math.max(dados.shortCta!.dur, Math.round(2.5 * dados.fps)) : 3 * dados.fps;
  return { cenas, ganchoDur: G, fim: f, total: f + cta, v2 };
};

export const Short: React.FC<ShortProps> = (props) => {
  const { cenas, ganchoDur, fim, total, v2 } = montarShort(props);
  if (v2) {
    const d = props.dados;
    const vozes: [number, number][] = [[0, ganchoDur], ...vozesDasCenas(d, cenas), [fim, total]];
    return (
      <AbsoluteFill>
        <Quiz dados={d} vertical cenas={cenas} semMusica />
        <Sequence durationInFrames={ganchoDur}><GanchoFalado texto={props.gancho} dados={d} primeiro={cenas[0]} audio={d.shortGanchos![props.indice ?? 0].audio} /></Sequence>
        <Sequence from={fim}><Chamada dados={d} /></Sequence>
        {d.musica && <Musica arquivo={d.musica} vozes={vozes} total={total} />}
      </AbsoluteFill>
    );
  }
  return (
    <AbsoluteFill>
      <Quiz dados={props.dados} vertical cenas={cenas} />
      <Sequence durationInFrames={ganchoDur}><Gancho texto={props.gancho} dados={props.dados} /></Sequence>
      <Sequence from={fim}><Chamada dados={props.dados} /></Sequence>
    </AbsoluteFill>
  );
};

const Gancho: React.FC<{ texto: string; dados: Dados }> = ({ texto, dados }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame, fps, config: { damping: 10 } });
  return (
    <AbsoluteFill style={{ background: "#01060d", alignItems: "center", justifyContent: "center", flexDirection: "column", gap: 40, padding: 60 }}>
      <Img src={staticFile(`logo-${dados.lang}.png`)} style={{ width: 280, height: 280, scale: String(s) }} />
      <div style={{ fontFamily, fontSize: 100, color: AMARELO, textAlign: "center", lineHeight: 1.05, textShadow: "0 8px 0 #000", scale: String(s) }}>{texto}</div>
      <Audio src={staticFile("sfx/whoosh.wav")} />
    </AbsoluteFill>
  );
};

// versão 2: o desafio já aparece na tela enquanto a narradora fala o gancho
const GanchoFalado: React.FC<{ texto: string; dados: Dados; primeiro: Cena; audio: string }> = ({ texto, dados, primeiro, audio }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame, fps, config: { damping: 11 } });
  return (
    <AbsoluteFill>
      <Quiz dados={dados} vertical cenas={[]} semMusica />
      <Img src={staticFile(`logo-${dados.lang}.png`)} style={{ position: "absolute", top: 120, left: 40, width: 150, height: 150 }} />
      <div style={{ position: "absolute", top: 330, width: "100%", textAlign: "center", fontFamily, fontSize: 78, color: AMARELO, textShadow: "0 6px 0 #000" }}>{dados.textos.cabecalho}</div>
      {(dados.modo === "bandeira" || dados.imagemNaPergunta) && <Img src={staticFile(primeiro.img ?? `flags/${primeiro.iso}.svg`)} style={{ position: "absolute", top: 470, left: 330, width: 420 }} />}
      {(dados.modo === "bandeira" || dados.modo === "sem-vogais" || !dados.modo) && <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", paddingTop: dados.modo === "bandeira" || dados.imagemNaPergunta ? 420 : 210 }}>
        <Pecas nome={primeiro.nome!} lang={dados.lang} revelado={-999} vertical modo={dados.modo} />
      </AbsoluteFill>}
      {(dados.modo === "emojis" || dados.modo === "charada") && <AbsoluteFill style={{ alignItems: "center", justifyContent: "flex-start", paddingTop: 480, flexDirection: "column", gap: 56 }}>
        {dados.modo === "emojis" ? <FilaEmojis imgs={primeiro.imgs ?? []} vertical /> : <CartaoCharada texto={primeiro.charada ?? ""} vertical />}
        <Pecas nome={primeiro.nome!} lang={dados.lang} revelado={-999} vertical modo={dados.modo} />
      </AbsoluteFill>}
      {dados.modo === "diferente" && <AbsoluteFill style={{ alignItems: "center", justifyContent: "flex-start", paddingTop: 470 }}>
        <Grade base={primeiro.imgs![0]} intruso={primeiro.imgs![1]} grade={primeiro.grade!} pos={primeiro.intruso!} revelado={-999} vertical cor={primeiro.cor!} />
      </AbsoluteFill>}
      <div style={{ position: "absolute", top: 1330, left: 60, right: 60, display: "flex", justifyContent: "center" }}>
        <div style={{ fontFamily, fontSize: 64, lineHeight: 1.1, color: "#fff", background: "#E11D2A", padding: "18px 34px", borderRadius: 22, textAlign: "center", scale: String(s), rotate: "-2deg", boxShadow: "0 10px 0 rgba(0,0,0,.35)" }}>{texto}</div>
      </div>
      <Audio src={staticFile("sfx/whoosh.wav")} volume={0.6} />
      <Sequence from={4} layout="none"><Audio src={staticFile(audio)} /></Sequence>
    </AbsoluteFill>
  );
};

const Chamada: React.FC<{ dados: Dados }> = ({ dados }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame, fps, config: { damping: 9 } });
  return (
    <AbsoluteFill style={{ background: "rgba(1,6,13,.92)", alignItems: "center", justifyContent: "center", flexDirection: "column", gap: 40 }}>
      <div style={{ fontFamily, fontSize: 80, color: "#fff", textAlign: "center", padding: 40 }}>
        {dados.lang === "pt" ? "QUANTOS VOCÊ ACERTOU?" : "HOW MANY DID YOU GET?"}
      </div>
      <div style={{ fontFamily, fontSize: 70, color: "#fff", background: "#E11D2A", padding: "18px 50px", borderRadius: 18, scale: String(s) }}>▶ {dados.textos.inscrevase}</div>
      <Audio src={staticFile("sfx/nivel.wav")} volume={dados.v2 ? 0.4 : 1} />
      {dados.v2 && dados.shortCta && <Sequence from={6} layout="none"><Audio src={staticFile(dados.shortCta.audio)} /></Sequence>}
    </AbsoluteFill>
  );
};

// ---------- Thumbnail ----------
export type ThumbProps = { dados: Dados; exemplo: string; vogais: RegExp | string; selo: string; linha2: string };

export const Thumb: React.FC<{ lang: "pt" | "en"; exemplo: string; selo: string; titulo: string; dica: string; img?: string; modo?: string; imgs?: string[]; grade?: string[] }> = ({ lang, exemplo, selo, titulo, dica, img, modo, imgs, grade }) => {
  const vog = modo === "bandeira" ? /(?!)/ : lang === "pt" ? /[aeiouáàâãéêíóôõú]/i : /[aeiou]/i;
  const pista = modo !== "bandeira" && PISTA.has(modo ?? "");
  const inicio = (i: number) => i === 0 || exemplo[i - 1] === " ";
  const letras = [...exemplo.toUpperCase()];
  const raios = Array.from({ length: 16 });
  return (
    <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 55%, #2fb0ff 0%, #0B93E8 45%, #064a7a 100%)", overflow: "hidden" }}>
      <AbsoluteFill style={{ opacity: 0.18 }}>
        {raios.map((_, i) => (
          <div key={i} style={{ position: "absolute", left: "50%", top: "58%", width: 1400, height: 90, background: "#fff", transformOrigin: "0 50%", rotate: `${(i * 360) / raios.length}deg`, clipPath: "polygon(0 50%, 100% 0, 100% 100%)" }} />
        ))}
      </AbsoluteFill>
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 170, background: "#E11D2A", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 10px 0 rgba(0,0,0,.25)" }}>
        <div style={{ fontFamily, fontSize: 104, color: "#fff", letterSpacing: -2, textShadow: "0 6px 0 rgba(0,0,0,.35)" }}>
          {titulo.split("|")[0]}<span style={{ color: AMARELO }}>{titulo.split("|")[1]}</span>
        </div>
      </div>
      {grade && <div style={{ position: "absolute", top: 205, left: 0, right: 0, display: "flex", justifyContent: "center" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 118px)", padding: 10, borderRadius: 22, background: "rgba(1,6,13,.35)" }}>
          {Array.from({ length: 14 }, (_, i) => (
            <div key={i} style={{ width: 118, height: 118, display: "flex", alignItems: "center", justifyContent: "center", position: "relative" }}>
              <Img src={staticFile(i === 10 ? grade[1] : grade[0])} style={{ width: 96, height: 96 }} />
              {i === 10 && <div style={{ position: "absolute", inset: -4, borderRadius: "50%", border: "8px solid #E11D2A" }} />}
            </div>
          ))}
        </div>
      </div>}
      {!grade && <div style={{ position: "absolute", top: 270, left: 0, right: 0, display: "flex", justifyContent: "center", gap: 18 }}>
        {letras.map((ch, i) => (
          <div key={i} style={{ width: 132, height: 160, borderRadius: 22, background: "#fff", boxShadow: "0 12px 0 #8aa3bb, 0 18px 30px rgba(0,0,0,.35)", display: "flex", alignItems: "center", justifyContent: "center", fontFamily, fontSize: 112, color: "#0b1220" }}>
            {(pista ? !inicio(i) && ch !== " " : modo === "bandeira" ? i > 0 && ch !== " " : vog.test(ch)) ? "_" : ch}
          </div>
        ))}
      </div>}
      {imgs && <div style={{ position: "absolute", left: 70, top: 470, display: "flex", gap: 10, rotate: "-4deg" }}>
        {imgs.map((s, i) => <Img key={i} src={staticFile(s)} style={{ width: 140, height: 140, filter: "drop-shadow(0 12px 18px rgba(0,0,0,.45))" }} />)}
      </div>}
      {!img && !imgs && !grade && <svg width="260" height="200" viewBox="0 0 260 200" style={{ position: "absolute", left: 260, top: 460, rotate: "-10deg" }}>
        <path d="M20 170 C 60 60, 140 40, 200 70" stroke="#E11D2A" strokeWidth="34" fill="none" strokeLinecap="round" />
        <polygon points="235,40 230,120 160,75" fill="#E11D2A" />
      </svg>}
      <div style={{ position: "absolute", bottom: 40, right: 50, fontFamily, fontSize: 54, color: "#000", background: AMARELO, padding: "10px 28px", borderRadius: 16, rotate: "-3deg", boxShadow: "8px 8px 0 #000" }}>{selo}</div>
      <div style={img || imgs || grade ? { position: "absolute", bottom: 140, right: 56, maxWidth: imgs || grade || modo === "charada" ? 560 : undefined, fontFamily, fontSize: imgs || grade || modo === "charada" ? 48 : 50, lineHeight: 1.1, color: "#fff", textShadow: "0 4px 0 #000", textAlign: "right" } : { position: "absolute", bottom: 56, left: 640 - 330, fontFamily, fontSize: 46, color: "#fff", textShadow: "0 4px 0 #000" }}>{dica}</div>
      {img && <Img src={staticFile(img)} style={{ position: "absolute", left: 200, top: modo === "bandeira" ? 445 : 440, width: modo === "bandeira" ? 270 : 220, rotate: "-6deg", filter: "drop-shadow(0 14px 20px rgba(0,0,0,.45))" }} />}
      <Img src={staticFile(`logo-${lang}.png`)} style={{ position: "absolute", bottom: 10, left: 14, width: 150, height: 150 }} />
    </AbsoluteFill>
  );
};
