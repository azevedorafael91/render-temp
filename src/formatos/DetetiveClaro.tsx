// Formato "detetive", visual "claro" (045+): molde dos concorrentes (Mistérios Quiz, DetectiQuiz, Pickurry, Quiz Rush).
// Pesquisa: pesquisa/analises/2026-12-23-concorrentes-detetive.md.
// Faixa vermelha no topo com a pergunta do caso (uma palavra amarela), desenho claro SEM nada por cima das pessoas,
// círculo amarelo numerado acima de cada cabeça, coluna lateral com caso n/total, nível e relógio de 10 s.
// Na resposta: a faixa fica verde com a explicação, o número certo ganha o visto e uma seta vermelha aponta a pista.
// O caso 1 começa no quadro zero (sem abertura). O visual escuro do 016 continua em Detetive.tsx.
import React, { createContext, useContext } from "react";
import { AbsoluteFill, Img, Sequence, staticFile, useCurrentFrame, useVideoConfig, interpolate, spring } from "remotion";
import { Html5Audio as Audio } from "remotion";
import { loadFont } from "@remotion/google-fonts/ArchivoBlack";
import { loadFont as loadNunito } from "@remotion/google-fonts/Nunito";
import type { CenaDet, DadosDet, TextosDet } from "./Detetive";

const { fontFamily: titulo } = loadFont("normal", { weights: ["400"], subsets: ["latin", "latin-ext"] });
const { fontFamily: texto } = loadNunito("normal", { weights: ["800", "900"], subsets: ["latin", "latin-ext"] });
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const AMARELO = "#FFD60A", VERMELHO = "#E11D2E", VERDE = "#16A34A", PRETO = "#111", AZUL = "#1E3A8A";

type Layout = { vertical: boolean; w: number; faixa: { top: number; h: number }; img: { left: number; top: number; width: number; height: number }; k: number };
const H: Layout = { vertical: false, w: 1920, faixa: { top: 0, h: 150 }, img: { left: 0, top: 150, width: 1653, height: 930 }, k: 1 };
const V: Layout = { vertical: true, w: 1080, faixa: { top: 0, h: 470 }, img: { left: 0, top: 470, width: 1080, height: 608 }, k: 0.74 };
const LayoutCtx = createContext<Layout>(H);
const TextosCtx = createContext<TextosDet | null>(null);

const contorno = (px: number): React.CSSProperties => ({ WebkitTextStroke: `${px}px ${PRETO}`, paintOrder: "stroke fill" });

const Visto: React.FC<{ tam: number; cor?: string }> = ({ tam, cor = "#fff" }) => (
  <svg width={tam} height={tam} viewBox="0 0 24 24"><path d="M4 12.5l5 5L20 6.5" fill="none" stroke={cor} strokeWidth={4.2} strokeLinecap="round" strokeLinejoin="round" /></svg>
);

// Pergunta da faixa: [início, PALAVRA AMARELA, fim]
export const Pergunta: React.FC<{ p: string[]; tam: number; quebra?: boolean }> = ({ p, tam, quebra }) => (
  <div style={{ fontFamily: titulo, fontSize: tam, lineHeight: 1.04, color: "#fff", textAlign: "center", textTransform: "uppercase", ...contorno(tam * 0.11), textShadow: `0 ${tam * 0.07}px 0 rgba(0,0,0,.35)` }}>
    {p[0]}{quebra ? <br /> : " "}<span style={{ color: AMARELO }}>{p[1]}</span>{p[2]}
  </div>
);

export const Numero: React.FC<{ n: number; x: number; y: number; d: number; certo?: boolean; apagado?: boolean; escala?: number }> = ({ n, x, y, d, certo, apagado, escala = 1 }) => (
  <div style={{ position: "absolute", left: x, top: y, translate: "-50% -50%", width: d, height: d, borderRadius: "50%", background: certo ? VERDE : AMARELO, border: `${d * 0.075}px solid ${PRETO}`,
    boxShadow: `0 ${d * 0.07}px 0 rgba(0,0,0,.35)`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: titulo, fontSize: d * 0.62, color: certo ? "#fff" : PRETO,
    opacity: apagado ? 0.45 : 1, scale: String(escala) }}>
    {n}
    {certo && <div style={{ position: "absolute", right: -d * 0.3, top: -d * 0.3, width: d * 0.6, height: d * 0.6, borderRadius: "50%", background: "#fff", border: `${d * 0.06}px solid ${PRETO}`, display: "flex", alignItems: "center", justifyContent: "center" }}><Visto tam={d * 0.42} cor={VERDE} /></div>}
  </div>
);

