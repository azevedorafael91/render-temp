// Prepara o formato "musicas" (036): narração, emojis, efeitos, trechos das músicas e linha do tempo → src/data/musicas-<id>.json.
// Uso: node scripts/preparar-musicas.mjs 036-musicas-tiktok          (exige todos os áudios em ../../musicas/<id>/)
//      TESTE=1 node scripts/preparar-musicas.mjs 036-musicas-tiktok  (áudio que faltar vira um bipe, só para conferir o visual)
import fs from "fs";
import path from "path";
import { execFileSync } from "child_process";
import { MsEdgeTTS, OUTPUT_FORMAT } from "msedge-tts";

const nome = process.argv[2];
if (!nome) throw new Error("Informe o vídeo, ex.: 036-musicas-tiktok");
const video = (await import(`../videos/${nome}.mjs`)).default;
const FPS = video.fps, PUB = "public", BITRATE = 96000, TESTE = !!process.env.TESTE;
const durSeg = (f) => (fs.statSync(f).size * 8) / BITRATE;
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
async function emoji(e) {
  const cps = [...e].map((c) => c.codePointAt(0).toString(16));
  const keycap = cps.includes("20e3");
  const nomeArq = (cps.includes("200d") || keycap ? cps : cps.filter((c) => c !== "fe0f")).join("-");
  const rel = `emoji/${nomeArq}.svg`, f = `${PUB}/${rel}`;
  if (!fs.existsSync(f)) {
    fs.mkdirSync(`${PUB}/emoji`, { recursive: true });
    let r = await fetch(`https://cdn.jsdelivr.net/gh/jdecked/twemoji@15.1.0/assets/svg/${nomeArq}.svg`);
    if (!r.ok && keycap) r = await fetch(`https://cdn.jsdelivr.net/gh/jdecked/twemoji@15.1.0/assets/svg/${cps.filter((c) => c !== "fe0f").join("-")}.svg`);
    if (!r.ok) r = await fetch(`https://cdn.jsdelivr.net/gh/jdecked/twemoji@15.1.0/assets/svg/${cps.filter((c) => c !== "fe0f").join("-")}.svg`);
    if (!r.ok) throw new Error(`emoji ${e} (${nomeArq}): ${r.status}`);
    fs.writeFileSync(f, Buffer.from(await r.arrayBuffer()));
  }
  return rel;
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
function sfx() {
  const S = Math.sin, P = Math.PI * 2;
  let ult = 0;
  wav(`${PUB}/sfx/whoosh.wav`, 0.45, (t) => { const r = Math.random() * 2 - 1; ult = ult + (0.08 + 0.5 * Math.sin(Math.PI * t / 0.45)) * (r - ult); return ult * Math.sin(Math.PI * t / 0.45) * 0.9; });
  wav(`${PUB}/sfx/nivel.wav`, 0.7, (t) => { const notas = [523, 659, 784, 1047]; const k = Math.min(3, Math.floor(t / 0.11)); return S(P * notas[k] * t) * Math.exp(-(t - k * 0.11) * 6) * 0.3; });
  wav(`${PUB}/sfx/revela.wav`, 0.8, (t) => (S(P * 659 * t) * Math.exp(-t * 7) + (t > 0.12 ? S(P * 988 * (t - 0.12)) * Math.exp(-(t - 0.12) * 4) : 0)) * 0.33);
}

const ORIG = `../../musicas/${video.id}`, DIR = `${PUB}/v${video.id}`;
const achar = (arq) => ["mp3", "m4a", "wav", "ogg", "opus"].map((e) => `${ORIG}/${arq}.${e}`).find((f) => fs.existsSync(f));
const todos = video.itens.flat();
const faltam = todos.filter((it) => !achar(it[4])).map((it) => `${it[4]}  (${it[1]} - ${it[2]})`);
if (faltam.length && !TESTE) { console.log(`Faltam ${faltam.length} de ${todos.length} áudios em ${path.resolve(ORIG)}:\n  ` + faltam.join("\n  ")); process.exit(1); }

// início do trecho: a janela de maior energia (costuma ser o refrão); ignora os primeiros 10 s
function refrao(arq, dur) {
  const pcm = execFileSync("ffmpeg", ["-v", "error", "-i", arq, "-ac", "1", "-ar", "4000", "-f", "s16le", "-"], { maxBuffer: 1e8 });
  const porSeg = [];
  for (let i = 0; i + 8000 <= pcm.length; i += 8000) { let e = 0; for (let j = i; j < i + 8000; j += 2) e += pcm.readInt16LE(j) ** 2; porSeg.push(e); }
  let melhor = 0, max = -1;
  const ini = porSeg.length < 45 ? 0 : 10; // arquivo curto (prévia): usa desde o início
  for (let i = Math.min(ini, Math.max(0, porSeg.length - dur)); i + dur <= porSeg.length; i++) { const soma = porSeg.slice(i, i + dur).reduce((a, b) => a + b, 0); if (soma > max) { max = soma; melhor = i; } }
  return melhor;
}
function trecho(it, k) {
  const rel = `v${video.id}/trecho/${it[4]}.mp3`, saida = `${PUB}/${rel}`;
  fs.mkdirSync(path.dirname(saida), { recursive: true });
  const orig = achar(it[4]), T = video.trecho;
  const entrada = orig ? ["-ss", String(it[5] ?? refrao(orig, T)), "-t", String(T), "-i", orig] : ["-f", "lavfi", "-t", String(T), "-i", `sine=frequency=${300 + (k % 8) * 60}:beep_factor=4`];
  execFileSync("ffmpeg", ["-v", "error", "-y", ...entrada, "-vn", "-af", `loudnorm=I=-16:TP=-1.5,afade=t=in:d=0.15,afade=t=out:st=${T - 0.6}:d=0.6`, "-ar", "44100", "-b:a", "128k", saida]);
  return rel;
}

sfx();
for (const n of new Set([video.conta, video.contaShort])) wav(`${PUB}/sfx/contagem-${n}.wav`, n, (t) => { const k = t % 1; return k < 0.06 ? Math.sin(Math.PI * 2 * 1800 * t) * Math.exp(-k * 90) * 0.6 : 0; });
for (const e of ["🎵", "🔔", "🏆"]) await emoji(e);
const pistas = async (txt) => { const l = []; for (const g of new Intl.Segmenter().segment(txt)) l.push(await emoji(g.segment)); return l; };
const rel = (n) => `v${video.id}/${n}.mp3`;
const falas = async (n, texto) => { await falar(video.voz, texto, `${DIR}/${n}.mp3`); return { audio: rel(n), fala: texto, falaDur: fr(durSeg(`${DIR}/${n}.mp3`)) }; };

const cenas = [];
let t = 0, n = 0;
const painel = async (tipo, arq, texto, extra = {}, folga = 0.8) => {
  const a = await falas(arq, texto); const dur = a.falaDur + fr(folga);
  cenas.push({ tipo, from: t, dur, ...a, ...extra }); t += dur;
};
const intro = await falas("intro", video.intro);
for (const [bi, bloco] of video.itens.entries()) {
  if (bi === video.itens.length / 2) await painel("meio", "meio", video.meio, { n, total: todos.length });
  if (bi > 0) await painel("bloco", `bloco-${bi + 1}`, `Nível ${video.blocos[bi].toLowerCase()}!`, { bloco: bi + 1, nome: video.blocos[bi] });
  for (const [i, it] of bloco.entries()) {
    n++;
    const [e, musica, artista, cur] = it;
    const a = await falas(`r${n}`, `${musica}, de ${artista}!`);
    const b = cur ? await falas(`r${n}b`, cur) : null; // a curiosidade vem depois, para a música tocar sozinha entre o nome e ela
    // o 1º item já aparece no quadro 0, com a intro falada por cima
    const leitura = n === 1 ? intro.falaDur + fr(0.2) : fr(0.4), revela = leitura + fr(video.conta);
    const c = { tipo: "item", from: t, n, total: todos.length, bloco: bi + 1, conta: video.conta, pistas: await pistas(e), musica, artista, curiosidade: cur,
      trecho: trecho(it, n), trechoDur: fr(video.trecho), audio: a.audio, fala: a.fala, falaDur: a.falaDur, leitura, revela,
      ...(b ? { audio2: b.audio, falaDur2: b.falaDur, inicioB: 3 + a.falaDur + fr(video.soMusica) } : {}),
      dur: revela + (b ? 3 + a.falaDur + fr(video.soMusica) + b.falaDur + fr(1.2) : 3 + a.falaDur + fr(video.soMusica + 3)), ...(n === 1 ? { chamada: intro.audio } : {}), bi, i };
    cenas.push(c); t += c.dur;
  }
}
await painel("outro", "outro", video.outro, {}, 2.0);

const shorts = [];
for (const [k, [bi, ini, qtd, gancho]] of video.shorts.entries()) {
  const g = await falas(`short${k + 1}`, gancho);
  let s = 0; const lista = [];
  for (const [j, c] of cenas.filter((c) => c.tipo === "item" && c.bi === bi).slice(ini, ini + qtd).entries()) {
    const leitura = j === 0 ? g.falaDur + fr(0.2) : fr(0.3), revela = leitura + fr(video.contaShort);
    const x = { ...c, from: s, n: j + 1, total: qtd, conta: video.contaShort, leitura, revela, chamada: j === 0 ? g.audio : undefined, curiosidade: "", audio2: undefined, falaDur2: undefined, inicioB: undefined,
      trechoDur: fr(video.trechoShort), dur: revela + fr(video.trechoShort) };
    lista.push(x); s += x.dur;
  }
  const cta = await falas("short-cta", video.cta);
  lista.push({ tipo: "cta", from: s, dur: cta.falaDur + fr(0.6), ...cta }); s += cta.falaDur + fr(0.6);
  if (s > fr(60)) throw new Error(`Short ${k + 1} passou de 1 min (${(s / FPS).toFixed(1)} s): música protegida seria bloqueada`);
  shorts.push({ total: s, cenas: lista, gancho });
}
const thumb = []; for (const p of video.thumb.pistas) thumb.push(await pistas(p));
fs.writeFileSync(`src/data/musicas-${video.id}.json`, JSON.stringify({ id: video.id, fps: FPS, total: t, blocos: video.blocos, cenas, shorts, thumb, teste: faltam.length > 0 }));
console.log(`longo ${(t / FPS / 60).toFixed(1)} min · ${todos.length} músicas · Shorts: ${shorts.map((x) => (x.total / FPS).toFixed(0) + "s").join(", ")}${faltam.length ? ` · TESTE com ${faltam.length} bipes` : ""}`);
