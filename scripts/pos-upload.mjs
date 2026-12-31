// Gera o script da fase 2 do pós-upload (publicar legenda + tela final) para os vídeos longos de um idioma.
// Uso: node scripts/pos-upload.mjs <pt|en> <pasta1> [pasta2 ...]   (links em ../../videos/<pasta>/links.json)
import fs from "fs";
import path from "path";
const [lang, ...pastas] = process.argv.slice(2);
const lista = pastas.map((p) => {
  const link = JSON.parse(fs.readFileSync(`../../videos/${p}/links.json`, "utf8"))[lang];
  const srt = fs.readFileSync(`../../videos/${p}/${lang}/legendas.srt`, "utf8").replace(/\r/g, "").split("\n\n")[0].split("\n").slice(2).join(" ");
  return { id: link.split("/").pop(), primeiraLinha: srt.replace(/\s+/g, " ").trim(), srt: path.resolve(`../../videos/${p}/${lang}/legendas.srt`) };
});
const modelo = fs.readFileSync("scripts/pos-upload.template.js", "utf8").replace("/*ARGS*/ []", JSON.stringify(lista));
const saida = `out/pos-upload-${lang}.js`;
fs.writeFileSync(saida, modelo);
console.log(path.resolve(saida));
lista.forEach((x) => console.log(x.id, "|", x.primeiraLinha, "|", x.srt));
