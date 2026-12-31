// Gera o script de upload preenchido para uma peça.
// Uso: node scripts/gerar-upload.mjs <pasta-video> <pt|en> <longo|short1..short8> <DD/MM> <HH:MM> [link-do-longo] [playlist1|playlist2]
// PRIVADO=1 usa o modelo que envia como Particular, sem agendar.
// Saída: out/upload-<id>-<lang>-<peca>.js (caminho impresso no fim)
import fs from "fs";
import path from "path";

const [pasta, lang, peca, data, hora, linkLongo, playlists] = process.argv.slice(2);
const CANAIS = { pt: "UC271EDU0oTn5G6SMN0li5og", en: "UColr5PWhXyfyifDYRVXrQbA" };
const MESES = ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"];
const [dia, mesNum] = data.split("/").map(Number);
const base = path.resolve(`../../videos/${pasta}/${lang}`);
let args;
if (peca === "longo") {
  const m = JSON.parse(fs.readFileSync(`${base}/metadados.json`, "utf8"));
  args = { titulo: m.titulo, descricao: m.descricao, tags: m.tags, arquivo: `${base}/video-longo.mp4`, thumb: `${base}/thumbnail.png` };
} else {
  const i = Number(peca.replace("short", "")) - 1;
  const s = JSON.parse(fs.readFileSync(`${base}/shorts.json`, "utf8"))[i];
  if (!linkLongo || !linkLongo.startsWith("http")) throw new Error("Informe o link do vídeo longo para a descrição do Short");
  args = { titulo: s.titulo, descricao: s.descricao.replace("{{LINK_VIDEO_LONGO}}", linkLongo), tags: s.tags, arquivo: `${base}/${s.arquivo}`, thumb: null };
}
if (!fs.existsSync(args.arquivo)) throw new Error(`arquivo não existe: ${args.arquivo}`);
Object.assign(args, {
  canal: CANAIS[lang], dia, mes: `${MESES[mesNum - 1]}. de`, hora,
  playlists: playlists ? playlists.split("|").filter(Boolean) : [],
});
const modelo = fs.readFileSync(process.env.PRIVADO ? "scripts/upload-privado.template.js" : "scripts/upload-studio.template.js", "utf8");
const id = pasta.slice(0, 3);
const saida = `out/upload-${id}-${lang}-${peca}.js`;
fs.writeFileSync(saida, modelo.replace("/*ARGS*/ {}", JSON.stringify(args)));
console.log(path.resolve(saida));
