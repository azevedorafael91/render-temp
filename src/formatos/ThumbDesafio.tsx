// Miniaturas "desafio gigante" para o teste A/B (hipótese thumb-desafio-gigante em pesquisa/experimentos.json).
// Regra: o desafio em si ocupa o quadro, uma manchete curta, nada nos cantos (sem selo, sem logo, sem mascote).
// Config em src/data/thumbs-desafio.json (composições DG-<id>-<variação>).
import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { loadFont } from "@remotion/google-fonts/LuckiestGuy";
import contornosJson from "../data/contornos.json";
import mapasJson from "../data/mapas-thumb.json";

const { fontFamily: titulo } = loadFont("normal", { weights: ["400"], subsets: ["latin", "latin-ext"] });

export type ThumbDesafioProps =
  | { tipo: "cena"; imagem: string; manchete: string[]; posX: number[]; posY?: string }
  | { tipo: "jogador"; bandeira: string; clubes: string[]; foto: string; manchete: string[] }
  | { tipo: "naodiga"; manchete: string[]; emoji: string; cor: string; cor2: string }
  | { tipo: "grade"; manchete: string; alvo?: string; bandeiras?: boolean; cols: number; emojis: string[]; cor: string; cor2: string }
  | { tipo: "prefere"; manchete: string; a: { emoji: string; texto: string[]; cor: string; cor2: string }; b: { emoji: string; texto: string[]; cor: string; cor2: string } }
  | { tipo: "fatofake"; pergunta: string[]; emoji: string; cor: string; cor2: string }
  | { tipo: "alternativas"; manchete: string[]; bandeira: string; opcoes: string[]; mascote?: string; cor: string; cor2: string }
  // charada escrita no quadro + emoji pensativo + resposta sem vogais (referência: Detona Quiz "O que é, o que é?", 2,1M)
  | { tipo: "charada"; faixa: string; charada: string[]; emoji: string; resposta: string }
  // pergunta na faixa + imagem à esquerda + 3 alternativas à direita (referência: Universo Quiz / Quiz de conhecimentos)
  | { tipo: "quiz"; faixa: string; emoji: string; opcoes: string[]; corFaixa: string; cor: string; cor2: string }
  // emoji + emoji = ? com a pergunta na faixa (referência: Universo Quiz "Adivinhe 30 COMIDAS pelos EMOJIS", 8,1M; Detona Quiz 8,8M)
  // resposta opcional: caixas com as vogais vazias embaixo (molde de letras, vencedor dos nossos A/B)
  | { tipo: "soma"; faixa: string; emojis: string[]; corFaixa: string; corTexto?: string; cor: string; cor2: string; resposta?: string }
  // vários desafios emoji+emoji em grade (referência: grades "ADIVINHE + número" de bandeiras/logos, Quiz Blitz 14,1M)
  | { tipo: "pares"; faixa: string; pares: string[][]; cols: number; corFaixa: string; cor: string; cor2: string }
  // --- modelos de 26/12/2026 (pesquisa/analises/2026-12-26-concorrentes-az-ordem-contorno-comida.md) ---
  // itens grandes em cima de caixas numeradas para ordenar
  | { tipo: "ordem"; faixa: string; itens: string[]; casas: string[]; cor: string; cor2: string }
  // dois lados com OU no meio
  | { tipo: "versus"; faixa: string; a: { emoji: string; nome: string; cor: string }; b: { emoji: string; nome: string; cor: string } }
  // três cartões brancos com imagem gigante e letra A/B/C
  | { tipo: "cartoes"; faixa: string; itens: { emoji: string; nome: string }[]; cor: string; cor2: string }
  // contorno do país com "?" dentro; com bandeiras = alternativas à direita (referência: Kiddopedia, Forceman)
  | { tipo: "contorno"; faixa: string; iso: string; bandeiras?: string[]; pos?: [number, number]; corPais: string; cor: string; cor2: string }
  // vários contornos em grade
  | { tipo: "contornos"; faixa: string; isos: string[]; cols: number; cor: string; cor2: string }
  // palavras com caixas de letras ("_" = vogal escondida): 1 palavra gigante + imagem, ou várias empilhadas
  | { tipo: "letras"; faixa: string; palavras: { txt: string; emoji: string }[]; cor: string; cor2: string }
  // faixa + grade de imagens
  | { tipo: "gradefaixa"; faixa: string; cols: number; emojis: string[]; cor: string; cor2: string }
  // letra gigante (A a Z)
  | { tipo: "letra"; faixa: string; letra: string; emoji: string; cor: string; cor2: string }
  // "A até Z" gigante com a bola no meio
  | { tipo: "az"; faixa: string; cor: string; cor2: string }
  // --- padrão dos concorrentes (26/12, 2ª rodada): fundo partido na diagonal, imagem 3D com contorno branco, palavra-chave amarela e seta vermelha.
  // Na faixa, o trecho entre *asteriscos* fica amarelo. Imagens em public/thumbs3d (Google Flow, personagens fictícios).
  | { tipo: "k-letra"; faixa: string; letra: string; img: string; w: number; x: number; y: number; bloco?: boolean; seta: Seta }
  | { tipo: "k-escudo"; faixa: string; letra: string }
  | { tipo: "k-az"; faixa: string; img: string }
  | { tipo: "k-versus"; faixa: string; a: string; b: string; na: string; nb: string }
  | { tipo: "k-ordem"; faixa: string; itens: string[]; casas: string[] }
  | { tipo: "k-cartoes"; faixa: string; itens: string[] }
  | { tipo: "k-mapa"; faixa: string; pais: "IT" | "IN"; bandeiras: string[] }
  | { tipo: "k-pais"; faixa: string; iso: string }
  | { tipo: "k-palavra"; faixa: string; txt: string; img: string }
  | { tipo: "k-palavras"; faixa: string; palavras: { txt: string; img: string }[] }
  | { tipo: "k-grade"; faixa: string; itens: string[]; cols: number; paises?: boolean }
  // --- matemática (050, pesquisa/analises/2026-12-30-concorrentes-matematica.md). Contas em partes: números, "+", "-", "x", "/", "=".
  // conta gigante + A/B/C embaixo (Quiz Blitz 1,6 mi; Pipoca Quiz 130 mil)
  | { tipo: "k-conta"; faixa: string; partes: string[]; opcoes: string[]; cor: string; cor2: string }
  // lousa à esquerda + A/B/C à direita (Flecha Quiz 662 mil)
  | { tipo: "k-lousa"; faixa: string; partes: string[]; opcoes: string[]; cor: string; cor2: string }
  // conta com figuras: 1ª linha dá a dica, 2ª é a pergunta
  | { tipo: "k-frutas"; faixa: string; img: string; soma: string; cor: string; cor2: string };
type Seta = { x: number; y: number; w: number; rot?: number };

