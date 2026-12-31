// Gera título, descrição (com capítulos calculados da linha do tempo) e tags de um vídeo.
// Uso: node scripts/metadados.mjs <pasta-do-video>   ex.: 001-paises-sem-vogais
import fs from "fs";

const nome = process.argv[2];
if (!nome) throw new Error("Informe a pasta do vídeo, ex.: 001-paises-sem-vogais");
const video = (await import(`../videos/${nome}.mjs`)).default;
const cat = JSON.parse(fs.readFileSync("src/data/catalogo.json", "utf8")).find((v) => v.id === video.id);
const ts = (f, fps) => { const s = Math.floor(f / fps); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`; };

const PADRAO = {
  pt: {
    cap: { intro: "Início", facil: "Nível Fácil 🟢", medio: "Nível Médio 🟡", dificil: "Nível Difícil 🟠", impossivel: "Nível Impossível 🔴", outro: "Resultado: qual é o seu nível?" },
    fim: "⚡ Inscreva-se no Choque Mental e receba um desafio novo toda semana:\nhttps://www.youtube.com/@ChoqueMentalQuiz?sub_confirmation=1",
  },
  en: {
    cap: { intro: "Intro", facil: "Easy Level 🟢", medio: "Medium Level 🟡", dificil: "Hard Level 🟠", impossivel: "Impossible Level 🔴", outro: "Results: what's your level?" },
    fim: "⚡ Subscribe to MindBlow for a new challenge every week:\nhttps://www.youtube.com/@TheMindBlowFactsHQ?sub_confirmation=1",
  },
};

for (const lang of ["pt", "en"]) {
  const d = cat[lang];
  const M = video.meta[lang];
  const P = PADRAO[lang];
  const caps = d.cenas.filter((c) => c.tipo !== "item").map((c) => `${ts(c.from, d.fps)} ${P.cap[c.tipo === "nivel" ? c.nivel : c.tipo]}`);
  const descricao = `${M.abre}\n\n${caps.join("\n")}\n\n${P.fim}\n\n${M.hashtags}\n\nFlags/emojis: Twemoji (CC-BY 4.0)`;
  const out = `${process.env.SAIDA ?? `../../videos/${nome}`}/${lang}`;
  fs.mkdirSync(out, { recursive: true });
  fs.writeFileSync(`${out}/metadados.json`, JSON.stringify({ titulo: M.titulo, descricao, tags: M.tags }, null, 2));
  fs.writeFileSync(`${out}/descricao.txt`, `${M.titulo}\n\n${descricao}\n\nTags: ${M.tags.join(", ")}`);
  console.log(`${lang}: "${M.titulo}" (${M.titulo.length} caracteres)`);

  // Shorts: título = gancho, descrição aponta para o vídeo completo ({{LINK_VIDEO_LONGO}} é preenchido no upload)
  const frase = (t) => t.charAt(0) + t.slice(1).toLowerCase();
  const shorts = (video.shorts ?? []).map(([, , gpt, gen], i) => {
    const g = frase(lang === "pt" ? gpt : gen);
    const titulo = `${g} 🤯 #quiz #shorts`.slice(0, 100);
    // 1ª frase do "abre" se for pergunta curta; senão, M.perguntaShort (ou só a 1ª exclamação)
    const ateInterrog = M.abre.split("?")[0] + "?";
    const pergunta = M.perguntaShort ?? (ateInterrog.length <= 90 && !ateInterrog.includes('"') && !ateInterrog.includes("👇")
      ? ateInterrog
      : M.abre.match(/^.*?[!?](\s*\p{Extended_Pictographic})?/u)[0]);
    const completo = lang === "pt" ? "▶ Vídeo completo:" : "▶ Full video:";
    const comenta = lang === "pt" ? `Comenta ${video.feminino ? "quantas" : "quantos"} você acertou! 👇` : "Comment how many you got! 👇";
    const descricao = `${pergunta} ${comenta}

${completo} {{LINK_VIDEO_LONGO}}

${M.hashtags} #shorts`;
    return { arquivo: `short-${i + 1}.mp4`, titulo, descricao, tags: M.tags.slice(0, 8) };
  });
  fs.writeFileSync(`${out}/shorts.json`, JSON.stringify(shorts, null, 2));
  shorts.forEach((x) => console.log(`   short: ${x.titulo}`));
}
