// Renderiza o formato "musicas" (PC ou GitHub Actions privado). Uso: node scripts/renderizar-musicas.mjs 036-musicas-tiktok [pt] [tudo|longo|extras|shorts|thumb|meta]
// Só existe PT. No Actions: SAIDA=saida, CONCORRENCIA=nproc; "extras" = thumb + shorts + metadados.
import fs from "fs";
import { execFileSync } from "child_process";

const A = process.argv.slice(2), nome = A[0];
const PECAS = ["tudo", "longo", "extras", "shorts", "thumb", "meta"];
const idioma = PECAS.includes(A[1]) ? "pt" : (A[1] ?? "pt"), pecas = PECAS.includes(A[1]) ? A[1] : (A[2] ?? "tudo");
if (idioma !== "pt") { console.log("formato musicas só existe em PT"); process.exit(0); }
const CONC = process.env.CONCORRENCIA ?? "4";
const video = (await import(`../videos/${nome}.mjs`)).default;
const d = JSON.parse(fs.readFileSync(`src/data/musicas-${video.id}.json`, "utf8"));
if (d.teste && !process.env.TESTE) throw new Error("A linha do tempo foi gerada com bipes (TESTE=1). Coloque os áudios e rode o preparar-musicas de novo.");
const out = process.env.SAIDA ? `${process.env.SAIDA}/pt` : `../../videos/${nome}/pt`;
fs.mkdirSync(out, { recursive: true });
const quer = (p) => pecas === "tudo" || pecas === p || (pecas === "extras" && p !== "longo");
const npx = (...a) => execFileSync("npx", ["remotion", ...a, "--log=error"], { stdio: "inherit", shell: true });
if (quer("thumb")) for (const [c, a] of [["", "thumbnail"], ["B", "thumb-ab-B"], ["C", "thumb-ab-C"]]) npx("still", `V${video.id}-PT-Thumb${c}`, `"${out}/${a}.png"`, "--frame=0");
if (quer("shorts")) d.shorts.forEach((_, i) => npx("render", `V${video.id}-PT-Short${i + 1}`, `"${out}/short-${i + 1}.mp4"`, "--crf=20", `--concurrency=${CONC}`));
if (quer("meta")) {
  const caps = d.cenas.filter((c) => c.tipo === "item" && (c.n === 1 || d.cenas[d.cenas.indexOf(c) - 1].tipo === "bloco")).map((c) => { const s = c.n === 1 ? 0 : Math.floor(c.from / d.fps) - 2; return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")} Nível ${d.blocos[c.bloco - 1]}`; });
  const M = video.meta;
  const descricao = `Adivinhe a música do TikTok só pelos emojis. As músicas pertencem aos seus artistas e detentores de direitos.\n\n${caps.join("\n")}\n\n⚡ Inscreva-se no Choque Mental:\nhttps://www.youtube.com/@ChoqueMentalQuiz?sub_confirmation=1\n\n${M.hashtags}\n\nEmojis: Twemoji (CC-BY 4.0)`;
  fs.writeFileSync(`${out}/metadados.json`, JSON.stringify({ titulo: M.titulo, titulosAB: M.titulosAB, descricao, tags: M.tags }, null, 2));
}
if (quer("longo")) npx("render", `V${video.id}-PT`, `"${out}/video-longo.mp4"`, "--crf=20", `--concurrency=${CONC}`);
console.log("RENDER CONCLUIDO");
