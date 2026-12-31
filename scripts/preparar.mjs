// Prepara um vídeo: narração (Edge TTS, grátis), bandeiras (Twemoji), efeitos sonoros (sintetizados) e linha do tempo.
// Uso: node scripts/preparar.mjs 001-paises-sem-vogais
import fs from "fs";
import path from "path";
import { MsEdgeTTS, OUTPUT_FORMAT } from "msedge-tts";

const nome = process.argv[2];
if (!nome) throw new Error("Informe o vídeo, ex.: 001-paises-sem-vogais");
// conferência de texto e layout antes de gastar tempo com narração e render
{
  const { conferir } = await import("./conferir.mjs");
  const { erros, avisos } = await conferir(nome);
  avisos.forEach((x) => console.log("AVISO:", x));
  if (erros.length) { erros.forEach((x) => console.log("ERRO:", x)); throw new Error(`${erros.length} erro(s) na conferência. Corrija o arquivo do vídeo.`); }
}
const video = (await import(`../videos/${nome}.mjs`)).default;
const FPS = video.fps ?? 30; // vídeos novos: 24 fps (mais rápido de renderizar)
const PUB = "public";
const BITRATE = 96000; // MP3 CBR 96 kbps -> duração = bytes*8/bitrate

const seg = (s) => Math.round(s * FPS);
const dur = (f) => (fs.statSync(f).size * 8) / BITRATE;
const slug = (s) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-zA-Z0-9]+/g, "-").toLowerCase();

async function falar(voz, texto, arquivo) {
  if (fs.existsSync(arquivo) && fs.statSync(arquivo).size > 1000) return;
  fs.mkdirSync(path.dirname(arquivo), { recursive: true });
  for (let tentativa = 1; tentativa <= 3; tentativa++) {
    try {
      const tts = new MsEdgeTTS();
      await tts.setMetadata(voz, OUTPUT_FORMAT.AUDIO_24KHZ_96KBITRATE_MONO_MP3);
      const dir = path.dirname(arquivo);
      const { audioFilePath } = await tts.toFile(dir, texto, { rate: "+6%" });
      fs.renameSync(audioFilePath, arquivo);
      tts.close?.();
      return;
    } catch (e) {
      if (tentativa === 3) throw e;
      await new Promise((r) => setTimeout(r, 1500));
    }
  }
}

// ---------- imagens (Twemoji, CC-BY 4.0): ISO de 2 letras = bandeira; qualquer outro texto = emoji ----------
const ehISO = (x) => /^[A-Z]{2}$/.test(x);
// regra do Twemoji: o "fe0f" sai do nome, exceto em sequências com junção (200d), ex.: 🧙‍♂️ = 1f9d9-200d-2642-fe0f
const caminhoImg = (x) => { const cps = [...x].map((c) => c.codePointAt(0).toString(16)); return ehISO(x) ? `flags/${x}.svg` : `emoji/${(cps.includes("200d") ? cps : cps.filter((c) => c !== "fe0f")).join("-")}.svg`; };
async function imagem(x) {
  if (ehISO(x)) return bandeira(x);
  const rel = caminhoImg(x), f = `${PUB}/${rel}`;
  if (fs.existsSync(f)) return;
  fs.mkdirSync(`${PUB}/emoji`, { recursive: true });
  const r = await fetch(`https://cdn.jsdelivr.net/gh/jdecked/twemoji@15.1.0/assets/svg/${path.basename(rel)}`);
  if (!r.ok) throw new Error(`emoji ${x} (${rel}): ${r.status}`);
  fs.writeFileSync(f, Buffer.from(await r.arrayBuffer()));
}
async function bandeira(iso) {
  const f = `${PUB}/flags/${iso}.svg`;
  if (fs.existsSync(f)) return;
  fs.mkdirSync(`${PUB}/flags`, { recursive: true });
  const cp = [...iso.toUpperCase()].map((c) => (0x1f1e6 + c.charCodeAt(0) - 65).toString(16)).join("-");
  const r = await fetch(`https://cdn.jsdelivr.net/gh/jdecked/twemoji@15.1.0/assets/svg/${cp}.svg`);
  if (!r.ok) throw new Error(`bandeira ${iso}: ${r.status}`);
  fs.writeFileSync(f, Buffer.from(await r.arrayBuffer()));
}

