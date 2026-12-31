// Renderiza um vídeo do formato "Fato ou Fake" e gera os arquivos de publicação, no mesmo padrão dos vídeos anteriores:
//   videos/<pasta>/<lang>/{video-longo.mp4, short-N.mp4, thumbnail.png, metadados.json, descricao.txt, shorts.json, legendas.srt, short-N.srt}
// Funciona no PC e no GitHub Actions (SAIDA = pasta de saída; padrão ../../videos/<nome>).
// Uso: node scripts/renderizar-fato.mjs 013-fato-ou-fake [pt|en|ambos] [tudo|longo|extras|meta|thumb|shorts]
import fs from "fs";
import { execFileSync } from "child_process";

const [nome, idioma = "ambos", pecas = "tudo"] = process.argv.slice(2);
if (!nome) throw new Error("Informe o vídeo, ex.: 013-fato-ou-fake");
const video = (await import(`../videos/${nome}.mjs`)).default;
const dados = JSON.parse(fs.readFileSync(`src/data/fato-${video.id}.json`, "utf8"));
const FPS = dados.fps;
const CONC = process.env.CONCORRENCIA ?? "4";
const langs = idioma === "ambos" ? ["pt", "en"] : [idioma];
const quer = (...p) => pecas === "tudo" || p.includes(pecas);

const render = (comp, arq) => {
  console.log(`render ${comp} → ${arq}`);
  execFileSync("npx", ["remotion", "render", comp, arq, `--concurrency=${CONC}`, "--log=error"], { stdio: "inherit", shell: true });
};
const still = (comp, arq) => execFileSync("npx", ["remotion", "still", comp, arq, "--frame=0", "--log=error"], { stdio: "inherit", shell: true });

// legendas: cada fala da linha do tempo (duração real do MP3: CBR 96 kbps)
const durMp3 = (rel) => (fs.statSync(`public/${rel}`).size * 8) / 96000;
const ts = (s) => { const ms = Math.round(s * 1000); const h = Math.floor(ms / 3600000), m = Math.floor(ms / 60000) % 60, ss = Math.floor(ms / 1000) % 60; return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}:${String(ss).padStart(2, "0")},${String(ms % 1000).padStart(3, "0")}`; };
function srt(cenas, T) {
  const falas = [];
  for (const c of cenas) {
    const t0 = c.from / FPS;
    if (c.tipo === "item") {
      falas.push([t0 + 4 / FPS, durMp3(c.audioA), c.afirmacao]);
      falas.push([t0 + (c.revela + 10) / FPS, durMp3(c.audioB), `${c.verdade ? T.fato : T.fake} ${c.explicacao}`]);
    } else if (c.audio) {
      const txt = c.tipo === "intro" ? T.intro : c.tipo === "nivel" ? T.niveis[c.nivel] : c.tipo === "outro" ? T.outro : c.tipo === "gancho" ? c.texto : T.cta;
      falas.push([t0 + (c.tipo === "nivel" ? 10 : 2) / FPS, durMp3(c.audio), txt]);
    }
  }
  return falas.map(([a, d, txt], i) => `${i + 1}\n${ts(a)} --> ${ts(a + d)}\n${txt}\n`).join("\n");
}

for (const lang of langs) {
  const L = lang.toUpperCase(), d = dados[lang], M = video.meta[lang];
  const T = { ...video.textos[lang], cta: lang === "pt" ? "Quantas você acertou? Comenta e se inscreve!" : "How many did you get? Comment and subscribe!" };
  const out = `${process.env.SAIDA ?? `../../videos/${nome}`}/${lang}`;
  fs.mkdirSync(out, { recursive: true });
  if (quer("longo", "meta", "extras")) {
    const caps = d.cenas.filter((c) => c.tipo === "intro" || c.tipo === "nivel" || c.tipo === "outro").map((c) => {
      const s = Math.floor(c.from / FPS); const t = `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
      const rot = c.tipo === "intro" ? (lang === "pt" ? "Início" : "Intro") : c.tipo === "outro" ? (lang === "pt" ? "Resultado" : "Results") : `${lang === "pt" ? "Nível" : "Level"} ${c.nomeNivel}`;
      return `${t} ${rot}`;
    });
    const fim = lang === "pt"
      ? "⚡ Inscreva-se no Choque Mental e receba um desafio novo toda semana:\nhttps://www.youtube.com/@ChoqueMentalQuiz?sub_confirmation=1"
      : "⚡ Subscribe to MindBlow for a new challenge every week:\nhttps://www.youtube.com/@TheMindBlowFactsHQ?sub_confirmation=1";
    const descricao = `${M.abre}\n\n${caps.join("\n")}\n\n${fim}\n\n${M.hashtags}\n\nEmojis: Twemoji (CC-BY 4.0)`;
    fs.writeFileSync(`${out}/metadados.json`, JSON.stringify({ titulo: M.titulo, descricao, tags: M.tags }, null, 2));
    fs.writeFileSync(`${out}/descricao.txt`, `${M.titulo}\n\n${descricao}\n\nTags: ${M.tags.join(", ")}`);
    const comenta = lang === "pt" ? "Comenta quantas você acertou! 👇" : "Comment how many you got! 👇";
    const completo = lang === "pt" ? "▶ Vídeo completo:" : "▶ Full video:";
    const shorts = d.shorts.map((s, i) => ({
      arquivo: `short-${i + 1}.mp4`,
      titulo: `${s.gancho.charAt(0) + s.gancho.slice(1).toLowerCase()} 🤯 #${lang === "pt" ? "fatooufake" : "factorfake"} #shorts`.slice(0, 100),
      descricao: `${lang === "pt" ? "Fato ou fake?" : "Fact or fake?"} ${comenta}\n\n${completo} {{LINK_VIDEO_LONGO}}\n\n${M.hashtags} #shorts`,
      tags: M.tags.slice(0, 8),
    }));
    fs.writeFileSync(`${out}/shorts.json`, JSON.stringify(shorts, null, 2));
    fs.writeFileSync(`${out}/legendas.srt`, srt(d.cenas, T));
    d.shorts.forEach((s, i) => fs.writeFileSync(`${out}/short-${i + 1}.srt`, srt(s.cenas, T)));
    console.log(`${lang}: metadados, shorts.json e legendas prontos`);
  }
  if (quer("extras", "thumb")) still(`V${video.id}-${L}-Thumb`, `${out}/thumbnail.png`);
  if (quer("extras", "shorts")) d.shorts.forEach((_, i) => render(`V${video.id}-${L}-Short${i + 1}`, `${out}/short-${i + 1}.mp4`));
  if (quer("longo")) render(`V${video.id}-${L}`, `${out}/video-longo.mp4`);
}
console.log("RENDER CONCLUIDO");
