import React from "react";
import {
  AbsoluteFill, Img, Sequence, staticFile, useCurrentFrame, useVideoConfig,
  interpolate, spring, Easing,
} from "remotion";
import { Html5Audio as Audio } from "remotion";
import { loadFont } from "@remotion/google-fonts/ArchivoBlack";

const { fontFamily } = loadFont("normal", { weights: ["400"], subsets: ["latin", "latin-ext"] });

export const AZUL = "#0B93E8";
export const AMARELO = "#FFD60A";
const VERDE = "#22C55E";

export type Cena = {
  tipo: "intro" | "nivel" | "item" | "outro";
  from: number; dur: number; audio?: string;
  nivel?: string; cor?: string; n?: number; total?: number;
  iso?: string; nome?: string; pergunta?: number; segundos?: number;
  reacao?: string | null; pre?: number; img?: string;
  // modos novos
  imgs?: string[]; grade?: [number, number]; intruso?: number; charada?: string; reacaoTexto?: string | null;
};
type Fala = { audio: string; dur: number };
export type Dados = {
  lang: "pt" | "en"; fps: number; total: number; cenas: Cena[]; leve?: boolean;
  // versão 2
  modo?: "sem-vogais" | "bandeira" | "emojis" | "diferente" | "charada";
  imagemNaPergunta?: boolean; // sem-vogais com a imagem (ex.: bandeira do jogador) visível como dica
  v2?: boolean; musica?: string | null; vozes?: [number, number][]; lembrete?: string;
  shortCta?: Fala; shortGanchos?: Fala[];
  textos: { cabecalho: string; niveis: Record<string, string>; placar: string[]; canal: string; inscrevase: string; exemplo?: string; unidade?: string };
};
export type QuizProps = { dados: Dados; vertical?: boolean; cenas?: Cena[]; semMusica?: boolean };

// ---------- música de fundo (versão 2): baixa, e abaixa ainda mais quando a narradora fala ----------
export const volumeMusica = (f: number, vozes: [number, number][]) => {
  const BASE = 0.1, FALA = 0.035, RAMPA = 8;
  let v = BASE;
  for (const [i, e] of vozes) {
    if (f >= i - RAMPA && f <= e + RAMPA) {
      const k = f < i ? (i - f) / RAMPA : f > e ? (f - e) / RAMPA : 0;
      v = Math.min(v, FALA + (BASE - FALA) * k);
    }
  }
  return v;
};
export const Musica: React.FC<{ arquivo: string; vozes: [number, number][]; total: number }> = ({ arquivo, vozes, total }) => {
  const { fps } = useVideoConfig();
  return (
    <Audio src={staticFile(`musica/${arquivo}`)} loop volume={(f) =>
      volumeMusica(f, vozes) * interpolate(f, [0, fps, total - 2 * fps, total], [0, 1, 1, 0], clamp)} />
  );
};

// converte as falas da linha do tempo original para uma lista de cenas reposicionada (Shorts)
export const vozesDasCenas = (dados: Dados, lista: Cena[]): [number, number][] => {
  if (!dados.vozes) return [];
  const out: [number, number][] = [];
  for (const c of lista) {
    const orig = dados.cenas.find((o) => o.tipo === c.tipo && o.n === c.n && o.nivel === c.nivel && o.nome === c.nome);
    if (!orig) continue;
    const d = c.from - orig.from;
    for (const [i, e] of dados.vozes) if (i >= orig.from && i < orig.from + orig.dur) out.push([i + d, e + d]);
  }
  return out;
};

const VOGAIS: Record<string, RegExp> = {
  pt: /[aeiouáàâãéêíóôõúü]/i,
  en: /[aeiou]/i,
};

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

