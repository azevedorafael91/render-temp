// Prepara um vídeo do formato "Fato ou Fake" (ex.: 013): narração (Edge TTS, grátis), emojis (Twemoji),
// linha do tempo do longo e dos Shorts, nos dois idiomas → src/data/fato-<id>.json
// Uso: node scripts/preparar-fato.mjs 013-fato-ou-fake
import fs from "fs";
import path from "path";
import { MsEdgeTTS, OUTPUT_FORMAT } from "msedge-tts";

const nome = process.argv[2];
if (!nome) throw new Error("Informe o vídeo, ex.: 013-fato-ou-fake");
const video = (await import(`../videos/${nome}.mjs`)).default;
const FPS = video.fps ?? 24, PUB = "public", BITRATE = 96000;
const durSeg = (f) => (fs.statSync(f).size * 8) / BITRATE;
const fr = (s) => Math.round(s * FPS);
const CONTA = 5; // segundos de contagem

async function falar(voz, texto, arq) {
  if (fs.existsSync(arq) && fs.statSync(arq).size > 1000) return arq;
  fs.mkdirSync(path.dirname(arq), { recursive: true });
  for (let t = 1; t <= 4; t++) {
    try {
      const tts = new MsEdgeTTS();
      await tts.setMetadata(voz, OUTPUT_FORMAT.AUDIO_24KHZ_96KBITRATE_MONO_MP3);
      const { audioFilePath } = await tts.toFile(path.resolve(path.dirname(arq)), texto, { rate: "+8%" });
      fs.renameSync(audioFilePath, arq);
      tts.close?.();
      return arq;
    } catch (e) { if (t === 4) throw e; await new Promise((r) => setTimeout(r, 2000 * t)); }
  }
}
function wav(arquivo, segundos, fn) {
  if (fs.existsSync(arquivo)) return;
  fs.mkdirSync(path.dirname(arquivo), { recursive: true });
  const sr = 44100, n = Math.floor(sr * segundos), buf = Buffer.alloc(44 + n * 2);
  buf.write("RIFF", 0); buf.writeUInt32LE(36 + n * 2, 4); buf.write("WAVEfmt ", 8);
  buf.writeUInt32LE(16, 16); buf.writeUInt16LE(1, 20); buf.writeUInt16LE(1, 22);
  buf.writeUInt32LE(sr, 24); buf.writeUInt32LE(sr * 2, 28); buf.writeUInt16LE(2, 32); buf.writeUInt16LE(16, 34);
  buf.write("data", 36); buf.writeUInt32LE(n * 2, 40);
  for (let i = 0; i < n; i++) buf.writeInt16LE(Math.round(Math.max(-1, Math.min(1, fn(i / sr))) * 32000), 44 + i * 2);
  fs.writeFileSync(arquivo, buf);
}
function sfx() {
  const S = Math.sin, P = Math.PI * 2;
  wav(`${PUB}/sfx/tick.wav`, 0.06, (t) => S(P * 1800 * t) * Math.exp(-t * 90) * 0.6);
  wav(`${PUB}/sfx/ding.wav`, 0.9, (t) => (S(P * 988 * t) * Math.exp(-t * 5) + (t > 0.09 ? S(P * 1319 * (t - 0.09)) * Math.exp(-(t - 0.09) * 4.5) : 0)) * 0.35);
  let ult = 0;
  wav(`${PUB}/sfx/whoosh.wav`, 0.45, (t) => { const r = Math.random() * 2 - 1; ult = ult + (0.08 + 0.5 * Math.sin(Math.PI * t / 0.45)) * (r - ult); return ult * Math.sin(Math.PI * t / 0.45) * 0.9; });
  wav(`${PUB}/sfx/nivel.wav`, 0.7, (t) => { const notas = [523, 659, 784, 1047]; const k = Math.min(3, Math.floor(t / 0.11)); const tt = t - k * 0.11; return S(P * notas[k] * t) * Math.exp(-tt * 6) * 0.3; });
  // efeito "fake": buzina grave (dois tons dissonantes)
  wav(`${PUB}/sfx/fake.wav`, 0.55, (t) => { const env = Math.min(1, t * 40) * Math.exp(-t * 2.2); return (Math.sign(S(P * 140 * t)) * 0.6 + Math.sign(S(P * 147 * t)) * 0.4) * env * 0.28; });
}

async function emoji(e) {
  const cps = [...e].map((c) => c.codePointAt(0).toString(16));
  const ehBandeira = cps.length === 2 && cps.every((c) => parseInt(c, 16) >= 0x1f1e6 && parseInt(c, 16) <= 0x1f1ff);
  const nomeArq = (cps.includes("200d") || ehBandeira ? cps : cps.filter((c) => c !== "fe0f")).join("-");
  const rel = `emoji/${nomeArq}.svg`, f = `${PUB}/${rel}`;
  if (!fs.existsSync(f)) {
    fs.mkdirSync(`${PUB}/emoji`, { recursive: true });
    const r = await fetch(`https://cdn.jsdelivr.net/gh/jdecked/twemoji@15.1.0/assets/svg/${nomeArq}.svg`);
    if (!r.ok) throw new Error(`emoji ${e}: ${r.status}`);
    fs.writeFileSync(f, Buffer.from(await r.arrayBuffer()));
  }
  return rel;
}

