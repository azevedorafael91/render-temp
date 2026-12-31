// Renderiza um vídeo do formato "contorno" (030 País pelo Contorno) e gera os arquivos de publicação no padrão dos anteriores:
//   <saida>/<lang>/{video-longo.mp4, short-N.mp4, thumbnail.png, metadados.json, descricao.txt, shorts.json, legendas.srt, short-N.srt}
// Funciona no PC e no GitHub Actions (SAIDA = pasta de saída; padrão ../../videos/<nome>).
// Uso: node scripts/renderizar-coloqueemordem.mjs 030-pais-pelo-contorno [pt|en|ambos] [tudo|longo|extras|meta|thumb|shorts]
// Miniaturas: thumbnail.png (A) e thumb-ab-B.png / thumb-ab-C.png para o teste A/B do Studio.
import fs from "fs";
import { execFileSync } from "child_process";

const [nome, idioma = "ambos", pecas = "tudo"] = process.argv.slice(2);
if (!nome) throw new Error("Informe o vídeo, ex.: 030-pais-pelo-contorno");
const video = (await import(`../videos/${nome}.mjs`)).default;
const dados = JSON.parse(fs.readFileSync(`src/data/contorno-${video.id}.json`, "utf8"));
const FPS = dados.fps;
const CONC = process.env.CONCORRENCIA ?? "4";
const langs = idioma === "ambos" ? ["pt", "en"] : [idioma];
const quer = (...p) => pecas === "tudo" || p.includes(pecas);

const render = (comp, arq) => {
  console.log(`render ${comp} → ${arq}`);
  execFileSync("npx", ["remotion", "render", comp, `"${arq}"`, "--crf=20", `--concurrency=${CONC}`, "--log=error"], { stdio: "inherit", shell: true });
};
const still = (comp, arq) => execFileSync("npx", ["remotion", "still", comp, `"${arq}"`, "--frame=0", "--log=error"], { stdio: "inherit", shell: true });

const durMp3 = (rel) => (fs.statSync(`public/${rel}`).size * 8) / 96000;
const ts = (s) => { const ms = Math.round(s * 1000); const h = Math.floor(ms / 3600000), m = Math.floor(ms / 60000) % 60, ss = Math.floor(ms / 1000) % 60; return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}:${String(ss).padStart(2, "0")},${String(ms % 1000).padStart(3, "0")}`; };
function srt(cenas, cta) {
  const falas = [];
  for (const c of cenas) {
    const t0 = c.from / FPS;
    if (c.tipo === "item") { falas.push([t0 + 4 / FPS, durMp3(c.audioA), c.pergunta]); falas.push([t0 + (c.revela + 8) / FPS, durMp3(c.audioB), c.resposta]); }
    else if (c.audio) falas.push([t0 + (c.tipo === "nivel" ? 10 : 2) / FPS, durMp3(c.audio), c.fala ?? cta]);
  }
  const NL = String.fromCharCode(10);
  return falas.map(([a, d, txt], i) => [i + 1, `${ts(a)} --> ${ts(a + d)}`, txt, ""].join(NL)).join(NL);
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
  const L = lang.toUpperCase(), d = dados[lang], M = video.meta[lang], T = video.textos[lang];
  const pt = lang === "pt";
  const cta = pt ? "Quantos você acertou? Comenta e se inscreve!" : "How many did you get? Comment and subscribe!";
  const out = `${process.env.SAIDA ?? `../../videos/${nome}`}/${lang}`;
  fs.mkdirSync(out, { recursive: true });
  if (quer("longo", "meta", "extras")) {
    const tempo = (c) => { const s = Math.floor(c.from / FPS); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`; };
    const caps = d.cenas.filter((c) => ["intro", "nivel", "outro"].includes(c.tipo)).map((c) => {
      const rot = c.tipo === "intro" ? (pt ? "Início" : "Intro") : c.tipo === "outro" ? (pt ? "Placar final" : "Final score") : `${pt ? "Nível" : "Level"} ${c.nomeNivel} (${c.conta}s)`;
      return `${tempo(c)} ${rot}`;
    });
    const fim = pt
      ? "⚡ Inscreva-se no Choque Mental e receba um desafio novo toda semana:\nhttps://www.youtube.com/@ChoqueMentalQuiz?sub_confirmation=1"
      : "⚡ Subscribe to MindBlow for a new challenge every week:\nhttps://www.youtube.com/@TheMindBlowFactsHQ?sub_confirmation=1";
    const creditos = [pt ? "Silhuetas: dados geográficos Natural Earth (domínio público). Vídeo não oficial." : "Outlines: Natural Earth geographic data (public domain). Unofficial video.", "Emojis/Flags: Twemoji (CC-BY 4.0)", creditoMusica && `${pt ? "Música" : "Music"}: ${creditoMusica}`].filter(Boolean).join("\n");
    const descricao = `${M.abre}\n\n${caps.join("\n")}\n\n${fim}\n\n${M.hashtags}\n\n${creditos}`;
    fs.writeFileSync(`${out}/metadados.json`, JSON.stringify({ titulo: M.titulo, ...(M.titulosAB && { titulosAB: M.titulosAB }), descricao, tags: M.tags }, null, 2));
    fs.writeFileSync(`${out}/descricao.txt`, `${M.titulo}\n\n${descricao}\n\nTags: ${M.tags.join(", ")}`);
    const nItens = d.cenas.filter((c) => c.tipo === "item").length;
    const frase = (g) => g.toLowerCase().replace(/(^|[!?.]\s+)(\p{L})/gu, (m, a, b) => a + b.toUpperCase());
    const shorts = d.shorts.map((s, i) => ({
      arquivo: `short-${i + 1}.mp4`,
      titulo: `${frase(s.gancho)} 🗺️ #${pt ? "quizdegeografia" : "geographyquiz"} #shorts`.slice(0, 100),
      descricao: `${T.fim}

${pt ? `▶ Os ${nItens} contornos completos:` : `▶ All ${nItens} outlines:`} {{LINK_VIDEO_LONGO}}

${M.hashtags} #shorts`,
      tags: M.tags.slice(0, 8),
    }));
    fs.writeFileSync(`${out}/shorts.json`, JSON.stringify(shorts, null, 2));
    fs.writeFileSync(`${out}/legendas.srt`, srt(d.cenas, cta));
    d.shorts.forEach((s, i) => fs.writeFileSync(`${out}/short-${i + 1}.srt`, srt(s.cenas, cta)));
    console.log(`${lang}: metadados, shorts.json e legendas prontos`);
  }
  if (quer("extras", "thumb")) (dados.thumbs?.[lang] ?? [0]).forEach((_, i) => { const k = i ? String.fromCharCode(65 + i) : ""; still(`V${video.id}-${L}-Thumb${k}`, k ? `${out}/thumb-ab-${k}.png` : `${out}/thumbnail.png`); });
  if (quer("extras", "shorts")) d.shorts.forEach((_, i) => render(`V${video.id}-${L}-Short${i + 1}`, `${out}/short-${i + 1}.mp4`));
  if (quer("longo")) render(`V${video.id}-${L}`, `${out}/video-longo.mp4`);
}
console.log("RENDER CONCLUIDO");
