// Gera legendas .srt (vídeo longo + Shorts) a partir do texto exato da narração e da linha do tempo.
// Uso: node scripts/legendas.mjs <pasta-do-video> [pastaSaida]   ex.: 002-pais-pela-bandeira
// Saída: <pastaSaida ou ../../videos/<pasta>>/<lang>/legendas.srt e short-N.srt
// Também exporta duracoesEsperadas() para conferir os MP4 renderizados.
import fs from "fs";

const BITRATE = 96000;
const REACOES = {
  pt: ["Atenção nesse!", "Esse engana muita gente!", "Quase ninguém acerta esse!", "Esse é rapidinho!", "Pensa rápido!", "Esse aqui é traiçoeiro!", "Duvido você acertar esse!", "Olha esse!"],
  en: ["Watch out for this one!", "This one fools a lot of people!", "Almost nobody gets this one!", "This one's quick!", "Think fast!", "This one is tricky!", "Bet you can't get this one!", "Check this one out!"],
};
const ULTIMO = { pt: "Último do nível!", en: "Last one of this level!" };
const CTA_SHORT = {
  pt: "Quantos você acertou? Comenta aí e se inscreve pra mais desafios!",
  en: "How many did you get? Comment below and subscribe for more!",
};

const durMp3 = (rel) => (fs.statSync(`public/${rel}`).size * 8) / BITRATE;

// mesma lógica de src/Extras.tsx (montarShort)
export function montarShort(d, inicio, quantidade, indice) {
  const itens = d.cenas.filter((c) => c.tipo === "item").slice(inicio, inicio + quantidade);
  const v2 = !!d.v2 && !!d.shortGanchos?.[indice];
  const G = v2 ? d.shortGanchos[indice].dur : 2 * d.fps;
  let f = G;
  const cenas = itens.map((c, i) => {
    const base = v2 && i === 0 && c.pre && d.modo !== "charada" ? { ...c, reacao: null, pre: 0, dur: c.dur - c.pre } : c;
    const n = { ...base, from: f }; f += base.dur; return n;
  });
  const cta = v2 ? Math.max(d.shortCta.dur, Math.round(2.5 * d.fps)) : 3 * d.fps;
  return { cenas, fim: f, total: f + cta };
}

function textoReacao(arq, lang, ultimoTotal) {
  const m = arq.match(/reacao-(\d+)\.mp3$/);
  if (m) return REACOES[lang][+m[1]];
  if (arq.endsWith("reacao-ultimo.mp3")) return ULTIMO[lang];
  if (arq.endsWith("reacao-ultimo-total.mp3") || arq.endsWith("reacao-ultimo-final.mp3")) return ultimoTotal;
  return null;
}

// quebra falas longas em blocos de até ~84 caracteres (2 linhas), com tempo proporcional ao texto
function blocos(ini, fim, texto) {
  const partes = texto.match(/[^.!?…]+[.!?…]*\s*/g)?.map((s) => s.trim()).filter(Boolean) ?? [texto];
  const juntos = [];
  for (const p of partes) {
    if (p.length > 84) {
      // divide em vírgulas
      const sub = p.split(/(?<=,)\s+/);
      let acc = "";
      for (const s of sub) { if ((acc + " " + s).trim().length > 84 && acc) { juntos.push(acc); acc = s; } else acc = (acc + " " + s).trim(); }
      if (acc) juntos.push(acc);
    } else if (juntos.length && (juntos[juntos.length - 1] + " " + p).length <= 60) juntos[juntos.length - 1] += " " + p;
    else juntos.push(p);
  }
  const total = juntos.reduce((s, x) => s + x.length, 0);
  let t = ini; const out = [];
  for (const j of juntos) { const d = ((fim - ini) * j.length) / total; out.push([t, t + d, quebra(j)]); t += d; }
  return out;
}
function quebra(s) {
  if (s.length <= 42) return s;
  const meio = s.length / 2; let melhor = -1;
  for (let i = 0; i < s.length; i++) if (s[i] === " " && (melhor < 0 || Math.abs(i - meio) < Math.abs(melhor - meio))) melhor = i;
  return melhor < 0 ? s : s.slice(0, melhor) + "\n" + s.slice(melhor + 1);
}
const ts = (s) => {
  const ms = Math.max(0, Math.round(s * 1000));
  const p = (n, w = 2) => String(n).padStart(w, "0");
  return `${p(Math.floor(ms / 3600000))}:${p(Math.floor(ms / 60000) % 60)}:${p(Math.floor(ms / 1000) % 60)},${p(ms % 1000, 3)}`;
};
const srt = (falas) => falas.sort((a, b) => a[0] - b[0]).flatMap(([i, f, t]) => blocos(i, f, t))
  .map(([i, f, t], k) => `${k + 1}\n${ts(i)} --> ${ts(f)}\n${t}\n`).join("\n");