// ---------- fundo ----------
// leve=true (vídeos novos): um único gradiente cônico, bem mais barato de renderizar que 18 camadas recortadas.
const Fundo: React.FC<{ leve?: boolean }> = ({ leve }) => {
  const frame = useCurrentFrame();
  const raios = Array.from({ length: 18 });
  if (leve) {
    return (
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 45%, #0b3a63 0%, #04182c 45%, #01060d 100%)", overflow: "hidden" }}>
        <AbsoluteFill style={{
          rotate: `${frame * 0.08}deg`, scale: "2.2", opacity: 0.09,
          background: `repeating-conic-gradient(from 0deg at 50% 50%, ${AZUL} 0deg 7deg, transparent 7deg 20deg)`,
        }} />
      </AbsoluteFill>
    );
  }
  return (
    <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 45%, #0b3a63 0%, #04182c 45%, #01060d 100%)", overflow: "hidden" }}>
      <AbsoluteFill style={{ rotate: `${frame * 0.08}deg`, scale: "2.2", opacity: 0.09 }}>
        {raios.map((_, i) => (
          <div key={i} style={{
            position: "absolute", left: "50%", top: "50%", width: 2000, height: 70,
            background: AZUL, transformOrigin: "0 50%", rotate: `${(i * 360) / raios.length}deg`,
            clipPath: "polygon(0 50%, 100% 0, 100% 100%)",
          }} />
        ))}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// ---------- topo (logo, cabeçalho, contador) ----------
const Topo: React.FC<{ dados: Dados; cena: Cena; vertical: boolean }> = ({ dados, cena, vertical }) => {
  const nivelTxt = cena.nivel ? dados.textos.niveis[cena.nivel] : "";
  return (
    <div style={{ position: "absolute", top: vertical ? 120 : 30, left: 40, right: 40, height: 130, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
      <Img src={staticFile(`logo-${dados.lang}.png`)} style={{ width: vertical ? 150 : 130, height: vertical ? 150 : 130 }} />
      {!vertical && (
        <div style={{ position: "absolute", left: 0, right: 0, textAlign: "center", fontFamily, fontSize: 68, color: AMARELO, letterSpacing: -1, textShadow: "0 6px 0 #000", pointerEvents: "none" }}>
          {dados.textos.cabecalho}
        </div>
      )}
      <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 8 }}>
        <div style={{ fontFamily, fontSize: 30, color: "#000", background: cena.cor, padding: "6px 18px", borderRadius: 999 }}>{nivelTxt}</div>
        <div style={{ fontFamily, fontSize: 44, color: "#fff" }}>{cena.n}<span style={{ color: "#7aa7c7" }}>/{cena.total}</span></div>
      </div>
    </div>
  );
};

// ---------- peças de letras ----------
// Vertical: uma palavra por linha. Horizontal: no máximo 2 linhas (nomes de 3+ palavras não estouram a tela).
export const linhasDoNome = (nome: string, vertical: boolean): string[][] => {
  const p = nome.toUpperCase().split(" ");
  if (vertical) {
    // Shorts: junta palavras curtas na mesma linha (até 10 letras), para títulos longos caberem
    const out: string[][] = [];
    for (const w of p) { const ult = out[out.length - 1]; if (ult && ult.join(" ").length + 1 + w.length <= 10) ult.push(w); else out.push([w]); }
    return out;
  }
  if (p.length < 3) return p.map((x) => [x]);
  let melhor = 1, menor = Infinity;
  for (let s = 1; s < p.length; s++) {
    const m = Math.max(p.slice(0, s).join(" ").length, p.slice(s).join(" ").length);
    if (m < menor) { menor = m; melhor = s; }
  }
  return [p.slice(0, melhor), p.slice(melhor)];
};
// índice i na linha (com espaços entre palavras) é a 1ª letra de uma palavra?
const inicioDePalavra = (linha: string[], i: number) => {
  const s = linha.join(" ");
  return i === 0 || s[i - 1] === " " || s[i - 1] === "-";
};
// modos em que só a 1ª letra de cada palavra aparece como dica
export const PISTA = new Set(["bandeira", "emojis", "charada"]);

// ---------- modos novos: emojis em fila, grade do "encontre o diferente", cartão da charada ----------
export const FilaEmojis: React.FC<{ imgs: string[]; vertical: boolean }> = ({ imgs, vertical }) => {
  const larg = vertical ? 960 : 1300, gap = 22;
  const tam = Math.min(vertical ? 200 : 190, Math.floor((larg - gap * (imgs.length - 1)) / imgs.length));
  return (
    <div style={{ display: "flex", gap, alignItems: "center" }}>
      {imgs.map((s, i) => <Img key={i} src={staticFile(s)} style={{ width: tam, height: tam, filter: "drop-shadow(0 10px 14px rgba(0,0,0,.45))" }} />)}
    </div>
  );
};
export const Grade: React.FC<{ base: string; intruso: string; grade: [number, number]; pos: number; revelado: number; vertical: boolean; cor: string }> = ({ base, intruso, grade, pos, revelado, vertical, cor }) => {
  const [cols, rows] = grade;
  const cel = Math.floor(Math.min((vertical ? 980 : 1150) / cols, (vertical ? 860 : 640) / rows));
  const pulso = revelado >= 0 ? 1 + 0.12 * Math.sin(revelado / 3) : 1;
  return (
    <div style={{ display: "grid", gridTemplateColumns: `repeat(${cols}, ${cel}px)`, gap: 0, padding: 14, borderRadius: 26, background: "rgba(255,255,255,.07)", border: `4px solid ${cor}` }}>
      {Array.from({ length: cols * rows }, (_, i) => {
        const achou = i === pos;
        return (
          <div key={i} style={{ width: cel, height: cel, display: "flex", alignItems: "center", justifyContent: "center", position: "relative", opacity: revelado >= 0 && !achou ? 0.35 : 1 }}>
            <Img src={staticFile(achou ? intruso : base)} style={{ width: cel * 0.82, height: cel * 0.82, scale: String(achou ? pulso : 1) }} />
            {achou && revelado >= 0 && <div style={{ position: "absolute", inset: 2, borderRadius: "50%", border: `8px solid ${VERDE}`, boxShadow: `0 0 30px ${VERDE}` }} />}
          </div>
        );
      })}
    </div>
  );
};
export const CartaoCharada: React.FC<{ texto: string; vertical: boolean }> = ({ texto, vertical }) => (
  <div style={{ maxWidth: vertical ? 960 : 1460, padding: vertical ? "34px 40px" : "30px 56px", borderRadius: 30, background: "#fff", boxShadow: "0 12px 0 #9fb3c8, 0 22px 40px rgba(0,0,0,.4)", fontFamily, fontSize: vertical ? (texto.length > 70 ? 54 : 62) : (texto.length > 80 ? 50 : 58), lineHeight: 1.18, color: "#0b1220", textAlign: "center" }}>
    {texto}
  </div>
);
const Relogio: React.FC<{ n: number; cor: string; style?: React.CSSProperties }> = ({ n, cor, style }) => (
  <div style={{ position: "absolute", width: 110, height: 110, borderRadius: "50%", background: "#01060d", border: `8px solid ${cor}`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily, fontSize: 64, color: "#fff", ...style }}>{n}</div>
);

// tamanho da resposta verde para caber numa linha
export const tamResposta = (nome: string, vertical: boolean) => Math.min(vertical ? 80 : 72, Math.floor((vertical ? 980 : 1600) / ((nome.length + 2) * 0.8)));
export const Pecas: React.FC<{ nome: string; lang: string; revelado: number; vertical: boolean; modo?: string }> = ({ nome, lang, revelado, vertical, modo }) => {
  const linhas = linhasDoNome(nome, vertical);
  const largura = vertical ? 980 : 1640;
  const gap = 14;
  // largura de cada linha em "peças": letras + espaços (meia peça) entre palavras
  const unidades = (l: string[]) => l.reduce((s, p) => s + p.length, 0) + (l.length - 1) * 0.5;
  const maxU = Math.max(...linhas.map(unidades));
  const maxPecas = Math.max(...linhas.map((l) => l.reduce((s, p) => s + p.length, 0) + l.length - 1));
  const tam = Math.min(vertical ? 120 : linhas.length > 1 ? 120 : 140, Math.floor((largura - gap * (maxPecas - 1)) / maxU));
  let k = 0;
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: gap * 1.6 }}>
      {linhas.map((linha, li) => (
        <div key={li} style={{ display: "flex", gap }}>
          {linha.flatMap((p, pi) => [...(pi > 0 ? [" "] : []), ...p]).map((ch, i) => {
            if (ch === " ") return <div key={i} style={{ width: tam * 0.5 }} />;
            if (ch === "-") return <div key={i} style={{ width: tam * 0.5, display: "flex", alignItems: "center", justifyContent: "center", fontFamily, fontSize: tam * 0.6, color: "#fff" }}>-</div>;
            const vogal = PISTA.has(modo ?? "") ? !inicioDePalavra(linha, i) : VOGAIS[lang].test(ch);
            const idx = k++;
            const pop = vogal ? interpolate(revelado - idx * 1.2, [0, 8], [0, 1], { ...clamp, easing: Easing.bezier(0.34, 1.56, 0.64, 1) }) : 1;
            const mostra = !vogal || revelado > idx * 1.2;
            return (
              <div key={i} style={{
                width: tam, height: tam * 1.15, borderRadius: tam * 0.16, background: vogal && mostra ? "#DCFCE7" : "#fff",
                boxShadow: `0 ${tam * 0.07}px 0 ${vogal && mostra ? VERDE : "#9fb3c8"}`,
                display: "flex", alignItems: "center", justifyContent: "center",
                fontFamily, fontSize: tam * 0.68, color: vogal ? "#15803D" : "#0b1220",
              }}>
                {vogal ? (mostra ? <span style={{ scale: String(pop) }}>{ch}</span> : <span style={{ color: "#94a3b8" }}>_</span>) : ch}
              </div>
            );
          })}
        </div>
      ))}
    </div>
  );
};

