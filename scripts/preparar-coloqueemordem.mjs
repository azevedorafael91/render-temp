// Prepara o formato "coloqueemordem" (028 Coloque em Ordem): narração (Edge TTS), emojis (Twemoji), efeitos sintetizados
// e linha do tempo do longo e dos Shorts → src/data/coloqueemordem-<id>.json. Roda igual no PC e no GitHub Actions.
// Uso: node scripts/preparar-coloqueemordem.mjs 028-coloque-em-ordem
import fs from "fs";
import path from "path";
import { MsEdgeTTS, OUTPUT_FORMAT } from "msedge-tts";

const nome = process.argv[2];
if (!nome) throw new Error("Informe o vídeo, ex.: 028-coloque-em-ordem");
const video = (await import(`../videos/${nome}.mjs`)).default;
const FPS = video.fps ?? 24, PUB = "public", BITRATE = 96000;
const durSeg = (f) => (fs.statSync(f).size * 8) / BITRATE;
const fr = (s) => Math.round(s * FPS);
const atraso = Math.round(FPS * 0.42); // mesmo cálculo do ColoqueEmOrdem.tsx: intervalo entre cada revelação em cascata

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
  wav(`${PUB}/sfx/whoosh.wav`, 0.45, (t) => { const r = Math.random() * 2 - 1; ult = ult + (0.08 + 0.5 * Math.sin(Math.PI * t / 0.45)) * (r - ult); return ult * Math.sin(Math.PI * t / 0.45) * 0.9; });
  wav(`${PUB}/sfx/nivel.wav`, 0.7, (t) => { const notas = [523, 659, 784, 1047]; const k = Math.min(3, Math.floor(t / 0.11)); return S(P * notas[k] * t) * Math.exp(-(t - k * 0.11) * 6) * 0.3; });
  wav(`${PUB}/sfx/revela.wav`, 0.8, (t) => (S(P * 659 * t) * Math.exp(-t * 7) + (t > 0.12 ? S(P * 988 * (t - 0.12)) * Math.exp(-(t - 0.12) * 4) : 0)) * 0.33);
}

// formata um valor já numérico: idade usa ano puro (com "a.C."/"BC" se negativo, sem separador de milhar);
// os demais tipos usam separador de milhar (exceto decimais menores que 1, como 0,3 km/h ou 0,02 kg).
function fmtNum(n, tipo, lang) {
  if (tipo === "idade") {
    const abs = String(Math.abs(Math.round(n)));
    if (n < 0) return lang === "en" ? `${abs} BC` : `${abs} a.C.`;
    return abs;
  }
  if (Math.abs(n) >= 1) {
    const r = Math.round(n);
    return r.toString().replace(/\B(?=(\d{3})+(?!\d))/g, lang === "en" ? "," : ".");
  }
  const s = n.toString();
  return lang === "en" ? s : s.replace(".", ",");
}
const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
const enumerar = (lista, lang) => {
  if (lista.length <= 1) return lista.join("");
  const ultimo = lista[lista.length - 1], resto = lista.slice(0, -1);
  return `${resto.join(", ")} ${lang === "en" ? "and" : "e"} ${ultimo}`;
};
// embaralho determinístico (mesma seed → mesma ordem de exibição, para o preparar poder rodar de novo sem mudar nada)
function seededShuffle(arr, seed) {
  const a = [...arr];
  let s = seed * 9301 + 49297;
  const rand = () => { s = (s * 9301 + 49297) % 233280; return s / 233280; };
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rand() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}