// Seta vermelha com contorno branco; a ponta fica em (x, y). Aponta para baixo, ou para cima quando a pista está no alto.
const Seta: React.FC<{ x: number; y: number; paraCima: boolean; k: number; f: number }> = ({ x, y, paraCima, k, f }) => {
  const w = 110 * k, h = 170 * k, vai = Math.sin(f / 4) * 10 * k;
  return (
    <div style={{ position: "absolute", left: x - w / 2, top: paraCima ? y + 14 * k : y - h - 14 * k, width: w, height: h, translate: `0 ${paraCima ? -vai : vai}px`, rotate: paraCima ? "180deg" : "0deg", filter: "drop-shadow(0 6px 6px rgba(0,0,0,.45))" }}>
      <svg width={w} height={h} viewBox="0 0 110 170"><path d="M38 6h34v92h30L55 164 8 98h30z" fill={VERMELHO} stroke="#fff" strokeWidth={9} strokeLinejoin="round" /></svg>
    </div>
  );
};

const Relogio: React.FC<{ seg: number; estado: "espera" | "conta" | "certo"; d: number; frac: number; f: number }> = ({ seg, estado, d, frac, f }) => (
  <div style={{ width: d, height: d, borderRadius: "50%", border: `${d * 0.06}px solid ${PRETO}`, boxShadow: `0 ${d * 0.05}px 0 rgba(0,0,0,.35)`, display: "flex", alignItems: "center", justifyContent: "center",
    background: estado === "certo" ? VERDE : estado === "conta" ? `conic-gradient(${VERMELHO} ${frac * 360}deg, #fff 0deg)` : "#fff", scale: String(estado === "conta" ? 1 + 0.04 * Math.sin(f / 3) : 1) }}>
    {estado === "certo" ? <Visto tam={d * 0.6} /> : (
      <div style={{ width: d * 0.72, height: d * 0.72, borderRadius: "50%", background: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: titulo, fontSize: d * 0.46, color: estado === "conta" && seg <= 3 ? VERMELHO : PRETO }}>{seg}</div>
    )}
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
  const contando = atual.tipo === "pergunta", revelado = f >= revela.ini;
  const seg = contando ? Math.max(1, Math.ceil((pergunta.ini + pergunta.dur - f) / fps)) : Math.round(c.pensar! / fps);
  const frac = contando ? (f - pergunta.ini) / pergunta.dur : 0;
  const I = L.img, px = (x: number) => I.left + x * I.width, py = (y: number) => I.top + y * I.height;
  const sCerto = spring({ frame: f - revela.ini, fps, config: { damping: 9, stiffness: 170 } });
  const falando = atual.tipo === "fala" ? atual.suspeito! : -1;
  const d = L.vertical ? 86 : 106;
  const p = c.pergunta!;
  const semPergunta = (t: string) => t.replace(/^[^?]*\?\s*/, ""); // a 1ª frase da narração é a própria pergunta, que já está na faixa
  const chip = (n: number, tam: number) => <span style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", width: tam * 1.25, height: tam * 1.25, borderRadius: "50%", background: AMARELO, border: `4px solid ${PRETO}`, fontFamily: titulo, fontSize: tam * 0.8, color: PRETO, marginRight: 14, flexShrink: 0, verticalAlign: "middle" }}>{n}</span>;
  const fs = L.vertical ? 46 : 40;
  const caixa: React.CSSProperties = L.vertical
    ? { position: "absolute", left: 36, right: 36, top: I.top + I.height + 26, padding: "18px 24px", borderRadius: 22, background: "#fff", border: `5px solid ${PRETO}`, fontFamily: texto, fontWeight: 900, fontSize: fs, lineHeight: 1.18, color: PRETO, textAlign: "center", boxShadow: "0 8px 0 rgba(0,0,0,.3)" }
    : { position: "absolute", left: I.left + 40, width: I.width - 80, bottom: 22, padding: "12px 24px", borderRadius: 20, background: "rgba(255,255,255,.95)", border: `5px solid ${PRETO}`, fontFamily: texto, fontWeight: 900, fontSize: fs, lineHeight: 1.18, color: PRETO, textAlign: "center", boxShadow: "0 8px 0 rgba(0,0,0,.3)" };
  const listaFalas = c.falas && (contando || (L.vertical && revelado === false && atual.tipo === "pergunta"));
  const explicacao = <><span style={{ color: AMARELO, fontFamily: titulo }}>{T.caso === "CASO" ? "NÚMERO" : "NUMBER"} {c.culpado}!</span> {revela.texto}</>;
  return (
    <AbsoluteFill style={{ background: L.vertical ? AZUL : PRETO }}>
      {/* desenho inteiro, sem corte e sem nada por cima das pessoas */}
      <div style={{ position: "absolute", ...I, overflow: "hidden", background: "#fff" }}>
        <Img src={staticFile(c.imagem!)} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      </div>
      {/* faixa: pergunta (vermelha) → explicação (verde) */}
      <div style={{ position: "absolute", left: 0, top: L.faixa.top, width: L.w, height: L.faixa.h, background: revelado && !L.vertical ? VERDE : VERMELHO, borderBottom: `8px solid ${PRETO}`, display: "flex", alignItems: L.vertical ? "flex-end" : "center", justifyContent: "center", padding: L.vertical ? "0 30px 26px" : "0 36px", boxSizing: "border-box" }}>
        {revelado && !L.vertical
          ? <div style={{ fontFamily: texto, fontWeight: 900, fontSize: (revela.texto ?? "").length > 92 ? 39 : 45, lineHeight: 1.16, color: "#fff", textAlign: "center", opacity: Math.min(1, sCerto * 1.6) }}>{explicacao}</div>
          : <Pergunta p={p} tam={L.vertical ? 104 : (p.join(" ").length > 22 ? 88 : 98)} quebra={L.vertical} />}
      </div>
      {/* números acima das cabeças */}
      {c.posX!.map((x, i) => {
        const certo = revelado && i === c.culpado! - 1;
        const entra = Math.max(0.75, spring({ frame: f + 4 - i * 3, fps, config: { damping: 11, stiffness: 190 } })); // já visíveis no quadro zero
        const pulsa = contando ? 0.05 * Math.sin(f / 4 + i) : 0;
        return <Numero key={i} n={i + 1} x={px(x)} y={py(c.numY![i])} d={d} certo={certo} apagado={revelado && !certo}
          escala={entra * (certo ? 1 + 0.4 * sCerto : falando === i ? 1.3 + 0.05 * Math.sin(f / 3) : 1 + pulsa)} />;
      })}
      {/* resposta: seta vermelha na pista */}
      {revelado && c.pista && f >= revela.ini + 8 && <Seta x={px(c.pista[0])} y={py(c.pista[1])} paraCima={c.pista[1] < 0.3} k={L.vertical ? 0.62 : 1} f={f} />}
      {/* legenda da narração (some durante a contagem para não tampar pista nenhuma) */}
      {atual.tipo === "historia" && semPergunta(atual.texto ?? "") && <div style={caixa}>{semPergunta(atual.texto!)}</div>}
      {atual.tipo === "fala" && <div style={{ ...caixa, borderColor: PRETO }}>{chip(atual.suspeito! + 1, fs)}“{atual.texto}”</div>}
      {listaFalas && <div style={{ ...caixa, textAlign: "left", fontSize: L.vertical ? 38 : 33, padding: "10px 22px" }}>
        {c.falas!.map((t, i) => <div key={i} style={{ display: "flex", alignItems: "center", margin: "5px 0" }}>{chip(i + 1, L.vertical ? 30 : 27)}<span>“{t}”</span></div>)}
      </div>}
      {L.vertical && revelado && <div style={{ ...caixa, background: VERDE, color: "#fff", opacity: Math.min(1, sCerto * 1.6) }}>{explicacao}</div>}
      {/* coluna lateral (horizontal) ou rodapé (vertical): caso, nível e relógio */}
      {!L.vertical ? (
        <div style={{ position: "absolute", left: I.width, top: I.top, width: L.w - I.width, height: I.height, background: AZUL, borderLeft: `8px solid ${PRETO}`, boxSizing: "border-box", display: "flex", flexDirection: "column", alignItems: "center", paddingTop: 30 }}>
          <div style={{ fontFamily: titulo, fontSize: 38, color: "#fff", letterSpacing: 2 }}>{T.caso}</div>
          <div style={{ fontFamily: titulo, fontSize: 82, lineHeight: 1, color: AMARELO, ...contorno(7) }}>{c.n}<span style={{ fontSize: 46, color: "#fff" }}>/{c.total}</span></div>
          <div style={{ marginTop: 20, fontFamily: titulo, fontSize: c.nomeNivel!.length > 7 ? 27 : 33, color: PRETO, background: c.cor, border: `5px solid ${PRETO}`, borderRadius: 14, padding: "4px 12px", whiteSpace: "nowrap" }}>{c.nomeNivel}</div>
          <div style={{ marginTop: 54 }}><Relogio seg={seg} estado={revelado ? "certo" : contando ? "conta" : "espera"} d={196} frac={frac} f={f} /></div>
          <div style={{ marginTop: 16, fontFamily: titulo, fontSize: 26, color: "#fff", opacity: revelado ? 0 : 1 }}>{T.caso === "CASO" ? "SEGUNDOS" : "SECONDS"}</div>
          {c.quebra && revelado && f >= revela.ini + 24 && (
            <div style={{ position: "absolute", left: 14, right: 14, bottom: 250, fontFamily: titulo, fontSize: 25, lineHeight: 1.15, color: PRETO, background: "#fff", border: `4px solid ${PRETO}`, borderRadius: 16, padding: "10px 8px", textAlign: "center" }}>
              {T.bolinha[0].replace("{n}", String(c.n))}<br /><span style={{ fontSize: 21, color: "#334155" }}>{T.bolinha[1]}</span>
            </div>
          )}
          <Img src={staticFile(`mascote/bolinha/${revelado ? "comemorando" : contando ? "pensando" : "dica"}.png`)} style={{ position: "absolute", bottom: 6, left: 0, width: 259, height: 225, objectFit: "cover", objectPosition: "50% 42%", scale: "1.45", translate: `0 ${Math.sin(f / 9) * 4}px` }} />
        </div>
      ) : (
        <>
          <div style={{ position: "absolute", left: 0, right: 0, top: 1420, display: "flex", alignItems: "center", justifyContent: "center", gap: 34, opacity: revelado ? 0 : 1 }}>
            <Relogio seg={seg} estado={contando ? "conta" : "espera"} d={170} frac={frac} f={f} />
          </div>
          <div style={{ position: "absolute", left: 0, right: 0, top: 150, textAlign: "center" }}>
            <span style={{ fontFamily: titulo, fontSize: 34, color: PRETO, background: AMARELO, border: `4px solid ${PRETO}`, borderRadius: 14, padding: "4px 18px" }}>{T.caso === "CASO" ? "ENIGMA DE DETETIVE" : "DETECTIVE RIDDLE"}</span>
          </div>
        </>
      )}
      {/* áudio */}
      {partes.filter((x) => x.audio).map((x, i) => <Sequence key={i} from={x.ini + 2} layout="none"><Audio src={staticFile(x.audio!)} /></Sequence>)}
      {Array.from({ length: Math.round(pergunta.dur / fps) }, (_, i) => pergunta.ini + i * fps).map((t) => (
        <Sequence key={t} from={t} durationInFrames={10} layout="none"><Audio src={staticFile("sfx/tick.wav")} volume={0.7} /></Sequence>
      ))}
      <Sequence from={revela.ini} layout="none"><Audio src={staticFile("sfx/ding.wav")} volume={0.7} /></Sequence>
    </AbsoluteFill>
  );
};

