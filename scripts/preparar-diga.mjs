// Prepara o formato "diga" (diga um TIME/JOGADOR com a letra…): narração, bandeiras, efeitos e linha do tempo → src/data/diga-<id>.json
// Uso: node scripts/preparar-diga.mjs 047-diga-um-time-a-z
import fs from "fs";
import path from "path";
import { MsEdgeTTS, OUTPUT_FORMAT } from "msedge-tts";
const nome = process.argv[2];
if (!nome) throw new Error("Informe o vídeo, ex.: 047-diga-um-time-a-z");
const video = (await import(`../videos/${nome}.mjs`)).default;
const FPS = video.fps, PUB = "public", dir = `${PUB}/v${video.id}/pt`, rel = (n) => `v${video.id}/pt/${n}.mp3`;
const durSeg = (n) => (fs.statSync(`${dir}/${n}.mp3`).size * 8) / 96000, fr = (s) => Math.round(s * FPS);
let erroSolto = null;
process.on("uncaughtException", (e) => { erroSolto = e; });
// o texto falado fica em textos.json: se o texto mudar, o áudio é refeito
fs.mkdirSync(dir, { recursive: true });
const regF = `${dir}/textos.json`, reg = fs.existsSync(regF) ? JSON.parse(fs.readFileSync(regF)) : {};
async function falar(n, texto) {
  const arq = `${dir}/${n}.mp3`;
  if (reg[n] === texto && fs.existsSync(arq) && fs.statSync(arq).size > 1000) return;
  for (let t = 1; t <= 6; t++) {
    erroSolto = null;
    let id;
    try {
      const pasta = path.resolve(dir), tts = new MsEdgeTTS();
      await tts.setMetadata(video.voz, OUTPUT_FORMAT.AUDIO_24KHZ_96KBITRATE_MONO_MP3);
      const vigia = new Promise((_, rej) => { const ini = Date.now(); id = setInterval(() => { if (erroSolto) rej(erroSolto); else if (Date.now() - ini > 30000) rej(new Error("tempo esgotado")); }, 200); });
      const res = await Promise.race([tts.toFile(pasta, texto, { rate: "+10%" }), vigia]);
      if (fs.statSync(res.audioFilePath).size < 1000) throw new Error("áudio vazio");
      fs.renameSync(res.audioFilePath, arq); tts.close?.();
      reg[n] = texto; fs.writeFileSync(regF, JSON.stringify(reg)); return;
    } catch (e) { if (t === 6) throw e; await new Promise((r) => setTimeout(r, 2500 * t)); } finally { clearInterval(id); }
  }
}
async function emoji(e) {
  const n = [...e].map((c) => c.codePointAt(0).toString(16)).filter((c) => c !== "fe0f").join("-"), r = `emoji/${n}.svg`;
  if (!fs.existsSync(`${PUB}/${r}`)) {
    const x = await fetch(`https://cdn.jsdelivr.net/gh/jdecked/twemoji@15.1.0/assets/svg/${n}.svg`);
    if (!x.ok) throw new Error(`emoji ${e}: ${x.status}`);
    fs.mkdirSync(`${PUB}/emoji`, { recursive: true }); fs.writeFileSync(`${PUB}/${r}`, Buffer.from(await x.arrayBuffer()));
  }
  return r;
}
function wav(n, seg, fn) {
  const f = `${PUB}/sfx/${n}.wav`; if (fs.existsSync(f)) return;
  fs.mkdirSync(`${PUB}/sfx`, { recursive: true });
  const sr = 44100, q = Math.floor(sr * seg), b = Buffer.alloc(44 + q * 2);
  b.write("RIFF", 0); b.writeUInt32LE(36 + q * 2, 4); b.write("WAVEfmt ", 8); b.writeUInt32LE(16, 16); b.writeUInt16LE(1, 20); b.writeUInt16LE(1, 22);
  b.writeUInt32LE(sr, 24); b.writeUInt32LE(sr * 2, 28); b.writeUInt16LE(2, 32); b.writeUInt16LE(16, 34); b.write("data", 36); b.writeUInt32LE(q * 2, 40);
  for (let i = 0; i < q; i++) b.writeInt16LE(Math.round(Math.max(-1, Math.min(1, fn(i / sr))) * 32000), 44 + i * 2);
  fs.writeFileSync(f, b);
}
const S = Math.sin, P = Math.PI * 2;
wav("tick", 0.06, (t) => S(P * 1800 * t) * Math.exp(-t * 90) * 0.6);
wav("nivel", 0.7, (t) => { const k = Math.min(3, Math.floor(t / 0.11)); return S(P * [523, 659, 784, 1047][k] * t) * Math.exp(-(t - k * 0.11) * 6) * 0.3; });
wav("revela", 0.8, (t) => (S(P * 659 * t) * Math.exp(-t * 7) + (t > 0.12 ? S(P * 988 * (t - 0.12)) * Math.exp(-(t - 0.12) * 4) : 0)) * 0.33);

