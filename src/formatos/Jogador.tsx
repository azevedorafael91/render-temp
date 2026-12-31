// Formato "Adivinhe o jogador pelo clube e país" (015+).
// Item: bandeira + país e a trajetória de clubes (escudo livre do Commons ou escudo desenhado) → silhueta da foto com "?"
// → contagem → foto real (Wikimedia Commons, licença livre) + nome + curiosidade. Sem mascote: a tela inteira é das pistas (decisão do usuário, 23/11).
// Componente isolado de propósito: não depende de FatoOuFake/NaoDiga/Quiz.
import React, { createContext, useContext } from "react";
import { AbsoluteFill, Img, Sequence, staticFile, useCurrentFrame, useVideoConfig, interpolate, spring } from "remotion";
import { Html5Audio as Audio } from "remotion";
import { loadFont } from "@remotion/google-fonts/ArchivoBlack";

const { fontFamily: titulo } = loadFont("normal", { weights: ["400"], subsets: ["latin", "latin-ext"] });
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const AMARELO = "#FFD60A", AZUL = "#1D4ED8", ESCURO = "rgba(8,14,32,.86)", VERDE = "#16A34A";

type Clube = { id: string; pt: string; en: string; cores: [string, string]; sigla: string; img: string | null };
export type CenaJ = {
  tipo: "intro" | "nivel" | "item" | "outro" | "gancho" | "cta" | "inscricao"; from: number; dur: number; audio?: string;
  n?: number; total?: number; nivel?: string; nomeNivel?: string; cor?: string; conta?: number; quebra?: boolean;
  jogador?: string; pais?: string; bandeira?: string; clubes?: Clube[]; foto?: string | null; pergunta?: string; curiosidade?: string;
  audioA?: string; audioB?: string; leitura?: number; revela?: number; texto?: string;
};
export type TextosJ = { titulo: [string, string]; pista: string; fim: string; bolinha: [string, string]; comoJogar: string; nomesNivel: Record<string, string>; inscrevase?: string; inscricaoTela?: string };
export type DadosJ = { fps: number; total: number; cenas: CenaJ[]; textos: TextosJ; musica?: string; lang?: string };

type Layout = { vertical: boolean };
const HORIZONTAL: Layout = { vertical: false };
const VERTICAL: Layout = { vertical: true };
const LayoutCtx = createContext<Layout>(HORIZONTAL);
const TextosCtx = createContext<TextosJ | null>(null);
const useTextos = () => useContext(TextosCtx)!;

// gramado com faixas + arquibancada escura no alto + luz de estádio
const Estadio: React.FC = () => {
  const f = useCurrentFrame();
  const { vertical } = useContext(LayoutCtx);
  const faixas = "repeating-linear-gradient(90deg, #2f9e44 0 120px, #37b24d 120px 240px)";
  return (
    <AbsoluteFill style={{ background: "#0b1a33" }}>
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% -10%, #3b5b9a 0%, #13254a 45%, #0b1a33 75%)" }} />
      {[0.18, 0.5, 0.82].map((x, i) => (
        <div key={i} style={{ position: "absolute", left: `${x * 100}%`, top: -60, width: 220, height: 220, translate: "-50% 0", borderRadius: "50%",
          background: "radial-gradient(circle, rgba(255,255,255,.9) 0%, rgba(255,255,230,.25) 35%, transparent 70%)", opacity: 0.75 + 0.1 * Math.sin(f / 15 + i) }} />
      ))}
      <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: vertical ? "34%" : "42%", background: faixas,
        transform: "perspective(900px) rotateX(38deg)", transformOrigin: "50% 100%", boxShadow: "inset 0 40px 60px rgba(0,0,0,.35)" }} />
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 60%, transparent 50%, rgba(0,0,0,.35) 100%)" }} />
    </AbsoluteFill>
  );
};