// cartão de nível, final e CTA do Short: fundo colorido, letras grandes
const Painel: React.FC<{ c: CenaDet }> = ({ c }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const T = useContext(TextosCtx)!;
  const pt = T.caso === "CASO";
  const entra = spring({ frame: f, fps, config: { damping: 12, stiffness: 170 } });
  const fundo = c.tipo === "nivel" ? c.cor! : c.tipo === "cta" ? VERMELHO : AMARELO;
  const listras = "repeating-linear-gradient(135deg, rgba(255,255,255,.13) 0 60px, rgba(255,255,255,0) 60px 120px)";
  return (
    <AbsoluteFill style={{ background: fundo }}>
      <AbsoluteFill style={{ background: listras }} />
      {c.tipo === "nivel" && (
        <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", flexDirection: "column", scale: String(0.7 + 0.3 * entra) }}>
          <div style={{ fontFamily: titulo, fontSize: 70, color: "#fff", letterSpacing: 6, ...contorno(8) }}>{pt ? "NÍVEL" : "LEVEL"}</div>
          <div style={{ fontFamily: titulo, fontSize: c.nomeNivel!.length > 7 ? 190 : 240, lineHeight: 1.05, color: "#fff", ...contorno(22), textShadow: "0 14px 0 rgba(0,0,0,.35)" }}>{c.nomeNivel}</div>
          {c.texto && <div style={{ marginTop: 34, fontFamily: titulo, fontSize: 62, color: AMARELO, background: PRETO, borderRadius: 24, padding: "12px 40px", opacity: interpolate(f, [10, 18], [0, 1], clamp) }}>{c.texto}</div>}
        </AbsoluteFill>
      )}
      {c.tipo === "outro" && (
        <>
          <div style={{ position: "absolute", left: 0, right: 0, top: 50, textAlign: "center", fontFamily: titulo, fontSize: 92, lineHeight: 1.08, color: "#fff", ...contorno(12), textShadow: "0 8px 0 rgba(0,0,0,.3)", scale: String(0.8 + 0.2 * entra) }}>
            {pt ? "QUANTOS CASOS VOCÊ " : "HOW MANY DID YOU "}<span style={{ color: VERMELHO }}>{pt ? "RESOLVEU" : "SOLVE"}</span>?
          </div>
          <div style={{ position: "absolute", left: 0, right: 0, top: 176, textAlign: "center", fontFamily: texto, fontWeight: 900, fontSize: 48, color: PRETO }}>{pt ? "Comente o seu placar e resolva o próximo:" : "Comment your score and solve the next one:"}</div>
        </>
      )}
      {c.tipo === "cta" && (
        <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", flexDirection: "column", padding: 60 }}>
          <div style={{ fontFamily: titulo, fontSize: 150, color: "#fff", ...contorno(16), scale: String(0.7 + 0.3 * entra) }}>{pt ? "ACERTOU?" : "GOT IT?"}</div>
          <div style={{ marginTop: 30, fontFamily: titulo, fontSize: 66, lineHeight: 1.15, color: PRETO, background: AMARELO, border: `6px solid ${PRETO}`, borderRadius: 26, padding: "16px 34px", textAlign: "center" }}>{pt ? <>COMENTE O NÚMERO<br />E SE INSCREVA</> : <>COMMENT THE NUMBER<br />AND SUBSCRIBE</>}</div>
          <Img src={staticFile("mascote/bolinha/comemorando.png")} style={{ marginTop: 40, width: 760, translate: `0 ${Math.sin(f / 7) * 8}px` }} />
        </AbsoluteFill>
      )}
      {c.tipo === "nivel" && <><Audio src={staticFile("sfx/whoosh.wav")} volume={0.8} /><Sequence from={6} layout="none"><Audio src={staticFile("sfx/nivel.wav")} volume={0.6} /></Sequence></>}
      {c.audio && <Sequence from={c.tipo === "nivel" ? 10 : 2} layout="none"><Audio src={staticFile(c.audio)} /></Sequence>}
    </AbsoluteFill>
  );
};

