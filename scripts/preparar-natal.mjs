// Prepara um vídeo do formato "natal" (017 Desafio de Natal em Família): narração (Edge TTS, grátis), emojis (Twemoji),
// efeitos sonoros sintetizados e linha do tempo do longo e dos Shorts nos dois idiomas → src/data/natal-<id>.json.
// Roda igual no PC e no GitHub Actions. Uso: node scripts/preparar-natal.mjs 017-natal
import fs from "fs";
import path from "path";
import { MsEdgeTTS, OUTPUT_FORMAT } from "msedge-tts";

const nome = process.argv[2];
if (!nome) throw new Error("Informe o vídeo, ex.: 017-natal");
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

const minusc = (s) => (/^(Natal|Papai|Expresso|Christmas|Santa)\b/.test(s) ? s : s.charAt(0).toLowerCase() + s.slice(1));
const graf = (s) => [...new Intl.Segmenter("pt", { granularity: "grapheme" }).segment(s)].map((x) => x.segment);
const RODADAS = ["prefere", "emojis", "fato", "naodiga"];

sfx(); sino();
for (const e of ["🎄", "⭐", "🎅", "🎁", "👨", "👩", "👧", "👦", "👵", "💡", "🗣️", "🔔", "📝"]) await emoji(e); // decoração (ver EMOJIS_NATAL em Natal.tsx)
// tema (021+): enfeites do cartão, da abertura e do final, e o objeto das miniaturas
const TM = video.tema ?? {};
for (const e of [...(TM.deco ?? []), ...(TM.fim ?? []), ...(TM.abre ? [TM.abre] : []), ...Object.values(video.thumbs ?? {}).flat().map((t) => t.emoji)]) await emoji(e);
const saida = { id: video.id, fps: FPS, musica: video.musica, cenarios: video.cenarios, tema: video.tema, thumbs: video.thumbs };
for (const lang of ["pt", "en"]) {
  const T = video.textos[lang], voz = video.vozes[lang];
  const dir = `${PUB}/v${video.id}/${lang}`, rel = (n) => `v${video.id}/${lang}/${n}.mp3`;
  const cenas = [];
  let t = 0;
  const painel = async (tipo, nomeArq, texto, extra = {}, folga = 0.6) => {
    await falar(voz, texto, `${dir}/${nomeArq}.mp3`);
    const d = fr(durSeg(`${dir}/${nomeArq}.mp3`) + folga);
    cenas.push({ tipo, from: t, dur: d, audio: rel(nomeArq), fala: texto, ...extra }); t += d;
  };
  await painel("intro", "intro", T.intro, { cenario: "abertura" }, 0.5);
  for (const [ri, rk] of RODADAS.entries()) {
    const R = video[rk], TR = T.rodadas[rk];
    await painel("rodada", `rodada-${rk}`, TR.fala, { rodada: rk, ordem: ri + 1, nome: TR.nome, regra: TR.regra, cenario: rk }, 0.8);
    for (const [i, it] of R.itens.entries()) {
      const id = `${rk}-${i + 1}`, fa = `${dir}/${id}-a.mp3`, fb = `${dir}/${id}-b.mp3`;
      const c = { tipo: "item", rodada: rk, cenario: rk, n: i + 1, total: R.itens.length, conta: R.conta };
      if (rk === "prefere") {
        const [ea, pa, na] = it.a, [eb, pb, nb] = it.b, ta = lang === "pt" ? pa : na, tb = lang === "pt" ? pb : nb;
        Object.assign(c, { opA: { emoji: await emoji(ea), texto: ta }, opB: { emoji: await emoji(eb), texto: tb }, curiosidade: it[lang],
          falaA: `${T.prefereFala} ${minusc(ta)}, ${T.ouFala} ${minusc(tb)}?`, falaB: it[lang] });
      } else if (rk === "emojis") {
        const [resp, cur] = it[lang];
        Object.assign(c, { emojis: await Promise.all(graf(it.e).map(emoji)), resposta: resp, curiosidade: cur,
          falaA: T.perguntasEmoji[i], falaB: `${T.falaEmoji} ${resp}! ${cur}` });
      } else if (rk === "fato") {
        const [af, ex] = it[lang];
        Object.assign(c, { v: it.v, emoji: await emoji(it.e), pedido: af, curiosidade: ex, falaA: af, falaB: `${it.v ? T.falaFato : T.falaFake} ${ex}` });
      } else {
        const [ped, resp, cur] = it[lang];
        Object.assign(c, { emoji: await emoji(it.e), emojiResposta: await emoji(it.r), pedido: ped, resposta: resp, curiosidade: cur,
          falaA: ped, falaB: `${T.eudisseFala} ${resp} ${cur}` });
      }
      await falar(voz, c.falaA, fa); await falar(voz, c.falaB, fb);
      c.audioA = rel(`${id}-a`); c.audioB = rel(`${id}-b`);
      c.leitura = fr(Math.max(1.6, durSeg(fa) + 0.3)); c.revela = c.leitura + fr(R.conta); c.dur = c.revela + fr(durSeg(fb) + 1.1);
      c.from = t; t += c.dur; cenas.push(c);
    }
    if (T.placar[rk]) await painel("placar", `placar-${rk}`, T.placar[rk], { cenario: "abertura", sub: (video.inscricao ?? ["emojis"]).includes(rk) }, 1.6);
  }
  await painel("outro", "outro", T.outro, { cenario: "final" }, 2.0);

  // Shorts: gancho falado + itens seguidos + CTA da rodada ("qual você errou?")
  const shorts = [];
  for (const rk of RODADAS) await falar(voz, T.ctaShort[rk], `${dir}/cta-${rk}.mp3`);
  for (const [k, [rk, ini, qtd, gpt, gen]] of video.shorts.entries()) {
    const gancho = lang === "pt" ? gpt : gen;
    const fg = `${dir}/short${k + 1}-gancho.mp3`;
    const gLimpo = gancho.replace(/\p{Extended_Pictographic}/gu, "").trim();
    await falar(voz, gLimpo.charAt(0) + gLimpo.slice(1).toLowerCase(), fg);
    const itens = cenas.filter((c) => c.tipo === "item" && c.rodada === rk).slice(ini, ini + qtd);
    let s = 0; const lista = [];
    const dG = fr(durSeg(fg) + 0.3);
    lista.push({ tipo: "gancho", from: 0, dur: dG, audio: rel(`short${k + 1}-gancho`), texto: gancho, fala: gancho, cenario: rk, rodada: rk }); s += dG;
    for (const c of itens) { lista.push({ ...c, from: s }); s += c.dur; }
    const dC = fr(durSeg(`${dir}/cta-${rk}.mp3`) + 0.8);
    lista.push({ tipo: "cta", from: s, dur: dC, audio: rel(`cta-${rk}`), fala: T.ctaShort[rk], texto: T.ctaTela[rk], cenario: rk, rodada: rk }); s += dC;
    shorts.push({ total: s, cenas: lista, gancho, rodada: rk });
  }
  const { titulo, comoJogar, ou, fato, fake, rotulo, eudisse, placarTela, placarSub, fim, fale, escolha, rodadaN } = T;
  const nomes = Object.fromEntries(RODADAS.map((r) => [r, T.rodadas[r].nome]));
  saida[lang] = { lang, total: t, cenas, shorts, textos: { titulo, comoJogar, ou, fato, fake, rotulo, eudisse, placarTela, placarSub, fim, fale, escolha, rodadaN, nomes } };
  console.log(`${lang}: longo ${(t / FPS / 60).toFixed(1)} min · Shorts: ${shorts.map((x) => (x.total / FPS).toFixed(0) + "s").join(", ")}`);
}
fs.writeFileSync(`src/data/natal-${video.id}.json`, JSON.stringify(saida));
