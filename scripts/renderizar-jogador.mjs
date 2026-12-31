// Renderiza um vídeo do formato "jogador pelo clube e país" e gera os arquivos de publicação no padrão dos anteriores:
//   <saida>/<lang>/{video-longo.mp4, short-N.mp4, thumbnail.png, metadados.json, descricao.txt, shorts.json, legendas.srt, short-N.srt}
// Funciona no PC e no GitHub Actions (SAIDA = pasta de saída; padrão ../../videos/<nome>).
// Uso: node scripts/renderizar-jogador.mjs 015-jogador-clube-pais [pt|en|ambos] [tudo|longo|extras|meta|thumb|shorts]
//   longo = vídeo longo + metadados/legendas · extras = miniatura + Shorts
import fs from "fs";
import { execFileSync } from "child_process";

const [nome, idioma = "ambos", pecas = "tudo"] = process.argv.slice(2);
if (!nome) throw new Error("Informe o vídeo, ex.: 015-jogador-clube-pais");
const video = (await import(`../videos/${nome}.mjs`)).default;
const dados = JSON.parse(fs.readFileSync(`src/data/jogador-${video.id}.json`, "utf8"));
const FPS = dados.fps;
const CONC = process.env.CONCORRENCIA ?? "4";
const langs = idioma === "ambos" ? ["pt", "en"] : [idioma];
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
    if (c.tipo === "item") {
      falas.push([t0 + 4 / FPS, durMp3(c.audioA), c.pergunta]);
      falas.push([t0 + (c.revela + 8) / FPS, durMp3(c.audioB), `${T.resposta} ${c.jogador}! ${c.curiosidade}`]);
    } else if (c.audio) {
      const txt = c.tipo === "intro" ? T.intro : c.tipo === "nivel" ? T.niveis[c.nivel] : c.tipo === "outro" ? T.outro : c.tipo === "inscricao" ? T.inscricao : c.tipo === "gancho" ? c.texto : cta;
      falas.push([t0 + (c.tipo === "nivel" ? 10 : 2) / FPS, durMp3(c.audio), txt]);
    }
  }
  return falas.map(([a, d, txt], i) => `${i + 1}\n${ts(a)} --> ${ts(a + d)}\n${txt}\n`).join("\n");
}

for (const lang of langs) {
  const L = lang.toUpperCase(), d = dados[lang], M = video.meta[lang], T = video.textos[lang];
  const pt = lang === "pt";
  const cta = pt ? "Quantos você acertou? Comenta e se inscreve!" : "How many did you get? Comment and subscribe!";
  const out = `${process.env.SAIDA ?? `../../videos/${nome}`}/${lang}`;
  fs.mkdirSync(out, { recursive: true });
  if (quer("longo", "meta", "extras")) { // extras também gera, porque o MindBlow pode ir só com Shorts
    const caps = d.cenas.filter((c) => ["intro", "nivel", "outro"].includes(c.tipo)).map((c) => {
      const s = Math.floor(c.from / FPS); const t = `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
      const rot = c.tipo === "intro" ? (pt ? "Início" : "Intro") : c.tipo === "outro" ? (pt ? "Placar final" : "Final score") : `${pt ? "Nível" : "Level"} ${c.nomeNivel} (${c.conta}s)`;
      return `${t} ${rot}`;
    });
    const fim = pt
      ? "⚡ Inscreva-se no Choque Mental e receba um desafio novo toda semana:\nhttps://www.youtube.com/@ChoqueMentalQuiz?sub_confirmation=1"
      : "⚡ Subscribe to MindBlow for a new challenge every week:\nhttps://www.youtube.com/@TheMindBlowFactsHQ?sub_confirmation=1";
    const cred = JSON.parse(fs.readFileSync(`public/v${video.id}/img/creditos.json`, "utf8"));
    const semExt = (a) => a.replace(/\.[a-z]+$/i, "");
    const linhas = Object.values(cred.jogadores).filter(Boolean).map((x) => `${semExt(x.arquivo)}: ${x.autor || (pt ? "autor desconhecido" : "unknown author")} (${x.licenca})`);
    const escudos = Object.values(cred.clubes).filter(Boolean).map((x) => `${semExt(x.arquivo)} (${x.licenca})`);
    const creditos = [
      pt ? "📷 Fotos: Wikimedia Commons (licenças livres)" : "📷 Photos: Wikimedia Commons (free licenses)",
      ...linhas,
      escudos.length ? `${pt ? "Escudos" : "Crests"} (Wikimedia Commons): ${escudos.join("; ")}` : "",
      pt ? "Bandeiras: domínio público. Vídeo não oficial, sem ligação com clubes ou jogadores." : "Flags: public domain. Unofficial video, not affiliated with any club or player.",
    ].filter(Boolean).join("\n");
    const descricao = `${M.abre}\n\n${caps.join("\n")}\n\n${fim}\n\n${M.hashtags}\n\n${creditos}`;
    fs.writeFileSync(`${out}/metadados.json`, JSON.stringify({ titulo: M.titulo, descricao, tags: M.tags }, null, 2));
    fs.writeFileSync(`${out}/descricao.txt`, `${M.titulo}\n\n${descricao}\n\nTags: ${M.tags.join(", ")}`);
    // gancho vem em CAIXA ALTA: vira frase (maiúscula no início e depois de ! ? .) e mantém nomes de países
    const frase = (g) => g.toLowerCase().replace(/(^|[!?.]\s+)(\p{L})/gu, (m, a, b) => a + b.toUpperCase()).replace(/(?<!\p{L})(brasil|brazil|argentina|portugal|frança|france|uruguai|uruguay)(?!\p{L})/giu, (w) => w.charAt(0).toUpperCase() + w.slice(1));
    const shorts = d.shorts.map((s, i) => ({
      arquivo: `short-${i + 1}.mp4`,
      titulo: `${frase(s.gancho)} ⚽ #${pt ? "quizdefutebol" : "footballquiz"} #shorts`.slice(0, 100),
      descricao: `${pt ? "Adivinhe o jogador pelo país e pelos clubes! Comenta quantos você acertou 👇" : "Guess the player from his country and clubs! Comment how many you got 👇"}\n\n${pt ? "▶ Vídeo completo:" : "▶ Full video:"} {{LINK_VIDEO_LONGO}}\n\n${M.hashtags} #shorts`,
      tags: M.tags.slice(0, 8),
    }));
    fs.writeFileSync(`${out}/shorts.json`, JSON.stringify(shorts, null, 2));
    fs.writeFileSync(`${out}/legendas.srt`, srt(d.cenas, T, cta));
    d.shorts.forEach((s, i) => fs.writeFileSync(`${out}/short-${i + 1}.srt`, srt(s.cenas, T, cta)));
    console.log(`${lang}: metadados, shorts.json e legendas prontos`);
  }
  if (quer("extras", "thumb")) still(`V${video.id}-${L}-Thumb`, `${out}/thumbnail.png`);
  if (quer("extras", "shorts")) d.shorts.forEach((_, i) => render(`V${video.id}-${L}-Short${i + 1}`, `${out}/short-${i + 1}.mp4`));
  if (quer("longo")) render(`V${video.id}-${L}`, `${out}/video-longo.mp4`);
}
console.log("RENDER CONCLUIDO");