const Base: React.FC<{ dados: DadosDet; layout: Layout }> = ({ dados, layout }) => (
  <LayoutCtx.Provider value={layout}>
    <TextosCtx.Provider value={dados.textos}>
      <AbsoluteFill style={{ background: PRETO }}>
        <Audio src={staticFile(`musica/${dados.musica ?? "treasure-hunt.mp3"}`)} loop volume={0.07} />
        {dados.cenas.map((c, i) => (
          <Sequence key={i} from={c.from} durationInFrames={c.dur}>
            {c.tipo === "caso" ? <Caso c={c} /> : <Painel c={c} />}
          </Sequence>
        ))}
      </AbsoluteFill>
    </TextosCtx.Provider>
  </LayoutCtx.Provider>
);
export const DetetiveClaro: React.FC<{ dados: DadosDet }> = ({ dados }) => <Base dados={dados} layout={H} />;
export const DetetiveClaroShort: React.FC<{ dados: DadosDet }> = ({ dados }) => <Base dados={dados} layout={V} />;

// ───────── Miniaturas (1280x720): 3 MODELOS diferentes para o A/B ─────────
export type ThumbClaro =
  | { modelo: "caso"; caso: CenaDet }
  | { modelo: "falas"; caso: CenaDet; pergunta: string[]; baloes: string[] }
  | { modelo: "grade"; casos: CenaDet[]; rotulos: string[]; selo: string[] };

