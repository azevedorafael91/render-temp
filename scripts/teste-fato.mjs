// Prepara a CENA DE TESTE do formato "Fato ou Fake" (013) com o mascote inventor.
// Gera a narração (Edge TTS, grátis), o efeito "fake" e a linha do tempo em src/data/teste-fato.json.
// Uso: node scripts/teste-fato.mjs   →  depois: npx remotion render Teste-FatoOuFake out/teste-fato.mp4
import fs from "fs";
import path from "path";
import { MsEdgeTTS, OUTPUT_FORMAT } from "msedge-tts";

const FPS = 24, PUB = "public", BITRATE = 96000;
const VOZ = "pt-BR-AntonioNeural"; // o inventor narra (voz masculina)
const dir = `${PUB}/teste013`;
fs.mkdirSync(dir, { recursive: true });
const durSeg = (f) => (fs.statSync(f).size * 8) / BITRATE;
const fr = (s) => Math.round(s * FPS);

async function falar(texto, nome) {
  const arq = `${dir}/${nome}.mp3`;
  if (fs.existsSync(arq) && fs.statSync(arq).size > 1000) return arq;
  for (let t = 1; t <= 3; t++) {
    try {
      const tts = new MsEdgeTTS();
      await tts.setMetadata(VOZ, OUTPUT_FORMAT.AUDIO_24KHZ_96KBITRATE_MONO_MP3);
      const { audioFilePath } = await tts.toFile(path.resolve(dir), texto, { rate: "+8%" });
      fs.renameSync(audioFilePath, arq);
      tts.close?.();
      return arq;
    } catch (e) { if (t === 3) throw e; await new Promise((r) => setTimeout(r, 1500)); }
  }
}

// efeito "errou/fake": buzina grave sintetizada (sem direitos autorais)
function buzz() {
  const arq = `${PUB}/sfx/fake.wav`;
  if (fs.existsSync(arq)) return;
  const sr = 44100, n = Math.floor(sr * 0.55), buf = Buffer.alloc(44 + n * 2);
  buf.write("RIFF", 0); buf.writeUInt32LE(36 + n * 2, 4); buf.write("WAVEfmt ", 8); buf.writeUInt32LE(16, 16);
  buf.writeUInt16LE(1, 20); buf.writeUInt16LE(1, 22); buf.writeUInt32LE(sr, 24); buf.writeUInt32LE(sr * 2, 28);
  buf.writeUInt16LE(2, 32); buf.writeUInt16LE(16, 34); buf.write("data", 36); buf.writeUInt32LE(n * 2, 40);
  for (let i = 0; i < n; i++) {
    const t = i / sr, env = Math.min(1, t * 40) * Math.exp(-t * 2.2);
    const v = (Math.sign(Math.sin(2 * Math.PI * 140 * t)) * 0.6 + Math.sign(Math.sin(2 * Math.PI * 147 * t)) * 0.4) * env * 0.28;
    buf.writeInt16LE(Math.round(v * 32000), 44 + i * 2);
  }
  fs.writeFileSync(arq, buf);
}

const ITENS = [
  { afirmacao: "O polvo tem três corações.", verdade: true, emoji: "🐙",
    explicacao: "É FATO! Dois corações bombeiam sangue para as brânquias e um para o resto do corpo. E o sangue dele é azul!" },
  { afirmacao: "A Muralha da China dá pra ver do espaço a olho nu.", verdade: false, emoji: "🧱",
    explicacao: "É FAKE! Ela é muito comprida, mas estreita demais. Os astronautas confirmam: a olho nu, não dá pra ver." },
];

buzz();
const cenas = [];
let t = 0;
const intro = await falar("Fato ou fake? Eu leio, você decide. Valendo!", "intro");
const dIntro = fr(durSeg(intro) + 0.6);
cenas.push({ tipo: "intro", from: 0, dur: dIntro, audio: "teste013/intro.mp3" });
t += dIntro;
for (const [i, it] of ITENS.entries()) {
  const a = await falar(it.afirmacao, `item${i + 1}-afirmacao`);
  const b = await falar(it.explicacao, `item${i + 1}-explicacao`);
  const leitura = fr(durSeg(a) + 0.4), conta = fr(5), expl = fr(durSeg(b) + 1.0);
  cenas.push({
    tipo: "item", from: t, dur: leitura + conta + expl, n: i + 1, total: ITENS.length,
    afirmacao: it.afirmacao, explicacao: it.explicacao.replace(/^É (FATO|FAKE)! /, ""), verdade: it.verdade, emoji: it.emoji,
    audioA: `teste013/item${i + 1}-afirmacao.mp3`, audioB: `teste013/item${i + 1}-explicacao.mp3`,
    revela: leitura + conta, leitura,
  });
  t += leitura + conta + expl;
}
const outro = await falar("E aí, quantos você acertou? Comenta aqui embaixo!", "outro");
const dOutro = fr(durSeg(outro) + 1.2);
cenas.push({ tipo: "outro", from: t, dur: dOutro, audio: "teste013/outro.mp3" });
t += dOutro;

// emoji (Twemoji) para ilustrar cada afirmação
for (const it of ITENS) {
  const cp = [...it.emoji].map((c) => c.codePointAt(0).toString(16)).filter((c) => c !== "fe0f").join("-");
  const f = `${PUB}/emoji/${cp}.svg`;
  if (!fs.existsSync(f)) { const r = await fetch(`https://cdn.jsdelivr.net/gh/jdecked/twemoji@15.1.0/assets/svg/${cp}.svg`); fs.mkdirSync(`${PUB}/emoji`, { recursive: true }); fs.writeFileSync(f, Buffer.from(await r.arrayBuffer())); }
  it.img = `emoji/${cp}.svg`;
}
cenas.filter((c) => c.tipo === "item").forEach((c, i) => (c.img = ITENS[i].img));
fs.writeFileSync("src/data/teste-fato.json", JSON.stringify({ fps: FPS, total: t, cenas }, null, 1));
console.log(`teste pronto: ${(t / FPS).toFixed(1)} s, ${cenas.length} cenas`);