// ---------- cena de item ----------
const Item: React.FC<{ dados: Dados; cena: Cena; vertical: boolean }> = ({ dados, cena, vertical }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = cena.pergunta!;
  const pre = cena.pre ?? 0;
  const revelado = frame - pre - p;
  const entrada = spring({ frame, fps, config: { damping: 14 } });
  const flag = spring({ frame: revelado, fps, config: { damping: 11 } });
  const restante = Math.min(cena.segundos!, Math.max(0, Math.ceil((pre + p - frame) / fps)));
  const barra = interpolate(frame, [pre, pre + p], [1, 0], clamp);
  const ticks = Array.from({ length: cena.segundos! }, (_, i) => pre + i * fps);
  const img = cena.img ?? `flags/${cena.iso}.svg`;
  const pelaImagem = dados.modo === "bandeira" || !!dados.imagemNaPergunta;
  const modoNovo = dados.modo === "emojis" || dados.modo === "diferente" || dados.modo === "charada";
  const resposta = revelado >= 0 && (
    <div style={{ display: "flex", alignItems: "center", gap: 18, scale: String(flag) }}>
      {dados.modo === "charada" && <Img src={staticFile(img)} style={{ width: vertical ? 90 : 80, height: vertical ? 90 : 80 }} />}
      <div style={{ fontFamily, fontSize: tamResposta(cena.nome!, vertical), color: VERDE, textShadow: "0 5px 0 #000", whiteSpace: "nowrap" }}>{cena.nome!.toUpperCase()} ✓</div>
    </div>
  );
  const conteudoNovo = !modoNovo ? null : dados.modo === "diferente" ? (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: vertical ? 40 : 22 }}>
      <div style={{ position: "relative", scale: String(entrada) }}>
        <Grade base={cena.imgs![0]} intruso={cena.imgs![1]} grade={cena.grade!} pos={cena.intruso!} revelado={revelado} vertical={vertical} cor={cena.cor!} />
        {revelado < 0 && <Relogio n={restante} cor={cena.cor!} style={vertical ? { top: -70, right: -20 } : { top: "calc(50% - 55px)", right: -150 }} />}
      </div>
      <div style={{ height: 90, display: "flex", alignItems: "center" }}>{resposta}</div>
    </div>
  ) : (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: vertical ? 56 : 44 }}>
      <div style={{ position: "relative" }}>
        {dados.modo === "emojis" ? <FilaEmojis imgs={cena.imgs ?? [img]} vertical={vertical} /> : <CartaoCharada texto={cena.charada!} vertical={vertical} />}
        {revelado < 0 && <Relogio n={restante} cor={cena.cor!} style={vertical ? { top: -80, right: -30 } : { top: "calc(50% - 55px)", right: -150 }} />}
      </div>
      <div style={{ scale: String(entrada) }}>
        <Pecas nome={cena.nome!} lang={dados.lang} revelado={revelado} vertical={vertical} modo={dados.modo} />
      </div>
      <div style={{ height: 90, display: "flex", alignItems: "center" }}>{resposta}</div>
    </div>
  );
  return (
    <AbsoluteFill>
      <Topo dados={dados} cena={cena} vertical={vertical} />
      {vertical && (
        <div style={{ position: "absolute", top: 330, width: "100%", textAlign: "center", fontFamily, fontSize: 78, color: AMARELO, textShadow: "0 6px 0 #000" }}>
          {dados.textos.cabecalho}
        </div>
      )}
      {modoNovo && <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", paddingTop: vertical ? 200 : 110 }}>{conteudoNovo}</AbsoluteFill>}
      {!modoNovo && <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", gap: 50, flexDirection: "column", paddingTop: vertical ? 120 : 90 }}>
        <div style={{ height: vertical ? 300 : 260, display: "flex", alignItems: "center", justifyContent: "center" }}>
          {revelado < 0 && pelaImagem ? (
            <div style={{ position: "relative" }}>
              <Img src={staticFile(img)} style={{ width: vertical ? 420 : 380, filter: "drop-shadow(0 12px 18px rgba(0,0,0,.5))" }} />
              <div style={{ position: "absolute", right: vertical ? -40 : -150, top: vertical ? -40 : "calc(50% - 55px)", width: 110, height: 110, borderRadius: "50%", background: "#01060d", border: `8px solid ${cena.cor}`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily, fontSize: 64, color: "#fff" }}>{restante}</div>
            </div>
          ) : revelado < 0 ? (
            <div style={{
              width: vertical ? 260 : 230, height: vertical ? 260 : 230, borderRadius: "50%", border: `10px solid ${cena.cor}`,
              display: "flex", alignItems: "center", justifyContent: "center", fontFamily, fontSize: 140, color: "#fff",
              scale: String(1 + 0.04 * Math.sin(frame / 4)),
            }}>{restante}</div>
          ) : (
            <Img src={staticFile(img)} style={{ width: pelaImagem ? (vertical ? 420 : 380) : (vertical ? 320 : 280), scale: String(pelaImagem ? 1 : flag), filter: "drop-shadow(0 12px 18px rgba(0,0,0,.5))" }} />
          )}
        </div>
        <div style={{ scale: String(entrada) }}>
          <Pecas nome={cena.nome!} lang={dados.lang} revelado={revelado} vertical={vertical} modo={dados.modo} />
        </div>
        <div style={{ height: 90, display: "flex", alignItems: "center" }}>
          {revelado >= 0 && (
            <div style={{ fontFamily, fontSize: tamResposta(cena.nome!, vertical), color: VERDE, textShadow: "0 5px 0 #000", scale: String(flag), whiteSpace: "nowrap", textAlign: "center" }}>
              {cena.nome!.toUpperCase()} ✓
            </div>
          )}
        </div>
      </AbsoluteFill>}
      {/* barra do tempo */}
      <div style={{ position: "absolute", bottom: vertical ? 260 : 50, left: vertical ? 90 : 160, right: vertical ? 90 : 160, height: 26, borderRadius: 13, background: "rgba(255,255,255,.12)" }}>
        <div style={{ width: `${(revelado >= 0 ? 1 : barra) * 100}%`, height: "100%", borderRadius: 13, background: revelado >= 0 ? VERDE : cena.cor }} />
      </div>
      {ticks.map((t) => (
        <Sequence key={t} from={t} durationInFrames={10} layout="none"><Audio src={staticFile("sfx/tick.wav")} volume={0.7} /></Sequence>
      ))}
      {cena.reacao && <Audio src={staticFile(cena.reacao)} />}
      {dados.v2 && !vertical && dados.lembrete && (
        <div style={{ position: "absolute", bottom: 8, left: 160, fontFamily, fontSize: 28, color: "#cfe3f5", opacity: 0.85 }}>{dados.lembrete}</div>
      )}
      <Sequence from={pre + p} layout="none">
        <Audio src={staticFile("sfx/ding.wav")} volume={0.6} />
        <Sequence from={4} layout="none"><Audio src={staticFile(cena.audio!)} /></Sequence>
      </Sequence>
    </AbsoluteFill>
  );
};