// ---------- efeitos sonoros sintetizados (sem direitos autorais) ----------
function wav(arquivo, segundos, fn) {
  if (fs.existsSync(arquivo)) return;
  fs.mkdirSync(path.dirname(arquivo), { recursive: true });
  const sr = 44100, n = Math.floor(sr * segundos), buf = Buffer.alloc(44 + n * 2);
  buf.write("RIFF", 0); buf.writeUInt32LE(36 + n * 2, 4); buf.write("WAVEfmt ", 8);
  buf.writeUInt32LE(16, 16); buf.writeUInt16LE(1, 20); buf.writeUInt16LE(1, 22);
  buf.writeUInt32LE(sr, 24); buf.writeUInt32LE(sr * 2, 28); buf.writeUInt16LE(2, 32); buf.writeUInt16LE(16, 34);
  buf.write("data", 36); buf.writeUInt32LE(n * 2, 40);
  for (let i = 0; i < n; i++) {
    const v = Math.max(-1, Math.min(1, fn(i / sr)));
    buf.writeInt16LE(Math.round(v * 32000), 44 + i * 2);
  }
  fs.writeFileSync(arquivo, buf);
}
function sfx() {
  const S = Math.sin, P = Math.PI * 2;
  // tique do relógio
  wav(`${PUB}/sfx/tick.wav`, 0.06, (t) => S(P * 1800 * t) * Math.exp(-t * 90) * 0.6);
  // acerto (ding em duas notas)
  wav(`${PUB}/sfx/ding.wav`, 0.9, (t) =>
    (S(P * 988 * t) * Math.exp(-t * 5) + (t > 0.09 ? S(P * 1319 * (t - 0.09)) * Math.exp(-(t - 0.09) * 4.5) : 0)) * 0.35);
  // transição (whoosh de ruído)
  let ult = 0;
  wav(`${PUB}/sfx/whoosh.wav`, 0.45, (t) => {
    const r = Math.random() * 2 - 1; ult = ult + (0.08 + 0.5 * Math.sin(Math.PI * t / 0.45)) * (r - ult);
    return ult * Math.sin(Math.PI * t / 0.45) * 0.9;
  });
  // subida de nível (arpejo)
  wav(`${PUB}/sfx/nivel.wav`, 0.7, (t) => {
    const notas = [523, 659, 784, 1047]; const k = Math.min(3, Math.floor(t / 0.11)); const tt = t - k * 0.11;
    return S(P * notas[k] * t) * Math.exp(-tt * 6) * 0.3;
  });
}

// ---------- versão 2: falas extras (reações, gancho e CTA dos Shorts) ----------
const REACOES = {
  pt: ["Atenção nesse!", "Esse engana muita gente!", "Quase ninguém acerta esse!", "Esse é rapidinho!", "Pensa rápido!", "Esse aqui é traiçoeiro!", "Duvido você acertar esse!", "Olha esse!"],
  en: ["Watch out for this one!", "This one fools a lot of people!", "Almost nobody gets this one!", "This one's quick!", "Think fast!", "This one is tricky!", "Bet you can't get this one!", "Check this one out!"],
};
const ULTIMO = { pt: "Último do nível!", en: "Last one of this level!" };
const ULTIMO_TOTAL = { pt: "Último país! Valendo!", en: "Final country! Here we go!" };
const CTA_SHORT = {
  pt: "Quantos você acertou? Comenta aí e se inscreve pra mais desafios!",
  en: "How many did you get? Comment below and subscribe for more!",
};

// fala do último item: texto do vídeo (video.ultimo) ou o padrão de países. Arquivo diferente para não reaproveitar o áudio antigo.
const ultimoTotal = (lang) => video.ultimo?.[lang] ? { texto: video.ultimo[lang], arq: "reacao-ultimo-final" } : { texto: ULTIMO_TOTAL[lang], arq: "reacao-ultimo-total" };

