import fs from "fs";

const [lang, from, to] = process.argv.slice(2);
const dados = JSON.parse(fs.readFileSync(new URL("../dados-80-shorts.json", import.meta.url), "utf8"));
const slice = dados[lang].slice(Number(from), Number(to));
if (slice.length === 0) throw new Error("slice vazio");

const scriptPath = new URL("./upload-lote.js", import.meta.url);
let src = fs.readFileSync(scriptPath, "utf8");
src = src.replace(/const items = .*;/, `const items = ${JSON.stringify(slice)};`);
fs.writeFileSync(scriptPath, src);

console.log(lang, from, to, "->", slice.length, "itens:", slice.map((s) => `${s.pasta}/${s.peca}`).join(" "));
