// Prepara o formato "bandeiras100" (018 — 100 bandeiras): narração (Edge TTS), bandeiras em SVG do flagcdn (domínio público),
// emojis (Twemoji), efeitos sintetizados e linha do tempo do longo e dos Shorts → src/data/bandeiras100-<id>.json.
// Roda igual no PC e no GitHub Actions. Uso: node scripts/preparar-bandeiras100.mjs 018-cem-bandeiras
import fs from "fs";
import path from "path";
import { MsEdgeTTS, OUTPUT_FORMAT } from "msedge-tts";

const nome = process.argv[2];
if (!nome) throw new Error("Informe o vídeo, ex.: 018-cem-bandeiras");
const video = (await import(`../videos/${nome}.mjs`)).default;
const FPS = video.fps ?? 24, PUB = "public", BITRATE = 96000;
const durSeg = (f) => (fs.statSync(f).size * 8) / BITRATE;
const fr = (s) => Math.round(s * FPS);

// O serviço de voz às vezes fecha o stream no meio ("Stream closed before the synthesis completed") e a biblioteca
// lança o erro fora da promise, derrubando o processo. Aqui o erro vira rejeição e a fala é refeita.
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
  const ehBandeira = cps.length === 2 && cps.every((c) => parseInt(c, 16) >= 0x1f1e6 && parseInt(c, 16) <= 0x1f1ff);
  const keycap = cps.includes("20e3");
  const nomeArq = (cps.includes("200d") || ehBandeira || keycap ? cps : cps.filter((c) => c !== "fe0f")).join("-");
  const rel = `emoji/${nomeArq}.svg`, f = `${PUB}/${rel}`;
  if (!fs.existsSync(f)) {
    fs.mkdirSync(`${PUB}/emoji`, { recursive: true });
    let r = await fetch(`https://cdn.jsdelivr.net/gh/jdecked/twemoji@15.1.0/assets/svg/${nomeArq}.svg`);
    if (!r.ok && keycap) r = await fetch(`https://cdn.jsdelivr.net/gh/jdecked/twemoji@15.1.0/assets/svg/${cps.filter((c) => c !== "fe0f").join("-")}.svg`);
    if (!r.ok) throw new Error(`emoji ${e} (${nomeArq}): ${r.status}`);
    fs.writeFileSync(f, Buffer.from(await r.arrayBuffer()));
  }
  return rel;
}

// ---------- efeitos sonoros (WAV 16 bits sintetizado) ----------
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
  wav(`${PUB}/sfx/tick.wav`, 0.06, (t) => S(P * 1800 * t) * Math.exp(-t * 90) * 0.6);
  let ult = 0;
  wav(`${PUB}/sfx/whoosh.wav`, 0.45, (t) => { const r = Math.random() * 2 - 1; ult = ult + (0.08 + 0.5 * Math.sin(Math.PI * t / 0.45)) * (r - ult); return ult * Math.sin(Math.PI * t / 0.45) * 0.9; });
  wav(`${PUB}/sfx/nivel.wav`, 0.7, (t) => { const notas = [523, 659, 784, 1047]; const k = Math.min(3, Math.floor(t / 0.11)); return S(P * notas[k] * t) * Math.exp(-(t - k * 0.11) * 6) * 0.3; });
  // revelação: "tã-dã" em duas notas
  wav(`${PUB}/sfx/revela.wav`, 0.8, (t) => (S(P * 659 * t) * Math.exp(-t * 7) + (t > 0.12 ? S(P * 988 * (t - 0.12)) * Math.exp(-(t - 0.12) * 4) : 0)) * 0.33);
  // "tempo esgotado": buzina curta
  wav(`${PUB}/sfx/buzina.wav`, 0.35, (t) => (S(P * 196 * t) > 0 ? 1 : -1) * 0.16 * Math.min(1, (0.35 - t) * 20));
}

// sino de Natal (troca de rodada): parciais inarmônicos com decaimento longo
function sino() {
  const S = Math.sin, P = Math.PI * 2;
  wav(`${PUB}/sfx/sino.wav`, 1.6, (t) => [[1, 1], [2.76, 0.5], [5.4, 0.25], [8.93, 0.12]].reduce((s, [m, a]) => s + S(P * 880 * m * t) * a * Math.exp(-t * (2.2 + m)), 0) * 0.28
    + (t > 0.18 ? [[1, 1], [2.76, 0.5], [5.4, 0.25]].reduce((s, [m, a]) => s + S(P * 1175 * m * (t - 0.18)) * a * Math.exp(-(t - 0.18) * (2.6 + m)), 0) * 0.22 : 0));
}

