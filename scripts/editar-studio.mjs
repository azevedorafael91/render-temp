// Uso: node scripts/editar-studio.mjs <lista.json> <saida.js>   lista: [{id, titulo?, dia?, mes?, naoListado?}]
import fs from "fs"; import path from "path";
const [arq, saida] = process.argv.slice(2);
fs.writeFileSync(saida, fs.readFileSync("scripts/editar-studio.template.js", "utf8").replace("/*ARGS*/ []", fs.readFileSync(arq, "utf8")));
console.log(path.resolve(saida));