// escudo: imagem livre do Commons ou escudo desenhado (cores + sigla), nunca o logo oficial não livre
const Escudo: React.FC<{ c: Clube; tam: number; lang: string }> = ({ c, tam, lang }) => {
  const nome = lang === "pt" ? c.pt : c.en;
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8, width: tam * 1.35 }}>
      <div style={{ width: tam, height: tam, display: "flex", alignItems: "center", justifyContent: "center", background: "#fff", borderRadius: 24, boxShadow: "0 8px 18px rgba(0,0,0,.35)" }}>
        {c.img ? <Img src={staticFile(c.img)} style={{ width: tam * 0.82, height: tam * 0.82, objectFit: "contain" }} /> : (
          <svg width={tam * 0.8} height={tam * 0.8} viewBox="0 0 100 100">
            <defs><clipPath id={`e-${c.id}`}><path d="M10 8 H90 V48 C90 74 70 88 50 96 C30 88 10 74 10 48 Z" /></clipPath></defs>
            <g clipPath={`url(#e-${c.id})`}>
              <rect x="0" y="0" width="100" height="100" fill={c.cores[0]} />
              <rect x="0" y="0" width="50" height="100" fill={c.cores[1]} opacity={0.9} />
            </g>
            <path d="M10 8 H90 V48 C90 74 70 88 50 96 C30 88 10 74 10 48 Z" fill="none" stroke="#111" strokeWidth="4" />
            <text x="50" y="58" textAnchor="middle" fontFamily={titulo} fontSize={c.sigla.length > 3 ? 19 : 26} fill="#fff" stroke="#111" strokeWidth="3" paintOrder="stroke">{c.sigla}</text>
          </svg>
        )}
      </div>
      <div style={{ fontFamily: titulo, fontSize: nome.length > 14 ? tam * 0.15 : tam * 0.18, color: "#fff", textAlign: "center", lineHeight: 1.05, textShadow: "0 3px 6px rgba(0,0,0,.6)", WebkitTextStroke: `${Math.max(2, tam * 0.025)}px #0b1630`, paintOrder: "stroke" }}>{nome}</div>
    </div>
  );
};

const Topo: React.FC<{ c: CenaJ }> = ({ c }) => {
  const L = useContext(LayoutCtx);
  const T = useTextos();
  return (
    <div style={{ position: "absolute", top: L.vertical ? 130 : 28, left: L.vertical ? "50%" : 36, translate: L.vertical ? "-50% 0" : undefined, display: "flex", alignItems: "center", gap: 14,
      fontFamily: titulo, fontSize: 32, padding: "10px 18px", borderRadius: 18, background: ESCURO, color: "#fff", whiteSpace: "nowrap" }}>
      <span style={{ background: AMARELO, color: "#111", padding: "4px 16px", borderRadius: 12 }}>⚽ {T.titulo[0]} {T.titulo[1]}</span>
      {!L.vertical && <span style={{ paddingLeft: 14, borderLeft: "2px solid rgba(255,255,255,.25)" }}>{c.n}<span style={{ color: "#9fb3d8" }}>/{c.total}</span></span>}
      {!L.vertical && c.cor && <span style={{ color: c.cor, fontSize: 26 }}>● {c.nomeNivel ?? ""}</span>}
    </div>
  );
};

// "?" centralizado na cabeça da silhueta (viewBox 100x115, cabeça em y=40, raio 19, desenho alinhado embaixo)
const Interrogacao: React.FC<{ w: number; h: number; f: number }> = ({ w, h, f }) => {
  const k = Math.min(w / 100, h / 115), cabeca = h - 115 * k + 40 * k, tam = 30 * k;
  return (
    <div style={{ position: "absolute", left: 0, width: w, top: cabeca - tam * 0.55, textAlign: "center", fontFamily: titulo, fontSize: tam, lineHeight: 1, color: AMARELO,
      textShadow: "0 4px 0 rgba(0,0,0,.5)", scale: String(1 + 0.05 * Math.sin(f / 5)) }}>?</div>
  );
};