// ---------- cena de nível ----------
const Nivel: React.FC<{ dados: Dados; cena: Cena; vertical: boolean }> = ({ dados, cena, vertical }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame, fps, config: { damping: 10 } });
  return (
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", flexDirection: "column", gap: 20 }}>
      <Img src={staticFile(`logo-${dados.lang}.png`)} style={{ width: 220, height: 220, opacity: s }} />
      <div style={{ fontFamily, fontSize: vertical ? 70 : 60, color: "#fff", opacity: s }}>{dados.lang === "pt" ? "NÍVEL" : "LEVEL"}</div>
      <div style={{ fontFamily, fontSize: vertical ? 150 : 190, color: cena.cor, scale: String(s), textShadow: "0 10px 0 #000", rotate: "-4deg" }}>
        {dados.textos.niveis[cena.nivel!]}
      </div>
      <Audio src={staticFile("sfx/whoosh.wav")} volume={0.8} />
      <Sequence from={6} layout="none"><Audio src={staticFile("sfx/nivel.wav")} volume={0.6} /></Sequence>
      <Sequence from={10} layout="none"><Audio src={staticFile(cena.audio!)} /></Sequence>
    </AbsoluteFill>
  );
};

// ---------- abertura ----------
const Intro: React.FC<{ dados: Dados; cena: Cena; vertical: boolean }> = ({ dados, cena, vertical }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame, fps, config: { damping: 12 } });
  const exemplo = dados.textos.exemplo ?? (dados.lang === "pt" ? "Brasil" : "Brazil");
  const totalItens = dados.cenas.filter((c) => c.tipo === "item").length;
  return (
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", flexDirection: "column", gap: 40 }}>
      <Img src={staticFile(`logo-${dados.lang}.png`)} style={{ width: 230, height: 230, scale: String(s) }} />
      <div style={{ fontFamily, fontSize: vertical ? 90 : 100, color: AMARELO, textShadow: "0 8px 0 #000", textAlign: "center", lineHeight: 1 }}>
        {dados.textos.cabecalho}
      </div>
      {dados.modo !== "diferente" && <Pecas nome={exemplo} lang={dados.lang} revelado={frame - 3 * fps} vertical={vertical} modo={dados.modo} />}
      <div style={{ fontFamily, fontSize: 48, color: "#fff", opacity: interpolate(frame, [20, 40], [0, 1], clamp) }}>
        {totalItens} {dados.textos.unidade ?? (dados.lang === "pt" ? "PAÍSES" : "COUNTRIES")} • <span style={{ color: "#22C55E" }}>{dados.textos.niveis.facil}</span> → <span style={{ color: "#EF4444" }}>{dados.textos.niveis.impossivel}</span>
      </div>
      <Audio src={staticFile(cena.audio!)} />
    </AbsoluteFill>
  );
};