const FIXO = {
  pt: { nivelTxt: "NÍVEL", subs: "Gostando? Inscreva-se!", ordene: "ORDENE",
    placar: "Quantos você acertou?", placarSub: "RODADAS",
    cta: "Quantos você colocou em ordem certa? Comenta aí e se inscreve!", ctaTela: "QUANTOS VOCÊ ACERTOU? COMENTA AÍ!",
    nivel: (n, nm) => [`Nível 1: ${nm}! Vamos começar.`, `Nível 2: ${nm}! Agora esquenta.`, `Nível 3: ${nm}! Os números ficam parecidos.`, `Nível 4: ${nm}! Só os melhores acertam.`][n - 1],
    placarFala: (n) => [`Quantos você colocou em ordem até agora? Foram ${n} rodadas! Anota aí!`, `E aí, quantos você já acertou? Já são ${n} rodadas! Conta nos comentários.`,
      `Hora do placar! Foram ${n} rodadas. Quantos você acertou?`, `Anota o seu placar! Já foram ${n} rodadas.`, `Quantos até aqui? ${n} rodadas! Confere o seu placar.`],
    cedo: (n) => `Já foram ${n} desafios! Se você está mandando bem, se inscreve no canal e ativa o sininho: toda semana tem desafio novo. Agora fica mais difícil!`,
    meio: (n) => `Metade do desafio, ${n} rodadas! Já contou quantos você acertou? Se estiver gostando, se inscreve no canal!` },
  en: { nivelTxt: "LEVEL", subs: "Enjoying it? Subscribe!", ordene: "ORDER IT",
    placar: "How many did you get?", placarSub: "ROUNDS",
    cta: "How many did you put in the right order? Comment below and subscribe!", ctaTela: "HOW MANY DID YOU GET? COMMENT BELOW!",
    nivel: (n, nm) => [`Level 1: ${nm}! Let's get started.`, `Level 2: ${nm}! Now it heats up.`, `Level 3: ${nm}! The numbers get close.`, `Level 4: ${nm}! Only the best get these.`][n - 1],
    placarFala: (n) => [`How many have you ordered correctly so far? That was ${n} rounds! Write it down!`, `So, how many have you got right? ${n} rounds already! Tell us in the comments.`,
      `Scoreboard time! That was ${n} rounds. How many did you get?`, `Keep your score! ${n} rounds so far.`, `How many so far? ${n} rounds! Check your score.`],
    cedo: (n) => `That is ${n} challenges already! If you are doing great, subscribe and hit the bell: new challenge every week. Now it gets harder!`,
    meio: (n) => `Halfway there, ${n} rounds! Have you been counting how many you got right? If you are enjoying it, subscribe to the channel!` },
};
const NIVEIS = video.niveis, TOTAL = NIVEIS.reduce((s, n) => s + n.rodadas.length, 0);
const CONTA_SHORT = video.contaShort ?? [2, 2, 2, 2];

// ---------- valida os dados ----------
{
  const falta = [];
  for (const [ni, nv] of NIVEIS.entries()) {
    for (const [ri, r] of nv.rodadas.entries()) {
      if (!video.tipos[r.tipo]) falta.push(`tipo ${r.tipo} (nível ${ni + 1} rodada ${ri + 1})`);
      const vals = [];
      for (const [k, v] of r.itens) {
        if (!video.itens[k]) falta.push(`item ${k} (nível ${ni + 1} rodada ${ri + 1})`);
        vals.push(v);
      }
      for (let i = 1; i < vals.length; i++) if (!(vals[i] > vals[i - 1])) falta.push(`valores não crescentes no nível ${ni + 1} rodada ${ri + 1}`);
      if (r.itens.length !== 4) falta.push(`rodada com ${r.itens.length} itens (nível ${ni + 1} rodada ${ri + 1}), esperado 4`);
    }
  }
  console.log(`total: ${TOTAL} rodadas em ${NIVEIS.length} níveis`);
  if (falta.length) throw new Error("dados inválidos: " + falta.join("; "));
}

