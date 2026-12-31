// Prepara um vídeo do formato "presente" (019 Escolha Seu Presente): narração (Edge TTS, grátis), emojis (Twemoji),
// efeitos sonoros sintetizados e linha do tempo do longo e dos 8 Shorts nos dois idiomas → src/data/presente-<id>.json.
// Roda igual no PC e no GitHub Actions. Uso: node scripts/preparar-presente.mjs 019-escolha-seu-presente
import fs from "fs";
import path from "path";
import { MsEdgeTTS, OUTPUT_FORMAT } from "msedge-tts";

const nome = process.argv[2];
if (!nome) throw new Error("Informe o vídeo, ex.: 019-escolha-seu-presente");
const video = (await import(`../videos/${nome}.mjs`)).default;
const FPS = video.fps ?? 24, PUB = "public", BITRATE = 96000;
let RITMO = 1; // velocidade de reprodução da fala no vídeo (a duração das cenas já considera)
const durSeg = (f) => (fs.statSync(f).size * 8) / BITRATE / RITMO;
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


// ---------- linha do tempo ----------
const NUM = {
  pt: { 0: "zero", 1: "um", 2: "dois", 3: "três", 4: "quatro", 5: "cinco", 6: "seis", 10: "dez", 20: "vinte" },
  en: { 0: "zero", 1: "one", 2: "two", 3: "three", 4: "four", 5: "five", 6: "six", 10: "ten", 20: "twenty" },
};
const palavra = (lang, n) => { const w = NUM[lang][Math.abs(n)]; if (!w) throw new Error(`número sem palavra: ${n}`); return w; };
const ptsFala = (lang, p) => {
  const n = Math.abs(p), w = palavra(lang, n);
  if (lang === "pt") return p > 0 ? `mais ${w} ${n === 1 ? "ponto" : "pontos"}!` : p < 0 ? `menos ${w} ${n === 1 ? "ponto" : "pontos"}.` : "zero pontos.";
  return p > 0 ? `plus ${w} ${n === 1 ? "point" : "points"}!` : p < 0 ? `minus ${w} ${n === 1 ? "point" : "points"}.` : "zero points.";
};
const maiusc1 = (s) => s.charAt(0).toUpperCase() + s.slice(1);

// decoração e itens (Twemoji baixado uma vez)
for (const e of ["🎄", "⭐", "🎅", "🎁", "👨", "👩", "👧", "👦", "👵", "💡", "🗣️", "🔔", "📝", "👇", "🏆", "✈️", "🍗"]) await emoji(e); // ver EMOJIS_PRESENTE em Presente.tsx
for (const f of video.fases) { await emoji(f.emoji); for (const r of f.rodadas) for (const it of r.itens) await emoji(it[0]); }
sfx(); sino();

const rodadasPlanas = video.fases.flatMap((f, fi) => f.rodadas.map((r) => ({ ...r, fase: fi, mult: f.mult })));
const TOTAL = rodadasPlanas.length;
const saida = { id: video.id, fps: FPS, musica: video.musica, cenarios: video.cenarios, thumbs: video.thumbs };