// ---------- encerramento ----------
const Outro: React.FC<{ dados: Dados; cena: Cena; vertical: boolean }> = ({ dados, cena }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cores = [VERDE, AMARELO, "#F97316", "#EF4444"];
  return (
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", flexDirection: "column", gap: 26 }}>
      <Img src={staticFile(`logo-${dados.lang}.png`)} style={{ width: 200, height: 200 }} />
      {dados.textos.placar.map((t, i) => {
        const s = spring({ frame: frame - i * 20, fps, config: { damping: 13 } });
        return (
          <div key={i} style={{ fontFamily, fontSize: 56, color: "#000", background: cores[i], padding: "10px 36px", borderRadius: 18, scale: String(s), minWidth: 760, textAlign: "center" }}>{t}</div>
        );
      })}
      <div style={{
        marginTop: 20, fontFamily, fontSize: 58, color: "#fff", background: "#E11D2A", padding: "16px 50px", borderRadius: 16,
        scale: String(spring({ frame: frame - 100, fps, config: { damping: 9 } }) * (1 + 0.04 * Math.sin(frame / 5))),
      }}>▶ {dados.textos.inscrevase}</div>
      <Audio src={staticFile(cena.audio!)} />
    </AbsoluteFill>
  );
};

// ---------- composição ----------
export const Quiz: React.FC<QuizProps> = ({ dados, vertical = false, cenas, semMusica }) => {
  const lista = cenas ?? dados.cenas;
  return (
    <AbsoluteFill style={{ fontFamily }}>
      {dados.v2 && dados.musica && !semMusica && <Musica arquivo={dados.musica} vozes={dados.vozes ?? []} total={dados.total} />}
      <Fundo leve={dados.leve} />
      {lista.map((c, i) => {
        const C = c.tipo === "item" ? Item : c.tipo === "nivel" ? Nivel : c.tipo === "intro" ? Intro : Outro;
        return (
          <Sequence key={i} from={c.from} durationInFrames={c.dur} name={`${c.tipo} ${c.nome ?? c.nivel ?? ""}`}>
            <C dados={dados} cena={c} vertical={vertical} />
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
};