const Faixa: React.FC<{ p: string[]; h: number; tam: number }> = ({ p, h, tam }) => (
  <div style={{ position: "absolute", left: 0, top: 0, width: 1280, height: h, background: VERMELHO, borderBottom: `8px solid ${PRETO}`, boxSizing: "border-box", display: "flex", alignItems: "center", justifyContent: "center" }}>
    <Pergunta p={p} tam={tam} />
  </div>
);

export const DetetiveClaroThumb: React.FC<{ t: ThumbClaro }> = ({ t }) => {
  if (t.modelo === "grade") {
    // C: grade com 4 casos e selo no centro
    return (
      <AbsoluteFill style={{ background: PRETO }}>
        {t.casos.map((c, i) => (
          <div key={i} style={{ position: "absolute", left: (i % 2) * 644, top: Math.floor(i / 2) * 364, width: 636, height: 356, overflow: "hidden" }}>
            <Img src={staticFile(c.imagem!)} style={{ width: "100%", height: "100%", objectFit: "cover", scale: "1.22", transformOrigin: "50% 62%" }} />
            <div style={{ position: "absolute", [i % 2 ? "right" : "left"]: 0, [i < 2 || i === 3 ? "top" : "bottom"]: 0, background: VERMELHO, border: `6px solid ${PRETO}`, fontFamily: titulo, fontSize: 62, lineHeight: 1, color: i % 2 ? AMARELO : "#fff", padding: "8px 18px", ...contorno(7) }}>{t.rotulos[i]}</div>
          </div>
        ))}
        <div style={{ position: "absolute", left: 640, top: 360, translate: "-50% -50%", width: 290, height: 290, borderRadius: "50%", background: AMARELO, border: `12px solid ${PRETO}`, boxShadow: "0 12px 0 rgba(0,0,0,.4)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", rotate: "-6deg" }}>
          <div style={{ fontFamily: titulo, fontSize: 150, lineHeight: 0.95, color: VERMELHO, ...contorno(10) }}>{t.selo[0]}</div>
          <div style={{ fontFamily: titulo, fontSize: 58, lineHeight: 1, color: PRETO }}>{t.selo[1]}</div>
        </div>
      </AbsoluteFill>
    );
  }
  const c = t.caso, FH = 168, AH = 720 - FH; // área do desenho abaixo da faixa
  const falas = t.modelo === "falas";
  // o desenho ocupa a largura toda (1280x720) e desce/sobe para caber: mostra as cabeças logo abaixo da faixa
  const topoCabeca = Math.min(...c.numY!) * 720 - 60;
  const desloca = Math.max(-(720 - AH), Math.min(0, -topoCabeca + 70));
  const p = falas ? t.pergunta : c.pergunta!;
  return (
    <AbsoluteFill style={{ background: PRETO }}>
      <div style={{ position: "absolute", left: 0, top: FH, width: 1280, height: AH, overflow: "hidden" }}>
        <Img src={staticFile(c.imagem!)} style={{ position: "absolute", left: 0, top: desloca, width: 1280, height: 720 }} />
        {c.posX!.map((x, i) => <Numero key={i} n={i + 1} x={x * 1280} y={Math.max(66, c.numY![i] * 720 + desloca - 8)} d={118} />)}
        {falas && c.posX!.map((x, i) => { const cx = ((i + 0.5) / c.posX!.length) * 1280, dx = Math.max(-110, Math.min(110, x * 1280 - cx)); return (
          <div key={`b${i}`} style={{ position: "absolute", left: cx, top: AH - 150, translate: "-50% 0", background: "#fff", border: `8px solid ${PRETO}`, borderRadius: 30, padding: "10px 26px", fontFamily: titulo, fontSize: 62, lineHeight: 1.05, color: PRETO, whiteSpace: "nowrap", boxShadow: "0 10px 0 rgba(0,0,0,.35)" }}>
            {t.baloes[i]}
            <div style={{ position: "absolute", left: `calc(50% + ${dx}px)`, top: -30, translate: "-50% 0", width: 0, height: 0, borderLeft: "20px solid transparent", borderRight: "20px solid transparent", borderBottom: `28px solid ${PRETO}` }} />
          </div>
        ); })}
      </div>
      <Faixa p={p} h={FH} tam={p.join(" ").length > 21 ? 78 : 92} />
    </AbsoluteFill>
  );
};