// falas de uma lista de cenas: [inicioSeg, fimSeg, texto]
function falasCenas(d, cenas, T, lang, ultimoTotal, desloc = 0) {
  const fps = d.fps, out = [];
  const add = (quadro, audio, texto) => { const i = (quadro + desloc) / fps; out.push([i, i + durMp3(audio), texto]); };
  for (const c of cenas) {
    if (c.tipo === "intro") add(c.from, c.audio, T.intro);
    else if (c.tipo === "nivel") add(c.from + 10, c.audio, T.falaNivel[c.nivel]);
    else if (c.tipo === "outro") add(c.from, c.audio, T.outro);
    else if (c.tipo === "item") {
      if (c.reacao) add(c.from, c.reacao, c.reacaoTexto ?? textoReacao(c.reacao, lang, ultimoTotal));
      add(c.from + (c.pre ?? 0) + c.pergunta + 4, c.audio, c.nome + "!");
    }
  }
  return out;
}

export async function gerar(nome, saida) {
  const video = (await import(`../videos/${nome}.mjs`)).default;
  const cat = JSON.parse(fs.readFileSync("src/data/catalogo.json", "utf8")).find((v) => v.id === video.id);
  const res = {};
  for (const lang of ["pt", "en"]) {
    const d = cat[lang], T = video.textos[lang];
    // mesmo texto usado em scripts/preparar.mjs para o último item
    const ultimoTotal = video.ultimo?.[lang] ?? (lang === "pt" ? "Último país! Valendo!" : "Final country! Here we go!");
    const out = `${saida ?? `../../videos/${nome}`}/${lang}`;
    fs.mkdirSync(out, { recursive: true });
    fs.writeFileSync(`${out}/legendas.srt`, srt(falasCenas(d, d.cenas, T, lang, ultimoTotal)));
    res[lang] = { longo: d.total / d.fps, shorts: [] };
    cat.shorts.forEach(([inicio, qtd, gpt, gen], i) => {
      const s = montarShort(d, inicio, qtd, i);
      const g = lang === "pt" ? gpt : gen;
      const falas = falasCenas(d, s.cenas, T, lang, ultimoTotal);
      if (d.shortGanchos?.[i]) falas.push([4 / d.fps, 4 / d.fps + durMp3(d.shortGanchos[i].audio), g.charAt(0) + g.slice(1).toLowerCase()]);
      if (d.shortCta) falas.push([(s.fim + 6) / d.fps, (s.fim + 6) / d.fps + durMp3(d.shortCta.audio), CTA_SHORT[lang]]);
      fs.writeFileSync(`${out}/short-${i + 1}.srt`, srt(falas));
      res[lang].shorts.push(s.total / d.fps);
    });
  }
  return res;
}

if (process.argv[1]?.endsWith("legendas.mjs")) {
  const r = await gerar(process.argv[2], process.argv[3]);
  console.log(JSON.stringify(r));
}