sfx();
const saida = { id: video.id, fps: FPS, musica: video.musica };
for (const lang of ["pt", "en"]) {
  const T = video.textos[lang], voz = video.vozes[lang];
  const dir = `${PUB}/v${video.id}/${lang}`, rel = (n) => `v${video.id}/${lang}/${n}.mp3`;
  const cenas = [];
  let t = 0;
  // abertura curta (a retenção cai nos primeiros segundos: entra logo no jogo)
  await falar(voz, T.intro, `${dir}/intro.mp3`);
  const dIntro = fr(durSeg(`${dir}/intro.mp3`) + 0.3);
  cenas.push({ tipo: "intro", from: t, dur: dIntro, audio: rel("intro") }); t += dIntro;
  let n = 0;
  const total = video.niveis.reduce((s, nv) => s + nv.itens.length, 0);
  for (const nv of video.niveis) {
    await falar(voz, T.niveis[nv.id], `${dir}/nivel-${nv.id}.mp3`);
    const dN = fr(durSeg(`${dir}/nivel-${nv.id}.mp3`) + 0.5);
    cenas.push({ tipo: "nivel", from: t, dur: dN, audio: rel(`nivel-${nv.id}`), nivel: nv.id, nomeNivel: T.nomesNivel[nv.id], cor: nv.cor }); t += dN;
    for (const [i, it] of nv.itens.entries()) {
      n++;
      const [afirmacao, explicacao] = it[lang];
      const fa = `${dir}/${nv.id}-${i + 1}-a.mp3`, fb = `${dir}/${nv.id}-${i + 1}-b.mp3`;
      await falar(voz, afirmacao, fa);
      await falar(voz, `${it.v ? T.fato : T.fake} ${explicacao}`, fb);
      const leitura = fr(durSeg(fa) + 0.4), expl = fr(durSeg(fb) + 0.9);
      cenas.push({
        tipo: "item", from: t, dur: leitura + fr(CONTA) + expl, n, total, nivel: nv.id, cor: nv.cor, indice: i,
        afirmacao, explicacao, verdade: it.v, img: await emoji(it.e),
        audioA: rel(`${nv.id}-${i + 1}-a`), audioB: rel(`${nv.id}-${i + 1}-b`), leitura, revela: leitura + fr(CONTA),
      });
      t += leitura + fr(CONTA) + expl;
    }
  }
  await falar(voz, T.outro, `${dir}/outro.mp3`);
  const dOutro = fr(durSeg(`${dir}/outro.mp3`) + 1.5);
  cenas.push({ tipo: "outro", from: t, dur: dOutro, audio: rel("outro") }); t += dOutro;

  // Shorts: gancho falado + itens seguidos + CTA curto
  const shorts = [];
  for (const [k, [nivel, ini, qtd, gpt, gen]] of video.shorts.entries()) {
    const gancho = lang === "pt" ? gpt : gen;
    const fg = `${dir}/short${k + 1}-gancho.mp3`;
    await falar(voz, gancho.charAt(0) + gancho.slice(1).toLowerCase(), fg);
    const fc = `${dir}/short-cta.mp3`;
    await falar(voz, lang === "pt" ? "Quantas você acertou? Comenta e se inscreve!" : "How many did you get? Comment and subscribe!", fc);
    const itens = cenas.filter((c) => c.tipo === "item" && c.nivel === nivel).slice(ini, ini + qtd);
    let s = 0; const lista = [];
    const dG = fr(durSeg(fg) + 0.3);
    lista.push({ tipo: "gancho", from: 0, dur: dG, audio: rel(`short${k + 1}-gancho`), texto: gancho }); s += dG;
    for (const c of itens) { lista.push({ ...c, from: s }); s += c.dur; }
    const dC = fr(durSeg(fc) + 0.8);
    lista.push({ tipo: "cta", from: s, dur: dC, audio: rel("short-cta") }); s += dC;
    shorts.push({ total: s, cenas: lista, gancho });
  }
  saida[lang] = { lang, total: t, cenas, shorts, textos: { rotulo: T.rotulo, fim: T.fim, abertura: T.abertura, nomesNivel: T.nomesNivel } };
  console.log(`${lang}: longo ${(t / FPS / 60).toFixed(1)} min · ${n} itens · Shorts: ${shorts.map((x) => (x.total / FPS).toFixed(0) + "s").join(", ")}`);
}
fs.writeFileSync(`src/data/fato-${video.id}.json`, JSON.stringify(saida));
