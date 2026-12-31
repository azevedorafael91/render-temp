// Prepara o formato "contorno" (030 País pelo Contorno): narração (Edge TTS), bandeiras (Twemoji), efeitos sintetizados,
// silhuetas (src/data/contornos.json, gerado por scripts/preparar-contornos.mjs a partir do Natural Earth/world-atlas)
// e linha do tempo do longo e dos Shorts → src/data/contorno-<id>.json. Roda igual no PC e no GitHub Actions.
// Uso: node scripts/preparar-contorno.mjs 030-pais-pelo-contorno
import fs from "fs";
import path from "path";
import { MsEdgeTTS, OUTPUT_FORMAT } from "msedge-tts";

const nome = process.argv[2];
if (!nome) throw new Error("Informe o vídeo, ex.: 030-pais-pelo-contorno");
const video = (await import(`../videos/${nome}.mjs`)).default;
const FPS = video.fps ?? 24, PUB = "public", BITRATE = 96000;
const durSeg = (f) => (fs.statSync(f).size * 8) / BITRATE;
const fr = (s) => Math.round(s * FPS);
const QUEBRA = 5; // a cada 5 países a bolinha entra com o placar parcial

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
  const nomeArq = (cps.includes("200d") ? cps : cps.filter((c) => c !== "fe0f")).join("-");
  const rel = `emoji/${nomeArq}.svg`, f = `${PUB}/${rel}`;
  if (!fs.existsSync(f)) {
    fs.mkdirSync(`${PUB}/emoji`, { recursive: true });
    let r = await fetch(`https://cdn.jsdelivr.net/gh/jdecked/twemoji@15.1.0/assets/svg/${nomeArq}.svg`);
    if (!r.ok) r = await fetch(`https://cdn.jsdelivr.net/gh/jdecked/twemoji@15.1.0/assets/svg/${cps.filter((c) => c !== "fe0f").join("-")}.svg`);
    if (!r.ok) throw new Error(`emoji ${e} (${nomeArq}): ${r.status}`);
    fs.writeFileSync(f, Buffer.from(await r.arrayBuffer()));
    if (!fs.existsSync(f)) throw new Error(`emoji ${e} não gravado`);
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
  wav(`${PUB}/sfx/tick.wav`, 0.06, (t) => S(P * 1800 * t) * Math.exp(-t * 90) * 0.6);
  wav(`${PUB}/sfx/buzina.wav`, 0.35, (t) => (S(P * 196 * t) > 0 ? 1 : -1) * 0.16 * Math.min(1, (0.35 - t) * 20));
  wav(`${PUB}/sfx/whoosh.wav`, 0.45, (t) => { const r = Math.random() * 2 - 1; ult = ult + (0.08 + 0.5 * Math.sin(Math.PI * t / 0.45)) * (r - ult); return ult * Math.sin(Math.PI * t / 0.45) * 0.9; });
  wav(`${PUB}/sfx/nivel.wav`, 0.7, (t) => { const notas = [523, 659, 784, 1047]; const k = Math.min(3, Math.floor(t / 0.11)); return S(P * notas[k] * t) * Math.exp(-(t - k * 0.11) * 6) * 0.3; });
  wav(`${PUB}/sfx/revela.wav`, 0.8, (t) => (S(P * 659 * t) * Math.exp(-t * 7) + (t > 0.12 ? S(P * 988 * (t - 0.12)) * Math.exp(-(t - 0.12) * 4) : 0)) * 0.33);
}


// ---------- dados ----------
const CONTORNOS = JSON.parse(fs.readFileSync("src/data/contornos.json", "utf8"));
{
  const falta = [];
  for (const nv of video.niveis) for (const it of nv.itens) if (!CONTORNOS[it.iso2]) falta.push(it.iso2);
  if (falta.length) throw new Error("sem silhueta para: " + falta.join(", ") + " (rode scripts/preparar-contornos.mjs)");
}
const total = video.niveis.reduce((s, nv) => s + nv.itens.length, 0);
console.log(`total: ${total} países em ${video.niveis.length} níveis`);

sfx();
for (const e of ["🗺️", "💡", "🔔"]) await emoji(e);
const emojiMapa = (await emoji("🗺️")).replace(/^emoji\/|\.svg$/g, "");
const saida = { id: video.id, fps: FPS, musica: video.musica, contornos: {}, thumbs: {} };
for (const nv of video.niveis) for (const it of nv.itens) saida.contornos[it.iso2] = { d: CONTORNOS[it.iso2].d, bbox: CONTORNOS[it.iso2].bbox };

