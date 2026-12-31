// Prepara o formato "semvogais" (022 Marvel, 023 Harry Potter…): narração (Edge TTS), emojis (Twemoji), efeitos sintetizados
// e linha do tempo do longo e dos Shorts → src/data/semvogais-<id>.json. Clone do preparar-bandeiras100.
// Roda igual no PC e no GitHub Actions. Uso: node scripts/preparar-semvogais.mjs 022-marvel-sem-vogais
import fs from "fs";
import path from "path";
import { MsEdgeTTS, OUTPUT_FORMAT } from "msedge-tts";

const nome = process.argv[2];
if (!nome) throw new Error("Informe o vídeo, ex.: 022-marvel-sem-vogais");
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

// 050: linhas da conta; cada fruta vira "@emoji/<código>.svg" para a tela desenhar a figura
const linhasConta = (x) => Promise.all(x.map(async (l) => (await Promise.all(l.split(" ").map(async (p) => (/\p{Extended_Pictographic}/u.test(p) ? "@" + (await emoji(p)) : p)))).join(" ")));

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

const FIXO = {
  pt: { bloco: "BLOCO", fale: "Fale o nome!", cta: "Qual você errou? Comenta aí e se inscreve!", ctaTela: "Qual você errou? 👇",
    falaBloco: (n, nome) => `Bloco ${n}: ${nome}!`, meio: "Metade do desafio! Já anotou quantos acertou? Se estiver gostando, se inscreve no canal!", sub: "Gostando? Inscreva-se!",
    cedo: (n) => `Já foram ${n} nomes! Se você tá mandando bem, se inscreve no canal e ativa o sininho: toda semana tem desafio novo. Agora fica mais difícil!`,
    final: "RODADA FINAL", nivel: "DIFICULDADE" },
  en: { bloco: "BLOCK", fale: "Say the name!", cta: "Which one did you miss? Comment below and subscribe!", ctaTela: "Which one did you miss? 👇",
    falaBloco: (n, nome) => `Block ${n}: ${nome}!`, meio: "Halfway there! Keeping score? If you're enjoying it, subscribe to the channel!", sub: "Enjoying it? Subscribe!",
    cedo: (n) => `That is ${n} names already! If you are doing great, subscribe and hit the bell: new challenge every week. Now it gets harder!`,
    final: "FINAL ROUND", nivel: "DIFFICULTY" },
};
const CONTA = video.conta ?? [7, 7, 6, 6, 6, 6, 5, 5]; // segundos para pensar por bloco
const nb = video.blocos.length, MEIO = Math.floor(nb / 2);
const TOTAL = video.blocos.reduce((s, b) => s + b.length, 0);

