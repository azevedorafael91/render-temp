// Renderiza um vídeo do formato "detetive" (016+) e gera os arquivos de publicação no padrão dos anteriores:
//   <saida>/<lang>/{video-longo.mp4, short-N.mp4, thumbnail.png, metadados.json, descricao.txt, shorts.json, legendas.srt, short-N.srt}
// Funciona no PC e no GitHub Actions (SAIDA = pasta de saída; padrão ../../videos/<nome>).
// Uso: node scripts/renderizar-detetive.mjs 016-detetive [pt|en|ambos] [tudo|longo|extras|meta|thumb|shorts]
//   longo = vídeo longo + metadados/legendas · extras = miniatura + Shorts
import fs from "fs";
import { execFileSync } from "child_process";

const [nome, idioma = "ambos", pecas = "tudo"] = process.argv.slice(2);
if (!nome) throw new Error("Informe o vídeo, ex.: 016-detetive");
const video = (await import(`../videos/${nome}.mjs`)).default;
const dados = JSON.parse(fs.readFileSync(`src/data/detetive-${video.id}.json`, "utf8"));
const FPS = dados.fps;
const CONC = process.env.CONCORRENCIA ?? "4";
const langs = (idioma === "ambos" ? ["pt", "en"] : [idioma]).filter((l) => (dados.idiomas ?? ["pt", "en"]).includes(l));
const CLARO = dados.visual === "claro";
const quer = (...p) => pecas === "tudo" || p.includes(pecas);

const render = (comp, arq) => {
  console.log(`render ${comp} → ${arq}`);
  execFileSync("npx", ["remotion", "render", comp, `"${arq}"`, "--crf=20", `--concurrency=${CONC}`, "--log=error"], { stdio: "inherit", shell: true });
};
const still = (comp, arq) => execFileSync("npx", ["remotion", "still", comp, `"${arq}"`, "--frame=0", "--log=error"], { stdio: "inherit", shell: true });