async function bandeira(iso) {
  const rel = `flags-hd/${iso}.svg`, f = `${PUB}/${rel}`;
  if (!fs.existsSync(f)) {
    fs.mkdirSync(`${PUB}/flags-hd`, { recursive: true });
    for (let t = 1; t <= 4; t++) {
      const r = await fetch(`https://flagcdn.com/${iso}.svg`);
      if (r.ok) { fs.writeFileSync(f, Buffer.from(await r.arrayBuffer())); break; }
      if (t === 4) throw new Error(`bandeira ${iso}: ${r.status}`);
      await new Promise((ok) => setTimeout(ok, 1500 * t));
    }
  }
  return rel;
}
// textos de tela e falas fixas (o roteiro traz intro, nomes dos blocos, outro e as curiosidades)
const FIXO = {
  pt: { titulo: ["100", "BANDEIRAS"], bloco: "BLOCO", fale: "Fale o país!", cta: "Qual você errou? Comenta aí e se inscreve!", ctaTela: "Qual você errou? 👇",
    falaBloco: (n, nome) => `Bloco ${n}: ${nome}!`, meio: "Metade do desafio! Já anotou quantas acertou? Se estiver gostando, se inscreve no canal!", sub: "Gostando? Inscreva-se!", cedo: (n) => `Já foram ${n} bandeiras! Se você tá mandando bem, se inscreve no canal e ativa o sininho: toda semana tem desafio novo. Agora fica mais difícil!` },
  en: { titulo: ["100", "FLAGS"], bloco: "BLOCK", fale: "Name the country!", cta: "Which one did you miss? Comment below and subscribe!", ctaTela: "Which one did you miss? 👇",
    falaBloco: (n, nome) => `Block ${n}: ${nome}!`, meio: "Halfway there! Keeping score? If you're enjoying it, subscribe to the channel!", sub: "Enjoying it? Subscribe!", cedo: (n) => `That is ${n} flags already! If you are doing great, subscribe and hit the bell: new challenge every week. Now it gets harder!` },
};
const CONTA = [4, 4, 4, 5, 5, 5, 5, 6, 6, 6]; // segundos para pensar por bloco (os difíceis ganham mais tempo)

sfx(); sino();
// contagem inteira num arquivo só (um tic por segundo): menos faixas de áudio para o Remotion mixar
for (const n of [4, 5, 6]) wav(`${PUB}/sfx/contagem-${n}.wav`, n, (t) => { const k = t % 1; return k < 0.06 ? Math.sin(Math.PI * 2 * 1800 * t) * Math.exp(-k * 90) * 0.6 : 0; });
for (const e of ["🌍", "💡", "🗣️", "🔔", "🏆", "🚩"]) await emoji(e);
const saida = { id: video.id, fps: FPS, musica: video.musica };
for (const lang of ["pt", "en"]) {
  const T = video.textos[lang], F = FIXO[lang], voz = video.vozes[lang];
  const dir = `${PUB}/v${video.id}/${lang}`, rel = (n) => `v${video.id}/${lang}/${n}.mp3`;
  const cenas = [];
  let t = 0, n = 0;
  const painel = async (tipo, nomeArq, texto, extra = {}, folga = 0.6) => {
    await falar(voz, texto, `${dir}/${nomeArq}.mp3`);
    const d = fr(durSeg(`${dir}/${nomeArq}.mp3`) + folga);
    cenas.push({ tipo, from: t, dur: d, audio: rel(nomeArq), fala: texto, ...extra }); t += d;
  };
  await painel("intro", "intro", T.intro, {}, 0.5);
  for (const [bi, bloco] of video.blocos.entries()) {
    if (bi === 2 && F.cedo) await painel("meio", "inscricao", F.cedo(n), { n }, 1.0); // pedido cedo (~3–4 min): regra dos longos desde dez/2026
    if (bi === 5) await painel("meio", "meio", F.meio, { n }, 1.0);
    await painel("bloco", `bloco-${bi + 1}`, F.falaBloco(bi + 1, T.blocos[bi]), { bloco: bi + 1, nome: T.blocos[bi], conta: CONTA[bi] }, 0.6);
    for (const [i, it] of bloco.entries()) {
      n++;
      const [nomePais, cur] = it[lang];
      const fb = `${dir}/b${bi + 1}-${i + 1}.mp3`;
      const falaB = `${nomePais}! ${cur}`;
      await falar(voz, falaB, fb);
      const leitura = fr(0.5), revela = leitura + fr(CONTA[bi]);
      const c = { tipo: "item", from: t, n, total: 100, bloco: bi + 1, conta: CONTA[bi], bandeira: await bandeira(it.iso), pais: nomePais, curiosidade: cur,
        audioB: rel(`b${bi + 1}-${i + 1}`), falaB, leitura, revela, dur: revela + fr(durSeg(fb) + 0.8) };
      cenas.push(c); t += c.dur;
    }
  }
  await painel("outro", "outro", T.outro, {}, 2.0);

  const shorts = [];
  await falar(voz, F.cta, `${dir}/short-cta.mp3`);
  for (const [k, [bi, ini, qtd, gpt, gen]] of video.shorts.entries()) {
    const gancho = lang === "pt" ? gpt : gen;
    const fg = `${dir}/short${k + 1}-gancho.mp3`;
    await falar(voz, gancho.charAt(0) + gancho.slice(1).toLowerCase(), fg);
    const itens = cenas.filter((c) => c.tipo === "item" && c.bloco === bi + 1).slice(ini, ini + qtd);
    let s = 0; const lista = [];
    const dG = fr(durSeg(fg) + 0.3);
    lista.push({ tipo: "gancho", from: 0, dur: dG, audio: rel(`short${k + 1}-gancho`), texto: gancho, fala: gancho }); s += dG;
    for (const [j, c] of itens.entries()) { lista.push({ ...c, from: s, n: j + 1, total: itens.length }); s += c.dur; }
    const dC = fr(durSeg(`${dir}/short-cta.mp3`) + 0.8);
    lista.push({ tipo: "cta", from: s, dur: dC, audio: rel("short-cta"), fala: F.cta, texto: F.ctaTela }); s += dC;
    shorts.push({ total: s, cenas: lista, gancho });
  }
  saida[lang] = { lang, total: t, cenas, shorts, textos: { titulo: F.titulo, bloco: F.bloco, fale: F.fale, sub: F.sub, blocos: T.blocos, fim: F.ctaTela } };
  console.log(`${lang}: longo ${(t / FPS / 60).toFixed(1)} min · Shorts: ${shorts.map((x) => (x.total / FPS).toFixed(0) + "s").join(", ")}`);
}
fs.writeFileSync(`src/data/bandeiras100-${video.id}.json`, JSON.stringify(saida));