// cartão da foto: silhueta com "?" até a revelação
const Foto: React.FC<{ c: CenaJ; revelado: boolean; s: number; w: number; h: number }> = ({ c, revelado, s, w, h }) => {
  const f = useCurrentFrame();
  return (
    <div style={{ position: "relative", width: w, height: h, borderRadius: 30, overflow: "hidden", border: `8px solid ${revelado ? AMARELO : "#fff"}`, background: "linear-gradient(180deg,#d9e4ff,#8fa8e0)",
      boxShadow: "0 18px 40px rgba(0,0,0,.45)", scale: revelado ? String(interpolate(s, [0, 1], [0.92, 1])) : "1" }}>
      {!revelado ? (
        // silhueta genérica de jogador (a foto só aparece na revelação)
        <svg width={w - 16} height={h - 16} viewBox="0 0 100 115" preserveAspectRatio="xMidYMax meet" style={{ position: "absolute", bottom: 0, left: 0 }}>
          <circle cx="50" cy="40" r="19" fill="#0b1630" />
          <path d="M8 115 C8 82 24 66 50 66 C76 66 92 82 92 115 Z" fill="#0b1630" />
        </svg>
      ) : c.foto ? (
        <Img src={staticFile(c.foto)} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 18%" }} />
      ) : (
        <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: titulo, fontSize: w * 0.3, color: revelado ? AZUL : "#111" }}>
          {revelado ? c.jogador!.split(" ").map((p) => p[0]).join("").slice(0, 2) : ""}
        </div>
      )}
      {!revelado && (
        <Interrogacao w={w - 16} h={h - 16} f={f} />
      )}
    </div>
  );
};

