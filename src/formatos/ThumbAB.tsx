// Miniaturas novas para o "Testar e comparar" (A/B) do YouTube nos longos antigos (001–012).
// Regra do canal: cena própria com mascote, pergunta de 2 a 4 palavras, cor de fundo própria e texto grande (TV).
// Cada longo ganha 2 variações (A = inventor, B = bolinha de energia) definidas em src/data/thumbs-ab.json.
import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { loadFont } from "@remotion/google-fonts/LuckiestGuy";

const { fontFamily: titulo } = loadFont("normal", { weights: ["400"], subsets: ["latin", "latin-ext"] });

export type ThumbABProps = {
  mascote: "inventor" | "bolinha"; pose: string; cor: string; cor2: string; emojis: string[]; pergunta: string; selo: string; pista?: string; foto?: string; silhueta?: boolean;
};

export const ThumbAB: React.FC<ThumbABProps> = ({ mascote, pose, cor, cor2, emojis, pergunta, selo, pista, foto, silhueta }) => {
  const inv = mascote === "inventor";
  const tamEmoji = emojis.length > 2 ? 190 : emojis.length === 2 ? 230 : 290;
  return (
    <AbsoluteFill style={{ width: 1920, height: 1080, scale: String(1280 / 1920), transformOrigin: "0 0", overflow: "hidden",
      background: `radial-gradient(circle at 72% 45%, ${cor2} 0%, ${cor} 62%)` }}>
      {/* raios de fundo */}
      <AbsoluteFill style={{ background: `repeating-conic-gradient(from 0deg at 72% 45%, rgba(255,255,255,.10) 0deg 9deg, transparent 9deg 22deg)` }} />
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 50%, transparent 55%, rgba(0,0,0,.35) 100%)" }} />
      {/* mascote grande à direita */}
      <Img src={staticFile(`mascote/${mascote}/${pose}.png`)} style={{ position: "absolute", width: inv ? 2050 : 1900, height: inv ? 1145 : 1061,
        left: inv ? 640 : 500, top: inv ? -40 : 30, filter: "drop-shadow(0 20px 30px rgba(0,0,0,.45))" }} />
      {/* cartão com os emojis / pista */}
      <div style={{ position: "absolute", left: 70, top: 190, display: "flex", flexDirection: "column", alignItems: "center", gap: 16, padding: "28px 40px",
        background: "#fff", borderRadius: 44, boxShadow: "0 18px 0 rgba(0,0,0,.25)", rotate: "-3deg", maxWidth: 1000 }}>
        {foto && (
          <div style={{ position: "relative", width: 560, height: 430, borderRadius: 30, overflow: "hidden", background: silhueta ? "#fff" : "#ddd" }}>
            <Img src={staticFile(foto)} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 18%", filter: silhueta ? "blur(22px) brightness(0.75) saturate(1.3)" : "saturate(1.15) contrast(1.05)", scale: silhueta ? "1.15" : undefined }} />
            {silhueta && <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: titulo, fontSize: 330, color: "#FFD60A", WebkitTextStroke: "10px #111", paintOrder: "stroke fill" }}>?</div>}
          </div>
        )}
        <div style={{ display: emojis.length ? "flex" : "none", gap: 22 }}>{emojis.map((e, i) => e.startsWith("flags-hd/") ? <Img key={i} src={staticFile(e)} style={{ height: tamEmoji * 1.05, boxShadow: "0 4px 10px rgba(0,0,0,.25)" }} /> : <Img key={i} src={staticFile(e)} style={{ width: tamEmoji, height: tamEmoji }} />)}</div>
        {pista && <div style={{ fontFamily: titulo, fontSize: !emojis.length && !foto ? 230 : pista.length > 22 ? 58 : 84, color: "#111", letterSpacing: pista.includes("_") ? 10 : 1, textAlign: "center", lineHeight: 1.05 }}>{pista}</div>}
      </div>
      {/* pergunta curta */}
      <div style={{ position: "absolute", left: 60, bottom: 50, fontFamily: titulo, fontSize: pergunta.length > 13 ? 150 : 184, lineHeight: 0.95, color: "#fff",
        WebkitTextStroke: "10px #111", paintOrder: "stroke fill", textShadow: "0 14px 0 rgba(0,0,0,.45)", maxWidth: 1300 }}>{pergunta}</div>
      {/* selo */}
      <div style={{ position: "absolute", left: 60, top: 46, fontFamily: titulo, fontSize: 78, color: "#111", background: "#FFD60A", padding: "14px 32px 4px",
        borderRadius: 22, rotate: "-4deg", boxShadow: "0 10px 0 #a16207" }}>{selo}</div>
    </AbsoluteFill>
  );
};
