// Renderiza o formato "diga" (só PT) no padrão de publicação: video-longo.mp4, short-N.mp4, thumbnail.png, thumb-ab-B/C.png, metadados, shorts.json, legendas.
// Uso: node scripts/renderizar-diga.mjs 047-diga-um-time-a-z [pt] [tudo|longo|extras|meta|thumb|shorts]
import fs from "fs";
import { execFileSync } from "child_process";
const [nome, lang = "pt", pecas = "tudo"] = process.argv.slice(2);
if (lang === "en") { console.log("formato só em PT"); process.exit(0); }
const video = (await import(`../videos/${nome}.mjs`)).default, D = JSON.parse(fs.readFileSync(`src/data/diga-${video.id}.json`, "utf8")), d = D.pt, FPS = D.fps, M = video.meta;
const quer = (...p) => pecas === "tudo" || p.includes(pecas), out = `${process.env.SAIDA ?? `../../videos/${nome}`}/pt`;
fs.mkdirSync(out, { recursive: true });
const rodar = (a) => execFileSync("npx", ["remotion", ...a, "--log=error"], { stdio: "inherit", shell: true });
const render = (c, a) => rodar(["render", c, `"${a}"`, "--crf=20", `--concurrency=${process.env.CONCORRENCIA ?? "4"}`]);
const ts = (s) => new Date(Math.round(s * 1000)).toISOString().slice(11, 23).replace(".", ",");
const dur = (r) => (fs.statSync(`public/${r}`).size * 8) / 96000;
const srt = (cs) => cs.flatMap((c) => (c.tipo === "item" ? [[c.from / FPS, dur(c.audioA), c.falaA], [(c.from + c.revela + 6) / FPS, dur(c.audioB), `${c.r.map((x) => x.nome).join(", ")}! ${c.cur}`]] : [[c.from / FPS, dur(c.audio), c.fala]]))
  .map(([a, q, x], i) => `${i + 1}\n${ts(a)} --> ${ts(a + q)}\n${x}\n`).join("\n");
if (quer("longo", "meta", "extras")) {
  const tempo = (f) => { const s = Math.floor(f / FPS); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`; };
  const caps = video.niveis.map((n) => { const c = d.cenas.find((x) => (x.tipo === "painel" && x.id === n.id) || x.nivel === n.id); return `${tempo(c.from)} ${n.alvo === "TIME" ? `Letras ${n.itens[0].letra} a ${n.itens.at(-1).letra} (${n.nome.toLowerCase()})` : "Rodada bônus: jogadores"}`; });
  const l = fs.readFileSync("public/musica/CREDITOS.md", "utf8").split(/\r?\n/).find((x) => x.startsWith(`| ${D.musica} `))?.split("|").map((x) => x.trim());
  const descricao = [M.abre, caps.join("\n"), "⚡ Inscreva-se no Choque Mental e receba um desafio novo toda semana:\nhttps://www.youtube.com/@ChoqueMentalQuiz?sub_confirmation=1", M.hashtags, `Emojis e bandeiras: Twemoji (CC-BY 4.0)${l ? `\nMúsica: "${l[2]}" – ${l[3]} (YouTube Audio Library)` : ""}`].join("\n\n");
  fs.writeFileSync(`${out}/metadados.json`, JSON.stringify({ titulo: M.titulo, descricao, tags: M.tags }, null, 2));
  fs.writeFileSync(`${out}/descricao.txt`, `${M.titulo}\n\n${descricao}\n\nTags: ${M.tags.join(", ")}`);
  fs.writeFileSync(`${out}/shorts.json`, JSON.stringify(d.shorts.map((s, i) => ({ arquivo: `short-${i + 1}.mp4`, titulo: s.titulo, descricao: `Quantas você acertou? 👇\n\n▶ O alfabeto completo: {{LINK_VIDEO_LONGO}}\n\n${M.hashtags} #shorts`, tags: M.tags.slice(0, 8) })), null, 2));
  fs.writeFileSync(`${out}/legendas.srt`, srt(d.cenas)); d.shorts.forEach((s, i) => fs.writeFileSync(`${out}/short-${i + 1}.srt`, srt(s.cenas)));
}
if (quer("extras", "thumb")) for (const v of ["A", "B", "C"]) rodar(["still", `DG-${video.id}-${v}`, `"${out}/${v === "A" ? "thumbnail" : `thumb-ab-${v}`}.png"`, "--frame=0"]);
if (quer("extras", "shorts")) d.shorts.forEach((_, i) => render(`V${video.id}-PT-Short${i + 1}`, `${out}/short-${i + 1}.mp4`));
if (quer("longo")) render(`V${video.id}-PT`, `${out}/video-longo.mp4`);
console.log("RENDER CONCLUIDO");