sfx();
for (const n of new Set([...NIVEIS.map((x) => x.conta), ...CONTA_SHORT])) wav(`${PUB}/sfx/contagem-${n}.wav`, n, (t) => { const k = t % 1; return k < 0.06 ? Math.sin(Math.PI * 2 * 1800 * t) * Math.exp(-k * 90) * 0.6 : 0; });
for (const e of ["💡", "🔔", "🏆", "📝"]) await emoji(e);
const emojiIntro = (await emoji(video.textos.pt.emojiIntro ?? "🧩")).replace(/^emoji\/|\.svg$/g, "");
const saida = { id: video.id, fps: FPS, musica: video.musica, thumbs: {} };

for (const [li, lang] of ["pt", "en"].entries()) {
  const T = video.textos[lang], F = FIXO[lang], voz = video.vozes[lang];
  const dir = `${PUB}/v${video.id}/${lang}`, rel = (n) => `v${video.id}/${lang}/${n}.mp3`;
  const cenas = [];
  let t = 0, n = 0, placarN = 0;
  const painel = async (tipo, nomeArq, texto, extra = {}, folga = 0.6) => {
    await falar(voz, texto, `${dir}/${nomeArq}.mp3`);
    const d = fr(durSeg(`${dir}/${nomeArq}.mp3`) + folga);
    cenas.push({ tipo, from: t, dur: d, audio: rel(nomeArq), fala: texto, ...extra }); t += d;
  };
  const nomesNivel = NIVEIS.map((x) => x.nome[li]);
  await painel("intro", "intro", T.intro, {}, 0.5);
  for (const [ni, nv] of NIVEIS.entries()) {
    await painel("nivel", `nivel-${ni + 1}`, F.nivel(ni + 1, nv.nome[li]), { nivel: ni + 1, nivelNome: nv.nome[li], conta: nv.conta }, 0.5);
    for (const [ri, r] of nv.rodadas.entries()) {
      n++;
      const tp = video.tipos[r.tipo];
      const corretos = r.itens.map(([k, v], idx) => ({ key: k, valor: v, posicaoCorreta: idx + 1 }));
      const exibicao = seededShuffle(corretos, n);
      const nomesQ = exibicao.map((oi) => video.itens[oi.key][lang === "pt" ? "fp" : "fe"]);
      const falaQ = lang === "pt"
        ? `Coloque em ordem, ${tp.ordem[0]}: ${enumerar(nomesQ, "pt")}. Quem vem primeiro?`
        : `Put these in order, ${tp.ordem[1]}: ${enumerar(nomesQ, "en")}. What comes first?`;
      const ordinalFala = lang === "pt" ? ["primeiro", "segundo", "terceiro", "quarto"] : ["first", "second", "third", "fourth"];
      const partesB = corretos.map((oi, idx) => {
        const it = video.itens[oi.key];
        const fmt = fmtNum(oi.valor, r.tipo, lang);
        const nomeFala = it[lang === "pt" ? "fp" : "fe"];
        const pred = lang === "pt" ? tp.pt(fmt) : tp.en(fmt);
        return lang === "pt" ? `${cap(ordinalFala[idx])}, ${nomeFala}, que ${pred}` : `${cap(ordinalFala[idx])}, ${nomeFala}, which ${pred}`;
      });
      const falaB = `${partesB.join(". ")}. ${r[lang]}`.replace(/\.\.+/g, ".");
      const fq = `${dir}/r${n}-q.mp3`, fb = `${dir}/r${n}-b.mp3`;
      await falar(voz, falaQ, fq); await falar(voz, falaB, fb);
      const q = fr(durSeg(fq) + 0.25), b = fr(durSeg(fb) + 0.5);
      const itensDisplay = [];
      for (const oi of exibicao) {
        const it = video.itens[oi.key];
        itensDisplay.push({ emoji: await emoji(it.e), nome: it[lang], nota: lang === "pt" ? it.np : it.ne,
          un: tp.un[li], fmt: fmtNum(oi.valor, r.tipo, lang), posicaoCorreta: oi.posicaoCorreta });
      }
      const revela = q + fr(nv.conta);
      const dur = revela + 3 * atraso + 8 + b;
      cenas.push({ tipo: "item", from: t, dur, n, total: TOTAL, nivel: ni + 1, nivelNome: nv.nome[li], conta: nv.conta,
        rot: tp.rot[li], rotEmoji: await emoji(tp.ro), itens: itensDisplay, cur: r[lang], lang,
        audioQ: rel(`r${n}-q`), audioB: rel(`r${n}-b`), falaQ, falaB, leitura: q, revela, qf: q, bf: b });
      t += dur;
      if (n === video.cedo) await painel("inscricao", "inscricao-cedo", F.cedo(n), { feitas: n, total: TOTAL }, 1.0);
      else if (n === video.meio) await painel("inscricao", "inscricao-meio", F.meio(n), { feitas: n, total: TOTAL }, 1.0);
      else if (video.placares.includes(n)) await painel("placar", `placar-${n}`, F.placarFala(n)[placarN++ % 5], { feitas: n, total: TOTAL }, 0.8);
    }
  }
  await painel("outro", "outro", T.outro, {}, 2.0);

  // ---------- Shorts: reaproveita as rodadas já narradas, com contagem mais curta ----------
  const shorts = [];
  await falar(voz, F.cta, `${dir}/short-cta.mp3`);
  for (const [k, [rodadas, gpt, gen]] of video.shorts.entries()) {
    const gancho = lang === "pt" ? gpt : gen;
    const fg = `${dir}/short${k + 1}-gancho.mp3`;
    await falar(voz, gancho.charAt(0) + gancho.slice(1).toLowerCase(), fg);
    const itensRodadas = rodadas.map((num) => cenas.find((c) => c.tipo === "item" && c.n === num));
    if (itensRodadas.some((x) => !x)) throw new Error(`Short ${k + 1}: rodada inexistente`);
    let s = 0; const lista = [];
    const dG = fr(durSeg(fg) + 0.3);
    lista.push({ tipo: "gancho", from: 0, dur: dG, audio: rel(`short${k + 1}-gancho`), texto: gancho, fala: gancho }); s += dG;
    itensRodadas.forEach((c, j) => {
      const cs = CONTA_SHORT[c.nivel - 1];
      const revela = c.qf + fr(cs);
      const d = revela + 3 * atraso + 8 + c.bf;
      lista.push({ ...c, from: s, n: j + 1, total: itensRodadas.length, conta: cs, leitura: c.qf, revela, dur: d }); s += d;
    });
    const dC = fr(durSeg(`${dir}/short-cta.mp3`) + 0.4);
    lista.push({ tipo: "cta", from: s, dur: dC, audio: rel("short-cta"), fala: F.cta, texto: F.ctaTela }); s += dC;
    shorts.push({ total: s, cenas: lista, gancho });
  }
  saida[lang] = { lang, total: t, cenas, shorts, textos: { titulo: T.titulo, sub: T.sub, selo: T.selo, nivelTxt: F.nivelTxt, niveis: nomesNivel,
    fim: F.ctaTela, subs: F.subs, placar: F.placar, placarSub: F.placarSub, emojiIntro, cedo: F.cedo(video.cedo), meio: F.meio(video.meio), ordene: F.ordene } };
  saida.thumbs[lang] = [];
  for (const th of video.thumbs?.[lang] ?? []) {
    const itensThumb = [];
    for (const it of th.itens) itensThumb.push({ emoji: await emoji(it.emoji), nome: it.nome });
    saida.thumbs[lang].push({ lang, faixa: th.faixa, selo: th.selo, sub: th.sub, cor: th.cor, itens: itensThumb });
  }
  console.log(`${lang}: longo ${(t / FPS / 60).toFixed(1)} min · ${TOTAL} rodadas · Shorts: ${shorts.map((x) => (x.total / FPS).toFixed(0) + "s").join(", ")}`);
}
fs.writeFileSync(`src/data/coloqueemordem-${video.id}.json`, JSON.stringify(saida));
console.log(`gravado src/data/coloqueemordem-${video.id}.json`);