const FORMAS = contornosJson as unknown as Record<string, { d: string; bbox: number[] }>;
const Pais: React.FC<{ iso: string; w: number; h: number; cor: string; borda?: number }> = ({ iso, w, h, cor, borda = 10 }) => {
  const { d, bbox: [x0, y0, x1, y1] } = FORMAS[iso];
  const m = 12, esc = Math.min(w / (x1 - x0 + m * 2), h / (y1 - y0 + m * 2));
  return (
    <svg viewBox={`${x0 - m} ${y0 - m} ${x1 - x0 + m * 2} ${y1 - y0 + m * 2}`} style={{ width: (x1 - x0 + m * 2) * esc, height: (y1 - y0 + m * 2) * esc, filter: "drop-shadow(0 12px 0 rgba(0,0,0,.4))" }}>
      <path d={d} fill="#fff" stroke="#fff" strokeWidth={borda * 2 / esc} strokeLinejoin="round" />
      <path d={d} fill={cor} stroke={cor} strokeWidth={1} />
    </svg>
  );
};
const Fundo: React.FC<{ cor: string; cor2: string; faixa: string; corFaixa?: string; children: React.ReactNode }> = ({ cor, cor2, faixa, corFaixa = "#E11D2E", children }) => (
  <AbsoluteFill style={{ background: `radial-gradient(circle at 50% 60%, ${cor2} 0%, ${cor} 80%)`, overflow: "hidden" }}>
    <AbsoluteFill style={{ background: "repeating-conic-gradient(from 0deg at 50% 60%, rgba(255,255,255,.1) 0deg 9deg, transparent 9deg 22deg)" }} />
    {children}
    <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 150, background: corFaixa, borderBottom: "10px solid #111", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: titulo,
      fontSize: Math.min(132, 2150 / faixa.length), color: "#fff", ...contorno(13), textShadow: "0 8px 0 rgba(0,0,0,.45)", paddingTop: 18, whiteSpace: "nowrap" }}>{faixa}</div>
  </AbsoluteFill>
);
const Caixas: React.FC<{ txt: string; tam: number }> = ({ txt, tam }) => (
  <div style={{ display: "flex", gap: tam * 0.07 }}>
    {[...txt].map((l, i) => (
      <div key={i} style={{ width: tam * 0.86, height: tam, borderRadius: tam * 0.14, background: l === "_" ? "#FFD60A" : "#fff", border: `${Math.max(6, tam * 0.045)}px solid #111`, boxSizing: "border-box", boxShadow: `0 ${tam * 0.06}px 0 rgba(0,0,0,.45)`,
        display: "flex", alignItems: "center", justifyContent: "center", fontFamily: titulo, fontSize: tam * 0.84, color: l === "_" ? "#E11D2E" : "#111", paddingTop: tam * 0.12, lineHeight: 1 }}>{l === "_" ? "?" : l}</div>
    ))}
  </div>
);
const sombra = "drop-shadow(0 14px 0 rgba(0,0,0,.35))";

const Mais: React.FC<{ tam: number }> = ({ tam }) => (
  <svg viewBox="0 0 100 100" style={{ width: tam, height: tam, flexShrink: 0, filter: "drop-shadow(0 8px 0 rgba(0,0,0,.4))" }}>
    <path d="M50 12 V88 M12 50 H88" stroke="#111" strokeWidth="34" strokeLinecap="round" />
    <path d="M50 12 V88 M12 50 H88" stroke="#E11D2E" strokeWidth="22" strokeLinecap="round" />
  </svg>
);

const contorno = (px: number): React.CSSProperties => ({ WebkitTextStroke: `${px}px #111`, paintOrder: "stroke fill" });
const CORES = ["#3B82F6", "#F59E0B", "#10B981", "#EC4899"];

const Manchete: React.FC<{ linhas: string[]; tam: number; estilo?: React.CSSProperties }> = ({ linhas, tam, estilo }) => (
  <div style={{ fontFamily: titulo, fontSize: tam, lineHeight: 0.92, textShadow: "0 9px 0 rgba(0,0,0,.5)", ...contorno(Math.round(tam / 9)), ...estilo }}>
    {linhas.map((l, i) => <div key={i} style={{ color: i === linhas.length - 1 ? "#FFD60A" : "#fff", whiteSpace: "nowrap" }}>{l}</div>)}
  </div>
);

const MAPAS = mapasJson as Record<string, { alvo: string; outros: string }>;
// contorno branco em volta do recorte + sombra
const branco = (px: number) => [[1, 0], [-1, 0], [0, 1], [0, -1], [0.7, 0.7], [-0.7, 0.7], [0.7, -0.7], [-0.7, -0.7]].map(([x, y]) => `drop-shadow(${x * px * 0.6}px ${y * px * 0.6}px 0 #fff)`).join(" ") + " drop-shadow(0 10px 10px rgba(0,0,0,.5))";
const F3: React.FC<{ n: string; s?: React.CSSProperties; px?: number }> = ({ n, s, px = 5 }) => <Img src={staticFile(`thumbs3d/${n}.png`)} style={{ objectFit: "contain", filter: branco(px), ...s }} />;
const Raios: React.FC<{ cor: string; cor2: string; cx: number; clip?: string }> = ({ cor, cor2, cx, clip }) => (
  <AbsoluteFill style={{ clipPath: clip, background: `repeating-conic-gradient(from 0deg at ${cx}% 60%, ${cor} 0deg 8deg, ${cor2} 8deg 16deg)` }}>
    <AbsoluteFill style={{ background: `radial-gradient(circle at ${cx}% 60%, rgba(255,255,255,.35) 0%, transparent 45%)` }} />
  </AbsoluteFill>
);
const AMARELO = { cor: "#FFC400", cor2: "#FFB000" }, AZUL = { cor: "#0A6CF0", cor2: "#0557D0" };
const FaixaK: React.FC<{ t: string }> = ({ t }) => {
  const n = t.replace(/\*/g, "").length;
  return (
    <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 156, background: "#F00000", boxShadow: "0 8px 14px rgba(0,0,0,.45)", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: titulo, fontSize: Math.min(150, 2280 / n), color: "#fff", ...contorno(16), textShadow: "0 7px 0 #111", paddingTop: 20, boxSizing: "border-box", whiteSpace: "pre" }}>
      {t.split("*").map((x, i) => <span key={i} style={{ color: i % 2 ? "#FFE600" : "#fff" }}>{x}</span>)}
    </div>
  );
};
const SetaK: React.FC<Seta> = ({ x, y, w, rot = 0 }) => (
  <svg viewBox="0 0 220 150" style={{ position: "absolute", left: x, top: y, width: w, rotate: `${rot}deg`, overflow: "visible", filter: "drop-shadow(0 8px 6px rgba(0,0,0,.45))" }}>
    <path d="M8 30 C 30 105, 85 128, 142 100 L 148 128 L 212 62 L 122 34 L 129 62 C 92 82, 52 70, 34 20 Z" fill="#F00000" stroke="#fff" strokeWidth="11" strokeLinejoin="round" paintOrder="stroke" />
  </svg>
);
// fundo amarelo à esquerda e azul à direita, com divisória branca inclinada; meio = posição da divisória (px, no centro)
const Partido: React.FC<{ faixa: string; meio?: number; children: React.ReactNode; esq?: typeof AZUL; dir?: typeof AZUL }> = ({ faixa, meio = 610, children, esq = AMARELO, dir = AZUL }) => (
  <AbsoluteFill style={{ overflow: "hidden" }}>
    <Raios {...dir} cx={76} />
    <Raios {...esq} cx={24} clip={`polygon(0 0, ${meio - 60}px 0, ${meio + 60}px 720px, 0 720px)`} />
    <svg viewBox="0 0 1280 720" style={{ position: "absolute", inset: 0 }}><path d={`M${meio - 60} 0 L${meio + 60} 720`} stroke="#fff" strokeWidth="14" /></svg>
    {children}
    <FaixaK t={faixa} />
  </AbsoluteFill>
);
const CaixasK: React.FC<{ txt: string; tam: number }> = ({ txt, tam }) => (
  <div style={{ display: "flex", gap: tam * 0.06 }}>
    {[...txt].map((l, i) => (
      <div key={i} style={{ width: tam * 0.84, height: tam, borderRadius: tam * 0.13, background: l === "_" ? "#F00000" : "#fff", border: l === "_" ? `${tam * 0.045}px solid #fff` : 0, boxSizing: "border-box", boxShadow: "0 9px 12px rgba(0,0,0,.45)",
        display: "flex", alignItems: "center", justifyContent: "center", fontFamily: titulo, fontSize: tam * 0.88, color: l === "_" ? "#FFE600" : "#111", paddingTop: tam * 0.13, lineHeight: 1 }}>{l === "_" ? "?" : l}</div>
    ))}
  </div>
);
const LetraK: React.FC<{ l: string; tam: number; s?: React.CSSProperties }> = ({ l, tam, s }) => (
  <div style={{ position: "absolute", textAlign: "center", fontFamily: titulo, fontSize: tam, lineHeight: 1, color: "#fff", ...contorno(26), textShadow: "12px 14px 0 #111", paddingTop: tam * 0.08, ...s }}>{l}</div>
);

