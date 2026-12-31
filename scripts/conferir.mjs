// Conferência ANTES do render: pega erros de texto e de layout que já aconteceram uma vez.
// Uso: node scripts/conferir.mjs <pasta-do-video>   (roda sozinho no fim de scripts/preparar.mjs)
// Sai com código 1 se houver ERRO (o render na nuvem para). AVISO não bloqueia.
import fs from "fs";

export async function conferir(nome) {
  const video = (await import(`../videos/${nome}.mjs`)).default;
  const erros = [], avisos = [];
  const E = (m) => erros.push(m), A = (m) => avisos.push(m);
  const pt = video.textos.pt, en = video.textos.en;
  const unidadePt = (pt.unidade ?? "").toUpperCase();
  const ehPais = /PA[IÍ]SES|BANDEIRAS/.test(unidadePt);

  // 1) Concordância de gênero nos ganchos dos Shorts (ex.: "ESSES BANDEIRAS")
  const palpite = /AS$/.test(unidadePt.split(" ").pop() ?? "");
  const femininoProvavel = video.feminino ?? palpite;
  if (video.feminino !== undefined && video.feminino !== palpite) A(`gênero de "${unidadePt}" definido como ${video.feminino ? "feminino" : "masculino"} (a terminação sugere o contrário): confira`);
  for (const [, , g] of video.shorts ?? []) {
    if (/\bESSES\b|\bTODOS\b/.test(g) && femininoProvavel) E(`gancho com masculino para "${unidadePt}": "${g}" (use pt.feminino: true)`);
    if (/\bESSAS\b|\bTODAS\b/.test(g) && !femininoProvavel) E(`gancho com feminino para "${unidadePt}": "${g}"`);
  }

  // 2) Falas que citam "país" num vídeo que não é de países
  if (!ehPais && !video.ultimo) E(`vídeo de ${unidadePt} sem "ultimo" definido: a narradora diria "Último país!"`);
  const falas = [pt.intro, pt.outro, ...Object.values(pt.falaNivel), en.intro, en.outro, ...Object.values(en.falaNivel), video.ultimo?.pt, video.ultimo?.en].filter(Boolean);
  if (!ehPais) for (const f of falas) if (/pa[ií]s|countr/i.test(f)) E(`fala cita país num vídeo de ${unidadePt}: "${f}"`);

  const MODO = video.modo ?? "sem-vogais";
  const nomeDe = (it, lang) => MODO === "diferente" ? it[lang === "pt" ? 2 : 3] : MODO === "charada" ? it[lang === "pt" ? 2 : 4] : it[lang === "pt" ? 1 : 2];
  const pares = []; // [lang, nome, item]
  for (const nv of video.niveis) { for (const it of nv.itens) pares.push(["pt", nomeDe(it, "pt"), it]); for (const it of (nv.itensEn ?? nv.itens)) pares.push(["en", nomeDe(it, "en"), it]); }
  // charadas: pergunta legível na tela
  if (MODO === "charada") for (const [lang, , it] of pares) { const q = it[lang === "pt" ? 1 : 3]; if (q.length > 110) E(`charada longa demais (${q.length}): "${q}"`); if (!q.trim().endsWith("?")) A(`charada sem "?": "${q}"`); }
  // 3) Layout: nomes que não cabem (mesma regra de src/Quiz.tsx)
  const linhas = (n, vertical) => {
    const p = n.toUpperCase().split(" ");
    if (vertical) { const out = []; for (const w of p) { const u = out[out.length - 1]; if (u && u.join(" ").length + 1 + w.length <= 10) u.push(w); else out.push([w]); } return out; }
    if (p.length < 3) return p.map((x) => [x]);
    let melhor = 1, menor = Infinity;
    for (let s = 1; s < p.length; s++) { const m = Math.max(p.slice(0, s).join(" ").length, p.slice(s).join(" ").length); if (m < menor) { menor = m; melhor = s; } }
    return [p.slice(0, melhor), p.slice(melhor)];
  };
  for (const [lang, nomeItem] of pares) {
    for (const vertical of [false, true]) {
      const L = linhas(nomeItem, vertical);
      const pecas = Math.max(...L.map((l) => l.reduce((s, p) => s + p.length, 0) + l.length - 1));
      const tam = Math.floor(((vertical ? 980 : 1640) - 14 * (pecas - 1)) / pecas);
      const onde = `${lang} ${vertical ? "Short" : "longo"} "${nomeItem}"`;
      if (L.length > (vertical ? 4 : 2)) E(`${onde}: ${L.length} linhas de peças (não cabe)`);
      else if (tam < 55) E(`${onde}: peças pequenas demais (${tam}px)`);
      else if (tam < 75) A(`${onde}: peças pequenas (${tam}px)`);
    }
  }

  // 4) Textos do YouTube
  for (const lang of ["pt", "en"]) {
    const M = video.meta[lang];
    if (M.titulo.length > 100) E(`título ${lang} com ${M.titulo.length} caracteres (máx. 100)`);
    if (M.tags.join(",").length > 500) E(`tags ${lang} passam de 500 caracteres`);
  }
  for (const [, , gpt, gen] of video.shorts ?? []) for (const g of [gpt, gen]) if (g.length + 20 > 100) E(`título de Short longo demais: "${g}"`);

  // 5) Itens repetidos dentro do vídeo
  for (const lang of ["pt", "en"]) { const vistos = new Set(); for (const [l, nome] of pares) { if (l !== lang) continue; const k = nome.toLowerCase(); if (vistos.has(k)) E(`item repetido (${lang}): ${nome}`); vistos.add(k); } }

  return { erros, avisos };
}

if (process.argv[1]?.endsWith("conferir.mjs")) {
  const nome = process.argv[2];
  const { erros, avisos } = await conferir(nome);
  for (const a of avisos) console.log("AVISO:", a);
  for (const e of erros) console.log("ERRO:", e);
  console.log(erros.length ? `${nome}: ${erros.length} erro(s). Corrija antes de renderizar.` : `${nome}: conferência OK`);
  if (erros.length) process.exit(1);
}