sfx();
for (const n of new Set([...CONTA, ...(video.contaShort ? [video.contaShort] : [])])) wav(`${PUB}/sfx/contagem-${n}.wav`, n, (t) => { const k = t % 1; return k < 0.06 ? Math.sin(Math.PI * 2 * 1800 * t) * Math.exp(-k * 90) * 0.6 : 0; });
for (const e of ["💡", "🔔", "🏆", "🔥"]) await emoji(e);
const emojiIntro = (await emoji(video.emojiIntro ?? "🤔")).replace(/^emoji\/|\.svg$/g, "");
const saida = { id: video.id, fps: FPS, musica: video.musica, cor: video.cor, thumbs: {} };
for (const lang of video.idiomas ?? ["pt", "en"]) {
  const T = video.textos[lang], F = FIXO[lang], voz = video.vozes[lang];
  const dir = `${PUB}/v${video.id}/${lang}`, rel = (n) => `v${video.id}/${lang}/${n}.mp3`;
  const cenas = [];
  let t = 0, n = 0;
  const painel = async (tipo, nomeArq, texto, extra = {}, folga = 0.6) => {
    await falar(voz, texto, `${dir}/${nomeArq}.mp3`);
    const d = fr(durSeg(`${dir}/${nomeArq}.mp3`) + folga);
    cenas.push({ tipo, from: t, dur: d, audio: rel(nomeArq), fala: texto, ...extra }); t += d;
  };
  // video.aberturaDireta (20/12/2026, checklist-video-choque): sem painel de intro e sem painel do bloco 1.
  // O 1º item já está na tela no quadro 0 e a intro é falada por cima dele (como a "chamada" dos Shorts);
  // a contagem só começa quando a fala termina. Meta: 1º item em até 3 s (a maior queda dos longos era aos 10–15 s).
  const DIRETA = !!video.aberturaDireta;
  if (DIRETA) await falar(voz, T.intro, `${dir}/intro.mp3`);
  else await painel("intro", "intro", T.intro, {}, 0.5);
  // Ideias do MrBeast (28/11/2026), todas opcionais — vídeo sem esses campos sai igual ao 022:
  //  textos[lang].ganchos: string[] (1 por bloco) → fala de transição que promete o próximo bloco (reengajar a cada 1–3 min)
  //  textos[lang].final: string → o último bloco vira "RODADA FINAL" com painel próprio (clímax guardado para o fim;
  //    a intro deve prometer essa rodada desde o começo)
  //  video.escada: true → medidor de dificuldade (n/nb) no painel de cada bloco: a aposta sobe a cada bloco
  const temFinal = !!T.final;
  for (const [bi, bloco] of video.blocos.entries()) {
    if (bi === 2) await painel("meio", "inscricao", T.cedo ?? F.cedo(n), { n, total: TOTAL }, 1.0); // pedido cedo (~3–4 min)
    if (bi === MEIO && !video.semMeio) await painel("meio", "meio", F.meio, { n, total: TOTAL }, 1.0);
    const ultimo = temFinal && bi === nb - 1;
    const falaB0 = ultimo ? T.final : [F.falaBloco(bi + 1, T.blocos[bi]), T.ganchos?.[bi]].filter(Boolean).join(" ");
    if (!(DIRETA && bi === 0)) await painel(ultimo ? "final" : "bloco", `bloco-${bi + 1}`, falaB0,
      { bloco: bi + 1, nome: T.blocos[bi], conta: CONTA[bi], ...(video.escada ? { nivel: bi + 1 } : {}) }, ultimo ? 1.0 : 0.6);
    for (const [i, it] of bloco.entries()) {
      n++;
      const [resp, cur, pista, falaExtra] = it[lang];
      const fb = `${dir}/b${bi + 1}-${i + 1}.mp3`;
      const falaB = falaExtra ?? (pista ? `${pista}... ${resp}! ${cur}` : `${resp}! ${cur}`);
      await falar(voz, falaB, fb);
      const abre = DIRETA && n === 1;
      // it.q (charada, 21/12/2026): a pergunta é lida antes da contagem e a resposta sem vogais fica na tela como dica.
      const q = it.q?.[lang];
      let qSolo = null, chamadaQ = null, falaQ = null;
      if (q) {
        qSolo = `q${bi + 1}-${i + 1}`; await falar(voz, q, `${dir}/${qSolo}.mp3`);
        chamadaQ = qSolo; falaQ = q;
        if (abre) { chamadaQ = `q${bi + 1}-${i + 1}-abre`; falaQ = `${T.intro} ${q}`; await falar(voz, falaQ, `${dir}/${chamadaQ}.mp3`); }
      }
      const leitura = q ? fr(durSeg(`${dir}/${chamadaQ}.mp3`) + 0.4) : abre ? fr(durSeg(`${dir}/intro.mp3`) + 0.3) : fr(0.5), revela = leitura + fr(CONTA[bi]);
      const c = { tipo: "item", from: t, n, total: TOTAL, bloco: bi + 1, conta: CONTA[bi], emoji: await emoji(it.e), ...(it.f ? { emojiR: await emoji(it.f) } : {}), ...(it.s ? { soma: await Promise.all(it.s.map(emoji)) } : {}), ...(it.alt ? { alts: it.alt, certa: it.c } : {}), ...(it.x ? { linhas: await linhasConta(it.x) } : {}), letras: pista ?? resp, resposta: resp, curiosidade: cur, lang,
        audioB: rel(`b${bi + 1}-${i + 1}`), falaB, leitura, revela, dur: revela + fr(durSeg(fb) + 0.8), ...(ultimo ? { final: true } : {}), ...(q ? { charada: q, chamada: rel(chamadaQ), fala: falaQ, qSolo: rel(qSolo), q } : abre ? { chamada: rel("intro"), fala: T.intro } : {}) };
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
    // video.contaShort: Short abre direto no primeiro desafio (gancho só falado) e usa contagem curta
    if (!video.contaShort) { lista.push({ tipo: "gancho", from: 0, dur: dG, audio: rel(`short${k + 1}-gancho`), texto: gancho, fala: gancho }); s += dG; }
    for (const [j, c] of itens.entries()) {
      let x = { ...c, from: s, n: j + 1, total: itens.length, chamada: undefined };
      if (c.charada) {
        // charada no Short: 1º item = gancho + pergunta numa fala só; os outros mantêm a pergunta lida
        let ch = c.qSolo, fala = c.q;
        if (j === 0) { ch = rel(`short${k + 1}-gancho-q`); fala = `${gancho.charAt(0) + gancho.slice(1).toLowerCase()} ${c.q}`; await falar(voz, fala, `${dir}/short${k + 1}-gancho-q.mp3`); }
        const leitura = fr(durSeg(`${PUB}/${ch}`) + 0.4), conta = video.contaShort ?? c.conta, revela = leitura + fr(conta);
        x = { ...x, chamada: ch, fala, conta, leitura, revela, dur: c.dur - c.revela + revela, final: false };
        lista.push(x); s += x.dur; continue;
      }
      if (c.chamada) x = { ...x, leitura: fr(0.5), revela: fr(0.5) + fr(c.conta), dur: c.dur - c.revela + fr(0.5) + fr(c.conta) };
      if (video.contaShort) {
        const leitura = j ? x.leitura : Math.max(x.leitura, dG), revela = leitura + fr(video.contaShort);
        x = { ...x, conta: video.contaShort, leitura, revela, dur: x.dur - x.revela + revela, final: false, ...(j ? {} : { chamada: rel(`short${k + 1}-gancho`), fala: gancho }) };
      }
      lista.push(x); s += x.dur;
    }
    const dC = fr(durSeg(`${dir}/short-cta.mp3`) + 0.8);
    lista.push({ tipo: "cta", from: s, dur: dC, audio: rel("short-cta"), fala: F.cta, texto: F.ctaTela }); s += dC;
    shorts.push({ total: s, cenas: lista, gancho });
  }
  saida[lang] = { lang, total: t, cenas, shorts, textos: { titulo: T.titulo, bloco: F.bloco, fale: F.fale, sub: F.sub, blocos: T.blocos, fim: F.ctaTela, emojiIntro,
    ...(temFinal ? { final: F.final, nivel: F.nivel } : video.escada ? { nivel: F.nivel } : {}), ...(video.rotuloN ? { rotuloN: video.rotuloN } : {}), ...(video.visual ? { visual: video.visual } : {}), ...(video.cabeca ? { cabeca: video.cabeca } : {}) } };
  // miniaturas A/B/C (molde de letras): emoji baixado aqui para o Still não depender da rede
  saida.thumbs[lang] = [];
  for (const th of video.thumbs?.[lang] ?? []) saida.thumbs[lang].push({ ...th, lang, emoji: await emoji(th.emoji), ...(th.bandeiras ? { bandeiras: await Promise.all(th.bandeiras.map(emoji)) } : {}) });
  console.log(`${lang}: longo ${(t / FPS / 60).toFixed(1)} min · ${TOTAL} itens · Shorts: ${shorts.map((x) => (x.total / FPS).toFixed(0) + "s").join(", ")}`);
}
fs.writeFileSync(`src/data/semvogais-${video.id}.json`, JSON.stringify(saida));
