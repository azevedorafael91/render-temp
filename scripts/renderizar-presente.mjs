// Renderiza um vídeo do formato "presente" (022, 023…) e gera os arquivos de publicação no padrão dos anteriores:
//   <saida>/<lang>/{video-longo.mp4, short-N.mp4, thumbnail.png, metadados.json, descricao.txt, shorts.json, legendas.srt, short-N.srt}
// Funciona no PC e no GitHub Actions (SAIDA = pasta de saída; padrão ../../videos/<nome>).
// Uso: node scripts/renderizar-presente.mjs 022-marvel-sem-vogais [pt|en|ambos] [tudo|longo|extras|meta|thumb|shorts]
// Miniaturas: thumbnail.png (A) e thumb-ab-B.png / thumb-ab-C.png para o teste A/B do Studio.
import fs from "fs";
import { execFileSync } from "child_process";

const [nome, idioma = "ambos", pecas = "tudo"] = process.argv.slice(2);
if (!nome) throw new Error("Informe o vídeo, ex.: 022-marvel-sem-vogais");
const video = (await import(`../videos/${nome}.mjs`)).default;
const dados = JSON.parse(fs.readFileSync(`src/data/presente-${video.id}.json`, "utf8"));
const FPS = dados.fps;
const CONC = process.env.CONCORRENCIA ?? "4";
const langs = idioma === "ambos" ? ["pt", "en"] : [idioma];
const quer = (...p) => pecas === "tudo" || p.includes(pecas);

const render = (comp, arq) => {
  console.log(`render ${comp} → ${arq}`);
  execFileSync("npx", ["remotion", "render", comp, `"${arq}"`, "--crf=20", `--concurrency=${CONC}`, "--log=error"], { stdio: "inherit", shell: true });
};
const still = (comp, arq) => execFileSync("npx", ["remotion", "still", comp, `"${arq}"`, "--frame=0", "--log=error"], { stdio: "inherit", shell: true });

let RITMO = 1;
const durMp3 = (rel) => (fs.statSync(`public/${rel}`).size * 8) / 96000 / RITMO;
const ts = (s) => { const ms = Math.round(s * 1000); const h = Math.floor(ms / 3600000), m = Math.floor(ms / 60000) % 60, ss = Math.floor(ms / 1000) % 60; return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}:${String(ss).padStart(2, "0")},${String(ms % 1000).padStart(3, "0")}`; };
function srt(cenas) {
  const falas = [];
  for (const c of cenas) {
    const t0 = c.from / FPS;
    if (c.tipo === "rodada") {
      falas.push([t0 + 4 / FPS, durMp3(c.audioA), c.falaA]);
      c.abre.forEach((a, i) => falas.push([t0 + (a + 10) / FPS, durMp3(c.audioB[i]), c.falaB[i]]));
      falas.push([t0 + c.curDe / FPS, durMp3(c.audioCur), c.falaCur]);
    } else if (c.audio) falas.push([t0 + (c.tipo === "fase" ? 14 : 3) / FPS, durMp3(c.audio), c.fala]);
  }
  falas.sort((x, y) => x[0] - y[0]);
  return falas.map(([a, d, txt], i) => `${i + 1}\n${ts(a)} --> ${ts(a + d)}\n${txt}\n`).join("\n");
}
// crédito da música (Biblioteca de Áudio do YouTube), se houver linha para o arquivo em public/musica/CREDITOS.md
const creditoMusica = (() => {
  try {
    const l = fs.readFileSync("public/musica/CREDITOS.md", "utf8").split(String.fromCharCode(10)).find((x) => x.startsWith("| " + dados.musica + " "));
    if (!l) return "";
    const [, , faixa, artista] = l.split("|").map((x) => x.trim());
    return '"' + faixa + '" – ' + artista + " (YouTube Audio Library)";
  } catch { return ""; }
})();

for (const lang of langs) {
  const L = lang.toUpperCase(), d = dados[lang], M = video.metadados[lang];
  const pt = lang === "pt"; RITMO = d.ritmo ?? 1;
  const out = `${process.env.SAIDA ?? `../../videos/${nome}`}/${lang}`;
  fs.mkdirSync(out, { recursive: true });
  if (quer("longo", "meta", "extras")) {
    const caps = d.cenas.filter((c) => ["intro", "fase", "outro"].includes(c.tipo)).map((c) => {
      const s = Math.floor(c.from / FPS); const t = `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
      const rot = c.tipo === "intro" ? (pt ? "Início" : "Intro") : c.tipo === "outro" ? (pt ? "Placar final" : "Final score")
        : `${d.textos.faseN} ${c.fase + 1}: ${d.textos.fases[c.fase]}`;
      return `${t} ${rot}`;
    });
    const fim = pt
      ? "⚡ Inscreva-se no Choque Mental e receba um desafio novo toda semana:\nhttps://www.youtube.com/@ChoqueMentalQuiz?sub_confirmation=1"
      : "⚡ Subscribe to MindBlow for a new challenge every week:\nhttps://www.youtube.com/@TheMindBlowFactsHQ?sub_confirmation=1";
    const creditos = ["Emojis: Twemoji (CC-BY 4.0)", creditoMusica && `${pt ? "Música" : "Music"}: ${creditoMusica}`].filter(Boolean).join("\n");
    const descricao = `${M.abre}\n\n${caps.join("\n")}\n\n${fim}\n\n${M.hashtags}\n\n${creditos}`;
    fs.writeFileSync(`${out}/metadados.json`, JSON.stringify({ titulo: M.titulo, ...(M.titulosAB && { titulosAB: M.titulosAB }), descricao, tags: M.tags }, null, 2));
    fs.writeFileSync(`${out}/descricao.txt`, `${M.titulo}\n\n${descricao}\n\nTags: ${M.tags.join(", ")}`);
    const nItens = d.total_rodadas ?? d.cenas.filter((c) => c.tipo === "rodada").length;
    const shorts = d.shorts.map((s, i) => {
      const g = s.gancho;
      return {
        arquivo: `short-${i + 1}.mp4`,
        titulo: `${g.charAt(0) + g.slice(1).toLowerCase()} 🎁 #natal #shorts`.slice(0, 100),
        descricao: `${d.textos.fim}\n\n${pt ? `▶ As ${nItens} rodadas completas:` : `▶ All ${nItens} rounds:`} {{LINK_VIDEO_LONGO}}\n\n${M.hashtags} #shorts`,
        tags: M.tags.slice(0, 8),
      };
    });
    fs.writeFileSync(`${out}/shorts.json`, JSON.stringify(shorts, null, 2));
    fs.writeFileSync(`${out}/legendas.srt`, srt(d.cenas));
    d.shorts.forEach((s, i) => fs.writeFileSync(`${out}/short-${i + 1}.srt`, srt(s.cenas)));
    console.log(`${lang}: metadados, shorts.json e legendas prontos`);
  }
  if (quer("extras", "thumb")) (dados.thumbs?.[lang] ?? [0]).forEach((_, i) => { const k = i ? String.fromCharCode(65 + i) : ""; still(`V${video.id}-${L}-Thumb${k}`, k ? `${out}/thumb-ab-${k}.png` : `${out}/thumbnail.png`); });
  if (quer("extras", "shorts")) d.shorts.forEach((_, i) => render(`V${video.id}-${L}-Short${i + 1}`, `${out}/short-${i + 1}.mp4`));
  if (quer("longo")) render(`V${video.id}-${L}`, `${out}/video-longo.mp4`);
}
console.log("RENDER CONCLUIDO");
