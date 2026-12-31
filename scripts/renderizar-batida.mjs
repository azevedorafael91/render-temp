// Renderiza o formato "batida" (só PT) no padrão de publicação: video-longo.mp4, short-N.mp4, thumbnail.png, thumb-ab-B/C.png, metadados, shorts.json, legendas.
// Uso: node scripts/renderizar-batida.mjs 049-ritmo-da-batida [pt] [tudo|longo|extras|meta|thumb|shorts]
import fs from "fs";
import { execFileSync } from "child_process";
const [nome, lang = "pt", pecas = "tudo"] = process.argv.slice(2);
if (lang === "en") { console.log("formato só em PT"); process.exit(0); }
const video = (await import(`../videos/${nome}.mjs`)).default, D = JSON.parse(fs.readFileSync(`src/data/batida-${video.id}.json`, "utf8")), d = D.pt, FPS = D.fps, M = video.meta;
const quer = (...p) => pecas === "tudo" || p.includes(pecas), out = `${process.env.SAIDA ?? `../../videos/${nome}`}/pt`;
fs.mkdirSync(out, { recursive: true });
const rodar = (a) => execFileSync("npx", ["remotion", ...a, "--log=error"], { stdio: "inherit", shell: true });
const render = (c, a) => rodar(["render", c, `"${a}"`, "--crf=20", `--concurrency=${process.env.CONCORRENCIA ?? "4"}`]);
const ts = (s) => new Date(Math.round(s * 1000)).toISOString().slice(11, 23).replace(".", ",");
const dur = (r) => (fs.statSync(`public/${r}`).size * 8) / 96000;
// legenda: falas do narrador e as 8 palavras de cada rodada, em duas linhas
const srt = (cs) => cs.flatMap((c) => {
  const l = c.audio ? [[c.from / FPS, dur(c.audio), c.fala]] : [];
  if (c.tipo === "rodada") { const b = c.q / FPS, p = c.cartas.map((k) => (k.som === "palma" ? "[palma]" : k.som === "nada" ? "[silêncio]" : k.dizNome.toLowerCase())); for (const i of [0, 4]) l.push([c.from / FPS + (8 + i) * b, 4 * b - 0.02, p.slice(i, i + 4).join(", ")]); }
  return l;
}).map(([a, q, x], i) => `${i + 1}\n${ts(a)} --> ${ts(a + q)}\n${x}\n`).join("\n");
if (quer("longo", "meta", "extras")) {
  const tempo = (f) => { const s = Math.floor(f / FPS); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`; };
  const caps = video.niveis.map((n) => { const c = d.cenas.find((x) => x.nivel === n.id), ps = Object.values(n.chave).map((k) => video.cartas[k].nome.toLowerCase()); return `${tempo(c.from)} ${n.id === "bonus" ? "Bônus: fale o contrário" : `Nível ${n.id.slice(1)}: ${ps.join(", ")}`}`; });
  const descricao = [M.abre, caps.join("\n"), "⚡ Inscreva-se no Choque Mental e receba um desafio novo toda semana:\nhttps://www.youtube.com/@ChoqueMentalQuiz?sub_confirmation=1", M.hashtags, "Figuras: Fluent Emoji, da Microsoft (licença MIT)\nBatida: produção própria do Choque Mental"].join("\n\n");
  fs.writeFileSync(`${out}/metadados.json`, JSON.stringify({ titulo: M.titulo, descricao, tags: M.tags }, null, 2));
  fs.writeFileSync(`${out}/descricao.txt`, `${M.titulo}\n\n${descricao}\n\nTags: ${M.tags.join(", ")}`);
  fs.writeFileSync(`${out}/shorts.json`, JSON.stringify(d.shorts.map((s, i) => ({ arquivo: `short-${i + 1}.mp4`, titulo: s.titulo, descricao: `Errou alguma? Comenta 👇\n\n▶ Os 10 níveis completos: {{LINK_VIDEO_LONGO}}\n\n${M.hashtags} #shorts`, tags: M.tags.slice(0, 8) })), null, 2));
  fs.writeFileSync(`${out}/legendas.srt`, srt(d.cenas)); d.shorts.forEach((s, i) => fs.writeFileSync(`${out}/short-${i + 1}.srt`, srt(s.cenas)));
}
if (quer("extras", "thumb")) for (const v of ["A", "B", "C"]) rodar(["still", `V${video.id}-PT-Thumb${v}`, `"${out}/${v === "A" ? "thumbnail" : `thumb-ab-${v}`}.png"`, "--frame=0"]);
if (quer("extras", "shorts")) d.shorts.forEach((_, i) => render(`V${video.id}-PT-Short${i + 1}`, `${out}/short-${i + 1}.mp4`));
if (quer("longo")) render(`V${video.id}-PT`, `${out}/video-longo.mp4`);
console.log("RENDER CONCLUIDO");