const Item: React.FC<{ c: CenaJ }> = ({ c }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const L = useContext(LayoutCtx);
  const T = useTextos();
  const lang = T.pista === "PAÍS + CLUBES" ? "pt" : "en";
  const leitura = c.leitura!, revela = c.revela!;
  const revelado = f >= revela, contando = f >= leitura && !revelado;
  const restante = Math.max(0, Math.ceil((revela - f) / fps));
  const s = spring({ frame: f - revela, fps, config: { damping: 9, stiffness: 200 } });
  const cur = interpolate(f, [revela + fps * 1.0, revela + fps * 1.6], [0, 1], clamp);
  const nClubes = c.clubes!.length;
  // entrada escalonada: bandeira, depois cada clube
  const entra = (k: number) => spring({ frame: f - 3 - k * 7, fps, config: { damping: 12, stiffness: 170 } });

  const bandeira = (
    <div style={{ display: "flex", alignItems: "center", gap: 22, scale: String(entra(0)), opacity: entra(0) }}>
      <Img src={staticFile(c.bandeira!)} style={{ height: L.vertical ? 130 : 150, borderRadius: 12, boxShadow: "0 8px 18px rgba(0,0,0,.4)", border: "4px solid #fff" }} />
      <span style={{ fontFamily: titulo, fontSize: c.pais!.length > 12 ? (L.vertical ? 50 : 64) : (L.vertical ? 64 : 84), color: "#fff", textShadow: "0 4px 10px rgba(0,0,0,.6)" }}>{c.pais}</span>
    </div>
  );
  const tamE = L.vertical ? (nClubes > 3 ? 165 : 210) : nClubes > 3 ? 150 : 190;
  const clubes = (
    <div style={{ display: "flex", alignItems: "flex-start", gap: 4 }}>
      {c.clubes!.map((cl, k) => (
        <React.Fragment key={cl.id}>
          {k > 0 && <span style={{ fontFamily: titulo, fontSize: nClubes > 3 ? 42 : 60, color: AMARELO, marginTop: tamE * 0.28, opacity: entra(k + 1) }}>➜</span>}
          <div style={{ scale: String(entra(k + 1)), opacity: entra(k + 1) }}><Escudo c={cl} tam={tamE} lang={lang} /></div>
        </React.Fragment>
      ))}
    </div>
  );
  const contagem = contando && (
    <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
      <div style={{ width: 150, height: 150, borderRadius: "50%", background: ESCURO, border: `10px solid ${AMARELO}`, display: "flex", alignItems: "center", justifyContent: "center",
        fontFamily: titulo, fontSize: 86, color: "#fff", scale: String(1 + 0.06 * Math.sin(f / 3)) }}>{restante}</div>
      <span style={{ fontFamily: titulo, fontSize: 44, color: "#fff", textShadow: "0 4px 10px rgba(0,0,0,.6)" }}>{lang === "pt" ? "QUEM É?" : "WHO IS HE?"}</span>
    </div>
  );
  const resposta = revelado && (
    <div style={{ display: "flex", flexDirection: "column", alignItems: L.vertical ? "center" : "flex-start", gap: 14, maxWidth: L.vertical ? 960 : 1080 }}>
      <div style={{ fontFamily: titulo, fontSize: c.jogador!.length > 14 ? 72 : L.vertical ? 104 : 92, color: "#111", background: AMARELO, padding: "4px 26px", borderRadius: 18, whiteSpace: "nowrap",
        scale: String(interpolate(s, [0, 1], [0.4, 1])), boxShadow: "0 10px 0 #a16207" }}>{c.jogador!.toUpperCase()}</div>
      <div style={{ fontFamily: titulo, fontSize: L.vertical ? 48 : 40, lineHeight: 1.22, color: "#fff", background: ESCURO, padding: "14px 20px", borderRadius: 16,
        textAlign: L.vertical ? "center" : "left", clipPath: `inset(0 ${(1 - cur) * 100}% 0 0)` }}>💡 {c.curiosidade}</div>
    </div>
  );

  return (
    <AbsoluteFill>
      <Topo c={c} />
      {L.vertical ? (
        <div style={{ position: "absolute", top: 220, bottom: 150, left: 0, right: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "space-evenly" }}>
          <Foto c={c} revelado={revelado} s={s} w={720} h={860} />
          {revelado ? resposta : <>{bandeira}{clubes}{contagem}</>}
        </div>
      ) : (
        <>
          <div style={{ position: "absolute", left: 50, top: 130, width: 1820, height: 910, borderRadius: 40, background: "rgba(8,14,32,.55)", border: "3px solid rgba(255,255,255,.18)" }} />
          <div style={{ position: "absolute", left: 100, top: 180 }}><Foto c={c} revelado={revelado} s={s} w={600} h={810} /></div>
          <div style={{ position: "absolute", left: 770, top: 190, width: 1080, display: "flex", flexDirection: "column", gap: 44 }}>
            {bandeira}
            {clubes}
          </div>
          <div style={{ position: "absolute", left: 770, top: revelado ? 700 : 790, right: 70 }}>{revelado ? resposta : contagem}</div>
        </>
      )}
      {c.quebra && !L.vertical && <Bolinha c={c} />}
      <Audio src={staticFile("sfx/whoosh.wav")} volume={0.6} />
      <Sequence from={4} layout="none"><Audio src={staticFile(c.audioA!)} /></Sequence>
      {Array.from({ length: c.conta! }, (_, i) => leitura + i * fps).map((t) => (
        <Sequence key={t} from={t} durationInFrames={10} layout="none"><Audio src={staticFile("sfx/tick.wav")} volume={0.75} /></Sequence>
      ))}
      <Sequence from={revela} layout="none"><Audio src={staticFile("sfx/revela.wav")} volume={0.7} /></Sequence>
      <Sequence from={revela + 8} layout="none"><Audio src={staticFile(c.audioB!)} /></Sequence>
    </AbsoluteFill>
  );
};