for (const lang of ["pt", "en"]) {
  const T = video.textos[lang], voz = video.vozes[lang], li = lang === "pt" ? 1 : 2;
  RITMO = video.ritmo?.[lang] ?? 1; const CONTA = video.conta?.[lang] ?? 5, CONTA_SHORT = video.contaShort?.[lang] ?? video.contaShort;
  const dir = `${PUB}/v${video.id}/${lang}`, rel = (n) => `v${video.id}/${lang}/${n}.mp3`;
  const cenas = [];
  let t = 0;
  const painel = async (tipo, nomeArq, texto, extra = {}, folga = 0.6) => {
    await falar(voz, texto, `${dir}/${nomeArq}.mp3`);
    const d = fr(durSeg(`${dir}/${nomeArq}.mp3`) + folga);
    cenas.push({ tipo, from: t, dur: d, audio: rel(nomeArq), fala: texto, ...extra }); t += d;
  };

  // fala de cada rodada (gravada uma vez; o longo e os Shorts reaproveitam os mesmos arquivos)
  const falas = {};
  const preparaRodada = async (n) => {
    if (falas[n]) return falas[n];
    const R = rodadasPlanas[n - 1];
    const perg = T.pergunta[(n - 1) % T.pergunta.length], dobro = R.mult > 1 ? ` ${T.dobroFala}` : "";
    const o = { falaA: `${T.rodadaFala} ${n}. ${perg}${dobro}`, falaSA: `${perg}${dobro}`, falaB: [], itens: [] };
    await falar(voz, o.falaA, `${dir}/r${n}-a.mp3`);
    for (const [i, it] of R.itens.entries()) {
      const base = it[3], pts = base * R.mult;
      const pool = base >= 8 ? T.comOtimo : base >= 2 ? T.comMedio : T.comMico;
      const fala = `${T.caixaFala} ${palavra(lang, i + 1)}: ${it[li]}! ${pool[(n + i) % pool.length]} ${ptsFala(lang, pts)}`;
      o.falaB.push(fala); o.itens.push({ emoji: await emoji(it[0]), nome: maiusc1(it[li]), pts });
      await falar(voz, fala, `${dir}/r${n}-b${i + 1}.mp3`);
    }
    o.curTexto = R.cur[li]; o.falaCur = `${T.sabiaFala} ${o.curTexto}`;
    await falar(voz, o.falaCur, `${dir}/r${n}-cur.mp3`);
    return (falas[n] = o);
  };
  // monta a cena da rodada (tempos em frames dentro da cena); curto = Short (fala sem "Rodada N")
  const cenaRodada = async (n, conta, curto, extra = {}) => {
    const R = rodadasPlanas[n - 1], o = await preparaRodada(n);
    let arqA = `r${n}-a`;
    if (curto) { arqA = `r${n}-sa`; await falar(voz, o.falaSA, `${dir}/${arqA}.mp3`); }
    const leitura = fr(Math.max(1.6, durSeg(`${dir}/${arqA}.mp3`) + 0.3));
    const abre = [leitura + fr(conta)], audioB = [];
    let fim = 0, curDe = 0, curAte = 0;
    for (let i = 0; i < 3; i++) {
      fim = abre[i] + 10 + fr(durSeg(`${dir}/r${n}-b${i + 1}.mp3`));
      audioB.push(rel(`r${n}-b${i + 1}`));
      if (i === R.cur[0]) { curDe = fim + fr(0.25); curAte = curDe + fr(durSeg(`${dir}/r${n}-cur.mp3`)); fim = curAte; }
      if (i < 2) abre.push(fim + fr(0.45));
    }
    return { tipo: "rodada", fase: R.fase, mult: R.mult, n, conta, leitura, abre, curDe, curAte, cur: R.cur[0], curTexto: o.curTexto,
      audioA: rel(arqA), falaA: curto ? o.falaSA : o.falaA, audioB, falaB: o.falaB, audioCur: rel(`r${n}-cur`), falaCur: o.falaCur,
      itens: o.itens, total: TOTAL, dur: fim + fr(1.2), cenario: `f${R.fase + 1}`, ...extra };
  };

  // ----- longo -----
  await painel("intro", "intro", T.intro, { cenario: "abertura" }, 0.4);
  console.log(`  ${lang}: abertura falada = ${durSeg(`${dir}/intro.mp3`).toFixed(1)} s (meta: até 5 s)`);
  await painel("como", "como", T.como, { cenario: "abertura" }, 0.6);
  for (let n = 1; n <= TOTAL; n++) {
    const fi = rodadasPlanas[n - 1].fase;
    if ((n - 1) % 6 === 0) await painel("fase", `fase-${fi + 1}`, T.fasesFala[fi], { fase: fi, cenario: `f${fi + 1}` }, 0.8);
    const c = await cenaRodada(n, CONTA, false);
    c.from = t; t += c.dur; cenas.push(c);
    if (T.placar[n]) await painel("placar", `placar-${n}`, T.placar[n], { cenario: `f${fi + 1}`, sub: n === 6 || n === 12, fase: fi }, 1.4);
  }
  await painel("outro", "outro", T.outro, { cenario: "final" }, 2.0);

  // ----- Shorts -----
  await falar(voz, T.ctaShort, `${dir}/cta.mp3`);
  const shorts = [];
  for (const [k, [rodadas, gpt, gen]] of video.shorts.entries()) {
    const gancho = lang === "pt" ? gpt : gen;
    const fg = `${dir}/short${k + 1}-gancho.mp3`;
    const g = gancho.toLowerCase();
    await falar(voz, g.charAt(0).toUpperCase() + g.slice(1), fg);
    let s = 0; const lista = [];
    const fase0 = rodadasPlanas[rodadas[0] - 1].fase;
    const dG = fr(durSeg(fg) + 0.4);
    lista.push({ tipo: "gancho", from: 0, dur: dG, audio: rel(`short${k + 1}-gancho`), texto: gancho, fala: gancho, cenario: `f${fase0 + 1}`, fase: fase0 }); s += dG;
    for (const [j, n] of rodadas.entries()) {
      const c = await cenaRodada(n, CONTA_SHORT, true, { gancho, n: j + 1, total: rodadas.length, nGlobal: n });
      c.from = s; s += c.dur; lista.push(c);
    }
    const dC = fr(durSeg(`${dir}/cta.mp3`) + 0.9);
    lista.push({ tipo: "cta", from: s, dur: dC, audio: rel("cta"), fala: T.ctaShort, texto: T.ctaTela, cenario: lista.at(-1).cenario }); s += dC;
    shorts.push({ total: s, cenas: lista, gancho });
  }
  const { titulo, comoJogar, passos, rodadaN, faseN, escolha, dobro, sabia, fases, fasesRodadas, placarTela, anote, placarSub, fim, fimSub, ctaTela, ctaSub } = T;
  saida[lang] = { lang, ritmo: RITMO, total: t, cenas, shorts, textos: { titulo, comoJogar, passos, rodadaN, faseN, escolha, dobro, sabia, fases, fasesRodadas, placarTela, anote, placarSub, fim, fimSub, ctaTela, ctaSub } };
  console.log(`${lang}: longo ${(t / FPS / 60).toFixed(1)} min · Shorts: ${shorts.map((x) => (x.total / FPS).toFixed(0) + "s").join(", ")}`);
}
fs.writeFileSync(`src/data/presente-${video.id}.json`, JSON.stringify(saida));