// ---------- formatos de item por modo ----------
// sem-vogais / bandeira / emojis: [imagem(ns), nomePT, nomeEN]
// diferente: [emojiBase, emojiIntruso, nomePT, nomeEN]   (grade de emojis iguais com um diferente)
// charada:   [emojiResposta, perguntaPT, respostaPT, perguntaEN, respostaEN]
// Listas próprias do inglês (nv.itensEn) usam o mesmo formato.
const MODO = video.modo ?? "sem-vogais";
const itensDe = (nv, lang) => (lang === "en" && nv.itensEn) || nv.itens;
const nomeDe = (it, lang) => MODO === "diferente" ? it[lang === "pt" ? 2 : 3] : MODO === "charada" ? it[lang === "pt" ? 2 : 4] : it[lang === "pt" ? 1 : 2];
const charadaDe = (it, lang) => it[lang === "pt" ? 1 : 3];
const graf = (s) => [...new Intl.Segmenter("en", { granularity: "grapheme" }).segment(s)].map((x) => x.segment).filter((x) => x.trim());
const imagensDe = (it) => MODO === "emojis" ? graf(it[0]) : MODO === "diferente" ? [it[0], it[1]] : [it[0]];
// grade do modo diferente: cresce com o nível
const GRADE = { facil: [5, 4], medio: [6, 5], dificil: [7, 5], impossivel: [8, 6] };
const posIntruso = (n, total) => (n * 7919 + 13) % total;

// ---------- linha do tempo ----------
async function montar(lang) {
  const T = video.textos[lang];
  const V2 = !!video.v2;
  const base = `v${video.id}/${lang}`;
  const a = (n) => `${base}/${n}.mp3`;
  const falas = [];
  falas.push([T.intro, a("intro")], [T.outro, a("outro")]);
  for (const nv of video.niveis) falas.push([T.falaNivel[nv.id], a(`nivel-${nv.id}`)]);
  for (const nv of video.niveis) for (const it of itensDe(nv, lang)) {
    const nomePais = nomeDe(it, lang);
    falas.push([nomePais + "!", a(`pais-${slug(nomePais)}`)]);
    if (MODO === "charada") falas.push([charadaDe(it, lang), a(`charada-${slug(nomePais)}`)]);
  }
  if (V2) {
    REACOES[lang].forEach((t, i) => falas.push([t, a(`reacao-${i}`)]));
    falas.push([ULTIMO[lang], a("reacao-ultimo")], [ultimoTotal(lang).texto, a(ultimoTotal(lang).arq)], [CTA_SHORT[lang], a("short-cta")]);
    (video.shorts ?? []).forEach(([, , gpt, gen], i) => {
      const g = (lang === "pt" ? gpt : gen);
      falas.push([g.charAt(0) + g.slice(1).toLowerCase(), a(`short${i + 1}-gancho`)]);
    });
  }
  for (const [txt, arq] of falas) await falar(T.voz, txt, `${PUB}/${arq}`);

  const cenas = [];
  const vozes = []; // [início, fim] em quadros: usado para abaixar a música quando a narradora fala
  const voz = (ini, arq) => vozes.push([ini, ini + seg(dur(`${PUB}/${arq}`))]);
  let f = 0;
  const add = (c) => { cenas.push({ ...c, from: f }); f += c.dur; };
  voz(0, a("intro"));
  add({ tipo: "intro", audio: a("intro"), dur: seg(Math.max(6, dur(`${PUB}/${a("intro")}`) + 0.8)) });
  let n = 0, r = 0;
  const total = video.niveis.reduce((s, nv) => s + itensDe(nv, lang).length, 0);
  for (const nv of video.niveis) {
    voz(f + 10, a(`nivel-${nv.id}`));
    add({ tipo: "nivel", nivel: nv.id, cor: nv.cor, audio: a(`nivel-${nv.id}`), dur: seg(Math.max(2.6, dur(`${PUB}/${a(`nivel-${nv.id}`)}`) + 0.7)) });
    const lista = itensDe(nv, lang);
    lista.forEach((it, idx) => {
      n++;
      const nomePais = nomeDe(it, lang);
      const aud = a(`pais-${slug(nomePais)}`);
      // reação antes do cronômetro: a cada 4 itens, no último do nível e no último do vídeo (nunca por cima do tempo)
      let reacao = null, reacaoTexto = null;
      if (MODO === "charada") { reacao = a(`charada-${slug(nomePais)}`); reacaoTexto = charadaDe(it, lang); }
      else if (V2) {
        if (n === total) reacao = a(ultimoTotal(lang).arq);
        else if (idx === lista.length - 1) reacao = a("reacao-ultimo");
        else if (idx % 4 === 2) reacao = a(`reacao-${r++ % REACOES[lang].length}`);
      }
      const pre = reacao ? seg(dur(`${PUB}/${reacao}`) + (MODO === "charada" ? 0.6 : 0.25)) : 0;
      const pergunta = seg(nv.segundos);
      const revela = seg(Math.max(2.0, dur(`${PUB}/${aud}`) + 0.7));
      if (reacao) voz(f, reacao);
      voz(f + pre + pergunta + 4, aud);
      const imgs = imagensDe(it).map(caminhoImg);
      const extra = MODO === "diferente" ? { grade: GRADE[nv.id], intruso: posIntruso(n, GRADE[nv.id][0] * GRADE[nv.id][1]) } : MODO === "charada" ? { charada: charadaDe(it, lang) } : {};
      add({ tipo: "item", nivel: nv.id, cor: nv.cor, n, total, iso: it[0], img: imgs[0], imgs, nome: nomePais, audio: aud, reacao, reacaoTexto, pre, pergunta, segundos: nv.segundos, dur: pre + pergunta + revela, ...extra });
    });
  }
  voz(f, a("outro"));
  add({ tipo: "outro", audio: a("outro"), dur: seg(dur(`${PUB}/${a("outro")}`) + 2.5) });

  const extrasV2 = V2 ? {
    v2: true, musica: video.musica ?? null, vozes,
    lembrete: lang === "pt" ? "✍️ Anote seus acertos!" : "✍️ Keep your score!",
    shortCta: { audio: a("short-cta"), dur: seg(dur(`${PUB}/${a("short-cta")}`) + 0.6) },
    shortGanchos: (video.shorts ?? []).map((_, i) => ({ audio: a(`short${i + 1}-gancho`), dur: seg(dur(`${PUB}/${a(`short${i + 1}-gancho`)}`) + 0.4) })),
  } : {};
  const dados = { lang, fps: FPS, leve: !!video.leve, ...extrasV2, total: f, modo: video.modo ?? "sem-vogais", imagemNaPergunta: !!video.imagemNaPergunta, textos: { cabecalho: T.cabecalho, niveis: T.niveis, placar: T.placar, canal: T.canal, inscrevase: T.inscrevase, exemplo: T.exemplo, unidade: T.unidade }, cenas };
  fs.mkdirSync("src/data", { recursive: true });
  fs.writeFileSync(`src/data/v${video.id}-${lang}.json`, JSON.stringify(dados, null, 1));
  console.log(`${lang}: ${cenas.length} cenas, ${(f / FPS / 60).toFixed(2)} min${V2 ? " (versão 2)" : ""}`);
  return dados;
}