for (const lang of ["pt", "en"]) {
  const T = video.textos[lang], voz = video.vozes[lang];
  const dir = `${PUB}/v${video.id}/${lang}`, rel = (n) => `v${video.id}/${lang}/${n}.mp3`;
  const cenas = [];
  let t = 0, n = 0;
  const painel = async (tipo, nomeArq, texto, extra = {}, folga = 0.6) => {
    await falar(voz, texto, `${dir}/${nomeArq}.mp3`);
    const d = fr(durSeg(`${dir}/${nomeArq}.mp3`) + folga);
    cenas.push({ tipo, from: t, dur: d, audio: rel(nomeArq), fala: texto, ...extra }); t += d;
  };
  await painel("intro", "intro", T.intro, {}, 0.4);
  for (const nv of video.niveis) {
    await painel("nivel", `nivel-${nv.id}`, T.niveis[nv.id], { nivel: nv.id, nomeNivel: T.nomesNivel[nv.id], cor: nv.cor, conta: nv.pensar }, 0.6);
    for (const [i, it] of nv.itens.entries()) {
      n++;
      const pais = it.pais[lang], pergunta = `${it.clue[lang]} ${T.pense}`, resposta = `${T.resposta} ${pais}! ${it.curiosidade[lang]}`;
      const fa = `${dir}/${nv.id}-${i + 1}-a.mp3`, fb = `${dir}/${nv.id}-${i + 1}-b.mp3`;
      await falar(voz, pergunta, fa); await falar(voz, resposta, fb);
      const leitura = fr(durSeg(fa) + 0.2), revela = leitura + fr(nv.pensar), dur = revela + fr(durSeg(fb) + 1.0) + 8;
      const quebra = n % QUEBRA === 0 && i < nv.itens.length - 1;
      cenas.push({ tipo: "item", from: t, dur, n, total, nivel: nv.id, cor: nv.cor, conta: nv.pensar, quebra, iso: it.iso2,
        flag: await emoji(it.bandeira), pais, clue: it.clue[lang], curiosidade: it.curiosidade[lang], pergunta, resposta,
        audioA: rel(`${nv.id}-${i + 1}-a`), audioB: rel(`${nv.id}-${i + 1}-b`), leitura, revela });
      t += dur;
    }
    // pedido de inscrição falado + botão na tela ao fim do 1º nível (gargalo da meta são os inscritos)
    if (nv === video.niveis[0] && T.inscricao) await painel("inscricao", "inscricao", T.inscricao, {}, 1.0);
  }
  await painel("outro", "outro", T.outro, {}, 1.5);

  // ---------- Shorts: gancho falado + países seguidos + CTA curto ----------
  const shorts = [];
  const cta = lang === "pt" ? "Quantos você acertou? Comenta e se inscreve!" : "How many did you get? Comment and subscribe!";
  await falar(voz, cta, `${dir}/short-cta.mp3`);
  for (const [k, [nivel, ini, qtd, gpt, gen]] of video.shorts.entries()) {
    const gancho = lang === "pt" ? gpt : gen;
    const fg = `${dir}/short${k + 1}-gancho.mp3`;
    await falar(voz, gancho.charAt(0) + gancho.slice(1).toLowerCase(), fg);
    const itens = cenas.filter((c) => c.tipo === "item" && c.nivel === nivel).slice(ini, ini + qtd);
    if (itens.length !== qtd) throw new Error(`Short ${k + 1}: só ${itens.length} de ${qtd} países em ${nivel} a partir de ${ini}`);
    let s = 0; const lst = [];
    const dG = fr(durSeg(fg) + 0.3);
    lst.push({ tipo: "gancho", from: 0, dur: dG, audio: rel(`short${k + 1}-gancho`), texto: gancho, fala: gancho }); s += dG;
    itens.forEach((c, j) => { lst.push({ ...c, from: s, quebra: false, n: j + 1, total: itens.length }); s += c.dur; });
    const dC = fr(durSeg(`${dir}/short-cta.mp3`) + 0.8);
    lst.push({ tipo: "cta", from: s, dur: dC, audio: rel("short-cta"), fala: cta }); s += dC;
    shorts.push({ total: s, cenas: lst, gancho });
  }
  const { titulo, pista, fim, bolinha, comoJogar, nomesNivel, inscrevase, inscricaoTela } = T;
  saida[lang] = { lang, total: t, cenas, shorts, textos: { titulo, pista, fim, bolinha, comoJogar, nomesNivel, inscrevase, inscricaoTela, emojiMapa } };
  console.log(`${lang}: longo ${(t / FPS / 60).toFixed(1)} min · ${n} países · Shorts: ${shorts.map((x) => (x.total / FPS).toFixed(0) + "s").join(", ")}`);
}
// miniaturas: A (padrão), B e C para o teste A/B do Studio — silhueta grande + "?" (escolhe países de silhueta marcante)
const THUMBS = video.thumbs ?? [["IT", "#22C55E"], ["AU", "#F59E0B"], ["BR", "#3B82F6"]];
for (const lang of ["pt", "en"]) {
  saida.thumbs[lang] = [];
  for (const [iso, cor] of THUMBS) {
    if (!saida.contornos[iso]) throw new Error("thumb: sem silhueta de " + iso);
    saida.thumbs[lang].push({ lang, iso, cor, faixa: lang === "pt" ? "99% NÃO ACERTA!" : "99% CAN'T GET IT!", linha: video.textos[lang].titulo.join(" ") });
  }
}
fs.writeFileSync(`src/data/contorno-${video.id}.json`, JSON.stringify(saida));
console.log(`gravado src/data/contorno-${video.id}.json`);