// legendas a partir da duração real de cada MP3 (CBR 96 kbps)
const durMp3 = (rel) => (fs.statSync(`public/${rel}`).size * 8) / 96000;
const ts = (s) => { const ms = Math.round(s * 1000); const h = Math.floor(ms / 3600000), m = Math.floor(ms / 60000) % 60, ss = Math.floor(ms / 1000) % 60; return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}:${String(ss).padStart(2, "0")},${String(ms % 1000).padStart(3, "0")}`; };
function srt(cenas, T, cta) {
  const falas = [];
  for (const c of cenas) {
    const t0 = c.from / FPS;
    if (c.tipo === "caso") {
      for (const p of c.partes) {
        const txt = p.tipo === "titulo" ? `${c.n}. ${c.titulo}` : p.tipo === "pergunta" ? `${T.pergunta} ${T.pense}` : p.tipo === "revela" ? `${T.revela} ${c.culpado}! ${p.texto}` : p.texto;
        if (!p.audio) continue; // visual claro: a contagem não tem narração
        falas.push([t0 + (p.ini + (p.tipo === "titulo" ? 6 : 2)) / FPS, durMp3(p.audio), txt]);
      }
    } else if (c.audio) {
      const txt = c.tipo === "intro" ? T.intro : c.tipo === "nivel" ? T.niveis[c.nivel] : c.tipo === "outro" ? T.outro : c.tipo === "gancho" ? c.texto : cta;
      falas.push([t0 + (c.tipo === "nivel" ? 10 : 2) / FPS, durMp3(c.audio), txt]);
    }
  }
  return falas.map(([a, d, txt], i) => `${i + 1}\n${ts(a)} --> ${ts(a + d)}\n${txt}\n`).join("\n");
}

for (const lang of langs) {
  const L = lang.toUpperCase(), d = dados[lang], M = video.meta[lang], T = video.textos[lang];
  const pt = lang === "pt";
  const cta = pt ? "Acertou? Comenta o número e se inscreve!" : "Did you get it? Comment the number and subscribe!";
  const out = `${process.env.SAIDA ?? `../../videos/${nome}`}/${lang}`;
  fs.mkdirSync(out, { recursive: true });
  if (quer("longo", "meta", "extras")) { // extras também gera, porque o MindBlow pode ir só com Shorts
    const caps = d.cenas.filter((c) => ["intro", "nivel", "outro"].includes(c.tipo)).map((c) => {
      const s = Math.floor(c.from / FPS); const t = `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
      const rot = c.tipo === "intro" ? (pt ? "Início" : "Intro") : c.tipo === "outro" ? (pt ? "Placar final" : "Final score") : `${pt ? "Nível" : "Level"} ${c.nomeNivel}`;
      return `${t} ${rot}`;
    });
    if (!caps[0]?.startsWith("0:00")) caps.unshift(`0:00 ${pt ? "Nível" : "Level"} ${T.nomesNivel[video.niveis[0].id]}`); // sem abertura: o 1º capítulo é o 1º nível
    const fim = pt
      ? "⚡ Inscreva-se no Choque Mental e receba um desafio novo toda semana:\nhttps://www.youtube.com/@ChoqueMentalQuiz?sub_confirmation=1"
      : "⚡ Subscribe to MindBlow for a new challenge every week:\nhttps://www.youtube.com/@TheMindBlowFactsHQ?sub_confirmation=1";
    const descricao = `${M.abre}\n\n${caps.join("\n")}\n\n${fim}\n\n${M.hashtags}\n\nEmojis: Twemoji (CC-BY 4.0)`;
    fs.writeFileSync(`${out}/metadados.json`, JSON.stringify({ titulo: M.titulo, descricao, tags: M.tags }, null, 2));
    fs.writeFileSync(`${out}/descricao.txt`, `${M.titulo}\n\n${descricao}\n\nTags: ${M.tags.join(", ")}`);
    const shorts = d.shorts.map((s, i) => ({
      arquivo: `short-${i + 1}.mp4`,
      titulo: (CLARO ? `${s.gancho} Só 4% acertam 🕵️ #enigmas #shorts` : `${s.gancho.charAt(0) + s.gancho.slice(1).toLowerCase()} 🕵️ #${pt ? "enigmas" : "riddles"} #shorts`).slice(0, 100),
      descricao: `${CLARO ? "Você tem 10 segundos. Comente o número 👇" : pt ? "Quem é o culpado? Comenta o número 👇" : "Who is the culprit? Comment the number 👇"}\n\n${pt ? "▶ Vídeo completo:" : "▶ Full video:"} {{LINK_VIDEO_LONGO}}\n\n${M.hashtags} #shorts`,
      tags: M.tags.slice(0, 8),
    }));
    fs.writeFileSync(`${out}/shorts.json`, JSON.stringify(shorts, null, 2));
    fs.writeFileSync(`${out}/legendas.srt`, srt(d.cenas, T, cta));
    d.shorts.forEach((s, i) => fs.writeFileSync(`${out}/short-${i + 1}.srt`, srt(s.cenas, T, cta)));
    console.log(`${lang}: metadados, shorts.json e legendas prontos`);
  }
  if (quer("extras", "thumb")) (CLARO ? dados.thumbs?.[lang] ?? [0] : [0]).forEach((_, i) => { const k = i ? String.fromCharCode(65 + i) : ""; still(`V${video.id}-${L}-Thumb${k}`, k ? `${out}/thumb-ab-${k}.png` : `${out}/thumbnail.png`); });
  if (quer("extras", "shorts")) d.shorts.forEach((_, i) => render(`V${video.id}-${L}-Short${i + 1}`, `${out}/short-${i + 1}.mp4`));
  if (quer("longo")) render(`V${video.id}-${L}`, `${out}/video-longo.mp4`);
}
console.log("RENDER CONCLUIDO");