sfx();
for (const nv of video.niveis) for (const lista of [nv.itens, nv.itensEn ?? []]) for (const it of lista) for (const x of imagensDe(it)) await imagem(x);
const dadosPt = await montar("pt");
const dadosEn = await montar("en");

// Catálogo: o Root.tsx registra automaticamente todos os vídeos listados aqui.
const CAT = "src/data/catalogo.json";
const catalogo = fs.existsSync(CAT) ? JSON.parse(fs.readFileSync(CAT, "utf8")) : [];
const thumb = {};
for (const lang of ["pt", "en"]) {
  const t = { ...(video.thumb?.[lang] ?? {}) };
  if (t.img) { await imagem(t.img); t.img = caminhoImg(t.img); }
  if (t.emojis) { const g = graf(t.emojis); for (const x of g) await imagem(x); t.imgs = g.map(caminhoImg); delete t.emojis; }
  if (t.grade) { for (const x of t.grade) await imagem(x); t.grade = t.grade.map(caminhoImg); }
  t.modo = video.modo ?? "sem-vogais";
  thumb[lang] = t;
}
const entrada = { id: video.id, pasta: nome, shorts: video.shorts ?? [], thumb, pt: dadosPt, en: dadosEn };
const i = catalogo.findIndex((v) => v.id === video.id);
if (i >= 0) catalogo[i] = entrada; else catalogo.push(entrada);
catalogo.sort((a, b) => a.id.localeCompare(b.id));
fs.writeFileSync(CAT, JSON.stringify(catalogo));
console.log("pronto");