// valida: letras A–Z completas, 3 respostas por letra, todas começando com a letra
const semAc = (s) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
const letras = video.niveis.filter((n) => n.alvo === "TIME").flatMap((n) => n.itens.map((i) => i.letra)).join("");
if (letras !== "ABCDEFGHIJKLMNOPQRSTUVWXYZ") throw new Error("letras: " + letras);
for (const n of video.niveis) for (const i of n.itens) { if (i.r.length !== 3) throw new Error(i.letra); for (const r of i.r) if (semAc(r[1])[0] !== i.letra) throw new Error(`${r[1]} não começa com ${i.letra}`); }

const cap = (s) => s.toLowerCase().replace(/(^|[\s'-])(\p{L})/gu, (_, a, b) => a + b.toUpperCase());
const cenas = []; let t = 0, n = 0; const total = video.niveis.reduce((s, x) => s + x.itens.length, 0);
const painel = async (id, extra) => { const p = video.paineis[id]; await falar(`p-${id}`, p.fala); const dur = fr(durSeg(`p-${id}`) + (id === "outro" ? 9 : 0.5)); cenas.push({ tipo: "painel", id, from: t, dur, tela: p.tela, audio: rel(`p-${id}`), fala: p.fala, ...extra }); t += dur; };
for (const nv of video.niveis) {
  if (video.paineis[nv.id]) await painel(nv.id, { cor: nv.cor });
  for (const it of nv.itens) {
    n++;
    const k = `${nv.id}-${it.letra}`, art = nv.alvo === "TIME" ? "time" : "jogador";
    const falaA = n === 1 || nv.itens[0] === it ? `Diga um ${art} com a letra ${it.letra}!` : `${cap(art)} com ${it.letra}!`;
    const [a, b, c] = it.r.map((r) => r[2] ?? cap(r[1]).replace(/ (De|Da|Do|Y) /g, (m) => m.toLowerCase()));
    const falaB = `${a}, ${b} ou ${c}! ${n === 1 ? video.regra + " " : ""}${it.cur}`;
    await falar(`${k}-a`, falaA); await falar(`${k}-b`, falaB);
    const leitura = fr(durSeg(`${k}-a`)), revela = leitura + fr(nv.pensar), dur = revela + 6 + fr(durSeg(`${k}-b`) + 0.5);
    cenas.push({ tipo: "item", from: t, dur, n, total, nivel: nv.id, nivelNome: nv.nome, cor: nv.cor, alvo: nv.alvo, conta: nv.pensar, leitura, revela, letra: it.letra,
      r: await Promise.all(it.r.map(async (r) => ({ flag: await emoji(r[0]), nome: r[1] }))), cur: it.cur, falaA, falaB, audioA: rel(`${k}-a`), audioB: rel(`${k}-b`) });
    t += dur;
  }
}
await painel("outro", { cor: "#22C55E" });
await falar("cta", "Acertou todas? Comenta e se inscreve!");
const shorts = [];
for (const [nivel, ls, titulo] of video.shorts) {
  let s = 0; const lst = [];
  for (const [j, l] of [...ls].entries()) {
    const c = cenas.find((x) => x.nivel === nivel && x.letra === l), conta = 3, revela = c.leitura + fr(conta), dur = revela + (c.dur - c.revela);
    lst.push({ ...c, from: s, n: j + 1, total: ls.length, conta, revela, dur }); s += dur;
  }
  const dur = fr(durSeg("cta") + 0.4); lst.push({ tipo: "painel", id: "cta", from: s, dur, tela: ["Acertou todas?", "COMENTE 👇"], audio: rel("cta"), fala: "Acertou todas? Comenta e se inscreve!", cor: "#22C55E" }); s += dur;
  shorts.push({ total: s, cenas: lst, titulo });
}
fs.writeFileSync(`src/data/diga-${video.id}.json`, JSON.stringify({ id: video.id, fps: FPS, musica: video.musica, pt: { total: t, cenas, shorts } }));
console.log(`longo ${(t / FPS / 60).toFixed(1)} min · ${n} letras · Shorts ${shorts.map((x) => (x.total / FPS).toFixed(0) + "s").join(", ")}`);
process.exit(0);
