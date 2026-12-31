// Renderiza os Shorts de teste: <saida>/pt/short-N.mp4 + shorts.json (créditos das fotos na descrição).
// Uso: node scripts/renderizar-testes.mjs t01-shorts-teste [pt] [tudo|extras|shorts]
import fs from "fs";
import { execFileSync } from "child_process";

const [nome, idioma = "pt", pecas = "tudo"] = process.argv.slice(2);
const video = (await import(`../videos/${nome}.mjs`)).default;
if (idioma === "en" || pecas === "longo") { console.log("formato só com Shorts PT: nada a fazer"); process.exit(0); }
const dados = JSON.parse(fs.readFileSync(`src/data/testes-${video.id}.json`, "utf8"));
const cred = JSON.parse(fs.readFileSync(`public/v${video.id}/img/creditos.json`, "utf8"));
const out = `${process.env.SAIDA ?? `../../videos/${nome}`}/pt`;
fs.mkdirSync(out, { recursive: true });
const lista = dados.shorts.map((s, i) => {
  const creditos = [...new Set(s.artigos)].map((a) => `${cred[a].autor || "Wikimedia Commons"} (${cred[a].licenca})`);
  return { arquivo: `short-${i + 1}.mp4`, titulo: `${s.publicar} #shorts`, tags: ["quiz", "choque mental", s.tipo === "vs" ? "o que você prefere" : "adivinhe pela foto"],
    descricao: `${s.tipo === "vs" ? "Qual foi a escolha mais difícil?" : "Quantos você acertou?"} Comenta aí!\n\n#quiz #choquemental #shorts\n\nFotos (Wikimedia Commons): ${[...new Set(creditos)].join("; ")}` };
});
fs.writeFileSync(`${out}/shorts.json`, JSON.stringify(lista, null, 2));
dados.shorts.forEach((_, i) => execFileSync("npx", ["remotion", "render", `T${video.id}-Short${i + 1}`, `"${out}/short-${i + 1}.mp4"`, "--crf=20", `--concurrency=${process.env.CONCORRENCIA ?? 2}`, "--log=error"], { stdio: "inherit", shell: true }));
console.log("RENDER CONCLUIDO");
