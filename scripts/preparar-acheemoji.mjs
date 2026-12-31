// Prepara o formato "acheemoji" (025 Ache o emoji…): narração (Edge TTS), emojis (Twemoji), efeitos sintetizados,
// grades determinísticas (semente fixa) e linha do tempo do longo e dos Shorts → src/data/acheemoji-<id>.json.
// Clone do preparar-semvogais com a geração das grades. Roda igual no PC e no GitHub Actions.
// Uso: node scripts/preparar-acheemoji.mjs 025-ache-o-emoji
import fs from "fs";
import path from "path";
import { MsEdgeTTS, OUTPUT_FORMAT } from "msedge-tts";

const nome = process.argv[2];
if (!nome) throw new Error("Informe o vídeo, ex.: 025-ache-o-emoji");
const video = (await import(`../videos/${nome}.mjs`)).default;
const FPS = video.fps ?? 24, PUB = "public", BITRATE = 96000;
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

// ---- gerador pseudoaleatório com semente fixa (mulberry32) ----
const hash = (s) => { let h = 2166136261; for (const c of String(s)) { h ^= c.codePointAt(0); h = Math.imul(h, 16777619); } return h >>> 0; };
const mulberry32 = (a) => () => { a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const embaralhar = (arr, rng) => { const a = [...arr]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rng() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const r2 = (x) => Math.round(x * 100) / 100;
const grafemas = (s) => [...new Intl.Segmenter("pt", { granularity: "grapheme" }).segment(s)].map((x) => x.segment).filter((x) => x.trim());

// Baixa (em lotes) todo emoji usado; os que não existirem no Twemoji são descartados só se forem de preenchimento/parecidos
const todos = new Set([...grafemas(video.pool), ...video.itens.flatMap((it) => [it.e, ...it.parecidos]), "💡", "🔔", "🏆", "🔥", "⏱️", "👇", video.emojiIntro ?? "🔍"]);
const REL = new Map(); // emoji -> rel (ou null)
{
  const lista = [...todos];
  for (let i = 0; i < lista.length; i += 12) {
    await Promise.all(lista.slice(i, i + 12).map(async (e) => { try { REL.set(e, await emoji(e)); } catch { REL.set(e, null); } }));
  }
  for (const it of video.itens) if (!REL.get(it.e)) throw new Error(`emoji-alvo ${it.e} sem arquivo Twemoji`);
}
const POOL = [...new Set(grafemas(video.pool).map((e) => REL.get(e)).filter(Boolean))];
console.log(`emojis: ${POOL.length} no preenchimento, ${[...REL.values()].filter((v) => !v).length} indisponíveis`);

// Gera uma grade: todos os emojis diferentes entre si; nível controla quantos parecidos entram (os demais ficam de fora do preenchimento)
function gerarGrade(semente, cols, rows, nivelIdx, item, { evitar = -1, central = false } = {}) {
  const rng = mulberry32(hash(`${video.semente}|${semente}`));
  const total = cols * rows;
  const alvo = REL.get(item.e);
  const parec = [...new Set(item.parecidos.map((p) => REL.get(p)).filter((r) => r && r !== alvo))];
  const k = Math.min(video.parecidosPorNivel[nivelIdx], parec.length);
  const usados = embaralhar(parec, rng).slice(0, k);
  const fora = new Set([alvo, ...parec]);
  const fill = embaralhar(POOL.filter((r) => !fora.has(r)), rng).slice(0, total - 1 - k);
  if (fill.length < total - 1 - k) throw new Error(`pool pequeno demais para ${cols}x${rows}`);
  // posição do alvo
  let ai;
  do {
    ai = central ? Math.floor(rows / 2 - 0.5 + rng()) * cols + 2 + Math.floor(rng() * (cols - 4)) : Math.floor(rng() * total);
  } while (ai === evitar);
  const pos = [...Array(total).keys()];
  const dist = (i) => Math.hypot((i % cols) - (ai % cols), Math.floor(i / cols) - Math.floor(ai / cols));
  const celula = new Array(total).fill(null);
  celula[ai] = alvo;
  // metade dos parecidos fica perto do alvo (como no Wally), o resto espalhado
  const perto = pos.filter((i) => i !== ai).sort((a, b) => dist(a) - dist(b)).slice(0, 8);
  const nPerto = Math.ceil(usados.length / 2);
  const vizinhos = embaralhar(perto, rng);
  usados.forEach((u, j) => {
    if (j < nPerto && vizinhos[j] !== undefined) celula[vizinhos[j]] = u;
  });
  const livres = () => embaralhar(pos.filter((i) => celula[i] === null), rng);
  usados.forEach((u, j) => { if (!celula.includes(u)) celula[livres()[0]] = u; });
  let fi = 0;
  for (const i of livres()) celula[i] = fill[fi++];
  const cells = celula.map((f, i) => i === ai
    ? [f, r2((rng() - 0.5) * 0.2), r2((rng() - 0.5) * 0.2), r2((rng() - 0.5) * 10), 1]
    : [f, r2((rng() - 0.5) * 0.3), r2((rng() - 0.5) * 0.3), r2((rng() - 0.5) * 24), r2(0.94 + rng() * 0.12)]);
  return { cols, rows, cells, alvo: ai };
}

const FIXO = {
  pt: { nivel: "NÍVEL", sub: "Gostando? Inscreva-se!", cta: "Quantos você achou? Comenta aí e se inscreve!", ctaTela: "Quantos você achou? 👇", ache: "ACHE", placar: "PLACAR PARCIAL", quantos: "QUANTOS VOCÊ ACHOU?", fale: "Achou? Fale em voz alta!", fim: "Quantos você achou? 👇",
    falaNivel: (k, nome, conta) => `Nível ${k}: ${nome}! São ${conta} segundos para achar.`,
    placares: [
      (n) => `Pausa para o placar! Já foram ${n}. Quantos você achou?`,
      (n) => `Hora do placar! Conta nos dedos quantos você achou até aqui.`,
      (n) => `Placar parcial! Já são ${n} desafios. Quantos você achou, sem trapaça?`,
      (n) => `Vamos ao placar! Quantos você achou até agora? Anota aí!`,
    ],
    meio: (n) => `Metade do desafio! Já foram ${n}. Quantos você achou? Se estiver gostando, se inscreve no canal!`,
    cedo: (n) => `Já foram ${n} desafios! Se você tá achando tudo, se inscreve no canal e ativa o sininho: toda semana tem desafio novo. Agora fica mais difícil!` },
  en: { nivel: "LEVEL", sub: "Enjoying it? Subscribe!", cta: "How many did you find? Comment below and subscribe!", ctaTela: "How many did you find? 👇", ache: "FIND", placar: "SCOREBOARD", quantos: "HOW MANY DID YOU FIND?", fale: "Found it? Say it out loud!", fim: "How many did you find? 👇",
    falaNivel: (k, nome, conta) => `Level ${k}: ${nome}! You get ${conta} seconds to find it.`,
    placares: [
      (n) => `Scoreboard break! That is ${n} so far. How many did you find?`,
      (n) => `Time for the score! Count on your fingers how many you found.`,
      (n) => `Partial score! ${n} challenges done. How many did you find, no cheating?`,
      (n) => `Let's check the score! How many have you found so far? Write it down!`,
    ],
    meio: (n) => `Halfway there! That is ${n} done. How many did you find? If you are enjoying it, subscribe to the channel!`,
    cedo: (n) => `That is ${n} challenges already! If you are finding them all, subscribe and hit the bell: new challenge every week. Now it gets harder!` },
};
const CONTA = video.conta;
const nivelDe = (i) => Math.floor(i / 12); // 0..3
const TOTAL = video.itens.length;
if (TOTAL !== 48) console.log(`aviso: ${TOTAL} desafios (esperado 48)`);

sfx();
const contasUsadas = new Set([...CONTA, ...video.shorts.map((s) => s[3])]);
for (const n of contasUsadas) wav(`${PUB}/sfx/contagem-${n}.wav`, n, (t) => { const k = t % 1; return k < 0.06 ? Math.sin(Math.PI * 2 * 1800 * t) * Math.exp(-k * 90) * 0.6 : 0; });
const emojiIntro = REL.get(video.emojiIntro ?? "🔍").replace(/^emoji\/|\.svg$/g, "");
const saida = { id: video.id, fps: FPS, musica: video.musica, cor: video.cor, thumbs: {} };
for (const lang of ["pt", "en"]) {
  const T = video.textos[lang], F = FIXO[lang], voz = video.vozes[lang], NIV = video.niveis[lang];
  const dir = `${PUB}/v${video.id}/${lang}`, rel = (n) => `v${video.id}/${lang}/${n}.mp3`;
  const cenas = [];
  let t = 0, np = 0;
  const painel = async (tipo, nomeArq, texto, extra = {}, folga = 0.6) => {
    await falar(voz, texto, `${dir}/${nomeArq}.mp3`);
    const d = fr(durSeg(`${dir}/${nomeArq}.mp3`) + folga);
    cenas.push({ tipo, from: t, dur: d, audio: rel(nomeArq), fala: texto, ...extra }); t += d;
  };
  await painel("intro", "intro", T.intro, {}, 0.4);
  console.log(`  ${lang}: abertura ${(cenas[0].dur / FPS).toFixed(1)} s`);
  let prevAlvo = -1;
  for (const [i, it] of video.itens.entries()) {
    const nv = nivelDe(i), n = i + 1;
    if (i % 12 === 0) await painel("nivel", `nivel-${nv + 1}`, F.falaNivel(nv + 1, NIV[nv], CONTA[nv]), { nivel: nv + 1, nome: NIV[nv], conta: CONTA[nv], n: n - 1, total: TOTAL }, 0.5);
    const [cols, rows] = video.grades.longo[nv];
    const grade = gerarGrade(`longo-${n}`, cols, rows, nv, it, { evitar: prevAlvo });
    prevAlvo = grade.alvo;
    const cur = lang === "pt" ? it.pt : it.en, resp = lang === "pt" ? it.nome : it.nomeEn;
    const fb = `${dir}/i${n}.mp3`;
    await falar(voz, cur, fb);
    const leitura = fr(0.5), revela = leitura + fr(CONTA[nv]);
    cenas.push({ tipo: "item", from: t, n, total: TOTAL, nivel: nv + 1, conta: CONTA[nv], emoji: REL.get(it.e), resposta: resp, curiosidade: cur, lang,
      audioB: rel(`i${n}`), falaB: cur, leitura, revela, dur: revela + fr(durSeg(fb) + 0.8), grade });
    t += cenas[cenas.length - 1].dur;
    // quebras de ritmo: inscrição cedo (depois do nível 1), meio, e placar parcial a cada 4 desafios
    if (n === 12) await painel("meio", "inscricao", F.cedo(n), { n, total: TOTAL }, 1.0);
    else if (n === 24) await painel("meio", "meio", F.meio(n), { n, total: TOTAL }, 1.0);
    else if (n % 4 === 0 && n < TOTAL) await painel("placar", `placar-${n}`, F.placares[(np++) % F.placares.length](n), { n, total: TOTAL }, 0.6);
  }
  await painel("outro", "outro", T.outro, { n: TOTAL, total: TOTAL }, 2.0);

  const shorts = [];
  await falar(voz, F.cta, `${dir}/short-cta.mp3`);
  for (const [k, [lista, gpt, gen, conta]] of video.shorts.entries()) {
    const gancho = lang === "pt" ? gpt : gen;
    const fg = `${dir}/short${k + 1}-gancho.mp3`;
    await falar(voz, gancho.charAt(0) + gancho.slice(1).toLowerCase(), fg);
    let s = 0; const sl = [];
    const dG = fr(durSeg(fg) + 0.3);
    sl.push({ tipo: "gancho", from: 0, dur: dG, audio: rel(`short${k + 1}-gancho`), texto: gancho, fala: gancho }); s += dG;
    let prev = -1;
    for (const [j, num] of lista.entries()) {
      const c = cenas.find((x) => x.tipo === "item" && x.n === num);
      const nv = c.nivel - 1;
      const [cols, rows] = video.grades.vertical[nv];
      const grade = gerarGrade(`short${k + 1}-${num}`, cols, rows, nv, video.itens[num - 1], { evitar: prev });
      prev = grade.alvo;
      const leitura = fr(0.5), revela = leitura + fr(conta);
      const dur = revela + (c.dur - c.revela);
      sl.push({ ...c, from: s, n: j + 1, total: lista.length, conta, leitura, revela, dur, grade, gancho });
      s += dur;
    }
    const dC = fr(durSeg(`${dir}/short-cta.mp3`) + 0.8);
    sl.push({ tipo: "cta", from: s, dur: dC, audio: rel("short-cta"), fala: F.cta, texto: F.ctaTela }); s += dC;
    shorts.push({ total: s, cenas: sl, gancho });
  }
  saida[lang] = { lang, total: t, cenas, shorts, textos: { titulo: T.titulo, nivel: F.nivel, ache: F.ache, placar: F.placar, quantos: F.quantos, fale: F.fale, sub: F.sub, fim: F.fim,
    niveis: NIV, emojiIntro } };
  // miniaturas A/B/C: grade densa com o alvo (gerada aqui para ser reproduzível e o Still não depender da rede)
  saida.thumbs[lang] = [];
  for (const [ti, th] of (video.thumbs?.[lang] ?? []).entries()) {
    const item = video.itens.find((x) => x.e === th.alvo) ?? { e: th.alvo, parecidos: [] };
    if (!REL.get(th.alvo)) throw new Error(`miniatura: alvo ${th.alvo} sem emoji`);
    const grade = gerarGrade(`thumb-${lang}-${ti}`, th.cols, th.rows, th.nivel ?? 3, item, { central: true });
    saida.thumbs[lang].push({ ...th, lang, emoji: REL.get(th.alvo), grade });
  }
  console.log(`${lang}: longo ${(t / FPS / 60).toFixed(1)} min · ${TOTAL} desafios · Shorts: ${shorts.map((x) => (x.total / FPS).toFixed(0) + "s").join(", ")}`);
}
fs.writeFileSync(`src/data/acheemoji-${video.id}.json`, JSON.stringify(saida));
console.log("PREPARO CONCLUIDO");