const Op: React.FC<{ o: string; tam: number; cor?: string }> = ({ o, tam, cor = "#FFE600" }) => {
  const d = ({ "+": "M50 16 V84 M16 50 H84", "-": "M16 50 H84", x: "M24 24 L76 76 M76 24 L24 76", "=": "M16 34 H84 M16 68 H84", "/": "M14 50 H86 M50 18 V19 M50 81 V82" } as Record<string, string>)[o];
  return (
    <svg viewBox="0 0 100 100" style={{ width: tam, height: tam, flexShrink: 0, overflow: "visible", filter: "drop-shadow(0 9px 0 rgba(0,0,0,.4))" }}>
      <path d={d} stroke="#111" strokeWidth={o === "=" ? 32 : 36} strokeLinecap="round" fill="none" />
      <path d={d} stroke={cor} strokeWidth={o === "=" ? 19 : 22} strokeLinecap="round" fill="none" />
    </svg>
  );
};
const Conta: React.FC<{ partes: string[]; tam: number; gap?: number }> = ({ partes, tam, gap = tam * 0.06 }) => (
  <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap }}>
    {partes.map((x, i) => /^[-+x/=]$/.test(x) ? <Op key={i} o={x} tam={tam * 0.5} />
      : <span key={i} style={{ fontFamily: titulo, fontSize: tam, lineHeight: 0.8, color: "#fff", paddingTop: tam * 0.13, ...contorno(Math.round(tam / 11)), textShadow: "0 12px 0 rgba(0,0,0,.45)" }}>{x}</span>)}
  </div>
);
const Opcao: React.FC<{ l: string; t: string; w: number; h: number }> = ({ l, t, w, h }) => (
  <div style={{ width: w, height: h, boxSizing: "border-box", borderRadius: h / 2, background: "#fff", border: "8px solid #111", boxShadow: "0 10px 0 rgba(0,0,0,.4)", display: "flex", alignItems: "center", paddingLeft: 10 }}>
    <div style={{ width: h - 36, height: h - 36, borderRadius: "50%", background: "#F00000", color: "#fff", fontFamily: titulo, fontSize: h * 0.56, display: "flex", alignItems: "center", justifyContent: "center", paddingTop: h * 0.07, boxSizing: "border-box", flexShrink: 0 }}>{l}</div>
    <span style={{ flex: 1, textAlign: "center", fontFamily: titulo, fontSize: h * 0.76, color: "#111", paddingTop: h * 0.1, paddingRight: 14 }}>{t}</span>
  </div>
);