// quebra de ritmo: bolinha de energia com o placar parcial, durante a revelação
const Bolinha: React.FC<{ c: CenaJ }> = ({ c }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const T = useTextos();
  const ini = c.revela! + 16, fim = c.dur - 6;
  if (f < ini || f > fim) return null;
  const entra = spring({ frame: f - ini, fps, config: { damping: 10, stiffness: 160 } });
  const sai = interpolate(f, [fim - 8, fim], [1, 0], clamp);
  const expr = ["dica", "rindo", "comemorando", "surpresa", "pensando"][(c.n! / 5 - 1) % 5];
  return (
    <div style={{ position: "absolute", left: 1260, top: 20, opacity: sai, translate: `0 ${(1 - entra) * -320 + Math.sin(f / 7) * 10}px`, display: "flex", alignItems: "center", gap: 6 }}>
      <Img src={staticFile(`mascote/bolinha/${expr}.png`)} style={{ width: 240, height: 200, objectFit: "cover", objectPosition: "50% 42%", scale: "1.55", marginRight: -30 }} />
      <div style={{ position: "relative", zIndex: 1, fontFamily: titulo, fontSize: 28, lineHeight: 1.15, color: "#0b1220", background: "#fff", padding: "12px 18px", borderRadius: 18, boxShadow: "0 8px 20px rgba(0,0,0,.25)", whiteSpace: "nowrap" }}>
        {T.bolinha[0].replace("{n}", String(c.n))}<br /><span style={{ fontSize: 22, color: "#475569" }}>{T.bolinha[1]}</span>
      </div>
      <Sequence from={ini} durationInFrames={20} layout="none"><Audio src={staticFile("sfx/nivel.wav")} volume={0.35} /></Sequence>
    </div>
  );
};

const Painel: React.FC<{ c: CenaJ }> = ({ c }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const T = useTextos();
  const L = useContext(LayoutCtx);
  const pt = T.pista === "PAÍS + CLUBES";
  const e = spring({ frame: f - 3, fps, config: { damping: 11, stiffness: 160 } });
  const conteudo =
    c.tipo === "nivel" ? (
      <>
        <span style={{ fontSize: 48, color: "#fff" }}>{pt ? "NÍVEL" : "LEVEL"}</span>
        <span style={{ fontSize: 130, color: c.cor, textShadow: "0 6px 0 rgba(0,0,0,.35)" }}>{c.nomeNivel}</span>
        <span style={{ fontSize: 52, color: "#fff" }}>⏱️ {c.conta}s</span>
      </>
    )
    : c.tipo === "inscricao" ? (
      // pedido de inscrição no fim do nível fácil (~3 min), quando ainda há ~50% do público (retenção dos longos PT, 28/11)
      <>
        <span style={{ fontSize: 64, color: AMARELO, lineHeight: 1.1, textShadow: "0 6px 0 rgba(0,0,0,.4)" }}>{T.inscricaoTela}</span>
        <div style={{ marginTop: 40, fontSize: 92, color: "#fff", background: "#E11D2A", padding: "18px 56px", borderRadius: 22, boxShadow: "0 10px 0 #7f1d1d",
          scale: String(1 + 0.05 * Math.sin(f / 5)) }}>▶ {T.inscrevase} 🔔</div>
      </>
    )
    : c.tipo === "outro" || c.tipo === "cta" ? <span style={{ fontSize: 76, color: "#fff" }}>{T.fim}</span>
    : c.tipo === "gancho" ? <span style={{ fontSize: L.vertical ? 84 : 80, color: AMARELO, lineHeight: 1.05, textShadow: "0 6px 0 rgba(0,0,0,.5)" }}>⚽<br />{c.texto}</span>
    : (
      <>
        <span style={{ fontSize: 80 }}>⚽</span>
        <span style={{ fontSize: 110, color: "#fff", lineHeight: 1 }}>{T.titulo[0]}</span>
        <span style={{ fontSize: 110, color: AMARELO, lineHeight: 1 }}>{T.titulo[1]}</span>
        <span style={{ fontSize: 40, color: "#fff", background: VERDE, padding: "6px 20px", borderRadius: 14, marginTop: 16 }}>{T.pista}</span>
      </>
    );
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", left: 60, right: 60, top: L.vertical ? 360 : 150, height: L.vertical ? 1100 : 820, display: "flex", flexDirection: "column",
        alignItems: "center", justifyContent: "center", textAlign: "center", fontFamily: titulo, scale: String(e), padding: 30, borderRadius: 40, background: "rgba(8,14,32,.55)" }}>{conteudo}</div>
      {c.tipo === "nivel" && <><Audio src={staticFile("sfx/whoosh.wav")} volume={0.8} /><Sequence from={6} layout="none"><Audio src={staticFile("sfx/nivel.wav")} volume={0.6} /></Sequence></>}
      <Sequence from={c.tipo === "nivel" ? 10 : 2} layout="none"><Audio src={staticFile(c.audio!)} /></Sequence>
    </AbsoluteFill>
  );
};

