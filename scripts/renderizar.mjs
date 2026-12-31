// Renderiza as peças de um vídeo do catálogo.
// Uso: node scripts/renderizar.mjs <id> [pt|en|ambos] [tudo|longo|extras|shorts|thumb|short1|...]  (extras = thumb + shorts)
// Variáveis: SAIDA (pasta de saída), CONCORRENCIA (padrão 2, para PCs com pouca RAM)
import { execSync } from "child_process";
import fs from "fs";

const id = process.argv[2] ?? "001";
const qual = process.argv[3] && process.argv[3] !== "ambos" ? [process.argv[3]] : ["pt", "en"];
const alvo = process.argv[4] ?? "tudo";
const cat = JSON.parse(fs.readFileSync("src/data/catalogo.json", "utf8")).find((v) => v.id === id);
if (!cat) throw new Error(`Vídeo ${id} não está no catálogo. Rode scripts/preparar.mjs antes.`);
const conc = process.env.CONCORRENCIA ?? "2";
const run = (c) => { console.log(">", c); execSync(c, { stdio: "inherit" }); };

for (const lang of qual) {
  const L = lang.toUpperCase();
  const out = `${process.env.SAIDA ?? `../../videos/${cat.pasta}`}/${lang}`;
  fs.mkdirSync(out, { recursive: true });
  if (["tudo", "thumb", "extras"].includes(alvo)) run(`npx remotion still V${id}-${L}-Thumb "${out}/thumbnail.png"`);
  if (alvo === "tudo" || alvo === "longo") run(`npx remotion render V${id}-${L} "${out}/video-longo.mp4" --crf=20 --concurrency=${conc}`);
  cat.shorts.forEach((_, i) => {
    const s = i + 1;
    if (["tudo", "shorts", "extras", `short${s}`].includes(alvo)) run(`npx remotion render V${id}-${L}-Short${s} "${out}/short-${s}.mp4" --crf=20 --concurrency=${conc}`);
  });
}
console.log("RENDER CONCLUIDO");