export const ThumbDesafio: React.FC<ThumbDesafioProps> = (p) => {
  if (p.tipo === "k-conta") return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <Raios cor={p.cor} cor2={p.cor2} cx={50} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 160, height: 370, display: "flex", alignItems: "center", justifyContent: "center" }}><Conta partes={p.partes} tam={Math.min(350, 1230 / p.partes.reduce((s, x) => s + (/^[-+x/=]$/.test(x) ? 0.56 : x.length * 0.6), 0))} /></div>
      <div style={{ position: "absolute", left: 36, right: 36, top: 540, display: "flex", justifyContent: "space-between" }}>{p.opcoes.map((o, i) => <Opcao key={i} l={"ABC"[i]} t={o} w={388} h={142} />)}</div>
      <FaixaK t={p.faixa} />
    </AbsoluteFill>
  );
  if (p.tipo === "k-lousa") return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <Raios cor={p.cor} cor2={p.cor2} cx={50} />
      <div style={{ position: "absolute", left: 34, top: 196, width: 740, height: 484, boxSizing: "border-box", borderRadius: 26, background: "linear-gradient(160deg,#1c7a4c,#0f5533)", border: "26px solid #a8642a", outline: "8px solid #111", boxShadow: "0 16px 0 8px rgba(0,0,0,.35)", display: "flex", alignItems: "center", justifyContent: "center" }}><Conta partes={p.partes} tam={236} /></div>
      <div style={{ position: "absolute", left: 822, top: 192, display: "flex", flexDirection: "column", gap: 24 }}>{p.opcoes.map((o, i) => <Opcao key={i} l={"ABC"[i]} t={o} w={424} h={148} />)}</div>
      <FaixaK t={p.faixa} />
    </AbsoluteFill>
  );
  if (p.tipo === "k-frutas") return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <Raios cor={p.cor} cor2={p.cor2} cx={50} />
      {["+", "x"].map((o, i) => (
        <div key={o} style={{ position: "absolute", left: 0, right: 0, top: 172 + i * 268, height: 268, display: "flex", alignItems: "center", justifyContent: "center", gap: 26 }}>
          <F3 n={p.img} px={7} s={{ width: 250, height: 238 }} /><Op o={o} tam={130} /><F3 n={p.img} px={7} s={{ width: 250, height: 238 }} /><Op o="=" tam={130} />
          <div style={{ width: 300, display: "flex", justifyContent: "center", fontFamily: titulo, fontSize: 270, lineHeight: 0.8, paddingTop: 34, color: i ? "#FFE600" : "#fff", ...contorno(24), textShadow: "0 12px 0 rgba(0,0,0,.45)" }}>{i ? "?" : p.soma}</div>
        </div>
      ))}
      <FaixaK t={p.faixa} />
    </AbsoluteFill>
  );
  if (p.tipo === "k-letra") return (
    <Partido faixa={p.faixa} meio={640}>
      <F3 n={p.img} px={6} s={{ position: "absolute", left: p.x, top: p.y, width: p.w }} />
      <LetraK l={p.letra} tam={580} s={{ left: 720, width: 540, top: 128 }} />
      <SetaK {...p.seta} />
    </Partido>
  );
  if (p.tipo === "k-escudo") return (
    <Partido faixa={p.faixa} meio={700} esq={AZUL} dir={AMARELO}>
      <svg viewBox="0 0 400 440" style={{ position: "absolute", left: 90, top: 182, height: 520, overflow: "visible", filter: "drop-shadow(0 12px 12px rgba(0,0,0,.5))" }}>
        <defs><clipPath id="esc"><path d="M200 8 C140 40 80 48 16 40 V230 C16 330 110 392 200 432 C290 392 384 330 384 230 V40 C320 48 260 40 200 8 Z" /></clipPath></defs>
        <g clipPath="url(#esc)"><rect width="400" height="440" fill="#F00000" /><rect x="200" width="200" height="440" fill="#B80000" /></g>
        <path d="M200 8 C140 40 80 48 16 40 V230 C16 330 110 392 200 432 C290 392 384 330 384 230 V40 C320 48 260 40 200 8 Z" fill="none" stroke="#fff" strokeWidth="20" strokeLinejoin="round" />
        <text x="200" y="335" textAnchor="middle" fontFamily={titulo} fontSize="340" fill="#FFE600" stroke="#111" strokeWidth="24" paintOrder="stroke" strokeLinejoin="round">?</text>
      </svg>
      <div style={{ position: "absolute", left: 800, top: 226, width: 420, height: 440, borderRadius: 50, border: "14px solid #fff", boxSizing: "border-box", boxShadow: "0 14px 16px rgba(0,0,0,.5)", background: "repeating-linear-gradient(90deg, #2E9E3A 0 56px, #23862F 56px 112px)" }} />
      <LetraK l={p.letra} tam={390} s={{ left: 800, width: 420, top: 244 }} />
      <SetaK x={520} y={300} w={320} rot={-8} />
    </Partido>
  );
  if (p.tipo === "k-az") return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <Raios {...AMARELO} cx={50} />
      <LetraK l="A" tam={560} s={{ left: -24, width: 480, top: 142 }} />
      <LetraK l="Z" tam={560} s={{ left: 838, width: 440, top: 142 }} />
      <F3 n={p.img} px={6} s={{ position: "absolute", left: 412, top: 172, width: 480 }} />
      <FaixaK t={p.faixa} />
    </AbsoluteFill>
  );
  if (p.tipo === "k-versus") return (
    <Partido faixa={p.faixa} meio={640}>
      <F3 n={p.a} s={{ position: "absolute", left: 40, top: 178, width: 500, height: 530 }} />
      <F3 n={p.b} s={{ position: "absolute", right: 40, top: 178, width: 500, height: 530 }} />
      <LetraK l="?" tam={400} s={{ left: 500, width: 280, top: 205, color: "#FFE600" }} />
    </Partido>
  );
  if (p.tipo === "k-ordem") return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <Raios {...AZUL} cx={50} />
      <div style={{ position: "absolute", top: 172, left: 10, right: 10, display: "flex" }}>
        {p.itens.map((e, i) => (
          <div key={i} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center" }}>
            <F3 n={e} s={{ width: 400, height: 345, marginBottom: 22 }} />
            <div style={{ width: 190, height: 168, marginTop: -6, borderRadius: 30, background: p.casas[i] === "?" ? "#F00000" : "#fff", border: "10px solid #fff", boxShadow: "0 10px 12px rgba(0,0,0,.5)", boxSizing: "border-box", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: titulo, fontSize: 150, lineHeight: 1, paddingTop: 22, color: p.casas[i] === "?" ? "#FFE600" : "#111" }}>{p.casas[i]}</div>
          </div>
        ))}
      </div>
      <FaixaK t={p.faixa} />
    </AbsoluteFill>
  );
  if (p.tipo === "k-cartoes") return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      {p.itens.map((e, i) => (
        <div key={i} style={{ position: "absolute", top: 0, bottom: 0, left: i * 427, width: 427, overflow: "hidden", borderLeft: i ? "10px solid #fff" : 0, boxSizing: "border-box" }}>
          <Raios {...[AMARELO, AZUL, { cor: "#22B33A", cor2: "#18992E" }][i]} cx={50} />
          <F3 n={e} s={{ position: "absolute", left: 14, right: 14, top: 172, width: 390, height: 410 }} />
          <div style={{ position: "absolute", left: "50%", translate: "-50% 0", bottom: 12, width: 150, height: 150, borderRadius: "50%", background: "#F00000", border: "10px solid #fff", boxSizing: "border-box", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: titulo, fontSize: 110, color: "#fff", paddingTop: 14, boxShadow: "0 8px 10px rgba(0,0,0,.5)" }}>{"ABC"[i]}</div>
        </div>
      ))}
      <FaixaK t={p.faixa} />
    </AbsoluteFill>
  );
  if (p.tipo === "k-mapa") return (
    <AbsoluteFill style={{ background: "#7FD3F7", overflow: "hidden" }}>
      <svg viewBox="0 0 1280 570" style={{ position: "absolute", top: 150, left: 0, width: 1280 }}>
        <path d={MAPAS[p.pais].outros} fill="#FFF6DC" stroke="#8a8a8a" strokeWidth="2.5" />
        <path d={MAPAS[p.pais].alvo} fill="#F00000" stroke="#fff" strokeWidth="14" strokeLinejoin="round" paintOrder="stroke" style={{ filter: "drop-shadow(0 10px 8px rgba(0,0,0,.45))" }} />
      </svg>
      <LetraK l="?" tam={520} s={{ left: 580, width: 330, top: 166, color: "#FFE600" }} />
      <div style={{ position: "absolute", right: 24, top: 178, display: "flex", flexDirection: "column", gap: 16 }}>
        {p.bandeiras.map((b) => <Img key={b} src={staticFile(`flags-hd/${b}.svg`)} style={{ width: 300, height: 164, objectFit: "cover", border: "8px solid #fff", borderRadius: 14, boxSizing: "border-box", boxShadow: "0 8px 12px rgba(0,0,0,.5)" }} />)}
      </div>
      <FaixaK t={p.faixa} />
    </AbsoluteFill>
  );
  if (p.tipo === "k-pais") return (
    <Partido faixa={p.faixa} meio={830}>
      <div style={{ position: "absolute", left: 20, top: 166, width: 800, height: 545, display: "flex", alignItems: "center", justifyContent: "center" }}><Pais iso={p.iso} w={780} h={530} cor="#F00000" borda={11} /></div>
      <LetraK l="?" tam={540} s={{ left: 860, width: 400, top: 158, color: "#FFE600" }} />
    </Partido>
  );
  if (p.tipo === "k-palavra") return (
    <Partido faixa={p.faixa} meio={640}>
      <div style={{ position: "absolute", top: 180, left: 0, right: 0, display: "flex", justifyContent: "center" }}><CaixasK txt={p.txt} tam={Math.min(250, 1230 / (p.txt.length * 0.9))} /></div>
      <F3 n={p.img} s={{ position: "absolute", left: 390, top: 225, width: 340, height: 690, rotate: "-90deg" }} />
      <SetaK x={960} y={470} w={290} rot={-55} />
    </Partido>
  );
  if (p.tipo === "k-palavras") {
    const h = 548 / p.palavras.length;
    return (
      <Partido faixa={p.faixa} meio={330}>
        {p.palavras.map((x, i) => (
          <div key={i} style={{ position: "absolute", top: 166 + i * h, left: 24, height: h, display: "flex", alignItems: "center", gap: 34 }}>
            <F3 n={x.img} px={4} s={{ width: 250, height: h - 14 }} /><CaixasK txt={x.txt} tam={Math.min(h - 26, 940 / (x.txt.length * 0.9))} />
          </div>
        ))}
      </Partido>
    );
  }
  if (p.tipo === "k-grade") {
    const rows = Math.ceil(p.itens.length / p.cols), cw = 1280 / p.cols, ch = 564 / rows;
    return (
      <AbsoluteFill style={{ background: "#fff", overflow: "hidden" }}>
        {p.itens.map((e, i) => {
          const c = i % p.cols, r = Math.floor(i / p.cols);
          return (
            <div key={i} style={{ position: "absolute", left: c * cw + 4, top: 156 + r * ch + 4, width: cw - 8, height: ch - 8, overflow: "hidden" }}>
              <Raios {...((c + r) % 2 ? AZUL : AMARELO)} cx={50} />
              {p.paises ? <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center" }}><Pais iso={e} w={cw - 40} h={ch - 34} cor="#F00000" borda={7} /></div>
                : <F3 n={e} px={4} s={{ position: "absolute", left: 14, top: 12, width: cw - 36, height: ch - 32 }} />}
            </div>
          );
        })}
        <FaixaK t={p.faixa} />
      </AbsoluteFill>
    );
  }
  if (p.tipo === "ordem") {
    const n = p.itens.length, w = 1240 / n;
    return (
      <Fundo {...p}>
        <div style={{ position: "absolute", top: 172, left: 20, right: 20, display: "flex" }}>
          {p.itens.map((e, i) => (
            <div key={i} style={{ width: w, display: "flex", flexDirection: "column", alignItems: "center", gap: 14 }}>
              <Img src={staticFile(e)} style={{ width: Math.min(w - 14, 320), height: Math.min(w - 14, 320), filter: sombra }} />
              <div style={{ width: 190, height: 190, borderRadius: 34, background: p.casas[i] === "?" ? "#FFD60A" : "#fff", border: "11px solid #111", boxShadow: "0 12px 0 rgba(0,0,0,.45)", boxSizing: "border-box", display: "flex", alignItems: "center", justifyContent: "center",
                fontFamily: titulo, fontSize: 160, lineHeight: 1, paddingTop: 24, color: p.casas[i] === "?" ? "#E11D2E" : "#111" }}>{p.casas[i]}</div>
            </div>
          ))}
        </div>
      </Fundo>
    );
  }
  if (p.tipo === "versus") {
    return (
      <Fundo cor="#111" cor2="#111" faixa={p.faixa}>
        {[p.a, p.b].map((l, i) => (
          <div key={i} style={{ position: "absolute", top: 150, bottom: 0, left: i ? "50%" : 0, width: "50%", background: `radial-gradient(circle at 50% 45%, rgba(255,255,255,.45) 0%, transparent 65%), ${l.cor}`, display: "flex", flexDirection: "column", alignItems: "center" }}>
            <Img src={staticFile(l.emoji)} style={{ width: 366, height: 366, marginTop: 14, filter: sombra }} />
            <div style={{ fontFamily: titulo, fontSize: 130, lineHeight: 1, color: "#fff", ...contorno(18), marginTop: 34 }}>{l.nome}</div>
          </div>
        ))}
        <div style={{ position: "absolute", top: 262, left: "50%", translate: "-50% 0", width: 210, height: 210, borderRadius: "50%", background: "#FFD60A", border: "12px solid #111", boxSizing: "border-box", display: "flex", alignItems: "center", justifyContent: "center",
          fontFamily: titulo, fontSize: 112, color: "#111", paddingTop: 20 }}>OU</div>
      </Fundo>
    );
  }
  if (p.tipo === "cartoes") {
    const COR = ["#E11D2E", "#2563EB", "#16A34A"];
    return (
      <Fundo {...p}>
        <div style={{ position: "absolute", top: 180, left: 24, right: 24, bottom: 24, display: "flex", gap: 22 }}>
          {p.itens.map((it, i) => (
            <div key={i} style={{ flex: 1, borderRadius: 40, background: "#fff", border: "11px solid #111", boxShadow: "0 12px 0 rgba(0,0,0,.45)", overflow: "hidden", display: "flex", flexDirection: "column", alignItems: "center" }}>
              <Img src={staticFile(it.emoji)} style={{ width: 330, height: 330, marginTop: 14 }} />
              <div style={{ marginTop: "auto", width: "100%", height: 140, background: COR[i], borderTop: "11px solid #111", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: titulo, fontSize: 124, color: "#fff", ...contorno(14), paddingTop: 16, boxSizing: "border-box" }}>{it.nome}</div>
            </div>
          ))}
        </div>
      </Fundo>
    );
  }
  if (p.tipo === "contorno") {
    const alt = !!p.bandeiras;
    return (
      <Fundo {...p}>
        <div style={{ position: "absolute", top: 160, bottom: 0, left: 0, width: alt ? 780 : 1280, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <Pais iso={p.iso} w={alt ? 720 : 1200} h={534} cor={p.corPais} borda={9} />
          <div style={{ position: "absolute", fontFamily: titulo, fontSize: alt ? 330 : 380, lineHeight: 1, color: "#FFD60A", ...contorno(30), paddingTop: 40, translate: `${p.pos?.[0] ?? 0}px ${p.pos?.[1] ?? 0}px` }}>?</div>
        </div>
        {p.bandeiras && (
          <div style={{ position: "absolute", right: 60, top: 176, display: "flex", flexDirection: "column", gap: 14 }}>
            {p.bandeiras.map((b, i) => (
              <div key={i} style={{ width: 370, height: 162, boxSizing: "border-box", borderRadius: 20, border: "9px solid #111", overflow: "hidden", boxShadow: "0 8px 0 rgba(0,0,0,.4)" }}>
                <Img src={staticFile(b)} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
              </div>
            ))}
          </div>
        )}
      </Fundo>
    );
  }
  if (p.tipo === "contornos") {
    const rows = Math.ceil(p.isos.length / p.cols), cw = 1250 / p.cols, ch = 540 / rows;
    const C = ["#E11D2E", "#F59E0B", "#16A34A", "#DB2777", "#7C3AED", "#EA580C"];
    return (
      <Fundo {...p}>
        <div style={{ position: "absolute", top: 168, left: 15, display: "grid", gridTemplateColumns: `repeat(${p.cols}, ${cw}px)` }}>
          {p.isos.map((iso, i) => <div key={iso} style={{ width: cw, height: ch, display: "flex", alignItems: "center", justifyContent: "center" }}><Pais iso={iso} w={cw - 26} h={ch - 22} cor={C[i % C.length]} borda={6} /></div>)}
        </div>
      </Fundo>
    );
  }
  if (p.tipo === "letras") {
    const um = p.palavras.length === 1;
    const maior = Math.max(...p.palavras.map((x) => x.txt.length));
    const h = 548 / p.palavras.length;
    const tam = um ? Math.min(290, 1235 / (maior * 0.93)) : Math.min(h - 26, 990 / (maior * 0.93));
    return (
      <Fundo {...p}>
        <div style={{ position: "absolute", top: 160, left: 0, right: 0, bottom: 0, display: "flex", flexDirection: "column", alignItems: um ? "center" : "stretch", justifyContent: "space-evenly" }}>
          {p.palavras.map((x, i) => (
            <div key={i} style={{ display: "flex", flexDirection: um ? "column" : "row", alignItems: "center", gap: um ? 26 : 24, paddingLeft: um ? 0 : 30 }}>
              {um ? <><Caixas txt={x.txt} tam={tam} /><Img src={staticFile(x.emoji)} style={{ width: 300, height: 300, filter: sombra }} /></>
                : <><Img src={staticFile(x.emoji)} style={{ width: h - 14, height: h - 14, filter: sombra }} /><Caixas txt={x.txt} tam={tam} /></>}
            </div>
          ))}
        </div>
      </Fundo>
    );
  }
  if (p.tipo === "gradefaixa") {
    const rows = Math.ceil(p.emojis.length / p.cols), cw = 1240 / p.cols, ch = 545 / rows, t = Math.min(cw, ch) - 14;
    return (
      <Fundo {...p}>
        <div style={{ position: "absolute", top: 168, left: 20, display: "grid", gridTemplateColumns: `repeat(${p.cols}, ${cw}px)` }}>
          {p.emojis.map((e, i) => <div key={i} style={{ width: cw, height: ch, display: "flex", alignItems: "center", justifyContent: "center" }}><Img src={staticFile(e)} style={{ width: t, height: t, filter: "drop-shadow(0 8px 0 rgba(0,0,0,.35))" }} /></div>)}
        </div>
      </Fundo>
    );
  }
  if (p.tipo === "letra") {
    return (
      <Fundo {...p}>
        <Img src={staticFile(p.emoji)} style={{ position: "absolute", left: 60, top: 220, width: 430, height: 430, filter: sombra }} />
        <div style={{ position: "absolute", right: 70, top: 128, width: 640, textAlign: "center", fontFamily: titulo, fontSize: 590, lineHeight: 1, color: "#22C55E", ...contorno(40), paddingTop: 40 }}>{p.letra}</div>
      </Fundo>
    );
  }
  if (p.tipo === "az") {
    return (
      <Fundo {...p}>
        {["A", "Z"].map((l, i) => <div key={l} style={{ position: "absolute", left: i ? 760 : 20, top: 128, width: 500, textAlign: "center", fontFamily: titulo, fontSize: 570, lineHeight: 1, color: i ? "#E11D2E" : "#22C55E", ...contorno(40), paddingTop: 50 }}>{l}</div>)}
        <Img src={staticFile("emoji/26bd.svg")} style={{ position: "absolute", left: 505, top: 290, width: 270, height: 270, filter: sombra }} />
      </Fundo>
    );
  }
  if (p.tipo === "cena") {
    return (
      <AbsoluteFill style={{ background: "#0b1220", overflow: "hidden" }}>
        <Img src={staticFile(p.imagem)} style={{ position: "absolute", top: 84, width: "100%", height: "100%", objectFit: "cover", objectPosition: p.posY ?? "50% 0%", filter: "brightness(1.25) saturate(1.2) contrast(1.05)" }} />
        <div style={{ position: "absolute", top: 84, left: 0, right: 0, height: 90, background: "linear-gradient(180deg, #0b1220 0%, transparent 100%)" }} />
        <AbsoluteFill style={{ background: "linear-gradient(0deg, rgba(0,0,0,.9) 0%, rgba(0,0,0,.6) 28%, transparent 46%)" }} />
        <Manchete linhas={p.manchete} tam={p.manchete.some((l) => l.length > 13) ? 104 : 128} estilo={{ position: "absolute", bottom: 4, left: 0, right: 0, textAlign: "center" }} />
        {p.posX.map((x, i) => (
          <div key={i} style={{ position: "absolute", left: `${x * 100}%`, top: 10, translate: "-50% 0", width: 118, height: 118, borderRadius: "50%", background: CORES[i], border: "9px solid #fff",
            boxShadow: "0 8px 0 rgba(0,0,0,.45)", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: titulo, fontSize: 84, color: "#fff", paddingTop: 10 }}>{i + 1}</div>
        ))}
      </AbsoluteFill>
    );
  }
  if (p.tipo === "jogador") {
    const itens = [p.bandeira, ...p.clubes];
    return (
      <AbsoluteFill style={{ background: "radial-gradient(circle at 35% 55%, #22a45a 0%, #0b5c2e 70%)", overflow: "hidden" }}>
        <AbsoluteFill style={{ background: "repeating-linear-gradient(90deg, rgba(255,255,255,.07) 0 160px, transparent 160px 320px)" }} />
        <Manchete linhas={p.manchete} tam={p.manchete.join("").length > 12 ? 112 : 150} estilo={{ position: "absolute", top: 30, left: 44 }} />
        <div style={{ position: "absolute", left: 40, bottom: 44, display: "flex", alignItems: "center", gap: 12 }}>
          {itens.map((src, i) => (
            <React.Fragment key={i}>
              {i > 0 && <div style={{ fontFamily: titulo, fontSize: 84, color: "#fff", ...contorno(10), paddingTop: 12 }}>+</div>}
              <div style={{ width: i === 0 ? 262 : 196, height: 196, background: "#fff", borderRadius: 30, boxShadow: "0 12px 0 rgba(0,0,0,.4)", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden", border: "8px solid #fff" }}>
                <Img src={staticFile(src)} style={i === 0 ? { width: "100%", height: "100%", objectFit: "cover", borderRadius: 20 } : { width: "86%", height: "86%", objectFit: "contain" }} />
              </div>
            </React.Fragment>
          ))}
        </div>
        <div style={{ position: "absolute", right: 36, top: 60, width: 380, height: 600, borderRadius: 36, overflow: "hidden", border: "12px solid #fff", boxShadow: "0 14px 0 rgba(0,0,0,.4)", rotate: "3deg", background: "#123" }}>
          <Img src={staticFile(p.foto)} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 15%", filter: "blur(20px) brightness(.7) saturate(1.3)", scale: "1.2" }} />
          <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: titulo, fontSize: 400, color: "#FFD60A", ...contorno(26), paddingTop: 40 }}>?</div>
        </div>
      </AbsoluteFill>
    );
  }
  if (p.tipo === "naodiga") {
    return (
      <AbsoluteFill style={{ background: `radial-gradient(circle at 74% 50%, ${p.cor2} 0%, ${p.cor} 68%)`, overflow: "hidden" }}>
        <AbsoluteFill style={{ background: "repeating-conic-gradient(from 0deg at 74% 50%, rgba(255,255,255,.09) 0deg 9deg, transparent 9deg 22deg)" }} />
        <Manchete linhas={p.manchete} tam={p.manchete.some((l) => l.length > 7) ? 138 : 160} estilo={{ position: "absolute", left: 46, top: 0, bottom: 0, display: "flex", flexDirection: "column", justifyContent: "center", gap: 10 }} />
        <div style={{ position: "absolute", right: 34, top: 120, width: 480, height: 480 }}>
          <Img src={staticFile(p.emoji)} style={{ width: "100%", height: "100%", filter: "drop-shadow(0 16px 0 rgba(0,0,0,.35))" }} />
          <svg viewBox="0 0 100 100" style={{ position: "absolute", inset: -20, width: 520, height: 520, filter: "drop-shadow(0 6px 0 rgba(0,0,0,.4))" }}>
            <path d="M14 14 L86 86 M86 14 L14 86" stroke="#fff" strokeWidth="21" strokeLinecap="round" />
            <path d="M14 14 L86 86 M86 14 L14 86" stroke="#E11D2E" strokeWidth="13" strokeLinecap="round" />
          </svg>
        </div>
      </AbsoluteFill>
    );
  }
  if (p.tipo === "prefere") {
    return (
      <AbsoluteFill style={{ overflow: "hidden", background: "#111" }}>
        {[p.a, p.b].map((l, i) => (
          <div key={i} style={{ position: "absolute", top: 0, bottom: 0, left: i === 0 ? 0 : 640, width: 640, background: `radial-gradient(circle at 50% 58%, ${l.cor2} 0%, ${l.cor} 78%)` }}>
            <Img src={staticFile(l.emoji)} style={{ position: "absolute", left: 160, top: 170, width: 320, height: 320, filter: "drop-shadow(0 14px 0 rgba(0,0,0,.35))" }} />
            <Manchete linhas={l.texto} tam={l.texto.some((t) => t.length > 9) ? 84 : 100} estilo={{ position: "absolute", left: 0, right: 0, bottom: 14, textAlign: "center" }} />
          </div>
        ))}
        <div style={{ position: "absolute", left: 632, top: 150, bottom: 0, width: 16, background: "#fff" }} />
        <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 150, background: "#E11D2E", borderBottom: "10px solid #fff", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: titulo, fontSize: Math.min(124, 2000 / p.manchete.length), color: "#fff", ...contorno(13), textShadow: "0 8px 0 rgba(0,0,0,.45)", paddingTop: 18, whiteSpace: "nowrap" }}>{p.manchete}</div>
        <div style={{ position: "absolute", left: 640, top: 340, translate: "-50% -50%", width: 190, height: 190, borderRadius: "50%", background: "#FFD60A", border: "12px solid #111", boxShadow: "0 10px 0 rgba(0,0,0,.45)", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: titulo, fontSize: 104, color: "#111", paddingTop: 14 }}>OU</div>
      </AbsoluteFill>
    );
  }
  if (p.tipo === "alternativas") {
    const LET = ["A", "B", "C", "D"], COR = ["#3B82F6", "#F59E0B", "#10B981", "#EC4899"];
    return (
      <AbsoluteFill style={{ background: `radial-gradient(circle at 70% 60%, ${p.cor2} 0%, ${p.cor} 78%)`, overflow: "hidden" }}>
        <AbsoluteFill style={{ background: "repeating-conic-gradient(from 0deg at 80% 70%, rgba(255,255,255,.07) 0deg 9deg, transparent 9deg 22deg)" }} />
        <Manchete linhas={p.manchete} tam={p.manchete.some((l) => l.length > 14) ? 96 : 112} estilo={{ position: "absolute", top: 26, left: 40 }} />
        <Img src={staticFile(p.bandeira)} style={{ position: "absolute", right: 40, top: 34, width: 290, height: 194, objectFit: "cover", borderRadius: 26, border: "10px solid #fff", boxShadow: "0 12px 0 rgba(0,0,0,.4)", rotate: "4deg" }} />
        <div style={{ position: "absolute", left: 40, top: 262, width: 820, display: "flex", flexDirection: "column", gap: 22 }}>
          {p.opcoes.map((o, i) => (
            <div key={i} style={{ height: 128, borderRadius: 30, background: "#fff", border: "8px solid #111", boxShadow: "0 10px 0 rgba(0,0,0,.45)", display: "flex", alignItems: "center", overflow: "hidden" }}>
              <div style={{ width: 128, alignSelf: "stretch", background: COR[i], borderRight: "8px solid #111", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: titulo, fontSize: 96, color: "#fff", ...contorno(10), paddingTop: 14 }}>{LET[i]}</div>
              <div style={{ flex: 1, textAlign: "center", fontFamily: titulo, fontSize: o.length > 9 ? 88 : 100, color: "#111", paddingTop: o.includes("_") ? 0 : 14, paddingBottom: o.includes("_") ? 22 : 0, letterSpacing: 0, whiteSpace: "nowrap" }}>{o.includes("_") ? [...o].map((ch, k) => <span key={k} style={{ display: "inline-block", margin: "0 6px" }}>{ch}</span>) : o}</div>
            </div>
          ))}
        </div>
        {p.mascote && <Img src={staticFile(p.mascote)} style={{ position: "absolute", right: -150, bottom: -190, width: 720, height: 720, objectFit: "contain", filter: "drop-shadow(0 12px 0 rgba(0,0,0,.35))" }} />}
      </AbsoluteFill>
    );
  }
  if (p.tipo === "charada") {
    const VOG = /[AEIOUÁÉÍÓÚÂÊÔÃÕ]/;
    return (
      <AbsoluteFill style={{ background: "radial-gradient(circle at 72% 58%, #FFE45C 0%, #FFC300 75%)", overflow: "hidden" }}>
        <AbsoluteFill style={{ background: "repeating-conic-gradient(from 0deg at 76% 58%, rgba(255,255,255,.16) 0deg 9deg, transparent 9deg 22deg)" }} />
        <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 150, background: "#E11D2E", borderBottom: "10px solid #111", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: titulo, fontSize: Math.min(132, 2300 / p.faixa.length), color: "#fff", ...contorno(13), textShadow: "0 8px 0 rgba(0,0,0,.45)", paddingTop: 18, whiteSpace: "nowrap" }}>{p.faixa}</div>
        <div style={{ position: "absolute", left: 44, top: 196, width: 760 }}>
          <Manchete linhas={p.charada} tam={p.charada.some((l) => l.length > 13) ? 92 : 106} estilo={{ lineHeight: 1.02 }} />
          <div style={{ display: "flex", gap: 12, marginTop: 34 }}>
            {[...p.resposta].map((ch, k) => (
              <div key={k} style={{ width: 96, height: 112, borderRadius: 18, background: VOG.test(ch) ? "rgba(255,255,255,.45)" : "#fff", border: "7px solid #111", boxShadow: "0 8px 0 rgba(0,0,0,.4)", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: titulo, fontSize: 84, color: "#111", paddingTop: 12 }}>{VOG.test(ch) ? "" : ch}</div>
            ))}
          </div>
        </div>
        <Img src={staticFile(p.emoji)} style={{ position: "absolute", right: 30, top: 210, width: 430, height: 430, rotate: "-8deg", filter: "drop-shadow(0 16px 0 rgba(0,0,0,.3))" }} />
      </AbsoluteFill>
    );
  }
  if (p.tipo === "soma") {
    const n = p.emojis.length, tam = p.resposta ? 290 : n > 2 ? 330 : 430;
    if (p.resposta) {
      const VOG = /[AEIOUÁÉÍÓÚÂÊÔÃÕ]/, letras = [...p.resposta], larg = Math.min(165, 1180 / letras.length - 14);
      return (
        <AbsoluteFill style={{ background: `radial-gradient(circle at 50% 40%, ${p.cor2} 0%, ${p.cor} 80%)`, overflow: "hidden" }}>
          <AbsoluteFill style={{ background: "repeating-conic-gradient(from 0deg at 50% 40%, rgba(255,255,255,.1) 0deg 9deg, transparent 9deg 22deg)" }} />
          <div style={{ position: "absolute", top: 34, left: 0, right: 0, display: "flex", alignItems: "center", justifyContent: "center", gap: 14 }}>
            {p.emojis.map((e, i) => (
              <React.Fragment key={i}>
                {i > 0 && <Mais tam={140} />}
                <Img src={staticFile(e)} style={{ width: tam, height: tam, rotate: i % 2 ? "6deg" : "-6deg", filter: "drop-shadow(0 16px 0 rgba(0,0,0,.35))" }} />
              </React.Fragment>
            ))}
            <svg viewBox="0 0 100 100" style={{ width: 130, height: 130, flexShrink: 0, filter: "drop-shadow(0 8px 0 rgba(0,0,0,.4))" }}>
              <path d="M14 32 H86 M14 68 H86" stroke="#111" strokeWidth="30" strokeLinecap="round" />
              <path d="M14 32 H86 M14 68 H86" stroke="#FFD60A" strokeWidth="18" strokeLinecap="round" />
            </svg>
          </div>
          <div style={{ position: "absolute", left: 0, right: 0, bottom: 56, display: "flex", justifyContent: "center", gap: 14 }}>
            {letras.map((ch, k) => ch === " " ? <div key={k} style={{ width: larg * 0.4 }} /> : (
              <div key={k} style={{ width: larg, height: larg * 1.2, borderRadius: 20, background: VOG.test(ch) ? "rgba(255,255,255,.35)" : "#fff", border: "8px solid #111", boxShadow: "0 10px 0 rgba(0,0,0,.4)",
                display: "flex", alignItems: "center", justifyContent: "center", fontFamily: titulo, fontSize: larg * 0.85, color: "#111", paddingTop: 14 }}>{VOG.test(ch) ? "" : ch}</div>
            ))}
          </div>
        </AbsoluteFill>
      );
    }
    return (
      <AbsoluteFill style={{ background: `radial-gradient(circle at 50% 62%, ${p.cor2} 0%, ${p.cor} 80%)`, overflow: "hidden" }}>
        <AbsoluteFill style={{ background: "repeating-conic-gradient(from 0deg at 50% 62%, rgba(255,255,255,.1) 0deg 9deg, transparent 9deg 22deg)" }} />
        <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 150, background: p.corFaixa, borderBottom: "10px solid #111", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: titulo, fontSize: Math.min(128, 2300 / p.faixa.length), color: p.corTexto ?? "#fff", ...contorno(13), textShadow: "0 8px 0 rgba(0,0,0,.45)", paddingTop: 18, whiteSpace: "nowrap" }}>{p.faixa}</div>
        <div style={{ position: "absolute", top: 160, bottom: 0, left: 0, right: 0, display: "flex", alignItems: "center", justifyContent: "center", gap: 10 }}>
          {p.emojis.map((e, i) => (
            <React.Fragment key={i}>
              {i > 0 && (
                <svg viewBox="0 0 100 100" style={{ width: 170, height: 170, flexShrink: 0, filter: "drop-shadow(0 10px 0 rgba(0,0,0,.4))" }}>
                  <path d="M50 12 V88 M12 50 H88" stroke="#111" strokeWidth="34" strokeLinecap="round" />
                  <path d="M50 12 V88 M12 50 H88" stroke="#E11D2E" strokeWidth="22" strokeLinecap="round" />
                </svg>
              )}
              <Img src={staticFile(e)} style={{ width: tam, height: tam, rotate: i % 2 ? "6deg" : "-6deg", filter: "drop-shadow(0 16px 0 rgba(0,0,0,.35))" }} />
            </React.Fragment>
          ))}
        </div>
      </AbsoluteFill>
    );
  }
  if (p.tipo === "pares") {
    const rows = Math.ceil(p.pares.length / p.cols), cw = 1240 / p.cols, ch = (720 - 160 - 20) / rows, em = Math.min(ch * 0.78, cw * 0.36);
    return (
      <AbsoluteFill style={{ background: `radial-gradient(circle at 50% 60%, ${p.cor2} 0%, ${p.cor} 80%)`, overflow: "hidden" }}>
        <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 150, background: p.corFaixa, borderBottom: "10px solid #111", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: titulo, fontSize: Math.min(128, 2300 / p.faixa.length), color: "#fff", ...contorno(13), textShadow: "0 8px 0 rgba(0,0,0,.45)", paddingTop: 18, whiteSpace: "nowrap" }}>{p.faixa}</div>
        <div style={{ position: "absolute", top: 166, left: 20, right: 20, bottom: 10, display: "grid", gridTemplateColumns: `repeat(${p.cols}, ${cw}px)` }}>
          {p.pares.map((par, i) => (
            <div key={i} style={{ width: cw, height: ch, padding: 8, boxSizing: "border-box" }}>
              <div style={{ width: "100%", height: "100%", borderRadius: 28, background: "rgba(255,255,255,.92)", border: "7px solid #111", boxShadow: "0 8px 0 rgba(0,0,0,.4)", display: "flex", alignItems: "center", justifyContent: "center", gap: 4 }}>
                {par.map((e, k) => (
                  <React.Fragment key={k}>
                    {k > 0 && <Mais tam={em * 0.42} />}
                    <Img src={staticFile(e)} style={{ width: em, height: em }} />
                  </React.Fragment>
                ))}
              </div>
            </div>
          ))}
        </div>
      </AbsoluteFill>
    );
  }
  if (p.tipo === "quiz") {
    const LET = ["A", "B", "C"], COR = ["#E11D2E", "#2563EB", "#16A34A"];
    return (
      <AbsoluteFill style={{ background: `radial-gradient(circle at 26% 60%, ${p.cor2} 0%, ${p.cor} 80%)`, overflow: "hidden" }}>
        <AbsoluteFill style={{ background: "repeating-conic-gradient(from 0deg at 26% 60%, rgba(255,255,255,.1) 0deg 9deg, transparent 9deg 22deg)" }} />
        <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 150, background: p.corFaixa, borderBottom: "10px solid #111", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: titulo, fontSize: Math.min(120, 2350 / p.faixa.length), color: "#fff", ...contorno(13), textShadow: "0 8px 0 rgba(0,0,0,.45)", paddingTop: 18, whiteSpace: "nowrap" }}>{p.faixa}</div>
        <Img src={staticFile(p.emoji)} style={{ position: "absolute", left: 40, top: 210, width: 440, height: 440, rotate: "-6deg", filter: "drop-shadow(0 16px 0 rgba(0,0,0,.35))" }} />
        <div style={{ position: "absolute", right: 40, top: 200, width: 700, display: "flex", flexDirection: "column", gap: 30 }}>
          {p.opcoes.map((o, i) => (
            <div key={i} style={{ height: 136, borderRadius: 70, background: "#fff", border: "8px solid #111", boxShadow: "0 10px 0 rgba(0,0,0,.45)", display: "flex", alignItems: "center", overflow: "hidden" }}>
              <div style={{ width: 120, height: 120, marginLeft: 4, borderRadius: "50%", background: COR[i], border: "6px solid #111", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: titulo, fontSize: 88, color: "#fff", ...contorno(9), paddingTop: 12 }}>{LET[i]}</div>
              <div style={{ flex: 1, textAlign: "center", fontFamily: titulo, fontSize: o.length > 11 ? 74 : 92, color: "#111", paddingTop: 14, whiteSpace: "nowrap" }}>{o}</div>
            </div>
          ))}
        </div>
      </AbsoluteFill>
    );
  }
  if (p.tipo === "fatofake") {
    const longa = p.pergunta.some((l) => l.length > 16);
    return (
      <AbsoluteFill style={{ background: `radial-gradient(circle at 50% 40%, ${p.cor2} 0%, ${p.cor} 78%)`, overflow: "hidden" }}>
        <AbsoluteFill style={{ background: "repeating-conic-gradient(from 0deg at 50% 40%, rgba(255,255,255,.07) 0deg 9deg, transparent 9deg 22deg)" }} />
        <div style={{ position: "absolute", top: 26, left: 0, right: 0, display: "flex", alignItems: "center", justifyContent: "center", gap: 30 }}>
          <Img src={staticFile(p.emoji)} style={{ width: 230, height: 230, filter: "drop-shadow(0 10px 0 rgba(0,0,0,.35))" }} />
          <Manchete linhas={p.pergunta} tam={longa ? 100 : 124} />
        </div>
        <div style={{ position: "absolute", left: 40, right: 40, bottom: 34, display: "flex", gap: 36 }}>
          {[["FATO", "#16A34A"], ["FAKE", "#E11D2E"]].map(([t, c]) => (
            <div key={t} style={{ flex: 1, height: 300, borderRadius: 44, background: c, border: "12px solid #fff", boxShadow: "0 14px 0 rgba(0,0,0,.45)", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: titulo, fontSize: 210, color: "#fff", ...contorno(20), paddingTop: 30 }}>{t}</div>
          ))}
        </div>
      </AbsoluteFill>
    );
  }
  const rows = Math.ceil(p.emojis.length / p.cols);
  const faixa = 176;
  const cel = Math.min(1240 / p.cols, (720 - faixa - 24) / rows);
  if (p.bandeiras) {
    const cw = 1264 / p.cols, ch = (720 - 150 - 14) / rows;
    return (
      <AbsoluteFill style={{ background: `radial-gradient(circle at 50% 60%, ${p.cor2} 0%, ${p.cor} 80%)`, overflow: "hidden" }}>
        <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 150, background: "#E11D2E", borderBottom: "10px solid #fff", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: titulo, fontSize: Math.min(128, 2300 / p.manchete.length), color: "#fff", ...contorno(13), textShadow: "0 8px 0 rgba(0,0,0,.45)", paddingTop: 18, whiteSpace: "nowrap" }}>{p.manchete}</div>
        <div style={{ position: "absolute", top: 160, left: 8, right: 8, bottom: 4, display: "grid", gridTemplateColumns: `repeat(${p.cols}, ${cw}px)` }}>
          {p.emojis.map((e, i) => (
            <div key={i} style={{ width: cw, height: ch, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <Img src={staticFile(e)} style={{ width: cw - 16, height: ch - 16, objectFit: "cover", borderRadius: 12, border: "4px solid #fff", boxShadow: "0 5px 0 rgba(0,0,0,.4)" }} />
            </div>
          ))}
        </div>
      </AbsoluteFill>
    );
  }
  return (
    <AbsoluteFill style={{ background: `radial-gradient(circle at 50% 60%, ${p.cor2} 0%, ${p.cor} 80%)`, overflow: "hidden" }}>
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: faixa, display: "flex", alignItems: "center", justifyContent: "center", gap: 26 }}>
        <div style={{ fontFamily: titulo, fontSize: p.manchete.length > 12 ? 112 : 136, color: "#fff", ...contorno(14), textShadow: "0 9px 0 rgba(0,0,0,.5)", paddingTop: 22, whiteSpace: "nowrap" }}>{p.manchete}</div>
        <div style={{ width: 150, height: 150, borderRadius: 30, background: "#FFD60A", border: "8px solid #111", display: "flex", alignItems: "center", justifyContent: "center", rotate: "5deg", boxShadow: "0 8px 0 rgba(0,0,0,.45)" }}>
          <Img src={staticFile(p.alvo!)} style={{ width: 116, height: 116 }} />
        </div>
      </div>
      <div style={{ position: "absolute", top: faixa, left: 0, right: 0, bottom: 16, display: "grid", gridTemplateColumns: `repeat(${p.cols}, ${cel}px)`, justifyContent: "center", alignContent: "center" }}>
        {p.emojis.map((e, i) => (
          <div key={i} style={{ width: cel, height: cel, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Img src={staticFile(e)} style={{ width: cel * 0.86, height: cel * 0.86, rotate: `${((i * 37) % 17) - 8}deg`, filter: "drop-shadow(0 5px 0 rgba(0,0,0,.3))" }} />
          </div>
        ))}
      </div>
    </AbsoluteFill>
  );
};