const Base: React.FC<{ dados: DadosJ; layout: Layout }> = ({ dados, layout }) => {
  const cenas = dados.cenas.map((c) => (c.tipo === "item" ? { ...c, nomeNivel: dados.textos.nomesNivel[c.nivel!] } : c));
  return (
    <LayoutCtx.Provider value={layout}>
      <TextosCtx.Provider value={dados.textos}>
        <AbsoluteFill>
          <Audio src={staticFile(`musica/${dados.musica ?? "treasure-hunt.mp3"}`)} loop volume={0.08} />
          <Estadio />
          {cenas.map((c, i) => (
            <Sequence key={i} from={c.from} durationInFrames={c.dur}>{c.tipo === "item" ? <Item c={c} /> : <Painel c={c} />}</Sequence>
          ))}
        </AbsoluteFill>
      </TextosCtx.Provider>
    </LayoutCtx.Provider>
  );
};
export const Jogador: React.FC<{ dados: DadosJ }> = ({ dados }) => <Base dados={dados} layout={HORIZONTAL} />;
export const JogadorShort: React.FC<{ dados: DadosJ }> = ({ dados }) => <Base dados={dados} layout={VERTICAL} />;

// Miniatura (1280x720) no padrão do nicho: fundo amarelo/azul, bandeira + escudo → silhueta com "?"
export const JogadorThumb: React.FC<{ faixa: string; linha: string; bandeira: string; clubes: Clube[]; foto: string; lang: string }> = ({ faixa, linha, bandeira, clubes, foto, lang }) => (
  <AbsoluteFill style={{ width: 1920, height: 1080, scale: String(1280 / 1920), transformOrigin: "0 0", background: `linear-gradient(135deg, ${AMARELO} 0 52%, ${AZUL} 52% 100%)` }}>
    <LayoutCtx.Provider value={HORIZONTAL}>
      <div style={{ position: "absolute", left: 60, top: 40, fontFamily: titulo, fontSize: 92, color: "#fff", background: "#111", padding: "8px 34px", borderRadius: 24, rotate: "-3deg" }}>{faixa}</div>
      <div style={{ position: "absolute", left: 70, top: 330, display: "flex", alignItems: "center", gap: 30 }}>
        <Img src={staticFile(bandeira)} style={{ height: 250, borderRadius: 14, border: "6px solid #fff", boxShadow: "0 12px 24px rgba(0,0,0,.4)" }} />
        <span style={{ fontFamily: titulo, fontSize: 110, color: "#E11D48", WebkitTextStroke: "6px #fff", paintOrder: "stroke" }}>+</span>
        <Escudo c={clubes[1] ?? clubes[0]} tam={270} lang={lang} />
        <span style={{ fontFamily: titulo, fontSize: 150, color: "#E11D48", WebkitTextStroke: "6px #fff", paintOrder: "stroke" }}>➜</span>
      </div>
      <div style={{ position: "absolute", right: 80, top: 200, width: 500, height: 650, borderRadius: 36, overflow: "hidden", border: "10px solid #fff", background: "#cfd9f5", boxShadow: "0 20px 40px rgba(0,0,0,.45)" }}>
        <svg width={480} height={630} viewBox="0 0 100 115" preserveAspectRatio="xMidYMax meet" style={{ position: "absolute", bottom: 0, left: 0 }}>
          <circle cx="50" cy="40" r="19" fill="#0b1630" />
          <path d="M8 115 C8 82 24 66 50 66 C76 66 92 82 92 115 Z" fill="#0b1630" />
        </svg>
        <Interrogacao w={480} h={630} f={0} />
      </div>
      <div style={{ position: "absolute", left: 90, bottom: 60, fontFamily: titulo, fontSize: 120, color: "#fff", WebkitTextStroke: "10px #111", paintOrder: "stroke" }}>{linha}</div>
    </LayoutCtx.Provider>
  </AbsoluteFill>
);
