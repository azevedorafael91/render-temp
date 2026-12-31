// Prepara os Shorts de teste (formato "testes"): narração e linha do tempo → src/data/testes-<id>.json.
// Fotos já baixadas por scripts/imagens-testes.mjs. Uso: node scripts/preparar-testes.mjs t01-shorts-teste
import fs from "fs";
import path from "path";
import { MsEdgeTTS, OUTPUT_FORMAT } from "msedge-tts";

const nome = process.argv[2];
const video = (await import(`../videos/${nome}.mjs`)).default;
const FPS = video.fps, PUB = "public";
const durSeg = (f) => (fs.statSync(f).size * 8) / 96000;
const fr = (s) => Math.round(s * FPS);
let erroSolto = null;
process.on("uncaughtException", (e) => { erroSolto = e; });
async function falar(voz, texto, arq) {
  if (fs.existsSync(arq) && fs.statSync(arq).size > 1000) return arq;
  const pasta = path.resolve(path.dirname(arq));
  fs.mkdirSync(pasta, { recursive: true });
  for (let t = 1; t <= 6; t++) {
    erroSolto = null;
    try {
      const tmp = path.join(pasta, "audio.mp3");
      if (fs.existsSync(tmp)) fs.unlinkSync(tmp);
      const tts = new MsEdgeTTS();
      await tts.setMetadata(voz, OUTPUT_FORMAT.AUDIO_24KHZ_96KBITRATE_MONO_MP3);
      let pararVigia = () => {};
      const vigia = new Promise((_, rej) => {
        const ini = Date.now();
        const id = setInterval(() => {
          if (erroSolto) { clearInterval(id); rej(erroSolto); }
          else if (Date.now() - ini > 30000) { clearInterval(id); rej(new Error("tempo esgotado na síntese")); }
        }, 200);
        pararVigia = () => clearInterval(id);
      });
      const tarefa = tts.toFile(pasta, texto, { rate: "+8%" });
      let res;
      try { res = await Promise.race([tarefa, vigia]); } finally { pararVigia(); }
      if (erroSolto) throw erroSolto;
      if (fs.statSync(res.audioFilePath).size < 1000) throw new Error("áudio vazio");
      fs.renameSync(res.audioFilePath, arq);
      tts.close?.();
      return arq;
    } catch (e) {
      if (t === 6) throw e;
      console.log(`  voz falhou (${String(e.message).slice(0, 60)}), tentando de novo…`);
      await new Promise((r) => setTimeout(r, 2500 * t));
    }
  }
}
function wav(arquivo, segundos, fn) {
  fs.mkdirSync(path.dirname(arquivo), { recursive: true });
  const sr = 44100, n = Math.floor(sr * segundos), buf = Buffer.alloc(44 + n * 2);
  buf.write("RIFF", 0); buf.writeUInt32LE(36 + n * 2, 4); buf.write("WAVEfmt ", 8);
  buf.writeUInt32LE(16, 16); buf.writeUInt16LE(1, 20); buf.writeUInt16LE(1, 22);
  buf.writeUInt32LE(sr, 24); buf.writeUInt32LE(sr * 2, 28); buf.writeUInt16LE(2, 32); buf.writeUInt16LE(16, 34);
  buf.write("data", 36); buf.writeUInt32LE(n * 2, 40);
  for (let i = 0; i < n; i++) buf.writeInt16LE(Math.round(Math.max(-1, Math.min(1, fn(i / sr))) * 32000), 44 + i * 2);
  fs.writeFileSync(arquivo, buf);
}
wav(`${PUB}/sfx/revela.wav`, 0.8, (t) => (Math.sin(Math.PI * 2 * 659 * t) * Math.exp(-t * 7) + (t > 0.12 ? Math.sin(Math.PI * 2 * 988 * (t - 0.12)) * Math.exp(-(t - 0.12) * 4) : 0)) * 0.33);
const cred = JSON.parse(fs.readFileSync(`${PUB}/v${video.id}/img/creditos.json`, "utf8"));
const foto = (art) => cred[art].local;
const shorts = [];
async function montar(tipo, titulo, cenasBase, nomes, cta, ctaTela) {
  const k = shorts.length + 1, dir = `${PUB}/v${video.id}/pt`;
  let t = 0; const cenas = [], artigos = [];
  for (const [i, c] of [...cenasBase, { fala: cta, cta: ctaTela }].entries()) {
    const arq = `${dir}/s${k}-${i + 1}.mp3`;
    await falar(video.voz, c.fala, arq);
    const voz = durSeg(arq);
    const revela = c.cta ? 0 : fr(tipo === "vs" ? voz + 2.2 : Math.max(3, voz + 2.4));
    const dur = c.cta ? fr(voz + 0.8) : revela + fr(tipo === "vs" ? 0.3 : 1.5);
    const { fala, arts, ...resto } = c;
    artigos.push(...(arts ?? []));
    cenas.push({ ...resto, from: t, dur, revela, audio: `v${video.id}/pt/s${k}-${i + 1}.mp3` });
    t += dur;
  }
  shorts.push({ tipo, titulo, total: t, nomes, cenas, artigos });
  console.log(`short ${k} (${tipo}): ${(t / FPS).toFixed(0)}s · ${titulo}`);
}
for (const v of video.vs) {
  await montar("vs", v.gancho, v.pares.map(([a, b], i) => ({ fala: `${i ? "" : v.gancho + " "}${video.itens[a][0]} ou ${video.itens[b][0]}?`,
    a: video.itens[a][0], b: video.itens[b][0], imgA: foto(video.itens[a][1]), imgB: foto(video.itens[b][1]), arts: [video.itens[a][1], video.itens[b][1]] })), [],
    "Qual foi a escolha mais difícil? Comenta aí!", "Qual foi a mais difícil? 👇");
  shorts.at(-1).publicar = v.titulo;
}
for (const v of video.foto) {
  await montar("foto", v.gancho, v.itens.map(([nomeItem, art], i) => ({ fala: i === 0 ? v.gancho : i === v.itens.length - 1 ? "E o último?" : `Número ${i + 1}!`, n: i + 1, nome: nomeItem, img: foto(art), arts: [art] })),
    v.itens.map((x) => x[0]), "Quantos você acertou? Comenta aí!", "Quantos você acertou? 👇");
  shorts.at(-1).publicar = v.titulo;
}
fs.writeFileSync(`src/data/testes-${video.id}.json`, JSON.stringify({ id: video.id, fps: FPS, musica: video.musica, shorts }));
